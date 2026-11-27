'use strict';

// src/version.ts
var SDK_VERSION = "0.4.6".length > 0 ? "0.4.6" : "0.4.4";

// src/client-headers.ts
function sdkClientHeaderValue() {
  return `@nexus/commands-client/${SDK_VERSION}`;
}
var APP_TOKEN = /^[A-Za-z0-9._-]{1,64}$/;
function sdkAppHeaderValue(app) {
  if (!app) return void 0;
  if (typeof app.name !== "string" || typeof app.version !== "string") return void 0;
  if (!APP_TOKEN.test(app.name) || !APP_TOKEN.test(app.version)) return void 0;
  return `${app.name}/${app.version}`;
}
function applySdkHeaders(headers, app) {
  headers["X-Anx-Client"] = sdkClientHeaderValue();
  const appHeader = sdkAppHeaderValue(app);
  if (appHeader) headers["X-Anx-App"] = appHeader;
}

// src/data-access.ts
function mapDataAccessApprovalError(errorObject) {
  if (!errorObject || errorObject.code !== "DATA_ACCESS_APPROVAL_REQUIRED") {
    return null;
  }
  const details = errorObject.details || {};
  const resource = details.resource || {};
  const parents = Array.isArray(details.parents) ? details.parents : [];
  const scopeChoices = [
    {
      kind: resource.kind || "unknown",
      id: resource.id || "",
      name: resource.name || resource.id || "Requested resource",
      label: resource.name || resource.id || "This resource",
      isLeaf: true
    },
    ...parents.map((parent) => ({
      kind: parent.kind || "unknown",
      id: parent.id || "",
      name: parent.name || parent.id || parent.kind,
      label: parent.name || `${parent.kind} ${parent.id}`,
      isLeaf: false
    }))
  ].filter((row) => row.id);
  return {
    grantId: details.grantId || null,
    access: details.access || resource.access || "read",
    resource: {
      kind: resource.kind || "unknown",
      id: resource.id || "",
      name: resource.name || null
    },
    granteeKind: details.granteeKind || null,
    parents: parents.map((p) => ({
      kind: p.kind,
      id: p.id,
      name: p.name || null
    })),
    scopeChoices,
    message: errorObject.message || "Data access requires your approval.",
    decisions: ["once", "always", "never"]
  };
}

// src/permission-elevation.ts
function asStringList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((c) => typeof c === "string" && c.trim().length > 0);
}
function mapPermissionElevationError(errorObject) {
  if (!errorObject || errorObject.code !== "PERMISSION_ELEVATION_REQUIRED") {
    return null;
  }
  const details = errorObject.details || {};
  const elevationRequestId = typeof details.elevationRequestId === "string" && details.elevationRequestId.trim() ? details.elevationRequestId.trim() : null;
  const elevationId = typeof details.elevationId === "string" && details.elevationId.trim() ? details.elevationId.trim() : elevationRequestId;
  const commandNames = asStringList(details.commandNames);
  const single = typeof details.command === "string" && details.command.trim() ? details.command.trim() : "";
  if (single && !commandNames.includes(single)) commandNames.unshift(single);
  return {
    elevationId,
    elevationRequestId: elevationRequestId || elevationId,
    approvalUrl: typeof details.approvalUrl === "string" && details.approvalUrl.trim() ? details.approvalUrl.trim() : null,
    pack: typeof details.pack === "string" ? details.pack : null,
    command: single || commandNames[0] || null,
    commandNames,
    resourceRef: details.resourceRef && typeof details.resourceRef === "object" ? details.resourceRef : null,
    reason: typeof details.reason === "string" && details.reason || errorObject.message || "This action requires elevated permissions.",
    requiredOnboardingType: typeof details.requiredOnboardingType === "string" ? details.requiredOnboardingType : null,
    onboardingSatisfied: typeof details.onboardingSatisfied === "boolean" ? details.onboardingSatisfied : true,
    message: errorObject.message || "Permission elevation required."
  };
}

// src/discovery/namespace.ts
var DiscoveryNamespace = class {
  constructor(client) {
    this.client = client;
  }
  async getCatalogMeta() {
    return this.client.getJson("/commands/meta");
  }
  async listCommands(opts) {
    const q = opts?.annotatePermissions ? "?annotatePermissions=1" : "";
    const body = await this.client.getJson(
      `/commands${q}`
    );
    if (Array.isArray(body)) return body;
    return body.commands || [];
  }
  async listDeprecated() {
    const body = await this.client.getJson(
      "/commands/deprecated"
    );
    if (Array.isArray(body)) return body;
    return body.commands || [];
  }
};

// src/errors/nexus-error.ts
var NEXUS_ERROR_CATALOG = {
  TRANSPORT_ERROR: {
    code: "TRANSPORT_ERROR",
    httpStatus: 0,
    retryable: true,
    meaning: "Network or TLS failure talking to the region.",
    remediation: "Retry with backoff; check connectivity and region URL.",
    docsAnchor: "errors#transport_error"
  },
  TIMEOUT: {
    code: "TIMEOUT",
    httpStatus: 408,
    retryable: true,
    meaning: "Request exceeded the client timeout.",
    remediation: "Retry with the same idempotencyKey for writes.",
    docsAnchor: "errors#timeout"
  },
  RATE_LIMITED: {
    code: "RATE_LIMITED",
    httpStatus: 429,
    retryable: true,
    meaning: "Client or grant rate limit exhausted.",
    remediation: "Honour Retry-After and X-Nexus-RateLimit-* headers.",
    docsAnchor: "errors#rate_limited"
  },
  INVALID_RESPONSE: {
    code: "INVALID_RESPONSE",
    httpStatus: 502,
    retryable: true,
    meaning: "Region returned a body the client could not parse.",
    remediation: "Retry once; report with traceId if persistent.",
    docsAnchor: "errors#invalid_response"
  },
  UNAUTHORIZED: {
    code: "UNAUTHORIZED",
    httpStatus: 401,
    retryable: false,
    meaning: "Missing or invalid credentials / token.",
    remediation: "Refresh the token or re-run Login with Nexus.",
    docsAnchor: "errors#unauthorized"
  },
  FORBIDDEN: {
    code: "FORBIDDEN",
    httpStatus: 403,
    retryable: false,
    meaning: "Authenticated but not allowed for this command.",
    remediation: "Check grant allowlist and RBAC; request additional scopes.",
    docsAnchor: "errors#forbidden"
  },
  NOT_FOUND: {
    code: "NOT_FOUND",
    httpStatus: 404,
    retryable: false,
    meaning: "Command or resource does not exist.",
    remediation: "Verify command name against GET /commands.",
    docsAnchor: "errors#not_found"
  },
  SCA_REQUIRED: {
    code: "SCA_REQUIRED",
    httpStatus: 202,
    retryable: false,
    meaning: "Strong customer authentication required before the command can complete.",
    remediation: "Visualize authorizationText next to the factor, call anx.security.auth.verify-2fa, then retry the original command with the same requestId.",
    docsAnchor: "errors#sca_required"
  },
  DATA_ACCESS_APPROVAL_REQUIRED: {
    code: "DATA_ACCESS_APPROVAL_REQUIRED",
    httpStatus: 403,
    retryable: false,
    meaning: "User must approve data access for this resource.",
    remediation: "Surface the approval prompt; retry after the user decides.",
    docsAnchor: "errors#data_access_approval_required"
  },
  PERMISSION_ELEVATION_REQUIRED: {
    code: "PERMISSION_ELEVATION_REQUIRED",
    httpStatus: 403,
    retryable: false,
    meaning: "An AI identity lacks a capability or RBAC for this command.",
    remediation: "App calls: send the user to approvalUrl and poll with ElevationRequiredError.waitForDecision(). AI calls: show pack + command names, then anx.ai-agents.elevations.respond (deny / allow_once / allow_session / allow_permanent) and retry the original turn.",
    docsAnchor: "errors#permission_elevation_required"
  },
  ATTESTATION_INVALID: {
    code: "ATTESTATION_INVALID",
    httpStatus: 401,
    retryable: false,
    meaning: "The regulatory-status attestation JWS failed verification.",
    remediation: "Fetch a fresh anx.oauth2.subject.regulatory-status.get attestation and verify it against the region JWKS. Reject HS256.",
    docsAnchor: "errors#attestation_invalid"
  },
  APPROVER_INSUFFICIENT_PERMISSION: {
    code: "APPROVER_INSUFFICIENT_PERMISSION",
    httpStatus: 403,
    retryable: false,
    meaning: "The human responding to an elevation does not hold the target permission.",
    remediation: "Have an approver who already has that RBAC grant the elevation. Public chatters cannot escalate.",
    docsAnchor: "errors#approver_insufficient_permission"
  },
  ONBOARDING_REQUIRED_FOR_GRANT: {
    code: "ONBOARDING_REQUIRED_FOR_GRANT",
    httpStatus: 403,
    retryable: false,
    meaning: "The elevation target requires an onboarding type that is not yet complete.",
    remediation: "Finish the required onboarding type, then call elevations.respond again.",
    docsAnchor: "errors#onboarding_required_for_grant"
  },
  INVALID_GRANT: {
    code: "INVALID_GRANT",
    httpStatus: 400,
    retryable: false,
    meaning: "OAuth grant is inactive, expired, or revoked.",
    remediation: "Re-run the authorization code flow.",
    docsAnchor: "errors#invalid_grant"
  },
  INVALID_CLIENT: {
    code: "INVALID_CLIENT",
    httpStatus: 401,
    retryable: false,
    meaning: "Client authentication failed.",
    remediation: "Check client_id / client_secret; rotate if compromised.",
    docsAnchor: "errors#invalid_client"
  },
  REQUIREMENTS_NOT_MET: {
    code: "REQUIREMENTS_NOT_MET",
    httpStatus: 403,
    retryable: false,
    meaning: "The OAuth client loginRequirements gate is not met. The authorization code is not consumed.",
    remediation: "Send the user through the returned actions, then retry the same code.",
    docsAnchor: "integrate/login-requirements"
  },
  REGION_NOT_FOUND: {
    code: "REGION_NOT_FOUND",
    httpStatus: 404,
    retryable: false,
    meaning: "No region matched the resolver query.",
    remediation: "Ask the user to pick a country/region or update the static index.",
    docsAnchor: "errors#region_not_found"
  },
  NOT_IMPLEMENTED: {
    code: "NOT_IMPLEMENTED",
    httpStatus: 501,
    retryable: false,
    meaning: "Feature is declared but not available yet (e.g. gateway discovery).",
    remediation: "Use StaticRegionIndex or CountryRegionResolver instead.",
    docsAnchor: "errors#not_implemented"
  },
  UNKNOWN: {
    code: "UNKNOWN",
    httpStatus: 500,
    retryable: false,
    meaning: "Unclassified error.",
    remediation: "Inspect response.errorObjects and contact support with traceId.",
    docsAnchor: "errors#unknown"
  }
};
var NexusError = class extends Error {
  constructor(code, message, opts) {
    const entry = NEXUS_ERROR_CATALOG[code] ?? NEXUS_ERROR_CATALOG.UNKNOWN;
    super(message || entry.meaning);
    this.name = "NexusError";
    this.code = entry.code;
    this.retryable = entry.retryable;
    this.httpStatus = entry.httpStatus;
    this.docsUrl = `${opts?.docsBaseUrl || "https://docs.assetsnexus.org/developers"}/${entry.docsAnchor}`;
    this.cause = opts?.cause;
    this.meta = opts?.meta;
  }
};
function mapHttpStatusToCode(status) {
  if (status === 401) return "UNAUTHORIZED";
  if (status === 403) return "FORBIDDEN";
  if (status === 404) return "NOT_FOUND";
  if (status === 408) return "TIMEOUT";
  if (status === 429) return "RATE_LIMITED";
  if (status >= 500) return "TRANSPORT_ERROR";
  return "UNKNOWN";
}

// src/grant/namespace.ts
var GrantNamespace = class {
  constructor(client) {
    this.client = client;
  }
  async self() {
    const res = await this.client.send("anx.oauth2.grants.get", { self: true });
    if (!res.ok) return null;
    return res.data;
  }
  async capabilities() {
    const grant = await this.self();
    return grant?.effectiveCapabilities || [];
  }
  async approvalPolicy() {
    const grant = await this.self();
    return grant?.approvalPolicy ?? null;
  }
  async usage(params) {
    const res = await this.client.send("anx.oauth2.grants.usage-stats", params || {});
    if (!res.ok) throw new Error(res.error.message || "usage failed");
    return res.data;
  }
  async calls(params) {
    const res = await this.client.send("anx.oauth2.grants.calls", params || {});
    if (!res.ok) throw new Error(res.error.message || "calls failed");
    return res.data;
  }
};

// src/utils.ts
var noopLogger = {};
var SECRET_KEYS = /token|secret|password|authorization|api[_-]?key|refresh/i;
function redactForLog(value) {
  if (value == null) return value;
  if (typeof value === "string") {
    if (value.length > 24 && /^[A-Za-z0-9._\-+=/]+$/.test(value)) {
      return `${value.slice(0, 4)}\u2026[redacted]`;
    }
    return value;
  }
  if (Array.isArray(value)) return value.map(redactForLog);
  if (typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = SECRET_KEYS.test(k) ? "[redacted]" : redactForLog(v);
    }
    return out;
  }
  return value;
}
function createRequestId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}
function createIdempotencyKey() {
  return `idem_${createRequestId()}`;
}

