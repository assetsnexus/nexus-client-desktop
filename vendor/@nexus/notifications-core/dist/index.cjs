'use strict';

// src/safe.ts
function isInternalAppPath(value) {
  if (typeof value !== "string") return false;
  const path = value.trim();
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return false;
  if (path.includes("://") || path.includes("\\")) return false;
  if (path.length > 512) return false;
  return true;
}
function isSafeId(value) {
  return typeof value === "string" && /^[A-Za-z0-9_:-]{1,128}$/.test(value);
}
function isHttpsUrl(value) {
  if (typeof value !== "string") return false;
  const raw = value.trim();
  if (!raw || raw.length > 2048) return false;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  if (url.username || url.password) return false;
  return true;
}
function alignConsoleRoot(path, currentPath) {
  const current = String(currentPath || "");
  if (current.startsWith("/b2b") && path.startsWith("/user/")) {
    return `/b2b${path.slice("/user".length)}`;
  }
  if (current.startsWith("/user") && path.startsWith("/b2b/")) {
    return `/user${path.slice("/b2b".length)}`;
  }
  return path;
}

// src/extract.ts
var ROUTE_RESOURCES = /* @__PURE__ */ new Set([
  "crm_contact",
  "crm_lead",
  "crm_campaign",
  "crm_project",
  "marketplace_product",
  "asset",
  "cluster",
  "conversation",
  "calendar_event",
  "transaction",
  "registration",
  "section",
  "proxy_key"
]);
var PARAM_BY_RESOURCE = {
  crm_contact: "contactId",
  crm_lead: "leadId",
  crm_campaign: "campaignId",
  crm_project: "projectId",
  marketplace_product: "productId",
  asset: "assetId",
  cluster: "clusterId",
  conversation: "conversationId",
  calendar_event: "eventId",
  transaction: "transactionId",
  registration: "registrationId",
  asset_blueprint: "blueprintId",
  proxy_key: "keyId",
  section: "id"
};
var ALIASES = [
  { key: "contactId", resource: "crm_contact", param: "contactId" },
  { key: "campaignId", resource: "crm_campaign", param: "campaignId" },
  { key: "leadId", resource: "crm_lead", param: "leadId" },
  { key: "projectId", resource: "crm_project", param: "projectId" },
  { key: "productId", resource: "marketplace_product", param: "productId" },
  { key: "assetInstanceId", resource: "asset", param: "assetId" },
  { key: "assetId", resource: "asset", param: "assetId" },
  { key: "clusterId", resource: "cluster", param: "clusterId" },
  { key: "conversationId", resource: "conversation", param: "conversationId" },
  {
    key: "eventId",
    resource: "calendar_event",
    param: "eventId",
    when: (input) => readTypes(input).includes("calendar.invite")
  },
  { key: "transactionId", resource: "transaction", param: "transactionId" },
  { key: "keyId", resource: "proxy_key", param: "keyId" }
];
function dataRecord(input) {
  const data = input.data;
  if (!data || typeof data !== "object" || Array.isArray(data)) return {};
  return data;
}
function stringField(record, key) {
  const value = record?.[key];
  return typeof value === "string" ? value.trim() : "";
}
function readEventKey(input) {
  if (typeof input.eventKey === "string" && input.eventKey.trim()) return input.eventKey.trim();
  const fromMeta = stringField(input.meta, "eventKey");
  if (fromMeta) return fromMeta;
  const data = dataRecord(input);
  const fromData = stringField(data, "eventKey");
  if (fromData) return fromData;
  const templateKey = stringField(data, "templateKey");
  if (templateKey.includes(".")) return templateKey;
  if (isSafeId(data.membershipId) && (stringField(data, "nextStatus") || stringField(data, "previousStatus"))) {
    return "org.membership.updated";
  }
  return "";
}
function readCategoryKey(input) {
  if (typeof input.categoryKey === "string" && input.categoryKey.trim()) return input.categoryKey.trim();
  const fromMeta = stringField(input.meta, "categoryKey");
  if (fromMeta) return fromMeta;
  return stringField(dataRecord(input), "categoryKey");
}
function readTags(input) {
  if (!Array.isArray(input.tags)) return [];
  return input.tags.filter((tag) => typeof tag === "string" && tag.length > 0);
}
function readTypes(input) {
  const out = [];
  const dataType = stringField(dataRecord(input), "type");
  if (dataType) out.push(dataType);
  if (typeof input.type === "string" && input.type.trim() && !out.includes(input.type.trim())) {
    out.push(input.type.trim());
  }
  return out;
}
function extractNotificationObject(input) {
  const data = dataRecord(input);
  const nav = data.nav;
  if (nav && typeof nav === "object" && !Array.isArray(nav)) {
    const record = nav;
    const resource = typeof record.resource === "string" ? record.resource.trim() : "";
    const id = typeof record.id === "string" ? record.id : "";
    if ((ROUTE_RESOURCES.has(resource) || resource === "asset_blueprint") && isSafeId(id)) {
      return { resource, id, param: PARAM_BY_RESOURCE[resource] || "id" };
    }
  }
  for (const alias of ALIASES) {
    if (alias.when && !alias.when(input)) continue;
    const raw = data[alias.key];
    if (!isSafeId(raw)) continue;
    return { resource: alias.resource, id: raw, param: alias.param };
  }
  return void 0;
}
function collectParamValues(input) {
  const data = dataRecord(input);
  const values = {};
  const copy = (from, to = from) => {
    const raw = data[from];
    if (isSafeId(raw) && !values[to]) values[to] = raw;
  };
  copy("contactId");
  copy("campaignId");
  copy("leadId");
  copy("projectId");
  copy("productId");
  copy("assetInstanceId", "assetId");
  copy("assetId");
  copy("clusterId");
  copy("conversationId");
  if (readTypes(input).includes("calendar.invite")) copy("eventId");
  copy("transactionId");
  copy("blueprintId");
  copy("grantId");
  copy("keyId");
  const extracted = extractNotificationObject(input);
  if (extracted && isSafeId(extracted.id)) values[extracted.param] = extracted.id;
  return values;
}

