"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ASSET_EDGE_FRESH_MS: () => ASSET_EDGE_FRESH_MS,
  ASSET_REGISTRY_FRESH_MS: () => ASSET_REGISTRY_FRESH_MS,
  ASSET_REGISTRY_STALE_MS: () => ASSET_REGISTRY_STALE_MS,
  DEFAULT_KEYBOARD_KEYS: () => DEFAULT_KEYBOARD_KEYS,
  VIRTUAL_CONTROLLER_DEFINITIONS: () => VIRTUAL_CONTROLLER_DEFINITIONS,
  categorizeMetric: () => categorizeMetric,
  collectEdgeUrls: () => collectEdgeUrls,
  createAssetMetricsClient: () => createAssetMetricsClient,
  createAssetSession: () => createAssetSession,
  createAvatarCache: () => createAvatarCache,
  createAvatarResolver: () => createAvatarResolver,
  createBrowserFetch: () => createBrowserFetch,
  createBrowserSocket: () => createBrowserSocket,
  createCameraStreamClient: () => createCameraStreamClient,
  createGamepadSource: () => createGamepadSource,
  createKeyboardSource: () => createKeyboardSource,
  createSessionCache: () => createSessionCache,
  deriveAssetBadge: () => deriveAssetBadge,
  deriveAssetSplitFace: () => deriveAssetSplitFace,
  deriveAssetSplitFaceFromInstance: () => deriveAssetSplitFaceFromInstance,
  deriveAssetStatusFromSummary: () => deriveAssetStatusFromSummary,
  emptyPadState: () => emptyPadState,
  formatAssetAge: () => formatAssetAge,
  groupMetricsByCategory: () => groupMetricsByCategory,
  padStateToEvents: () => padStateToEvents
});
module.exports = __toCommonJS(index_exports);

// src/reconnect/session-cache.ts
var PREFIX = "anx.asset-control.session.";
function storage() {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}
function createSessionCache() {
  const memory = /* @__PURE__ */ new Map();
  return {
    save(assetId, record) {
      memory.set(assetId, record);
      const store = storage();
      if (!store) return;
      try {
        store.setItem(`${PREFIX}${assetId}`, JSON.stringify(record));
      } catch {
      }
    },
    load(assetId) {
      const store = storage();
      if (store) {
        try {
          const raw = store.getItem(`${PREFIX}${assetId}`);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && parsed.assetId === assetId) return parsed;
          }
        } catch {
        }
      }
      return memory.get(assetId) || null;
    },
    clear(assetId) {
      memory.delete(assetId);
      const store = storage();
      if (!store) return;
      try {
        store.removeItem(`${PREFIX}${assetId}`);
      } catch {
      }
    }
  };
}

