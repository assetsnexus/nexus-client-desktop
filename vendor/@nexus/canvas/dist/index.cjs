'use strict';

// src/paths.ts
var CANVAS_SUFFIX = ".canvas.md";
var SEPARATORS = /[^a-z0-9-]+/g;
function slugCanvasName(name) {
  const slug = String(name ?? "").trim().toLowerCase().replace(/\.canvas\.md$/i, "").replace(SEPARATORS, "-").replace(/^-+|-+$/g, "").slice(0, 80);
  return slug || "canvas";
}
function canvasFileName(name) {
  return `${slugCanvasName(name)}${CANVAS_SUFFIX}`;
}
function isCanvasName(name) {
  return /\.canvas\.md$/i.test(String(name ?? "").trim());
}
function canvasKindFromName(_name, isFolder = false) {
  return isFolder ? "mini-app" : "markdown";
}
function canvasLabel(name) {
  return String(name ?? "").trim().replace(/\.canvas\.md$/i, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
}
function normalizeFolder(base) {
  let value = String(base ?? "").trim();
  if (!value) return "";
  if (!value.startsWith("/")) value = `/${value}`;
  return value.replace(/\/+$/, "");
}
function defaultCanvasPath(input) {
  const file = canvasFileName(input.name);
  const customBase = normalizeFolder(input.basePath ?? "");
  if (customBase) return `${customBase}/${file}`;
  if (input.bucketScope === "private") return `/nexus/canvas/${file}`;
  const visibility = input.visibility ?? "member";
  if (visibility === "org") return `/nexus/org/canvas/${file}`;
  const memberId = String(input.memberId ?? "").trim();
  return memberId ? `/nexus/org_members/${memberId}/canvas/${file}` : `/nexus/org_members/canvas/${file}`;
}

// src/manifest.ts
var COMMAND_PATTERN = /^anx\.[a-z0-9][a-z0-9.*-]*$/i;
var METHOD_PATTERN = /^[A-Za-z]+$/;
var RELATIVE_PATH = /^(?!\/)(?!.*\.\.)[A-Za-z0-9._/-]+$/;
var MAX_COMMANDS = 64;
var MAX_HTTP = 16;
var MAX_EVENTS = 16;
var MAX_LIBS = 16;
var MAX_APPS = 16;
var TOOL_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]*$/;
var MAX_TEXT = 2e3;
function str(value) {
  return typeof value === "string" && value.trim() ? value.trim() : void 0;
}
function record(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}
function normalizeOrigin(raw) {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return parsed.origin;
  } catch {
    return null;
  }
}
function stringList(value, field, errors, opts = {}) {
  if (value === void 0) return [];
  if (!Array.isArray(value)) {
    errors.push(`${field} must be an array`);
    return [];
  }
  const out = [];
  for (let index = 0; index < value.length; index += 1) {
    const entry = str(value[index]);
    if (!entry) {
      errors.push(`${field}[${index}] must be a non-empty string`);
      continue;
    }
    if (opts.pattern && !opts.pattern.test(entry)) {
      errors.push(`${field}[${index}] has an invalid format`);
      continue;
    }
    const normalized = opts.normalize ? opts.normalize(entry) : entry;
    if (!normalized) {
      errors.push(`${field}[${index}] is invalid`);
      continue;
    }
    if (!out.includes(normalized)) out.push(normalized);
  }
  if (opts.max && out.length > opts.max) {
    errors.push(`${field} must have at most ${opts.max} entries`);
  }
  return out;
}
function appDependency(raw, field, errors) {
  const rec = record(raw);
  if (!rec) {
    errors.push(`${field} must be an object`);
    return null;
  }
  const clientId = str(rec.clientId);
  if (!clientId) {
    errors.push(`${field}.clientId is required`);
    return null;
  }
  let tools;
  if (rec.tools === "all") tools = "all";
  else if (rec.tools !== void 0) {
    const list3 = stringList(rec.tools, `${field}.tools`, errors, {
      pattern: TOOL_PATTERN,
      max: 128
    });
    if (list3.length) tools = list3;
  }
  const capabilities = stringList(rec.capabilities, `${field}.capabilities`, errors, {
    max: 32
  });
  return {
    clientId,
    ...tools ? { tools } : {},
    ...capabilities.length ? { capabilities } : {},
    ...str(rec.reason) ? { reason: str(rec.reason) } : {}
  };
}
function appList(raw, field, errors) {
  if (raw === void 0) return null;
  if (!Array.isArray(raw)) {
    errors.push(`${field} must be an array`);
    return null;
  }
  if (raw.length > MAX_APPS) errors.push(`${field} must have at most ${MAX_APPS} entries`);
  const out = [];
  raw.slice(0, MAX_APPS).forEach((entry, index) => {
    const dep = appDependency(entry, `${field}[${index}]`, errors);
    if (dep) out.push(dep);
  });
  return out.length ? out : null;
}
function parseApps(raw, errors) {
  if (raw === void 0) return null;
  const rec = record(raw);
  if (!rec) {
    errors.push("permissions.apps must be an object");
    return null;
  }
  const required = appList(rec.required, "permissions.apps.required", errors) ?? void 0;
  const optional = appList(rec.optional, "permissions.apps.optional", errors) ?? void 0;
  if (!required && !optional) return null;
  return {
    ...required ? { required } : {},
    ...optional ? { optional } : {}
  };
}
function parseCanvasManifest(raw) {
  const errors = [];
  const rec = record(raw);
  if (!rec) return { ok: false, errors: ["manifest must be an object"] };
  if (rec.version !== 1) errors.push("version must be 1");
  const name = str(rec.name);
  if (!name) errors.push("name is required");
  else if (name.length > 120) errors.push("name must be 120 characters or fewer");
  const description = str(rec.description);
  if (description && description.length > MAX_TEXT) {
    errors.push(`description must be ${MAX_TEXT} characters or fewer`);
  }
  const entry = str(rec.entry);
  if (entry && !RELATIVE_PATH.test(entry)) {
    errors.push("entry must be a relative path inside the canvas folder");
  }
  const ui = record(rec.ui);
  const width = ui && typeof ui.width === "number" && Number.isFinite(ui.width) ? ui.width : void 0;
  const height = ui && typeof ui.height === "number" && Number.isFinite(ui.height) ? ui.height : void 0;
  const showDataDisclosure = ui && typeof ui.showDataDisclosure === "boolean" ? ui.showDataDisclosure : void 0;
  const permissions = record(rec.permissions) ?? {};
  const commandsRec = record(permissions.commands) ?? {};
  const requiredCommands = stringList(
    commandsRec.required,
    "permissions.commands.required",
    errors,
    { pattern: COMMAND_PATTERN, max: MAX_COMMANDS }
  );
  const optionalCommands = stringList(
    commandsRec.optional,
    "permissions.commands.optional",
    errors,
    { pattern: COMMAND_PATTERN, max: MAX_COMMANDS }
  );
  for (const command of optionalCommands) {
    if (requiredCommands.includes(command)) {
      errors.push(`permissions.commands.optional contains ${command} which is already required`);
    }
  }
  const http = [];
  if (permissions.http !== void 0) {
    if (!Array.isArray(permissions.http)) {
      errors.push("permissions.http must be an array");
    } else {
      if (permissions.http.length > MAX_HTTP) {
        errors.push(`permissions.http must have at most ${MAX_HTTP} entries`);
      }
      permissions.http.slice(0, MAX_HTTP).forEach((entryRaw, index) => {
        const entryRec = record(entryRaw);
        const field = `permissions.http[${index}]`;
        const originRaw = str(entryRec?.origin);
        const origin = originRaw ? normalizeOrigin(originRaw) : null;
        if (!origin) {
          errors.push(`${field}.origin must be an absolute http(s) origin`);
          return;
        }
        const methods = stringList(entryRec?.methods, `${field}.methods`, errors, {
          pattern: METHOD_PATTERN,
          max: 8,
          normalize: (method) => method.toUpperCase()
        });
        http.push({
          origin,
          methods: methods.length ? methods : ["GET"],
          ...str(entryRec?.reason) ? { reason: str(entryRec?.reason) } : {}
        });
      });
    }
  }
  const clientEvents = [];
  if (permissions.clientEvents !== void 0) {
    if (!Array.isArray(permissions.clientEvents)) {
      errors.push("permissions.clientEvents must be an array");
    } else {
      if (permissions.clientEvents.length > MAX_EVENTS) {
        errors.push(`permissions.clientEvents must have at most ${MAX_EVENTS} entries`);
      }
      permissions.clientEvents.slice(0, MAX_EVENTS).forEach((entryRaw, index) => {
        const entryRec = record(entryRaw);
        const type = str(entryRec?.type);
        if (!type) errors.push(`permissions.clientEvents[${index}].type is required`);
        else {
          clientEvents.push({
            type,
            ...str(entryRec?.reason) ? { reason: str(entryRec?.reason) } : {}
          });
        }
      });
    }
  }
  const libs = [];
  if (permissions.libs !== void 0) {
    if (!Array.isArray(permissions.libs)) {
      errors.push("permissions.libs must be an array");
    } else {
      if (permissions.libs.length > MAX_LIBS) {
        errors.push(`permissions.libs must have at most ${MAX_LIBS} entries`);
      }
      permissions.libs.slice(0, MAX_LIBS).forEach((entryRaw, index) => {
        const entryRec = record(entryRaw);
        const field = `permissions.libs[${index}]`;
        const url = str(entryRec?.url);
        if (!url || !normalizeOrigin(url)) {
          errors.push(`${field}.url must be an absolute http(s) URL`);
          return;
        }
        const kindRaw = str(entryRec?.kind);
        libs.push({
          url,
          ...str(entryRec?.name) ? { name: str(entryRec?.name) } : {},
          ...str(entryRec?.integrity) ? { integrity: str(entryRec?.integrity) } : {},
          ...kindRaw === "script" || kindRaw === "style" ? { kind: kindRaw } : {}
        });
      });
    }
  }
  if (errors.length) return { ok: false, errors };
  const apps = parseApps(permissions.apps, errors);
  if (errors.length) return { ok: false, errors };
  const manifest = {
    version: 1,
    name,
    ...description ? { description } : {},
    ...entry ? { entry } : {},
    ...width !== void 0 || height !== void 0 || showDataDisclosure !== void 0 ? {
      ui: {
        ...width !== void 0 ? { width } : {},
        ...height !== void 0 ? { height } : {},
        ...showDataDisclosure !== void 0 ? { showDataDisclosure } : {}
      }
    } : {},
    ...Object.keys(permissions).length ? {
      permissions: {
        ...requiredCommands.length || optionalCommands.length ? {
          commands: {
            ...requiredCommands.length ? { required: requiredCommands } : {},
            ...optionalCommands.length ? { optional: optionalCommands } : {}
          }
        } : {},
        ...http.length ? { http } : {},
        ...clientEvents.length ? { clientEvents } : {},
        ...libs.length ? { libs } : {},
        ...apps ? { apps } : {}
      }
    } : {}
  };
  return { ok: true, manifest };
}
function describeCanvasPermissions(manifest) {
  return {
    requiredCommands: [...manifest.permissions?.commands?.required ?? []],
    optionalCommands: [...manifest.permissions?.commands?.optional ?? []],
    http: (manifest.permissions?.http ?? []).map((row) => ({
      origin: row.origin,
      methods: row.methods ?? ["GET"],
      ...row.reason ? { reason: row.reason } : {}
    })),
    clientEvents: (manifest.permissions?.clientEvents ?? []).map((row) => row.type),
    libs: [...manifest.permissions?.libs ?? []],
    apps: {
      required: [...manifest.permissions?.apps?.required ?? []],
      optional: [...manifest.permissions?.apps?.optional ?? []]
    }
  };
}
function matchesTool(patterns, tool) {
  return patterns.some((pattern) => {
    if (pattern === tool) return true;
    return pattern.endsWith("*") && tool.startsWith(pattern.slice(0, -1));
  });
}
function validateCanvasAppDependencies(manifest, installed) {
  const byId = new Map(installed.map((app) => [app.clientId, app]));
  const dependencies = [
    ...manifest.permissions?.apps?.required ?? [],
    ...manifest.permissions?.apps?.optional ?? []
  ];
  const gaps = [];
  for (const dep of dependencies) {
    const app = byId.get(dep.clientId);
    const name = app?.name || dep.clientId;
    if (!app) {
      gaps.push({
        clientId: dep.clientId,
        kind: "app",
        message: `Nexus app ${name} is not installed for this identity`
      });
      continue;
    }
    if (dep.tools && dep.tools !== "all" && app.toolExposure !== "all") {
      for (const tool of dep.tools) {
        if (!matchesTool(app.tools ?? [], tool)) {
          gaps.push({
            clientId: dep.clientId,
            kind: "tool",
            name: app.name,
            message: `${name} does not expose ${tool}`
          });
        }
      }
    }
    for (const capability of dep.capabilities ?? []) {
      if (!(app.capabilities ?? []).includes(capability)) {
        gaps.push({
          clientId: dep.clientId,
          kind: "capability",
          name: app.name,
          message: `${name} does not declare the ${capability} capability`
        });
      }
    }
  }
  return { ok: gaps.length === 0, gaps };
}
function matchesPattern(pattern, command) {
  if (pattern === command) return true;
  if (!pattern.endsWith("*")) return false;
  return command.startsWith(pattern.slice(0, -1));
}
function isCommandAllowed(manifest, command, grantedOptional = []) {
  const required = manifest.permissions?.commands?.required ?? [];
  if (required.some((pattern) => matchesPattern(pattern, command))) return true;
  const optional = manifest.permissions?.commands?.optional ?? [];
  const granted = new Set(grantedOptional);
  return optional.some(
    (pattern) => granted.has(pattern) && matchesPattern(pattern, command)
  );
}
function isHttpAllowed(manifest, url, method = "GET") {
  let origin = null;
  try {
    origin = new URL(url).origin;
  } catch {
    return false;
  }
  const upper = String(method ?? "GET").toUpperCase();
  return (manifest.permissions?.http ?? []).some(
    (row) => row.origin === origin && (row.methods ?? ["GET"]).map((m) => m.toUpperCase()).includes(upper)
  );
}
function isClientEventAllowed(manifest, type) {
  return (manifest.permissions?.clientEvents ?? []).some((row) => row.type === type);
}