// src/health/parse-health.ts
var CLIENT_STATUS = /* @__PURE__ */ new Set(["current", "outdated", "unsupported"]);
function parseAnxNodeHealth(body) {
  if (!body || typeof body !== "object") return void 0;
  const raw = body;
  if (raw.status !== "ok" && raw.status !== "degraded") return void 0;
  if (raw.nodeKind !== "region" && raw.nodeKind !== "asset" && raw.nodeKind !== "gateway") {
    return void 0;
  }
  if (typeof raw.serverVersion !== "string" || raw.serverVersion.length === 0) return void 0;
  if (raw.protocolVersion !== 1) return void 0;
  if (typeof raw.catalogFingerprint !== "string" || raw.catalogFingerprint.length === 0) {
    return void 0;
  }
  const health = {
    status: raw.status,
    nodeKind: raw.nodeKind,
    serverVersion: raw.serverVersion,
    protocolVersion: 1,
    catalogFingerprint: raw.catalogFingerprint
  };
  const client = parseClient(raw.client);
  if (client) health.client = client;
  const deprecations = parseDeprecations(raw.deprecations);
  if (deprecations) health.deprecations = deprecations;
  return health;
}
function healthDeprecationNotice(health) {
  const block = health.deprecations;
  if (!block?.warning) return void 0;
  return {
    signature: healthWarningSignature(health),
    catalogFingerprint: health.catalogFingerprint,
    warning: true,
    nearestSunsetAt: block.nearestSunsetAt,
    commands: block.commands
  };
}
function headerDeprecationNotice(input) {
  const deprecation = blankToUndefined(input.deprecation);
  const sunset = blankToUndefined(input.sunset);
  const link = blankToUndefined(input.link);
  if (!deprecation && !sunset && !link) return void 0;
  const command = input.command;
  return {
    signature: ["headers", command ?? "", deprecation ?? "", sunset ?? "", link ?? ""].join("|"),
    warning: true,
    command,
    nearestSunsetAt: sunset,
    deprecation,
    sunset,
    link
  };
}
function deprecationDedupeKey(notice) {
  return `${notice.catalogFingerprint ?? ""}|${notice.signature}`;
}
function healthWarningSignature(health) {
  const block = health.deprecations;
  const commands = [...block?.commands ?? []].map(
    (command) => `${command.command}@${command.commandVersion}->${command.latestVersion}|${command.sunsetAt ?? ""}|${command.replacedBy ?? ""}|${command.usedByCaller ? 1 : 0}`
  ).sort().join(",");
  return `health|${block?.warning === true}|${block?.nearestSunsetAt ?? ""}|${commands}`;
}
function parseClient(value) {
  if (!value || typeof value !== "object") return void 0;
  const raw = value;
  if (typeof raw.name !== "string" || typeof raw.version !== "string") return void 0;
  if (typeof raw.status !== "string" || !CLIENT_STATUS.has(raw.status)) return void 0;
  return {
    name: raw.name,
    version: raw.version,
    status: raw.status,
    ...typeof raw.appVersion === "string" ? { appVersion: raw.appVersion } : {},
    ...typeof raw.latest === "string" ? { latest: raw.latest } : {},
    ...typeof raw.minSupported === "string" ? { minSupported: raw.minSupported } : {}
  };
}
function parseDeprecations(value) {
  if (!value || typeof value !== "object") return void 0;
  const raw = value;
  if (typeof raw.warning !== "boolean") return void 0;
  if (!Array.isArray(raw.commands)) return void 0;
  const commands = [];
  for (const item of raw.commands) {
    const parsed = parseCommand(item);
    if (parsed) commands.push(parsed);
  }
  return {
    warning: raw.warning,
    commands,
    ...typeof raw.nearestSunsetAt === "string" ? { nearestSunsetAt: raw.nearestSunsetAt } : {}
  };
}
function parseCommand(value) {
  if (!value || typeof value !== "object") return void 0;
  const raw = value;
  if (typeof raw.command !== "string" || raw.command.length === 0) return void 0;
  if (typeof raw.commandVersion !== "number" || !Number.isFinite(raw.commandVersion)) return void 0;
  if (typeof raw.latestVersion !== "number" || !Number.isFinite(raw.latestVersion)) return void 0;
  return {
    command: raw.command,
    commandVersion: raw.commandVersion,
    latestVersion: raw.latestVersion,
    usedByCaller: raw.usedByCaller === true,
    ...typeof raw.deprecatedSince === "string" ? { deprecatedSince: raw.deprecatedSince } : {},
    ...typeof raw.sunsetAt === "string" ? { sunsetAt: raw.sunsetAt } : {},
    ...typeof raw.replacedBy === "string" ? { replacedBy: raw.replacedBy } : {},
    ...typeof raw.lastUsedAt === "string" ? { lastUsedAt: raw.lastUsedAt } : {}
  };
}
function blankToUndefined(value) {
  if (value == null) return void 0;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : void 0;
}

// src/health/health-pinger.ts
var BACKOFF_START_MS = 5e3;
var BACKOFF_MAX_MS = 5 * 6e4;
var HealthPinger = class {
  constructor(options) {
    this.timer = null;
    this.stopped = true;
    this.ticking = false;
    this.pending = null;
    this.backoffMs = BACKOFF_START_MS;
    this.seenDeprecations = /* @__PURE__ */ new Set();
    this.invalidShapeLogged = /* @__PURE__ */ new Set();
    this.getBaseUrl = options.getBaseUrl;
    this.getHeaders = options.getHeaders;
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.idleIntervalMs = options.idleIntervalMs ?? 3e5;
    this.onReport = options.onReport;
    this.onDeprecation = options.onDeprecation;
    this.logger = options.logger ?? noopLogger;
  }
  start() {
    if (!this.stopped && this.timer != null) return;
    this.stopped = false;
    this.backoffMs = BACKOFF_START_MS;
    this.arm(this.idleIntervalMs);
  }
  /** Reset the idle timer after successful command traffic. */
  touch() {
    if (this.stopped) return;
    this.backoffMs = BACKOFF_START_MS;
    this.arm(this.idleIntervalMs);
  }
  stop() {
    this.stopped = true;
    this.clearTimer();
  }
  /** Wait for an in-flight ping (tests). */
  async settle() {
    if (this.pending) await this.pending;
  }
  /**
   * Command responses may carry RFC 9745 `Deprecation`, RFC 8594 `Sunset`,
   * and `Link`. Same de-dupe key as health warnings.
   */
  noteResponseHeaders(headers, command) {
    const notice = headerDeprecationNotice({
      command,
      deprecation: headers.get("deprecation"),
      sunset: headers.get("sunset"),
      link: headers.get("link")
    });
    if (notice) this.emitDeprecation(notice);
  }
  arm(delayMs) {
    this.clearTimer();
    if (this.stopped) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      this.pending = this.tick().finally(() => {
        this.pending = null;
      });
    }, Math.max(0, delayMs));
  }
  clearTimer() {
    if (this.timer != null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }
  async tick() {
    if (this.stopped || this.ticking) return;
    this.ticking = true;
    const baseUrl = this.getBaseUrl().replace(/\/$/, "");
    try {
      if (!baseUrl) {
        this.logger.warn?.("health_ping_skipped", { reason: "no_base_url" });
        this.failAndBackoff();
        return;
      }
      const headers = await this.resolveHeaders();
      const res = await this.fetchImpl(`${baseUrl}/health`, {
        method: "GET",
        headers
      });
      if (!res.ok) {
        this.logger.warn?.("health_ping_failed", { baseUrl, status: res.status });
        this.failAndBackoff();
        return;
      }
      const text = await res.text();
      let json;
      try {
        json = text ? JSON.parse(text) : void 0;
      } catch (err) {
        this.logger.warn?.("health_ping_invalid_json", {
          baseUrl,
          message: err instanceof Error ? err.message : String(err)
        });
        this.failAndBackoff();
        return;
      }
      const health = parseAnxNodeHealth(json);
      if (!health) {
        if (!this.invalidShapeLogged.has(baseUrl)) {
          this.invalidShapeLogged.add(baseUrl);
          this.logger.warn?.("health_ping_unexpected_shape", {
            baseUrl,
            message: "HTTP 200 was not AnxNodeHealthV1; treating the node as reachable"
          });
        }
        this.backoffMs = BACKOFF_START_MS;
        this.arm(this.idleIntervalMs);
        return;
      }
      this.backoffMs = BACKOFF_START_MS;
      this.safeReport(health);
      const notice = healthDeprecationNotice(health);
      if (notice) this.emitDeprecation(notice);
      this.logger.debug?.("health_ping_ok", {
        baseUrl,
        catalogFingerprint: health.catalogFingerprint,
        status: health.status
      });
      this.arm(this.idleIntervalMs);
    } catch (err) {
      this.logger.warn?.("health_ping_error", {
        baseUrl,
        message: err instanceof Error ? err.message : String(err)
      });
      this.failAndBackoff();
    } finally {
      this.ticking = false;
    }
  }
  failAndBackoff() {
    const delay = this.backoffMs;
    this.backoffMs = Math.min(BACKOFF_MAX_MS, this.backoffMs * 2);
    this.logger.warn?.("health_ping_backoff", { delayMs: delay, nextBackoffMs: this.backoffMs });
    this.arm(delay);
  }
  async resolveHeaders() {
    try {
      const headers = await this.getHeaders?.() ?? { Accept: "application/json" };
      if (!headers.Accept && !headers.accept) headers.Accept = "application/json";
      return headers;
    } catch (err) {
      this.logger.warn?.("health_ping_headers_failed", {
        message: err instanceof Error ? err.message : String(err)
      });
      return { Accept: "application/json" };
    }
  }
  emitDeprecation(notice) {
    const key = deprecationDedupeKey(notice);
    if (this.seenDeprecations.has(key)) return;
    this.seenDeprecations.add(key);
    try {
      this.onDeprecation?.(notice);
    } catch (err) {
      this.logger.error?.("health_on_deprecation_failed", {
        message: err instanceof Error ? err.message : String(err)
      });
    }
  }
  safeReport(health) {
    try {
      this.onReport?.(health);
    } catch (err) {
      this.logger.error?.("health_on_report_failed", {
        message: err instanceof Error ? err.message : String(err)
      });
    }
  }
};

// src/idempotency.ts
var IDEMPOTENCY_HEADER = "Idempotency-Key";
var IDEMPOTENCY_HEADER_ALT = "x-anx-idempotency-key";
var IDEMPOTENCY_HEADER_NAMES = /* @__PURE__ */ new Set([
  IDEMPOTENCY_HEADER.toLowerCase(),
  IDEMPOTENCY_HEADER_ALT.toLowerCase()
]);
function hasIdempotencyHeader(headers) {
  if (!headers) return false;
  for (const [name, value] of Object.entries(headers)) {
    if (!value) continue;
    if (IDEMPOTENCY_HEADER_NAMES.has(name.toLowerCase())) return true;
  }
  return false;
}

// src/long-running/namespace.ts
var GET = "anx.long-running.get";
var LIST = "anx.long-running.list";
var CANCEL = "anx.long-running.cancel";
var TERMINAL = /* @__PURE__ */ new Set(["succeeded", "failed", "cancelled", "expired"]);
var LongRunningNamespace = class {
  constructor(client) {
    this.client = client;
  }
  async list(payload = {}) {
    return this.client.send(LIST, payload);
  }
  async get(taskId) {
    return this.client.send(GET, { taskId });
  }
  async cancel(taskId) {
    return this.client.send(CANCEL, { taskId });
  }
  async waitForTask(taskId, options = {}) {
    const started = Date.now();
    let delay = Math.max(0, options.pollAfterMs ?? 1e3);
    while (true) {
      if (options.signal?.aborted) {
        throw new NexusError("TIMEOUT", "waitForTask aborted");
      }
      if (options.timeoutMs && Date.now() - started > options.timeoutMs) {
        throw new NexusError("TIMEOUT", `waitForTask timed out after ${options.timeoutMs}ms`);
      }
      const res = await this.get(taskId);
      if (!res.ok) {
        const code = res.error.code && res.error.code in NEXUS_ERROR_CATALOG ? res.error.code : "UNKNOWN";
        throw new NexusError(code, res.error.message || "anx.long-running.get failed");
      }
      const task = res.kind === "ok" ? res.data.task : void 0;
      if (task && TERMINAL.has(task.status)) return task;
      if (task?.pollAfterMs != null) delay = task.pollAfterMs;
      await sleep(delay, options.signal);
    }
  }
  async sendAndWait(command, payload, options) {
    const start = await this.client.send(command, payload, options);
    if (!(start.ok && start.kind === "accepted" && start.taskId)) return start;
    const task = await this.waitForTask(start.taskId, {
      pollAfterMs: start.pollAfterMs ?? options?.pollAfterMs,
      timeoutMs: options?.timeoutMs,
      signal: options?.signal
    });
    return { ok: true, kind: "accepted", task, requestId: start.requestId };
  }
};
function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new NexusError("TIMEOUT", "Aborted"));
      return;
    }
    const t = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(t);
        reject(new NexusError("TIMEOUT", "Aborted"));
      },
      { once: true }
    );
  });
}