// src/session/asset-session.ts
var DEFAULT_FRESH_MS = 5 * 60 * 1e3;
function normalizeBaseUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  const text = raw.trim();
  if (!text) return null;
  try {
    const u = new URL(text);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    return u.origin;
  } catch {
    return null;
  }
}
function endpointToUrl(ep) {
  if (!ep || typeof ep !== "object") return null;
  const e = ep;
  if (typeof e.url === "string" && e.url.trim()) return e.url.trim();
  const host = e.host || e.publicHost;
  const port = e.port;
  if (!host || !port) return null;
  const tls = !!(e.tls || e.ssl?.enabled);
  return `${tls ? "https" : "http"}://${host}:${port}`;
}
function collectEdgeUrls(instance) {
  if (!instance) return [];
  const config = instance.config || instance;
  const lists = [
    instance.endpointUrls,
    instance.metadata?.latestEndpointUrls,
    config.endpointUrls,
    config.endpoints,
    config.endpointsList,
    (config.endpoints_profile || config.endpointsProfile)?.endpoints
  ];
  const out = [];
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const ep of list) {
      const url = normalizeBaseUrl(endpointToUrl(ep));
      if (url && !out.includes(url)) out.push(url);
    }
  }
  const restPort = config.restPort || config.apiPort;
  const restHost = config.restHost || config.apiHost;
  if (restPort && restHost) {
    const url = normalizeBaseUrl(`http://${restHost}:${restPort}`);
    if (url && !out.includes(url)) out.push(url);
  }
  const direct = normalizeBaseUrl(config.assetsNodeUrl || config.edgeUrl || instance.edgeUrl);
  if (direct && !out.includes(direct)) out.unshift(direct);
  return out;
}
async function edgeCommand(fetchJson, baseUrl, command, payload) {
  const res = await fetchJson(`${baseUrl.replace(/\/$/, "")}/command/${encodeURIComponent(command)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      command,
      payload,
      responseExpected: true,
      requestId: `ac-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    })
  });
  const data = res.data || {};
  const responseCode = typeof data.responseCode === "number" ? data.responseCode : res.status;
  const errors = Array.isArray(data.errorObjects) ? data.errorObjects : [];
  return {
    ok: res.ok && responseCode < 400,
    responseCode,
    responseObject: data.responseObject,
    message: res.error || errors[0]?.message || void 0,
    code: errors[0]?.code || void 0
  };
}
function metricsWsUrl(baseUrl, sessionId) {
  const u = new URL(baseUrl);
  u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
  u.pathname = "/api/streams/metrics/ws";
  u.search = `?sessionId=${encodeURIComponent(sessionId)}`;
  return u.toString();
}
function controlWsUrl(baseUrl, sessionId) {
  const u = new URL(baseUrl);
  u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
  u.pathname = "/api/streams/control/ws";
  u.search = `?sessionId=${encodeURIComponent(sessionId)}`;
  return u.toString();
}
function initialSnapshot(assetId) {
  return {
    phase: "idle",
    assetId,
    authMode: "owner",
    route: null,
    routes: [],
    cert: null,
    error: null,
    startedAt: null,
    lastFrameAt: null,
    sessionId: null,
    baseUrl: null,
    mode: "control",
    banner: null,
    routingMode: "auto",
    routeSettings: {},
    connectStep: "idle"
  };
}
function classifyError(res) {
  const message = (res.message || "").toLowerCase();
  if (message.includes("cert") || message.includes("ssl") || message.includes("tls")) return "cert";
  if (res.responseCode === 0) return "network";
  if (res.responseCode === 401 || res.responseCode === 403) return "auth";
  return "http";
}
function selectRoute(routes, mode, settings) {
  const enabled = routes.filter((r) => r.reachable && r.url && settings[r.id] !== false);
  if (!enabled.length) return null;
  const isP2p = (r) => r.kind === "edge" || r.routeType === "p2p_direct";
  const isProxy = (r) => r.kind === "registry" || r.routeType === "registry_relay";
  if (mode === "p2p") return enabled.find(isP2p) || enabled[0];
  if (mode === "proxy") return enabled.find(isProxy) || enabled[0];
  return [...enabled].sort((a, b) => (a.latency ?? Infinity) - (b.latency ?? Infinity))[0];
}
function createAssetSession(options) {
  const now = options.now || (() => Date.now());
  const cache = options.cache || createSessionCache();
  let edgeUrl = options.edgeUrl || null;
  let snapshot = initialSnapshot(options.assetId);
  const listeners = /* @__PURE__ */ new Set();
  let metricsSocket = null;
  let controlSocket = null;
  function emit(patch) {
    snapshot = { ...snapshot, ...patch };
    for (const fn of listeners) {
      try {
        fn(snapshot);
      } catch {
      }
    }
  }
  function fail(code, message) {
    emit({ phase: "error", error: { code, message } });
  }
  async function probeRoute(route) {
    if (!route.url) return { ...route, reachable: false, errorKind: "network" };
    const started = now();
    const health = await edgeCommand(options.fetchJson, route.url, "anx.asset.health", {});
    const latency = now() - started;
    if (health.ok) {
      return { ...route, reachable: true, latency, errorKind: void 0, errorMessage: void 0 };
    }
    return {
      ...route,
      reachable: false,
      latency,
      errorKind: classifyError(health),
      errorMessage: health.message
    };
  }
  async function resolveRegistryRoute(instance) {
    const registryId = instance?.primaryRegistryId || instance?.hosting?.registryId;
    if (!registryId) return null;
    try {
      const res = await options.sendCommand("anx.assetsregistry.resolve-public-base", {
        integrationId: registryId,
        assetId: options.assetId
      });
      const body = res.responseObject || {};
      const url = normalizeBaseUrl(body.publicBaseUrl);
      return url ? { id: `registry:${url}`, url, kind: "registry", routeType: "registry_relay" } : null;
    } catch {
      return null;
    }
  }
  async function fetchCandidates(baseUrl) {
    const res = await edgeCommand(options.fetchJson, baseUrl, "anx.asset.streams.routes.candidates", {});
    const body = res.responseObject || {};
    const rows = Array.isArray(body.candidates) ? body.candidates : [];
    return rows.map((c) => {
      const routeType = String(c.routeType || c.route_type || "");
      return {
        id: String(c.routeId || c.route_id || c.url || ""),
        url: typeof c.url === "string" ? c.url : void 0,
        routeType,
        state: typeof c.state === "string" ? c.state : void 0,
        priorityWeight: typeof c.priorityWeight === "number" ? c.priorityWeight : void 0,
        protocol: typeof c.protocol === "string" ? c.protocol : void 0,
        transport: typeof c.transport === "string" ? c.transport : void 0,
        kind: routeType.includes("registry") ? "registry" : "edge"
      };
    }).filter((r) => !!r.url);
  }
  async function discoverRoutes(instance) {
    const instanceUrls = [edgeUrl, ...collectEdgeUrls(instance)].map(normalizeBaseUrl).filter((u) => !!u);
    const initial = [...new Set(instanceUrls)].map((url) => ({
      id: url,
      url,
      kind: "edge",
      routeType: "p2p_direct"
    }));
    const registry = await resolveRegistryRoute(instance);
    if (registry) initial.push(registry);
    const probed = await Promise.all(initial.map(probeRoute));
    const reachable = probed.find((r) => r.reachable && r.url);
    if (reachable?.url) {
      const candidates = await fetchCandidates(reachable.url);
      const known = new Set(probed.map((r) => r.url));
      const extra = candidates.filter((c) => c.url && !known.has(c.url));
      const probedExtra = await Promise.all(extra.map(probeRoute));
      return [...probed, ...probedExtra];
    }
    return probed;
  }
  async function issueToken() {
    const tryIssue = async (mode) => {
      const res = await options.sendCommand("anx.asset.stream.session.token.issue", {
        assetInstanceId: options.assetId,
        mode,
        grantSource: "desktop"
      });
      const body = res.responseObject || {};
      if (res.responseCode === 200 && typeof body.token === "string" && body.token) {
        return { token: body.token, mode: body.mode || mode };
      }
      return { token: null, mode, code: res.code, message: res.message };
    };
    const control = await tryIssue("control");
    if (control.token) return { token: control.token, mode: "control", banner: null, denied: false };
    if (control.code === "CONTROL_NOT_GRANTED") {
      const view = await tryIssue("view");
      if (view.token) {
        return {
          token: view.token,
          mode: "view",
          banner: "Control denied \u2014 connected in view-only mode",
          denied: false
        };
      }
      return { token: null, mode: "view", banner: null, denied: true, error: view.message };
    }
    return { token: null, mode: "control", banner: null, denied: true, error: control.message };
  }
  async function connect() {
    if (snapshot.phase === "live" || snapshot.phase === "connecting") return;
    emit({ phase: "connecting", connectStep: "discovering", error: null, startedAt: now() });
    try {
      const instanceRes = await options.sendCommand("anx.asset.instance.get", { id: options.assetId });
      const instance = instanceRes.responseObject || null;
      const routes = await discoverRoutes(instance);
      const selected = selectRoute(routes, snapshot.routingMode, snapshot.routeSettings);
      emit({ routes, route: selected, baseUrl: selected?.url || null });
      if (!selected?.url) {
        fail(
          "NO_ROUTE",
          "No reachable asset node route. Open a route to accept its certificate, then retry."
        );
        return;
      }
      emit({ connectStep: "token" });
      const issued = await issueToken();
      if (!issued.token) {
        fail(issued.denied ? "TOKEN_DENIED" : "TOKEN_FAILED", issued.error || "Stream session token issue failed.");
        return;
      }
      emit({ connectStep: selected.kind === "registry" ? "waiting" : "session" });
      const created = await edgeCommand(options.fetchJson, selected.url, "anx.asset.streams.session.create", {
        session_token: issued.token,
        transport: "websocket",
        relay: selected.kind === "registry"
      });
      const body = created.responseObject || {};
      const sessionId = body.session_id || body.sessionId;
      if (!created.ok || !sessionId) {
        fail("SESSION_FAILED", created.message || `session.create failed (${created.responseCode})`);
        return;
      }
      emit({
        phase: "live",
        connectStep: "connected",
        sessionId,
        mode: issued.mode,
        banner: issued.banner,
        error: null
      });
      cache.save(options.assetId, {
        assetId: options.assetId,
        baseUrl: selected.url,
        sessionId,
        mode: issued.mode,
        savedAt: now(),
        routingMode: snapshot.routingMode,
        routeSettings: snapshot.routeSettings
      });
    } catch (e) {
      emit({ connectStep: "idle" });
      fail("CONNECT_FAILED", e instanceof Error ? e.message : String(e));
    }
  }
  async function reconnect() {
    await disconnect();
    await connect();
  }
  async function resume() {
    const record = cache.load(options.assetId);
    if (!record) return false;
    if (now() - record.savedAt > DEFAULT_FRESH_MS) {
      cache.clear(options.assetId);
      return false;
    }
    emit({
      phase: "live",
      baseUrl: record.baseUrl,
      sessionId: record.sessionId,
      mode: record.mode,
      startedAt: record.savedAt,
      routingMode: record.routingMode || "auto",
      routeSettings: record.routeSettings || {}
    });
    return true;
  }
  async function listSessions() {
    if (!snapshot.baseUrl) return [];
    const res = await edgeCommand(options.fetchJson, snapshot.baseUrl, "anx.asset.streams.sessions.list", {});
    const body = res.responseObject || {};
    return Array.isArray(body.sessions) ? body.sessions : [];
  }
  async function refreshRoutes() {
    const instanceRes = await options.sendCommand("anx.asset.instance.get", { id: options.assetId });
    const instance = instanceRes.responseObject || null;
    const routes = await discoverRoutes(instance);
    emit({ routes });
  }
  function setRoutingMode(mode) {
    emit({ routingMode: mode });
    const record = cache.load(options.assetId);
    if (record) cache.save(options.assetId, { ...record, routingMode: mode });
  }
  function setRouteEnabled(routeId, enabled) {
    const routeSettings = { ...snapshot.routeSettings, [routeId]: enabled };
    emit({ routeSettings });
    const record = cache.load(options.assetId);
    if (record) cache.save(options.assetId, { ...record, routeSettings });
  }
  async function disconnect() {
    try {
      metricsSocket?.close();
    } catch {
    }
    try {
      controlSocket?.close();
    } catch {
    }
    metricsSocket = null;
    controlSocket = null;
    cache.clear(options.assetId);
    emit({ phase: "idle", sessionId: null, baseUrl: null, error: null });
  }
  async function invoke(actionId, value, steps) {
    return options.sendCommand("anx.asset.control.invoke", {
      assetId: options.assetId,
      actionId,
      value,
      steps,
      sessionId: snapshot.sessionId || void 0
    });
  }
  async function publishEvents(events) {
    if (!snapshot.baseUrl) {
      return { ok: false, responseCode: 0, responseObject: null, message: "Not connected" };
    }
    const res = await options.fetchJson(`${snapshot.baseUrl.replace(/\/$/, "")}/api/streams/control`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        assetId: options.assetId,
        events: events.map((e) => ({
          interfaceType: e.interfaceType,
          control: e.control,
          value: Number(e.value),
          sessionId: e.sessionId || snapshot.sessionId || void 0,
          source: e.source || "desktop",
          controllerId: e.controllerId || void 0,
          padIndex: e.padIndex != null ? Number(e.padIndex) : void 0
        }))
      })
    });
    return { ok: res.ok, responseCode: res.status, responseObject: res.data };
  }
  async function getCatalog() {
    const listRes = await options.sendCommand("anx.asset.control.actions.list", { assetId: options.assetId });
    const listBody = listRes.responseObject || {};
    const actions = Array.isArray(listBody.actions) ? listBody.actions : [];
    let controllerMappings = {};
    let remoteControl = {};
    let operationModes = [];
    let defaultModeId = "default";
    try {
      const cfgRes = await options.sendCommand("anx.asset.device.get-config", { assetId: options.assetId });
      const root = cfgRes.responseObject || {};
      const cfg = root.config || root;
      controllerMappings = cfg.controller_mappings || cfg.controllerMappings || {};
      remoteControl = cfg.remote_control || cfg.remoteControl || {};
      const modes = controllerMappings.operationModes;
      if (Array.isArray(modes)) operationModes = modes;
      if (typeof controllerMappings.defaultModeId === "string") defaultModeId = controllerMappings.defaultModeId;
    } catch {
    }
    return {
      actions,
      operationModes,
      defaultModeId,
      controllerMappings,
      remoteControl,
      supportedInterfaces: Array.isArray(controllerMappings.supportedInterfaces) ? controllerMappings.supportedInterfaces : [],
      source: actions.length ? "anx.asset.control.actions.list" : "none"
    };
  }
  async function getCameras() {
    if (!snapshot.baseUrl) return [];
    const res = await options.fetchJson(`${snapshot.baseUrl.replace(/\/$/, "")}/api/cameras`);
    const data = res.data;
    if (Array.isArray(data)) return data;
    if (data && typeof data === "object" && Array.isArray(data.cameras)) {
      return data.cameras;
    }
    return [];
  }
  function getMjpegUrl(cameraId, opts = {}) {
    if (!snapshot.baseUrl || !cameraId) return null;
    const u = new URL("/api/streams/mjpeg", snapshot.baseUrl);
    u.searchParams.set("camera", cameraId);
    if (opts.fps) u.searchParams.set("fps", String(opts.fps));
    if (opts.maxWidth) u.searchParams.set("max_width", String(opts.maxWidth));
    return u.toString();
  }
  async function ptz(cameraId, patch) {
    if (!snapshot.baseUrl || !cameraId) return false;
    const res = await options.fetchJson(
      `${snapshot.baseUrl.replace(/\/$/, "")}/api/cameras/${encodeURIComponent(cameraId)}/ptz`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(patch)
      }
    );
    return res.ok;
  }
  function getMetricsSocketUrl() {
    if (!snapshot.baseUrl || !snapshot.sessionId) return null;
    return metricsWsUrl(snapshot.baseUrl, snapshot.sessionId);
  }
  function getControlSocketUrl() {
    if (!snapshot.baseUrl || !snapshot.sessionId) return null;
    return controlWsUrl(snapshot.baseUrl, snapshot.sessionId);
  }
  return {
    getSnapshot: () => snapshot,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    connect,
    disconnect,
    reconnect,
    resume,
    invoke,
    publishEvents,
    getCatalog,
    getCameras,
    getMjpegUrl,
    ptz,
    getMetricsSocketUrl,
    getControlSocketUrl,
    getBaseUrl: () => snapshot.baseUrl,
    getSessionId: () => snapshot.sessionId,
    setEdgeUrl(url) {
      edgeUrl = url && url.trim() ? url.trim() : null;
    },
    setRoutingMode,
    setRouteEnabled,
    refreshRoutes,
    listSessions
  };
}