// src/sandbox.ts
function buildCanvasCsp(manifest) {
  const libOrigins = /* @__PURE__ */ new Set();
  for (const lib of manifest.permissions?.libs ?? []) {
    try {
      libOrigins.add(new URL(lib.url).origin);
    } catch {
    }
  }
  const origins = [...libOrigins].join(" ");
  const withOrigins = (base) => origins ? `${base} ${origins}` : base;
  return [
    "default-src 'none'",
    withOrigins("script-src 'unsafe-inline'"),
    withOrigins("style-src 'unsafe-inline'"),
    withOrigins("img-src data: blob:"),
    withOrigins("font-src data:"),
    withOrigins("media-src data: blob:"),
    "connect-src 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "form-action 'none'",
    "base-uri 'none'"
  ].join("; ");
}
var BRIDGE_SOURCE = "nexus-canvas";
var HOST_SOURCE = "nexus-canvas-host";
function serializeForScript(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
function bridgeScript(manifest) {
  return `
(function () {
  var SOURCE = ${serializeForScript(BRIDGE_SOURCE)};
  var HOST = ${serializeForScript(HOST_SOURCE)};
  var pending = new Map();
  var seq = 0;
  function post(type, payload) {
    var msg = { source: SOURCE, type: type };
    if (payload) for (var k in payload) msg[k] = payload[k];
    window.parent.postMessage(msg, '*');
  }
  function safeString(value) {
    try {
      if (typeof value === 'string') return value;
      if (value instanceof Error) return value.message;
      return JSON.stringify(value);
    } catch (e) {
      return String(value);
    }
  }
  window.addEventListener('error', function (event) {
    post('error', {
      kind: 'error',
      message: safeString(event.message),
      stack: event.error && event.error.stack,
      source: (event.filename || '') + ':' + (event.lineno || 0) + ':' + (event.colno || 0)
    });
  });
  window.addEventListener('unhandledrejection', function (event) {
    var reason = event.reason;
    post('error', {
      kind: 'unhandledrejection',
      message: safeString(reason && reason.message ? reason.message : reason),
      stack: reason && reason.stack
    });
  });
  var __canvasConsoleError = console.error.bind(console);
  console.error = function () {
    try {
      post('error', {
        kind: 'console',
        message: Array.prototype.map.call(arguments, safeString).join(' ')
      });
    } catch (e) { /* never break the canvas' own logging */ }
    return __canvasConsoleError.apply(null, arguments);
  };
  function request(type, payload) {
    return new Promise(function (resolve, reject) {
      var requestId = type + '-' + Date.now() + '-' + (++seq);
      pending.set(requestId, { resolve: resolve, reject: reject });
      post(type, Object.assign({}, payload, { requestId: requestId }));
      setTimeout(function () {
        if (!pending.has(requestId)) return;
        pending.delete(requestId);
        reject(new Error('Canvas ' + type + ' timed out'));
      }, 120000);
    });
  }
  window.addEventListener('message', function (event) {
    if (event.source !== window.parent) return;
    var data = event.data;
    if (!data || data.source !== HOST) return;
    if (data.type === 'command-result' || data.type === 'http-result') {
      var entry = pending.get(data.requestId);
      if (!entry) return;
      pending.delete(data.requestId);
      if (data.ok) entry.resolve(data.data);
      else entry.reject(new Error(data.error || 'Canvas request failed'));
      return;
    }
    if (data.type === 'reload') {
      window.dispatchEvent(new CustomEvent('nexus-canvas-reload', { detail: { revisionNo: data.revisionNo } }));
    }
  });
  window.nexusCanvas = {
    manifest: ${serializeForScript(manifest)},
    command: function (command, payload) {
      return request('command', { command: command, payload: payload || {} });
    },
    http: function (url, options) {
      options = options || {};
      return request('http', {
        url: url,
        method: options.method || 'GET',
        headers: options.headers || {},
        body: options.body
      });
    },
    emit: function (eventType, payload) {
      post('event', { eventType: eventType, payload: payload || {} });
    },
    onReload: function (callback) {
      var handler = function (event) { callback(event.detail ? event.detail.revisionNo : undefined); };
      window.addEventListener('nexus-canvas-reload', handler);
      return function () { window.removeEventListener('nexus-canvas-reload', handler); };
    }
  };
  post('ready', {});
})();
`.trim();
}
function cspMeta(manifest) {
  const content = buildCanvasCsp(manifest).replace(/"/g, "&quot;");
  return `<meta http-equiv="Content-Security-Policy" content="${content}">`;
}
function injectIntoHead(documentHtml, head) {
  const headOpen = /<head[\s>]/i.exec(documentHtml);
  if (headOpen) {
    const index = headOpen.index + headOpen[0].length;
    return `${documentHtml.slice(0, index)}${head}${documentHtml.slice(index)}`;
  }
  const htmlOpen = /<html[\s>]/i.exec(documentHtml);
  if (htmlOpen) {
    const index = htmlOpen.index + htmlOpen[0].length;
    return `${documentHtml.slice(0, index)}<head>${head}</head>${documentHtml.slice(index)}`;
  }
  const doctype = /<!doctype[^>]*>/i.exec(documentHtml);
  if (doctype) {
    const index = doctype.index + doctype[0].length;
    return `${documentHtml.slice(0, index)}<head>${head}</head>${documentHtml.slice(index)}`;
  }
  return `<head>${head}</head>${documentHtml}`;
}
function buildCanvasSrcdoc(manifest, files = {}) {
  const head = `${cspMeta(manifest)}<script>${bridgeScript(manifest)}</script>`;
  const html = files.html;
  if (html && html.trim()) {
    if (/<html[\s>]|<!doctype/i.test(html)) {
      return injectIntoHead(html, head);
    }
    return `<!doctype html><html><head><meta charset="utf-8">${head}<style>${files.css ?? ""}</style></head><body>${html}<script>${files.js ?? ""}</script></body></html>`;
  }
  return `<!doctype html><html><head><meta charset="utf-8">${head}<style>${files.css ?? ""}</style></head><body><main id="canvas-root"></main><script>${files.js ?? ""}</script></body></html>`;
}

// src/bridge.ts
function record2(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}
function stringRecord(value) {
  const rec = record2(value);
  if (!rec) return void 0;
  const out = {};
  for (const [key, entry] of Object.entries(rec)) {
    if (typeof entry === "string") out[key] = entry;
  }
  return out;
}
function errorText(error) {
  return error instanceof Error ? error.message : String(error ?? "Canvas request failed");
}
function createCanvasHostBridge(options) {
  const { manifest, host, target } = options;
  const granted = new Set(options.grantedOptionalCommands ?? []);
  const post = (message) => {
    target?.postMessage({ source: "nexus-canvas-host", ...message }, "*");
  };
  const reply = (requestId, ok, dataOrError) => {
    if (ok) post({ type: "command-result", requestId, ok: true, data: dataOrError });
    else post({ type: "command-result", requestId, ok: false, error: errorText(dataOrError) });
  };
  const httpReply = (requestId, ok, dataOrError) => {
    if (ok) post({ type: "http-result", requestId, ok: true, data: dataOrError });
    else post({ type: "http-result", requestId, ok: false, error: errorText(dataOrError) });
  };
  return {
    async handleMessage(event) {
      if (!target || event.source !== target) return;
      const data = record2(event.data);
      if (!data || data.source !== "nexus-canvas") return;
      const type = typeof data.type === "string" ? data.type : "";
      const requestId = data.requestId;
      if (type === "ready") {
        options.onReady?.();
        return;
      }
      if (type === "error") {
        options.errors?.push({
          kind: "error",
          message: typeof data.message === "string" ? data.message : "Canvas error",
          stack: typeof data.stack === "string" ? data.stack : null,
          source: typeof data.source === "string" ? data.source : null
        });
        return;
      }
      if (type === "command") {
        const command = typeof data.command === "string" ? data.command.trim() : "";
        if (!command) {
          reply(requestId, false, "command is required");
          return;
        }
        if (!isCommandAllowed(manifest, command, granted)) {
          const message = `Command not allowed by the canvas manifest: ${command}`;
          options.errors?.push({ kind: "command", message, requestId: String(requestId ?? "") });
          reply(requestId, false, message);
          return;
        }
        const payload = record2(data.payload) ?? {};
        try {
          reply(requestId, true, await host.command(command, payload));
        } catch (error) {
          options.errors?.push({
            kind: "command",
            message: errorText(error),
            requestId: String(requestId ?? ""),
            context: command
          });
          reply(requestId, false, error);
        }
        return;
      }
      if (type === "http") {
        const url = typeof data.url === "string" ? data.url.trim() : "";
        const method = (typeof data.method === "string" ? data.method : "GET").toUpperCase();
        if (!url) {
          httpReply(requestId, false, "url is required");
          return;
        }
        if (!isHttpAllowed(manifest, url, method)) {
          const message = `HTTP request not allowed by the canvas manifest: ${method} ${url}`;
          options.errors?.push({ kind: "http", message, requestId: String(requestId ?? "") });
          httpReply(requestId, false, message);
          return;
        }
        if (!host.http) {
          httpReply(requestId, false, "This client does not support canvas HTTP requests");
          return;
        }
        try {
          const body = typeof data.body === "string" ? data.body : void 0;
          const result = await host.http({
            url,
            method,
            headers: stringRecord(data.headers),
            body
          });
          httpReply(requestId, true, result);
        } catch (error) {
          options.errors?.push({
            kind: "http",
            message: errorText(error),
            requestId: String(requestId ?? ""),
            context: `${method} ${url}`
          });
          httpReply(requestId, false, error);
        }
        return;
      }
      if (type === "event") {
        const eventType = typeof data.eventType === "string" ? data.eventType.trim() : "";
        if (!eventType) return;
        if (!isClientEventAllowed(manifest, eventType)) return;
        const handler = host.clientEvents?.[eventType];
        if (!handler) return;
        try {
          await handler(record2(data.payload) ?? {});
        } catch (error) {
          options.errors?.push({
            kind: "error",
            message: errorText(error),
            context: `client event ${eventType}`
          });
        }
      }
    },
    reload(revisionNo) {
      post({ type: "reload", revisionNo });
    }
  };
}

// src/errors.ts
var CANVAS_ERROR_LIMIT = 200;
var CanvasErrorCollector = class {
  constructor(limit = CANVAS_ERROR_LIMIT, now = () => /* @__PURE__ */ new Date()) {
    this.limit = limit;
    this.now = now;
    this.entries = [];
    this.nextId = 1;
  }
  push(input) {
    const entry = {
      id: this.nextId++,
      at: this.now().toISOString(),
      kind: input.kind,
      message: String(input.message || "Unknown error").slice(0, 4e3),
      ...input.stack ? { stack: String(input.stack).slice(0, 8e3) } : {},
      ...input.source ? { source: String(input.source).slice(0, 1e3) } : {},
      ...input.requestId ? { requestId: String(input.requestId) } : {},
      ...input.context ? { context: String(input.context).slice(0, 2e3) } : {}
    };
    this.entries.push(entry);
    if (this.entries.length > this.limit) {
      this.entries.splice(0, this.entries.length - this.limit);
    }
    return entry;
  }
  list() {
    return this.entries;
  }
  count() {
    return this.entries.length;
  }
  clear() {
    this.entries.length = 0;
  }
  /** Plain text for the copy button / paste into chat. */
  toText() {
    return this.entries.map((entry) => {
      const head = `[${entry.at}] ${entry.kind}: ${entry.message}`;
      const source = entry.source ? `
  at ${entry.source}` : "";
      const context = entry.context ? `
  context: ${entry.context}` : "";
      const stack = entry.stack ? `
${entry.stack}` : "";
      return `${head}${source}${context}${stack}`;
    }).join("\n\n");
  }
};

// src/api.ts
var CanvasApiError = class extends Error {
  constructor(message, code) {
    super(message);
    this.name = "CanvasApiError";
    this.code = code;
  }
};
function record3(value) {
  return value && typeof value === "object" ? value : null;
}
function text(value) {
  return typeof value === "string" && value.trim() ? value.trim() : void 0;
}
function unwrap(result) {
  const rec = record3(result);
  if (!rec) return {};
  if (rec.ok === false) {
    throw new CanvasApiError(text(rec.message) ?? "The command failed", text(rec.code));
  }
  if (typeof rec.responseCode === "number" && rec.responseCode >= 400) {
    const errors = Array.isArray(rec.errorObjects) ? rec.errorObjects : [];
    const first = record3(errors[0]);
    throw new CanvasApiError(
      text(first?.message) ?? `The command returned ${rec.responseCode}`,
      text(first?.code)
    );
  }
  return record3(rec.data) ?? record3(rec.responseObject) ?? rec;
}
function list(value, key) {
  const rec = record3(value);
  if (Array.isArray(value)) return value;
  if (rec && Array.isArray(rec[key])) return rec[key];
  return [];
}
function base64(textValue) {
  if (typeof btoa === "function") {
    const bytes = new TextEncoder().encode(textValue);
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }
  const NodeBuffer = globalThis.Buffer;
  if (!NodeBuffer) throw new CanvasApiError("No base64 encoder is available");
  return NodeBuffer.from(textValue, "utf8").toString("base64");
}
function byteLength(textValue) {
  return new TextEncoder().encode(textValue).length;
}
async function listCanvasBuckets(command) {
  const body = unwrap(await command.send("anx.storage.workspace.list", {}));
  return list(body, "items").map((row) => {
    const rec = record3(row) ?? {};
    const id = text(rec._id) ?? text(rec.id);
    const name = text(rec.name);
    if (!id || !name) return null;
    const orgId = text(rec.orgId);
    return {
      id,
      name,
      scope: orgId ? "org" : "private",
      ...orgId ? { orgId } : {},
      ...text(rec.ownerUserId) ? { ownerUserId: text(rec.ownerUserId) } : {}
    };
  }).filter((row) => row !== null);
}
async function findFolder(command, workspaceId, parentFolderId, name) {
  const body = unwrap(
    await command.send("anx.storage.workspace.folder.list", {
      workspaceId,
      ...parentFolderId ? { parentFolderId } : {}
    })
  );
  for (const row of list(body, "items")) {
    const rec = record3(row) ?? {};
    if (text(rec.name) === name) return text(rec._id) ?? text(rec.id);
  }
  return void 0;
}
async function ensureFolder(command, workspaceId, parentFolderId, name) {
  const existing = await findFolder(command, workspaceId, parentFolderId, name);
  if (existing) return existing;
  const body = unwrap(
    await command.send("anx.storage.workspace.folder.create", {
      workspaceId,
      name,
      ...parentFolderId ? { parentFolderId } : {}
    })
  );
  const id = text(body._id) ?? text(body.id) ?? text(record3(body.folder)?._id);
  if (!id) throw new CanvasApiError(`Could not create the folder ${name}`);
  return id;
}
async function ensureFolderChain(command, workspaceId, segments) {
  let parentFolderId;
  for (const segment of segments) {
    if (!segment) continue;
    parentFolderId = await ensureFolder(command, workspaceId, parentFolderId, segment);
  }
  return parentFolderId;
}
async function uploadText(command, input) {
  const init = unwrap(
    await command.send("anx.file.upload-init", {
      workspaceId: input.workspaceId,
      ...input.folderId ? { folderId: input.folderId } : {},
      module: "canvas",
      originalName: input.name,
      contentType: input.contentType,
      encryptionTier: input.encryptionTier,
      expectedSize: byteLength(input.content)
    })
  );
  const fileId = text(init.fileId) ?? text(init.id) ?? text(init._id);
  if (!fileId) throw new CanvasApiError(`Could not initialize the upload for ${input.name}`);
  unwrap(
    await command.send("anx.file.upload-complete", {
      fileId,
      base64Data: base64(input.content)
    })
  );
  return fileId;
}
function defaultMarkdown(name, content) {
  if (content && content.trim()) return content;
  return `# ${name}

`;
}
function defaultHtml(input) {
  if (input.html && input.html.trim()) return input.html;
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${input.name}</title>
    <style>${input.css ?? ""}</style>
  </head>
  <body>
    <main id="canvas-root"></main>
    <script>${input.js ?? ""}</script>
  </body>
</html>
`;
}
async function createCanvas(command, input) {
  const template = input.template ?? "markdown";
  const canvasPath = defaultCanvasPath({
    bucketScope: input.bucketScope,
    visibility: input.visibility,
    memberId: input.memberId,
    name: input.name,
    basePath: input.basePath
  });
  const segments = canvasPath.split("/").filter(Boolean);
  const canvasName = segments[segments.length - 1] ?? canvasFileName(input.name);
  const baseSegments = segments.slice(0, -1);
  const encryptionTier = input.encryptionTier ?? (input.bucketScope === "org" && (input.visibility ?? "member") === "org" ? "org" : "user-known");
  const baseFolderId = input.folderId ? input.folderId : await ensureFolderChain(command, input.workspaceId, baseSegments);
  if (template === "markdown") {
    const fileId = await uploadText(command, {
      workspaceId: input.workspaceId,
      folderId: baseFolderId,
      name: canvasName,
      contentType: "text/markdown",
      content: defaultMarkdown(input.name, input.content),
      encryptionTier
    });
    return {
      workspaceId: input.workspaceId,
      canvasPath,
      kind: "markdown",
      ...baseFolderId ? { folderId: baseFolderId } : {},
      fileId,
      fileIds: [fileId]
    };
  }
  const canvasFolderId = await ensureFolder(
    command,
    input.workspaceId,
    baseFolderId,
    canvasName
  );
  const manifest = {
    version: 1,
    name: input.name,
    entry: "index.html",
    permissions: {},
    ...input.manifest ?? {}
  };
  const manifestFileId = await uploadText(command, {
    workspaceId: input.workspaceId,
    folderId: canvasFolderId,
    name: "manifest.json",
    contentType: "application/json",
    content: JSON.stringify(manifest, null, 2),
    encryptionTier
  });
  const entryFileId = await uploadText(command, {
    workspaceId: input.workspaceId,
    folderId: canvasFolderId,
    name: "index.html",
    contentType: "text/html",
    content: defaultHtml(input),
    encryptionTier
  });
  return {
    workspaceId: input.workspaceId,
    canvasPath,
    kind: "mini-app",
    folderId: canvasFolderId,
    fileIds: [manifestFileId, entryFileId]
  };
}

// src/document.ts
function record4(value) {
  return value && typeof value === "object" ? value : null;
}
function text2(value) {
  return typeof value === "string" && value.trim() ? value.trim() : void 0;
}
function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : void 0;
}
function unwrap2(result) {
  const rec = record4(result);
  if (!rec) return {};
  if (rec.ok === false) {
    throw new CanvasApiError(text2(rec.message) ?? "The command failed", text2(rec.code));
  }
  if (typeof rec.responseCode === "number" && rec.responseCode >= 400) {
    const errors = Array.isArray(rec.errorObjects) ? rec.errorObjects : [];
    const first = record4(errors[0]);
    throw new CanvasApiError(
      text2(first?.message) ?? `The command returned ${rec.responseCode}`,
      text2(first?.code)
    );
  }
  return record4(rec.data) ?? record4(rec.responseObject) ?? rec;
}
function list2(value, key) {
  if (Array.isArray(value)) return value;
  const rec = record4(value);
  return rec && Array.isArray(rec[key]) ? rec[key] : [];
}
async function readText(command, fileId) {
  const body = unwrap2(await command.send("anx.storage.file.read-text", { fileId }));
  return {
    content: typeof body.content === "string" ? body.content : "",
    revisionNo: num(body.revisionNo),
    sha256: text2(body.sha256),
    sizeBytes: num(body.sizeBytes) ?? num(body.fullSizeBytes),
    truncated: body.truncated === true
  };
}
async function loadCanvasDocument(command, ref) {
  if (ref.folderId) return loadMiniApp(command, ref);
  if (!ref.fileId) {
    throw new CanvasApiError("A canvas needs a fileId or folderId");
  }
  const read = await readText(command, ref.fileId);
  return {
    kind: "markdown",
    name: ref.name ?? "canvas.md",
    content: read.content,
    truncated: read.truncated,
    file: {
      fileId: ref.fileId,
      name: ref.name ?? "canvas.md",
      contentType: ref.mimeType ?? "text/markdown",
      revisionNo: read.revisionNo,
      sha256: read.sha256,
      sizeBytes: read.sizeBytes
    }
  };
}
var CONVENTIONAL_CSS = ["styles.css", "style.css", "index.css", "app.css"];
var CONVENTIONAL_JS = ["app.js", "script.js", "main.js", "index.js"];
async function loadMiniApp(command, ref) {
  const folderId = ref.folderId;
  if (!ref.workspaceId) throw new CanvasApiError("A mini-app canvas needs its workspaceId");
  const listing = unwrap2(
    await command.send("anx.storage.bucket.list-files", {
      workspaceId: ref.workspaceId,
      folderId,
      limit: 200
    })
  );
  const items = list2(listing, "items");
  const byName = /* @__PURE__ */ new Map();
  for (const item of items) {
    const rec = record4(item) ?? {};
    const fileId = text2(rec._id) ?? text2(rec.id);
    const name = text2(rec.originalName) ?? text2(rec.name);
    if (!fileId || !name) continue;
    byName.set(name.toLowerCase(), {
      fileId,
      meta: {
        fileId,
        name,
        contentType: text2(rec.contentType),
        revisionNo: num(rec.currentRevisionNo),
        sha256: text2(rec.sha256),
        sizeBytes: num(rec.sizeBytes)
      }
    });
  }
  const manifestEntry = byName.get("manifest.json");
  if (!manifestEntry) {
    throw new CanvasApiError("This canvas folder has no manifest.json");
  }
  const manifestRead = await readText(command, manifestEntry.fileId);
  let rawManifest;
  try {
    rawManifest = JSON.parse(manifestRead.content);
  } catch {
    throw new CanvasApiError("manifest.json is not valid JSON");
  }
  const parsed = parseCanvasManifest(rawManifest);
  if (!parsed.ok) {
    throw new CanvasApiError(`Invalid canvas manifest: ${parsed.errors.join("; ")}`);
  }
  const manifest = parsed.manifest;
  const entryName = (manifest.entry ?? "index.html").toLowerCase();
  const readIfPresent = async (name) => {
    const entry = byName.get(name);
    if (!entry) return { content: "", meta: void 0 };
    const read = await readText(command, entry.fileId);
    return {
      content: read.content,
      meta: {
        ...entry.meta,
        revisionNo: read.revisionNo ?? entry.meta.revisionNo,
        sha256: read.sha256 ?? entry.meta.sha256,
        sizeBytes: read.sizeBytes ?? entry.meta.sizeBytes
      }
    };
  };
  const html = await readIfPresent(entryName);
  const cssName = CONVENTIONAL_CSS.find((n) => byName.has(n));
  const jsName = CONVENTIONAL_JS.find((n) => byName.has(n));
  const css = cssName ? await readIfPresent(cssName) : { content: "", meta: void 0 };
  const js = jsName ? await readIfPresent(jsName) : { content: "", meta: void 0 };
  const files = [
    { ...manifestEntry.meta, revisionNo: manifestRead.revisionNo ?? manifestEntry.meta.revisionNo },
    ...html.meta ? [html.meta] : [],
    ...css.meta ? [css.meta] : [],
    ...js.meta ? [js.meta] : []
  ];
  const revisionNo = files.reduce((max, f) => Math.max(max, f.revisionNo ?? 0), 0);
  const fileIds = {};
  for (const [name, entry] of byName) fileIds[name] = entry.fileId;
  return {
    kind: "mini-app",
    name: ref.name ?? manifest.name,
    folderId,
    ...ref.workspaceId ? { workspaceId: ref.workspaceId } : {},
    manifest,
    html: html.content,
    css: css.content,
    js: js.content,
    files,
    fileIds,
    revisionNo
  };
}
function isCanvasRef(ref) {
  return !!ref.folderId || !!ref.name && isCanvasName(ref.name);
}

// src/open.ts
function derivePortalBaseUrl(regionBaseUrl) {
  const raw = (regionBaseUrl ?? "").trim();
  if (!raw) return null;
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase();
  const region = /(?:^|\.)region\.(.+)$/.exec(host);
  if (region) {
    return `${url.protocol}//portal.${region[1]}${url.port ? `:${url.port}` : ""}`;
  }
  if (/^[\d.]+$/.test(host) || host === "localhost" || host === "127.0.0.1") return null;
  const parts = host.split(".");
  if (parts.length > 2 && /^(comhub|api|gateway|region\d*)$/i.test(parts[0])) {
    return `${url.protocol}//portal.${parts.slice(1).join(".")}${url.port ? `:${url.port}` : ""}`;
  }
  return null;
}
function resolvePortalBaseUrl(input) {
  const explicit = (input.portalBaseUrl ?? "").trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  return derivePortalBaseUrl(input.regionBaseUrl);
}
function canvasPortalUrl(target, input) {
  const base = resolvePortalBaseUrl(input);
  if (!base) return null;
  const scope = target.orgId ? "b2b" : "user";
  const workspace = (target.workspaceId ?? "").trim();
  const path = workspace ? `/${scope}/workspaces/${encodeURIComponent(workspace)}` : `/${scope}/storage/overview`;
  const query = new URLSearchParams();
  if (target.fileId) query.set("fileId", target.fileId);
  if (target.folderId) query.set("folderId", target.folderId);
  if (target.name) query.set("name", target.name);
  const suffix = query.toString();
  return `${base}${path}${suffix ? `?${suffix}` : ""}`;
}
async function openCanvas(target, host = {}) {
  if (host.openCanvas) {
    try {
      const handled = await host.openCanvas(target);
      if (handled !== false) return "host";
    } catch {
    }
  }
  const url = canvasPortalUrl(target, {
    portalBaseUrl: host.portalBaseUrl,
    regionBaseUrl: host.regionBaseUrl
  });
  if (!url) return "unavailable";
  try {
    if (host.openExternal) {
      await host.openExternal(url);
      return "portal";
    }
    if (typeof window !== "undefined") {
      window.open(url, "_blank", "noopener");
      return "portal";
    }
    if (typeof globalThis !== "undefined" && typeof globalThis.location?.assign === "function") {
      globalThis.location.assign(url);
      return "portal";
    }
  } catch {
    return "unavailable";
  }
  return "unavailable";
}

// src/watch.ts
function unwrap3(result) {
  const rec = result && typeof result === "object" ? result : null;
  if (!rec) return null;
  if (rec.ok === false) return null;
  if (typeof rec.responseCode === "number" && rec.responseCode >= 400) return null;
  return rec.responseObject ?? rec.data ?? rec;
}
function createCanvasWatcher(command, input, onChanged) {
  const intervalMs = Math.max(1e3, Number(input.intervalMs) || 3e3);
  let timer = null;
  let running = false;
  let inFlight = false;
  let last = input.initial ?? null;
  let unsubscribeTransport = null;
  async function poll() {
    if (!running || inFlight) return;
    inFlight = true;
    try {
      const body = input.folderId ? unwrap3(await command.send("anx.storage.folder.revision", { folderId: input.folderId })) : unwrap3(
        await command.send("anx.storage.file.read-text", { fileId: input.fileId, maxBytes: 1 })
      );
      if (!body) return;
      const revisionNo = Number(body.revisionNo ?? body.revision);
      if (!Number.isFinite(revisionNo)) return;
      const sha256 = typeof body.sha256 === "string" ? body.sha256 : void 0;
      if (last && (last.revisionNo !== revisionNo || sha256 && last.sha256 && sha256 !== last.sha256)) {
        last = { revisionNo, sha256 };
        onChanged({ revisionNo, sha256 });
        return;
      }
      last = { revisionNo, sha256 };
    } catch {
    } finally {
      inFlight = false;
    }
  }
  return {
    start() {
      if (running) return;
      running = true;
      if (!input.folderId) {
        void command.send("anx.storage.file.watch", { fileId: input.fileId }).catch(() => void 0);
      }
      if (input.transport) {
        unsubscribeTransport = input.transport({
          fileId: input.fileId,
          ...input.folderId ? { folderId: input.folderId } : {},
          onChanged: (snapshot) => {
            last = snapshot;
            onChanged(snapshot);
          },
          onError: () => {
            if (!running || timer) return;
            void poll();
            timer = setInterval(() => void poll(), intervalMs);
          }
        });
        return;
      }
      void poll();
      timer = setInterval(() => void poll(), intervalMs);
    },
    stop() {
      if (!running) return;
      running = false;
      unsubscribeTransport?.();
      unsubscribeTransport = null;
      if (timer) clearInterval(timer);
      timer = null;
      if (!input.folderId) {
        void command.send("anx.storage.file.unwatch", { fileId: input.fileId }).catch(() => void 0);
      }
    },
    snapshot() {
      return last;
    }
  };
}

// src/stream.ts
function unwrap4(result) {
  const rec = result && typeof result === "object" ? result : null;
  if (!rec) return null;
  if (rec.ok === false) return null;
  if (typeof rec.responseCode === "number" && rec.responseCode >= 400) return null;
  return rec.responseObject ?? rec.data ?? rec;
}
function defaultConnect(url) {
  if (typeof WebSocket === "undefined") throw new Error("WebSocket is not available");
  return new WebSocket(url);
}
function createCanvasStreamTransport(command, options) {
  return ({ fileId, folderId, onChanged, onError }) => {
    const target = fileId || options.fileId;
    const folder = folderId || options.folderId;
    const connect = options.connect ?? defaultConnect;
    const baseDelay = Math.max(250, Number(options.reconnectMs) || 1e3);
    const maxDelay = Math.max(baseDelay, Number(options.maxReconnectMs) || 3e4);
    let stopped = false;
    let socket = null;
    let timer = null;
    let attempt = 0;
    const schedule = () => {
      if (stopped) return;
      const delay = Math.min(maxDelay, baseDelay * 2 ** attempt);
      attempt += 1;
      timer = setTimeout(() => {
        timer = null;
        void open();
      }, delay);
    };
    const open = async () => {
      if (stopped) return;
      try {
        const body = unwrap4(
          await command.send("anx.storage.file.stream-token", {
            ...folder ? { folderId: folder } : { fileId: target }
          })
        );
        const endpoints = Array.isArray(body?.endpoints) ? body.endpoints.filter((row) => typeof row === "string") : [];
        const token = typeof body?.token === "string" ? body.token : "";
        const resourceId = typeof body?.resourceId === "string" ? body.resourceId : target;
        if (!token || !endpoints.length) throw new Error("No canvas stream endpoint is available");
        const url = `${endpoints[0]}?token=${encodeURIComponent(token)}&purpose=canvas&resourceId=${encodeURIComponent(resourceId)}`;
        const ws = connect(url);
        socket = ws;
        ws.onmessage = (event) => {
          try {
            const message = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
            const rec = message && typeof message === "object" ? message : null;
            if (rec?.type !== "file.changed") return;
            const data = rec.data ?? {};
            const revisionNo = Number(data.revisionNo);
            if (!Number.isFinite(revisionNo)) return;
            const snapshot = {
              revisionNo,
              ...typeof data.sha256 === "string" ? { sha256: data.sha256 } : {}
            };
            onChanged(snapshot);
          } catch {
          }
        };
        ws.onerror = () => {
        };
        ws.onclose = () => {
          socket = null;
          schedule();
        };
        attempt = 0;
      } catch (err) {
        onError?.(err);
        schedule();
      }
    };
    void open();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      timer = null;
      try {
        socket?.close();
      } catch {
      }
      socket = null;
    };
  };
}

