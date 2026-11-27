'use strict';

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

exports.MCP_PROTOCOL_VERSION = MCP_PROTOCOL_VERSION;
exports.NEXUS_BROWSER_ALLOW_PREFIXES = NEXUS_BROWSER_ALLOW_PREFIXES;
exports.NEXUS_BROWSER_DENY_EXACT = NEXUS_BROWSER_DENY_EXACT;
exports.NEXUS_BROWSER_DENY_PREFIXES = NEXUS_BROWSER_DENY_PREFIXES;
exports.blocksApproval = blocksApproval;
exports.canonicalJson = canonicalJson;
exports.catalogHash = catalogHash;
exports.createAppManifest = createAppManifest;
exports.createBrowserCommandAllowlist = createBrowserCommandAllowlist;
exports.createClientConfigStore = createClientConfigStore;
exports.createCustomBrain = createCustomBrain;
exports.createFallbackChat = createFallbackChat;
exports.createMcpServer = createMcpServer;
exports.diffAppManifest = diffAppManifest;
exports.disabledNativeCommands = disabledNativeCommands;
exports.exposedTools = exposedTools;
exports.grantedCommandsFromList = grantedCommandsFromList;
exports.isToolExposed = isToolExposed;
exports.mcpErrorResult = mcpErrorResult;
exports.mcpJsonResult = mcpJsonResult;
exports.mergeConfig = mergeConfig;
exports.missingPermissions = missingPermissions;
exports.pendingRequirements = pendingRequirements;
exports.requirementAction = requirementAction;
//# sourceMappingURL=app-kit.cjs.map
//# sourceMappingURL=app-kit.cjs.map