// src/input/keyboard-source.ts
var DEFAULT_KEYBOARD_KEYS = [
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "KeyQ",
  "KeyE",
  "KeyR",
  "KeyF",
  "KeyG",
  "KeyT",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Space"
];
function createKeyboardSource(options) {
  const keys = new Set(options.keys || DEFAULT_KEYBOARD_KEYS);
  const held = /* @__PURE__ */ new Set();
  let target = null;
  function onKeyDown(ev) {
    const e = ev;
    if (!keys.has(e.code)) return;
    if (e.repeat) return;
    const el = e.target;
    const tag = el?.tagName?.toLowerCase();
    if (tag === "input" || tag === "textarea" || el?.isContentEditable) return;
    held.add(e.code);
    e.preventDefault();
    options.onEvent({ interfaceType: "keyboard", control: e.code, value: 1, source: "desktop" });
  }
  function onKeyUp(ev) {
    const e = ev;
    if (!keys.has(e.code)) return;
    if (!held.has(e.code)) return;
    held.delete(e.code);
    options.onEvent({ interfaceType: "keyboard", control: e.code, value: 0, source: "desktop" });
  }
  function releaseAll() {
    for (const code of held) {
      options.onEvent({ interfaceType: "keyboard", control: code, value: 0, source: "desktop" });
    }
    held.clear();
  }
  return {
    start() {
      target = options.target || (typeof window !== "undefined" ? window : null);
      if (!target) return;
      target.addEventListener("keydown", onKeyDown);
      target.addEventListener("keyup", onKeyUp);
      if (typeof window !== "undefined") window.addEventListener("blur", releaseAll);
    },
    stop() {
      if (target) {
        target.removeEventListener("keydown", onKeyDown);
        target.removeEventListener("keyup", onKeyUp);
      }
      if (typeof window !== "undefined") window.removeEventListener("blur", releaseAll);
      releaseAll();
      target = null;
    },
    isActive: () => held.size > 0
  };
}