// src/permissions/elevation-error.ts
var LIST2 = "anx.permission-grants.requests.list";
function requireHttpUrl(raw, name) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new NexusError("INVALID_RESPONSE", `${name} must be an absolute http(s) URL`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new NexusError("INVALID_RESPONSE", `${name} must use http or https`);
  }
  if (url.username || url.password) {
    throw new NexusError("INVALID_RESPONSE", `${name} must not include credentials`);
  }
  return url;
}
function sleep2(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new NexusError("TIMEOUT", "waitForDecision aborted"));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new NexusError("TIMEOUT", "waitForDecision aborted"));
      },
      { once: true }
    );
  });
}
function asSnapshot(row, fallbackUrl) {
  const requestId = typeof row.requestId === "string" ? row.requestId : "";
  if (!requestId) return null;
  const status = typeof row.status === "string" ? row.status : "open";
  const approvalUrl = typeof row.approvalUrl === "string" ? row.approvalUrl : fallbackUrl;
  const items = Array.isArray(row.items) ? row.items.filter((item) => !!item && typeof item === "object") : [];
  return {
    requestId,
    status,
    approvalUrl,
    items: items.map((item) => ({
      ...typeof item.itemId === "string" ? { itemId: item.itemId } : {},
      ...typeof item.kind === "string" ? { kind: item.kind } : {},
      ...typeof item.decision === "string" ? { decision: item.decision } : {},
      ...typeof item.commandName === "string" ? { commandName: item.commandName } : {},
      ...typeof item.dataDomain === "string" ? { dataDomain: item.dataDomain } : {}
    }))
  };
}
var ElevationRequiredError = class _ElevationRequiredError extends NexusError {
  constructor(input) {
    const approvalUrl = input.approvalUrl?.trim() || "";
    super("PERMISSION_ELEVATION_REQUIRED", input.message || "Permission elevation required.", {
      meta: {
        approvalUrl,
        elevationRequestId: input.elevationRequestId,
        command: input.command ?? null
      }
    });
    this.name = "ElevationRequiredError";
    this.approvalUrl = approvalUrl;
    this.elevationRequestId = input.elevationRequestId;
    this.command = input.command ?? null;
  }
  /**
   * Portal URL for the permission-request page, with `return_to` for the app.
   * Relative approval paths stay on `portalOrigin`. A different host is rejected.
   */
  buildRedirectUrl(input) {
    if (!this.approvalUrl) {
      throw new NexusError("INVALID_RESPONSE", "Permission request is missing approvalUrl");
    }
    const portal = requireHttpUrl(input.portalOrigin, "portalOrigin");
    const back = requireHttpUrl(input.returnTo, "returnTo");
    let approval;
    try {
      approval = new URL(this.approvalUrl, `${portal.origin}/`);
    } catch {
      throw new NexusError("INVALID_RESPONSE", "approvalUrl is not a URL");
    }
    if (approval.protocol !== "http:" && approval.protocol !== "https:") {
      throw new NexusError("INVALID_RESPONSE", "approvalUrl must use http or https");
    }
    if (approval.origin !== portal.origin) {
      throw new NexusError("INVALID_RESPONSE", "approvalUrl must stay on the portal origin");
    }
    approval.searchParams.set("return_to", back.toString());
    return approval.toString();
  }
  static fromSendResult(result) {
    if (result.ok || result.kind !== "permission_elevation_required") return null;
    const details = result.error.details || {};
    const fromDetails = typeof details.elevationRequestId === "string" ? details.elevationRequestId.trim() : "";
    const fromLegacy = typeof details.elevationId === "string" ? details.elevationId.trim() : "";
    const elevationRequestId = fromDetails || result.permissionElevation.elevationRequestId || fromLegacy || "";
    if (!elevationRequestId) return null;
    const approvalUrl = typeof details.approvalUrl === "string" && details.approvalUrl.trim() || result.permissionElevation.approvalUrl || "";
    const command = typeof details.command === "string" && details.command || result.permissionElevation.command || null;
    return new _ElevationRequiredError({
      approvalUrl,
      elevationRequestId,
      command,
      message: result.error.message || result.permissionElevation.message
    });
  }
  async waitForDecision(client, opts = {}) {
    const timeoutMs = opts.timeoutMs ?? 12e4;
    const pollAfterMs = Math.max(200, opts.pollAfterMs ?? 1500);
    const started = Date.now();
    while (true) {
      if (opts.signal?.aborted) {
        throw new NexusError("TIMEOUT", "waitForDecision aborted");
      }
      if (Date.now() - started > timeoutMs) {
        throw new NexusError("TIMEOUT", `waitForDecision timed out after ${timeoutMs}ms`, {
          meta: { elevationRequestId: this.elevationRequestId }
        });
      }
      const res = await client.send(LIST2, {});
      if (res.ok && res.kind === "ok") {
        const rows = Array.isArray(res.data?.requests) ? res.data.requests : [];
        for (const row of rows) {
          if (!row || typeof row !== "object") continue;
          const snap = asSnapshot(row, this.approvalUrl || null);
          if (!snap || snap.requestId !== this.elevationRequestId) continue;
          if (snap.status !== "open") return snap;
        }
      }
      await sleep2(pollAfterMs, opts.signal);
    }
  }
};

// src/subject/require-command.ts
function requireCommandData(result, command) {
  const elevation = ElevationRequiredError.fromSendResult(result);
  if (elevation) throw elevation;
  if (!result.ok || result.kind !== "ok") {
    const regionCode = !result.ok ? result.error.code : void 0;
    const message = !result.ok ? result.error.message : `${command} did not return a result`;
    const code = regionCode && regionCode in NEXUS_ERROR_CATALOG ? regionCode : "UNKNOWN";
    throw new NexusError(code, message || `${command} failed`, {
      meta: { command, regionCode: regionCode || null }
    });
  }
  return result.data;
}

// src/org-admin/namespace.ts
var SECURITY_POLICY_GET = "anx.compliance.security-policy.get";
var SELF_STATUS_GET = "anx.compliance.security-policy.self-status.get";
var ORG_OVERVIEW_GET = "anx.compliance.org-overview.get";
var PASSWORD_MODES = /* @__PURE__ */ new Set(["none", "user_password", "membership_password"]);
function readPolicy(data, command) {
  if (!data || typeof data !== "object") {
    throw new NexusError("INVALID_RESPONSE", `${command} returned an invalid policy`);
  }
  const row = data;
  const mode = row.membershipLoginPassword;
  if (!PASSWORD_MODES.has(mode)) {
    throw new NexusError("INVALID_RESPONSE", `${command} is missing membershipLoginPassword`);
  }
  return {
    orgId: typeof row.orgId === "string" ? row.orgId : "",
    enabled: row.enabled === true,
    requirePersonalPassword: row.requirePersonalPassword === true,
    membershipLoginPassword: mode,
    minTwoFactorFactors: typeof row.minTwoFactorFactors === "number" ? row.minTwoFactorFactors : 0,
    enforcementMode: row.enforcementMode === "grace_then_block" ? "grace_then_block" : "warn",
    requireBiometric: row.requireBiometric === true,
    ...typeof row.graceDays === "number" ? { graceDays: row.graceDays } : {},
    ...typeof row.passwordRotationDays === "number" ? { passwordRotationDays: row.passwordRotationDays } : {},
    ...typeof row.totpRotationDays === "number" ? { totpRotationDays: row.totpRotationDays } : {},
    ...typeof row.sessionMaxAgeMinutes === "number" ? { sessionMaxAgeMinutes: row.sessionMaxAgeMinutes } : {},
    ...typeof row.idleTimeoutMinutes === "number" ? { idleTimeoutMinutes: row.idleTimeoutMinutes } : {}
  };
}
function readOverview(data) {
  if (!data || typeof data !== "object") {
    throw new NexusError("INVALID_RESPONSE", "org compliance overview is invalid");
  }
  const row = data;
  const activations = Array.isArray(row.activations) ? row.activations : null;
  const bundles = Array.isArray(row.regulatoryBundles) ? row.regulatoryBundles : null;
  const gaps = Array.isArray(row.requiredGaps) ? row.requiredGaps : null;
  if (!activations || !bundles || !gaps || typeof row.orgId !== "string") {
    throw new NexusError("INVALID_RESPONSE", "org compliance overview is invalid");
  }
  return {
    orgId: row.orgId,
    securityPolicyEnabled: row.securityPolicyEnabled === true,
    activations: activations.map((item) => {
      const entry = item;
      return {
        slug: String(entry.slug || ""),
        name: String(entry.name || ""),
        status: String(entry.status || ""),
        green: entry.green === true
      };
    }),
    regulatoryBundles: bundles.map((item) => {
      const entry = item;
      return { slug: String(entry.slug || ""), status: String(entry.status || "") };
    }),
    requiredGaps: gaps.map((item) => {
      const entry = item;
      const reason = entry.reason === "not_green" ? "not_green" : "missing";
      return { standard: String(entry.standard || ""), reason };
    }),
    suggestions: Array.isArray(row.suggestions) ? row.suggestions.map((item) => {
      const entry = item;
      return {
        slug: String(entry.slug || ""),
        name: String(entry.name || ""),
        reason: String(entry.reason || "")
      };
    }) : []
  };
}
var OrgAdminNamespace = class {
  constructor(client) {
    this.client = client;
  }
  async securityPolicy() {
    const result = await this.client.send(SECURITY_POLICY_GET, {}, { isRead: true });
    return readPolicy(requireCommandData(result, SECURITY_POLICY_GET), SECURITY_POLICY_GET);
  }
  async selfStatus() {
    const result = await this.client.send(SELF_STATUS_GET, {}, { isRead: true });
    const data = requireCommandData(result, SELF_STATUS_GET);
    if (!data || typeof data !== "object") {
      throw new NexusError("INVALID_RESPONSE", "security policy self-status is invalid");
    }
    return {
      policy: data.policy ? readPolicy(data.policy, SELF_STATUS_GET) : null,
      warnings: Array.isArray(data.warnings) ? data.warnings : [],
      missing: Array.isArray(data.missing) ? data.missing : [],
      blocked: data.blocked === true
    };
  }
  async complianceOverview() {
    const result = await this.client.send(ORG_OVERVIEW_GET, {}, { isRead: true });
    return readOverview(requireCommandData(result, ORG_OVERVIEW_GET));
  }
};

// src/privacy/namespace.ts
var PrivacyCommandError = class extends Error {
  constructor(error, httpStatus = 400) {
    super(error.message || error.code || "privacy command failed");
    this.name = "PrivacyCommandError";
    this.code = error.code || "PRIVACY_COMMAND_FAILED";
    this.httpStatus = httpStatus;
    this.details = error.details;
  }
};
async function unwrap(pending) {
  const res = await pending;
  if (!res.ok) {
    const httpStatus = "response" in res && res.response?.responseCode ? res.response.responseCode : 400;
    throw new PrivacyCommandError(res.error || {}, httpStatus);
  }
  return res.data;
}
var PrivacyRequestsNamespace = class {
  constructor(client) {
    this.client = client;
  }
  async list(options = {}) {
    const payload = {};
    if (options.cursor) payload.cursor = options.cursor;
    if (options.limit != null) payload.limit = options.limit;
    const data = await unwrap(this.client.send(
      "anx.oauth2.privacy.request.partner.list",
      payload,
      { isRead: true }
    ));
    return { items: data.items || [], nextCursor: data.nextCursor ?? null, limit: data.limit };
  }
  get(requestId) {
    if (!requestId.trim()) throw new PrivacyCommandError({ code: "INVALID_INPUT", message: "requestId is required" }, 400);
    return unwrap(this.client.send("anx.oauth2.privacy.request.partner.get", { requestId }, { isRead: true }));
  }
  acknowledge(requestId) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.acknowledge", { requestId }));
  }
  extend(requestId, months, extensionReason) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.extend", { requestId, months, extensionReason }));
  }
  exportUploadUrl(input) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.export.upload-url", input));
  }
  complete(input) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.complete", input));
  }
};

// src/permissions/validate-batch.ts
var PermissionBatchValidationError = class extends Error {
  constructor(message) {
    super(message);
    this.code = "VALIDATION";
    this.name = "PermissionBatchValidationError";
  }
};
var MAX_ITEMS = 40;
function resourceRef(value) {
  if (!value || typeof value !== "object") return void 0;
  const ref = value;
  if (typeof ref.type !== "string" || !ref.type.trim()) return void 0;
  if (typeof ref.id !== "string" || !ref.id.trim()) return void 0;
  return { type: ref.type.trim(), id: ref.id.trim() };
}
function normalizePermissionBatch(raw) {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new PermissionBatchValidationError("items must be a non-empty array");
  }
  if (raw.length > MAX_ITEMS) {
    throw new PermissionBatchValidationError(`At most ${MAX_ITEMS} permission items are allowed`);
  }
  return raw.map((item, index) => {
    if (!item || item.kind !== "command" && item.kind !== "data_access") {
      throw new PermissionBatchValidationError(`items[${index}].kind must be command or data_access`);
    }
    const ref = resourceRef(item.resourceRef);
    if (item.kind === "command") {
      const commandName = typeof item.commandName === "string" ? item.commandName.trim() : "";
      if (!commandName || /\s/.test(commandName)) {
        throw new PermissionBatchValidationError(`items[${index}].commandName is required`);
      }
      return { kind: "command", commandName, ...ref ? { resourceRef: ref } : {} };
    }
    const dataDomain = typeof item.dataDomain === "string" ? item.dataDomain.trim() : "";
    if (!dataDomain) {
      throw new PermissionBatchValidationError(`items[${index}].dataDomain is required`);
    }
    if (item.access !== "read" && item.access !== "write") {
      throw new PermissionBatchValidationError(`items[${index}].access must be read or write`);
    }
    return {
      kind: "data_access",
      dataDomain,
      access: item.access,
      ...ref ? { resourceRef: ref } : {}
    };
  });
}

