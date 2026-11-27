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
  buildSceneStatusUrl: () => buildSceneStatusUrl,
  createLocalPrediction: () => createLocalPrediction,
  createLocalSceneClient: () => createLocalSceneClient,
  createRemoteSceneClient: () => createRemoteSceneClient,
  createSceneClient: () => createSceneClient,
  createSceneClientAsync: () => createSceneClientAsync,
  fetchSceneJoinTicket: () => fetchSceneJoinTicket,
  probeSceneServer: () => probeSceneServer,
  shouldUseRemoteSceneClient: () => shouldUseRemoteSceneClient
});
module.exports = __toCommonJS(index_exports);

// src/join-ticket.ts
async function fetchSceneJoinTicket(opts) {
  const base = String(opts.baseUrl || "").replace(/\/$/, "");
  const roomId = String(opts.roomId || "");
  if (!base || !roomId) {
    throw new Error("fetchSceneJoinTicket requires baseUrl and roomId");
  }
  const fetchFn = opts.fetchFn || (typeof fetch === "function" ? fetch.bind(globalThis) : null);
  if (!fetchFn) throw new Error("fetch unavailable");
  const kind = opts.kind || "user";
  const params = new URLSearchParams({ kind });
  if (opts.ttlSeconds != null && Number.isFinite(opts.ttlSeconds)) {
    params.set("ttlSeconds", String(opts.ttlSeconds));
  }
  const url = `${base}/inference/scene/${encodeURIComponent(roomId)}/join-ticket?${params}`;
  const headers = { Accept: "application/json" };
  if (opts.token) headers.Authorization = `Bearer ${opts.token}`;
  const res = await fetchFn(url, {
    method: "GET",
    headers,
    credentials: "include"
  });
  if (!res?.ok) {
    throw new Error(`join_ticket_http_${res?.status ?? "error"}`);
  }
  const body = await res.json();
  const token = String(body.token || body.joinTicket || "");
  if (!token) throw new Error("join_ticket_missing_token");
  return {
    token,
    expiresAt: String(body.expiresAt || body.exp || ""),
    jti: String(body.jti || body.jwtId || ""),
    roomId: String(body.roomId || roomId),
    kind: body.kind || kind
  };
}

// src/probe.ts
async function probeSceneServer(opts) {
  if (!opts?.statusUrl) return false;
  const fetchFn = opts.fetchFn || (typeof fetch === "function" ? fetch.bind(globalThis) : null);
  if (!fetchFn) return false;
  try {
    const res = await fetchFn(opts.statusUrl, {
      method: "GET",
      headers: opts.headers || {},
      credentials: "include"
    });
    if (!res?.ok) return false;
    const body = await res.json();
    return Boolean(body && body.ok && body.scene === "available");
  } catch {
    return false;
  }
}
function buildSceneStatusUrl(roomId, httpBase) {
  const base = String(httpBase || "").replace(/\/$/, "");
  const rid = encodeURIComponent(String(roomId || ""));
  return `${base}/inference/scene/${rid}/status`;
}

// src/prediction.ts
function createLocalPrediction(enabled = false) {
  let predicted = null;
  return {
    enabled: !!enabled,
    setPose(pose) {
      if (!this.enabled) return;
      predicted = pose ? { ...pose } : null;
    },
    getPose() {
      return predicted;
    },
    reconcile(serverPose) {
      if (!this.enabled) return serverPose || null;
      predicted = serverPose ? { ...serverPose } : null;
      return predicted;
    },
    clear() {
      predicted = null;
    }
  };
}

