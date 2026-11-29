'use strict';

// src/command.ts
var HomeCommandError = class extends Error {
  constructor(input) {
    super(input.message);
    this.name = "HomeCommandError";
    this.kind = input.kind;
    this.code = input.code;
    this.status = input.status;
    this.elevation = input.elevation;
    this.dataAccessApproval = input.dataAccessApproval;
    this.details = input.details;
  }
};
function record(value) {
  return value && typeof value === "object" ? value : null;
}
function unwrapCommandResult(result) {
  const rec = record(result);
  if (!rec) return result;
  if (rec.ok === false) {
    const kind = typeof rec.kind === "string" ? rec.kind : void 0;
    const message = typeof rec.message === "string" && rec.message.trim() ? rec.message : "The command failed";
    throw new HomeCommandError({
      message,
      kind,
      code: typeof rec.code === "string" ? rec.code : void 0,
      elevation: rec.permissionElevation,
      dataAccessApproval: rec.dataAccessApproval,
      details: rec.error ?? rec
    });
  }
  if (typeof rec.responseCode === "number" && rec.responseCode >= 400) {
    const errors = Array.isArray(rec.errorObjects) ? rec.errorObjects : [];
    const first = record(errors[0]);
    throw new HomeCommandError({
      message: typeof first?.message === "string" && first.message.trim() ? first.message : `The command returned ${rec.responseCode}`,
      status: rec.responseCode,
      code: typeof first?.code === "string" ? first.code : void 0,
      details: rec
    });
  }
  return rec.data ?? rec.responseObject ?? result;
}
function asArray(value) {
  return listFrom(value);
}
function listFrom(value, ...keys) {
  if (Array.isArray(value)) return value;
  const rec = record(value);
  if (!rec) return [];
  for (const key of [...keys, "items", "rows", "results", "objects", "options"]) {
    if (Array.isArray(rec[key])) return rec[key];
  }
  return [];
}
function asRecord(value) {
  return record(value) ?? {};
}
function str(value) {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return void 0;
}
function num(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return void 0;
}
function bool(value) {
  return typeof value === "boolean" ? value : void 0;
}
function firstStr(...values) {
  for (const value of values) {
    const hit = str(value);
    if (hit) return hit;
  }
  return void 0;
}
function iso(value) {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? void 0 : value.toISOString();
  const s = str(value);
  if (!s) return void 0;
  const at = Date.parse(s);
  return Number.isNaN(at) ? s : new Date(at).toISOString();
}

// src/permissions.ts
var PERMISSION_HINT = /(permission|forbidden|unauthori[sz]ed|not authorized|access denied|elevation|grant required|not installed|install the app|no .* access|insufficient (scope|role))/i;
function installClientId(details) {
  const rec = asRecord(details);
  const action = asRecord(rec.action);
  const fromAction = str(action.clientId) || str(action.appClientId);
  if (fromAction) return fromAction;
  return str(rec.clientId) || str(rec.appClientId) || str(rec.oauthClientId) || str(asRecord(rec.data).clientId);
}
function isPermissionError(error) {
  if (error instanceof HomeCommandError) {
    if (error.kind === "permission_elevation_required" || error.kind === "data_access_approval_required" || error.kind === "sca_required") {
      return true;
    }
    if (error.status === 401 || error.status === 403) return true;
    const haystack = `${error.code ?? ""} ${error.message}`;
    return PERMISSION_HINT.test(haystack);
  }
  const message = error instanceof Error ? error.message : String(error ?? "");
  return PERMISSION_HINT.test(message);
}
function normalizePermissionGap(error, command) {
  if (!isPermissionError(error)) return null;
  const err = error instanceof HomeCommandError ? error : new HomeCommandError({
    message: error instanceof Error ? error.message : "Access denied",
    details: error
  });
  const clientId = installClientId(err.details);
  if (clientId && /(install|not installed|no nexus grant)/i.test(`${err.code ?? ""} ${err.message}`)) {
    return {
      kind: "install_app",
      clientId,
      message: err.message,
      appName: str(asRecord(err.details).appName) || str(asRecord(err.details).name)
    };
  }
  if (err.kind === "permission_elevation_required") {
    return {
      kind: "grant",
      message: err.message,
      command,
      elevation: err.elevation
    };
  }
  if (err.kind === "data_access_approval_required" || err.kind === "sca_required") {
    return {
      kind: "grant",
      message: err.message,
      command,
      elevation: err.dataAccessApproval ?? err.elevation
    };
  }
  if (err.status === 401 || err.status === 403 || /org|tenant|membership/i.test(err.message)) {
    return { kind: "org_access", message: err.message };
  }
  return { kind: "grant", message: err.message, command, elevation: err.elevation };
}
function errorMessage(error) {
  if (error instanceof Error && error.message) return error.message;
  const rec = asRecord(error);
  return str(rec.message) || "Something went wrong";
}
function errorCode(error) {
  if (error instanceof HomeCommandError) return error.code ?? error.kind;
  return str(asRecord(error).code);
}