// src/permissions/namespace.ts
var CREATE = "anx.permission-grants.requests.create";
var PermissionsNamespace = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * Pre-declare a batch of command or data-access items.
   * The region coalesces items for the same grant for 30 seconds (max 40).
   */
  async requestBatch(input) {
    const items = normalizePermissionBatch(input.items);
    const payload = { items };
    if (input.subjectType) payload.subjectType = input.subjectType;
    const result = await this.client.send(CREATE, payload);
    const data = requireCommandData(result, CREATE);
    if (typeof data?.requestId !== "string" || typeof data.approvalUrl !== "string") {
      throw new NexusError("INVALID_RESPONSE", "permission batch response is missing requestId or approvalUrl");
    }
    return {
      requestId: data.requestId,
      approvalUrl: data.approvalUrl,
      created: Boolean(data.created),
      status: typeof data.status === "string" ? data.status : "open",
      items: Array.isArray(data.items) ? data.items : []
    };
  }
};

// src/subscriptions/namespace.ts
var APP_SUBSCRIPTION_GET = "anx.oauth2.app-subscription.get";
var APPSTORE_LIST = "anx.oauth2.appstore.list";
var APPSTORE_GET = "anx.oauth2.appstore.get";
function readSnapshot(data) {
  if (!data || typeof data !== "object") {
    throw new NexusError("INVALID_RESPONSE", "app subscription response is invalid");
  }
  const row = data;
  if (!Array.isArray(row.tiers) || !Array.isArray(row.activeTier) || typeof row.managedExternally !== "boolean") {
    throw new NexusError("INVALID_RESPONSE", "app subscription response is invalid");
  }
  return {
    tiers: row.tiers.map((item) => {
      const tier = item;
      if (typeof tier.tierId !== "string" || !tier.tierId) {
        throw new NexusError("INVALID_RESPONSE", "app subscription tier is invalid");
      }
      return {
        tierId: tier.tierId,
        ...typeof tier.name === "string" ? { name: tier.name } : {},
        ...typeof tier.isDefault === "boolean" ? { isDefault: tier.isDefault } : {},
        ...typeof tier.price === "number" ? { price: tier.price } : {}
      };
    }),
    activeTier: row.activeTier.map((item) => {
      const tier = item;
      if (typeof tier.tierId !== "string" || !tier.tierId) {
        throw new NexusError("INVALID_RESPONSE", "app subscription active tier is invalid");
      }
      return { tierId: tier.tierId };
    }),
    managedExternally: row.managedExternally
  };
}
function readListing(item) {
  if (!item || typeof item !== "object") {
    throw new NexusError("INVALID_RESPONSE", "app store listing is invalid");
  }
  const row = item;
  if (typeof row.clientId !== "string" || typeof row.name !== "string") {
    throw new NexusError("INVALID_RESPONSE", "app store listing is invalid");
  }
  return {
    clientId: row.clientId,
    name: row.name,
    ...typeof row.description === "string" ? { description: row.description } : {},
    ...typeof row.tagline === "string" ? { tagline: row.tagline } : {},
    ...typeof row.category === "string" ? { category: row.category } : {},
    targetAudience: Array.isArray(row.targetAudience) ? row.targetAudience.map(String) : [],
    visibility: typeof row.visibility === "string" ? row.visibility : "private",
    ...typeof row.publishedAt === "string" ? { publishedAt: row.publishedAt } : {}
  };
}
var SubscriptionsNamespace = class {
  constructor(client) {
    this.client = client;
  }
  /**
   * `anx.oauth2.app-subscription.get`. Builtin-allowed for an app token.
   * The region handler currently returns a fixed free tier and `managedExternally: false`.
   */
  async getActiveTier() {
    const res = await this.client.send(APP_SUBSCRIPTION_GET, {}, { isRead: true });
    return readSnapshot(requireCommandData(res, APP_SUBSCRIPTION_GET));
  }
  async listAppStoreListings(params) {
    const res = await this.client.send(APPSTORE_LIST, params || {}, { isRead: true });
    const data = requireCommandData(res, APPSTORE_LIST);
    if (!data || !Array.isArray(data.items) || typeof data.total !== "number") {
      throw new NexusError("INVALID_RESPONSE", "app store list is invalid");
    }
    return { items: data.items.map(readListing), total: data.total };
  }
  async getListing(clientId) {
    const res = await this.client.send(APPSTORE_GET, { clientId }, { isRead: true });
    return readListing(requireCommandData(res, APPSTORE_GET));
  }
};

// src/subject/field-catalog.ts
var FIELD_PURPOSE_MAX = 280;
var FIELD_CATALOG_MAX = 32;
var AGE_OVER_MIN = 1;
var AGE_OVER_MAX = 120;
var FIXED_FIELDS = /* @__PURE__ */ new Set([
  "email",
  "phone",
  "display_name",
  "legal_name",
  "birth_date",
  "birth_year",
  "country"
]);
var AGE_OVER = /^age_over:(\d{1,3})$/;
var FieldClaimValidationError = class extends Error {
  constructor(message) {
    super(message);
    this.code = "FIELD_CONSENT_INVALID";
    this.name = "FieldClaimValidationError";
  }
};
function isAgeOverField(field) {
  const match = AGE_OVER.exec(field);
  if (!match) return false;
  const years = Number(match[1]);
  return Number.isInteger(years) && years >= AGE_OVER_MIN && years <= AGE_OVER_MAX;
}
function isCatalogField(field) {
  return FIXED_FIELDS.has(field) || isAgeOverField(field);
}
function stripFieldPurpose(raw) {
  return String(raw ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, FIELD_PURPOSE_MAX);
}
function normalizeFieldRequest(raw) {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new FieldClaimValidationError("fields must be a non-empty array");
  }
  if (raw.length > FIELD_CATALOG_MAX) {
    throw new FieldClaimValidationError(`At most ${FIELD_CATALOG_MAX} field claims are allowed`);
  }
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const entry of raw) {
    const field = typeof entry?.field === "string" ? entry.field.trim() : "";
    if (!isCatalogField(field)) {
      throw new FieldClaimValidationError(`Unknown field claim: ${field || "(empty)"}`);
    }
    if (seen.has(field)) {
      throw new FieldClaimValidationError(`Duplicate field claim: ${field}`);
    }
    seen.add(field);
    const purpose = entry.purpose === void 0 ? "" : stripFieldPurpose(entry.purpose);
    out.push(purpose ? { field, purpose } : { field });
  }
  return out;
}

// src/subject/namespace.ts
var IDENTITIES = "anx.oauth2.subject.identities.list";
var REGULATORY = "anx.oauth2.subject.regulatory-status.get";
var FIELDS_GET = "anx.oauth2.subject.fields.get";
var FIELDS_REQUEST = "anx.oauth2.subject.fields.request";
var STATUS_VALUES = /* @__PURE__ */ new Set(["verified", "pending", "rejected", "expired", "revoked", "none"]);
function assertStatuses(rows) {
  if (!Array.isArray(rows)) {
    throw new NexusError("INVALID_RESPONSE", "regulatory status response is missing statuses");
  }
  return rows.map((row) => {
    if (!row || typeof row !== "object") {
      throw new NexusError("INVALID_RESPONSE", "regulatory status row is invalid");
    }
    const item = row;
    if (!item.bundleSlug || !STATUS_VALUES.has(item.status)) {
      throw new NexusError("INVALID_RESPONSE", "regulatory status row is invalid");
    }
    return item;
  });
}
var SubjectFieldsNamespace = class {
  constructor(client) {
    this.client = client;
  }
  async get() {
    const result = await this.client.send(FIELDS_GET, {}, { isRead: true });
    const data = requireCommandData(result, FIELDS_GET);
    return {
      fields: data?.fields && typeof data.fields === "object" ? data.fields : {},
      omitted: Array.isArray(data?.omitted) ? data.omitted : []
    };
  }
  async request(fields) {
    const normalized = normalizeFieldRequest(fields);
    const result = await this.client.send(FIELDS_REQUEST, { fields: normalized });
    const data = requireCommandData(result, FIELDS_REQUEST);
    return {
      requestId: typeof data?.requestId === "string" ? data.requestId : null,
      alreadyGranted: Array.isArray(data?.alreadyGranted) ? data.alreadyGranted : [],
      pending: Array.isArray(data?.pending) ? data.pending : []
    };
  }
};
var SubjectNamespace = class {
  constructor(client) {
    this.client = client;
    this.fields = new SubjectFieldsNamespace(client);
  }
  /** Consented identities for this user and client. Does not list unconsented memberships. */
  async identities() {
    const result = await this.client.send(IDENTITIES, {}, { isRead: true });
    const data = requireCommandData(result, IDENTITIES);
    return { identities: Array.isArray(data?.identities) ? data.identities : [] };
  }
  /**
   * Public regulatory rows plus a short-lived RS256 attestation.
   * Verify the JWS with `verifyAttestation` before trusting `statuses`.
   */
  async regulatoryStatus() {
    const result = await this.client.send(REGULATORY, {}, { isRead: true });
    const data = requireCommandData(result, REGULATORY);
    const attestation = typeof data?.attestation === "string" ? data.attestation : "";
    if (!attestation) {
      throw new NexusError("INVALID_RESPONSE", "regulatory status response is missing attestation");
    }
    return {
      statuses: assertStatuses(data.statuses),
      attestation,
      attestationExpiresAt: typeof data.attestationExpiresAt === "string" ? data.attestationExpiresAt : ""
    };
  }
};

// src/types.ts
function isLikelyReadCommand(command) {
  return /\.(get|list|find|search|stats|summary|preview|meta|schema|info|usage|calls|history)(\.|$)/i.test(
    command
  );
}

// src/transports/command-classify.ts
var COMMAND_PATH_PREFIX = "/command/";
function commandNameFromPath(path) {
  const pathname = path.split(/[?#]/, 1)[0] ?? "";
  if (!pathname.startsWith(COMMAND_PATH_PREFIX)) return void 0;
  const raw = pathname.slice(COMMAND_PATH_PREFIX.length);
  if (!raw) return void 0;
  try {
    return decodeURIComponent(raw);
  } catch {
    return void 0;
  }
}
function classifyCommandRequest(input) {
  const command = commandNameFromPath(input.path);
  const isRead = typeof input.isRead === "boolean" ? input.isRead : command !== void 0 && isLikelyReadCommand(command);
  return {
    isRead,
    idempotent: hasIdempotencyHeader(input.headers)
  };
}

// src/regions/region-routes.ts
function kindWeightFromPriority(priority) {
  if (!Number.isFinite(priority)) return 1;
  return Math.max(1, 1e3 - priority);
}
function canonicalRouteUrl(raw, allowHttp) {
  let url;
  try {
    url = new URL(raw.trim());
  } catch {
    return void 0;
  }
  if (url.protocol === "https:") ; else if (url.protocol === "http:") {
    if (!allowHttp && !isLocalHostname(url.hostname)) return void 0;
  } else {
    return void 0;
  }
  const path = url.pathname.replace(/\/+$/, "");
  return `${url.origin}${path}${url.search}`;
}
function isLocalHostname(hostname) {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  return host === "localhost" || host === "127.0.0.1" || host === "::1";
}

// src/transports/failover-policy.ts
var DNS_CODES = /* @__PURE__ */ new Set(["ENOTFOUND", "EAI_AGAIN"]);
var REFUSED_CODES = /* @__PURE__ */ new Set(["ECONNREFUSED", "ERR_CONNECTION_REFUSED"]);
var RESET_CODES = /* @__PURE__ */ new Set(["ECONNRESET", "EPIPE", "UND_ERR_SOCKET"]);
var TIMEOUT_CODES = /* @__PURE__ */ new Set([
  "ETIMEDOUT",
  "ECONNABORTED",
  "ABORTERROR",
  "TIMEOUT",
  "TIMEOUTERROR",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_BODY_TIMEOUT"
]);
var TLS_CODES = /* @__PURE__ */ new Set([
  "EPROTO",
  "CERT_HAS_EXPIRED",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "UNABLE_TO_GET_ISSUER_CERT",
  "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
  "DEPTH_ZERO_SELF_SIGNED_CERT",
  "ERR_TLS_CERT_ALTNAME_INVALID",
  "ERR_TLS_HANDSHAKE_TIMEOUT"
]);
function walk(err) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  let current = err;
  while (current && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    out.push(current);
    current = current.cause;
  }
  if (out.length === 0 && err instanceof Error) out.push(err);
  return out;
}
function asCode(value) {
  return typeof value === "string" ? value.toUpperCase() : "";
}
function classifyTransportFailure(err) {
  const chain = walk(err);
  const codes = chain.map((link) => asCode(link.code)).filter(Boolean);
  const names = chain.map((link) => asCode(link.name)).filter(Boolean);
  const message = chain.map((link) => typeof link.message === "string" ? link.message : "").join(" ");
  const tokens = /* @__PURE__ */ new Set([...codes, ...names]);
  if ([...tokens].some((token) => TIMEOUT_CODES.has(token)) || /timeout|aborted|abort/i.test(message)) {
    return "timeout";
  }
  if ([...tokens].some((token) => DNS_CODES.has(token)) || /ENOTFOUND|getaddrinfo|EAI_AGAIN/i.test(message)) {
    return "dns";
  }
  if ([...tokens].some((token) => REFUSED_CODES.has(token)) || /ECONNREFUSED|connection refused/i.test(message)) {
    return "refused";
  }
  if ([...tokens].some((token) => TLS_CODES.has(token) || token.startsWith("ERR_TLS") || token.startsWith("CERT_")) || /certificate|UNABLE_TO_VERIFY|tls handshake|ssl/i.test(message)) {
    return "tls";
  }
  if ([...tokens].some((token) => RESET_CODES.has(token)) || /ECONNRESET|socket hang up/i.test(message)) {
    return "reset";
  }
  return "other";
}
function shouldFailoverFailure(kind, attempt) {
  if (kind === "dns" || kind === "refused" || kind === "tls") return true;
  if (kind === "reset" || kind === "timeout") return attempt.isRead || attempt.idempotent;
  return false;
}
function shouldFailoverHttpStatus(status) {
  return status === 502 || status === 503 || status === 504;
}

// src/transports/region-redirect.ts
function parseRegionRedirect(status, text) {
  const body = parseJson(text);
  const httpRedirect = status === 307;
  const envelopeRedirect = isEnvelopeRedirect(body);
  if (!httpRedirect && !envelopeRedirect) return { redirect: false };
  return { redirect: true, endpoints: collectEndpoints(body) };
}
function parseJson(text) {
  if (!text) return void 0;
  try {
    return JSON.parse(text);
  } catch {
    return void 0;
  }
}
function isEnvelopeRedirect(body) {
  if (!body || typeof body !== "object") return false;
  const record = body;
  if (record.responseCode !== 307) return false;
  const errors = record.errorObjects;
  if (!Array.isArray(errors)) return false;
  return errors.some((item) => {
    if (!item || typeof item !== "object") return false;
    return item.code === "REGION_REDIRECT";
  });
}
function collectEndpoints(body) {
  if (!body || typeof body !== "object") return [];
  const record = body;
  const found = [];
  pushPeers(found, record.suggestedPeers);
  const responseObject = record.responseObject;
  if (responseObject && typeof responseObject === "object") {
    pushPeers(found, responseObject.suggestedPeers);
  }
  const errors = record.errorObjects;
  if (Array.isArray(errors)) {
    for (const item of errors) {
      if (!item || typeof item !== "object") continue;
      const details = item.details;
      if (details && typeof details === "object") {
        pushPeers(found, details.suggestedPeers);
      }
    }
  }
  return dedupe(found);
}
function pushPeers(out, peers) {
  if (!Array.isArray(peers)) return;
  for (const peer of peers) {
    if (!peer || typeof peer !== "object") continue;
    const endpoints = peer.endpoints;
    if (!Array.isArray(endpoints)) continue;
    for (const endpoint of endpoints) {
      if (typeof endpoint === "string" && endpoint.trim()) {
        out.push(endpoint.trim());
      } else if (endpoint && typeof endpoint === "object") {
        const url = endpoint.url;
        if (typeof url === "string" && url.trim()) out.push(url.trim());
      }
    }
  }
}
function dedupe(urls) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const url of urls) {
    if (seen.has(url)) continue;
    seen.add(url);
    out.push(url);
  }
  return out;
}