// src/presence.ts
var PRESENCE_STORAGE_KEY = "anx.clusterPlay.presence.v1";
var SPAWN_POSE = Object.freeze({ x: 0, y: 0, z: 0, yaw: 0 });
var DEFAULT_MAX_AGE_MS = 30 * 60 * 1e3;
var DEFAULT_MAX_POSES = 48;
var DEFAULT_GIVE_UP_MS = 2e4;
var MOVING_KINDS = /* @__PURE__ */ new Set(["avatar", "user", "agent", "asset_agent"]);
function isMovingParticipant(ent) {
  if (!ent || typeof ent !== "object") return false;
  const e = ent;
  if (!e.id) return false;
  if (e.id === "local-player") return true;
  return MOVING_KINDS.has(String(e.kind || "").toLowerCase());
}
function isSpawnPose(pose) {
  if (!pose || typeof pose !== "object") return true;
  const p = pose;
  const x = Number(p.x);
  const y = Number(p.y);
  const z = Number(p.z);
  const yaw = Number(p.yaw);
  const nx = Number.isFinite(x) ? x : 0;
  const ny = Number.isFinite(y) ? y : 0;
  const nz = Number.isFinite(z) ? z : 0;
  const nyaw = Number.isFinite(yaw) ? yaw : 0;
  return nx === SPAWN_POSE.x && ny === SPAWN_POSE.y && nz === SPAWN_POSE.z && nyaw === SPAWN_POSE.yaw;
}
function presenceVisual(connection) {
  if (connection === "reconnecting") return { opacity: 0.45, symbol: "reconnecting" };
  if (connection === "lost") return { opacity: 0.28, symbol: "lost" };
  return { opacity: 1, symbol: null };
}
function nextConnection(prev, opts = { socketDown: false }) {
  const socketDown = !!opts.socketDown;
  if (!socketDown) return "live";
  const giveUpMs = Number.isFinite(opts.giveUpMs) ? opts.giveUpMs : DEFAULT_GIVE_UP_MS;
  const sinceMs = Number.isFinite(opts.sinceMs) ? opts.sinceMs : 0;
  if (sinceMs >= giveUpMs) return "lost";
  if (prev === "lost" && sinceMs >= giveUpMs) return "lost";
  return "reconnecting";
}
function normalizeRoomKey(roomKey) {
  const s = roomKey == null || roomKey === "" ? "local" : String(roomKey);
  return s || "local";
}
function resolveStorage(storage) {
  if (storage) return storage;
  if (typeof localStorage !== "undefined") return localStorage;
  return null;
}
function readAll(storage) {
  if (!storage) return { rooms: {} };
  try {
    const raw = JSON.parse(storage.getItem(PRESENCE_STORAGE_KEY) || "null");
    if (!raw || typeof raw !== "object") return { rooms: {} };
    const rooms = raw.rooms && typeof raw.rooms === "object" ? raw.rooms : {};
    return { rooms: { ...rooms } };
  } catch {
    return { rooms: {} };
  }
}
function writeAll(storage, data) {
  if (!storage) return;
  try {
    storage.setItem(PRESENCE_STORAGE_KEY, JSON.stringify(data));
  } catch {
  }
}
function loadPoses(roomKey, storage) {
  const key = normalizeRoomKey(roomKey);
  const store = resolveStorage(storage);
  const all = readAll(store);
  const room = all.rooms[key];
  if (!room || typeof room !== "object") return [];
  const poses = room.poses;
  return Array.isArray(poses) ? [...poses] : [];
}
function rememberPose(roomKey, rec, opts) {
  if (!rec?.entityId) return;
  const key = normalizeRoomKey(roomKey);
  const store = resolveStorage(opts?.storage);
  const all = readAll(store);
  const roomRaw = all.rooms[key];
  const room = roomRaw && typeof roomRaw === "object" ? { ...roomRaw } : { poses: [] };
  const poses = Array.isArray(room.poses) ? [...room.poses] : [];
  const now = opts?.now ?? Date.now();
  const idx = poses.findIndex((p) => p.entityId === rec.entityId);
  const next = { ...rec, updatedAt: now };
  if (idx >= 0) poses[idx] = next;
  else poses.push(next);
  const trimmed = poses.slice(-DEFAULT_MAX_POSES);
  all.rooms[key] = { ...room, poses: trimmed };
  writeAll(store, all);
}
function mergePoses(entities, cached) {
  const byId = /* @__PURE__ */ new Map();
  for (const c of cached) {
    if (c?.entityId) byId.set(c.entityId, c);
  }
  return entities.map((ent) => {
    if (!ent?.id) return ent;
    const cache = byId.get(ent.id);
    if (!cache) return ent;
    const pose = ent.pose || {};
    if (!isSpawnPose(pose)) return ent;
    return {
      ...ent,
      pose: {
        ...pose,
        x: cache.x ?? pose.x,
        y: cache.y ?? pose.y,
        z: cache.z ?? pose.z,
        yaw: cache.yaw ?? pose.yaw
      }
    };
  });
}
function rememberEntities(roomKey, entities, opts) {
  for (const ent of entities) {
    if (!isMovingParticipant(ent)) continue;
    const p = ent.pose || {};
    rememberPose(
      roomKey,
      {
        entityId: ent.id,
        x: p.x,
        y: p.y,
        z: p.z,
        yaw: p.yaw
      },
      opts
    );
  }
}
function stampPresenceOpacity(entities, connection) {
  const { opacity } = presenceVisual(connection);
  if (connection === "live") return entities;
  return entities.map((e) => ({
    ...e,
    presenceOpacity: isMovingParticipant(e) ? opacity : e.presenceOpacity
  }));
}