// src/cache.ts
var HOME_CACHE_TTL_MS = 5 * 60 * 1e3;
function homeCacheKey(widgetId, identityKey, variant) {
  const base = `home:${widgetId}:${identityKey || "anon"}`;
  return variant ? `${base}:${variant}` : base;
}
function isWidgetResult(value) {
  const rec = asRecord(value);
  return typeof rec.status === "string" && ["ok", "empty", "permission", "error"].includes(rec.status);
}
async function readCachedHomeWidget(cache, key) {
  let raw;
  try {
    raw = await cache.get(key);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return isWidgetResult(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
async function writeCachedHomeWidget(cache, key, result, ttlMs = HOME_CACHE_TTL_MS) {
  if (result.status === "permission" || result.status === "error") return;
  try {
    await cache.set(key, JSON.stringify(result), ttlMs);
  } catch {
  }
}
async function runHomeWidget(def, ctx, opts) {
  const fetchedAt = ctx.now ? ctx.now() : Date.now();
  try {
    const result = await def.load(ctx, opts);
    return { ...result, fetchedAt };
  } catch (error) {
    const gap = normalizePermissionGap(error, def.id);
    if (gap) {
      return {
        status: "permission",
        gap,
        error: { code: errorCode(error), message: errorMessage(error) },
        fetchedAt
      };
    }
    return {
      status: "error",
      error: { code: errorCode(error), message: errorMessage(error) },
      fetchedAt
    };
  }
}
async function loadHomeWidget(def, ctx, opts) {
  const cacheKey = homeCacheKey(def.id, ctx.identity.key, opts?.variant);
  const cached = await readCachedHomeWidget(ctx.cache, cacheKey);
  const fresh = await runHomeWidget(def, ctx, opts);
  await writeCachedHomeWidget(ctx.cache, cacheKey, fresh, opts?.ttlMs);
  return { cached, fresh, cacheKey };
}

// src/adapter.ts
function homeCacheFromAdapter(adapter, opts) {
  const now = opts?.now ?? (() => Date.now());
  return {
    async get(key) {
      const raw = await adapter.get(key);
      if (raw == null) return null;
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && typeof parsed.v === "string") {
          const exp = parsed.__homeExp;
          if (typeof exp === "number" && exp > 0 && exp <= now()) return null;
          return parsed.v;
        }
      } catch {
      }
      return raw;
    },
    async set(key, value, ttlMs) {
      const ttl = ttlMs ?? opts?.defaultTtlMs ?? 0;
      const envelope = {
        v: value,
        ...ttl > 0 ? { __homeExp: now() + ttl } : {}
      };
      await adapter.set(key, JSON.stringify(envelope));
    }
  };
}

// src/assets.ts
var DIRECT_URL = /^(https?:\/\/|blob:|data:|bfstorage:\/\/)/i;
var FILE_ID = /^[a-f0-9]{24,32}$/i;
var BF_STORAGE = /^bfstorage:\/\/(?:[^/]+\/)?([a-f0-9]{24,32})$/i;
function isDirectAssetUrl(value) {
  return DIRECT_URL.test(value);
}
function isFileIdRef(value) {
  return FILE_ID.test(value);
}
function resolvePublicAssetUrl(ref, baseUrl, portalBaseUrl) {
  const value = (ref ?? "").trim();
  if (!value) return void 0;
  if (DIRECT_URL.test(value)) return value;
  const base = (baseUrl ?? "").trim().replace(/\/+$/, "");
  const portal = (portalBaseUrl ?? "").trim().replace(/\/+$/, "");
  if (value.startsWith("/static/")) {
    return portal ? `${portal}${value}` : value;
  }
  if (!base) return value;
  if (value.startsWith("/")) return `${base}${value}`;
  return value;
}
function fileIdOf(ref) {
  if (FILE_ID.test(ref)) return ref;
  const match = BF_STORAGE.exec(ref);
  return match ? match[1] : void 0;
}
async function resolveLogoUrl(ref, opts) {
  const value = (ref ?? "").trim();
  if (!value) return void 0;
  const fileId = fileIdOf(value);
  if (fileId && opts.command) {
    try {
      const raw = unwrapCommandResult(
        await opts.command.send("anx.file.get-url", { fileId })
      );
      const body = asRecord(raw);
      const url = firstStr(body.url, body.publicUrl, body.downloadUrl);
      if (url) return resolvePublicAssetUrl(url, opts.baseUrl, opts.portalBaseUrl);
    } catch {
      return void 0;
    }
    return void 0;
  }
  return resolvePublicAssetUrl(value, opts.baseUrl, opts.portalBaseUrl);
}

// src/identities.ts
function dedupeIdentities(rows) {
  const seen = /* @__PURE__ */ new Set();
  return rows.filter((row) => {
    if (!row?.key || seen.has(row.key)) return false;
    seen.add(row.key);
    return true;
  });
}
function appletIdentities(ctx, scope = "all") {
  const all = ctx.identities?.length ? ctx.identities : [
    {
      key: ctx.identity.key,
      label: ctx.identity.orgId ? "Organisation" : "Private",
      userId: ctx.identity.userId,
      orgId: ctx.identity.orgId,
      kind: ctx.identity.orgId ? "org" : "private"
    }
  ];
  const filtered = scope === "all" ? all : all.filter(
    (row) => scope === "org" ? row.kind === "org" || Boolean(row.orgId) : row.kind === "private" && !row.orgId
  );
  return dedupeIdentities(filtered);
}
function appletCacheScope(ctx) {
  const rows = ctx.identities?.length ? ctx.identities : [];
  if (!rows.length) return ctx.identity.key;
  return rows.map((row) => row.key).sort().join(",");
}
async function sendAsIdentity(ctx, identity, command, payload) {
  if (ctx.sendAs) return ctx.sendAs(identity.key, command, payload);
  return ctx.command.send(command, payload);
}
async function sendAsIdentityKey(ctx, identityKey, command, payload) {
  const hit = identityKey ? ctx.identities?.find((row) => row.key === identityKey) : void 0;
  if (hit) return sendAsIdentity(ctx, hit, command, payload);
  return ctx.command.send(command, payload);
}
async function fanOutIdentities(identities, load) {
  const settled = await Promise.all(
    identities.map(async (identity) => {
      try {
        return { ok: true, items: await load(identity) };
      } catch (error) {
        return { ok: false, items: [], error };
      }
    })
  );
  return {
    items: settled.flatMap((row) => row.items),
    failed: settled.filter((row) => !row.ok).length,
    error: settled.find((row) => !row.ok)?.error
  };
}
function dedupeBy(items, key) {
  const seen = /* @__PURE__ */ new Set();
  return items.filter((item) => {
    const id = key(item);
    if (!id || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
function sortByDateDesc(items, date) {
  return [...items].sort((a, b) => {
    const at = Date.parse(date(a) ?? "");
    const bt = Date.parse(date(b) ?? "");
    if (Number.isNaN(at) && Number.isNaN(bt)) return 0;
    if (Number.isNaN(at)) return 1;
    if (Number.isNaN(bt)) return -1;
    return bt - at;
  });
}

// src/registry.ts
var registry = /* @__PURE__ */ new Map();
function defineHomeWidget(def) {
  if (!def?.id) throw new Error("A home widget needs a stable id");
  if (typeof def.load !== "function") {
    throw new Error(`Home widget "${def.id}" needs a load() function`);
  }
  return def;
}
function registerHomeWidget(def) {
  registry.set(def.id, defineHomeWidget(def));
}
function registerHomeWidgets(defs) {
  for (const def of defs) registerHomeWidget(def);
}
function getHomeWidgets() {
  return Array.from(registry.values());
}
function resetHomeWidgets() {
  registry.clear();
}
function orderOf(def, config) {
  const explicit = config.order?.[def.id];
  if (typeof explicit === "number" && Number.isFinite(explicit)) return explicit;
  return typeof def.order === "number" && Number.isFinite(def.order) ? def.order : 100;
}
function resolveHomeLayout(config = {}, defs = getHomeWidgets()) {
  const byId = /* @__PURE__ */ new Map();
  for (const def of defs) if (!byId.has(def.id)) byId.set(def.id, def);
  const hidden = new Set(config.hidden ?? []);
  const explicitIds = (config.widgets ?? []).filter((id) => byId.has(id));
  const explicitSet = new Set(explicitIds);
  const explicit = explicitIds.map((id) => byId.get(id));
  const rest = Array.from(byId.values()).filter(
    (def) => !explicitSet.has(def.id) && !hidden.has(def.id) && def.defaultVisible !== false
  );
  rest.sort(
    (a, b) => orderOf(a, config) - orderOf(b, config) || a.id.localeCompare(b.id)
  );
  return [...explicit, ...rest].filter((def) => !hidden.has(def.id));
}

// src/widgets/notifications.ts
var DEEP_LINK_KEYS = ["deepLink", "deep_link", "url", "link", "href"];
var PRIORITY_RANK = {
  lowest: 0,
  low: 1,
  normal: 2,
  high: 3,
  highest: 4
};
function notificationNeedsAttention(priority, urgent) {
  if (urgent) return true;
  return (PRIORITY_RANK[(priority ?? "normal").toLowerCase()] ?? 0) >= PRIORITY_RANK.high;
}
function deepLinkOf(rec) {
  for (const container of [rec, asRecord(rec.data), asRecord(rec.presentation), asRecord(rec.meta)]) {
    for (const key of DEEP_LINK_KEYS) {
      const hit = firstStr(container[key]);
      if (hit) return hit;
    }
  }
  return void 0;
}
function tagsOf(rec) {
  const tags = listFrom(rec, "tags").map((tag2) => str(tag2)).filter((tag2) => Boolean(tag2));
  return tags.length ? tags : void 0;
}
function toItem(raw) {
  const rec = asRecord(raw);
  const id = firstStr(rec.id, rec._id, rec.notificationId);
  const title = firstStr(rec.title);
  if (!id || !title) return null;
  const actions = listFrom(rec, "actions");
  const source = asRecord(rec.source);
  const priority = str(rec.priority);
  return {
    id,
    title,
    body: str(rec.body),
    createdAt: iso(rec.createdAt),
    read: Boolean(rec.readAt) || rec.read === true,
    priority,
    type: str(rec.type),
    urgent: rec.urgent === true,
    attention: notificationNeedsAttention(priority, rec.urgent === true),
    sourceLabel: firstStr(rec.sourceLabel, source.label, source.name),
    sourceKind: firstStr(rec.sourceKind, source.kind),
    sourceOrgId: firstStr(source.orgId, rec.sourceOrgId),
    avatarUrl: firstStr(rec.avatarUrl, source.avatarUrl, asRecord(rec.data).avatarUrl),
    tags: tagsOf(rec),
    deepLink: deepLinkOf(rec),
    appId: firstStr(rec.oauthClientId, source.oauthClientId, source.clientId),
    actionCount: actions.length || void 0
  };
}
async function hydrateSourceAvatars(items, ctx) {
  const appIds = Array.from(
    new Set(items.map((item) => item.appId).filter((id) => Boolean(id)))
  );
  const resolved = /* @__PURE__ */ new Map();
  await Promise.all(
    appIds.map(async (appId) => {
      try {
        const body = asRecord(
          unwrapCommandResult(
            await ctx.command.send("anx.oauth2.client.public-branding", { clientId: appId })
          )
        );
        const url = await resolveLogoUrl(firstStr(body.logoFileRef, body.logoUrl), {
          baseUrl: ctx.publicFilesBaseUrl,
          portalBaseUrl: ctx.portalBaseUrl,
          command: ctx.command
        });
        if (url) resolved.set(appId, url);
      } catch {
      }
    })
  );
  const identities = ctx.identities ?? [];
  return items.map((item) => {
    if (item.avatarUrl) return item;
    if (item.appId && resolved.has(item.appId)) {
      return { ...item, avatarUrl: resolved.get(item.appId) };
    }
    if (item.sourceKind === "org" && item.sourceOrgId) {
      const hit = identities.find((identity) => identity.orgId === item.sourceOrgId);
      if (hit?.avatarUrl) return { ...item, avatarUrl: hit.avatarUrl };
    }
    if (item.sourceKind === "user") {
      const hit = identities.find((identity) => identity.kind === "private");
      if (hit?.avatarUrl) return { ...item, avatarUrl: hit.avatarUrl };
    }
    return item;
  });
}
function markReadAction(item) {
  if (item.read) return [];
  return [
    {
      id: "mark-read",
      titleKey: "home.notifications.markRead",
      async perform(ctx) {
        await sendAsIdentityKey(ctx, item.identityKey, "anx.notification.mark-read", {
          notificationId: item.id
        });
      }
    }
  ];
}
var notificationsWidget = {
  id: "notifications",
  titleKey: "home.notifications.title",
  order: 10,
  refreshOn: ["notification", "notification:unread"],
  itemActions: (item) => markReadAction(item),
  async load(ctx) {
    const identities = appletIdentities(ctx, "all");
    const merged = [];
    let total = 0;
    let unreadTotal = 0;
    let attentionTotal = 0;
    let failed = 0;
    let firstError;
    await Promise.all(
      identities.map(async (identity) => {
        try {
          const [latest, unread] = await Promise.all([
            sendAsIdentity(ctx, identity, "anx.notification.list", { limit: 4 }).then(
              unwrapCommandResult
            ),
            sendAsIdentity(ctx, identity, "anx.notification.list", {
              unreadOnly: true,
              limit: 50
            }).then(unwrapCommandResult).catch(() => null)
          ]);
          const rows = listFrom(latest, "notifications").map(toItem).filter((item) => item !== null).map((item) => ({
            ...item,
            identityKey: identity.key,
            identityLabel: identity.label
          }));
          merged.push(...rows);
          total += num(asRecord(latest).total) ?? rows.length;
          if (unread) {
            const unreadItems = listFrom(unread, "notifications").map(toItem).filter((item) => item !== null);
            unreadTotal += num(asRecord(unread).total) ?? unreadItems.length;
            attentionTotal += unreadItems.filter((item) => item.attention).length;
          } else {
            unreadTotal += rows.filter((item) => !item.read).length;
            attentionTotal += rows.filter((item) => !item.read && item.attention).length;
          }
        } catch (error) {
          failed += 1;
          if (!firstError) firstError = error;
        }
      })
    );
    const items = sortByDateDesc(
      dedupeBy(merged, (item) => item.id),
      (item) => item.createdAt
    ).slice(0, 4);
    const hydrated = await hydrateSourceAvatars(items, ctx);
    const stats = [
      {
        id: "unread",
        labelKey: "home.notifications.unread",
        value: unreadTotal,
        tone: "muted"
      },
      {
        id: "important",
        labelKey: "home.notifications.important",
        value: attentionTotal,
        tone: attentionTotal > 0 ? "warning" : "muted"
      }
    ];
    if (!hydrated.length) {
      if (firstError && failed === identities.length) throw firstError;
      return { status: "empty", data: [], total: 0, stats, partial: failed > 0 };
    }
    return {
      status: "ok",
      data: hydrated,
      total: Math.max(total, hydrated.length),
      stats,
      partial: failed > 0
    };
  }
};

// src/widgets/recent-messages.ts
var RECENT_MESSAGE_VARIANTS = [
  { id: "unread", titleKey: "home.recentMessages.unread" },
  { id: "pending", titleKey: "home.recentMessages.pending" }
];
var GATE_LABEL = {
  first_contact: "First contact",
  new_conversation: "New conversation",
  outbound_message: "Outbound message",
  contact_reach: "Contact reach",
  supervisor_join: "Supervisor join",
  conversation_access: "Conversation access",
  tool_call: "Tool call"
};
async function settle(fn) {
  try {
    return await fn();
  } catch {
    return null;
  }
}
async function loadAgentNames(ctx, identity) {
  const [org, pub] = await Promise.all([
    settle(
      () => sendAsIdentity(ctx, identity, "anx.ai-agents.virtual-employees.list", {}).then(
        unwrapCommandResult
      )
    ),
    settle(
      () => sendAsIdentity(ctx, identity, "anx.ai-agents.virtual-employees.list-public", {}).then(
        unwrapCommandResult
      )
    )
  ]);
  const map = /* @__PURE__ */ new Map();
  for (const rail of [org, pub]) {
    if (!rail) continue;
    for (const raw of listFrom(rail, "virtualEmployees", "employees", "agents")) {
      const rec = asRecord(raw);
      const name = firstStr(rec.name);
      if (!name) continue;
      for (const key of [firstStr(rec.employeeId), firstStr(rec._id), firstStr(rec.id)]) {
        if (key) map.set(key, name);
      }
    }
  }
  return map;
}
function tag(item, identity) {
  return { ...item, identityKey: identity.key, identityLabel: identity.label };
}
function conversationOf(raw) {
  const rec = asRecord(raw);
  const conversationId = firstStr(rec.conversationId);
  if (!conversationId) return null;
  const unread = num(rec.unreadCount) ?? 0;
  if (unread <= 0) return null;
  const role = str(rec.conversationRole);
  if (role && role !== "primary") return null;
  const agentId = firstStr(rec.agentId, rec.virtualEmployeeId);
  return {
    id: conversationId,
    kind: "conversation",
    title: firstStr(rec.agentName, rec.title) || "Agent",
    subtitle: firstStr(rec.lastMessagePreview, rec.oneLineSummary),
    updatedAt: iso(rec.lastMessageAt) ?? iso(rec.updatedAt),
    unreadCount: unread,
    conversationId,
    agentId,
    avatarUrl: firstStr(rec.avatarUrl)
  };
}
function contactRequestOf(raw, identity) {
  const rec = asRecord(raw);
  const requestId = firstStr(rec.requestId, rec.id, rec._id);
  if (!requestId) return null;
  const peer = asRecord(rec.peer);
  const name = firstStr(peer.displayName) || "Contact request";
  const message = str(rec.message);
  return tag(
    {
      id: requestId,
      kind: "contact_request",
      title: name,
      subtitle: message || "Wants to connect",
      updatedAt: iso(rec.createdAt),
      avatarUrl: firstStr(peer.avatarUrl),
      review: {
        title: "Review contact request",
        summary: message || `${name} wants to connect.`,
        details: [{ label: "From", value: name }],
        approve: {
          command: "anx.communicate.contacts.request.accept",
          payload: { requestId }
        },
        deny: {
          command: "anx.communicate.contacts.request.reject",
          payload: { requestId }
        },
        identityKey: identity.key
      }
    },
    identity
  );
}
function approvalOf(raw, identity, agentNames) {
  const rec = asRecord(raw);
  const approvalId = firstStr(rec.approvalId, rec._id);
  if (!approvalId) return null;
  const gate = str(rec.gateKind);
  const command = str(rec.commandName);
  const preview = firstStr(rec.preview, rec.context);
  const agentRef = firstStr(rec.virtualEmployeeId);
  const agentName = (agentRef ? agentNames.get(agentRef) : void 0) || agentRef;
  const gateText = gate ? GATE_LABEL[gate] ?? gate : void 0;
  const title = gateText ? `${gateText}${agentName ? ` \xB7 ${agentName}` : ""}` : command || "Agent action";
  const details = [
    agentName ? { label: "Agent", value: agentName } : null,
    gateText || command ? { label: "Action", value: gateText ?? command ?? "" } : null,
    str(rec.channel) ? { label: "Channel", value: String(rec.channel) } : null,
    str(rec.contactKey) ? { label: "Contact", value: String(rec.contactKey) } : null
  ].filter((row) => Boolean(row?.value));
  return tag(
    {
      id: approvalId,
      kind: "approval",
      title,
      subtitle: preview,
      updatedAt: iso(rec.createdAt),
      agentId: agentRef,
      outreach: Boolean(gate && gate !== "tool_call"),
      review: {
        title: "Review agent action",
        summary: preview || command || "An agent is waiting for your decision.",
        details,
        approve: {
          command: "anx.ai-agents.approvals.approve",
          payload: { approvalId }
        },
        deny: {
          command: "anx.ai-agents.approvals.reject",
          payload: { approvalId },
          commentField: "comment"
        },
        identityKey: identity.key
      }
    },
    identity
  );
}
async function loadUnread(ctx) {
  const identities = appletIdentities(ctx, "all");
  const conversations = await fanOutIdentities(identities, async (identity) => {
    const payload = unwrapCommandResult(
      await sendAsIdentity(ctx, identity, "anx.communicate.conversations.list", {
        limit: 50,
        status: "active"
      })
    );
    return listFrom(payload, "conversations").map(conversationOf).filter((item) => item !== null).map((item) => tag(item, identity));
  });
  const requests = await fanOutIdentities(identities, async (identity) => {
    const payload = unwrapCommandResult(
      await sendAsIdentity(ctx, identity, "anx.communicate.contacts.requests.list", {})
    );
    return listFrom(payload, "incoming").map((raw) => contactRequestOf(raw, identity)).filter((item) => item !== null);
  });
  const unreadTotal = conversations.items.reduce(
    (sum, item) => sum + (item.unreadCount ?? 0),
    0
  );
  const requestItems = sortByDateDesc(
    dedupeBy(requests.items, (item) => item.id),
    (item) => item.updatedAt
  );
  const conversationItems = sortByDateDesc(
    dedupeBy(conversations.items, (item) => item.id),
    (item) => item.updatedAt
  );
  const items = [...requestItems, ...conversationItems].slice(0, 8);
  const stats = [
    {
      id: "unread",
      labelKey: "home.recentMessages.unreadCount",
      value: unreadTotal,
      tone: unreadTotal > 0 ? "warning" : "muted"
    },
    {
      id: "requests",
      labelKey: "home.recentMessages.requestCount",
      value: requestItems.length,
      tone: requestItems.length > 0 ? "warning" : "muted"
    }
  ];
  const failed = conversations.failed + requests.failed;
  if (!items.length) {
    const error = conversations.error ?? requests.error;
    if (error && failed === identities.length * 2) throw error;
    return { status: "empty", data: [], stats, partial: failed > 0 };
  }
  return { status: "ok", data: items, stats, partial: failed > 0 };
}
async function loadPending(ctx) {
  const identities = appletIdentities(ctx, "all");
  const namesByKey = /* @__PURE__ */ new Map();
  await Promise.all(
    identities.map(async (identity) => {
      namesByKey.set(identity.key, await loadAgentNames(ctx, identity));
    })
  );
  const approvals = await fanOutIdentities(identities, async (identity) => {
    const payload = unwrapCommandResult(
      await sendAsIdentity(ctx, identity, "anx.ai-agents.approvals.list", {
        status: "pending"
      })
    );
    const names = namesByKey.get(identity.key) ?? /* @__PURE__ */ new Map();
    return listFrom(payload).map((raw) => approvalOf(raw, identity, names)).filter((item) => item !== null);
  });
  const deduped = dedupeBy(approvals.items, (item) => item.id);
  const items = deduped.sort((a, b) => {
    if (Boolean(a.outreach) !== Boolean(b.outreach)) return a.outreach ? -1 : 1;
    return (Date.parse(b.updatedAt ?? "") || 0) - (Date.parse(a.updatedAt ?? "") || 0);
  }).slice(0, 8);
  const outreach = items.filter((item) => item.outreach).length;
  const stats = [
    {
      id: "pending",
      labelKey: "home.recentMessages.pendingCount",
      value: items.length,
      tone: items.length > 0 ? "warning" : "muted"
    },
    {
      id: "outreach",
      labelKey: "home.recentMessages.outreachCount",
      value: outreach,
      tone: outreach > 0 ? "warning" : "muted"
    }
  ];
  if (!items.length) {
    if (approvals.error && approvals.failed === identities.length) throw approvals.error;
    return { status: "empty", data: [], stats, partial: approvals.failed > 0 };
  }
  return { status: "ok", data: items, stats, partial: approvals.failed > 0 };
}
var recentMessagesWidget = {
  id: "recent-messages",
  titleKey: "home.recentMessages.title",
  order: 15,
  defaultVariant: "unread",
  variants: RECENT_MESSAGE_VARIANTS.map((v) => ({ id: v.id, titleKey: v.titleKey })),
  refreshOn: ["message", "notification", "approval", "contact-request"],
  async load(ctx, opts) {
    const variant = opts?.variant === "pending" ? "pending" : "unread";
    return variant === "pending" ? loadPending(ctx) : loadUnread(ctx);
  }
};

// src/widgets/apps.ts
async function settle2(fn) {
  try {
    return { ok: true, value: await fn() };
  } catch (error) {
    return { ok: false, error };
  }
}
function agentOf(raw) {
  const rec = asRecord(raw);
  const id = firstStr(rec.employeeId, rec.id, rec._id);
  const name = firstStr(rec.name, rec.title);
  if (!id || !name) return null;
  const pictures = listFrom(rec, "profilePictures");
  const primary = pictures.find((p) => asRecord(p).primary === true) ?? pictures[0];
  return {
    id,
    employeeId: firstStr(rec.employeeId),
    name,
    title: str(rec.title),
    avatarUrl: firstStr(rec.profilePictureUrl, asRecord(primary).url) || void 0
  };
}
function appOf(raw) {
  const rec = asRecord(raw);
  const clientId = firstStr(rec.clientId, rec.oauthClientId, rec.appClientId);
  const name = firstStr(rec.clientName, rec.name, rec.appName);
  if (!clientId || !name) return null;
  return {
    clientId,
    name,
    logoUrl: firstStr(rec.clientLogoFileRef, rec.logoUrl, rec.logoFileRef),
    homepageUrl: firstStr(
      rec.clientHomepageUrl,
      rec.homepageUrl,
      asRecord(rec.portalLauncher).url
    ),
    tagline: firstStr(rec.clientTagline, rec.tagline)
  };
}
var appsWidget = {
  id: "apps",
  titleKey: "home.apps.title",
  order: 20,
  refreshOn: ["app-install", "app-grant", "agent"],
  async load(ctx) {
    const identities = appletIdentities(ctx, "all");
    const appsById = /* @__PURE__ */ new Map();
    let failed = 0;
    let anyAgentRailFailed = false;
    let firstError;
    await Promise.all(
      identities.map(async (identity) => {
        let grantsRaw;
        try {
          grantsRaw = unwrapCommandResult(
            await sendAsIdentity(ctx, identity, "anx.oauth2.grants.list", {
              status: "active",
              limit: 100
            })
          );
        } catch (error) {
          failed += 1;
          if (!firstError) firstError = error;
          return;
        }
        const [orgAgents, publicAgents, installs] = await Promise.all([
          settle2(
            () => sendAsIdentity(ctx, identity, "anx.ai-agents.virtual-employees.list", {}).then(
              unwrapCommandResult
            )
          ),
          settle2(
            () => sendAsIdentity(ctx, identity, "anx.ai-agents.virtual-employees.list-public", {}).then(
              unwrapCommandResult
            )
          ),
          settle2(
            () => sendAsIdentity(ctx, identity, "anx.ai-agents.app-installs.list", {}).then(
              unwrapCommandResult
            )
          )
        ]);
        if (!orgAgents.ok || !publicAgents.ok || !installs.ok) anyAgentRailFailed = true;
        const agentsById = /* @__PURE__ */ new Map();
        for (const rail of [orgAgents, publicAgents]) {
          if (!rail.ok) continue;
          for (const raw of listFrom(rail.value, "virtualEmployees", "employees", "agents")) {
            const rec = asRecord(raw);
            const agent = agentOf(rec);
            if (!agent) continue;
            const key = agent.employeeId || agent.id;
            if (agentsById.has(key)) continue;
            agentsById.set(key, {
              ...agent,
              oauthClientId: firstStr(rec.oauthClientId, rec.appClientId)
            });
          }
        }
        const installsByApp = /* @__PURE__ */ new Map();
        if (installs.ok) {
          for (const raw of listFrom(installs.value, "installs")) {
            const rec = asRecord(raw);
            if (rec.enabled === false) continue;
            const clientId = firstStr(rec.oauthClientId, rec.clientId);
            const target = asRecord(rec.target);
            const agentId = firstStr(target.veId, target.systemKey, rec.targetKey);
            if (!clientId) continue;
            const bucket = installsByApp.get(clientId) ?? [];
            if (agentId && !bucket.includes(agentId)) bucket.push(agentId);
            installsByApp.set(clientId, bucket);
          }
        }
        for (const raw of listFrom(grantsRaw, "items", "grants")) {
          const base = appOf(raw);
          if (!base) continue;
          const current = appsById.get(base.clientId) ?? {
            ...base,
            agents: /* @__PURE__ */ new Map(),
            installedOnAgentIds: /* @__PURE__ */ new Set()
          };
          if (!current.logoUrl && base.logoUrl) current.logoUrl = base.logoUrl;
          if (!current.homepageUrl && base.homepageUrl) current.homepageUrl = base.homepageUrl;
          if (!current.tagline && base.tagline) current.tagline = base.tagline;
          for (const agent of agentsById.values()) {
            if (agent.oauthClientId !== base.clientId) continue;
            const key = agent.employeeId || agent.id;
            if (!current.agents.has(key)) {
              const { oauthClientId: _drop, ...rest } = agent;
              current.agents.set(key, rest);
            }
          }
          for (const agentId of installsByApp.get(base.clientId) ?? []) {
            current.installedOnAgentIds.add(agentId);
          }
          appsById.set(base.clientId, current);
        }
      })
    );
    const apps = Array.from(appsById.values()).map((app) => ({
      clientId: app.clientId,
      name: app.name,
      logoUrl: app.logoUrl,
      homepageUrl: app.homepageUrl,
      tagline: app.tagline,
      agents: Array.from(app.agents.values()),
      installedOnAgentIds: Array.from(app.installedOnAgentIds)
    }));
    const brandingLogos = /* @__PURE__ */ new Map();
    await Promise.all(
      apps.filter((app) => !app.logoUrl).map(async (app) => {
        try {
          const body = asRecord(
            unwrapCommandResult(
              await ctx.command.send("anx.oauth2.client.public-branding", {
                clientId: app.clientId
              })
            )
          );
          const ref = firstStr(body.logoFileRef, body.logoUrl);
          if (ref) brandingLogos.set(app.clientId, ref);
        } catch {
        }
      })
    );
    const withLogos = await Promise.all(
      apps.map(async (app) => ({
        ...app,
        logoUrl: await resolveLogoUrl(app.logoUrl || brandingLogos.get(app.clientId), {
          baseUrl: ctx.publicFilesBaseUrl,
          portalBaseUrl: ctx.portalBaseUrl,
          command: ctx.command
        })
      }))
    );
    if (!withLogos.length) {
      if (firstError && failed === identities.length) throw firstError;
      return { status: "empty", data: [], partial: failed > 0 };
    }
    return {
      status: "ok",
      data: withLogos,
      partial: failed > 0 || anyAgentRailFailed
    };
  }
};

// src/widgets/work.ts
var WORK_VARIANTS = [
  { id: "tasks", titleKey: "home.work.tasks" },
  { id: "notes", titleKey: "home.work.notes" },
  { id: "crm", titleKey: "home.work.crm" }
];
function deepLinkOf2(rec) {
  const direct = firstStr(rec.deepLink, rec.url, rec.href);
  if (direct) return direct;
  for (const link of listFrom(rec, "links")) {
    const url = firstStr(asRecord(link).url, asRecord(link).deepLink);
    if (url) return url;
  }
  return void 0;
}
function taskOf(raw) {
  const rec = asRecord(raw);
  const id = firstStr(rec.id, rec._id, rec.taskId);
  const title = firstStr(rec.title, rec.label);
  if (!id || !title) return null;
  return {
    id,
    kind: "task",
    title,
    subtitle: str(rec.description),
    status: str(rec.status),
    priority: str(rec.priority),
    dueAt: iso(rec.dueDate),
    updatedAt: iso(rec.updatedAt),
    deepLink: deepLinkOf2(rec),
    source: str(rec.source),
    providerId: str(rec.providerId)
  };
}
function noteOf(raw) {
  const rec = asRecord(raw);
  const id = firstStr(rec.id, rec._id, rec.noteId);
  const title = firstStr(rec.title, rec.label);
  if (!id || !title) return null;
  const body = str(rec.body);
  return {
    id,
    kind: "note",
    title,
    subtitle: body ? body.slice(0, 160) : void 0,
    updatedAt: iso(rec.updatedAt),
    deepLink: deepLinkOf2(rec),
    source: str(rec.source),
    providerId: str(rec.providerId)
  };
}
function crmOf(raw) {
  const rec = asRecord(raw);
  const id = firstStr(rec.id, rec._id, rec.interactionId);
  const leadTitle = firstStr(rec.leadTitle);
  const subject = firstStr(rec.subject);
  const content = str(rec.content);
  const title = subject || leadTitle || (content ? content.slice(0, 80) : void 0);
  if (!id || !title) return null;
  return {
    id,
    kind: "crm",
    title,
    subtitle: leadTitle && leadTitle !== title ? leadTitle : content?.slice(0, 160),
    status: firstStr(rec.type, rec.direction),
    updatedAt: iso(rec.createdAt),
    deepLink: deepLinkOf2(rec)
  };
}
function withIdentity(item, identity) {
  return { ...item, identityKey: identity.key, identityLabel: identity.label };
}
var OBJECT_TYPE = {
  tasks: "generic:task",
  notes: "generic:note"
};
var NATIVE_COMMAND = {
  tasks: "anx.tasks.list",
  notes: "anx.notes.list"
};
async function loadWorkRows(ctx, identity, variant, limit) {
  try {
    const payload = unwrapCommandResult(
      await sendAsIdentity(ctx, identity, "anx.objects.list", {
        type: OBJECT_TYPE[variant],
        limit
      })
    );
    return listFrom(payload);
  } catch {
    const payload = unwrapCommandResult(
      await sendAsIdentity(ctx, identity, NATIVE_COMMAND[variant], {
        ...identity.orgId ? { orgId: identity.orgId } : {},
        limit
      })
    );
    return listFrom(payload);
  }
}
function orgGap(kind) {
  return {
    status: "permission",
    data: [],
    gap: {
      kind: "org_access",
      message: `${kind} need an organisation membership on this client.`
    }
  };
}
var workWidget = {
  id: "work",
  titleKey: "home.work.title",
  order: 30,
  defaultVariant: "tasks",
  variants: WORK_VARIANTS.map((v) => ({ id: v.id, titleKey: v.titleKey })),
  refreshOn: ["task", "note", "crm"],
  async load(ctx, opts) {
    const variant = opts?.variant || "tasks";
    if (variant === "notes") {
      const identities2 = appletIdentities(ctx, "all");
      const out2 = await fanOutIdentities(identities2, async (identity) => {
        const rows = await loadWorkRows(ctx, identity, "notes", 6);
        return rows.map(noteOf).filter((item) => item !== null).map((item) => withIdentity(item, identity));
      });
      const items2 = sortByDateDesc(dedupeBy(out2.items, (item) => item.id), (item) => item.updatedAt).slice(
        0,
        6
      );
      if (!items2.length && out2.failed === identities2.length && out2.error) throw out2.error;
      return items2.length ? { status: "ok", data: items2, partial: out2.failed > 0 } : { status: "empty", data: [], partial: out2.failed > 0 };
    }
    const identities = appletIdentities(ctx, "org");
    if (!identities.length) return orgGap(variant);
    const out = await fanOutIdentities(identities, async (identity) => {
      if (variant === "crm") {
        const payload = unwrapCommandResult(
          await sendAsIdentity(ctx, identity, "anx.crm.interaction.recent", {
            ...identity.orgId ? { orgId: identity.orgId } : {},
            limit: 6
          })
        );
        return listFrom(payload).map(crmOf).filter((item) => item !== null).map((item) => withIdentity(item, identity));
      }
      const rows = await loadWorkRows(ctx, identity, "tasks", 6);
      return rows.map(taskOf).filter((item) => item !== null).map((item) => withIdentity(item, identity));
    });
    if (!out.items.length && out.failed === identities.length) {
      if (out.error) throw out.error;
      return {
        status: "permission",
        data: [],
        gap: {
          kind: "org_access",
          message: `Could not read ${variant} for your organisations.`
        }
      };
    }
    const items = sortByDateDesc(
      dedupeBy(out.items, (item) => item.id),
      (item) => item.updatedAt ?? item.dueAt
    ).slice(0, 6);
    return items.length ? { status: "ok", data: items, partial: out.failed > 0 } : { status: "empty", data: [], partial: out.failed > 0 };
  }
};

// src/widgets/workspaces.ts
var WORKSPACE_VARIANTS = [
  { id: "workspaces", titleKey: "home.workspaces.workspaces" },
  { id: "canvases", titleKey: "home.workspaces.canvases" }
];
var MARKDOWN_MIME = /^text\/(x-)?markdown\b/i;
var MARKDOWN_FILE = /\.md$/i;
var PLAN_FILE = /\.plan\.md$/i;
function isMarkdown(item) {
  const label = firstStr(item.label, item.title, item.fileName) ?? "";
  const mime = str(item.mimeType) ?? "";
  return MARKDOWN_FILE.test(label) || MARKDOWN_MIME.test(mime);
}
function workspaceOf(raw, identity) {
  const rec = asRecord(raw);
  const id = firstStr(rec.id, rec._id, rec.workspaceId);
  const name = firstStr(rec.name, rec.title);
  if (!id || !name) return null;
  const items = listFrom(rec, "items").filter(
    (entry) => Boolean(entry && typeof entry === "object")
  );
  return {
    id,
    name,
    updatedAt: iso(rec.updatedAt) ?? iso(rec.createdAt),
    accessMode: firstStr(rec.accessMode, rec.ownerScope),
    itemCount: num(rec.itemCount) ?? items.length,
    items,
    identityKey: identity.key,
    identityLabel: identity.label
  };
}
async function loadWorkspaces(ctx) {
  const identities = appletIdentities(ctx, "all");
  const out = await fanOutIdentities(identities, async (identity) => {
    const payload = unwrapCommandResult(
      await sendAsIdentity(ctx, identity, "anx.workspace.list.all", {
        limit: 20,
        offset: 0,
        visibility: "all"
      })
    );
    return listFrom(payload, "workspaces").map((raw) => workspaceOf(raw, identity)).filter((row) => row !== null);
  });
  if (!out.items.length && out.failed === identities.length && out.error) throw out.error;
  return sortByDateDesc(dedupeBy(out.items, (row) => row.id), (row) => row.updatedAt);
}
async function loadWorkspaceTab(ctx) {
  const workspaces = await loadWorkspaces(ctx);
  const items = workspaces.slice(0, 8).map((row) => ({
    id: row.id,
    kind: "workspace",
    title: row.name,
    subtitle: [row.accessMode, `${row.itemCount} item${row.itemCount === 1 ? "" : "s"}`].filter(Boolean).join(" \xB7 "),
    updatedAt: row.updatedAt,
    itemCount: row.itemCount,
    accessMode: row.accessMode,
    workspaceId: row.id,
    workspaceName: row.name,
    identityKey: row.identityKey,
    identityLabel: row.identityLabel
  }));
  const stats = [
    {
      id: "workspaces",
      labelKey: "home.workspaces.count",
      value: workspaces.length,
      tone: workspaces.length ? "muted" : "muted"
    }
  ];
  return items.length ? { status: "ok", data: items, stats } : { status: "empty", data: [], stats };
}
async function loadCanvasTab(ctx) {
  const workspaces = await loadWorkspaces(ctx);
  const canvases = [];
  for (const workspace of workspaces) {
    for (const item of workspace.items) {
      const fileId = firstStr(item.fileId);
      const entityType = str(item.entityType);
      const folderId = firstStr(item.folderId) ?? (entityType === "storage_folder" ? firstStr(item.entityId, item.id) : void 0);
      if (!fileId && !folderId) continue;
      if (!folderId && !isMarkdown(item)) continue;
      const fileName = firstStr(item.label, item.title, item.fileName) ?? "canvas.md";
      const plan = !folderId && PLAN_FILE.test(fileName);
      canvases.push({
        id: `${workspace.id}:${folderId ?? fileId}`,
        kind: "canvas",
        title: fileName.replace(/\.plan\.md$/i, "").replace(/\.md$/i, ""),
        subtitle: `${workspace.name}${plan ? " \xB7 plan" : folderId ? " \xB7 mini-app" : " \xB7 markdown"}`,
        updatedAt: workspace.updatedAt,
        workspaceId: workspace.id,
        workspaceName: workspace.name,
        fileId,
        folderId,
        fileName,
        mimeType: firstStr(item.mimeType) ?? "text/markdown",
        plan,
        identityKey: workspace.identityKey,
        identityLabel: workspace.identityLabel
      });
    }
  }
  const sorted = sortByDateDesc(
    canvases.sort((a, b) => Number(Boolean(b.plan)) - Number(Boolean(a.plan))),
    (item) => item.updatedAt
  ).slice(0, 8);
  const stats = [
    {
      id: "canvases",
      labelKey: "home.workspaces.canvasCount",
      value: sorted.length,
      tone: "muted"
    }
  ];
  return sorted.length ? { status: "ok", data: sorted, stats } : { status: "empty", data: [], stats };
}
var workspacesWidget = {
  id: "workspaces",
  titleKey: "home.workspaces.title",
  order: 35,
  defaultVariant: "workspaces",
  variants: WORKSPACE_VARIANTS.map((v) => ({ id: v.id, titleKey: v.titleKey })),
  refreshOn: ["workspace", "file", "storage"],
  async load(ctx, opts) {
    const variant = opts?.variant === "canvases" ? "canvases" : "workspaces";
    return variant === "canvases" ? loadCanvasTab(ctx) : loadWorkspaceTab(ctx);
  }
};

// src/widgets/recent-files.ts
function toItem2(raw) {
  const rec = asRecord(raw);
  const id = firstStr(rec._id, rec.id, rec.fileId);
  const name = firstStr(rec.originalName, rec.name, rec.fileName);
  if (!id || !name) return null;
  const workspaceId = firstStr(rec.workspaceId);
  const folderId = firstStr(rec.folderId);
  return {
    id,
    name,
    kind: /\.canvas\.md$/i.test(name) ? "canvas" : "file",
    module: firstStr(rec.module),
    contentType: firstStr(rec.contentType, rec.mimeType),
    sizeBytes: num(rec.sizeBytes),
    updatedAt: iso(rec.updatedAt) ?? iso(rec.createdAt),
    workspaceId,
    ...folderId ? { folderId } : {},
    source: workspaceId ? "workspace" : "storage",
    sourceId: workspaceId,
    openPath: workspaceId ? `bfstorage://${workspaceId}/${id}` : `bfstorage://${id}`
  };
}
async function loadFolderNames(ctx, identity, workspaceId) {
  const map = /* @__PURE__ */ new Map();
  const payload = await settle3(
    () => sendAsIdentity(ctx, identity, "anx.storage.workspace.folder.list", {
      workspaceId,
      parentFolderId: "*"
    }).then(unwrapCommandResult)
  );
  for (const raw of listFrom(payload, "items")) {
    const rec = asRecord(raw);
    const id = firstStr(rec._id, rec.id, rec.folderId);
    const name = firstStr(rec.name, rec.title);
    if (id && name) map.set(id, { name, isCanvas: /\.canvas\.md$/i.test(name) });
  }
  return map;
}
async function settle3(fn) {
  try {
    return await fn();
  } catch {
    return null;
  }
}
async function loadSourceNames(ctx, identity) {
  const map = /* @__PURE__ */ new Map();
  const [workspaces, rooms] = await Promise.all([
    settle3(
      () => sendAsIdentity(ctx, identity, "anx.workspace.list.all", {
        limit: 100,
        visibility: "all"
      }).then(unwrapCommandResult)
    ),
    settle3(
      () => sendAsIdentity(ctx, identity, "anx.data-room.list", {
        limit: 100
      }).then(unwrapCommandResult)
    )
  ]);
  for (const raw of listFrom(workspaces, "workspaces")) {
    const rec = asRecord(raw);
    const id = firstStr(rec.id, rec._id, rec.workspaceId);
    const name = firstStr(rec.name, rec.title);
    if (id && name) map.set(`${identity.key}|${id}`, { kind: "workspace", name });
  }
  for (const raw of listFrom(rooms, "dataRooms", "rooms")) {
    const rec = asRecord(raw);
    const id = firstStr(rec.id, rec._id, rec.dataRoomId);
    const name = firstStr(rec.name, rec.title);
    if (id && name) map.set(`${identity.key}|${id}`, { kind: "data_room", name });
  }
  return map;
}
var recentFilesWidget = {
  id: "recent-files",
  titleKey: "home.recentFiles.title",
  order: 40,
  refreshOn: ["file", "storage"],
  async load(ctx) {
    const identities = appletIdentities(ctx, "all");
    const out = await fanOutIdentities(identities, async (identity) => {
      const payload = unwrapCommandResult(
        await sendAsIdentity(ctx, identity, "anx.file.list", { limit: 6 })
      );
      return listFrom(payload).map(toItem2).filter((item) => item !== null).map((item) => ({
        ...item,
        identityKey: identity.key,
        identityLabel: identity.label
      }));
    });
    const items = sortByDateDesc(
      dedupeBy(out.items, (item) => item.id),
      (item) => item.updatedAt
    ).slice(0, 6);
    if (!items.length) {
      if (out.failed === identities.length && out.error) throw out.error;
      return { status: "empty", data: [], partial: out.failed > 0 };
    }
    const identityByKey = new Map(identities.map((identity) => [identity.key, identity]));
    const workspaceKeys = Array.from(
      new Set(items.filter((item) => item.workspaceId).map((item) => item.identityKey))
    ).filter((key) => Boolean(key));
    const sourceMaps = /* @__PURE__ */ new Map();
    await Promise.all(
      workspaceKeys.map(async (key) => {
        const identity = identityByKey.get(key);
        if (identity) sourceMaps.set(key, await loadSourceNames(ctx, identity));
      })
    );
    const labelled = items.map((item) => {
      if (!item.workspaceId || !item.identityKey) return item;
      const hit = sourceMaps.get(item.identityKey)?.get(`${item.identityKey}|${item.workspaceId}`);
      return {
        ...item,
        source: hit?.kind ?? "workspace",
        sourceName: hit?.name ?? item.workspaceId
      };
    });
    const folderMaps = /* @__PURE__ */ new Map();
    const folderKeys = Array.from(
      new Set(
        labelled.filter((item) => item.folderId && item.workspaceId && item.identityKey).map((item) => `${item.identityKey}|${item.workspaceId}`)
      )
    );
    await Promise.all(
      folderKeys.map(async (key) => {
        const [identityKey, workspaceId] = key.split("|");
        const identity = identityByKey.get(identityKey);
        if (identity) folderMaps.set(key, await loadFolderNames(ctx, identity, workspaceId));
      })
    );
    const bundled = /* @__PURE__ */ new Map();
    for (const item of labelled) {
      if (item.folderId && item.workspaceId && item.identityKey) {
        const folder = folderMaps.get(`${item.identityKey}|${item.workspaceId}`)?.get(item.folderId);
        if (folder?.isCanvas) {
          const key = `${item.identityKey}|${item.folderId}`;
          if (!bundled.has(key)) {
            bundled.set(key, {
              ...item,
              id: item.folderId,
              name: folder.name,
              kind: "canvas",
              folderId: item.folderId,
              url: void 0,
              openPath: `bfstorage://${item.workspaceId}/${item.folderId}`
            });
          }
          continue;
        }
      }
      bundled.set(`${item.identityKey}|${item.id}`, item);
    }
    const withUrls = await Promise.all(
      Array.from(bundled.values()).map(async (item) => {
        if (item.kind === "canvas" && item.folderId) return item;
        try {
          const body = asRecord(
            unwrapCommandResult(
              await sendAsIdentityKey(ctx, item.identityKey, "anx.file.display-url", {
                fileId: item.id
              })
            )
          );
          const url = firstStr(body.url, body.publicUrl, body.downloadUrl);
          return url ? {
            ...item,
            url: resolvePublicAssetUrl(url, ctx.publicFilesBaseUrl, ctx.portalBaseUrl)
          } : item;
        } catch {
          return item;
        }
      })
    );
    return { status: "ok", data: withUrls, partial: out.failed > 0 };
  }
};

// src/widgets/action-inbox.ts
function toItem3(raw) {
  const rec = asRecord(raw);
  const title = firstStr(rec.title);
  if (!title) return null;
  const source = firstStr(rec.source) || "nexus";
  const id = firstStr(rec.itemId, rec.id, rec._id) || `${source}:${title}`;
  const actions = listFrom(rec, "actions").map((a) => firstStr(a)).filter((a) => Boolean(a));
  return {
    id,
    source,
    title,
    subtitle: firstStr(rec.subtitle),
    urgency: firstStr(rec.urgency),
    priority: firstStr(rec.priority, rec.priorityLabel),
    dueAt: iso(rec.dueAt),
    deepLink: firstStr(rec.deepLink, rec.url),
    actions
  };
}
var actionInboxWidget = {
  id: "action-inbox",
  titleKey: "home.actions.title",
  order: 50,
  defaultVisible: false,
  refreshOn: ["approval", "notification", "security"],
  async load(ctx) {
    const identities = appletIdentities(ctx, "all");
    const out = await fanOutIdentities(identities, async (identity) => {
      const payload = unwrapCommandResult(
        await sendAsIdentity(ctx, identity, "anx.action-inbox.list", { limit: 6 })
      );
      return listFrom(payload).map(toItem3).filter((item) => item !== null).map((item) => ({
        ...item,
        identityKey: identity.key,
        identityLabel: identity.label
      }));
    });
    const items = dedupeBy(out.items, (item) => `${item.source}:${item.id}`).slice(0, 6);
    if (!items.length && out.failed === identities.length && out.error) throw out.error;
    return items.length ? { status: "ok", data: items, partial: out.failed > 0 } : { status: "empty", data: [], partial: out.failed > 0 };
  }
};

// src/index.ts
var NATIVE_HOME_WIDGETS = [
  notificationsWidget,
  recentMessagesWidget,
  appsWidget,
  workWidget,
  workspacesWidget,
  recentFilesWidget,
  actionInboxWidget
];
var NATIVE_HOME_APPLETS = NATIVE_HOME_WIDGETS;
function registerNativeHomeWidgets() {
  registerHomeWidgets(NATIVE_HOME_WIDGETS);
}
function registerNativeHomeApplets() {
  registerNativeHomeWidgets();
}

exports.HOME_CACHE_TTL_MS = HOME_CACHE_TTL_MS;
exports.HomeCommandError = HomeCommandError;
exports.NATIVE_HOME_APPLETS = NATIVE_HOME_APPLETS;
exports.NATIVE_HOME_WIDGETS = NATIVE_HOME_WIDGETS;
exports.RECENT_MESSAGE_VARIANTS = RECENT_MESSAGE_VARIANTS;
exports.WORKSPACE_VARIANTS = WORKSPACE_VARIANTS;
exports.WORK_VARIANTS = WORK_VARIANTS;
exports.actionInboxWidget = actionInboxWidget;
exports.appletCacheScope = appletCacheScope;
exports.appletIdentities = appletIdentities;
exports.appsWidget = appsWidget;
exports.asArray = asArray;
exports.asRecord = asRecord;
exports.bool = bool;
exports.dedupeBy = dedupeBy;
exports.defineHomeApplet = defineHomeWidget;
exports.defineHomeWidget = defineHomeWidget;
exports.errorCode = errorCode;
exports.errorMessage = errorMessage;
exports.fanOutIdentities = fanOutIdentities;
exports.firstStr = firstStr;
exports.getHomeApplets = getHomeWidgets;
exports.getHomeWidgets = getHomeWidgets;
exports.homeAppletCacheKey = homeCacheKey;
exports.homeCacheFromAdapter = homeCacheFromAdapter;
exports.homeCacheKey = homeCacheKey;
exports.isDirectAssetUrl = isDirectAssetUrl;
exports.isFileIdRef = isFileIdRef;
exports.isPermissionError = isPermissionError;
exports.iso = iso;
exports.listFrom = listFrom;
exports.loadHomeApplet = loadHomeWidget;
exports.loadHomeWidget = loadHomeWidget;
exports.normalizePermissionGap = normalizePermissionGap;
exports.notificationNeedsAttention = notificationNeedsAttention;
exports.notificationsWidget = notificationsWidget;
exports.num = num;
exports.readCachedHomeApplet = readCachedHomeWidget;
exports.readCachedHomeWidget = readCachedHomeWidget;
exports.recentFilesWidget = recentFilesWidget;
exports.recentMessagesWidget = recentMessagesWidget;
exports.registerHomeApplet = registerHomeWidget;
exports.registerHomeApplets = registerHomeWidgets;
exports.registerHomeWidget = registerHomeWidget;
exports.registerHomeWidgets = registerHomeWidgets;
exports.registerNativeHomeApplets = registerNativeHomeApplets;
exports.registerNativeHomeWidgets = registerNativeHomeWidgets;
exports.resetHomeApplets = resetHomeWidgets;
exports.resetHomeWidgets = resetHomeWidgets;
exports.resolveHomeAppletLayout = resolveHomeLayout;
exports.resolveHomeLayout = resolveHomeLayout;
exports.resolveLogoUrl = resolveLogoUrl;
exports.resolvePublicAssetUrl = resolvePublicAssetUrl;
exports.runHomeApplet = runHomeWidget;
exports.runHomeWidget = runHomeWidget;
exports.sendAsIdentity = sendAsIdentity;
exports.sendAsIdentityKey = sendAsIdentityKey;
exports.sortByDateDesc = sortByDateDesc;
exports.str = str;
exports.unwrapCommandResult = unwrapCommandResult;
exports.workWidget = workWidget;
exports.workspacesWidget = workspacesWidget;
exports.writeCachedHomeApplet = writeCachedHomeWidget;
exports.writeCachedHomeWidget = writeCachedHomeWidget;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map