// src/transports/route-score.ts
function scoreRoute(opts) {
  if (opts.failed) return 0;
  const loss = Math.min(1, Math.max(0, opts.lossRatio));
  const rtt = Number.isFinite(opts.rttMs) ? opts.rttMs : 0;
  const jitter = Number.isFinite(opts.jitterMs) ? opts.jitterMs : 0;
  const weight = Number.isFinite(opts.kindWeight) ? opts.kindWeight : 1;
  const denom = Math.max(rtt + 2 * jitter, 1);
  return (1 - loss) * (1e3 / denom) * weight;
}
function defaultKindWeight(kind) {
  switch ((kind || "").toLowerCase()) {
    case "lan_mdns":
    case "intranet":
      return 1.2;
    case "wifi_direct":
      return 1.1;
    case "cluster_peer_relay":
      return 1.05;
    case "p2p_direct":
      return 1;
    case "registry_relay":
      return 0.8;
    case "turn_relay":
      return 0.5;
    case "federation_relay":
      return 0.3;
    case "ble":
      return 0.15;
    default:
      return 0.5;
  }
}

// src/transports/route-monitor.ts
var DEFAULT_COMMAND_REDUNDANCY = {
  enabled: true,
  minRoutes: 2,
  maxRoutes: 3,
  preferDiverse: true,
  includeDegraded: false
};
var WINDOW = 20;
var ALPHA = 0.2;
var PROBE_TIMEOUT = 1500;
var ACTIVE_MS = 1e3;
var STANDBY_MS = 3e3;
var UNREACH_BASE = 5e3;
var UNREACH_MAX = 3e4;
function defaultClock() {
  return {
    now: () => Date.now(),
    setTimeout: (fn, ms) => setTimeout(fn, ms),
    clearTimeout: (id) => clearTimeout(id)
  };
}
var RouteMonitor = class {
  constructor(options = {}) {
    this.probeFn = null;
    this.routes = /* @__PURE__ */ new Map();
    this.primaryId = null;
    this.lockedRouteId = null;
    this.lastSwitchAt = 0;
    this.hysteresisCandidate = null;
    this.hysteresisCount = 0;
    this.running = false;
    this.redundantIds = /* @__PURE__ */ new Set();
    this.clock = { ...defaultClock(), ...options.clock };
    this.probeTimeoutMs = options.probeTimeoutMs ?? PROBE_TIMEOUT;
    this.windowSize = options.windowSize ?? WINDOW;
    this.ewmaAlpha = options.ewmaAlpha ?? ALPHA;
    this.hysteresisRatio = options.hysteresisRatio ?? 0.25;
    this.hysteresisEvals = options.hysteresisEvals ?? 3;
    this.minSwitchIntervalMs = options.minSwitchIntervalMs ?? 5e3;
    this.fastFailoverLostProbes = options.fastFailoverLostProbes ?? 3;
    this.fastFailoverSilenceMs = options.fastFailoverSilenceMs ?? 2e3;
    this.activeIntervalMs = options.activeIntervalMs ?? ACTIVE_MS;
    this.standbyIntervalMs = options.standbyIntervalMs ?? STANDBY_MS;
    this.unreachableBaseMs = options.unreachableBaseMs ?? UNREACH_BASE;
    this.unreachableMaxMs = options.unreachableMaxMs ?? UNREACH_MAX;
    this.redundancy = { ...DEFAULT_COMMAND_REDUNDANCY, ...options.redundancy };
    this.onUpdate = options.onUpdate;
    this.onSwitch = options.onSwitch;
  }
  setProbeFn(fn) {
    this.probeFn = fn;
  }
  setRedundancy(cfg) {
    this.redundancy = { ...this.redundancy, ...cfg };
    this.recomputeRoles();
    this.emit();
  }
  getRedundancy() {
    return { ...this.redundancy };
  }
  /** Manual lock disables auto-switch. Pass null to unlock. */
  setLockedRoute(routeId) {
    this.lockedRouteId = routeId;
    if (routeId && this.routes.has(routeId)) {
      this.switchPrimary(routeId, "manual_lock");
    }
  }
  isLocked() {
    return this.lockedRouteId != null;
  }
  getPrimaryId() {
    return this.primaryId;
  }
  /** Top-N route ids for redundant command fan-out (primary first). */
  getSendRouteIds() {
    const snaps = this.snapshots();
    const primary = snaps.find((s) => s.role === "primary");
    const redundant = snaps.filter((s) => s.role === "redundant");
    const out = [];
    if (primary) out.push(primary.routeId);
    for (const r of redundant) out.push(r.routeId);
    return out;
  }
  /** Mark which routes currently carry open control/data channels. */
  setCarryingTraffic(routeIds) {
    const set = new Set(routeIds);
    for (const r of this.routes.values()) {
      r.carryingTraffic = set.has(r.id) || r.id === this.primaryId || this.redundantIds.has(r.id);
    }
  }
  setRoutes(inputs) {
    const keep = new Set(inputs.map((i) => i.id));
    for (const id of [...this.routes.keys()]) {
      if (!keep.has(id)) {
        this.clearTimer(this.routes.get(id));
        this.routes.delete(id);
      }
    }
    for (const input of inputs) {
      const existing = this.routes.get(input.id);
      const kindWeight = input.kindWeight ?? defaultKindWeight(input.kind ?? "p2p_direct");
      if (existing) {
        existing.kindWeight = kindWeight;
        if (input.carryingTraffic != null) existing.carryingTraffic = input.carryingTraffic;
      } else {
        this.routes.set(input.id, {
          id: input.id,
          kindWeight,
          carryingTraffic: !!input.carryingTraffic,
          samples: [],
          ewmaRtt: null,
          jitterMs: 0,
          lastRtt: null,
          consecutiveLosses: 0,
          lastSeenMs: 0,
          lastPongMs: 0,
          latencyEstimated: false,
          reachable: false,
          timer: null,
          backoffMs: this.unreachableBaseMs,
          probing: false
        });
      }
    }
    if (this.running) {
      for (const r of this.routes.values()) {
        if (!r.timer) this.schedule(r, 0);
      }
    }
    this.recomputeRoles();
    this.emit();
  }
  start() {
    if (this.running) return;
    this.running = true;
    for (const r of this.routes.values()) {
      this.schedule(r, 0);
    }
  }
  stop() {
    this.running = false;
    for (const r of this.routes.values()) {
      this.clearTimer(r);
    }
  }
  /** Record an in-band pong RTT for a route (from control WS / data channel). */
  recordInBandRtt(routeId, rttMs) {
    const r = this.routes.get(routeId);
    if (!r) return;
    const now = this.clock.now();
    this.applyProbe(r, { ok: true, rttMs, estimated: false }, now);
    this.afterProbe(r);
  }
  /** Force one parallel probe round (e.g. after route list load). */
  async probeAll() {
    const ids = [...this.routes.keys()];
    await Promise.all(ids.map((id) => this.runProbe(this.routes.get(id))));
    this.evaluateSwitch();
    this.recomputeRoles();
    this.emit();
  }
  snapshots() {
    const list = [];
    for (const r of this.routes.values()) {
      list.push(this.toSnapshot(r));
    }
    list.sort((a, b) => b.score - a.score);
    return list;
  }
  toSnapshot(r) {
    const lossRatio = this.lossRatio(r);
    const rtt = r.ewmaRtt ?? r.lastRtt ?? 9999;
    const score = r.reachable ? scoreRoute({
      rttMs: rtt,
      jitterMs: r.jitterMs,
      lossRatio,
      kindWeight: r.kindWeight
    }) : 0;
    let role = "down";
    if (!r.reachable) role = "down";
    else if (r.id === this.primaryId) role = "primary";
    else if (this.redundantIds.has(r.id)) role = "redundant";
    else role = "standby";
    return {
      routeId: r.id,
      latency: r.lastRtt ?? rtt,
      averageLatency: r.ewmaRtt ?? r.lastRtt ?? 0,
      jitter: r.jitterMs,
      packetLoss: Math.round(lossRatio * 1e3) / 10,
      lossRatio,
      score,
      role,
      reachable: r.reachable,
      isBest: false,
      isCurrent: r.id === this.primaryId,
      latencyEstimated: r.latencyEstimated,
      lastSeenMs: r.lastSeenMs,
      kindWeight: r.kindWeight,
      consecutiveLosses: r.consecutiveLosses
    };
  }
  lossRatio(r) {
    if (r.samples.length === 0) return r.reachable ? 0 : 1;
    const lost = r.samples.filter((s) => s.lost).length;
    return lost / r.samples.length;
  }
  schedule(r, delayMs) {
    this.clearTimer(r);
    if (!this.running) return;
    r.timer = this.clock.setTimeout(() => {
      void this.runProbe(r).then(() => {
        this.evaluateSwitch();
        this.recomputeRoles();
        this.emit();
        this.schedule(r, this.nextInterval(r));
      });
    }, Math.max(0, delayMs));
  }
  nextInterval(r) {
    if (!r.reachable) return r.backoffMs;
    if (r.carryingTraffic || r.id === this.primaryId || this.redundantIds.has(r.id)) {
      return this.activeIntervalMs;
    }
    return this.standbyIntervalMs;
  }
  clearTimer(r) {
    if (r.timer != null) {
      this.clock.clearTimeout(r.timer);
      r.timer = null;
    }
  }
  async runProbe(r) {
    if (r.probing || !this.probeFn) return;
    r.probing = true;
    const now = this.clock.now();
    const timeoutMs = this.probeTimeoutMs;
    let result;
    try {
      result = await Promise.race([
        this.probeFn(r.id),
        new Promise((resolve) => {
          this.clock.setTimeout(() => resolve({ ok: false }), timeoutMs);
        })
      ]);
    } catch {
      result = { ok: false };
    }
    this.applyProbe(r, result, this.clock.now() || now);
    r.probing = false;
    this.afterProbe(r);
  }
  applyProbe(r, result, now) {
    if (result.ok && result.rttMs != null && Number.isFinite(result.rttMs)) {
      const rtt = Math.max(0, result.rttMs);
      if (r.lastRtt != null) {
        const delta = Math.abs(rtt - r.lastRtt);
        const absDeltas = [];
        let prev = null;
        for (const s of r.samples) {
          if (s.rttMs == null) continue;
          if (prev != null) absDeltas.push(Math.abs(s.rttMs - prev));
          prev = s.rttMs;
        }
        if (prev != null) absDeltas.push(delta);
        r.jitterMs = absDeltas.length > 0 ? absDeltas.reduce((a, b) => a + b, 0) / absDeltas.length : delta;
      } else {
        r.jitterMs = 0;
      }
      r.lastRtt = rtt;
      r.ewmaRtt = r.ewmaRtt == null ? rtt : this.ewmaAlpha * rtt + (1 - this.ewmaAlpha) * r.ewmaRtt;
      r.consecutiveLosses = 0;
      r.reachable = true;
      r.lastSeenMs = now;
      r.lastPongMs = now;
      r.latencyEstimated = !!result.estimated;
      r.backoffMs = this.unreachableBaseMs;
      r.samples.push({ rttMs: rtt, lost: false, at: now });
    } else {
      r.consecutiveLosses += 1;
      r.latencyEstimated = !!result.estimated;
      r.samples.push({ rttMs: null, lost: true, at: now });
      if (r.consecutiveLosses >= 1) {
        if (r.consecutiveLosses >= this.fastFailoverLostProbes) {
          r.reachable = false;
        }
      }
      if (!r.reachable) {
        r.backoffMs = Math.min(this.unreachableMaxMs, Math.max(this.unreachableBaseMs, r.backoffMs * 2));
      }
    }
    while (r.samples.length > this.windowSize) r.samples.shift();
  }
  afterProbe(_r) {
  }
  evaluateSwitch() {
    if (this.lockedRouteId) {
      if (this.primaryId !== this.lockedRouteId && this.routes.has(this.lockedRouteId)) {
        this.switchPrimary(this.lockedRouteId, "manual_lock");
      }
      return;
    }
    const snaps = this.snapshots().filter((s) => s.reachable);
    if (snaps.length === 0) return;
    const best = snaps[0];
    const primary = this.primaryId ? this.routes.get(this.primaryId) : null;
    const now = this.clock.now();
    if (primary) {
      const silence = primary.lastPongMs > 0 ? now - primary.lastPongMs : Infinity;
      const lost = primary.consecutiveLosses >= this.fastFailoverLostProbes;
      const silent = silence >= this.fastFailoverSilenceMs && primary.lastPongMs > 0;
      if ((lost || silent) && best.routeId !== this.primaryId && best.reachable) {
        this.hysteresisCandidate = null;
        this.hysteresisCount = 0;
        this.switchPrimary(best.routeId, lost ? "fast_failover_loss" : "fast_failover_silence");
        return;
      }
    }
    if (!this.primaryId) {
      this.switchPrimary(best.routeId, "initial");
      return;
    }
    if (best.routeId === this.primaryId) {
      this.hysteresisCandidate = null;
      this.hysteresisCount = 0;
      return;
    }
    const primarySnap = snaps.find((s) => s.routeId === this.primaryId);
    const primaryScore = primarySnap?.score ?? 0;
    const beats = best.score > primaryScore * (1 + this.hysteresisRatio);
    if (!beats) {
      this.hysteresisCandidate = null;
      this.hysteresisCount = 0;
      return;
    }
    if (this.hysteresisCandidate !== best.routeId) {
      this.hysteresisCandidate = best.routeId;
      this.hysteresisCount = 1;
      return;
    }
    this.hysteresisCount += 1;
    if (this.hysteresisCount >= this.hysteresisEvals && now - this.lastSwitchAt >= this.minSwitchIntervalMs) {
      this.switchPrimary(best.routeId, "hysteresis");
      this.hysteresisCandidate = null;
      this.hysteresisCount = 0;
    }
  }
  switchPrimary(toId, reason) {
    if (!this.routes.has(toId)) return;
    const from = this.primaryId;
    if (from === toId) return;
    this.primaryId = toId;
    this.lastSwitchAt = this.clock.now();
    this.recomputeRoles();
    this.onSwitch?.(from, toId, reason);
  }
  recomputeRoles() {
    this.redundantIds.clear();
    const snaps = [...this.routes.values()].map((r) => this.toSnapshot(r)).filter((s) => {
      if (!s.reachable) return false;
      if (!this.redundancy.includeDegraded && s.lossRatio > 0.1) return false;
      return true;
    }).sort((a, b) => b.score - a.score);
    if (!this.primaryId && snaps.length) {
      this.primaryId = snaps[0].routeId;
    }
    if (!this.redundancy.enabled || !this.primaryId) return;
    const primary = this.routes.get(this.primaryId);
    const primaryKind = primary ? this.kindBucket(primary) : "";
    const maxExtra = Math.max(0, this.redundancy.maxRoutes - 1);
    const candidates = snaps.filter((s) => s.routeId !== this.primaryId);
    const pick = [];
    if (this.redundancy.preferDiverse) {
      for (const c of candidates) {
        if (pick.length >= maxExtra) break;
        const st = this.routes.get(c.routeId);
        if (!st) continue;
        if (this.kindBucket(st) !== primaryKind || candidates.length <= maxExtra) {
          if (!pick.includes(c.routeId)) pick.push(c.routeId);
        }
      }
    }
    for (const c of candidates) {
      if (pick.length >= maxExtra) break;
      if (!pick.includes(c.routeId)) pick.push(c.routeId);
    }
    for (const id of pick) this.redundantIds.add(id);
    for (const r of this.routes.values()) {
      if (r.id === this.primaryId || this.redundantIds.has(r.id)) {
        r.carryingTraffic = true;
      }
    }
  }
  kindBucket(r) {
    if (r.kindWeight >= 1.15) return "lan";
    if (r.kindWeight >= 1.08) return "wifi_direct";
    if (r.kindWeight >= 1.02) return "peer_relay";
    if (r.kindWeight >= 0.9) return "direct";
    if (r.kindWeight >= 0.7) return "registry";
    if (r.kindWeight >= 0.4) return "turn";
    return "other";
  }
  emit() {
    const snaps = this.snapshots();
    let bestScore = -1;
    let bestId = null;
    for (const s of snaps) {
      if (s.reachable && s.score > bestScore) {
        bestScore = s.score;
        bestId = s.routeId;
      }
    }
    for (const s of snaps) {
      s.isBest = s.routeId === bestId;
      s.isCurrent = s.routeId === this.primaryId;
    }
    this.onUpdate?.(snaps, this.primaryId);
  }
};