// src/local-client.ts
var seqCounter = 0;
function nextSeq() {
  seqCounter += 1;
  return seqCounter;
}
function createLocalSceneClient(options = {}) {
  const listeners = {
    snapshot: /* @__PURE__ */ new Set(),
    delta: /* @__PURE__ */ new Set(),
    marker: /* @__PURE__ */ new Set(),
    status: /* @__PURE__ */ new Set()
  };
  const entities = /* @__PURE__ */ new Map();
  let joined = false;
  let disposed = false;
  const prediction = createLocalPrediction(!!options.prediction);
  const roomKey = normalizeRoomKey(options.roomId);
  function emit(kind, payload) {
    listeners[kind]?.forEach((fn) => {
      try {
        fn(payload);
      } catch (err) {
        console.warn("[scene-client]", kind, err);
      }
    });
  }
  function snapshot() {
    const ents = stampPresenceOpacity(Array.from(entities.values()), "live");
    return {
      version: 1,
      mode: "local",
      seq: nextSeq(),
      entities: ents,
      tMs: Date.now(),
      presence: { connection: "live", ...presenceVisual("live"), viewportHookRequired: true }
    };
  }
  return {
    transport: "local-fallback",
    async join(seedEntities = []) {
      if (disposed) throw new Error("scene client disposed");
      entities.clear();
      const cached = loadPoses(roomKey);
      const merged = mergePoses(seedEntities || [], cached);
      for (const ent of merged) {
        if (ent?.id) entities.set(ent.id, { ...ent });
      }
      joined = true;
      emit("status", {
        joined: true,
        transport: "local-fallback",
        connection: "live",
        ...presenceVisual("live"),
        viewportHookRequired: true
      });
      const snap = snapshot();
      emit("snapshot", snap);
      return snap;
    },
    sendIntent(intent) {
      if (!joined || disposed || !intent?.op) {
        return { ok: false, reason: "not_joined" };
      }
      const seq = nextSeq();
      const op = String(intent.op);
      let entity = intent.entityId ? entities.get(intent.entityId) : void 0;
      if (op === "move" || op === "rotate" || op === "set_height") {
        if (!entity && intent.entityId) {
          entity = { id: intent.entityId, kind: intent.kind || "avatar", pose: {} };
          entities.set(entity.id, entity);
        }
        if (entity) {
          entity.pose = {
            ...entity.pose || {},
            ...intent.pose || {},
            x: intent.x != null ? intent.x : entity.pose?.x,
            y: intent.y != null ? intent.y : entity.pose?.y,
            z: intent.z != null ? intent.z : entity.pose?.z,
            yaw: intent.yaw != null ? intent.yaw : entity.pose?.yaw
          };
          if (intent.movementPrefs && typeof intent.movementPrefs === "object") {
            entity.movementPrefs = { ...entity.movementPrefs || {}, ...intent.movementPrefs };
          }
          if (intent.entityId === "local-player") prediction.setPose(entity.pose || {});
          if (isMovingParticipant(entity)) {
            rememberPose(roomKey, { entityId: entity.id, ...entity.pose });
          }
        }
      } else if (op === "place_ghost") {
        emit("delta", { seq, op, ghost: intent.ghost || null, tMs: Date.now() });
        return { ok: true, seq, predicted: true };
      } else if (op === "commit_place" || op === "place") {
        const placed = intent.entity;
        if (placed?.id) entities.set(placed.id, { ...placed });
      } else if (op === "remove" && intent.entityId) {
        entities.delete(intent.entityId);
      } else if (op === "clone" && intent.entity?.id) {
        entities.set(intent.entity.id, { ...intent.entity });
      } else if (op === "connect_interfaces") {
        emit("delta", { seq, op, connection: intent.connection || null, tMs: Date.now() });
        return { ok: true, seq };
      }
      const delta = {
        seq,
        op,
        entityId: intent.entityId || intent.entity?.id || null,
        entity: entity ? { ...entity } : intent.entity || null,
        tMs: Date.now()
      };
      emit("delta", delta);
      return { ok: true, seq, predicted: true };
    },
    on(event, handler) {
      if (!listeners[event]) listeners[event] = /* @__PURE__ */ new Set();
      listeners[event].add(handler);
      return () => this.off(event, handler);
    },
    off(event, handler) {
      listeners[event]?.delete(handler);
    },
    getSnapshot() {
      return snapshot();
    },
    dispose() {
      rememberEntities(roomKey, Array.from(entities.values()));
      disposed = true;
      joined = false;
      emit("status", { joined: false, disposed: true, connection: "live" });
      entities.clear();
      prediction.clear();
      Object.values(listeners).forEach((set) => set.clear());
    }
  };
}