// src/ask-ai.ts
var CHAT_ENTITY_REFERENCE_TYPES = [
  "cluster",
  "marketplace_product",
  "asset_blueprint"
];
var CHAT_TYPES = new Set(CHAT_ENTITY_REFERENCE_TYPES);
var BODY_LIMIT = 500;
function compactDefined(value) {
  if (Array.isArray(value)) {
    const items = value.map(compactDefined).filter((item) => item !== void 0);
    return items.length ? items : void 0;
  }
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const out = {};
    for (const [key, child] of Object.entries(value)) {
      const next = compactDefined(child);
      if (next !== void 0) out[key] = next;
    }
    return Object.keys(out).length ? out : void 0;
  }
  if (value === void 0 || value === null || value === "") return void 0;
  if (typeof value === "number" && !Number.isFinite(value)) return void 0;
  return value;
}
function formatAskContextObject(object) {
  const compact = compactDefined(object);
  if (!compact || typeof compact !== "object") return "";
  return JSON.stringify(compact);
}
function createdAtIso(value) {
  if (value instanceof Date) {
    const ms = value.getTime();
    if (Number.isNaN(ms)) return void 0;
    return value.toISOString();
  }
  if (typeof value === "string" && value.trim()) return value.trim();
  return void 0;
}
function buildNotificationAskContext(input) {
  const references = [
    { type: "notification", entityId: input.id }
  ];
  const extracted = extractNotificationObject(input);
  if (extracted && CHAT_TYPES.has(extracted.resource) && isSafeId(extracted.id)) {
    references.push({ type: extracted.resource, entityId: extracted.id });
  }
  const title = typeof input.title === "string" ? input.title : "";
  const body = typeof input.body === "string" ? input.body.slice(0, BODY_LIMIT) : "";
  const types = readTypes(input);
  const context = {
    id: input.id,
    title: title || void 0,
    body: body || void 0,
    eventKey: readEventKey(input) || void 0,
    categoryKey: readCategoryKey(input) || void 0,
    type: types[0],
    createdAt: createdAtIso(input.createdAt),
    sender: typeof input.source?.kind === "string" && input.source.kind ? input.source.kind : void 0
  };
  return { references, context, label: title };
}
function formatAskFragment(ask) {
  const tokens = (ask.references || []).map((ref) => {
    const type = String(ref?.type || "").trim();
    const id = String(ref?.entityId || "").trim();
    if (!type || !id) return "";
    return `@${type}:${id}`;
  }).filter(Boolean);
  const objectText = formatAskContextObject(ask.context);
  return [tokens.join(" "), objectText].filter(Boolean).join(" ");
}