// src/transports/route-resolver.ts
function resolveRoutes(candidates, opts) {
  const out = [];
  for (const c of candidates) {
    const kind = c.kind || "p2p_direct";
    if (c.media) {
      if (kind === "ble" || String(kind).toLowerCase() === "ble") continue;
    }
    const kindWeight = c.kindWeight ?? defaultKindWeight(kind);
    const failed = !!c.failed;
    const score = scoreRoute({
      rttMs: c.rttMs ?? 0,
      jitterMs: c.jitterMs ?? 0,
      lossRatio: c.lossRatio ?? 0,
      kindWeight,
      failed
    });
    out.push({
      id: c.id,
      kind,
      kindWeight,
      url: c.url ?? void 0,
      host: c.host ?? void 0,
      port: c.port ?? void 0,
      score,
      reachable: !failed
    });
  }
  out.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return out;
}

// src/transports/routed-transport.ts
var DEFAULT_PROBE_MS = 3e4;
var DEFAULT_MARGIN = 10;
var UNMEASURED_RTT_MS = 50;
var MAX_ATTEMPTS = 16;
var RoutedTransport = class {
  constructor(options) {
    this.routes = /* @__PURE__ */ new Map();
    this.activeId = null;
    this.redirectAdopted = false;
    this.probe = async (routeId) => {
      const route = this.routes.get(routeId);
      if (!route) return { ok: false };
      const started = Date.now();
      try {
        const res = await this.fetchImpl(`${originOf(route.url)}/health`, {
          method: "GET",
          headers: { Accept: "application/json" }
        });
        const rttMs = Math.max(1, Date.now() - started);
        if (res.ok) {
          route.failed = false;
          route.lossRatio = 0;
          route.rttMs = rttMs;
          route.probeOk = true;
          this.maybePromote("probe_recovered");
          return { ok: true, rttMs };
        }
        this.logger.debug?.("route_probe_failed", { url: route.url, status: res.status });
        return { ok: false, rttMs };
      } catch (err) {
        this.logger.debug?.("route_probe_error", {
          url: route.url,
          message: err instanceof Error ? err.message : String(err)
        });
        return { ok: false };
      }
    };
    if (!options.routes?.routes?.length) {
      throw new NexusError("TRANSPORT_ERROR", "RoutedTransport requires at least one route");
    }
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.logger = options.logger ?? noopLogger;
    this.probeIntervalMs = options.probeIntervalMs ?? DEFAULT_PROBE_MS;
    this.hysteresisMargin = options.hysteresisMargin ?? DEFAULT_MARGIN;
    this.allowHttp = options.allowHttp === true;
    this.classify = options.classify;
    this.onRouteSwitch = options.onRouteSwitch;
    this.onRegionRedirect = options.onRegionRedirect;
    this.replaceRoutes(options.routes.routes);
    const interval = this.probeIntervalMs;
    this.monitor = new RouteMonitor({
      clock: options.clock,
      probeTimeoutMs: Math.min(1e4, interval),
      activeIntervalMs: interval,
      standbyIntervalMs: interval,
      unreachableBaseMs: interval,
      unreachableMaxMs: Math.max(interval, DEFAULT_PROBE_MS),
      onUpdate: () => {
      }
    });
    this.monitor.setProbeFn(this.probe);
    this.syncMonitorRoutes();
    this.monitor.start();
  }
  /** Current primary origin without a trailing slash. */
  getPrimaryOrigin() {
    const active = this.activeId ? this.routes.get(this.activeId) : void 0;
    return (active?.url ?? "").replace(/\/$/, "");
  }
  snapshots() {
    const scores = this.scoreAll();
    return scores.map((row) => {
      const live = this.routes.get(row.id);
      return {
        id: live.id,
        url: live.url,
        priority: live.priority,
        kind: live.kind,
        score: row.score,
        failed: live.failed,
        active: live.id === this.activeId,
        rttMs: live.rttMs ?? null,
        lossRatio: live.lossRatio,
        probeOk: live.probeOk
      };
    });
  }
  stop() {
    this.monitor.stop();
  }
  async request(input) {
    if (input.signal?.aborted) {
      throw new NexusError("TIMEOUT", "Aborted", { meta: { path: input.path } });
    }
    const attempt = this.classifyAttempt(input);
    this.reviveWhenAllFailed();
    const attempted = /* @__PURE__ */ new Set();
    let hops = 0;
    let lastError;
    while (hops < MAX_ATTEMPTS) {
      hops += 1;
      if (input.signal?.aborted) {
        throw lastError ?? new NexusError("TIMEOUT", "Aborted", { meta: { path: input.path } });
      }
      const route = this.selectRoute(attempted);
      if (!route) break;
      attempted.add(route.id);
      let response;
      try {
        response = await this.sendOnce(route, input);
      } catch (err) {
        const kind = classifyTransportFailure(err);
        this.markFailed(route.id);
        lastError = this.toTransportError(err, kind, route.url);
        this.logger.warn?.("route_request_failed", {
          url: route.url,
          kind,
          method: input.method,
          path: input.path,
          message: lastError.message
        });
        if (!shouldFailoverFailure(kind, attempt) || !this.hasAnother(attempted)) {
          throw lastError;
        }
        continue;
      }
      const redirect = parseRegionRedirect(response.status, response.text);
      if (redirect.redirect && !this.redirectAdopted && redirect.endpoints.length > 0) {
        const adopted = this.adoptRedirect(redirect.endpoints, route.url);
        if (adopted > 0) {
          attempted.clear();
          continue;
        }
      }
      if (shouldFailoverHttpStatus(response.status)) {
        this.markFailed(route.id);
        this.logger.warn?.("route_http_failover", {
          url: route.url,
          status: response.status,
          method: input.method,
          path: input.path
        });
        if (this.hasAnother(attempted)) continue;
        return response;
      }
      return response;
    }
    throw lastError ?? new NexusError("TRANSPORT_ERROR", "No region route available", {
      meta: { path: input.path }
    });
  }
  /**
   * Failure marks last until a health probe passes. When every route is marked,
   * a request would be refused for a whole probe interval even if the origin
   * already recovered (a lone route is always in this state after one 503).
   * Clear the marks so the request itself is the probe; it re-marks on failure.
   */
  reviveWhenAllFailed() {
    if (this.routes.size === 0) return;
    for (const route of this.routes.values()) {
      if (!route.failed) return;
    }
    for (const route of this.routes.values()) {
      route.failed = false;
      route.lossRatio = 0;
    }
    const first = this.scoreAll().find((row) => !row.failed);
    if (first) this.activeId = first.id;
  }
  classifyAttempt(input) {
    const method = input.method.toUpperCase();
    const hinted = this.classify?.(input);
    const isRead = method === "GET" || method === "HEAD" || hinted?.isRead === true;
    const idempotent = hinted?.idempotent === true || hasIdempotencyHeader(input.headers);
    return { isRead, idempotent };
  }
  selectRoute(attempted) {
    if (this.activeId && !attempted.has(this.activeId)) {
      const active = this.routes.get(this.activeId);
      if (active && !active.failed) return active;
    }
    const next = this.scoreAll().find((row) => !row.failed && !attempted.has(row.id));
    if (!next) return void 0;
    const live = this.routes.get(next.id);
    if (!live) return void 0;
    this.setActive(live.id, "failover");
    return live;
  }
  hasAnother(attempted) {
    for (const route of this.routes.values()) {
      if (!route.failed && !attempted.has(route.id)) return true;
    }
    return false;
  }
  async sendOnce(route, input) {
    const url = joinUrl(route.url, input.path);
    this.logger.debug?.("route_request", { url, method: input.method });
    const started = Date.now();
    const res = await this.fetchImpl(url, {
      method: input.method,
      headers: input.headers,
      body: input.body,
      signal: input.signal
    });
    const text = await res.text();
    const rtt = Date.now() - started;
    if (rtt > 0 && res.status < 500) route.rttMs = rtt;
    return { status: res.status, headers: res.headers, text };
  }
  adoptRedirect(endpoints, fromUrl) {
    const next = [];
    for (let i = 0; i < endpoints.length && next.length < 8; i += 1) {
      const url = canonicalRouteUrl(endpoints[i], this.allowHttp);
      if (!url) {
        this.logger.warn?.("region_redirect_skipped_url", { url: endpoints[i] });
        continue;
      }
      next.push({ url, priority: i, kind: "alternative" });
    }
    if (next.length === 0) return 0;
    this.redirectAdopted = true;
    const previous = fromUrl;
    this.replaceRoutes(next);
    this.syncMonitorRoutes();
    this.onRegionRedirect?.({ fromUrl: previous, endpoints: next.map((route) => route.url) });
    this.logger.info?.("region_redirect", {
      from: previous,
      endpoints: next.map((route) => route.url)
    });
    if (this.activeId) {
      const active = this.routes.get(this.activeId);
      if (active && active.url !== previous) {
        this.onRouteSwitch?.(previous, active.url, "region_redirect");
        this.logger.info?.("route_switch", {
          from: previous,
          to: active.url,
          reason: "region_redirect"
        });
      }
    }
    return next.length;
  }
  replaceRoutes(list) {
    this.routes = /* @__PURE__ */ new Map();
    const sorted = [...list].sort((a, b) => a.priority - b.priority);
    for (const route of sorted) {
      if (this.routes.has(route.url)) continue;
      this.routes.set(route.url, {
        id: route.url,
        url: route.url,
        priority: route.priority,
        kind: route.kind,
        failed: false,
        lossRatio: 0,
        probeOk: false
      });
    }
    const first = this.scoreAll().find((row) => !row.failed);
    this.activeId = first?.id ?? null;
  }
  syncMonitorRoutes() {
    this.monitor.setRoutes(
      [...this.routes.values()].map((route) => ({
        id: route.id,
        kind: route.kind ?? "primary",
        kindWeight: kindWeightFromPriority(route.priority)
      }))
    );
  }
  /**
   * Switch back only after a successful probe, and only when the candidate
   * beats the active route by the hysteresis margin. Avoids flapping.
   */
  maybePromote(reason) {
    const ranked = this.scoreAll().filter((row) => !row.failed && row.probeOk);
    const best = ranked[0];
    if (!best || best.id === this.activeId) return;
    const active = this.activeId ? this.routes.get(this.activeId) : void 0;
    if (!active || active.failed) {
      this.setActive(best.id, reason);
      return;
    }
    const current = this.scoreAll().find((row) => row.id === active.id);
    const currentScore = current && !current.failed ? current.score : 0;
    if (best.score >= currentScore + this.hysteresisMargin) {
      this.setActive(best.id, reason);
    }
  }
  setActive(id, reason) {
    if (this.activeId === id) return;
    const from = this.activeId ? this.routes.get(this.activeId)?.url ?? null : null;
    const next = this.routes.get(id);
    if (!next) return;
    this.activeId = id;
    this.fireSwitch(from, next.url, reason);
  }
  fireSwitch(from, to, reason) {
    if (from === to) return;
    this.onRouteSwitch?.(from, to, reason);
    this.logger.info?.("route_switch", { from, to, reason });
  }
  markFailed(id) {
    const route = this.routes.get(id);
    if (!route) return;
    route.failed = true;
    route.lossRatio = 1;
  }
  scoreAll() {
    const candidates = [...this.routes.values()].map((route) => ({
      id: route.id,
      kind: route.kind ?? "primary",
      kindWeight: kindWeightFromPriority(route.priority),
      url: route.url,
      rttMs: route.rttMs ?? UNMEASURED_RTT_MS,
      jitterMs: 0,
      lossRatio: route.failed ? 1 : route.lossRatio,
      failed: route.failed
    }));
    const resolved = resolveRoutes(candidates);
    return resolved.map((row) => {
      const live = this.routes.get(row.id);
      return {
        id: row.id,
        score: row.score,
        failed: live?.failed === true || !row.reachable,
        probeOk: live?.probeOk === true
      };
    });
  }
  toTransportError(err, kind, url) {
    if (err instanceof NexusError) return err;
    const message = err instanceof Error ? err.message : "Transport failed";
    const code = kind === "timeout" ? "TIMEOUT" : "TRANSPORT_ERROR";
    return new NexusError(code, message, { cause: err, meta: { url, kind } });
  }
};
function joinUrl(base, path) {
  const trimmed = base.replace(/\/$/, "");
  if (!path) return trimmed;
  return path.startsWith("/") ? `${trimmed}${path}` : `${trimmed}/${path}`;
}
function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return url.replace(/\/$/, "");
  }
}

