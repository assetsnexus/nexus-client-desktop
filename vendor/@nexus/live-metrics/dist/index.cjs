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
  CAMERA_STREAM_PRIORITY: () => CAMERA_STREAM_PRIORITY,
  DEGRADED_LOSS_PCT: () => DEGRADED_LOSS_PCT,
  DEGRADED_RTT_MS: () => DEGRADED_RTT_MS,
  MAX_POINTS_PER_SERIES: () => MAX_POINTS_PER_SERIES,
  QOS_COORDINATE_COOLDOWN_MS: () => QOS_COORDINATE_COOLDOWN_MS,
  QOS_DEFAULT_PRIORITY: () => QOS_DEFAULT_PRIORITY,
  QOS_FPS_LOW_MS: () => QOS_FPS_LOW_MS,
  QOS_RECOVER_FPS: () => QOS_RECOVER_FPS,
  QOS_STEPS: () => QOS_STEPS,
  baseMetricId: () => baseMetricId,
  bestLatencyByModel: () => bestLatencyByModel,
  buildMjpegUrl: () => buildMjpegUrl,
  cameraPriority: () => cameraPriority,
  coordinateQos: () => coordinateQos,
  createArrivalGate: () => createArrivalGate,
  createLiveMetricsClient: () => createLiveMetricsClient,
  createMetricsStore: () => createMetricsStore,
  createQosController: () => createQosController,
  createSessionRegistry: () => createSessionRegistry,
  createSharedMjpegHub: () => createSharedMjpegHub,
  mergeTrimPoints: () => mergeTrimPoints,
  metricsRouteKind: () => metricsRouteKind,
  normalizeCameras: () => normalizeCameras,
  normalizeSeriesKey: () => normalizeSeriesKey,
  parseSeriesKey: () => parseSeriesKey,
  pickPrimaryRoute: () => pickPrimaryRoute,
  priorityFpsCap: () => priorityFpsCap,
  routeModel: () => routeModel,
  routeQosState: () => routeQosState,
  rttFromPing: () => rttFromPing,
  sortCamerasByPriority: () => sortCamerasByPriority,
  trimPoints: () => trimPoints,
  trimPointsSince: () => trimPointsSince,
  tsMs: () => tsMs
});
module.exports = __toCommonJS(index_exports);

// src/arrival-gate.ts
function createArrivalGate(options = {}) {
  const windowSize = Math.max(1, options.windowSize ?? 512);
  const now = options.now ?? (() => Date.now());
  const recent = [];
  let watermark = null;
  let winner = null;
  return {
    reset() {
      recent.length = 0;
      watermark = null;
      winner = null;
    },
    consider({ routeId, seq, ts, forceParallel }) {
      if (!forceParallel) return { accepted: true, reason: "single", seq: toNumber(seq) };
      const n = toNumber(seq);
      if (n != null) {
        const prev = recent.find((row) => row.seq === n);
        if (prev) {
          return {
            accepted: false,
            reason: "duplicate",
            seq: n,
            lagMs: Math.max(0, now() - prev.at)
          };
        }
        recent.push({ seq: n, routeId, at: now() });
        if (recent.length > windowSize) recent.splice(0, recent.length - windowSize);
        return { accepted: true, reason: "first", seq: n };
      }
      const ms = toMs(ts);
      if (ms == null) return { accepted: true, reason: "untimed" };
      if (watermark != null && ms < watermark) return { accepted: false, reason: "delayed" };
      if (watermark != null && ms === watermark && winner && winner !== routeId) {
        return { accepted: false, reason: "duplicate" };
      }
      watermark = ms;
      winner = routeId;
      return { accepted: true, reason: "first" };
    }
  };
}
function toNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : void 0;
}
function toMs(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string") {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : null;
  }
  return null;
}