// src/catalog.ts
var NOTIFICATION_ROUTE_RULES = [
  {
    id: "crm-contact",
    match: { resource: "crm_contact", eventKeys: ["crm.*"], categoryKeys: ["crm.*"] },
    params: ["contactId"],
    portal: { path: "/sp/crm/contacts/:contactId", sectionPath: "/sp/crm" },
    app: { portalWeb: true }
  },
  {
    id: "crm-lead",
    match: { resource: "crm_lead", eventKeys: ["crm.*"], categoryKeys: ["crm.*"] },
    params: ["leadId"],
    portal: { path: "/sp/crm/leads/:leadId", sectionPath: "/sp/crm" },
    app: { portalWeb: true }
  },
  {
    id: "crm-campaign",
    match: { resource: "crm_campaign", eventKeys: ["crm.*"], categoryKeys: ["crm.*"] },
    params: ["campaignId"],
    portal: { path: "/sp/crm/campaigns/:campaignId", sectionPath: "/sp/crm" },
    app: { portalWeb: true }
  },
  {
    id: "crm-project",
    match: { resource: "crm_project", eventKeys: ["crm.*"], categoryKeys: ["crm.*"] },
    params: ["projectId"],
    portal: { path: "/sp/crm/projects/:projectId", sectionPath: "/sp/crm" },
    app: { portalWeb: true }
  },
  {
    id: "crm-section",
    match: { eventKeys: ["crm.*"], categoryKeys: ["crm.*"] },
    portal: { sectionPath: "/sp/crm" },
    app: { portalWeb: true }
  },
  {
    id: "marketplace-product",
    match: { resource: "marketplace_product" },
    params: ["productId"],
    portal: {
      path: "/sp/products-marketplace/products/:productId",
      sectionPath: "/sp/products-marketplace/dashboard"
    },
    app: { portalWeb: true }
  },
  {
    id: "cluster",
    match: { resource: "cluster" },
    params: ["clusterId"],
    portal: { path: "/clusters/editor/:clusterId", sectionPath: "/b2b/clusters/list" },
    app: { portalWeb: true }
  },
  {
    id: "asset",
    match: {
      resource: "asset",
      eventKeys: [
        "assets.lifecycle.state_changed",
        "assets.lifecycle.offline",
        "assets.port.load_alert"
      ],
      categoryKeys: ["assets.lifecycle", "assets.port"]
    },
    params: ["assetId"],
    portal: {
      path: "/sp/asset-integrator/assets/prototypes/:assetId",
      sectionPath: "/b2b/assets/list"
    },
    app: { screen: "AssetDiscovery", params: { assetId: ":assetId" } }
  },
  {
    id: "conversation",
    match: {
      resource: "conversation",
      eventKeys: ["messages.inbox.received", "messages.mentions.received"],
      categoryKeys: ["messages.inbox"]
    },
    params: ["conversationId"],
    portal: { sectionPath: "/user/ai-employees/conversations" },
    app: { screen: "ChatContact", params: { contactId: ":conversationId" } }
  },
  {
    id: "accounting-proof",
    match: {
      resource: "transaction",
      eventKeys: [
        "finance.accounting.proof_required",
        "finance.accounting.proof_extraction_failed",
        "finance.accounting.proof_submitted",
        "finance.accounting.proof_deadline_passed"
      ],
      categoryKeys: ["finance.accounting"]
    },
    params: ["transactionId"],
    portal: {
      path: "/user/accounting/proof-tasks/:transactionId",
      sectionPath: "/user/accounting/proof-tasks"
    },
    app: { portalWeb: true }
  },
  {
    id: "registrations-event",
    match: { eventKeys: ["auth.registration.*"] },
    portal: { sectionPath: "/sp/region-node-admin/access/registrations" },
    app: { portalWeb: true }
  },
  {
    id: "registrations-tags",
    match: { tagsAll: ["registration", "admin"] },
    portal: { sectionPath: "/sp/region-node-admin/access/registrations" },
    app: { portalWeb: true }
  },
  {
    id: "org-membership",
    match: { eventKeys: ["org.membership.*"], categoryKeys: ["org.membership"] },
    portal: { sectionPath: "/b2b/org/members/list", preserveConsole: true },
    app: { portalWeb: true }
  },
  {
    id: "data-access-approval",
    match: { eventKeys: ["security.data_access.*"], categoryKeys: ["security.approvals"] },
    params: ["grantId"],
    portal: {
      path: "/user/ai-employees/approvals?grantId=:grantId",
      sectionPath: "/user/ai-employees/approvals"
    },
    app: { portalWeb: true }
  },
  {
    id: "ai-approvals",
    match: {
      eventKeys: [
        "ai.approval.required",
        "ai.approval.approved",
        "ai.approval.denied",
        "ai.approval.cancelled"
      ],
      categoryKeys: ["ai_employees.approvals"]
    },
    portal: { sectionPath: "/user/ai-employees/approvals" },
    app: { portalWeb: true }
  },
  {
    // Proxy-key spend ceilings. Land on the API-keys screen with the key
    // selected; the panel reads `?keyId=` and opens usage for that row.
    id: "proxy-key-limit",
    match: {
      resource: "proxy_key",
      eventKeys: ["inference.proxy_key.*"],
      categoryKeys: ["inference.api_keys"]
    },
    params: ["keyId"],
    portal: {
      // /user ↔ /b2b twin via alignConsoleRoot (do not preserveConsole).
      path: "/user/ai/byok?keyId=:keyId",
      sectionPath: "/user/ai/byok"
    },
    app: { portalWeb: true }
  },
  {
    id: "agent-reminder",
    match: {
      resource: "conversation",
      eventKeys: ["agent.notification.reminder"],
      categoryKeys: ["inference.agents"]
    },
    params: ["conversationId"],
    portal: { sectionPath: "/user/ai-employees/conversations" },
    app: { screen: "ChatContact", params: { contactId: ":conversationId" } }
  },
  {
    // Deadline/ack lifecycle events have no dedicated screen; land them on the
    // agent conversations section so a tap is never a dead `none`.
    id: "agent-notification-category",
    match: { eventKeys: ["agent.notification.*"], categoryKeys: ["inference.agents"] },
    portal: { sectionPath: "/user/ai-employees/conversations" },
    app: { portalWeb: true }
  },
  {
    id: "wake-2fa",
    match: { types: ["2fa_approval"] },
    app: { screen: "PendingApprovals" }
  },
  {
    id: "wake-key-share",
    match: { types: ["key_share"] },
    app: { screen: "KeyShareIncoming" }
  },
  {
    id: "wake-action-inbox",
    match: { types: ["action_inbox"] },
    app: { screen: "ActionInbox" }
  },
  {
    id: "wake-permission",
    match: { types: ["permission_request"] },
    app: { screen: "ConnectedApps" }
  }
];
function keyMatches(patterns, value) {
  if (!patterns?.length || !value) return false;
  for (const pattern of patterns) {
    if (pattern.endsWith(".*")) {
      const prefix = pattern.slice(0, -1);
      if (value.startsWith(prefix)) return true;
    } else if (pattern === value) {
      return true;
    }
  }
  return false;
}