// src/presence.ts
function unwrap5(result) {
  const rec = result && typeof result === "object" ? result : null;
  if (!rec) return null;
  if (rec.ok === false) return null;
  if (typeof rec.responseCode === "number" && rec.responseCode >= 400) return null;
  return rec.responseObject ?? rec.data ?? rec;
}
function toPeers(body) {
  const raw = body?.peers;
  if (!Array.isArray(raw)) return [];
  const peers = [];
  for (const entry of raw) {
    const rec = entry && typeof entry === "object" ? entry : null;
    const userId = typeof rec?.userId === "string" ? rec.userId : "";
    if (!userId) continue;
    peers.push({
      userId,
      ...typeof rec?.displayName === "string" && rec.displayName ? { displayName: rec.displayName } : {},
      ...typeof rec?.lastSeen === "number" ? { lastSeen: rec.lastSeen } : {}
    });
  }
  return peers;
}
function createCanvasPresence(command, options) {
  const intervalMs = Math.max(5e3, Number(options.intervalMs) || 2e4);
  let timer = null;
  let running = false;
  let inFlight = false;
  let current = [];
  async function refresh() {
    if (inFlight) return;
    inFlight = true;
    try {
      const body = unwrap5(await command.send("anx.storage.collab.presence", { fileId: options.fileId }));
      current = toPeers(body);
      options.onPeers?.(current);
    } catch (error) {
      options.onError?.(error);
    } finally {
      inFlight = false;
    }
  }
  return {
    start() {
      if (running) return;
      running = true;
      void command.send("anx.storage.collab.subscribe", {
        fileId: options.fileId,
        ...options.displayName ? { displayName: options.displayName } : {}
      }).then((result) => {
        const body = unwrap5(result);
        if (body) {
          current = toPeers(body);
          options.onPeers?.(current);
        }
      }).catch((error) => options.onError?.(error));
      timer = setInterval(() => void refresh(), intervalMs);
    },
    stop() {
      if (!running) return;
      running = false;
      if (timer) clearInterval(timer);
      timer = null;
      current = [];
    },
    refresh,
    peers() {
      return current;
    }
  };
}