// src/remote-client.ts
function createRemoteSceneClient(options) {
  const roomId = options.roomId;
  const socket = options.socket;
  if (!roomId || !socket || typeof socket.emit !== "function") {
    throw new Error("createRemoteSceneClient requires roomId and socket");
  }
  const listeners = {
    snapshot: /* @__PURE__ */ new Set(),
    delta: /* @__PURE__ */ new Set(),
    marker: /* @__PURE__ */ new Set(),
    status: /* @__PURE__ */ new Set(),
    joints: /* @__PURE__ */ new Set(),
    controlSession: /* @__PURE__ */ new Set(),
    cameraPermission: /* @__PURE__ */ new Set(),
    ping: /* @__PURE__ */ new Set()
  };
  const roomKey = normalizeRoomKey(roomId);
  const giveUpMs = Number.isFinite(options.giveUpMs) ? options.giveUpMs : DEFAULT_GIVE_UP_MS;
  let connection = "live";
  let downSince = null;
  let giveUpTimer = null;
  let lastSnap = {
    version: 1,
    mode: "server",
    roomId,
    seq: 0,
    entities: [],
    tMs: Date.now()
  };
  let joined = false;
  let disposed = false;
  const prediction = createLocalPrediction(!!options.prediction);
  const latestJoints = /* @__PURE__ */ new Map();
  function emitLocal(kind, payload) {
    listeners[kind]?.forEach((fn) => {
      try {
        fn(payload);
      } catch (err) {
        console.warn("[scene-client:remote]", kind, err);
      }
    });
  }
  function withPresence(snap) {
    if (!snap) return lastSnap;
    const ents = stampPresenceOpacity(snap.entities || [], connection);
    const visual = presenceVisual(connection);
    return {
      ...snap,
      entities: ents,
      presence: {
        connection,
        ...visual,
        viewportHookRequired: true
      }
    };
  }
  function publishConnectionStatus() {
    const visual = presenceVisual(connection);
    emitLocal("status", {
      joined,
      transport: "remote",
      connection,
      ...visual,
      roomId,
      viewportHookRequired: true,
      presenceEntityIds: (lastSnap.entities || []).filter(isMovingParticipant).map((e) => e.id)
    });
    if (joined && !disposed) {
      emitLocal("snapshot", withPresence(lastSnap));
    }
  }
  function clearGiveUpTimer() {
    if (giveUpTimer != null) {
      clearTimeout(giveUpTimer);
      giveUpTimer = null;
    }
  }
  function applySocketDown(down) {
    if (disposed) return;
    const now = Date.now();
    if (down) {
      if (downSince == null) downSince = now;
      const sinceMs = now - downSince;
      const next = nextConnection(connection, { socketDown: true, sinceMs, now, giveUpMs });
      if (next !== connection) {
        connection = next;
        publishConnectionStatus();
      }
      clearGiveUpTimer();
      if (connection === "reconnecting") {
        const remain = Math.max(0, giveUpMs - sinceMs);
        giveUpTimer = setTimeout(() => {
          giveUpTimer = null;
          if (disposed || downSince == null) return;
          applySocketDown(true);
        }, remain + 1);
      }
    } else {
      clearGiveUpTimer();
      downSince = null;
      if (connection !== "live") {
        connection = "live";
        publishConnectionStatus();
      } else {
        connection = "live";
      }
    }
  }
  function mergeAndStoreSnap(snap) {
    if (!snap) return snap;
    const cached = loadPoses(roomKey);
    const mergedEntities = mergePoses(snap.entities || [], cached);
    const next = { ...snap, entities: mergedEntities };
    rememberEntities(roomKey, mergedEntities);
    return next;
  }
  const onSnapshot = (snap) => {
    if (!snap || disposed) return;
    lastSnap = mergeAndStoreSnap(snap);
    joined = true;
    const local = (lastSnap.entities || []).find((e) => e.id === "local-player");
    if (local?.pose) prediction.reconcile(local.pose);
    emitLocal("snapshot", withPresence(lastSnap));
  };
  const onDelta = (delta) => {
    if (!delta || disposed) return;
    const d = delta;
    if (d.entity && d.entityId) {
      const ents = Array.isArray(lastSnap.entities) ? [...lastSnap.entities] : [];
      const idx = ents.findIndex((e) => e.id === d.entityId);
      if (d.op === "remove") {
        if (idx >= 0) ents.splice(idx, 1);
      } else if (idx >= 0) ents[idx] = d.entity;
      else ents.push(d.entity);
      lastSnap = {
        ...lastSnap,
        seq: d.seq || lastSnap.seq,
        entities: ents,
        tMs: d.tMs || Date.now()
      };
      if (isMovingParticipant(d.entity)) rememberPose(roomKey, { entityId: d.entity.id, ...d.entity.pose });
    }
    const stampedEntity = d.entity && isMovingParticipant(d.entity) ? stampPresenceOpacity([d.entity], connection)[0] : d.entity;
    emitLocal("delta", stampedEntity ? { ...d, entity: stampedEntity } : d);
  };
  const onJoints = (frame) => {
    const f = frame;
    if (!f || disposed || !f.assetId) return;
    latestJoints.set(f.assetId, { ...f.joints || {} });
    emitLocal("joints", frame);
  };
  const onControlSession = (payload) => {
    if (disposed) return;
    emitLocal("controlSession", payload);
  };
  const onCameraPermission = (payload) => {
    if (disposed) return;
    emitLocal("cameraPermission", payload);
  };
  const onDisconnect = () => applySocketDown(true);
  const onConnect = () => applySocketDown(false);
  let pingTimer = null;
  const onPong = (msg) => {
    const m = msg;
    if (disposed || !m || !Number.isFinite(Number(m.t))) return;
    emitLocal("ping", { rttMs: Math.max(0, Date.now() - Number(m.t)) });
  };
  function stopPing() {
    if (pingTimer != null) {
      clearInterval(pingTimer);
      pingTimer = null;
    }
  }
  function startPing() {
    if (pingTimer != null || disposed) return;
    const send = () => {
      if (disposed || !joined || connection !== "live") return;
      socket.emit("scene:ping", { roomId, t: Date.now() });
    };
    send();
    pingTimer = setInterval(send, 2e3);
  }
  socket.on("scene:snapshot", onSnapshot);
  socket.on("scene:delta", onDelta);
  socket.on("scene:joints", onJoints);
  socket.on("scene:control-session", onControlSession);
  socket.on("scene:camera-permission", onCameraPermission);
  socket.on("scene:pong", onPong);
  socket.on("disconnect", onDisconnect);
  socket.on("connect", onConnect);
  return {
    transport: "remote",
    async join(seedEntities = []) {
      if (disposed) throw new Error("scene client disposed");
      let joinTicket = options.joinTicket || null;
      if (!joinTicket && typeof options.fetchJoinTicket === "function") {
        const issued = await options.fetchJoinTicket();
        if (typeof issued === "string") joinTicket = issued;
        else joinTicket = issued && (issued.token || issued.joinTicket) || null;
      }
      if (!joinTicket) throw new Error("join_ticket_required");
      const kind = options.kind || "user";
      const cached = loadPoses(roomKey);
      const seeded = mergePoses(seedEntities || [], cached);
      return new Promise((resolve, reject) => {
        socket.emit(
          "scene:join",
          { roomId, seedEntities: seeded, joinTicket, kind },
          (ack) => {
            const a = ack;
            if (a && a.ok === false) {
              reject(new Error(a.reason || "scene_join_failed"));
              return;
            }
            const raw = a && a.snapshot || lastSnap;
            lastSnap = mergeAndStoreSnap(raw);
            joined = true;
            applySocketDown(socket.connected === false);
            const snap = withPresence(lastSnap);
            emitLocal("status", {
              joined: true,
              transport: "remote",
              connection,
              ...presenceVisual(connection),
              viewportHookRequired: true,
              presenceEntityIds: (lastSnap.entities || []).filter(isMovingParticipant).map((e) => e.id)
            });
            emitLocal("snapshot", snap);
            startPing();
            resolve(snap);
          }
        );
      });
    },
    registerJointSource(source) {
      if (!joined || disposed || !source?.assetId || !source.metricsWsUrl) {
        return { ok: false, reason: "not_ready" };
      }
      socket.emit("scene:joint-source", {
        roomId,
        assetId: source.assetId,
        metricsWsUrl: source.metricsWsUrl,
        hz: source.hz
      });
      return { ok: true };
    },
    setControlSession(payload) {
      if (!joined || disposed) return { ok: false, reason: "not_joined" };
      socket.emit("scene:control-session", { roomId, ...payload });
      return { ok: true };
    },
    setCameraGrant(payload) {
      if (!joined || disposed) return { ok: false, reason: "not_joined" };
      socket.emit("scene:camera-grant", {
        roomId,
        assetId: payload.assetId,
        viewerId: payload.viewerId,
        grant: !!payload.grant
      });
      return { ok: true };
    },
    getLatestJoints(assetId) {
      return latestJoints.get(assetId) || null;
    },
    sendIntent(intent) {
      if (!joined || disposed || !intent?.op) {
        return { ok: false, reason: "not_joined" };
      }
      if (intent.entityId === "local-player" && (intent.op === "move" || intent.x != null)) {
        const pose = {
          x: intent.x,
          y: intent.y,
          z: intent.z,
          yaw: intent.yaw,
          ...intent.pose || {}
        };
        prediction.setPose(pose);
        rememberPose(roomKey, { entityId: "local-player", ...pose });
      } else if (intent.entityId && (intent.op === "move" || intent.op === "rotate") && (intent.kind === "avatar" || intent.kind === "user" || intent.kind === "agent" || intent.kind === "asset_agent")) {
        rememberPose(roomKey, {
          entityId: intent.entityId,
          x: intent.x,
          y: intent.y,
          z: intent.z,
          yaw: intent.yaw,
          ...intent.pose || {}
        });
      }
      socket.emit("scene:intent", { roomId, intent });
      return { ok: true, predicted: prediction.enabled };
    },
    on(event, handler) {
      if (!listeners[event]) listeners[event] = /* @__PURE__ */ new Set();
      listeners[event].add(handler);
      return () => this.off(event, handler);
    },
    off(event, handler) {
      listeners[event]?.delete(handler);
    },
    getSnapshot() {
      return withPresence(lastSnap);
    },
    dispose() {
      rememberEntities(roomKey, lastSnap.entities || []);
      clearGiveUpTimer();
      stopPing();
      disposed = true;
      joined = false;
      prediction.clear();
      latestJoints.clear();
      if (typeof socket.off === "function") {
        socket.off("scene:snapshot", onSnapshot);
        socket.off("scene:delta", onDelta);
        socket.off("scene:joints", onJoints);
        socket.off("scene:control-session", onControlSession);
        socket.off("scene:camera-permission", onCameraPermission);
        socket.off("scene:pong", onPong);
        socket.off("disconnect", onDisconnect);
        socket.off("connect", onConnect);
      }
      Object.values(listeners).forEach((set) => set.clear());
      emitLocal("status", { joined: false, disposed: true, connection });
    }
  };
}