// src/resolve.ts
var ACCOUNTING_PROOF_SOURCE = "accounting.proof_required";
function noneTarget() {
  return { kind: "none", value: "", grade: "none", missingParams: [] };
}
function rulesOf(opts) {
  if (!opts.extraRules?.length) return NOTIFICATION_ROUTE_RULES;
  return [...NOTIFICATION_ROUTE_RULES, ...opts.extraRules];
}
function missingParams(rule, values) {
  if (!rule.params?.length) return [];
  return rule.params.filter((param) => !values[param]);
}
function boundParams(rule, values) {
  if (!rule.params?.length) return void 0;
  const out = {};
  for (const key of rule.params) {
    const value = values[key];
    if (value) out[key] = value;
  }
  return Object.keys(out).length ? out : void 0;
}
function fillPath(template, values, currentPath, preserveConsole) {
  let missing = false;
  const filled = template.replace(/:([A-Za-z0-9_]+)/g, (token, name) => {
    const value = values[name];
    if (!value || !isSafeId(value)) {
      missing = true;
      return token;
    }
    return value;
  });
  if (missing) return null;
  const aligned = preserveConsole ? filled : alignConsoleRoot(filled, currentPath);
  if (!isInternalAppPath(aligned)) return null;
  return aligned;
}
function screenParams(templates, values) {
  if (!templates) return void 0;
  const out = {};
  for (const [key, template] of Object.entries(templates)) {
    if (template.startsWith(":")) {
      const value = values[template.slice(1)];
      if (!value || !isSafeId(value)) return void 0;
      out[key] = value;
    } else if (template) {
      out[key] = template;
    }
  }
  return out;
}
function isLegacyAccountingProof(input, surface) {
  const data = dataRecord(input);
  const source = typeof data.source === "string" ? data.source : "";
  if (source === ACCOUNTING_PROOF_SOURCE) return true;
  if (surface !== "portal") return false;
  const type = typeof data.type === "string" ? data.type : "";
  const tid = data.transactionId;
  return type === "action_inbox" && tid != null && String(tid) !== "" && !source;
}
function eventSignal(rule, eventKey, input, surface) {
  if (keyMatches(rule.match.eventKeys, eventKey)) return true;
  return rule.id === "accounting-proof" && isLegacyAccountingProof(input, surface);
}
function categorySignal(rule, categoryKey) {
  return keyMatches(rule.match.categoryKeys, categoryKey);
}
function tagsSignal(rule, tags) {
  const all = rule.match.tagsAll;
  const any = rule.match.tagsAny;
  if (!all?.length && !any?.length) return false;
  if (all?.length && !all.every((tag) => tags.includes(tag))) return false;
  if (any?.length && !any.some((tag) => tags.includes(tag))) return false;
  return true;
}
function screenAllowed(rule, opts) {
  if (!rule.app || !("screen" in rule.app)) return false;
  if (!opts.appScreens) return true;
  return opts.appScreens.has(rule.app.screen);
}
function detailTarget(rule, values, opts) {
  if (!rule.params?.length || missingParams(rule, values).length) return null;
  if (opts.surface === "app" && screenAllowed(rule, opts)) {
    const params = screenParams(rule.app && "screen" in rule.app ? rule.app.params : void 0, values);
    if (rule.app && "screen" in rule.app && rule.app.params && !params) return null;
    return {
      kind: "screen",
      value: rule.app.screen,
      params,
      ruleId: rule.id,
      grade: "detail",
      missingParams: []
    };
  }
  const template = rule.portal?.path;
  if (!template) return null;
  const path = fillPath(template, values, opts.currentPath, rule.portal?.preserveConsole);
  if (!path) return null;
  const target = {
    kind: opts.surface === "app" ? "portal-web" : "path",
    value: path,
    params: boundParams(rule, values),
    ruleId: rule.id,
    grade: "detail",
    missingParams: []
  };
  return target;
}
function sectionTarget(rule, values, opts) {
  const absent = missingParams(rule, values);
  if (opts.surface === "app" && screenAllowed(rule, opts) && !rule.params?.length) {
    return {
      kind: "screen",
      value: rule.app.screen,
      ruleId: rule.id,
      grade: "section",
      missingParams: absent
    };
  }
  const template = rule.portal?.sectionPath;
  if (!template) return null;
  const path = fillPath(template, values, opts.currentPath, rule.portal?.preserveConsole);
  if (!path) return null;
  return {
    kind: opts.surface === "app" ? "portal-web" : "path",
    value: path,
    ruleId: rule.id,
    grade: "section",
    missingParams: absent
  };
}
function firstDetail(rules, values, opts, accept) {
  for (const rule of rules) {
    if (!accept(rule)) continue;
    const target = detailTarget(rule, values, opts);
    if (target) return target;
  }
  return null;
}
function firstSection(rules, values, opts, accept) {
  for (const rule of rules) {
    if (!accept(rule)) continue;
    const target = sectionTarget(rule, values, opts);
    if (target) return target;
  }
  return null;
}
function pathTarget(path, opts, ruleId, grade) {
  const aligned = alignConsoleRoot(path.trim(), opts.currentPath);
  if (opts.surface === "app") {
    return { kind: "portal-web", value: aligned, ruleId, grade, missingParams: [] };
  }
  return { kind: "path", value: aligned, ruleId, grade, missingParams: [] };
}
function ruleForResource(rules, resource) {
  return rules.find((rule) => rule.match.resource === resource);
}
function applyPresentationLink(link, rules, values, opts) {
  if (link.kind === "url") {
    if (!isHttpsUrl(link.url)) return { stop: false };
    return {
      stop: true,
      target: {
        kind: "url",
        value: link.url.trim(),
        ruleId: "presentation.link",
        grade: "detail",
        missingParams: []
      }
    };
  }
  if (link.kind === "path") {
    if (!isInternalAppPath(link.path)) return { stop: false };
    return { stop: true, target: pathTarget(link.path, opts, "presentation.link", "detail") };
  }
  const resource = link.resource;
  if (link.id != null && link.id !== "" && !isSafeId(link.id)) {
    return { stop: true, target: noneTarget() };
  }
  const rule = ruleForResource(rules, resource);
  const nextValues = { ...values };
  const param = rule?.params?.[0];
  if (link.id && isSafeId(link.id) && param) nextValues[param] = link.id;
  if (rule && link.id && isSafeId(link.id)) {
    const detail = detailTarget(rule, nextValues, opts);
    if (detail) {
      return { stop: true, target: { ...detail, ruleId: rule.id }, resource, objectId: link.id };
    }
  }
  if (rule) {
    const section = sectionTarget(rule, nextValues, opts);
    if (section) {
      return {
        stop: true,
        target: section,
        resource,
        objectId: link.id && isSafeId(link.id) ? link.id : void 0
      };
    }
  }
  if (link.section && isInternalAppPath(link.section)) {
    return { stop: true, target: pathTarget(link.section, opts, "presentation.link", "section"), resource };
  }
  return { stop: false };
}
function resolveNotificationTargetInternal(input, opts) {
  const eventKey = readEventKey(input);
  const categoryKey = readCategoryKey(input);
  const tags = readTags(input);
  const types = readTypes(input);
  const values = collectParamValues(input);
  const extracted = extractNotificationObject(input);
  const resource = extracted?.resource;
  const rules = rulesOf(opts);
  const base = { eventKey: eventKey || void 0, categoryKey: categoryKey || void 0 };
  const link = input.presentation?.link;
  if (link) {
    const applied = applyPresentationLink(link, rules, values, opts);
    if (applied.stop && applied.target) {
      return {
        ...base,
        target: applied.target,
        step: applied.target.kind === "none" ? "none" : "presentation.link",
        resource: applied.resource ?? (applied.target.kind === "none" ? void 0 : resource),
        objectId: applied.objectId
      };
    }
  }
  const deepLink = dataRecord(input).deepLink;
  if (typeof deepLink === "string" && isInternalAppPath(deepLink)) {
    return { ...base, target: pathTarget(deepLink, opts, "deepLink", "detail"), step: "deepLink" };
  }
  const byEvent = firstDetail(rules, values, opts, (rule) => eventSignal(rule, eventKey, input, opts.surface));
  if (byEvent) {
    return {
      ...base,
      target: byEvent,
      step: "eventKey",
      resource: resourceOf(rules, byEvent.ruleId),
      objectId: objectIdFor(rules, byEvent.ruleId, values, extracted?.id)
    };
  }
  const byObject = firstDetail(rules, values, opts, (rule) => {
    if (!extracted || rule.match.resource !== extracted.resource) return false;
    const restricts = Boolean(rule.match.eventKeys?.length || rule.match.categoryKeys?.length);
    if (!restricts) return true;
    return eventSignal(rule, eventKey, input, opts.surface) || categorySignal(rule, categoryKey);
  });
  if (byObject) {
    return { ...base, target: byObject, step: "objectId", resource: extracted?.resource, objectId: extracted?.id };
  }
  const byEventSection = firstSection(rules, values, opts, (rule) => eventSignal(rule, eventKey, input, opts.surface));
  if (byEventSection) {
    return {
      ...base,
      target: byEventSection,
      step: "eventKeySection",
      resource: resourceOf(rules, byEventSection.ruleId),
      objectId: objectIdFor(rules, byEventSection.ruleId, values, extracted?.id)
    };
  }
  const byCategoryDetail = firstDetail(rules, values, opts, (rule) => categorySignal(rule, categoryKey));
  if (byCategoryDetail) {
    return {
      ...base,
      target: byCategoryDetail,
      step: "category",
      resource: resourceOf(rules, byCategoryDetail.ruleId),
      objectId: objectIdFor(rules, byCategoryDetail.ruleId, values, extracted?.id)
    };
  }
  const byCategory = firstSection(rules, values, opts, (rule) => categorySignal(rule, categoryKey));
  if (byCategory) {
    return {
      ...base,
      target: byCategory,
      step: "category",
      resource: resourceOf(rules, byCategory.ruleId),
      objectId: objectIdFor(rules, byCategory.ruleId, values, extracted?.id)
    };
  }
  const byTags = firstSection(rules, values, opts, (rule) => tagsSignal(rule, tags)) ?? firstDetail(rules, values, opts, (rule) => tagsSignal(rule, tags));
  if (byTags) {
    return { ...base, target: byTags, step: "tags", resource: resourceOf(rules, byTags.ruleId) ?? resource, objectId: extracted?.id };
  }
  for (const type of types) {
    const byType = firstDetail(rules, values, opts, (rule) => Boolean(type && rule.match.types?.includes(type))) ?? firstSection(rules, values, opts, (rule) => Boolean(type && rule.match.types?.includes(type)));
    if (byType) {
      return { ...base, target: byType, step: "type", resource, objectId: extracted?.id };
    }
  }
  return { ...base, target: noneTarget(), step: "none", resource, objectId: extracted?.id };
}
function resourceOf(rules, ruleId) {
  if (!ruleId) return void 0;
  return rules.find((rule) => rule.id === ruleId)?.match.resource;
}
function objectIdFor(rules, ruleId, values, extractedId) {
  const rule = rules.find((item) => item.id === ruleId);
  const param = rule?.params?.[0];
  if (param && values[param]) return values[param];
  return extractedId;
}
function resolveNotificationTarget(input, opts) {
  return resolveNotificationTargetInternal(input, opts).target;
}
function explainNotification(input, opts) {
  const resolved = resolveNotificationTargetInternal(input, opts);
  return {
    target: resolved.target,
    step: resolved.step,
    eventKey: resolved.eventKey,
    categoryKey: resolved.categoryKey,
    resource: resolved.resource,
    objectId: resolved.objectId
  };
}