// src/input/gamepad-source.ts
function interfaceTypeFor(id) {
  const lower = id.toLowerCase();
  if (lower.includes("xbox")) return "xbox_controller";
  if (lower.includes("playstation") || lower.includes("dualsense") || lower.includes("dualshock")) {
    return "playstation_controller";
  }
  if (lower.includes("switch")) return "switch_pro";
  if (lower.includes("wheel")) return "steering_wheel";
  if (lower.includes("pedal")) return "pedals";
  if (lower.includes("flight") || lower.includes("joystick")) return "flight_stick";
  return "generic_controller";
}
function readPads() {
  if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return [];
  const pads = navigator.getGamepads();
  const out = [];
  for (let i = 0; i < pads.length; i += 1) {
    const pad = pads[i];
    if (!pad || !pad.connected) continue;
    out.push({
      index: i,
      id: pad.id || `gamepad-${i}`,
      state: {
        axes: Array.from(pad.axes || []),
        buttons: Array.from(pad.buttons || []).map((b) => !!b.pressed)
      }
    });
  }
  return out;
}
function createGamepadSource(options) {
  const deadzone = options.deadzone ?? 0.12;
  const hz = options.hz ?? 60;
  const previous = /* @__PURE__ */ new Map();
  let timer = null;
  let connected = 0;
  function poll() {
    const pads = readPads();
    connected = pads.length;
    for (const pad of pads) {
      const iface = interfaceTypeFor(pad.id);
      const prev = previous.get(pad.index);
      const axes = pad.state.axes;
      const buttons = pad.state.buttons;
      for (let a = 0; a < axes.length; a += 1) {
        const raw = axes[a];
        const value = Math.abs(raw) < deadzone ? 0 : raw;
        const before = prev?.axes[a] ?? 0;
        if (Math.abs(value - before) > 0.02) {
          options.onEvent({
            interfaceType: iface,
            control: `controller.axis.${a}`,
            value,
            padIndex: pad.index,
            source: "desktop"
          });
        }
      }
      for (let b = 0; b < buttons.length; b += 1) {
        const pressed = buttons[b];
        const before = prev?.buttons[b] ?? false;
        if (pressed !== before) {
          options.onEvent({
            interfaceType: iface,
            control: `controller.btn.${b}`,
            value: pressed ? 1 : 0,
            padIndex: pad.index,
            source: "desktop"
          });
        }
      }
      previous.set(pad.index, { axes: [...axes], buttons: [...buttons] });
    }
    for (const index of [...previous.keys()]) {
      if (!pads.some((p) => p.index === index)) previous.delete(index);
    }
  }
  return {
    start() {
      if (timer) return;
      timer = setInterval(poll, Math.max(8, Math.round(1e3 / hz)));
    },
    stop() {
      if (timer) clearInterval(timer);
      timer = null;
      previous.clear();
    },
    count: () => connected
  };
}