// src/connectivity/retry-schedule.ts
var DEFAULT_MAX_ATTEMPTS = 3;
var DEFAULT_RETRY_WINDOW_MS = 1e4;
function computeRetryDelaysMs(opts = {}) {
  const maxAttempts = opts.maxAttempts ?? DEFAULT_MAX_ATTEMPTS;
  const windowMs = opts.windowMs ?? DEFAULT_RETRY_WINDOW_MS;
  const gaps = Math.max(0, maxAttempts - 1);
  if (gaps === 0) return [];
  const base = windowMs / gaps;
  const jitter = opts.jitterFactor !== void 0 ? opts.jitterFactor : 0.1;
  const random = opts.random ?? Math.random;
  const delays = [];
  for (let i = 0; i < gaps; i += 1) {
    const factor = 1 + (random() * 2 - 1) * jitter;
    delays.push(Math.max(0, Math.round(base * factor)));
  }
  return delays;
}
function sleepMs(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(Object.assign(new Error("Aborted"), { name: "AbortError", code: "TIMEOUT" }));
      return;
    }
    const t = setTimeout(resolve, ms);
    const onAbort = () => {
      clearTimeout(t);
      reject(Object.assign(new Error("Aborted"), { name: "AbortError", code: "TIMEOUT" }));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// src/client.ts
function parseRateLimit(headers) {
  const limit = headers.get("x-nexus-ratelimit-limit");
  const remaining = headers.get("x-nexus-ratelimit-remaining");
  const reset = headers.get("x-nexus-ratelimit-reset");
  const retryAfter = headers.get("retry-after");
  if (!limit && !remaining && !reset && !retryAfter) return void 0;
  return {
    limit: limit ? Number(limit) : void 0,
    remaining: remaining ? Number(remaining) : void 0,
    reset: reset ? Number(reset) : void 0,
    retryAfterSeconds: retryAfter ? Number(retryAfter) : void 0
  };
}
async function sleep3(ms, signal) {
  try {
    await sleepMs(ms, signal);
  } catch {
    throw new NexusError("TIMEOUT", "Aborted");
  }
}
var NexusClient = class {
  constructor(opts) {
    this.circuitOpenUntil = 0;
    this.consecutiveFailures = 0;
    const baseUrl = opts.baseUrl?.replace(/\/$/, "") ?? "";
    const routeCount = opts.routes?.routes.length ?? 0;
    if (!baseUrl && routeCount === 0) {
      throw new NexusError("TRANSPORT_ERROR", "NexusClient requires baseUrl or routes");
    }
    this.baseUrl = baseUrl;
    this.homeBaseUrl = opts.homeBaseUrl?.replace(/\/$/, "");
    this.configuredRoutes = opts.routes;
    this.tokenProvider = opts.tokenProvider;
    this.identity = opts.identity;
    this.fetchImpl = opts.fetchImpl || fetch;
    this.logger = opts.logger || noopLogger;
    this.app = opts.app;
    this.defaultTimeoutMs = opts.defaultTimeoutMs ?? 3e4;
    this.maxRetries = opts.maxRetries ?? DEFAULT_MAX_ATTEMPTS - 1;
    this.docsBaseUrl = opts.docsBaseUrl;
    if (!opts.transport && opts.routes && routeCount > 0) {
      this.ownedTransport = new RoutedTransport({
        routes: opts.routes,
        fetchImpl: this.fetchImpl,
        logger: this.logger,
        classify: classifyCommandRequest
      });
      this.transport = this.ownedTransport;
    } else {
      this.transport = opts.transport;
    }
    if (opts.health) {
      const health = opts.health;
      this.healthPinger = new HealthPinger({
        getBaseUrl: () => this.getBaseUrl(),
        idleIntervalMs: health.idleIntervalMs,
        onReport: health.onReport,
        onDeprecation: health.onDeprecation,
        logger: this.logger,
        fetchImpl: this.fetchImpl,
        getHeaders: () => this.healthHeaders()
      });
      this.healthPinger.start();
    }
    this.grant = new GrantNamespace(this);
    this.subscriptions = new SubscriptionsNamespace(this);
    this.discovery = new DiscoveryNamespace(this);
    this.longRunning = new LongRunningNamespace(this);
    this.subject = new SubjectNamespace(this);
    this.permissions = new PermissionsNamespace(this);
    this.orgAdmin = new OrgAdminNamespace(this);
    this.privacyRequests = new PrivacyRequestsNamespace(this);
  }
  /** Current primary origin, without a trailing slash. */
  getBaseUrl() {
    const routed = this.ownedTransport?.getPrimaryOrigin().replace(/\/$/, "");
    if (routed) return routed;
    if (this.baseUrl) return this.baseUrl;
    const fallback = [...this.configuredRoutes?.routes ?? []].sort((a, b) => a.priority - b.priority)[0];
    return fallback?.url.replace(/\/$/, "") ?? "";
  }
  getHomeBaseUrl() {
    return this.homeBaseUrl;
  }
  /** Stop the health pinger and owned route probes. */
  dispose() {
    this.healthPinger?.stop();
    this.ownedTransport?.stop();
  }
  async getJson(path, signal) {
    const headers = { Accept: "application/json" };
    const token = await this.tokenProvider?.getAccessToken();
    if (token) headers.Authorization = `Bearer ${token}`;
    const { status, text, headers: responseHeaders } = await this.rawRequest({
      method: "GET",
      path,
      headers,
      signal
    });
    this.observeResponse(responseHeaders, void 0, status < 400);
    if (status >= 400) {
      throw new NexusError(mapHttpStatusToCode(status), `GET ${path} failed: ${status}`, {
        docsBaseUrl: this.docsBaseUrl,
        meta: { body: text.slice(0, 500) }
      });
    }
    return JSON.parse(text);
  }
  async send(command, payload = {}, options = {}) {
    const requestId = options.requestId || createRequestId();
    const traceId = options.traceId || requestId;
    const isRead = options.isRead !== void 0 ? options.isRead : isLikelyReadCommand(command);
    const idempotencyKey = options.idempotencyKey || (options.autoIdempotency !== false && !isRead ? createIdempotencyKey() : void 0);
    const identity = this.resolveIdentity(options.identity);
    const envelope = {
      command,
      payload,
      requestId,
      traceId,
      idempotencyKey,
      identity,
      responseExpected: options.responseExpected !== false
    };
    if (typeof options.commandVersion === "number" && Number.isFinite(options.commandVersion)) {
      envelope.commandVersion = options.commandVersion;
    }
    this.logger.debug?.("send", redactForLog({ command, requestId, traceId }));
    try {
      const { status, headers, body } = await this.postCommand(
        command,
        envelope,
        options,
        isRead
      );
      const rateLimit = parseRateLimit(headers);
      if (status === 429) {
        return {
          ok: false,
          kind: "rate_limited",
          requestId,
          error: { code: "RATE_LIMITED", message: "Rate limited" },
          rateLimit
        };
      }
      let response;
      try {
        response = typeof body === "string" ? JSON.parse(body) : body;
      } catch {
        return {
          ok: false,
          kind: "error",
          requestId,
          error: { code: "INVALID_RESPONSE", message: "Unparseable response" },
          rateLimit
        };
      }
      return this.mapResponse(response, requestId, rateLimit);
    } catch (err) {
      if (err instanceof NexusError && err.code === "UNAUTHORIZED" && options._authRetried !== true) {
        const refreshed = await this.tokenProvider?.refresh?.();
        if (refreshed) {
          return this.send(command, payload, {
            ...options,
            requestId,
            idempotencyKey,
            traceId,
            _authRetried: true
          });
        }
      }
      this.logger.error?.("command_exception", {
        command,
        requestId,
        message: err instanceof Error ? err.message : String(err)
      });
      throw err;
    }
  }
  /**
   * Complete SCA via anx.security.auth.verify-2fa then retry the original command
   * with the **same** requestId (required for dynamic-linking / SCA correlation).
   */
  async sendWithSca(command, payload, verify, options = {}) {
    const requestId = options.requestId || createRequestId();
    const verifyResult = await this.verifyTwoFactor(verify);
    if (!verifyResult.ok) return verifyResult;
    return this.send(command, payload, {
      ...options,
      requestId
    });
  }
  async verifyTwoFactor(params) {
    return this.send("anx.security.auth.verify-2fa", {
      authRequestId: params.authRequestId,
      code: params.code,
      ...params.deviceId ? { identity: { deviceId: params.deviceId } } : {}
    });
  }
  mapResponse(response, requestId, rateLimit) {
    if (response.responseCode === 102 || response.responseCode === 202) {
      const ro = response.responseObject || {};
      const authRequestId = ro.authRequestId || response.authRequestId || null;
      const isSca = response.responseCode === 202 && Boolean(ro.authorizationRequired || authRequestId || ro.authMethod);
      if (isSca) {
        return {
          ok: false,
          kind: "sca_required",
          requestId,
          authRequestId,
          authorizationText: ro.authorizationText,
          dynamicFields: ro.dynamicFields,
          dynamicFieldsHash: ro.dynamicFieldsHash,
          sentTo: ro.sentTo,
          channelType: ro.channelType,
          authMethod: ro.authMethod,
          uiMetadata: ro.uiMetadata,
          error: response.errorObjects?.[0] || { code: "SCA_REQUIRED" },
          response,
          rateLimit
        };
      }
      return {
        ok: true,
        kind: "accepted",
        requestId,
        data: ro,
        taskId: typeof ro.taskId === "string" ? ro.taskId : void 0,
        jobId: typeof ro.jobId === "string" ? ro.jobId : void 0,
        sessionId: typeof ro.sessionId === "string" ? ro.sessionId : void 0,
        status: typeof ro.status === "string" ? ro.status : void 0,
        mode: ro.mode === "poll" || ro.mode === "push" || ro.mode === "poll_push" ? ro.mode : void 0,
        statusCommand: typeof ro.statusCommand === "string" ? ro.statusCommand : void 0,
        cancelCommand: typeof ro.cancelCommand === "string" ? ro.cancelCommand : void 0,
        pollAfterMs: typeof ro.pollAfterMs === "number" ? ro.pollAfterMs : void 0,
        expiresAt: typeof ro.expiresAt === "string" ? ro.expiresAt : void 0,
        channels: Array.isArray(ro.channels) ? ro.channels : void 0,
        progress: ro.progress && typeof ro.progress === "object" ? ro.progress : void 0,
        response,
        rateLimit
      };
    }
    if (response.responseCode === 403) {
      const primary = response.errorObjects?.[0];
      const dataAccess = mapDataAccessApprovalError(primary);
      if (dataAccess) {
        return {
          ok: false,
          kind: "data_access_approval_required",
          requestId,
          dataAccessApproval: dataAccess,
          error: primary || { code: "DATA_ACCESS_APPROVAL_REQUIRED" },
          response,
          rateLimit
        };
      }
      const permissionElevation = mapPermissionElevationError(primary);
      if (permissionElevation) {
        return {
          ok: false,
          kind: "permission_elevation_required",
          requestId,
          permissionElevation,
          error: primary || { code: "PERMISSION_ELEVATION_REQUIRED" },
          response,
          rateLimit
        };
      }
    }
    if (response.responseCode >= 400) {
      return {
        ok: false,
        kind: "error",
        requestId,
        error: response.errorObjects?.[0] || {
          message: response.message || "Command failed"
        },
        response,
        rateLimit
      };
    }
    return {
      ok: true,
      kind: "ok",
      data: response.responseObject ?? response,
      response,
      requestId,
      rateLimit
    };
  }
  resolveIdentity(override) {
    if (override) return override;
    if (!this.identity) return void 0;
    const value = typeof this.identity === "function" ? this.identity() : this.identity;
    return value || void 0;
  }
  async postCommand(command, envelope, options, isRead) {
    if (Date.now() < this.circuitOpenUntil) {
      throw new NexusError("TRANSPORT_ERROR", "Circuit breaker open", {
        docsBaseUrl: this.docsBaseUrl
      });
    }
    let attempt = 0;
    let lastErr;
    const retryDelays = computeRetryDelaysMs({
      maxAttempts: this.maxRetries + 1,
      windowMs: DEFAULT_RETRY_WINDOW_MS,
      jitterFactor: 0.1
    });
    while (attempt <= this.maxRetries) {
      attempt += 1;
      const controller = new AbortController();
      const timeout = setTimeout(
        () => controller.abort(),
        options.timeoutMs ?? this.defaultTimeoutMs
      );
      const signal = options.signal ? anySignal([options.signal, controller.signal]) : controller.signal;
      try {
        const headers = {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Request-Id": String(envelope.requestId),
          "X-Trace-Id": String(envelope.traceId || envelope.requestId)
        };
        if (envelope.idempotencyKey) {
          headers[IDEMPOTENCY_HEADER] = String(envelope.idempotencyKey);
        }
        const token = await this.tokenProvider?.getAccessToken();
        if (token) headers.Authorization = `Bearer ${token}`;
        const result = await this.rawRequest({
          method: "POST",
          path: `/command/${encodeURIComponent(command)}`,
          headers,
          body: JSON.stringify(envelope),
          signal,
          isRead
        });
        clearTimeout(timeout);
        if (result.status === 401) {
          this.observeResponse(result.headers, command, false);
          throw new NexusError("UNAUTHORIZED", "Unauthorized", {
            docsBaseUrl: this.docsBaseUrl
          });
        }
        if (result.status === 429 && attempt <= this.maxRetries) {
          const retryAfter = Number(result.headers.get("retry-after") || "1");
          await sleep3(Math.max(1, retryAfter) * 1e3, signal);
          continue;
        }
        if (result.status >= 500 && attempt <= this.maxRetries) {
          const delay = retryDelays[attempt - 1] ?? retryDelays[retryDelays.length - 1] ?? 3333;
          await sleep3(delay, signal);
          continue;
        }
        this.consecutiveFailures = 0;
        this.observeResponse(result.headers, command, result.status < 400);
        return { status: result.status, headers: result.headers, body: result.text };
      } catch (err) {
        clearTimeout(timeout);
        lastErr = err;
        if (err instanceof NexusError && !err.retryable) throw err;
        if (attempt > this.maxRetries) break;
        const delay = retryDelays[attempt - 1] ?? retryDelays[retryDelays.length - 1] ?? 3333;
        await sleep3(delay, options.signal);
      }
    }
    this.consecutiveFailures += 1;
    if (this.consecutiveFailures >= 5) {
      this.circuitOpenUntil = Date.now() + 5e3;
    }
    if (lastErr instanceof NexusError) throw lastErr;
    throw new NexusError(
      "TRANSPORT_ERROR",
      lastErr instanceof Error ? lastErr.message : "Transport failed",
      { cause: lastErr, docsBaseUrl: this.docsBaseUrl }
    );
  }
  async healthHeaders() {
    const headers = { Accept: "application/json" };
    applySdkHeaders(headers, this.app);
    try {
      const token = await this.tokenProvider?.getAccessToken();
      if (token) headers.Authorization = `Bearer ${token}`;
    } catch (err) {
      this.logger.warn?.("health_token_unavailable", {
        message: err instanceof Error ? err.message : String(err)
      });
    }
    return headers;
  }
  observeResponse(headers, command, ok) {
    if (!this.healthPinger) return;
    try {
      this.healthPinger.noteResponseHeaders(headers, command);
      if (ok) this.healthPinger.touch();
    } catch (err) {
      this.logger.warn?.("health_observe_failed", {
        message: err instanceof Error ? err.message : String(err)
      });
    }
  }
  async rawRequest(input) {
    const headers = { ...input.headers };
    applySdkHeaders(headers, this.app);
    const next = { ...input, headers };
    if (this.transport) {
      return this.transport.request(next);
    }
    const res = await this.fetchImpl(`${this.baseUrl}${next.path}`, {
      method: next.method,
      headers: next.headers,
      body: next.body,
      signal: next.signal
    });
    return {
      status: res.status,
      headers: res.headers,
      text: await res.text()
    };
  }
};
function anySignal(signals) {
  const controller = new AbortController();
  for (const s of signals) {
    if (s.aborted) {
      controller.abort();
      return controller.signal;
    }
    s.addEventListener("abort", () => controller.abort(), { once: true });
  }
  return controller.signal;
}

// src/token-provider.ts
var StaticTokenProvider = class {
  constructor(token) {
    this.token = token;
  }
  async getAccessToken() {
    return this.token;
  }
  setToken(token) {
    this.token = token;
  }
};

// src/testing/index.ts
function createInMemoryTransport(handlers) {
  return {
    async request({ method, path, body }) {
      if (method === "GET") {
        return {
          status: 200,
          headers: new Headers({ "content-type": "application/json" }),
          text: JSON.stringify({ ok: true, path })
        };
      }
      const envelope = body ? JSON.parse(body) : {};
      const command = envelope.command || decodeURIComponent(path.replace(/^\/command\//, ""));
      const handler = handlers[command];
      if (!handler) {
        return {
          status: 200,
          headers: new Headers({ "content-type": "application/json" }),
          text: JSON.stringify({
            responseCode: 404,
            errorObjects: [{ code: "NOT_FOUND", message: `No fixture for ${command}` }]
          })
        };
      }
      const response = await handler(envelope);
      return {
        status: 200,
        headers: new Headers({
          "content-type": "application/json",
          "x-nexus-ratelimit-limit": "100",
          "x-nexus-ratelimit-remaining": "99"
        }),
        text: JSON.stringify(response)
      };
    }
  };
}
function fixtureOk(data = {}) {
  return { responseCode: 200, responseObject: data };
}
function fixtureAccepted(overrides) {
  return {
    responseCode: 202,
    responseObject: {
      accepted: true,
      status: overrides?.status || "queued",
      ...overrides?.jobId ? { jobId: overrides.jobId } : { jobId: "job_1" },
      ...overrides?.sessionId ? { sessionId: overrides.sessionId } : {}
    }
  };
}
function fixtureLongRunning(overrides) {
  return {
    responseCode: 102,
    responseObject: {
      accepted: true,
      taskId: overrides?.taskId || "lrt_1",
      status: overrides?.status || "queued",
      mode: overrides?.mode || "poll",
      command: overrides?.command || "anx.demo.report",
      statusCommand: "anx.long-running.get",
      cancelCommand: "anx.long-running.cancel",
      pollAfterMs: overrides?.pollAfterMs ?? 1e3,
      expiresAt: overrides?.expiresAt || "2026-09-02T00:00:00.000Z",
      ...overrides?.sessionId ? { sessionId: overrides.sessionId } : {},
      ...overrides?.jobId ? { jobId: overrides.jobId } : {}
    }
  };
}
function fixtureAcceptedLegacy202(overrides) {
  return fixtureAccepted(overrides);
}
function fixtureTaskView(overrides) {
  return {
    responseCode: 200,
    responseObject: {
      task: {
        taskId: overrides?.taskId || "lrt_1",
        command: overrides?.command || "anx.demo.report",
        status: overrides?.status || "succeeded",
        mode: "poll",
        createdAt: "2026-09-01T00:00:00.000Z",
        updatedAt: "2026-09-01T00:00:01.000Z",
        expiresAt: "2026-09-02T00:00:00.000Z",
        result: { reportId: "r1" }
      }
    }
  };
}
function fixtureSca(authRequestId = "auth_test") {
  return {
    responseCode: 202,
    responseObject: {
      authorizationRequired: true,
      authRequestId,
      authMethod: "2fa_user_mail",
      sentTo: "al***com",
      channelType: "email",
      authorizationText: "Confirm this action",
      dynamicFields: { command: "anx.wallet.transfer" },
      dynamicFieldsHash: "05AFEE585FFCF655",
      uiMetadata: {
        type: "code",
        authorizationText: "Confirm this action",
        dynamicFields: [{ label: "Command", value: "anx.wallet.transfer" }],
        dynamicFieldsHash: "05AFEE585FFCF655"
      }
    }
  };
}
function fixtureDataAccessApproval(overrides) {
  return {
    responseCode: 403,
    errorObjects: [
      {
        code: "DATA_ACCESS_APPROVAL_REQUIRED",
        message: "Data access requires your approval.",
        details: {
          grantId: overrides?.grantId || "g1",
          access: "read",
          resource: { kind: "file", id: overrides?.resourceId || "f1", name: "Doc" },
          parents: []
        }
      }
    ]
  };
}
function fixturePermissionElevation(overrides) {
  const command = overrides?.command || "anx.crm.project.list";
  return {
    responseCode: 403,
    errorObjects: [
      {
        code: "PERMISSION_ELEVATION_REQUIRED",
        message: "This action requires elevated permissions.",
        details: {
          elevationId: overrides?.elevationId || "elev_1",
          pack: overrides?.pack || "crm",
          command,
          commandNames: [command],
          reason: "This action requires elevated permissions.",
          requiredOnboardingType: overrides?.requiredOnboardingType ?? null,
          onboardingSatisfied: overrides?.onboardingSatisfied ?? true
        }
      }
    ]
  };
}
function fixtureRateLimited() {
  return {
    status: 429,
    headers: new Headers({
      "retry-after": "2",
      "x-nexus-ratelimit-limit": "10",
      "x-nexus-ratelimit-remaining": "0",
      "x-nexus-ratelimit-reset": String(Math.floor(Date.now() / 1e3) + 2)
    }),
    text: JSON.stringify({
      responseCode: 429,
      errorObjects: [{ code: "RATE_LIMITED", message: "Too many requests" }]
    })
  };
}
function createTestClient(handlers) {
  return new NexusClient({
    baseUrl: "https://test.local",
    tokenProvider: new StaticTokenProvider("test-token"),
    transport: createInMemoryTransport(handlers),
    maxRetries: 0
  });
}

exports.createInMemoryTransport = createInMemoryTransport;
exports.createTestClient = createTestClient;
exports.fixtureAccepted = fixtureAccepted;
exports.fixtureAcceptedLegacy202 = fixtureAcceptedLegacy202;
exports.fixtureDataAccessApproval = fixtureDataAccessApproval;
exports.fixtureLongRunning = fixtureLongRunning;
exports.fixtureOk = fixtureOk;
exports.fixturePermissionElevation = fixturePermissionElevation;
exports.fixtureRateLimited = fixtureRateLimited;
exports.fixtureSca = fixtureSca;
exports.fixtureTaskView = fixtureTaskView;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map