// src/actions.ts
function isOnceCallback(action) {
  return action.kind === "callback" && action.once !== false;
}
function onceCallbackConsumed(status) {
  return status === "claimed" || status === "delivered" || status === "handled";
}
function visibleActions(input, opts) {
  const actions = Array.isArray(input.presentation?.actions) ? input.presentation.actions : [];
  const results = Array.isArray(input.actionResults) ? input.actionResults : [];
  return actions.filter((action) => {
    if (!isOnceCallback(action)) return true;
    return !results.some(
      (result) => result.actionId === action.id && result.userId === opts.userId && onceCallbackConsumed(result.status)
    );
  });
}
function actionTarget(action, input, opts) {
  if (action.kind !== "open") {
    return { kind: "none", value: "", grade: "none", missingParams: [] };
  }
  if (!action.link) return resolveNotificationTarget(input, opts);
  return resolveNotificationTarget(
    {
      ...input,
      presentation: { ...input.presentation, link: action.link }
    },
    opts
  );
}

// src/client.ts
var NOTIFICATION_COMMANDS = {
  DISPATCH: "anx.notification.dispatch",
  LIST: "anx.notification.list",
  GET: "anx.notification.get",
  MARK_READ: "anx.notification.mark-read",
  MARK_UNREAD: "anx.notification.mark-unread",
  MARK_ALL_READ: "anx.notification.mark-all-read",
  ACTION_INVOKE: "anx.notification.action.invoke",
  DEFAULTS_LIST: "anx.notification.defaults.list"
};
function toRouteInput(notification) {
  return {
    id: String(notification.id || ""),
    title: notification.title,
    body: notification.body,
    type: notification.type,
    tags: notification.tags,
    eventKey: notification.eventKey,
    categoryKey: notification.categoryKey,
    presentation: notification.presentation,
    actionResults: notification.actionResults?.map((result) => ({
      actionId: result.actionId,
      userId: result.userId,
      at: result.at ? new Date(result.at) : /* @__PURE__ */ new Date(0),
      status: result.status
    })),
    data: notification.data,
    meta: notification.meta,
    source: notification.source,
    createdAt: notification.createdAt
  };
}
function createNotificationsClient(input) {
  const call = input.command;
  return {
    async dispatch(payload) {
      const body = await call(NOTIFICATION_COMMANDS.DISPATCH, payload);
      const notifications = Array.isArray(body?.notifications) ? body.notifications : void 0;
      return {
        notification: body?.notification || void 0,
        ...notifications ? { notifications } : {},
        dispatched: typeof body?.dispatched === "number" ? body.dispatched : body?.notification ? 1 : 0
      };
    },
    async list(payload) {
      const body = await call(
        NOTIFICATION_COMMANDS.LIST,
        payload || {}
      );
      return {
        notifications: Array.isArray(body?.notifications) ? body.notifications : [],
        total: typeof body?.total === "number" ? body.total : 0
      };
    },
    async get(id) {
      const body = await call(
        NOTIFICATION_COMMANDS.GET,
        { id }
      );
      return body?.notification || null;
    },
    async markRead(id) {
      return call(NOTIFICATION_COMMANDS.MARK_READ, { notificationId: id });
    },
    async markUnread(id) {
      const body = await call(
        NOTIFICATION_COMMANDS.MARK_UNREAD,
        { id }
      );
      return body?.notification || null;
    },
    async markAllRead() {
      const body = await call(
        NOTIFICATION_COMMANDS.MARK_ALL_READ,
        {}
      );
      return { updated: Number(body?.updated ?? body?.modified ?? 0) };
    },
    async invokeAction(notificationId, actionId) {
      return call(NOTIFICATION_COMMANDS.ACTION_INVOKE, { notificationId, actionId });
    },
    actions(notification, userId) {
      return visibleActions(toRouteInput(notification), { userId });
    },
    resolveTap(notification, opts) {
      return resolveNotificationTarget(toRouteInput(notification), {
        surface: "app",
        ...opts || {}
      });
    },
    async defaults() {
      return call(NOTIFICATION_COMMANDS.DEFAULTS_LIST, {});
    }
  };
}