// src/virtual-controller/definitions.ts
var VIRTUAL_CONTROLLER_DEFINITIONS = {
  "virtual-robot": {
    id: "virtual-robot",
    name: "Robot pad",
    mode: "keyboard",
    keys: {
      forward: "KeyW",
      backward: "KeyS",
      turnLeft: "KeyA",
      turnRight: "KeyD",
      cameraLeft: "ArrowLeft",
      cameraRight: "ArrowRight",
      cameraUp: "ArrowUp",
      cameraDown: "ArrowDown",
      actionA: "KeyE",
      actionB: "KeyQ",
      actionC: "KeyR",
      actionD: "KeyF"
    },
    controller: {
      forwardAxis: 1,
      turnAxis: 0,
      cameraPanAxis: 2,
      cameraTiltAxis: 3,
      buttons: { actionA: 0, actionB: 1, actionC: 3, actionD: 4 }
    }
  },
  "virtual-generic": {
    id: "virtual-generic",
    name: "Generic pad",
    mode: "keyboard",
    keys: {
      forward: "KeyW",
      backward: "KeyS",
      turnLeft: "KeyA",
      turnRight: "KeyD",
      cameraLeft: "ArrowLeft",
      cameraRight: "ArrowRight",
      cameraUp: "ArrowUp",
      cameraDown: "ArrowDown",
      actionA: "KeyE",
      actionB: "KeyQ",
      actionC: "KeyR",
      actionD: "KeyF"
    },
    controller: {
      forwardAxis: 1,
      turnAxis: 0,
      cameraPanAxis: 2,
      cameraTiltAxis: 3,
      buttons: { actionA: 0, actionB: 1, actionC: 3, actionD: 4 }
    }
  },
  "virtual-camera": {
    id: "virtual-camera",
    name: "Camera pad",
    mode: "keyboard",
    keys: {
      forward: "ArrowUp",
      backward: "ArrowDown",
      turnLeft: "ArrowLeft",
      turnRight: "ArrowRight",
      cameraLeft: "ArrowLeft",
      cameraRight: "ArrowRight",
      cameraUp: "ArrowUp",
      cameraDown: "ArrowDown",
      actionA: "KeyE",
      actionB: "KeyQ",
      actionC: "KeyR",
      actionD: "KeyF"
    },
    controller: {
      forwardAxis: 1,
      turnAxis: 0,
      cameraPanAxis: 2,
      cameraTiltAxis: 3,
      buttons: { actionA: 0, actionB: 1, actionC: 3, actionD: 4 }
    }
  }
};
function emptyPadState() {
  return { left: { x: 0, y: 0 }, right: { x: 0, y: 0 }, buttons: {} };
}
function axisToKey(value, negative, positive, deadzone = 0.3) {
  if (value <= -deadzone) return negative;
  if (value >= deadzone) return positive;
  return null;
}
function padStateToEvents(def, state, previous, mode = def.mode) {
  const events = [];
  if (mode === "keyboard") {
    const desired = /* @__PURE__ */ new Set();
    const fwd = axisToKey(state.left.y, def.keys.backward, def.keys.forward);
    const turn = axisToKey(state.left.x, def.keys.turnLeft, def.keys.turnRight);
    const pan = axisToKey(state.right.x, def.keys.cameraLeft, def.keys.cameraRight);
    const tilt = axisToKey(state.right.y, def.keys.cameraDown, def.keys.cameraUp);
    for (const key of [fwd, turn, pan, tilt]) if (key) desired.add(key);
    for (const [id, pressed] of Object.entries(state.buttons)) {
      if (!pressed) continue;
      const key = def.keys[id];
      if (key) desired.add(key);
    }
    const prevDesired = /* @__PURE__ */ new Set();
    const pfwd = axisToKey(previous.left.y, def.keys.backward, def.keys.forward);
    const pturn = axisToKey(previous.left.x, def.keys.turnLeft, def.keys.turnRight);
    const ppan = axisToKey(previous.right.x, def.keys.cameraLeft, def.keys.cameraRight);
    const ptilt = axisToKey(previous.right.y, def.keys.cameraDown, def.keys.cameraUp);
    for (const key of [pfwd, pturn, ppan, ptilt]) if (key) prevDesired.add(key);
    for (const [id, pressed] of Object.entries(previous.buttons)) {
      if (!pressed) continue;
      const key = def.keys[id];
      if (key) prevDesired.add(key);
    }
    for (const key of desired) {
      if (!prevDesired.has(key)) events.push({ interfaceType: "keyboard", control: key, value: 1, source: "desktop" });
    }
    for (const key of prevDesired) {
      if (!desired.has(key)) events.push({ interfaceType: "keyboard", control: key, value: 0, source: "desktop" });
    }
    return events;
  }
  const axes = [
    [def.controller.turnAxis, state.left.x],
    [def.controller.forwardAxis, state.left.y],
    [def.controller.cameraPanAxis, state.right.x],
    [def.controller.cameraTiltAxis, state.right.y]
  ];
  for (const [index, value] of axes) {
    events.push({ interfaceType: "generic_controller", control: `controller.axis.${index}`, value, padIndex: 0, source: "desktop" });
  }
  for (const [id, index] of Object.entries(def.controller.buttons)) {
    const pressed = !!state.buttons[id];
    const before = !!previous.buttons[id];
    if (pressed !== before) {
      events.push({ interfaceType: "generic_controller", control: `controller.btn.${index}`, value: pressed ? 1 : 0, padIndex: 0, source: "desktop" });
    }
  }
  return events;
}

// src/camera/stream-client.ts
function createCameraStreamClient(opts) {
  return {
    async list() {
      if (!opts.baseUrl) return [];
      const res = await opts.fetchJson(`${opts.baseUrl.replace(/\/$/, "")}/api/cameras`);
      const data = res.data;
      if (Array.isArray(data)) return data;
      if (data && typeof data === "object" && Array.isArray(data.cameras)) {
        return data.cameras;
      }
      return [];
    },
    mjpegUrl(cameraId, o = {}) {
      if (!opts.baseUrl || !cameraId) return null;
      const u = new URL("/api/streams/mjpeg", opts.baseUrl);
      u.searchParams.set("camera", cameraId);
      if (o.fps) u.searchParams.set("fps", String(o.fps));
      if (o.maxWidth) u.searchParams.set("max_width", String(o.maxWidth));
      return u.toString();
    },
    async ptz(cameraId, patch) {
      if (!opts.baseUrl || !cameraId) return false;
      const res = await opts.fetchJson(`${opts.baseUrl.replace(/\/$/, "")}/api/cameras/${encodeURIComponent(cameraId)}/ptz`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(patch)
      });
      return res.ok;
    }
  };
}

