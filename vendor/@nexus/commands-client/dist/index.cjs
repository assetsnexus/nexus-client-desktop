'use strict';

var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/errors/nexus-error.ts
var nexus_error_exports = {};
__export(nexus_error_exports, {
  NEXUS_ERROR_CATALOG: () => exports.NEXUS_ERROR_CATALOG,
  NexusError: () => exports.NexusError,
  mapHttpStatusToCode: () => mapHttpStatusToCode
});
function mapHttpStatusToCode(status) {
  if (status === 401) return "UNAUTHORIZED";
  if (status === 403) return "FORBIDDEN";
  if (status === 404) return "NOT_FOUND";
  if (status === 408) return "TIMEOUT";
  if (status === 429) return "RATE_LIMITED";
  if (status >= 500) return "TRANSPORT_ERROR";
  return "UNKNOWN";
}
exports.NEXUS_ERROR_CATALOG = void 0; exports.NexusError = void 0;
var init_nexus_error = __esm({
  "src/errors/nexus-error.ts"() {
    exports.NEXUS_ERROR_CATALOG = {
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
    exports.NexusError = class extends Error {
      constructor(code, message, opts) {
        const entry = exports.NEXUS_ERROR_CATALOG[code] ?? exports.NEXUS_ERROR_CATALOG.UNKNOWN;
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
  }
});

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

// src/client.ts
init_nexus_error();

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
init_nexus_error();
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
        throw new exports.NexusError("TIMEOUT", "waitForTask aborted");
      }
      if (options.timeoutMs && Date.now() - started > options.timeoutMs) {
        throw new exports.NexusError("TIMEOUT", `waitForTask timed out after ${options.timeoutMs}ms`);
      }
      const res = await this.get(taskId);
      if (!res.ok) {
        const code = res.error.code && res.error.code in exports.NEXUS_ERROR_CATALOG ? res.error.code : "UNKNOWN";
        throw new exports.NexusError(code, res.error.message || "anx.long-running.get failed");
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
function isAcceptedResult(result) {
  return result.ok && result.kind === "accepted";
}
function sleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new exports.NexusError("TIMEOUT", "Aborted"));
      return;
    }
    const t = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(t);
        reject(new exports.NexusError("TIMEOUT", "Aborted"));
      },
      { once: true }
    );
  });
}

// src/org-admin/namespace.ts
init_nexus_error();

// src/subject/require-command.ts
init_nexus_error();