// src/series.ts
var UNIT_SEP = "";
var MAX_POINTS_PER_SERIES = 1800;
function parseSeriesKey(key) {
  if (!key || typeof key !== "string") return { name: key || "", labels: {} };
  if (key.includes(UNIT_SEP)) {
    const [name, comp] = key.split(UNIT_SEP);
    return { name, labels: comp ? { component: comp } : {} };
  }
  const open = key.indexOf("{");
  if (open > 0 && key.endsWith("}")) {
    const name = key.slice(0, open);
    const body = key.slice(open + 1, -1);
    const labels = {};
    const re = /([a-zA-Z_][a-zA-Z0-9_]*)="((?:\\.|[^"\\])*)"/g;
    let m;
    while (m = re.exec(body)) labels[m[1]] = unescapeLabel(m[2]);
    return { name, labels };
  }
  const at = key.indexOf("@");
  if (at > 0) return { name: key.slice(0, at), labels: { component: key.slice(at + 1) } };
  return { name: key, labels: {} };
}
function normalizeSeriesKey(key) {
  if (!key || typeof key !== "string") return key;
  if (key.includes(UNIT_SEP)) {
    const [base, comp] = key.split(UNIT_SEP);
    return comp ? `${base}@${comp}` : base;
  }
  return key;
}
function baseMetricId(id) {
  if (!id || typeof id !== "string") return id;
  return parseSeriesKey(normalizeSeriesKey(id)).name;
}
var TS_CACHE = /* @__PURE__ */ new Map();
var TS_CACHE_MAX = 2e5;
function tsMs(t) {
  if (typeof t === "number") return t;
  if (typeof t !== "string" || !t) return NaN;
  const hit = TS_CACHE.get(t);
  if (hit !== void 0) return hit;
  const ms = Date.parse(t);
  if (TS_CACHE.size >= TS_CACHE_MAX) TS_CACHE.clear();
  TS_CACHE.set(t, ms);
  return ms;
}
function trimPoints(points, maxPoints = MAX_POINTS_PER_SERIES) {
  if (!Array.isArray(points) || points.length <= maxPoints) return points;
  return points.slice(points.length - maxPoints);
}
function trimPointsSince(points, fromMs, maxPoints = MAX_POINTS_PER_SERIES) {
  const list = Array.isArray(points) ? points : [];
  if (!Number.isFinite(fromMs)) return trimPoints(list, maxPoints);
  const first = list[0];
  const firstMs = first ? tsMs(first.t) : NaN;
  if (Number.isFinite(firstMs) && firstMs >= fromMs) return trimPoints(list, maxPoints);
  const kept = list.filter((p) => {
    const ms = tsMs(p && p.t);
    return Number.isFinite(ms) && ms >= fromMs;
  });
  return trimPoints(kept, maxPoints);
}
function mergeTrimPoints(existing, incoming, maxPoints = MAX_POINTS_PER_SERIES) {
  const ex = Array.isArray(existing) ? existing : [];
  const inc = Array.isArray(incoming) ? incoming : [];
  if (!inc.length) return trimPoints(ex, maxPoints);
  if (!ex.length) {
    const only = dedupeByT(inc);
    only.sort((a, b) => tsMs(a.t) - tsMs(b.t));
    return trimPoints(only, maxPoints);
  }
  const lastMs = tsMs(ex[ex.length - 1].t);
  const fresh = dedupeByT(inc);
  let appendable = Number.isFinite(lastMs) && fresh.length > 0;
  if (appendable) {
    for (const p of fresh) {
      if (!(tsMs(p.t) > lastMs)) {
        appendable = false;
        break;
      }
    }
  }
  if (appendable) return trimPoints(ex.concat(fresh), maxPoints);
  const byT = /* @__PURE__ */ new Map();
  for (const p of ex) {
    if (p && p.t) byT.set(p.t, p);
  }
  for (const p of inc) {
    if (p && p.t) byT.set(p.t, p);
  }
  const merged = Array.from(byT.values()).sort((a, b) => tsMs(a.t) - tsMs(b.t));
  return trimPoints(merged, maxPoints);
}
function dedupeByT(points) {
  if (points.length < 2) return points.slice();
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (let i = points.length - 1; i >= 0; i -= 1) {
    const p = points[i];
    if (!p || !p.t || seen.has(p.t)) continue;
    seen.add(p.t);
    out.push(p);
  }
  return out.reverse();
}
function unescapeLabel(raw) {
  return String(raw).replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

// src/metrics-store.ts
function createMetricsStore(options = {}) {
  const maxPoints = Math.max(1, options.maxPoints ?? MAX_POINTS_PER_SERIES);
  const flushMs = options.flushMs ?? 250;
  const acceptSeries = options.acceptSeries ?? (() => true);
  const now = options.now ?? (() => Date.now());
  const series = /* @__PURE__ */ new Map();
  const latest = /* @__PURE__ */ new Map();
  const latestTs = /* @__PURE__ */ new Map();
  let pending = [];
  let fromMs = Number.NEGATIVE_INFINITY;
  let timer = null;
  const listeners = /* @__PURE__ */ new Set();
  function push(key, t, v) {
    if (!Number.isFinite(v)) return;
    const k = normalizeSeriesKey(key);
    if (!acceptSeries(k) && !acceptSeries(key)) return;
    latest.set(k, v);
    latestTs.set(k, t);
    pending.push({ key: k, t, v });
  }
  function ingestFrame(frame) {
    if (!frame || typeof frame !== "object") return;
    const ts = frame.ts != null ? frame.ts : frame.tMs != null ? frame.tMs : now();
    const iso = typeof ts === "number" ? new Date(ts).toISOString() : String(ts);
    const samples = frame.samples;
    if (samples && typeof samples === "object") {
      for (const [key, pts] of Object.entries(samples)) {
        if (!Array.isArray(pts)) continue;
        for (const pair of pts) {
          if (!Array.isArray(pair) || pair.length < 2) continue;
          const ms = Number(pair[0]);
          const v = Number(pair[1]);
          if (!Number.isFinite(ms) || !Number.isFinite(v)) continue;
          push(key, new Date(ms).toISOString(), v);
        }
      }
    }
    const metrics = frame.metrics;
    if (metrics && typeof metrics === "object") {
      for (const [key, raw] of Object.entries(metrics)) {
        if (raw && typeof raw === "object" && !Array.isArray(raw) && "value" in raw) {
          const row = raw;
          const seriesKey = row.component ? `${key}@${row.component}` : key;
          push(seriesKey, iso, Number(row.value));
        } else {
          push(key, iso, Number(raw));
        }
      }
    }
    const values = frame.values;
    if (values && typeof values === "object") {
      for (const [key, v] of Object.entries(values)) push(key, iso, Number(v));
    }
  }
  function flush() {
    if (!pending.length) return;
    const points = pending;
    pending = [];
    const byKey = /* @__PURE__ */ new Map();
    for (const p of points) {
      let list = byKey.get(p.key);
      if (!list) {
        list = [];
        byKey.set(p.key, list);
      }
      list.push({ t: p.t, v: p.v });
    }
    const changed = [];
    for (const [key, incoming] of byKey) {
      const existing = series.get(key) || [];
      const merged = trimPointsSince(mergeTrimPoints(existing, incoming, maxPoints), fromMs, maxPoints);
      series.set(key, merged);
      changed.push(key);
    }
    if (changed.length) {
      for (const listener of listeners) listener(changed);
    }
  }
  function setRange(nextFromMs) {
    fromMs = Number.isFinite(nextFromMs) ? nextFromMs : Number.NEGATIVE_INFINITY;
    for (const [key, points] of series) {
      const trimmed = trimPointsSince(points, fromMs, maxPoints);
      if (trimmed.length) series.set(key, trimmed);
      else series.delete(key);
    }
  }
  function start() {
    if (timer || flushMs <= 0) return;
    timer = setInterval(flush, flushMs);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  return {
    ingestFrame,
    pushPoint: push,
    flush,
    setRange,
    getSeries: (key) => series.get(normalizeSeriesKey(key)) || [],
    getLatest: (key) => latest.get(normalizeSeriesKey(key)),
    getLatestTs: (key) => latestTs.get(normalizeSeriesKey(key)),
    latestMap: () => Object.fromEntries(latest),
    latestKeys: () => Array.from(latest.keys()),
    getKeys: () => Array.from(series.keys()),
    clear() {
      series.clear();
      latest.clear();
      latestTs.clear();
      pending = [];
    },
    start,
    stop,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
}

// src/qos.ts
var QOS_STEPS = Object.freeze([
  Object.freeze({ width: 1280, height: 720, fps: 20 }),
  Object.freeze({ width: 854, height: 480, fps: 12 }),
  Object.freeze({ width: 640, height: 360, fps: 8 })
]);
var QOS_FPS_LOW_MS = 1e3;
var QOS_RECOVER_FPS = 30;
var QOS_DEFAULT_PRIORITY = 50;
var QOS_COORDINATE_COOLDOWN_MS = 1e3;
function rttFromPing(msg, now) {
  if (!msg || msg.type !== "qos.ping") return null;
  if (Number.isFinite(msg.rtt)) return msg.rtt;
  if (Number.isFinite(msg.t) && Number.isFinite(now)) return Math.max(0, now - msg.t);
  return null;
}
function createQosController(options) {
  const streamId = String(options.streamId || "");
  const transport = typeof options.transport === "function" ? options.transport : null;
  const priority = Number.isFinite(options.priority) ? Number(options.priority) : QOS_DEFAULT_PRIORITY;
  let step = 0;
  let rtt = null;
  let latest = null;
  const emit = (reason) => {
    const tier = QOS_STEPS[step];
    const profile = {
      type: "qos.profile",
      streamId,
      fps: tier.fps,
      width: tier.width,
      height: tier.height,
      reason
    };
    if (transport) transport(profile);
    latest = profile;
    return profile;
  };
  return {
    streamId,
    priority,
    get step() {
      return step;
    },
    get maxStep() {
      return QOS_STEPS.length - 1;
    },
    notePing(msg, now) {
      const next = rttFromPing(msg, now);
      if (next == null || msg.streamId && String(msg.streamId) !== streamId) return;
      rtt = next;
    },
    degrade(reason = "fps") {
      if (step >= QOS_STEPS.length - 1) return null;
      step += 1;
      return emit(reason);
    },
    recover(reason = "fps") {
      if (step <= 0) return null;
      step -= 1;
      return emit(reason);
    },
    get rtt() {
      return rtt;
    },
    get latest() {
      return latest;
    }
  };
}
function coordinateQos(controllers, sample, now, state = {}) {
  const list = [...controllers];
  if (!list.length) return state;
  const lowForMs = sample && Number(sample.lowForMs) > 0 ? Number(sample.lowForMs) : 0;
  const fps = sample && Number.isFinite(sample.fps) ? sample.fps : 60;
  const low = lowForMs >= QOS_FPS_LOW_MS;
  const headroom = fps >= QOS_RECOVER_FPS;
  if (!low && !headroom) return state;
  if (now - (state.lastChangeAt || 0) < QOS_COORDINATE_COOLDOWN_MS) return state;
  if (low) {
    const target = list.filter((c) => c.step < c.maxStep).sort((a, b) => a.priority - b.priority)[0];
    if (target) {
      target.degrade("fps");
      state.lastChangeAt = now;
    }
  } else {
    const target = list.filter((c) => c.step > 0).sort((a, b) => b.priority - a.priority)[0];
    if (target) {
      target.recover("fps");
      state.lastChangeAt = now;
    }
  }
  return state;
}

// src/camera-streams.ts
var CAMERA_STREAM_PRIORITY = 80;
function normalizeCameras(raw) {
  const body = raw && typeof raw === "object" ? raw : {};
  const list = Array.isArray(body.cameras) ? body.cameras : [];
  return list.filter((cam) => !!cam && typeof cam === "object").map((cam) => {
    const id = String(cam.cameraId || cam.id || "");
    return {
      ...cam,
      cameraId: id,
      label: typeof cam.label === "string" ? cam.label : id,
      enabled: cam.enabled !== false,
      priority: cameraPriority(cam)
    };
  }).filter((cam) => !!cam.cameraId);
}
function cameraPriority(cam) {
  const p = Number(cam && cam.priority);
  return Number.isFinite(p) ? p : CAMERA_STREAM_PRIORITY;
}
function priorityFpsCap(priority) {
  if (priority <= 30) return 8;
  if (priority <= 60) return 15;
  if (priority <= 85) return 30;
  return 60;
}
function buildMjpegUrl(baseUrl, cameraId, options = {}) {
  const base = String(baseUrl || "").replace(/\/+$/, "");
  const requested = Number(options.fps) > 0 ? Number(options.fps) : 15;
  const capByPriority = options.capByPriority !== false;
  const priority = Number.isFinite(options.priority) ? Number(options.priority) : CAMERA_STREAM_PRIORITY;
  const fps = capByPriority ? Math.min(requested, priorityFpsCap(priority)) : requested;
  const params = new URLSearchParams({ camera: cameraId, fps: String(fps) });
  if (Number(options.maxWidth) > 0) params.set("maxWidth", String(options.maxWidth));
  return `${base}/api/streams/mjpeg?${params.toString()}`;
}
function sortCamerasByPriority(cameras) {
  return [...cameras].sort((a, b) => cameraPriority(b) - cameraPriority(a));
}

// src/route-scoring.ts
var DEGRADED_RTT_MS = 150;
var DEGRADED_LOSS_PCT = 2;
function routeModel(route) {
  if (!route) return "other";
  if (route.model === "region_proxy" || route.model === "p2p") return route.model;
  const blob = `${route.routeType || ""} ${route.kind || ""} ${route.id || ""} ${route.name || ""}`.toLowerCase();
  if (/registry|region|relay|proxy|twin/.test(blob)) return "region_proxy";
  if (/p2p|edge|intranet|direct|stun|runtime|turn/.test(blob)) return "p2p";
  return "other";
}
function routeQosState(route) {
  if (!route || route.reachable === false || route.role === "down") return "offline";
  const used = !!(route.qosActive || route.isCurrent || route.role === "primary" || route.role === "redundant");
  if (used && !route.qosDegraded) return "active";
  const latency = Number(route.latency);
  const slow = Number.isFinite(latency) && latency >= DEGRADED_RTT_MS;
  const lossy = route.packetLoss != null && Number(route.packetLoss) >= DEGRADED_LOSS_PCT;
  if (route.qosDegraded || (slow || lossy) && !used) return "degraded";
  if (used) return "active";
  return "standby";
}
function metricsRouteKind(candidate) {
  const url = candidate && typeof candidate.url === "string" ? candidate.url.trim() : "";
  if (!url) return null;
  if (/^(stun|stuns|turn|turns):/i.test(url)) return null;
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
  const port = parsed.port || (parsed.protocol === "https:" ? "443" : "80");
  const host = parsed.hostname;
  if ((host === "localhost" || host === "127.0.0.1") && (port === "80" || port === "443")) return null;
  const type = String(
    candidate && (candidate.routeType || candidate.route_type || candidate.kind) || ""
  ).toLowerCase();
  if (type === "ble") return null;
  if (type === "registry_relay" || type === "registry" || type === "region_proxy") return "region_proxy";
  if (type === "p2p_direct" || type === "intranet" || type === "edge" || type === "p2p" || type === "wifi_direct" || type === "lan_mdns" || type === "cluster_peer_relay") {
    return "p2p";
  }
  return null;
}
function bestLatencyByModel(routes) {
  const out = { region_proxy: null, p2p: null };
  for (const route of routes || []) {
    if (!route || route.reachable === false) continue;
    const model = routeModel(route);
    if (model !== "region_proxy" && model !== "p2p") continue;
    const ms = Number(route.latency);
    if (!Number.isFinite(ms) || ms >= 9999) continue;
    if (out[model] == null || ms < out[model]) out[model] = ms;
  }
  return out;
}
function pickPrimaryRoute(routes) {
  const usable = (routes || []).filter(
    (r) => r && r.reachable !== false && !r.fanUnsupported && metricsRouteKind(r) != null
  );
  if (!usable.length) return null;
  const score = (r) => {
    const kind = metricsRouteKind(r);
    const kindWeight = kind === "p2p" ? 0 : 1;
    const latency = Number(r.latency);
    return kindWeight * 1e6 + (Number.isFinite(latency) ? latency : 999999);
  };
  return usable.slice().sort((a, b) => score(a) - score(b))[0];
}

// src/client.ts
var HISTORY_MAX_CHUNKS = 24;
function createLiveMetricsClient(options) {
  const store = createMetricsStore({
    flushMs: options.flushMs,
    maxPoints: options.maxPoints,
    now: options.now
  });
  const gate = createArrivalGate({ now: options.now });
  let routes = [];
  let primary = null;
  let socket = null;
  let session = null;
  let forceParallel = false;
  let cameras = [];
  let connected = false;
  function handleFrame(routeId, raw) {
    let frame;
    try {
      frame = JSON.parse(raw);
    } catch {
      return;
    }
    if (!frame || typeof frame !== "object") return;
    if (frame.type === "tunnel" || frame.type === "ping" || frame.type === "qos") return;
    const decision = gate.consider({
      routeId,
      seq: frame.seq,
      ts: frame.ts != null ? frame.ts : frame.tMs,
      forceParallel
    });
    if (!decision.accepted) return;
    store.ingestFrame(frame);
  }
  async function connect() {
    if (connected) return;
    routes = await options.fetchRoutes() || [];
    primary = pickPrimaryRoute(routes);
    if (!primary) return;
    session = await options.openSession(primary);
    if (!session) return;
    socket = options.openSocket(primary, session.sessionId);
    socket.onMessage((data) => handleFrame(primary.id, data));
    socket.onOpen(() => {
      socket?.send(JSON.stringify({ type: "select", mode: "all" }));
    });
    store.start();
    connected = true;
  }
  function disconnect() {
    store.stop();
    if (socket) socket.close();
    socket = null;
    session = null;
    connected = false;
  }
  return {
    connect,
    disconnect,
    subscribe: (listener) => store.subscribe(listener),
    getStore: () => store,
    getRoutes: () => routes,
    getPrimaryRoute: () => primary,
    setForceParallel(force) {
      forceParallel = !!force;
      gate.reset();
    },
    getCameras: () => cameras,
    async refreshCameras() {
      const base = session?.baseUrl || primary && primary.url || "";
      if (!base || !options.fetchCameras) return cameras;
      cameras = normalizeCameras(await options.fetchCameras(base));
      return cameras;
    },
    async startCamera(cameraId, opts = {}) {
      const base = session?.baseUrl || primary && primary.url || "";
      if (!base || !options.cameraCommand) return null;
      const cam = cameras.find((c) => c.cameraId === cameraId);
      const ok = await options.cameraCommand(base, cameraId, "prepare", {
        ttlSec: 300,
        ...Number(opts.maxWidth) > 0 ? { maxWidth: Number(opts.maxWidth) } : {}
      });
      if (!ok) return null;
      return buildMjpegUrl(base, cameraId, { ...opts, priority: cam?.priority });
    },
    async stopCamera(cameraId) {
      const base = session?.baseUrl || primary && primary.url || "";
      if (!base || !options.cameraCommand) return;
      await options.cameraCommand(base, cameraId, "sleep", {});
    },
    async loadHistory({ from, to, maxChunks = HISTORY_MAX_CHUNKS }) {
      if (!options.fetchHistory) return;
      let before;
      for (let i = 0; i < maxChunks; i += 1) {
        const page = await options.fetchHistory({ from, to, before });
        if (!page) break;
        for (const row of page.rows || []) store.ingestFrame(row);
        store.flush();
        if (!page.hasMore || !page.nextBefore) break;
        before = page.nextBefore;
      }
    }
  };
}

// src/shared-stream.ts
var DEFAULT_CHANNEL_PREFIX = "anx-mjpeg-hub";
function createSharedMjpegHub(options = {}) {
  const channelPrefix = options.channelPrefix || DEFAULT_CHANNEL_PREFIX;
  const claimDelayMs = options.claimDelayMs ?? 150;
  const heartbeatMs = options.heartbeatMs ?? 1e3;
  const ownerTimeoutMs = options.ownerTimeoutMs ?? 3e3;
  const now = options.now ?? (() => Date.now());
  const createChannel = options.createChannel ?? ((name) => {
    try {
      return typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(name) : null;
    } catch (_) {
      return null;
    }
  });
  const entries = /* @__PURE__ */ new Map();
  function channelName(key) {
    return `${channelPrefix}:${key}`;
  }
  function ensure(key, url) {
    let entry = entries.get(key);
    if (entry) {
      entry.url = url;
      return entry;
    }
    entry = {
      key,
      url,
      subscribers: /* @__PURE__ */ new Set(),
      channel: createChannel(channelName(key)),
      isOwner: false,
      controller: null,
      claimTimer: null,
      heartbeatTimer: null,
      lastOwnerAt: 0,
      seq: 0,
      lastFrame: null
    };
    entries.set(key, entry);
    if (entry.channel) {
      entry.channel.addEventListener("message", (ev) => onChannelMessage(entry, ev.data));
    }
    return entry;
  }
  function onChannelMessage(entry, raw) {
    const msg = raw;
    if (!msg || msg.key !== entry.key) return;
    if (msg.type === "owner") {
      entry.lastOwnerAt = now();
      if (entry.isOwner) {
        if ((msg.seq ?? 0) < entry.seq) stopOwner(entry);
      }
      return;
    }
    if (msg.type === "frame" && msg.data) {
      entry.lastOwnerAt = now();
      entry.lastFrame = msg.data;
      deliver(entry, msg.data);
    }
  }
  function deliver(entry, frame) {
    for (const sub of entry.subscribers) {
      try {
        sub.onFrame(frame);
      } catch (_) {
      }
    }
  }
  function startOwner(entry) {
    if (entry.isOwner) return;
    entry.isOwner = true;
    entry.controller = new AbortController();
    entry.heartbeatTimer = setInterval(() => {
      post(entry, { type: "owner", key: entry.key, seq: entry.seq });
    }, heartbeatMs);
    post(entry, { type: "owner", key: entry.key, seq: entry.seq });
    void pump(entry);
  }
  function stopOwner(entry) {
    entry.isOwner = false;
    if (entry.heartbeatTimer) clearInterval(entry.heartbeatTimer);
    entry.heartbeatTimer = null;
    if (entry.controller) {
      try {
        entry.controller.abort();
      } catch (_) {
      }
      entry.controller = null;
    }
  }
  function post(entry, msg) {
    try {
      entry.channel?.postMessage(msg);
    } catch (_) {
    }
  }
  async function pump(entry) {
    const controller = entry.controller;
    if (!controller) return;
    try {
      const resp = await fetch(entry.url, { signal: controller.signal });
      if (!resp.ok || !resp.body) return;
      const reader = resp.body.getReader();
      let buf = new Uint8Array(0);
      for (; ; ) {
        const { value, done } = await reader.read();
        if (done || !entry.isOwner) break;
        if (value && value.length) {
          const merged = new Uint8Array(buf.length + value.length);
          merged.set(buf, 0);
          merged.set(value, buf.length);
          buf = merged;
        }
        for (; ; ) {
          const start = indexOfMarker(buf, 255, 216);
          if (start < 0) {
            if (buf.length > 1e6) buf = new Uint8Array(0);
            break;
          }
          const end = indexOfMarker(buf, 255, 217, start + 2);
          if (end < 0) {
            buf = buf.slice(start);
            break;
          }
          const jpeg = buf.slice(start, end + 2);
          buf = buf.slice(end + 2);
          entry.seq += 1;
          entry.lastFrame = jpeg.buffer.slice(jpeg.byteOffset, jpeg.byteOffset + jpeg.byteLength);
          deliver(entry, entry.lastFrame);
          post(entry, { type: "frame", key: entry.key, seq: entry.seq, data: entry.lastFrame });
        }
      }
    } catch (_) {
    }
  }
  function indexOfMarker(buf, a, b, from = 0) {
    for (let i = from; i + 1 < buf.length; i += 1) {
      if (buf[i] === a && buf[i + 1] === b) return i;
    }
    return -1;
  }
  function scheduleClaim(entry) {
    if (entry.isOwner || entry.claimTimer) return;
    entry.claimTimer = setTimeout(() => {
      entry.claimTimer = null;
      if (!entry.subscribers.size) return;
      if (now() - entry.lastOwnerAt >= ownerTimeoutMs) startOwner(entry);
      else scheduleClaim(entry);
    }, claimDelayMs);
  }
  function subscribe(key, url, onFrame) {
    if (!key || !url) return () => {
    };
    const entry = ensure(key, url);
    const sub = { onFrame };
    entry.subscribers.add(sub);
    if (entry.lastFrame) {
      try {
        onFrame(entry.lastFrame);
      } catch (_) {
      }
    }
    if (!entry.isOwner) scheduleClaim(entry);
    return () => {
      entry.subscribers.delete(sub);
      if (entry.subscribers.size === 0) {
        if (entry.claimTimer) clearTimeout(entry.claimTimer);
        entry.claimTimer = null;
        stopOwner(entry);
        entry.lastFrame = null;
        entries.delete(key);
        try {
          entry.channel?.close?.();
        } catch (_) {
        }
      }
    };
  }
  function stats(key) {
    const entry = entries.get(key);
    if (!entry) return null;
    return { subscribers: entry.subscribers.size, owner: entry.isOwner };
  }
  return { subscribe, stats };
}

// src/session-registry.ts
var DEFAULT_TTL_MS = 9e4;
var DEFAULT_STORAGE_KEY = "anx-live-session-registry";
var DEFAULT_CHANNEL = "anx-live-session-registry";
function randomTabId() {
  return `tab-${Math.random().toString(36).slice(2, 10)}`;
}
function isActive(status) {
  return status === "connecting" || status === "live";
}
function createSessionRegistry(options = {}) {
  const now = options.now || (() => Date.now());
  const ttlMs = options.ttlMs ?? DEFAULT_TTL_MS;
  const storageKey = options.storageKey ?? DEFAULT_STORAGE_KEY;
  const channelName = options.channelName ?? DEFAULT_CHANNEL;
  const tabId = options.tabId || randomTabId();
  const storage = options.storage !== void 0 ? options.storage : typeof localStorage !== "undefined" ? localStorage : null;
  const channel = options.channel !== void 0 ? options.channel : typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(channelName) : null;
  const sessions = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  function snapshot() {
    return [...sessions.values()].map((row) => ({ ...row })).sort((a, b) => a.startedAt - b.startedAt);
  }
  function emit() {
    const list2 = snapshot();
    for (const fn of listeners) {
      try {
        fn(list2);
      } catch {
      }
    }
  }
  function persist() {
    if (!storage) return;
    try {
      storage.setItem(storageKey, JSON.stringify(snapshot()));
    } catch {
    }
  }
  function broadcast() {
    if (!channel) return;
    try {
      channel.postMessage({ kind: "sessions", from: tabId, rows: snapshot() });
    } catch {
    }
  }
  function commit() {
    persist();
    broadcast();
    emit();
  }
  function hydrate() {
    if (!storage) return;
    let rows = null;
    try {
      rows = JSON.parse(storage.getItem(storageKey) || "[]");
    } catch {
      rows = null;
    }
    if (!Array.isArray(rows)) return;
    for (const row of rows) {
      if (!row || typeof row !== "object") continue;
      const rec = row;
      if (!rec.assetId) continue;
      sessions.set(String(rec.assetId), { ...rec, assetId: String(rec.assetId) });
    }
  }
  function mergeRemote(rows) {
    if (!Array.isArray(rows)) return;
    let changed = false;
    for (const row of rows) {
      if (!row || typeof row !== "object") continue;
      const rec = row;
      if (!rec.assetId) continue;
      const id = String(rec.assetId);
      const existing = sessions.get(id);
      if (!existing || (rec.updatedAt || 0) >= (existing.updatedAt || 0)) {
        sessions.set(id, { ...rec, assetId: id });
        changed = true;
      }
    }
    if (changed) emit();
  }
  function onMessage(ev) {
    const msg = ev && ev.data;
    if (!msg || msg.kind !== "sessions" || msg.from === tabId) return;
    mergeRemote(msg.rows);
  }
  if (channel) {
    try {
      channel.addEventListener("message", onMessage);
    } catch {
    }
  }
  hydrate();
  function register(input) {
    const assetId = String(input.assetId);
    const ts = now();
    const existing = sessions.get(assetId);
    const row = {
      ...existing || {},
      ...input,
      assetId,
      ownerTabId: tabId,
      startedAt: existing?.startedAt ?? ts,
      updatedAt: ts,
      expiresAt: ts + ttlMs,
      status: input.status ?? existing?.status ?? "connecting"
    };
    sessions.set(assetId, row);
    commit();
    return { ...row };
  }
  function update(assetId, patch) {
    const id = String(assetId);
    const existing = sessions.get(id);
    if (!existing) return null;
    const ts = now();
    const row = {
      ...existing,
      ...patch,
      assetId: id,
      ownerTabId: existing.ownerTabId,
      startedAt: existing.startedAt,
      updatedAt: ts,
      expiresAt: ts + ttlMs
    };
    sessions.set(id, row);
    commit();
    return { ...row };
  }
  function heartbeat(assetId) {
    const id = String(assetId);
    const existing = sessions.get(id);
    if (!existing) return;
    const ts = now();
    existing.updatedAt = ts;
    existing.expiresAt = ts + ttlMs;
    commit();
  }
  function get(assetId) {
    const row = sessions.get(String(assetId));
    return row ? { ...row } : null;
  }
  function activeForAsset(assetId) {
    const row = sessions.get(String(assetId));
    if (!row || !isActive(row.status)) return null;
    if (row.expiresAt <= now()) return null;
    return { ...row };
  }
  function list() {
    return snapshot();
  }
  function release(assetId) {
    const id = String(assetId);
    if (!sessions.delete(id)) return;
    commit();
  }
  function cleanupExpired() {
    const ts = now();
    const removed = [];
    for (const [id, row] of sessions) {
      if (row.expiresAt <= ts) {
        sessions.delete(id);
        removed.push(id);
      }
    }
    if (removed.length) commit();
    return removed;
  }
  function subscribe(fn) {
    if (typeof fn !== "function") return () => {
    };
    listeners.add(fn);
    return () => listeners.delete(fn);
  }
  function close() {
    if (channel) {
      try {
        channel.removeEventListener("message", onMessage);
      } catch {
      }
      try {
        channel.close?.();
      } catch {
      }
    }
    listeners.clear();
  }
  return {
    tabId,
    register,
    update,
    heartbeat,
    get,
    activeForAsset,
    list,
    release,
    cleanupExpired,
    subscribe,
    close
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CAMERA_STREAM_PRIORITY,
  DEGRADED_LOSS_PCT,
  DEGRADED_RTT_MS,
  MAX_POINTS_PER_SERIES,
  QOS_COORDINATE_COOLDOWN_MS,
  QOS_DEFAULT_PRIORITY,
  QOS_FPS_LOW_MS,
  QOS_RECOVER_FPS,
  QOS_STEPS,
  baseMetricId,
  bestLatencyByModel,
  buildMjpegUrl,
  cameraPriority,
  coordinateQos,
  createArrivalGate,
  createLiveMetricsClient,
  createMetricsStore,
  createQosController,
  createSessionRegistry,
  createSharedMjpegHub,
  mergeTrimPoints,
  metricsRouteKind,
  normalizeCameras,
  normalizeSeriesKey,
  parseSeriesKey,
  pickPrimaryRoute,
  priorityFpsCap,
  routeModel,
  routeQosState,
  rttFromPing,
  sortCamerasByPriority,
  trimPoints,
  trimPointsSince,
  tsMs
});