// src/metrics/metrics-client.ts
var import_live_metrics = require("@nexus/live-metrics");
function numeric(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (value && typeof value === "object" && typeof value.value === "number") {
    return value.value;
  }
  return null;
}
function createAssetMetricsClient(opts) {
  const store = (0, import_live_metrics.createMetricsStore)({ now: opts.now });
  const latest = {};
  const listeners = /* @__PURE__ */ new Set();
  let socket = null;
  function ingest(frame) {
    const changed = [];
    if (frame.metrics && typeof frame.metrics === "object") {
      for (const [key, raw] of Object.entries(frame.metrics)) {
        const value = numeric(raw);
        if (value == null) continue;
        latest[key] = value;
        changed.push(key);
      }
    }
    if (frame.samples && typeof frame.samples === "object") {
      for (const [key, points] of Object.entries(frame.samples)) {
        if (!Array.isArray(points) || !points.length) continue;
        const last = points[points.length - 1];
        if (Array.isArray(last) && typeof last[1] === "number") {
          latest[key] = last[1];
          changed.push(key);
        }
      }
    }
    if (changed.length) {
      store.ingestFrame(frame);
      for (const fn of listeners) {
        try {
          fn(changed);
        } catch {
        }
      }
    }
  }
  return {
    connect() {
      if (!opts.url || socket) return;
      socket = opts.openSocket(opts.url);
      socket.onOpen(() => {
        try {
          socket?.send(JSON.stringify({ type: "select", mode: "all" }));
        } catch {
        }
      });
      socket.onMessage((data) => {
        try {
          const frame = JSON.parse(data);
          if (frame && typeof frame === "object") ingest(frame);
        } catch {
        }
      });
      store.start();
    },
    disconnect() {
      store.stop();
      try {
        socket?.close();
      } catch {
      }
      socket = null;
    },
    subscribe(cb) {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    getStore: () => store,
    getLatest: () => ({ ...latest }),
    getSeries: (key) => store.getSeries(key),
    getKeys: () => store.getKeys()
  };
}

// src/metrics/categorize.ts
var CONFIG_RE = /(^|[._])(config|configuration|settings?|limit|limits|max|min|rated|nominal|capacity|threshold|setpoint|calibration|param|parameter)([._]|$)/i;
var CONTROL_RE = /(^|[._])(drive|motor|wheel|speed|rpm|velocity|steer|throttle|axis|controller|joint|arm|gripper|pan|tilt|yaw|pitch|roll|servo|actuator|cmd|command)([._]|$)/i;
function baseKey(key) {
  return String(key || "").split("{")[0].split("@")[0];
}
function categorizeMetric(key) {
  const base = baseKey(key);
  if (!base) return "other";
  if (CONFIG_RE.test(base)) return "config";
  if (CONTROL_RE.test(base)) return "control";
  return "other";
}
function groupMetricsByCategory(entries) {
  const groups = {
    control: [],
    config: [],
    other: []
  };
  for (const entry of entries) groups[categorizeMetric(entry[0])].push(entry);
  return groups;
}

// src/badge.ts
function fresh(at, now, windowMs) {
  return typeof at === "number" && Number.isFinite(at) && now - at <= windowMs;
}
function deriveAssetBadge(input) {
  const windowMs = input.freshMs ?? 9e4;
  const registered = input.registrationStatus === "registered" || input.status === "online";
  const virtual = input.hostingMode === "virtual" || !input.blueprintPlansEdge;
  const twinOnline = !!input.runtimeState && input.runtimeState.activeSide === "twin" && fresh(input.runtimeState.twinLastHeartbeatAt, input.now, windowMs);
  if (twinOnline) return "green";
  if (virtual && registered) return "green";
  if (registered) return "blue";
  return "gray";
}

// src/status.ts
var ASSET_EDGE_FRESH_MS = 3 * 60 * 1e3;
var ASSET_REGISTRY_FRESH_MS = 3 * 60 * 1e3;
var ASSET_REGISTRY_STALE_MS = 15 * 60 * 1e3;
function toMs(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string") {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : null;
  }
  return null;
}
function formatAssetAge(ms) {
  if (ms == null || !Number.isFinite(ms)) return "never";
  const s = Math.max(0, Math.round(ms / 1e3));
  if (s < 60) return `${s}s ago`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}