// src/permissions/elevation-error.ts
init_nexus_error();
var LIST2 = "anx.permission-grants.requests.list";
var RETURN_STATUSES = /* @__PURE__ */ new Set(["approved", "denied", "pending"]);
function requireHttpUrl(raw, name) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new exports.NexusError("INVALID_RESPONSE", `${name} must be an absolute http(s) URL`);
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new exports.NexusError("INVALID_RESPONSE", `${name} must use http or https`);
  }
  if (url.username || url.password) {
    throw new exports.NexusError("INVALID_RESPONSE", `${name} must not include credentials`);
  }
  return url;
}
function parsePermissionRequestReturn(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  const requestId2 = (url.searchParams.get("permission_request") || "").trim();
  const status = (url.searchParams.get("status") || "").trim();
  if (!requestId2 || !RETURN_STATUSES.has(status)) return null;
  return { requestId: requestId2, status };
}
function sleep2(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new exports.NexusError("TIMEOUT", "waitForDecision aborted"));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new exports.NexusError("TIMEOUT", "waitForDecision aborted"));
      },
      { once: true }
    );
  });
}
function asSnapshot(row, fallbackUrl) {
  const requestId2 = typeof row.requestId === "string" ? row.requestId : "";
  if (!requestId2) return null;
  const status = typeof row.status === "string" ? row.status : "open";
  const approvalUrl = typeof row.approvalUrl === "string" ? row.approvalUrl : fallbackUrl;
  const items = Array.isArray(row.items) ? row.items.filter((item) => !!item && typeof item === "object") : [];
  return {
    requestId: requestId2,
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
var ElevationRequiredError = class _ElevationRequiredError extends exports.NexusError {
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
      throw new exports.NexusError("INVALID_RESPONSE", "Permission request is missing approvalUrl");
    }
    const portal = requireHttpUrl(input.portalOrigin, "portalOrigin");
    const back = requireHttpUrl(input.returnTo, "returnTo");
    let approval;
    try {
      approval = new URL(this.approvalUrl, `${portal.origin}/`);
    } catch {
      throw new exports.NexusError("INVALID_RESPONSE", "approvalUrl is not a URL");
    }
    if (approval.protocol !== "http:" && approval.protocol !== "https:") {
      throw new exports.NexusError("INVALID_RESPONSE", "approvalUrl must use http or https");
    }
    if (approval.origin !== portal.origin) {
      throw new exports.NexusError("INVALID_RESPONSE", "approvalUrl must stay on the portal origin");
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
        throw new exports.NexusError("TIMEOUT", "waitForDecision aborted");
      }
      if (Date.now() - started > timeoutMs) {
        throw new exports.NexusError("TIMEOUT", `waitForDecision timed out after ${timeoutMs}ms`, {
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
    const code = regionCode && regionCode in exports.NEXUS_ERROR_CATALOG ? regionCode : "UNKNOWN";
    throw new exports.NexusError(code, message || `${command} failed`, {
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
    throw new exports.NexusError("INVALID_RESPONSE", `${command} returned an invalid policy`);
  }
  const row = data;
  const mode = row.membershipLoginPassword;
  if (!PASSWORD_MODES.has(mode)) {
    throw new exports.NexusError("INVALID_RESPONSE", `${command} is missing membershipLoginPassword`);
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
    throw new exports.NexusError("INVALID_RESPONSE", "org compliance overview is invalid");
  }
  const row = data;
  const activations = Array.isArray(row.activations) ? row.activations : null;
  const bundles = Array.isArray(row.regulatoryBundles) ? row.regulatoryBundles : null;
  const gaps = Array.isArray(row.requiredGaps) ? row.requiredGaps : null;
  if (!activations || !bundles || !gaps || typeof row.orgId !== "string") {
    throw new exports.NexusError("INVALID_RESPONSE", "org compliance overview is invalid");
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
      throw new exports.NexusError("INVALID_RESPONSE", "security policy self-status is invalid");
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
  get(requestId2) {
    if (!requestId2.trim()) throw new PrivacyCommandError({ code: "INVALID_INPUT", message: "requestId is required" }, 400);
    return unwrap(this.client.send("anx.oauth2.privacy.request.partner.get", { requestId: requestId2 }, { isRead: true }));
  }
  acknowledge(requestId2) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.acknowledge", { requestId: requestId2 }));
  }
  extend(requestId2, months, extensionReason) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.extend", { requestId: requestId2, months, extensionReason }));
  }
  exportUploadUrl(input) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.export.upload-url", input));
  }
  complete(input) {
    return unwrap(this.client.send("anx.oauth2.privacy.request.complete", input));
  }
};

// src/permissions/namespace.ts
init_nexus_error();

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
      throw new exports.NexusError("INVALID_RESPONSE", "permission batch response is missing requestId or approvalUrl");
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
init_nexus_error();
var APP_SUBSCRIPTION_GET = "anx.oauth2.app-subscription.get";
var APPSTORE_LIST = "anx.oauth2.appstore.list";
var APPSTORE_GET = "anx.oauth2.appstore.get";
function readSnapshot(data) {
  if (!data || typeof data !== "object") {
    throw new exports.NexusError("INVALID_RESPONSE", "app subscription response is invalid");
  }
  const row = data;
  if (!Array.isArray(row.tiers) || !Array.isArray(row.activeTier) || typeof row.managedExternally !== "boolean") {
    throw new exports.NexusError("INVALID_RESPONSE", "app subscription response is invalid");
  }
  return {
    tiers: row.tiers.map((item) => {
      const tier = item;
      if (typeof tier.tierId !== "string" || !tier.tierId) {
        throw new exports.NexusError("INVALID_RESPONSE", "app subscription tier is invalid");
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
        throw new exports.NexusError("INVALID_RESPONSE", "app subscription active tier is invalid");
      }
      return { tierId: tier.tierId };
    }),
    managedExternally: row.managedExternally
  };
}
function readListing(item) {
  if (!item || typeof item !== "object") {
    throw new exports.NexusError("INVALID_RESPONSE", "app store listing is invalid");
  }
  const row = item;
  if (typeof row.clientId !== "string" || typeof row.name !== "string") {
    throw new exports.NexusError("INVALID_RESPONSE", "app store listing is invalid");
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
      throw new exports.NexusError("INVALID_RESPONSE", "app store list is invalid");
    }
    return { items: data.items.map(readListing), total: data.total };
  }
  async getListing(clientId) {
    const res = await this.client.send(APPSTORE_GET, { clientId }, { isRead: true });
    return readListing(requireCommandData(res, APPSTORE_GET));
  }
};

// src/subject/namespace.ts
init_nexus_error();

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
    throw new exports.NexusError("INVALID_RESPONSE", "regulatory status response is missing statuses");
  }
  return rows.map((row) => {
    if (!row || typeof row !== "object") {
      throw new exports.NexusError("INVALID_RESPONSE", "regulatory status row is invalid");
    }
    const item = row;
    if (!item.bundleSlug || !STATUS_VALUES.has(item.status)) {
      throw new exports.NexusError("INVALID_RESPONSE", "regulatory status row is invalid");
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
      throw new exports.NexusError("INVALID_RESPONSE", "regulatory status response is missing attestation");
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

// src/transports/routed-transport.ts
init_nexus_error();

// src/regions/region-routes.ts
var MAX_ROUTES = 8;
var ROUTE_KINDS = /* @__PURE__ */ new Set(["primary", "alternative", "internal_lan"]);
function kindWeightFromPriority(priority) {
  if (!Number.isFinite(priority)) return 1;
  return Math.max(1, 1e3 - priority);
}
function parseRegionRoutes(body, options) {
  if (!body || typeof body !== "object") return void 0;
  const record = body;
  const raw = record.anx_region ?? record.region;
  if (raw == null) return void 0;
  return parseRegionDocument(raw, options?.allowHttp === true);
}
function parseRegionDocument(raw, allowHttp) {
  if (!raw || typeof raw !== "object") return void 0;
  const region = raw;
  if (typeof region.slug !== "string" || region.slug.trim() === "") return void 0;
  if (!Array.isArray(region.routes)) return void 0;
  const seen = /* @__PURE__ */ new Set();
  const routes = [];
  for (const item of region.routes) {
    const parsed = parseRoute(item, allowHttp);
    if (!parsed) return void 0;
    if (seen.has(parsed.url)) continue;
    seen.add(parsed.url);
    routes.push(parsed);
  }
  if (routes.length === 0) return void 0;
  routes.sort((a, b) => a.priority - b.priority);
  const capped = routes.slice(0, MAX_ROUTES);
  const result = { slug: region.slug, routes: capped };
  if (typeof region.home === "boolean") result.home = region.home;
  if (typeof region.issuer === "string" && region.issuer.length > 0) result.issuer = region.issuer;
  if (typeof region.publicKeyId === "string" && region.publicKeyId.length > 0) {
    result.publicKeyId = region.publicKeyId;
  }
  return result;
}
function parseRoute(item, allowHttp) {
  if (!item || typeof item !== "object") return void 0;
  const route = item;
  if (typeof route.url !== "string") return void 0;
  if (typeof route.priority !== "number" || !Number.isFinite(route.priority)) return void 0;
  const url = canonicalRouteUrl(route.url, allowHttp);
  if (!url) return void 0;
  let kind;
  if (route.kind != null) {
    if (typeof route.kind !== "string" || !ROUTE_KINDS.has(route.kind)) {
      return void 0;
    }
    kind = route.kind;
  }
  return kind ? { url, priority: route.priority, kind } : { url, priority: route.priority };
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
function pickRedundantRoutes(routes, cfg = {}) {
  const c = { ...DEFAULT_COMMAND_REDUNDANCY, ...cfg };
  if (!c.enabled) {
    const best = [...routes].filter((r) => r.reachable).sort((a, b) => b.score - a.score)[0];
    return best ? [best.id] : [];
  }
  let list = routes.filter((r) => r.reachable);
  if (!c.includeDegraded) {
    list = list.filter((r) => (r.lossRatio ?? 0) <= 0.1);
  }
  list.sort((a, b) => b.score - a.score);
  const out = [];
  const kinds = /* @__PURE__ */ new Set();
  for (const r of list) {
    if (out.length >= c.maxRoutes) break;
    const k = (r.kind || "").toLowerCase() || "unknown";
    if (c.preferDiverse && kinds.has(k) && out.length < c.minRoutes) {
      const remainingDiverse = list.some(
        (x) => !out.includes(x.id) && !kinds.has((x.kind || "").toLowerCase() || "unknown")
      );
      if (remainingDiverse) continue;
    }
    if (c.preferDiverse && kinds.has(k) && out.length >= c.minRoutes) continue;
    out.push(r.id);
    kinds.add(k);
  }
  if (out.length < c.minRoutes) {
    for (const r of list) {
      if (out.length >= c.minRoutes) break;
      if (!out.includes(r.id)) out.push(r.id);
    }
  }
  return out;
}

// src/transports/route-resolver.ts
function normalizeCandidate(raw) {
  const id = raw.routeId || raw.route_id || raw.id;
  if (!id) return null;
  const kind = raw.routeType || raw.route_type || raw.kind || "p2p_direct";
  const kindWeight = raw.kindWeight ?? raw.priorityWeight ?? raw.priority_weight ?? defaultKindWeight(kind);
  return {
    id,
    kind,
    kindWeight,
    url: raw.url ?? void 0,
    host: raw.host ?? void 0,
    port: raw.port ?? void 0
  };
}
function resolveRoutes(candidates, opts) {
  const forMedia = !!opts?.forMedia;
  const out = [];
  for (const c of candidates) {
    const kind = c.kind || "p2p_direct";
    if (forMedia || c.media) {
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
function pickBestRoute(candidates, opts) {
  return resolveRoutes(candidates, opts)[0];
}
function mdnsEndpointToLanCandidate(input) {
  const https = input.https !== false;
  const scheme = https ? "https" : "http";
  const path = input.path?.startsWith("/") ? input.path : input.path ? `/${input.path}` : "";
  const url = `${scheme}://${input.host}:${input.port}${path}`;
  const id = input.id || `lan_mdns:${input.host}:${input.port}`;
  return {
    id,
    kind: "lan_mdns",
    kindWeight: defaultKindWeight("lan_mdns"),
    url,
    host: input.assetId || input.host,
    port: input.port
  };
}
function mergeLanMdnsCandidates(existing, discovered) {
  const out = [...existing];
  const seen = new Set(
    existing.flatMap((c) => [c.id, c.url].filter(Boolean))
  );
  for (const d of discovered) {
    const c = mdnsEndpointToLanCandidate(d);
    if (seen.has(c.id) || c.url && seen.has(c.url)) continue;
    seen.add(c.id);
    if (c.url) seen.add(c.url);
    out.push(c);
  }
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
      throw new exports.NexusError("TRANSPORT_ERROR", "RoutedTransport requires at least one route");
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
      throw new exports.NexusError("TIMEOUT", "Aborted", { meta: { path: input.path } });
    }
    const attempt = this.classifyAttempt(input);
    this.reviveWhenAllFailed();
    const attempted = /* @__PURE__ */ new Set();
    let hops = 0;
    let lastError;
    while (hops < MAX_ATTEMPTS) {
      hops += 1;
      if (input.signal?.aborted) {
        throw lastError ?? new exports.NexusError("TIMEOUT", "Aborted", { meta: { path: input.path } });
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
    throw lastError ?? new exports.NexusError("TRANSPORT_ERROR", "No region route available", {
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
    if (err instanceof exports.NexusError) return err;
    const message = err instanceof Error ? err.message : "Transport failed";
    const code = kind === "timeout" ? "TIMEOUT" : "TRANSPORT_ERROR";
    return new exports.NexusError(code, message, { cause: err, meta: { url, kind } });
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
    throw new exports.NexusError("TIMEOUT", "Aborted");
  }
}
var NexusClient = class {
  constructor(opts) {
    this.circuitOpenUntil = 0;
    this.consecutiveFailures = 0;
    const baseUrl = opts.baseUrl?.replace(/\/$/, "") ?? "";
    const routeCount = opts.routes?.routes.length ?? 0;
    if (!baseUrl && routeCount === 0) {
      throw new exports.NexusError("TRANSPORT_ERROR", "NexusClient requires baseUrl or routes");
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
      throw new exports.NexusError(mapHttpStatusToCode(status), `GET ${path} failed: ${status}`, {
        docsBaseUrl: this.docsBaseUrl,
        meta: { body: text.slice(0, 500) }
      });
    }
    return JSON.parse(text);
  }
  async send(command, payload = {}, options = {}) {
    const requestId2 = options.requestId || createRequestId();
    const traceId = options.traceId || requestId2;
    const isRead = options.isRead !== void 0 ? options.isRead : isLikelyReadCommand(command);
    const idempotencyKey = options.idempotencyKey || (options.autoIdempotency !== false && !isRead ? createIdempotencyKey() : void 0);
    const identity = this.resolveIdentity(options.identity);
    const envelope = {
      command,
      payload,
      requestId: requestId2,
      traceId,
      idempotencyKey,
      identity,
      responseExpected: options.responseExpected !== false
    };
    if (typeof options.commandVersion === "number" && Number.isFinite(options.commandVersion)) {
      envelope.commandVersion = options.commandVersion;
    }
    this.logger.debug?.("send", redactForLog({ command, requestId: requestId2, traceId }));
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
          requestId: requestId2,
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
          requestId: requestId2,
          error: { code: "INVALID_RESPONSE", message: "Unparseable response" },
          rateLimit
        };
      }
      return this.mapResponse(response, requestId2, rateLimit);
    } catch (err) {
      if (err instanceof exports.NexusError && err.code === "UNAUTHORIZED" && options._authRetried !== true) {
        const refreshed = await this.tokenProvider?.refresh?.();
        if (refreshed) {
          return this.send(command, payload, {
            ...options,
            requestId: requestId2,
            idempotencyKey,
            traceId,
            _authRetried: true
          });
        }
      }
      this.logger.error?.("command_exception", {
        command,
        requestId: requestId2,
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
    const requestId2 = options.requestId || createRequestId();
    const verifyResult = await this.verifyTwoFactor(verify);
    if (!verifyResult.ok) return verifyResult;
    return this.send(command, payload, {
      ...options,
      requestId: requestId2
    });
  }
  async verifyTwoFactor(params) {
    return this.send("anx.security.auth.verify-2fa", {
      authRequestId: params.authRequestId,
      code: params.code,
      ...params.deviceId ? { identity: { deviceId: params.deviceId } } : {}
    });
  }
  mapResponse(response, requestId2, rateLimit) {
    if (response.responseCode === 102 || response.responseCode === 202) {
      const ro = response.responseObject || {};
      const authRequestId = ro.authRequestId || response.authRequestId || null;
      const isSca = response.responseCode === 202 && Boolean(ro.authorizationRequired || authRequestId || ro.authMethod);
      if (isSca) {
        return {
          ok: false,
          kind: "sca_required",
          requestId: requestId2,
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
        requestId: requestId2,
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
          requestId: requestId2,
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
          requestId: requestId2,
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
        requestId: requestId2,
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
      requestId: requestId2,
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
      throw new exports.NexusError("TRANSPORT_ERROR", "Circuit breaker open", {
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
          throw new exports.NexusError("UNAUTHORIZED", "Unauthorized", {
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
        if (err instanceof exports.NexusError && !err.retryable) throw err;
        if (attempt > this.maxRetries) break;
        const delay = retryDelays[attempt - 1] ?? retryDelays[retryDelays.length - 1] ?? 3333;
        await sleep3(delay, options.signal);
      }
    }
    this.consecutiveFailures += 1;
    if (this.consecutiveFailures >= 5) {
      this.circuitOpenUntil = Date.now() + 5e3;
    }
    if (lastErr instanceof exports.NexusError) throw lastErr;
    throw new exports.NexusError(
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

// src/oauth/http-error.ts
init_nexus_error();
async function throwOAuthHttpFailure(operation, res) {
  const text = await res.text();
  let oauthError;
  let missing;
  let actions;
  if (text) {
    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === "object") {
        if (typeof parsed.error === "string") oauthError = parsed.error;
        missing = parsed.missing;
        actions = parsed.actions;
      }
    } catch {
      oauthError = void 0;
    }
  }
  if (oauthError === "REQUIREMENTS_NOT_MET") {
    throw new exports.NexusError("REQUIREMENTS_NOT_MET", "Login requirements are not met", {
      meta: {
        status: res.status,
        missing: Array.isArray(missing) ? missing : [],
        actions: Array.isArray(actions) ? actions : []
      }
    });
  }
  throw new exports.NexusError(mapHttpStatusToCode(res.status), `${operation}: ${res.status}`, {
    meta: {
      status: res.status,
      ...oauthError ? { oauthError } : {}
    }
  });
}

// src/oauth/helpers.ts
function base64Url(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let str = "";
  for (const b of bytes) str += String.fromCharCode(b);
  const b64 = typeof btoa === "function" ? btoa(str) : Buffer.from(bytes).toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function generatePkce() {
  const verifierBytes = new Uint8Array(32);
  crypto.getRandomValues(verifierBytes);
  const codeVerifier = base64Url(verifierBytes);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(codeVerifier)
  );
  return {
    codeVerifier,
    codeChallenge: base64Url(digest),
    codeChallengeMethod: "S256"
  };
}
function generateOAuthState() {
  return createRequestId();
}
var AUTHORIZE_PROMPT_VALUES = ["login", "consent", "select_account", "create"];
var AUTHORIZE_PROMPT_ORDER = ["login", "consent", "select_account", "create"];
function authorizePromptParam(prompt) {
  if (prompt == null) return void 0;
  const tokens = (Array.isArray(prompt) ? prompt : String(prompt).trim().split(/\s+/)).filter(Boolean);
  if (tokens.length === 0) return void 0;
  const seen = /* @__PURE__ */ new Set();
  for (const token of tokens) {
    if (!AUTHORIZE_PROMPT_VALUES.includes(token)) {
      throw new Error(`prompt must be a space-separated list of ${AUTHORIZE_PROMPT_VALUES.join(", ")}`);
    }
    if (seen.has(token)) throw new Error(`prompt value ${token} is repeated`);
    seen.add(token);
  }
  if (seen.has("login") && seen.has("create")) throw new Error("prompt cannot combine login and create");
  return AUTHORIZE_PROMPT_ORDER.filter((item) => seen.has(item)).join(" ");
}
function buildAuthorizeUrl(params) {
  const base = params.issuer.replace(/\/$/, "");
  const url = new URL(`${base}/oauth2/authorize`);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", params.clientId);
  url.searchParams.set("redirect_uri", params.redirectUri);
  url.searchParams.set("state", params.state);
  url.searchParams.set("code_challenge", params.codeChallenge);
  url.searchParams.set("code_challenge_method", params.codeChallengeMethod || "S256");
  if (params.scope) url.searchParams.set("scope", params.scope);
  const prompt = authorizePromptParam(params.prompt);
  if (prompt) url.searchParams.set("prompt", prompt);
  if (params.subjectType) url.searchParams.set("subject_type", params.subjectType);
  if (params.orgId) url.searchParams.set("org_id", params.orgId);
  return url.toString();
}
function attachRegion(raw) {
  const token = raw ?? {};
  if (!raw || typeof raw !== "object") return token;
  const region = parseRegionRoutes(raw);
  if (region) {
    token.anx_region = region;
  } else if ("anx_region" in raw) {
    delete token.anx_region;
  }
  return token;
}
async function exchangeAuthorizationCode(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const body = new URLSearchParams({
    grant_type: "authorization_code",
    code: opts.code,
    redirect_uri: opts.redirectUri,
    client_id: opts.clientId,
    code_verifier: opts.codeVerifier
  });
  if (opts.clientSecret) body.set("client_secret", opts.clientSecret);
  const res = await fetchImpl(`${opts.issuer.replace(/\/$/, "")}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  if (!res.ok) await throwOAuthHttpFailure("token exchange failed", res);
  return attachRegion(await res.json());
}
async function refreshAccessToken(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: opts.refreshToken,
    client_id: opts.clientId
  });
  if (opts.clientSecret) body.set("client_secret", opts.clientSecret);
  const res = await fetchImpl(`${opts.issuer.replace(/\/$/, "")}/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  if (!res.ok) await throwOAuthHttpFailure("refresh failed", res);
  return attachRegion(await res.json());
}
async function introspectToken(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const body = new URLSearchParams({
    token: opts.token,
    client_id: opts.clientId,
    client_secret: opts.clientSecret
  });
  const res = await fetchImpl(`${opts.issuer.replace(/\/$/, "")}/oauth2/introspect`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  if (!res.ok) await throwOAuthHttpFailure("introspect failed", res);
  return await res.json();
}
async function fetchUserInfo(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const res = await fetchImpl(`${opts.issuer.replace(/\/$/, "")}/oauth2/userinfo`, {
    headers: { Authorization: `Bearer ${opts.accessToken}` }
  });
  if (!res.ok) await throwOAuthHttpFailure("userinfo failed", res);
  return await res.json();
}
async function revokeToken(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const body = new URLSearchParams({
    token: opts.token,
    client_id: opts.clientId
  });
  if (opts.clientSecret) body.set("client_secret", opts.clientSecret);
  if (opts.tokenTypeHint) body.set("token_type_hint", opts.tokenTypeHint);
  const res = await fetchImpl(`${opts.issuer.replace(/\/$/, "")}/oauth2/revoke`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  if (!res.ok) await throwOAuthHttpFailure("revoke failed", res);
}
async function fetchDiscovery(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const base = opts.issuer.replace(/\/$/, "");
  const res = await fetchImpl(`${base}/.well-known/openid-configuration`);
  if (!res.ok) await throwOAuthHttpFailure("discovery failed", res);
  return await res.json();
}
var JwksCache = class {
  constructor(issuer, fetchImpl = fetch, opts) {
    this.issuer = issuer;
    this.fetchImpl = fetchImpl;
    this.cache = null;
    this.negativeUntil = 0;
    this.lastRefreshAt = 0;
    this.ttlMs = opts?.ttlMs ?? 60 * 60 * 1e3;
    this.negativeTtlMs = opts?.negativeTtlMs ?? 3e4;
    this.minRefreshIntervalMs = opts?.minRefreshIntervalMs ?? 5e3;
  }
  async getKey(kid) {
    const jwks = await this.getJwks();
    if (!jwks) return null;
    if (kid) {
      return jwks.keys.find((k) => k.kid === kid) || null;
    }
    return jwks.keys[0] || null;
  }
  async getJwks(force = false) {
    const now = Date.now();
    if (!force && this.cache && now - this.cache.fetchedAt < this.ttlMs) {
      return this.cache.jwks;
    }
    if (!force && now < this.negativeUntil) return null;
    if (!force && now - this.lastRefreshAt < this.minRefreshIntervalMs && this.cache) {
      return this.cache.jwks;
    }
    this.lastRefreshAt = now;
    try {
      const res = await this.fetchImpl(
        `${this.issuer.replace(/\/$/, "")}/.well-known/jwks.json`
      );
      if (!res.ok) {
        this.negativeUntil = now + this.negativeTtlMs;
        return this.cache?.jwks || null;
      }
      const jwks = await res.json();
      this.cache = { jwks, fetchedAt: now };
      return jwks;
    } catch {
      this.negativeUntil = now + this.negativeTtlMs;
      return this.cache?.jwks || null;
    }
  }
};
var ID_TOKEN_CLOCK_SKEW_SECONDS = 60;

// src/subject/attestation.ts
init_nexus_error();
var STATUSES = /* @__PURE__ */ new Set(["verified", "pending", "rejected", "expired", "revoked", "none"]);
var KINDS = /* @__PURE__ */ new Set(["kyc", "kyb", "age", "identity"]);
function b64urlToBytes(segment) {
  const pad = segment.length % 4 === 0 ? "" : "=".repeat(4 - segment.length % 4);
  const b64 = segment.replace(/-/g, "+").replace(/_/g, "/") + pad;
  if (typeof Buffer !== "undefined") {
    return new Uint8Array(Buffer.from(b64, "base64"));
  }
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}
function toArrayBuffer(bytes) {
  const copy = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(copy).set(bytes);
  return copy;
}
function decodeJson(segment) {
  const bytes = b64urlToBytes(segment);
  const text = new TextDecoder().decode(bytes);
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("segment is not an object");
  }
  return parsed;
}
function issuerEqual(left, right) {
  return left.replace(/\/+$/, "") === right.replace(/\/+$/, "");
}
function audienceMatches(aud, expected) {
  if (typeof aud === "string") return aud === expected;
  if (Array.isArray(aud)) return aud.some((item) => item === expected);
  return false;
}
function readStatuses(value) {
  if (!Array.isArray(value)) {
    throw new Error("statuses missing");
  }
  return value.map((row) => {
    if (!row || typeof row !== "object") throw new Error("status row invalid");
    const item = row;
    const bundleSlug = typeof item.bundleSlug === "string" ? item.bundleSlug : "";
    const kind = typeof item.kind === "string" ? item.kind : "";
    const target = item.target === "org" || item.target === "user" ? item.target : "";
    const status = typeof item.status === "string" ? item.status : "";
    if (!bundleSlug || !KINDS.has(kind) || !target || !STATUSES.has(status)) {
      throw new Error("status row invalid");
    }
    return {
      bundleSlug,
      kind,
      target,
      status,
      ...typeof item.verifiedAt === "string" ? { verifiedAt: item.verifiedAt } : {},
      ...typeof item.expiresAt === "string" ? { expiresAt: item.expiresAt } : {}
    };
  });
}
function fail(message, logger, meta) {
  logger?.warn?.(message, meta);
  throw new exports.NexusError("ATTESTATION_INVALID", message, { meta });
}
async function verifyAttestation(opts) {
  const token = typeof opts.attestation === "string" ? opts.attestation.trim() : "";
  const parts = token.split(".");
  if (parts.length !== 3 || parts.some((part) => part.length === 0)) {
    fail("attestation is not a compact JWS", opts.logger);
  }
  let header;
  let payload;
  try {
    header = decodeJson(parts[0]);
    payload = decodeJson(parts[1]);
  } catch {
    fail("attestation segments are not JSON", opts.logger);
  }
  if (header.alg !== "RS256") {
    fail("attestation alg must be RS256", opts.logger, { alg: String(header.alg || "") });
  }
  const kid = typeof header.kid === "string" ? header.kid : "";
  if (!kid) fail("attestation kid is required", opts.logger);
  const key = await opts.jwks.getKey(kid);
  if (!key || key.kty !== "RSA") {
    fail("attestation signing key was not found", opts.logger, { kid });
  }
  const signed = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
  const signature = b64urlToBytes(parts[2]);
  let verified = false;
  try {
    const cryptoKey = await crypto.subtle.importKey(
      "jwk",
      key,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"]
    );
    verified = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      cryptoKey,
      toArrayBuffer(signature),
      toArrayBuffer(signed)
    );
  } catch {
    fail("attestation key could not be imported", opts.logger, { kid });
  }
  if (!verified) fail("attestation signature mismatch", opts.logger, { kid });
  const skew = opts.clockSkewSeconds ?? ID_TOKEN_CLOCK_SKEW_SECONDS;
  const nowSec = Math.floor((opts.nowMs ?? Date.now()) / 1e3);
  const exp = payload.exp;
  if (typeof exp !== "number" || !Number.isFinite(exp)) {
    fail("attestation exp is required", opts.logger);
  }
  if (nowSec > exp + skew) {
    fail("attestation is expired", opts.logger, { exp });
  }
  if (typeof payload.nbf === "number" && nowSec + skew < payload.nbf) {
    fail("attestation is not yet valid", opts.logger);
  }
  if (payload.typ !== "anx-regulatory-status") {
    fail("attestation typ is not anx-regulatory-status", opts.logger);
  }
  if (typeof payload.iss !== "string" || !issuerEqual(payload.iss, opts.issuer)) {
    fail("attestation issuer mismatch", opts.logger);
  }
  if (!audienceMatches(payload.aud, opts.audience)) {
    fail("attestation audience mismatch", opts.logger);
  }
  if (typeof payload.sub !== "string" || !payload.sub) {
    fail("attestation sub is required", opts.logger);
  }
  if (payload.subjectType !== "user" && payload.subjectType !== "org_member") {
    fail("attestation subjectType is invalid", opts.logger);
  }
  if (typeof payload.grantId !== "string" || !payload.grantId) {
    fail("attestation grantId is required", opts.logger);
  }
  let statuses;
  try {
    statuses = readStatuses(payload.statuses);
  } catch {
    fail("attestation statuses are invalid", opts.logger);
  }
  return {
    iss: payload.iss,
    aud: payload.aud,
    sub: payload.sub,
    typ: "anx-regulatory-status",
    grantId: payload.grantId,
    subjectType: payload.subjectType,
    statuses,
    exp,
    ...typeof payload.iat === "number" ? { iat: payload.iat } : {}
  };
}

// src/index.ts
init_nexus_error();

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
var BearerTokenProvider = class {
  constructor(getToken, onRefresh) {
    this.getToken = getToken;
    this.onRefresh = onRefresh;
  }
  async getAccessToken() {
    return this.getToken();
  }
  async refresh() {
    if (!this.onRefresh) return false;
    return this.onRefresh();
  }
};

// src/regions/resolvers.ts
var StaticRegionIndex = class {
  constructor(regions) {
    this.regions = regions;
  }
  async resolve(query) {
    if (query.regionSlug) {
      return this.regions.find((r) => r.regionSlug === query.regionSlug) || null;
    }
    if (query.countryCode) {
      return this.regions.find(
        (r) => r.countryCode?.toUpperCase() === query.countryCode.toUpperCase()
      ) || null;
    }
    return this.regions[0] || null;
  }
  async list(countryCode) {
    if (!countryCode) return [...this.regions];
    return this.regions.filter(
      (r) => r.countryCode?.toUpperCase() === countryCode.toUpperCase()
    );
  }
};
var CountryRegionResolver = class {
  constructor(bootstrapBaseUrl, fetchImpl = fetch) {
    this.bootstrapBaseUrl = bootstrapBaseUrl;
    this.fetchImpl = fetchImpl;
  }
  async list(countryCode) {
    new URL("/commands", this.bootstrapBaseUrl.replace(/\/$/, ""));
    const regionsUrl = `${this.bootstrapBaseUrl.replace(/\/$/, "")}/public/regions`;
    try {
      const res = await this.fetchImpl(regionsUrl);
      if (!res.ok) return [];
      const body = await res.json();
      const items = body.items || [];
      if (!countryCode) return items;
      return items.filter(
        (r) => r.countryCode?.toUpperCase() === countryCode.toUpperCase()
      );
    } catch {
      return [];
    }
  }
  async resolve(query) {
    const items = await this.list(query.countryCode);
    if (query.regionSlug) {
      return items.find((r) => r.regionSlug === query.regionSlug) || null;
    }
    return items[0] || null;
  }
};
var GatewayRegionResolver = class {
  constructor(_gatewayUrl) {
    this._gatewayUrl = _gatewayUrl;
  }
  async resolve(_query) {
    const { NexusError: NexusError2 } = await Promise.resolve().then(() => (init_nexus_error(), nexus_error_exports));
    throw new NexusError2("NOT_IMPLEMENTED", "GatewayRegionResolver is not implemented yet", {
      meta: {
        docs: "https://docs.assetsnexus.org/developers/integrate#gateway-discovery",
        gatewayUrl: this._gatewayUrl
      }
    });
  }
};

// src/app-kit/mcp-server.ts
var MCP_PROTOCOL_VERSION = "2024-11-05";
function mcpJsonResult(value) {
  return { content: [{ type: "text", text: JSON.stringify(value, null, 2) }] };
}
function mcpErrorResult(message) {
  return { content: [{ type: "text", text: message }], isError: true };
}
function createMcpServer(opts) {
  const declared = new Map(opts.tools.map((tool) => [tool.name, tool]));
  function handleRequest(request) {
    const id = request.id ?? null;
    const method = String(request.method || "");
    if (method.startsWith("notifications/")) return null;
    if (method === "initialize") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: MCP_PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: { name: opts.slug, version: opts.version || "0.1.0" }
        }
      };
    }
    if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
    if (method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          tools: opts.tools.map((tool) => ({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema
          }))
        }
      };
    }
    if (method === "tools/call") {
      const params = request.params || {};
      const name = typeof params.name === "string" ? params.name : "";
      const args = params.arguments && typeof params.arguments === "object" ? params.arguments : {};
      const handler = opts.handlers[name];
      if (!handler || !declared.has(name)) {
        return { jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${name}` } };
      }
      return { jsonrpc: "2.0", id, result: handler(args) };
    }
    return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  }
  async function handle(request) {
    const response = handleRequest(request);
    if (!response) return null;
    if (response.result && typeof response.result.then === "function") {
      return { ...response, result: await response.result };
    }
    return response;
  }
  return { handle, handleRequest, tools: opts.tools };
}

// src/app-kit/seed-catalog.ts
function canonicalJson(value) {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(",")}]`;
  const entries = Object.entries(value).filter(([, entry]) => entry !== void 0).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  return `{${entries.map(([key, entry]) => `${JSON.stringify(key)}:${canonicalJson(entry)}`).join(",")}}`;
}
async function catalogHash(payload) {
  const text = canonicalJson(payload);
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) {
    throw new Error("catalogHash requires WebCrypto (globalThis.crypto.subtle)");
  }
  const bytes = new TextEncoder().encode(text);
  const digest = await subtle.digest("SHA-256", bytes);
  return `sha256:${toHex(new Uint8Array(digest))}`;
}
function toHex(bytes) {
  let out = "";
  for (const byte of bytes) out += byte.toString(16).padStart(2, "0");
  return out;
}
function missingPermissions(required, granted) {
  const have = new Set(granted);
  return required.filter((command) => !have.has(command));
}
function grantedCommandsFromList(data) {
  if (!data || typeof data !== "object") return null;
  const items = data.items;
  if (!Array.isArray(items) || !items.length) return null;
  const first = items[0];
  const commands = first?.grantedCommands;
  if (!Array.isArray(commands)) return null;
  return commands.filter((command) => typeof command === "string");
}

// src/app-kit/app-manifest.ts
async function createAppManifest(seed) {
  const canonical = canonicalJson({
    manifest: seed.manifest,
    ...seed.requirements ? { requirements: seed.requirements } : {}
  });
  return { canonical, hash: await catalogHash(seed) };
}
async function diffAppManifest(previous, next, previousHash) {
  const { hash } = await createAppManifest(next);
  if (!previous) return { changed: true, hash, changedKeys: ["manifest", "requirements"] };
  const changedKeys = [];
  if (canonicalJson(previous.manifest) !== canonicalJson(next.manifest)) changedKeys.push("manifest");
  if (canonicalJson(previous.requirements ?? null) !== canonicalJson(next.requirements ?? null)) {
    changedKeys.push("requirements");
  }
  const changed = previousHash ? previousHash !== hash : changedKeys.length > 0;
  return { changed, hash, changedKeys };
}
function requirementAction(resolution) {
  if (resolution.status === "satisfied") return null;
  return resolution.action ?? null;
}
function blocksApproval(payload) {
  if (!payload) return false;
  return payload.requirements.some((r) => r.required && r.status !== "satisfied");
}
function pendingRequirements(payload) {
  if (!payload) return [];
  return payload.requirements.filter((r) => r.status !== "satisfied");
}
function matchesToolPattern(pattern, toolName) {
  const raw = String(pattern || "").trim();
  if (!raw) return false;
  if (raw.endsWith("*")) return toolName.startsWith(raw.slice(0, -1));
  if (raw.endsWith(".")) return toolName.startsWith(raw);
  return toolName === raw;
}
function isToolExposed(input) {
  const exposure = input.exposure;
  if (!exposure) return false;
  if (input.consumerClientId && (exposure.partnerClientIds || []).includes(input.consumerClientId)) {
    return true;
  }
  switch (exposure.mode) {
    case "all":
      return true;
    case "allowlist":
      return (exposure.patterns || []).some((p) => matchesToolPattern(p, input.toolName));
    case "blocklist":
      return !(exposure.patterns || []).some((p) => matchesToolPattern(p, input.toolName));
    case "none":
    default:
      return false;
  }
}
function exposedTools(input) {
  return input.toolNames.filter(
    (toolName) => isToolExposed({ exposure: input.exposure, consumerClientId: input.consumerClientId, toolName })
  );
}
function disabledNativeCommands(policy) {
  return (policy?.disable || []).map((entry) => entry.pattern);
}

// src/app-kit/custom-brain.ts
function createCustomBrain(handlers) {
  const writable = typeof handlers.ingest === "function";
  return {
    writable,
    health() {
      if (handlers.health) return handlers.health();
      return { healthy: true, readyForIngestion: writable };
    },
    async query(body) {
      const result = await handlers.query(body || {});
      return { items: Array.isArray(result?.items) ? result.items : [] };
    },
    async ingest(body) {
      if (!handlers.ingest) {
        throw Object.assign(new Error("custom_http is a read-only brain: ingest is not configured"), {
          code: "BRAIN_READ_ONLY"
        });
      }
      const items = Array.isArray(body?.items) ? body.items : [];
      return handlers.ingest({ items, database: body?.database ?? null });
    },
    async ingestStatus(batchId) {
      if (!handlers.ingestStatus) return null;
      return handlers.ingestStatus(batchId);
    }
  };
}

// src/app-kit/fallback-chat.ts
function lastUserMessage(messages) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    if (messages[i]?.role === "user") return String(messages[i].content || "");
  }
  return "";
}
function createFallbackChat(opts) {
  const fetchImpl = opts.fetchImpl || fetch;
  const base = (opts.baseUrl || "").replace(/\/+$/, "");
  return {
    async complete(input) {
      const messages = Array.isArray(input.messages) ? input.messages : [];
      const question = lastUserMessage(messages);
      if (!base) {
        return {
          source: "local",
          choices: [{ message: { role: "assistant", content: opts.localAnswer(question) } }]
        };
      }
      const body = {
        model: input.model || opts.model || "openai/gpt-4o-mini",
        messages: [
          ...opts.systemPrompt ? [{ role: "system", content: opts.systemPrompt }] : [],
          ...messages
        ]
      };
      try {
        const res = await fetchImpl(`${base}/chat/completions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...opts.apiKey ? { Authorization: `Bearer ${opts.apiKey}` } : {}
          },
          body: JSON.stringify(body)
        });
        if (!res.ok) throw new Error(`provider returned HTTP ${res.status}`);
        const json = await res.json();
        const content = json.choices?.[0]?.message?.content;
        if (!content) throw new Error("provider returned no content");
        return { source: "provider", choices: [{ message: { role: "assistant", content } }] };
      } catch (err) {
        const detail = err instanceof Error ? err.message : "provider error";
        return {
          source: "local",
          choices: [
            {
              message: {
                role: "assistant",
                content: `${opts.localAnswer(question)}

_(The configured fallback provider failed: ${detail})_`
              }
            }
          ]
        };
      }
    }
  };
}

// src/browser/command-allowlist.ts
var NEXUS_BROWSER_ALLOW_PREFIXES = [
  "anx.communicate.",
  "anx.inference.",
  "anx.ai-agents.",
  "anx.agents.",
  "anx.file.",
  "anx.storage.",
  "anx.workspace.items.",
  "anx.oauth2.grants.",
  "anx.oauth2.subject.",
  "anx.oauth2.app-subscription.",
  "anx.ai.agent-access.",
  "anx.knowledge.",
  "anx.long-running."
];
var NEXUS_BROWSER_DENY_PREFIXES = [
  "anx.oauth2.client.",
  "anx.oauth2.partner.toolset.",
  "anx.oauth2.app-role.",
  "anx.security.",
  "anx.wallet.",
  "anx.ai.byok.",
  "anx.inference.proxy-key.",
  "anx.inference.tool-connector.",
  "anx.ai-reseller.",
  "anx.region.admin.",
  "anx.region.pki.",
  "anx.pki.",
  "anx.device.",
  "anx.encryption.",
  "anx.auth.",
  "anx.ai-agents.virtual-employees.mcp-servers.",
  "anx.ai-agents.virtual-employees.bridge-tokens.",
  "anx.ai-agents.encryption-keys.",
  "anx.ai-agents.app-installs.",
  "anx.ai-agents.app-entitlements.",
  "anx.storage.share.",
  "anx.storage.external.",
  "anx.storage.decryption-session.",
  "anx.asset.setup.pairing-link.",
  "anx.kyc.",
  "anx.kyc-provider.",
  "anx.compliance.regulatory-compliance.",
  "anx.crypto.bridge."
];
var NEXUS_BROWSER_DENY_EXACT = [
  "anx.communicate.contacts.remove",
  "anx.communicate.contacts.block",
  "anx.communicate.contacts.unblock",
  "anx.communicate.contacts.ban",
  "anx.communicate.contacts.unban",
  "anx.communicate.contacts.bans.list",
  "anx.communicate.contacts.bans.history",
  "anx.communicate.contacts.bans.mark-false-positive",
  "anx.communicate.contacts.request.accept",
  "anx.communicate.contacts.request.reject",
  "anx.communicate.contacts.blocks.list"
];
function createBrowserCommandAllowlist(opts = {}) {
  const allow = opts.allow ?? NEXUS_BROWSER_ALLOW_PREFIXES;
  const deny = opts.deny ?? NEXUS_BROWSER_DENY_PREFIXES;
  const denyExact = new Set(opts.denyExact ?? NEXUS_BROWSER_DENY_EXACT);
  return {
    allow,
    deny,
    denyExact: [...denyExact],
    check(command) {
      const name = String(command || "").trim();
      if (!name) return { allowed: false, reason: "not_allowed" };
      if (denyExact.has(name)) return { allowed: false, reason: "denied_exact" };
      if (deny.some((prefix) => name.startsWith(prefix))) {
        return { allowed: false, reason: "denied_prefix" };
      }
      if (allow.some((prefix) => name.startsWith(prefix))) return { allowed: true };
      return { allowed: false, reason: "not_allowed" };
    }
  };
}

// src/client-config/store.ts
function isPlainObject(value) {
  return !!value && typeof value === "object" && !Array.isArray(value);
}
function mergeConfig(base, patch) {
  const out = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    if (value === void 0) continue;
    const current = out[key];
    out[key] = isPlainObject(value) && isPlainObject(current) ? mergeConfig(current, value) : value;
  }
  return out;
}
function memoryStorage() {
  const map = /* @__PURE__ */ new Map();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    }
  };
}
function defaultStorage() {
  const candidate = globalThis.localStorage;
  if (candidate && typeof candidate.getItem === "function") return candidate;
  return memoryStorage();
}
function createClientConfigStore(opts) {
  const version = opts.version ?? 1;
  const storage = opts.storage || defaultStorage();
  const listeners = /* @__PURE__ */ new Set();
  let overrides = {};
  let hydrated = false;
  function current() {
    return mergeConfig(opts.defaults, overrides);
  }
  function notify() {
    const config = current();
    for (const listener of [...listeners]) {
      try {
        listener(config);
      } catch (err) {
        opts.logger?.warn?.("client_config_listener_failed", {
          detail: err instanceof Error ? err.message : "listener failed"
        });
      }
    }
  }
  async function persist() {
    const envelope = { v: version, overrides };
    try {
      await storage.setItem(opts.key, JSON.stringify(envelope));
    } catch (err) {
      opts.logger?.warn?.("client_config_write_failed", {
        detail: err instanceof Error ? err.message : "write failed"
      });
    }
  }
  function applyOverrides(next) {
    overrides = next;
    void persist();
    notify();
    return current();
  }
  return {
    get: current,
    overrides: () => ({ ...overrides }),
    set(patch) {
      return applyOverrides(
        mergeConfig(overrides, patch)
      );
    },
    reset(key) {
      if (key === void 0) return applyOverrides({});
      const next = { ...overrides };
      delete next[key];
      return applyOverrides(next);
    },
    replace(next) {
      return applyOverrides({ ...next });
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    async hydrate() {
      if (hydrated) return current();
      hydrated = true;
      let raw;
      try {
        raw = await storage.getItem(opts.key);
      } catch {
        return current();
      }
      if (!raw) return current();
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        return current();
      }
      const envelope = parsed;
      if (!isPlainObject(envelope) || !isPlainObject(envelope.overrides)) return current();
      if (envelope.v !== version) {
        const migrated = opts.migrate?.(envelope.overrides, Number(envelope.v) || 0);
        if (!migrated) {
          opts.logger?.warn?.("client_config_version_dropped", {
            stored: envelope.v,
            current: version
          });
          return current();
        }
        overrides = migrated;
        void persist();
        notify();
        return current();
      }
      overrides = envelope.overrides;
      notify();
      return current();
    },
    export() {
      return { version, overrides: { ...overrides } };
    },
    import(payload) {
      if (!isPlainObject(payload)) return current();
      const envelope = payload;
      const payloadVersion = envelope.v ?? envelope.version;
      if (payloadVersion !== version || !isPlainObject(envelope.overrides)) return current();
      return applyOverrides(envelope.overrides);
    }
  };
}

// src/session/identity.ts
function decodeBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  const bufferCtor = globalThis.Buffer;
  if (bufferCtor) {
    try {
      return bufferCtor.from(padded, "base64").toString("utf8");
    } catch {
      return null;
    }
  }
  const atobFn = globalThis.atob;
  if (!atobFn) return null;
  try {
    const binary = atobFn(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}
function decodeAppTokenClaims(token) {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length < 2) return null;
  const json = decodeBase64Url(parts[1]);
  if (!json) return null;
  try {
    const parsed = JSON.parse(json);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
function accessExpiresAtFromClaims(claims) {
  const exp = claims?.exp;
  return typeof exp === "number" && Number.isFinite(exp) ? exp * 1e3 : null;
}
function deriveIdentityLevel(input) {
  if (!input.signedIn) return "anonymous";
  const roles = Array.isArray(input.claims?.app_roles) ? input.claims?.app_roles : [];
  if (roles.includes("app_admin")) return "app_admin";
  if (input.claims?.subjectType === "org_member") return "tenant";
  return "user";
}
function buildSessionView(input) {
  const claims = decodeAppTokenClaims(input.accessToken);
  const signedIn = Boolean(input.accessToken);
  const subjectType = claims?.subjectType || input.subjectType || null;
  const effectiveClaims = claims ?? (subjectType ? { subjectType } : null);
  return {
    signedIn,
    level: deriveIdentityLevel({ signedIn, claims: effectiveClaims }),
    subjectType,
    orgId: claims?.orgId || input.orgId || null,
    appRoles: Array.isArray(claims?.app_roles) ? claims.app_roles : [],
    appTenantOrg: claims?.app_tenant_org || null,
    accessExpiresAt: accessExpiresAtFromClaims(claims)
  };
}
function safeReturnTo(value) {
  const raw = String(value || "").trim();
  if (!raw || raw.length > 512) return void 0;
  if (!raw.startsWith("/") || raw.startsWith("//")) return void 0;
  if (raw.includes("\\") || raw.includes("://") || raw.includes("\0") || raw.includes("..")) {
    return void 0;
  }
  return raw;
}

// src/session/errors.ts
init_nexus_error();
var HINTS = {
  NEXUS_UNAVAILABLE: "The region did not answer. Check the issuer URL, the network path from this host, and the region health endpoint.",
  GRANT_REVOKED: "The user (or an org admin) revoked this app. Sign in with Nexus again to create a new grant.",
  INVALID_GRANT: "The refresh token is expired, already rotated, or belongs to a different client. Sign in again.",
  CLIENT_AUTH_FAILED: "The client secret is wrong or was rotated. Copy the current secret from the portal into the client-secret setting and restart.",
  CLOCK_SKEW: "This host clock is off. Tokens are rejected when the clock drifts; enable NTP and restart.",
  AUDIENCE_MISMATCH: "The token was issued for a different client or issuer. Check that the client id and issuer match the portal entry.",
  REFRESH_MISSING: "This session has no refresh token. Sign in with Nexus again.",
  SESSION_NOT_FOUND: "The session is not in the store. Sign in with Nexus again.",
  UNKNOWN: "Unexpected token error. The host log line carries the region status code."
};
function tokenError(code, message) {
  return { code, message, hint: HINTS[code] };
}
function classifyTokenError(err) {
  if (err instanceof exports.NexusError) {
    const meta = err.meta || {};
    const oauthError = typeof meta.oauthError === "string" ? meta.oauthError : "";
    const status = typeof meta.status === "number" ? meta.status : 0;
    if (oauthError === "invalid_grant") {
      return tokenError("INVALID_GRANT", "The region rejected the refresh token (invalid_grant).");
    }
    if (oauthError === "invalid_client" || status === 401) {
      return tokenError("CLIENT_AUTH_FAILED", "The region rejected the client credentials.");
    }
    if (oauthError === "invalid_scope") {
      return tokenError("AUDIENCE_MISMATCH", "The region rejected the requested scope.");
    }
    if (status >= 500) {
      return tokenError("NEXUS_UNAVAILABLE", `The region returned ${status}.`);
    }
    if (err.code === "TIMEOUT" || err.code === "TRANSPORT_ERROR") {
      return tokenError("NEXUS_UNAVAILABLE", "The region could not be reached.");
    }
    return tokenError("UNKNOWN", err.message || "Token request failed.");
  }
  if (err instanceof Error) {
    if (/fetch failed|ECONNREFUSED|ENOTFOUND|EAI_AGAIN|socket hang up/i.test(err.message)) {
      return tokenError("NEXUS_UNAVAILABLE", err.message);
    }
    return tokenError("UNKNOWN", err.message);
  }
  return tokenError("UNKNOWN", "Token request failed.");
}
function nexusGrantRequired(code) {
  return code === "NO_NEXUS_GRANT" || code === "NEEDS_NEXUS_LOGIN" || code === "NEEDS_RELOGIN";
}
function nexusOfflineCode(code) {
  return nexusGrantRequired(code) || code === "NEXUS_UNAVAILABLE";
}
function classifyNexusProbe(input) {
  if (nexusGrantRequired(input.code)) return "grant_required";
  if (input.code === "NEXUS_UNAVAILABLE") return "degraded";
  if (input.responseCode === 401 || input.responseCode === 503) return "degraded";
  return "granted";
}
function fallbackSelected(probe) {
  return probe === "degraded";
}
async function probeNexusAvailability(client) {
  try {
    const result = await client.send("anx.communicate.conversations.list", {
      limit: 1,
      status: "active"
    });
    return classifyNexusProbe({
      code: typeof result?.code === "string" ? result.code : null,
      responseCode: result?.responseCode ?? null
    });
  } catch (err) {
    const code = err?.code;
    if (nexusGrantRequired(code)) return "grant_required";
    return "degraded";
  }
}
function nexusErrorMessage(code) {
  switch (code) {
    case "NO_NEXUS_GRANT":
      return "Sign in with Nexus to continue.";
    case "NEEDS_NEXUS_LOGIN":
    case "NEEDS_RELOGIN":
      return "Sign in with Nexus again to continue.";
    case "NEXUS_UNAVAILABLE":
      return "Nexus could not be reached. Try again shortly.";
    case "NOT_CONFIGURED":
      return "Nexus is not configured on this server.";
    case "APP_AGENT_NOT_CONFIGURED":
      return "The app agent is not configured yet.";
    case "COMMAND_NOT_ALLOWED":
      return "This action is not available here.";
    case "RATE_LIMITED":
      return "Too many requests. Wait a moment and try again.";
    default:
      return code || "Something went wrong.";
  }
}

// src/session/events.ts
function createNexusEventBus(opts = {}) {
  const entries = [];
  function add(entry) {
    entries.push(entry);
    return () => {
      const index = entries.indexOf(entry);
      if (index >= 0) entries.splice(index, 1);
    };
  }
  function on(typeOrFilter, listener) {
    const match = typeof typeOrFilter === "function" ? typeOrFilter : typeOrFilter === "*" ? () => true : (event) => event.type === typeOrFilter;
    return add({ match, listener, once: false });
  }
  return {
    on,
    once(type, listener) {
      return add({
        match: type === "*" ? () => true : (event) => event.type === type,
        listener,
        once: true
      });
    },
    emit(event) {
      for (const entry of [...entries]) {
        if (!entry.match(event)) continue;
        if (entry.once) {
          const index = entries.indexOf(entry);
          if (index >= 0) entries.splice(index, 1);
        }
        try {
          entry.listener(event);
        } catch (err) {
          opts.onError?.(err, event);
        }
      }
    },
    clear() {
      entries.length = 0;
    },
    listenerCount() {
      return entries.length;
    }
  };
}

// src/session/manager.ts
var DEFAULT_SCOPE = "openid";
function defaultSessionId() {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.randomUUID) return cryptoApi.randomUUID();
  return `nx_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
}
function requestId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}
function envelopeErrorCode(json) {
  const errors = json.errorObjects;
  if (Array.isArray(errors) && errors.length) {
    const first = errors[0];
    const code = first?.code ?? first?.errorCode;
    if (typeof code === "string" && code) return code;
  }
  const direct = json.errorCode ?? json.code;
  return typeof direct === "string" && direct ? direct : void 0;
}
function envelopeMessage(json) {
  const errors = json.errorObjects;
  if (Array.isArray(errors) && errors.length) {
    const first = errors[0];
    if (typeof first?.message === "string" && first.message) return first.message;
  }
  return typeof json.message === "string" && json.message ? json.message : void 0;
}
function createNexusSessionManager(opts) {
  const issuer = opts.issuer.replace(/\/+$/, "");
  const fetchImpl = opts.fetchImpl || fetch;
  const newSessionId = opts.newSessionId || defaultSessionId;
  const scope = opts.scope || DEFAULT_SCOPE;
  const events = opts.events || createNexusEventBus({
    onError: (err, event) => opts.logger?.warn?.("nexus_event_listener_failed", {
      event: event.type,
      detail: err instanceof Error ? err.message : "listener failed"
    })
  });
  async function read(id) {
    return await opts.store.get(id);
  }
  async function write(record) {
    await opts.store.set(record);
  }
  function applyToken(record, token) {
    const next = {
      ...record,
      accessToken: token.access_token,
      ...token.refresh_token ? { refreshToken: token.refresh_token } : {},
      ...token.subject_type ? { subjectType: token.subject_type } : {},
      ...token.org_id ? { orgId: token.org_id } : {}
    };
    const claims = decodeAppTokenClaims(token.access_token);
    if (typeof claims?.exp === "number") next.accessExpiresAt = claims.exp * 1e3;
    return next;
  }
  async function startLogin(input) {
    const pkce = await generatePkce();
    const state = generateOAuthState();
    const sessionId = newSessionId();
    const returnTo = safeReturnTo(input.returnTo);
    const record = {
      id: sessionId,
      intent: {
        state,
        codeVerifier: pkce.codeVerifier,
        subjectType: input.subjectType,
        ...input.orgId ? { orgId: input.orgId.trim() } : {},
        ...returnTo ? { returnTo } : {}
      }
    };
    await write(record);
    const authorizeUrl = buildAuthorizeUrl({
      issuer,
      clientId: opts.clientId,
      redirectUri: opts.redirectUri,
      state,
      codeChallenge: pkce.codeChallenge,
      subjectType: input.subjectType,
      ...input.orgId ? { orgId: input.orgId.trim() } : {},
      scope
    });
    opts.logger?.info?.("nexus_login_started", { subjectType: input.subjectType });
    events.emit({ type: "session.started", sessionId, subjectType: input.subjectType });
    return { sessionId, authorizeUrl };
  }
  async function completeLogin(input) {
    const record = await read(input.sessionId);
    if (!record) {
      throw Object.assign(new Error("Session not found"), { code: "SESSION_NOT_FOUND" });
    }
    if (!record.intent || record.intent.state !== input.state) {
      throw Object.assign(new Error("OAuth state does not match this session"), {
        code: "INVALID_GRANT"
      });
    }
    const token = await exchangeAuthorizationCode({
      issuer,
      clientId: opts.clientId,
      clientSecret: opts.clientSecret,
      code: input.code,
      redirectUri: opts.redirectUri,
      codeVerifier: record.intent.codeVerifier,
      fetchImpl
    });
    const returnTo = record.intent.returnTo;
    const next = applyToken(record, token);
    next.intent = void 0;
    await write(next);
    opts.logger?.info?.("nexus_login_completed", { subjectType: next.subjectType || null });
    events.emit({
      type: "session.completed",
      sessionId: next.id,
      level: buildSessionView({ accessToken: next.accessToken, subjectType: next.subjectType, orgId: next.orgId }).level
    });
    return { sessionId: next.id, ...returnTo ? { returnTo } : {} };
  }
  async function refresh(sessionId) {
    const record = await read(sessionId);
    if (!record) return { ok: false, error: tokenError("SESSION_NOT_FOUND", "Session not found.") };
    if (!record.refreshToken) {
      return { ok: false, error: tokenError("REFRESH_MISSING", "No refresh token on this session.") };
    }
    try {
      const token = await refreshAccessToken({
        issuer,
        clientId: opts.clientId,
        clientSecret: opts.clientSecret,
        refreshToken: record.refreshToken,
        fetchImpl
      });
      await write(applyToken(record, token));
      events.emit({ type: "session.refreshed", sessionId });
      return { ok: true };
    } catch (err) {
      const error = classifyTokenError(err);
      events.emit({ type: "session.failed", sessionId, code: error.code });
      return { ok: false, error };
    }
  }
  async function revoke(sessionId) {
    const record = await read(sessionId);
    if (!record) return { ok: true };
    const token = record.refreshToken || record.accessToken;
    if (token) {
      try {
        await revokeToken({
          issuer,
          token,
          clientId: opts.clientId,
          clientSecret: opts.clientSecret,
          tokenTypeHint: record.refreshToken ? "refresh_token" : "access_token",
          fetchImpl
        });
      } catch (err) {
        const error = classifyTokenError(err);
        await opts.store.delete(sessionId);
        events.emit({ type: "session.revoked", sessionId });
        return { ok: false, error };
      }
    }
    await opts.store.delete(sessionId);
    events.emit({ type: "session.revoked", sessionId });
    return { ok: true };
  }
  async function sendCommand(sessionId, command, payload = {}) {
    const startedAt = Date.now();
    const record = await read(sessionId);
    if (!record?.accessToken) {
      events.emit({
        type: "command.failed",
        sessionId,
        command,
        responseCode: 401,
        code: "NEXUS_LOGIN_REQUIRED"
      });
      return {
        ok: false,
        responseCode: 401,
        data: null,
        errorCode: "NEXUS_LOGIN_REQUIRED",
        message: "Sign in with Nexus to use this feature."
      };
    }
    const post = async (accessToken2) => {
      const res = await fetchImpl(`${issuer}/command/${encodeURIComponent(command)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken2}`
        },
        body: JSON.stringify({
          command,
          requestId: requestId(),
          payload,
          identity: { type: "app" },
          responseExpected: true,
          timestamp: (/* @__PURE__ */ new Date()).toISOString()
        })
      });
      const json = await res.json().catch(() => ({}));
      return { status: res.status, json };
    };
    let result;
    try {
      result = await post(record.accessToken);
    } catch (err) {
      return {
        ok: false,
        responseCode: 0,
        data: null,
        errorCode: "NEXUS_UNAVAILABLE",
        message: err instanceof Error ? err.message : "The region could not be reached."
      };
    }
    if (result.status === 401 && record.refreshToken) {
      const refreshed = await refresh(sessionId);
      const latest = await read(sessionId);
      if (refreshed.ok && latest?.accessToken) {
        try {
          result = await post(latest.accessToken);
        } catch (err) {
          return {
            ok: false,
            responseCode: 0,
            data: null,
            errorCode: "NEXUS_UNAVAILABLE",
            message: err instanceof Error ? err.message : "The region could not be reached."
          };
        }
      } else if (!refreshed.ok) {
        return {
          ok: false,
          responseCode: 401,
          data: null,
          errorCode: refreshed.error.code,
          message: refreshed.error.message
        };
      }
    }
    const responseCode = Number(result.json.responseCode ?? result.status ?? 0);
    const ok = responseCode >= 200 && responseCode < 300;
    const errorCode = envelopeErrorCode(result.json);
    events.emit({
      type: "command.sent",
      sessionId,
      command,
      ok,
      responseCode,
      durationMs: Date.now() - startedAt
    });
    if (!ok) {
      events.emit({ type: "command.failed", sessionId, command, responseCode, ...errorCode ? { code: errorCode } : {} });
    }
    return {
      ok,
      responseCode,
      data: result.json.responseObject ?? result.json.data ?? result.json,
      errorCode,
      message: envelopeMessage(result.json)
    };
  }
  async function probe(sessionId) {
    const record = await read(sessionId);
    if (!record?.accessToken) return "grant_required";
    const result = await sendCommand(sessionId, "anx.communicate.conversations.list", {
      limit: 1,
      status: "active"
    });
    const probeResult = classifyNexusProbe({ code: result.errorCode, responseCode: result.responseCode });
    events.emit({ type: "probe", sessionId, result: probeResult });
    return probeResult;
  }
  async function view(sessionId) {
    const record = await read(sessionId);
    return buildSessionView({
      accessToken: record?.accessToken,
      subjectType: record?.subjectType,
      orgId: record?.orgId
    });
  }
  async function identities(sessionId) {
    const result = await sendCommand(sessionId, "anx.oauth2.subject.identities.list");
    return result.data;
  }
  async function switchIdentity(sessionId, input) {
    const started = await startLogin(input);
    opts.logger?.info?.("nexus_identity_switch", {
      from: sessionId,
      to: started.sessionId,
      subjectType: input.subjectType
    });
    events.emit({
      type: "identity.switched",
      from: sessionId,
      to: started.sessionId,
      subjectType: input.subjectType
    });
    return started;
  }
  async function restore(sessionId) {
    const record = await read(sessionId);
    if (!record) return { ok: false, error: tokenError("SESSION_NOT_FOUND", "Session not found.") };
    if (record.accessToken) return { ok: true };
    return refresh(sessionId);
  }
  async function accessToken(sessionId) {
    const record = await read(sessionId);
    return record?.accessToken || null;
  }
  return {
    startLogin,
    completeLogin,
    refresh,
    revoke,
    sendCommand,
    probe,
    view,
    identities,
    switchIdentity,
    restore,
    accessToken,
    events
  };
}

// src/oauth/browser-session.ts
var NEXUS_SESSION_EXPIRY_SKEW_MS = 6e4;
var metrics = {
  restore: 0,
  reauth: 0,
  unavailable: 0
};
function readNexusBrowserSessionMetrics() {
  return { ...metrics };
}
function resetNexusBrowserSessionMetrics() {
  metrics.restore = 0;
  metrics.reauth = 0;
  metrics.unavailable = 0;
}
function accessTokenNeedsRefresh(expiresAt, now, skewMs = NEXUS_SESSION_EXPIRY_SKEW_MS) {
  if (expiresAt == null || !Number.isFinite(expiresAt)) return true;
  return expiresAt - skewMs <= now;
}
function accessTokenStillValid(expiresAt, now) {
  return typeof expiresAt === "number" && Number.isFinite(expiresAt) && expiresAt > now;
}
var NexusBrowserSession = class {
  constructor(port, options = {}) {
    this.port = port;
    this.options = options;
    this.flight = null;
  }
  restore() {
    if (!this.flight) {
      const run = this.restoreOnce().finally(() => {
        if (this.flight === run) this.flight = null;
      });
      this.flight = run;
    }
    return this.flight;
  }
  now() {
    return this.options.now?.() ?? Date.now();
  }
  skew() {
    return this.options.skewMs ?? NEXUS_SESSION_EXPIRY_SKEW_MS;
  }
  emit(fields) {
    metrics[fields.outcome] += 1;
    this.options.metric?.({ outcome: fields.outcome });
    this.options.log?.("nexus_session_restore", fields);
  }
  async restoreOnce() {
    const now = this.now();
    let current;
    try {
      current = await this.port.read();
    } catch {
      this.emit({ outcome: "unavailable", reason: "read_failed" });
      return { outcome: "unavailable" };
    }
    if (!current.present) {
      this.emit({ outcome: "reauth", reason: "signed_out", refreshed: false });
      return { outcome: "reauth", reason: "signed_out" };
    }
    if (!accessTokenNeedsRefresh(current.accessExpiresAt, now, this.skew())) {
      this.emit({ outcome: "restore", refreshed: false });
      return { outcome: "restored", refreshed: false };
    }
    let refreshed;
    try {
      refreshed = await this.port.refresh();
    } catch {
      this.emit({ outcome: "unavailable", reason: "refresh_failed" });
      return { outcome: "unavailable" };
    }
    if (refreshed.ok) {
      this.emit({ outcome: "restore", refreshed: true });
      return { outcome: "restored", refreshed: true };
    }
    if (refreshed.reason === "unavailable") {
      this.emit({ outcome: "unavailable", reason: "refresh_unavailable" });
      return { outcome: "unavailable" };
    }
    let again;
    try {
      again = await this.port.read();
    } catch {
      this.emit({ outcome: "unavailable", reason: "reread_failed" });
      return { outcome: "unavailable" };
    }
    const after = this.now();
    if (again.present && !accessTokenNeedsRefresh(again.accessExpiresAt, after, this.skew())) {
      this.emit({ outcome: "restore", refreshed: true, reason: "concurrent_refresh" });
      return { outcome: "restored", refreshed: true };
    }
    if (again.present && accessTokenStillValid(again.accessExpiresAt, after)) {
      this.emit({ outcome: "restore", refreshed: false, reason: "refresh_rejected_token_live" });
      return { outcome: "restored", refreshed: false };
    }
    try {
      await this.port.clear();
    } catch {
    }
    this.emit({ outcome: "reauth", reason: "refresh_rejected", refreshed: false });
    return { outcome: "reauth", reason: "refresh_rejected" };
  }
};

// src/oauth/state-store.ts
var NEXUS_OAUTH_STATE_TTL_MS = 10 * 60 * 1e3;
function readStored(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.state !== "string" || typeof parsed.expiresAt !== "number") return null;
    if (!parsed.state || !Number.isFinite(parsed.expiresAt)) return null;
    return parsed;
  } catch {
    return null;
  }
}
function writeOAuthState(storage, key, state, now = Date.now(), ttlMs = NEXUS_OAUTH_STATE_TTL_MS) {
  const record = { state, expiresAt: now + ttlMs };
  storage.setItem(key, JSON.stringify(record));
}
function takeOAuthState(storage, key, state, now = Date.now()) {
  const raw = storage.getItem(key);
  storage.removeItem(key);
  if (!state || !raw) return false;
  const stored = readStored(raw);
  if (!stored) return raw === state;
  if (stored.expiresAt <= now) return false;
  return stored.state === state;
}

// src/connectivity/is-transport-disconnect.ts
var SHORT_TIMEOUT_DISCONNECT_MS = 8e3;
var CONNECTION_CODES = /* @__PURE__ */ new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "ERR_NETWORK",
  "ERR_CONNECTION_REFUSED",
  "ECONNRESET",
  "EAI_AGAIN"
]);
var CONNECTION_MESSAGE_RE = /failed to fetch|network error|networkrequestfailed|load failed|connection refused|enotfound|econnrefused/i;
function hasHttpResponse(error) {
  if (!error || typeof error !== "object") return false;
  const e = error;
  if (e.response != null) return true;
  if (typeof e.status === "number" && e.status > 0) return true;
  return false;
}
function readCode(error) {
  if (!error || typeof error !== "object") return "";
  const e = error;
  return String(e.code || e.name || "");
}
function readMessage(error) {
  if (error instanceof Error) return error.message || "";
  if (!error || typeof error !== "object") return String(error || "");
  const e = error;
  return String(e.message || "");
}
function isAbortOrTimeout(code, message) {
  if (code === "ECONNABORTED" || code === "TIMEOUT" || code === "AbortError") return true;
  if (/timeout|aborted|abort/i.test(message)) return true;
  return false;
}
function isTransportDisconnect(input) {
  const { error, requestTimeoutMs } = input;
  if (error == null) return false;
  if (input.online === false) return true;
  if (typeof input.online === "undefined" && typeof navigator !== "undefined" && typeof navigator.onLine === "boolean" && navigator.onLine === false) {
    return true;
  }
  if (hasHttpResponse(error)) return false;
  const code = readCode(error);
  const message = readMessage(error);
  if (CONNECTION_CODES.has(code)) return true;
  if (CONNECTION_MESSAGE_RE.test(message)) return true;
  if (error && typeof error === "object" && error.code === "TRANSPORT_ERROR") {
    return true;
  }
  if (isAbortOrTimeout(code, message)) {
    const t = requestTimeoutMs;
    if (typeof t === "number" && t > 0 && t <= SHORT_TIMEOUT_DISCONNECT_MS) {
      return true;
    }
    return false;
  }
  return false;
}
function isTransportDisconnectFromAxios(error, opts) {
  let requestTimeoutMs;
  if (error && typeof error === "object") {
    const cfg = error.config;
    if (cfg && typeof cfg.timeout === "number") requestTimeoutMs = cfg.timeout;
  }
  return isTransportDisconnect({
    error,
    requestTimeoutMs,
    online: opts?.online
  });
}

// src/connectivity/command-connectivity.ts
var entrySeq = 0;
function stablePayloadKey(payload) {
  if (!payload || typeof payload !== "object") return "";
  try {
    return JSON.stringify(payload, Object.keys(payload).sort());
  } catch {
    return String(Math.random());
  }
}
var CommandConnectivityController = class {
  constructor(opts = {}) {
    this.state = "ok";
    this.queued = [];
    this.disconnectCount = 0;
    this.consecutiveFailures = 0;
    this.firstUnreachableAt = null;
    this.lastDisconnectAt = null;
    this.lastRecoveredAt = null;
    this.queuedPeak = 0;
    this.listeners = /* @__PURE__ */ new Set();
    this.probeTimer = null;
    this.probing = false;
    this.opts = {
      downAfterMsAuthenticated: opts.downAfterMsAuthenticated ?? 2e4,
      downAfterMsAnonymous: opts.downAfterMsAnonymous ?? 1e4,
      queueVisibleAfterMs: opts.queueVisibleAfterMs ?? 1e3,
      maxAttempts: opts.maxAttempts ?? DEFAULT_MAX_ATTEMPTS,
      retryWindowMs: opts.retryWindowMs ?? DEFAULT_RETRY_WINDOW_MS,
      probeIntervalMs: opts.probeIntervalMs ?? 2e3,
      ...opts
    };
    this.now = opts.now ?? (() => Date.now());
    this.sleep = opts.sleep ?? sleepMs;
    this.logger = opts.logger ?? noopLogger;
  }
  getSnapshot() {
    const now = this.now();
    const oldest = this.queued.length > 0 ? Math.min(...this.queued.map((q) => q.enqueuedAt)) : null;
    const oldestQueuedAgeMs = oldest != null ? Math.max(0, now - oldest) : 0;
    return {
      state: this.state,
      queuedCount: this.queued.length,
      oldestQueuedAgeMs,
      disconnectCount: this.disconnectCount,
      consecutiveFailures: this.consecutiveFailures,
      firstUnreachableAt: this.firstUnreachableAt,
      lastDisconnectAt: this.lastDisconnectAt,
      lastRecoveredAt: this.lastRecoveredAt,
      queuedPeak: this.queuedPeak,
      queueVisible: oldestQueuedAgeMs > this.opts.queueVisibleAfterMs
    };
  }
  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }
  setAuthenticated(fn) {
    this.opts.isAuthenticated = fn;
  }
  setHealthProbe(fn) {
    this.opts.healthProbe = fn;
  }
  /**
   * Report a transport failure from outside wrap (e.g. axios interceptor for
   * non-command GETs). Does not enqueue; only advances degraded/down.
   */
  reportTransportFailure(error, requestTimeoutMs) {
    if (error != null && !isTransportDisconnect({ error, requestTimeoutMs })) {
      return;
    }
    this.onDisconnect();
  }
  /** Report successful reachability (command or health). */
  reportReachable() {
    this.onRecovered();
  }
  /**
   * Wrap a one-shot transport call with retry queue on disconnect.
   */
  async wrap(execute, options) {
    const skip = options.skipQueue === true || options.isNonCritical === true || options.signal?.aborted === true;
    try {
      const result = await execute();
      this.onRecovered();
      return result;
    } catch (err) {
      if (skip || !isTransportDisconnect({
        error: err,
        requestTimeoutMs: options.requestTimeoutMs
      })) {
        throw err;
      }
      this.onDisconnect();
      if (skip) throw err;
      return this.enqueueRetry(execute, options, err);
    }
  }
  destroy() {
    this.stopProbe();
    const pending = [...this.queued];
    this.queued = [];
    for (const q of pending) {
      q.reject(Object.assign(new Error("Connectivity controller destroyed"), {
        isBackendDown: true
      }));
    }
    this.listeners.clear();
  }
  emit() {
    const snap = this.getSnapshot();
    for (const l of this.listeners) {
      try {
        l(snap);
      } catch {
      }
    }
  }
  isAuth() {
    return this.opts.isAuthenticated?.() === true;
  }
  downThresholdMs() {
    return this.isAuth() ? this.opts.downAfterMsAuthenticated : this.opts.downAfterMsAnonymous;
  }
  setState(next) {
    if (this.state === next) return;
    const prev = this.state;
    this.state = next;
    if (next === "down" && prev !== "down") {
      this.opts.onDownChange?.(true);
    } else if (next !== "down" && prev === "down") {
      this.opts.onDownChange?.(false);
    }
    this.emit();
  }
  onDisconnect() {
    const now = this.now();
    this.disconnectCount += 1;
    this.consecutiveFailures += 1;
    this.lastDisconnectAt = now;
    if (this.firstUnreachableAt == null) this.firstUnreachableAt = now;
    if (this.state === "ok") {
      this.setState("degraded");
    } else {
      this.emit();
    }
    this.maybePromoteDown();
    this.startProbe();
  }
  onRecovered() {
    if (this.state === "ok" && this.queued.length === 0) {
      this.consecutiveFailures = 0;
      return;
    }
    const wasDown = this.state === "down";
    this.consecutiveFailures = 0;
    this.firstUnreachableAt = null;
    this.lastRecoveredAt = this.now();
    this.stopProbe();
    this.setState("ok");
    if (wasDown) {
      this.logger.info?.("region reachable again");
    }
    void this.flushQueueImmediate();
  }
  maybePromoteDown() {
    if (this.state === "down") return;
    const first = this.firstUnreachableAt;
    if (first == null) return;
    const elapsed = this.now() - first;
    if (elapsed >= this.downThresholdMs()) {
      this.setState("down");
      this.logger.warn?.("region unreachable \u2014 overlay", {
        elapsedMs: elapsed,
        authenticated: this.isAuth()
      });
    }
  }
  startProbe() {
    if (this.probeTimer || !this.opts.healthProbe) return;
    this.probeTimer = setInterval(() => {
      void this.runProbe();
    }, this.opts.probeIntervalMs);
    void this.runProbe();
  }
  stopProbe() {
    if (this.probeTimer) {
      clearInterval(this.probeTimer);
      this.probeTimer = null;
    }
  }
  async runProbe() {
    if (!this.opts.healthProbe || this.probing) return;
    if (this.state === "ok") return;
    this.probing = true;
    try {
      await this.opts.healthProbe();
      this.onRecovered();
    } catch (err) {
      if (isTransportDisconnect({ error: err, requestTimeoutMs: 5e3 })) {
        this.consecutiveFailures += 1;
        this.maybePromoteDown();
        this.emit();
      } else {
        this.onRecovered();
      }
    } finally {
      this.probing = false;
    }
  }
  enqueueRetry(execute, options, firstError) {
    const isRead = options.isRead !== void 0 ? options.isRead : isLikelyReadCommand(options.command);
    const coalesceKey = isRead ? `${options.command}::${stablePayloadKey(options.payload)}` : null;
    if (coalesceKey) {
      const existing = this.queued.find((q) => q.coalesceKey === coalesceKey);
      if (existing) {
        return new Promise((resolve, reject) => {
          const prevResolve = existing.resolve;
          const prevReject = existing.reject;
          existing.resolve = (v) => {
            prevResolve(v);
            resolve(v);
          };
          existing.reject = (e) => {
            prevReject(e);
            reject(e);
          };
        });
      }
    }
    const delays = computeRetryDelaysMs({
      maxAttempts: this.opts.maxAttempts,
      windowMs: this.opts.retryWindowMs,
      jitterFactor: this.opts.random ? void 0 : 0,
      random: this.opts.random ?? (() => 0.5)
    });
    return new Promise((resolve, reject) => {
      const entry = {
        id: `q_${++entrySeq}`,
        command: options.command,
        coalesceKey,
        enqueuedAt: this.now(),
        attemptsLeft: this.opts.maxAttempts - 1,
        run: execute,
        resolve,
        reject,
        signal: options.signal,
        requestTimeoutMs: options.requestTimeoutMs
      };
      this.queued.push(entry);
      this.queuedPeak = Math.max(this.queuedPeak, this.queued.length);
      this.emit();
      void this.processEntry(entry, delays, firstError);
    });
  }
  removeEntry(id) {
    this.queued = this.queued.filter((q) => q.id !== id);
    this.emit();
  }
  async processEntry(entry, delays, _firstError) {
    let delayIdx = 0;
    while (entry.attemptsLeft > 0) {
      if (entry.signal?.aborted) {
        this.removeEntry(entry.id);
        entry.reject(
          Object.assign(new Error("Aborted"), { name: "AbortError", code: "TIMEOUT" })
        );
        return;
      }
      const delay = delays[delayIdx] ?? delays[delays.length - 1] ?? 3333;
      delayIdx += 1;
      try {
        await this.sleep(delay, entry.signal);
      } catch (abortErr) {
        this.removeEntry(entry.id);
        entry.reject(abortErr);
        return;
      }
      try {
        const result = await entry.run();
        this.removeEntry(entry.id);
        this.onRecovered();
        entry.resolve(result);
        return;
      } catch (err) {
        entry.attemptsLeft -= 1;
        if (!isTransportDisconnect({
          error: err,
          requestTimeoutMs: entry.requestTimeoutMs
        })) {
          this.removeEntry(entry.id);
          entry.reject(err);
          return;
        }
        this.onDisconnect();
        if (entry.attemptsLeft <= 0) {
          this.removeEntry(entry.id);
          if (!this.isAuth() && this.state !== "down") {
            this.setState("down");
          }
          entry.reject(
            Object.assign(
              err instanceof Error ? err : new Error(String(err)),
              { isBackendDown: true }
            )
          );
          return;
        }
      }
    }
  }
  async flushQueueImmediate() {
    const pending = [...this.queued];
    for (const entry of pending) {
      if (!this.queued.find((q) => q.id === entry.id)) continue;
      try {
        const result = await entry.run();
        this.removeEntry(entry.id);
        entry.resolve(result);
      } catch (err) {
        if (isTransportDisconnect({
          error: err,
          requestTimeoutMs: entry.requestTimeoutMs
        })) {
          this.onDisconnect();
          continue;
        }
        this.removeEntry(entry.id);
        entry.reject(err);
      }
    }
  }
};
function formatConnectivityTooltip(snap) {
  const parts = [];
  if (snap.queueVisible && snap.queuedCount > 0) {
    parts.push(
      `${snap.queuedCount} command${snap.queuedCount === 1 ? "" : "s"} waiting`
    );
  }
  if (snap.disconnectCount > 0) {
    parts.push(
      `${snap.disconnectCount} disconnect${snap.disconnectCount === 1 ? "" : "s"} this session`
    );
  }
  if (snap.state === "degraded") parts.push("reconnecting\u2026");
  if (snap.state === "down") parts.push("service unavailable");
  return parts.join(" \xB7 ") || "AI workloads";
}

exports.BearerTokenProvider = BearerTokenProvider;
exports.CommandConnectivityController = CommandConnectivityController;
exports.CountryRegionResolver = CountryRegionResolver;
exports.DEFAULT_COMMAND_REDUNDANCY = DEFAULT_COMMAND_REDUNDANCY;
exports.DEFAULT_MAX_ATTEMPTS = DEFAULT_MAX_ATTEMPTS;
exports.DEFAULT_RETRY_WINDOW_MS = DEFAULT_RETRY_WINDOW_MS;
exports.DiscoveryNamespace = DiscoveryNamespace;
exports.ElevationRequiredError = ElevationRequiredError;
exports.FieldClaimValidationError = FieldClaimValidationError;
exports.GatewayRegionResolver = GatewayRegionResolver;
exports.GrantNamespace = GrantNamespace;
exports.HealthPinger = HealthPinger;
exports.IDEMPOTENCY_HEADER = IDEMPOTENCY_HEADER;
exports.IDEMPOTENCY_HEADER_ALT = IDEMPOTENCY_HEADER_ALT;
exports.ID_TOKEN_CLOCK_SKEW_SECONDS = ID_TOKEN_CLOCK_SKEW_SECONDS;
exports.JwksCache = JwksCache;
exports.LongRunningNamespace = LongRunningNamespace;
exports.MCP_PROTOCOL_VERSION = MCP_PROTOCOL_VERSION;
exports.NEXUS_BROWSER_ALLOW_PREFIXES = NEXUS_BROWSER_ALLOW_PREFIXES;
exports.NEXUS_BROWSER_DENY_EXACT = NEXUS_BROWSER_DENY_EXACT;
exports.NEXUS_BROWSER_DENY_PREFIXES = NEXUS_BROWSER_DENY_PREFIXES;
exports.NEXUS_OAUTH_STATE_TTL_MS = NEXUS_OAUTH_STATE_TTL_MS;
exports.NEXUS_SESSION_EXPIRY_SKEW_MS = NEXUS_SESSION_EXPIRY_SKEW_MS;
exports.NexusBrowserSession = NexusBrowserSession;
exports.NexusClient = NexusClient;
exports.OrgAdminNamespace = OrgAdminNamespace;
exports.PermissionBatchValidationError = PermissionBatchValidationError;
exports.PermissionsNamespace = PermissionsNamespace;
exports.PrivacyCommandError = PrivacyCommandError;
exports.PrivacyRequestsNamespace = PrivacyRequestsNamespace;
exports.RouteMonitor = RouteMonitor;
exports.RoutedTransport = RoutedTransport;
exports.SDK_VERSION = SDK_VERSION;
exports.SHORT_TIMEOUT_DISCONNECT_MS = SHORT_TIMEOUT_DISCONNECT_MS;
exports.StaticRegionIndex = StaticRegionIndex;
exports.StaticTokenProvider = StaticTokenProvider;
exports.SubjectFieldsNamespace = SubjectFieldsNamespace;
exports.SubjectNamespace = SubjectNamespace;
exports.SubscriptionsNamespace = SubscriptionsNamespace;
exports.accessExpiresAtFromClaims = accessExpiresAtFromClaims;
exports.accessTokenNeedsRefresh = accessTokenNeedsRefresh;
exports.accessTokenStillValid = accessTokenStillValid;
exports.applySdkHeaders = applySdkHeaders;
exports.blocksApproval = blocksApproval;
exports.buildAuthorizeUrl = buildAuthorizeUrl;
exports.buildSessionView = buildSessionView;
exports.canonicalJson = canonicalJson;
exports.canonicalRouteUrl = canonicalRouteUrl;
exports.catalogHash = catalogHash;
exports.classifyCommandRequest = classifyCommandRequest;
exports.classifyNexusProbe = classifyNexusProbe;
exports.classifyTokenError = classifyTokenError;
exports.computeRetryDelaysMs = computeRetryDelaysMs;
exports.createAppManifest = createAppManifest;
exports.createBrowserCommandAllowlist = createBrowserCommandAllowlist;
exports.createClientConfigStore = createClientConfigStore;
exports.createCustomBrain = createCustomBrain;
exports.createFallbackChat = createFallbackChat;
exports.createIdempotencyKey = createIdempotencyKey;
exports.createMcpServer = createMcpServer;
exports.createNexusEventBus = createNexusEventBus;
exports.createNexusSessionManager = createNexusSessionManager;
exports.createRequestId = createRequestId;
exports.decodeAppTokenClaims = decodeAppTokenClaims;
exports.defaultKindWeight = defaultKindWeight;
exports.deriveIdentityLevel = deriveIdentityLevel;
exports.diffAppManifest = diffAppManifest;
exports.disabledNativeCommands = disabledNativeCommands;
exports.exchangeAuthorizationCode = exchangeAuthorizationCode;
exports.exposedTools = exposedTools;
exports.fallbackSelected = fallbackSelected;
exports.fetchDiscovery = fetchDiscovery;
exports.fetchUserInfo = fetchUserInfo;
exports.formatConnectivityTooltip = formatConnectivityTooltip;
exports.generateOAuthState = generateOAuthState;
exports.generatePkce = generatePkce;
exports.grantedCommandsFromList = grantedCommandsFromList;
exports.hasIdempotencyHeader = hasIdempotencyHeader;
exports.introspectToken = introspectToken;
exports.isAcceptedResult = isAcceptedResult;
exports.isCatalogField = isCatalogField;
exports.isLikelyReadCommand = isLikelyReadCommand;
exports.isToolExposed = isToolExposed;
exports.isTransportDisconnect = isTransportDisconnect;
exports.isTransportDisconnectFromAxios = isTransportDisconnectFromAxios;
exports.kindWeightFromPriority = kindWeightFromPriority;
exports.mapDataAccessApprovalError = mapDataAccessApprovalError;
exports.mapHttpStatusToCode = mapHttpStatusToCode;
exports.mapPermissionElevationError = mapPermissionElevationError;
exports.mcpErrorResult = mcpErrorResult;
exports.mcpJsonResult = mcpJsonResult;
exports.mdnsEndpointToLanCandidate = mdnsEndpointToLanCandidate;
exports.mergeConfig = mergeConfig;
exports.mergeLanMdnsCandidates = mergeLanMdnsCandidates;
exports.missingPermissions = missingPermissions;
exports.nexusErrorMessage = nexusErrorMessage;
exports.nexusGrantRequired = nexusGrantRequired;
exports.nexusOfflineCode = nexusOfflineCode;
exports.normalizeCandidate = normalizeCandidate;
exports.normalizeFieldRequest = normalizeFieldRequest;
exports.normalizePermissionBatch = normalizePermissionBatch;
exports.parseAnxNodeHealth = parseAnxNodeHealth;
exports.parsePermissionRequestReturn = parsePermissionRequestReturn;
exports.parseRegionRoutes = parseRegionRoutes;
exports.pendingRequirements = pendingRequirements;
exports.pickBestRoute = pickBestRoute;
exports.pickRedundantRoutes = pickRedundantRoutes;
exports.probeNexusAvailability = probeNexusAvailability;
exports.readNexusBrowserSessionMetrics = readNexusBrowserSessionMetrics;
exports.redactForLog = redactForLog;
exports.refreshAccessToken = refreshAccessToken;
exports.requirementAction = requirementAction;
exports.resetNexusBrowserSessionMetrics = resetNexusBrowserSessionMetrics;
exports.resolveRoutes = resolveRoutes;
exports.revokeToken = revokeToken;
exports.safeReturnTo = safeReturnTo;
exports.scoreRoute = scoreRoute;
exports.sdkAppHeaderValue = sdkAppHeaderValue;
exports.sdkClientHeaderValue = sdkClientHeaderValue;
exports.sleepMs = sleepMs;
exports.takeOAuthState = takeOAuthState;
exports.tokenError = tokenError;
exports.verifyAttestation = verifyAttestation;
exports.writeOAuthState = writeOAuthState;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map