exports.CANVAS_ERROR_LIMIT = CANVAS_ERROR_LIMIT;
exports.CANVAS_SUFFIX = CANVAS_SUFFIX;
exports.CanvasApiError = CanvasApiError;
exports.CanvasErrorCollector = CanvasErrorCollector;
exports.buildCanvasCsp = buildCanvasCsp;
exports.buildCanvasSrcdoc = buildCanvasSrcdoc;
exports.canvasFileName = canvasFileName;
exports.canvasKindFromName = canvasKindFromName;
exports.canvasLabel = canvasLabel;
exports.canvasPortalUrl = canvasPortalUrl;
exports.createCanvas = createCanvas;
exports.createCanvasHostBridge = createCanvasHostBridge;
exports.createCanvasPresence = createCanvasPresence;
exports.createCanvasStreamTransport = createCanvasStreamTransport;
exports.createCanvasWatcher = createCanvasWatcher;
exports.defaultCanvasPath = defaultCanvasPath;
exports.derivePortalBaseUrl = derivePortalBaseUrl;
exports.describeCanvasPermissions = describeCanvasPermissions;
exports.isCanvasName = isCanvasName;
exports.isCanvasRef = isCanvasRef;
exports.isClientEventAllowed = isClientEventAllowed;
exports.isCommandAllowed = isCommandAllowed;
exports.isHttpAllowed = isHttpAllowed;
exports.listCanvasBuckets = listCanvasBuckets;
exports.loadCanvasDocument = loadCanvasDocument;
exports.openCanvas = openCanvas;
exports.parseCanvasManifest = parseCanvasManifest;
exports.resolvePortalBaseUrl = resolvePortalBaseUrl;
exports.slugCanvasName = slugCanvasName;
exports.validateCanvasAppDependencies = validateCanvasAppDependencies;
//# sourceMappingURL=index.cjs.map