function plural(n, one, many) {
  return `${n} ${n === 1 ? one : many}`;
}
function registryFace(linked, health, ageMs) {
  if (!linked) {
    return { tone: "unknown", label: "No registry", detail: "No Assets Registry is linked to this asset" };
  }
  if (health === "online") {
    return { tone: "ok", label: "Registry online", detail: `Registry heartbeat ${formatAssetAge(ageMs)}` };
  }
  if (health === "stale") {
    return { tone: "warn", label: "Registry stale", detail: `Last registry heartbeat ${formatAssetAge(ageMs)}` };
  }
  if (health === "offline") {
    return { tone: "error", label: "Registry offline", detail: `Last registry heartbeat ${formatAssetAge(ageMs)}` };
  }
  return { tone: "unknown", label: "Registry unknown", detail: "No registry heartbeat reported yet" };
}
function edgeFace(input) {
  const { edgeOnline, edgeAgeMs, offReason } = input;
  if (input.errorAlerts > 0) {
    const alertLabel = edgeOnline ? plural(input.errorAlerts, "alert", "alerts") : plural(input.errorAlerts, "error alert", "error alerts");
    const labelPrefix = edgeOnline ? `Edge live \xB7 ${formatAssetAge(edgeAgeMs)}` : "Off";
    return {
      tone: "error",
      label: `${labelPrefix} \xB7 ${alertLabel}`,
      detail: `${plural(input.activeAlerts, "active alert", "active alerts")} reported by the registry` + (edgeOnline ? `; last edge heartbeat ${formatAssetAge(edgeAgeMs)}` : ""),
      alertCount: input.errorAlerts,
      labelPrefix,
      alertLabel
    };
  }
  if (edgeOnline) {
    if (input.activeAlerts > 0) {
      const alertLabel = plural(input.activeAlerts, "alert", "alerts");
      const labelPrefix = `Edge live \xB7 ${formatAssetAge(edgeAgeMs)}`;
      return {
        tone: "warn",
        label: `${labelPrefix} \xB7 ${alertLabel}`,
        detail: `${plural(input.activeAlerts, "active warning alert", "active warning alerts")} reported by the registry`,
        alertCount: input.activeAlerts,
        labelPrefix,
        alertLabel
      };
    }
    return {
      tone: "ok",
      label: `Edge live \xB7 ${formatAssetAge(edgeAgeMs)}`,
      detail: `Last edge heartbeat ${formatAssetAge(edgeAgeMs)}`
    };
  }
  switch (offReason) {
    case "scheduled": {
      const until = toMs(input.scheduledUntil);
      const reason = (input.scheduledReason || "").trim();
      return {
        tone: "warn",
        label: "Off \xB7 scheduled",
        detail: `Scheduled downtime${reason ? ` (${reason})` : ""}` + (until != null ? `; expected back ${new Date(until).toISOString()}` : "")
      };
    }
    case "error_alerts":
      return {
        tone: "error",
        label: `Off \xB7 ${plural(input.errorAlerts, "error alert", "error alerts")}`,
        detail: `${plural(input.activeAlerts, "active alert", "active alerts")} reported by the registry`
      };
    case "not_registered":
      return {
        tone: "unknown",
        label: "Off \xB7 not registered",
        detail: "Register this asset before it can report an edge heartbeat"
      };
    case "registry_offline":
      return {
        tone: "error",
        label: "Off \xB7 registry offline",
        detail: "The registry twin is not heartbeating, so the edge cannot be reached through it"
      };
    case "registry_stale":
      return {
        tone: "warn",
        label: "Off \xB7 registry stale",
        detail: "The registry twin heartbeat is stale; the edge is not reporting either"
      };
    case "never_connected":
      return {
        tone: "unknown",
        label: "Off \xB7 never connected",
        detail: "This asset has never reported an edge heartbeat"
      };
    default:
      return {
        tone: "warn",
        label: edgeAgeMs == null ? "Off \xB7 unscheduled" : `Off \xB7 unscheduled \xB7 ${formatAssetAge(edgeAgeMs)}`,
        detail: edgeAgeMs == null ? "Unscheduled outage; no edge heartbeat reported" : `Unscheduled outage; last edge heartbeat ${formatAssetAge(edgeAgeMs)}`
      };
  }
}
function deriveAssetSplitFace(signals = {}) {
  const now = signals.now ?? Date.now();
  const edgeFreshMs = signals.edgeFreshMs ?? ASSET_EDGE_FRESH_MS;
  const registryFreshMs = signals.registryFreshMs ?? ASSET_REGISTRY_FRESH_MS;
  const registryStaleMs = signals.registryStaleMs ?? ASSET_REGISTRY_STALE_MS;
  const edgeAt = toMs(signals.edgeLastHeartbeatAt);
  const edgeAgeMs = edgeAt == null ? null : Math.max(0, now - edgeAt);
  const edgeOnline = edgeAgeMs != null && edgeAgeMs <= edgeFreshMs;
  const registryAt = toMs(signals.registryLastHeartbeatAt);
  const registryLinked = signals.registryLinked ?? (registryAt != null || signals.hostingMode === "registry_hosted");
  let registryHealth = "unknown";
  let registryAgeMs = null;
  if (registryLinked && registryAt != null) {
    registryAgeMs = Math.max(0, now - registryAt);
    registryHealth = registryAgeMs <= registryFreshMs ? "online" : registryAgeMs <= registryStaleMs ? "stale" : "offline";
  }
  const registered = signals.registrationStatus === "registered" || signals.status === "online";
  const scheduledOff = signals.scheduledOff === true;
  const activeAlerts = Math.max(0, signals.activeAlerts ?? 0);
  const errorAlerts = Math.max(0, signals.errorAlerts ?? 0);
  let offReason = null;
  if (!edgeOnline) {
    if (scheduledOff) offReason = "scheduled";
    else if (errorAlerts > 0) offReason = "error_alerts";
    else if (!registered) offReason = "not_registered";
    else if (registryHealth === "offline") offReason = "registry_offline";
    else if (registryHealth === "stale") offReason = "registry_stale";
    else if (edgeAt == null) offReason = "never_connected";
    else offReason = "unscheduled";
  }
  const registry = registryFace(registryLinked, registryHealth, registryAgeMs);
  if (signals.hostingMode === "virtual" && !edgeOnline) {
    const edge2 = {
      tone: "unknown",
      label: "No edge (virtual)",
      detail: "This asset runs on the registry twin only"
    };
    const tone2 = registry.tone === "ok" ? "ok" : registry.tone === "unknown" ? "unknown" : registry.tone;
    return {
      registry,
      edge: edge2,
      tone: tone2,
      offReason: null,
      edgeAgeMs: null,
      edgeOnline: false,
      registryHealth,
      scheduledOff: false
    };
  }
  const edge = edgeFace({
    edgeOnline,
    edgeAgeMs,
    offReason,
    scheduledReason: signals.scheduledReason,
    scheduledUntil: signals.scheduledUntil,
    errorAlerts,
    activeAlerts
  });
  let tone = "unknown";
  if (edge.tone === "error") tone = "error";
  else if (edge.tone === "warn" || registry.tone === "warn") tone = "warn";
  else if (edge.tone === "ok") tone = registry.tone === "error" ? "warn" : "ok";
  else tone = registry.tone === "error" ? "error" : "unknown";
  return {
    registry,
    edge,
    tone,
    offReason,
    edgeAgeMs,
    edgeOnline,
    registryHealth,
    scheduledOff
  };
}
function deriveAssetStatusFromSummary(summary, now = Date.now()) {
  return deriveAssetSplitFace({
    hostingMode: summary.hostingMode ?? null,
    registrationStatus: summary.registrationStatus ?? null,
    status: summary.status ?? null,
    edgeLastHeartbeatAt: summary.edge?.lastHeartbeatAt ?? null,
    registryLastHeartbeatAt: summary.registry?.lastHeartbeatAt ?? null,
    registryLinked: summary.registry?.linked,
    activeAlerts: summary.activeAlerts,
    errorAlerts: summary.errorAlerts,
    scheduledOff: summary.scheduledOff,
    scheduledReason: summary.scheduledReason,
    scheduledUntil: summary.scheduledUntil,
    now
  });
}
function deriveAssetSplitFaceFromInstance(instance, options = {}) {
  const now = options.now ?? Date.now();
  const runtime = instance?.runtime || instance?.runtimeState || null;
  const schedules = instance?.selfDowntime?.schedules;
  const open = Array.isArray(schedules) ? schedules.find((row) => row && !row.returnedAt) : null;
  const shutdownMs = open ? toMs(open.shutdownAt) : null;
  const latestWakeMs = open ? toMs(open.latestWakeAt) : null;
  const scheduledOff = !!open && (shutdownMs == null || now >= shutdownMs) && (latestWakeMs == null || now <= latestWakeMs);
  const active = (options.alerts || []).filter((a) => a && !a.resolvedAt);
  const errorAlerts = active.filter((a) => {
    const sev = String(a.severity || a.state || "").toLowerCase();
    return sev === "critical" || sev === "error";
  }).length;
  return deriveAssetSplitFace({
    hostingMode: instance?.hosting?.mode ?? null,
    registrationStatus: instance?.registrationStatus ?? null,
    status: instance?.status ?? null,
    edgeLastHeartbeatAt: runtime?.edgeLastHeartbeatAt ?? instance?.lastHeartbeat ?? null,
    registryLastHeartbeatAt: runtime?.twinLastHeartbeatAt ?? null,
    registryLinked: !!(instance?.primaryRegistryId || instance?.hosting?.registryId),
    activeAlerts: active.length,
    errorAlerts,
    scheduledOff,
    scheduledReason: scheduledOff ? open?.reason ?? null : null,
    scheduledUntil: scheduledOff ? open?.latestWakeAt ?? null : null,
    now
  });
}