// src/factory.ts
function shouldUseRemoteSceneClient(options = {}) {
  const hasTicket = Boolean(options.joinTicket) || typeof options.fetchJoinTicket === "function";
  return Boolean(options.socket && options.roomId && hasTicket);
}
function createSceneClient(options = {}) {
  if (typeof options.remoteFactory === "function") {
    try {
      const remote = options.remoteFactory(options);
      if (remote && typeof remote.join === "function" && typeof remote.sendIntent === "function") {
        return remote;
      }
    } catch (err) {
      console.warn("[scene-client] remoteFactory failed; using local fallback", err);
    }
  }
  if (shouldUseRemoteSceneClient(options)) {
    try {
      return createRemoteSceneClient(options);
    } catch (err) {
      console.warn("[scene-client] remote socket client failed; local fallback", err);
    }
  }
  return createLocalSceneClient(options);
}
async function createSceneClientAsync(options = {}) {
  if (typeof options.remoteFactory === "function") {
    return createSceneClient(options);
  }
  if (options.statusUrl) {
    const up = await probeSceneServer({
      statusUrl: options.statusUrl,
      fetchFn: options.fetchFn,
      headers: options.headers
    });
    if (up && shouldUseRemoteSceneClient(options)) {
      try {
        return createRemoteSceneClient(options);
      } catch (err) {
        console.warn("[scene-client] probe ok but remote failed; local fallback", err);
      }
    }
    if (!up) {
      return createLocalSceneClient(options);
    }
  }
  return createSceneClient(options);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  buildSceneStatusUrl,
  createLocalPrediction,
  createLocalSceneClient,
  createRemoteSceneClient,
  createSceneClient,
  createSceneClientAsync,
  fetchSceneJoinTicket,
  probeSceneServer,
  shouldUseRemoteSceneClient
});