// src/audit.ts
function explain(input, opts) {
  return explainNotification(input, opts);
}
function auditCatalog(eventKeys, opts) {
  const detail = [];
  const section = [];
  const none = [];
  const surface = opts?.surface ?? "portal";
  for (const eventKey of eventKeys) {
    const target = resolveNotificationTarget(
      { id: `audit:${eventKey}`, eventKey, title: "", body: "" },
      { ...opts, surface }
    );
    if (target.grade === "detail") detail.push(eventKey);
    else if (target.grade === "section") section.push(eventKey);
    else none.push(eventKey);
  }
  return { detail, section, none };
}
function classifyInbox(rows, opts) {
  const detail = [];
  const section = [];
  const none = [];
  for (const row of rows) {
    const target = resolveNotificationTarget(row, opts);
    if (target.grade === "detail") detail.push(row);
    else if (target.grade === "section") section.push(row);
    else none.push(row);
  }
  return {
    detail,
    section,
    none,
    counts: { detail: detail.length, section: section.length, none: none.length }
  };
}

// src/avatars.ts
var FALLBACK_LABEL = {
  app: "App",
  asset: "Asset",
  ai_employee: "AI agent",
  org: "Organization",
  system: "Nexus"};
function inferNotificationSource(row) {
  const source = row?.source;
  const data = row?.data || {};
  const dataAssetId = typeof data.assetInstanceId === "string" ? data.assetInstanceId : data.assetId;
  const assetId = typeof dataAssetId === "string" && dataAssetId.trim() ? dataAssetId.trim() : "";
  if (source && typeof source === "object" && source.kind) {
    if (source.kind === "asset" && !source.assetId && !source.blueprintId && assetId) {
      return { ...source, assetId };
    }
    return source;
  }
  if (assetId) return { kind: "asset", assetId };
  return { kind: "system" };
}
function srcOf(media) {
  if (!media) return "";
  if (typeof media === "string") return media;
  return typeof media.src === "string" ? media.src : "";
}
async function resolveAsset(source, loaders) {
  let blueprintId = source.blueprintId;
  let name;
  if (source.assetId && loaders.getAssetInstance) {
    const instance = await loaders.getAssetInstance(source.assetId).catch(() => null);
    if (!blueprintId) blueprintId = instance?.blueprintId;
    name = instance?.name?.trim() || void 0;
  }
  const label = name || FALLBACK_LABEL.asset;
  if (!blueprintId || !loaders.getBlueprintMedia) return { url: "", label };
  const media = await loaders.getBlueprintMedia(blueprintId, "thumbnail").catch(() => null);
  return { url: srcOf(media), label };
}
async function resolveOne(source, loaders) {
  switch (source.kind) {
    case "asset":
      return resolveAsset(source, loaders);
    case "ai_employee": {
      const name = source.virtualEmployeeId && loaders.getVirtualEmployee ? (await loaders.getVirtualEmployee(source.virtualEmployeeId).catch(() => null))?.name?.trim() : void 0;
      const label = name || FALLBACK_LABEL.ai_employee;
      if (!source.virtualEmployeeId || !loaders.getVirtualEmployeeMedia) {
        return { url: "", label };
      }
      const media = await loaders.getVirtualEmployeeMedia(source.virtualEmployeeId, "profilePicture").catch(() => null);
      return { url: srcOf(media), label };
    }
    case "app": {
      if (!source.oauthClientId || !loaders.getAppBranding) {
        return { url: "", label: FALLBACK_LABEL.app };
      }
      const branding = await loaders.getAppBranding(source.oauthClientId).catch(() => null);
      return { url: branding?.logo || "", label: branding?.name || FALLBACK_LABEL.app };
    }
    case "org": {
      if (!source.orgId || !loaders.getOrgBranding) {
        return { url: "", label: FALLBACK_LABEL.org };
      }
      const branding = await loaders.getOrgBranding(source.orgId).catch(() => null);
      return { url: branding?.logo || "", label: branding?.name || FALLBACK_LABEL.org };
    }
    case "system": {
      if (!loaders.getRegionBranding) return { url: "", label: FALLBACK_LABEL.system };
      const branding = await loaders.getRegionBranding().catch(() => null);
      return { url: branding?.logo || "", label: branding?.name || FALLBACK_LABEL.system };
    }
    default:
      return { url: "", label: source.kind || "Notification" };
  }
}
async function hydrateNotificationAvatars(rows, loaders, options = {}) {
  const items = Array.isArray(rows) ? rows : [];
  const cache = /* @__PURE__ */ new Map();
  const keyOf = (source) => {
    switch (source.kind) {
      case "asset":
        return `asset:${source.blueprintId || source.assetId || ""}`;
      case "ai_employee":
        return `ve:${source.virtualEmployeeId || ""}`;
      case "app":
        return `app:${source.oauthClientId || ""}`;
      case "org":
        return `org:${source.orgId || ""}`;
      case "user":
        return `user:${source.userId || ""}`;
      default:
        return "system";
    }
  };
  const pending = /* @__PURE__ */ new Map();
  for (const row of items) {
    const source = inferNotificationSource(row);
    const key = keyOf(source);
    if (!cache.has(key) && !pending.has(key)) pending.set(key, source);
  }
  const entries = [...pending.entries()];
  const concurrency = Math.max(1, Math.min(options.concurrency ?? 4, entries.length || 1));
  let cursor = 0;
  const worker = async () => {
    while (cursor < entries.length) {
      const [key, source] = entries[cursor];
      cursor += 1;
      try {
        cache.set(key, await resolveOne(source, loaders));
      } catch {
        cache.set(key, { url: "", label: "" });
      }
    }
  };
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return items.map((row) => {
    const source = inferNotificationSource(row);
    const hit = cache.get(keyOf(source));
    return {
      ...row,
      source,
      sourceKind: source.kind || "system",
      avatarUrl: hit?.url || row.avatarUrl || "",
      sourceLabel: hit?.label || row.sourceLabel || ""
    };
  });
}