// src/transport/browser.ts
function createBrowserFetch() {
  return async (url, init) => {
    try {
      const res = await fetch(url, init);
      const text = await res.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = text;
      }
      return { ok: res.ok, status: res.status, data };
    } catch (error) {
      return {
        ok: false,
        status: 0,
        data: null,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  };
}
function createBrowserSocket(url) {
  const ws = new WebSocket(url);
  return {
    send: (data) => ws.send(data),
    close: () => ws.close(),
    onMessage: (handler) => ws.addEventListener("message", (ev) => {
      handler(typeof ev.data === "string" ? ev.data : "");
    }),
    onOpen: (handler) => ws.addEventListener("open", () => handler()),
    onClose: (handler) => ws.addEventListener("close", () => handler())
  };
}

// src/avatars/cache.ts
var PREFIX2 = "anx.avatar.v1.";
function storage2() {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}
function createAvatarCache() {
  const memory = /* @__PURE__ */ new Map();
  return {
    get(key) {
      const hit = memory.get(key);
      if (hit && hit.expiresAt > Date.now()) return hit.url;
      memory.delete(key);
      const store = storage2();
      if (!store) return null;
      try {
        const raw = store.getItem(PREFIX2 + key);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (parsed.expiresAt > Date.now()) {
          memory.set(key, parsed);
          return parsed.url;
        }
        store.removeItem(PREFIX2 + key);
      } catch {
      }
      return null;
    },
    set(key, url, ttlMs) {
      const entry = { url, expiresAt: Date.now() + ttlMs };
      memory.set(key, entry);
      const store = storage2();
      if (!store) return;
      try {
        store.setItem(PREFIX2 + key, JSON.stringify(entry));
      } catch {
      }
    },
    clear() {
      memory.clear();
      const store = storage2();
      if (!store) return;
      try {
        for (let i = store.length - 1; i >= 0; i -= 1) {
          const key = store.key(i);
          if (key && key.startsWith(PREFIX2)) store.removeItem(key);
        }
      } catch {
      }
    }
  };
}

// src/avatars/resolver.ts
var DEFAULT_TTL_MS = 24 * 60 * 60 * 1e3;
function mediaSrc(responseObject) {
  const media = responseObject?.media;
  return typeof media?.src === "string" && media.src ? media.src : null;
}
function createAvatarResolver(options) {
  const cache = options.cache || createAvatarCache();
  const ttl = options.ttlMs ?? DEFAULT_TTL_MS;
  async function agentAvatar(employeeId, slot = "profilePicture") {
    const id = String(employeeId || "").trim();
    if (!id) return null;
    const key = `agent:${id}:${slot}`;
    const hit = cache.get(key);
    if (hit) return hit;
    const res = await options.sendCommand("anx.ai-agents.virtual-employees.media.get", {
      id,
      slot,
      delivery: "url"
    });
    const src = mediaSrc(res.responseObject);
    if (src) cache.set(key, src, ttl);
    return src;
  }
  async function profile(businessEmail) {
    const email = String(businessEmail || "").trim().toLowerCase();
    if (!email) return { avatar: null, logo: null };
    const res = await options.sendCommand("anx.membership.get-public-profile", { businessEmail: email });
    const body = res.responseObject || {};
    const avatar = body.membership?.publicProfile?.avatar || null;
    const logo = body.org?.logo || null;
    if (avatar) cache.set(`user:${email}`, avatar, ttl);
    if (logo) cache.set(`org:${email}`, logo, ttl);
    return { avatar, logo };
  }
  async function userAvatar(businessEmail) {
    const email = String(businessEmail || "").trim().toLowerCase();
    if (!email) return null;
    const hit = cache.get(`user:${email}`);
    if (hit) return hit;
    return (await profile(email)).avatar;
  }
  async function orgAvatar(businessEmail) {
    const email = String(businessEmail || "").trim().toLowerCase();
    if (!email) return null;
    const hit = cache.get(`org:${email}`);
    if (hit) return hit;
    return (await profile(email)).logo;
  }
  return {
    agentAvatar,
    userAvatar,
    orgAvatar,
    clear: () => cache.clear()
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ASSET_EDGE_FRESH_MS,
  ASSET_REGISTRY_FRESH_MS,
  ASSET_REGISTRY_STALE_MS,
  DEFAULT_KEYBOARD_KEYS,
  VIRTUAL_CONTROLLER_DEFINITIONS,
  categorizeMetric,
  collectEdgeUrls,
  createAssetMetricsClient,
  createAssetSession,
  createAvatarCache,
  createAvatarResolver,
  createBrowserFetch,
  createBrowserSocket,
  createCameraStreamClient,
  createGamepadSource,
  createKeyboardSource,
  createSessionCache,
  deriveAssetBadge,
  deriveAssetSplitFace,
  deriveAssetSplitFaceFromInstance,
  deriveAssetStatusFromSummary,
  emptyPadState,
  formatAssetAge,
  groupMetricsByCategory,
  padStateToEvents
});