// src/catalog.snapshot.ts
var NOTIFICATION_EVENT_KEYS = [
  "system.general.updated",
  "system.approvals.required",
  "system.critical.alert",
  "security.auth.approval.required",
  "security.auth.approval.denied",
  "security.oauth2_grant.inactivity_warning",
  "security.oauth2_grant.auto_disabled",
  "tasks.assigned",
  "tasks.unassigned",
  "tasks.status_changed",
  "tasks.completed",
  "tasks.reopened",
  "support.ticket.created",
  "support.ticket.assigned",
  "support.ticket.status_changed",
  "support.ticket.severity_escalated",
  "feedback.submission.responded",
  "feedback.submission.status_changed",
  "feedback.submission.merged",
  "feedback.submission.escalated",
  "feedback.submission.resolved",
  "crm.status_changed",
  "crm.stage_changed",
  "crm.assigned",
  "crm.member_changed",
  "crm.activity.created",
  "crm.activity.completed",
  "crm.activity.rescheduled",
  "crm.interaction_added",
  "crm.interaction.logged",
  "crm.task.created",
  "crm.task.assigned",
  "crm.task.status_changed",
  "crm.contact.primary_changed",
  "crm.contact.handover",
  "crm.conversation_request.received",
  "finance.payment.pending_approval",
  "finance.payment.completed",
  "finance.payment.failed",
  "finance.accounting.proof_required",
  "finance.accounting.proof_extraction_failed",
  "finance.accounting.proof_submitted",
  "finance.accounting.proof_deadline_passed",
  "assets.lifecycle.state_changed",
  "assets.lifecycle.offline",
  "jobs.created",
  "jobs.assigned",
  "jobs.completed",
  "messages.inbox.received",
  "messages.mentions.received",
  "org.membership.applied",
  "org.membership.invited",
  "org.membership.joined",
  "org.membership.declined",
  "org.membership.invite_declined",
  "ai.approval.required",
  "ai.approval.approved",
  "ai.approval.denied",
  "ai.approval.cancelled",
  "agent.notification.reminder",
  "agent.notification.deadline_soon",
  "agent.notification.deadline_expired",
  "agent.notification.escalation_exhausted",
  "agent.notification.acked",
  "inference.proxy_key.limit_warning",
  "inference.proxy_key.limit_reached",
  "inference.proxy_key.subscription_unfunded",
  "compliance.aml.flagged"
];
var KNOWN_ROUTE_GAPS = [
  "system.general.updated",
  "system.approvals.required",
  "system.critical.alert",
  "security.auth.approval.required",
  "security.auth.approval.denied",
  "security.oauth2_grant.inactivity_warning",
  "security.oauth2_grant.auto_disabled",
  "tasks.assigned",
  "tasks.unassigned",
  "tasks.status_changed",
  "tasks.completed",
  "tasks.reopened",
  "support.ticket.created",
  "support.ticket.assigned",
  "support.ticket.status_changed",
  "support.ticket.severity_escalated",
  "feedback.submission.responded",
  "feedback.submission.status_changed",
  "feedback.submission.merged",
  "feedback.submission.escalated",
  "feedback.submission.resolved",
  "finance.payment.pending_approval",
  "finance.payment.completed",
  "finance.payment.failed",
  "jobs.created",
  "jobs.assigned",
  "jobs.completed",
  "compliance.aml.flagged"
];
var KNOWN_ROUTE_GAP_COUNT = KNOWN_ROUTE_GAPS.length;

// src/listener.ts
function asArray(value) {
  if (value === void 0) return [];
  return Array.isArray(value) ? value : [value];
}
function matchesNotificationFilter(filter, notification) {
  if (!filter) return true;
  const categories = asArray(filter.categoryKeys);
  if (categories.length) {
    const category = String(notification.categoryKey || "");
    if (!categories.includes(category)) return false;
  }
  const events = asArray(filter.eventKeys);
  if (events.length) {
    const eventKey = String(notification.eventKey || "");
    if (!keyMatches(events, eventKey)) return false;
  }
  const resources = asArray(filter.resource);
  if (resources.length) {
    const resource = String(notification.resource || "");
    if (!resources.includes(resource)) return false;
  }
  if (filter.appClientId) {
    if (String(notification.appClientId || "") !== filter.appClientId) return false;
  }
  const urgencies = asArray(filter.urgency);
  if (urgencies.length) {
    const urgency = String(notification.urgency || "");
    if (!urgencies.includes(urgency)) return false;
  }
  if (filter.predicate && !filter.predicate(notification)) return false;
  return true;
}
function createNotificationListener(opts = {}) {
  const listeners = /* @__PURE__ */ new Set();
  return {
    on(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    push(notification) {
      if (!matchesNotificationFilter(opts.filter, notification)) return;
      for (const listener of [...listeners]) {
        try {
          listener(notification);
        } catch (err) {
          opts.onError?.(err, notification);
        }
      }
    },
    clear() {
      listeners.clear();
    },
    listenerCount() {
      return listeners.size;
    }
  };
}

exports.CHAT_ENTITY_REFERENCE_TYPES = CHAT_ENTITY_REFERENCE_TYPES;
exports.KNOWN_ROUTE_GAPS = KNOWN_ROUTE_GAPS;
exports.KNOWN_ROUTE_GAP_COUNT = KNOWN_ROUTE_GAP_COUNT;
exports.NOTIFICATION_COMMANDS = NOTIFICATION_COMMANDS;
exports.NOTIFICATION_EVENT_KEYS = NOTIFICATION_EVENT_KEYS;
exports.NOTIFICATION_ROUTE_RULES = NOTIFICATION_ROUTE_RULES;
exports.actionTarget = actionTarget;
exports.alignConsoleRoot = alignConsoleRoot;
exports.auditCatalog = auditCatalog;
exports.buildNotificationAskContext = buildNotificationAskContext;
exports.classifyInbox = classifyInbox;
exports.collectParamValues = collectParamValues;
exports.createNotificationListener = createNotificationListener;
exports.createNotificationsClient = createNotificationsClient;
exports.explain = explain;
exports.explainNotification = explainNotification;
exports.extractNotificationObject = extractNotificationObject;
exports.formatAskFragment = formatAskFragment;
exports.hydrateNotificationAvatars = hydrateNotificationAvatars;
exports.inferNotificationSource = inferNotificationSource;
exports.isHttpsUrl = isHttpsUrl;
exports.isInternalAppPath = isInternalAppPath;
exports.isSafeId = isSafeId;
exports.keyMatches = keyMatches;
exports.matchesNotificationFilter = matchesNotificationFilter;
exports.readCategoryKey = readCategoryKey;
exports.readEventKey = readEventKey;
exports.readTags = readTags;
exports.readTypes = readTypes;
exports.resolveNotificationTarget = resolveNotificationTarget;
exports.visibleActions = visibleActions;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map