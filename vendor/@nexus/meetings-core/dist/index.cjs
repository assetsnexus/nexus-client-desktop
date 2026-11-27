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
  EMPTY_MEETING_VOICE_SURFACE: () => EMPTY_MEETING_VOICE_SURFACE,
  EMPTY_VOICE_CAPABILITIES: () => EMPTY_VOICE_CAPABILITIES,
  IMMERSIVE_VR_MODE: () => IMMERSIVE_VR_MODE,
  MEETING_PROVIDERS: () => MEETING_PROVIDERS,
  PARTICIPANT_STATUS_COLORS: () => PARTICIPANT_STATUS_COLORS,
  VOICE_ENGINE_PROTOCOLS: () => VOICE_ENGINE_PROTOCOLS,
  VOICE_ENGINE_PROTOCOL_DEFAULTS: () => VOICE_ENGINE_PROTOCOL_DEFAULTS,
  VOICE_ENGINE_PROTOCOL_LABELS: () => VOICE_ENGINE_PROTOCOL_LABELS,
  agentParticipantCount: () => agentParticipantCount,
  applyModeration: () => applyModeration,
  availableVoiceModes: () => availableVoiceModes,
  buildMeetingCard: () => buildMeetingCard,
  canDisableListening: () => canDisableListening,
  captureErrorMessage: () => captureErrorMessage,
  classifyCaptureError: () => classifyCaptureError,
  createEmptyRoomSession: () => createEmptyRoomSession,
  createMeetingVoiceSession: () => createMeetingVoiceSession,
  detectImmersiveVrSupport: () => detectImmersiveVrSupport,
  detectProviderFromUrl: () => detectProviderFromUrl,
  endpointTlsWarning: () => endpointTlsWarning,
  hasLiveAudio: () => hasLiveAudio,
  hasLiveVideo: () => hasLiveVideo,
  hasSceneAgents: () => hasSceneAgents,
  isAgentKind: () => isAgentKind,
  isMeetingProviderId: () => isMeetingProviderId,
  meetingSceneOccupants: () => meetingSceneOccupants,
  meetingSceneOccupantsFromSession: () => meetingSceneOccupantsFromSession,
  meetingViewTabs: () => meetingViewTabs,
  normalizeBaseUrl: () => normalizeBaseUrl,
  normalizeProviderId: () => normalizeProviderId,
  occupantAvatarPresent: () => occupantAvatarPresent,
  occupantMood: () => occupantMood,
  preferredVoiceMode: () => preferredVoiceMode,
  primaryMeetingAgent: () => primaryMeetingAgent,
  providerOpens: () => providerOpens,
  providerSpec: () => providerSpec,
  removeParticipant: () => removeParticipant,
  resolveMeetingProvider: () => resolveMeetingProvider,
  resolveOpenTarget: () => resolveOpenTarget,
  resolvePipelineEngines: () => resolvePipelineEngines,
  resolveVoiceEngineEndpoint: () => resolveVoiceEngineEndpoint,
  shouldFallbackToPipeline: () => shouldFallbackToPipeline,
  startCameraCapture: () => startCameraCapture,
  startScreenCapture: () => startScreenCapture,
  stopMediaStream: () => stopMediaStream,
  upsertParticipant: () => upsertParticipant,
  validateBaseUrl: () => validateBaseUrl,
  voiceEngineFromEndpoint: () => voiceEngineFromEndpoint,
  voiceModeUnavailableReason: () => voiceModeUnavailableReason
});
module.exports = __toCommonJS(index_exports);

// src/providers.ts
var MEETING_PROVIDERS = {
  nexus: {
    id: "nexus",
    label: "Nexus meeting",
    hosts: [],
    openMode: "in_app",
    supportsNativeMedia: true,
    supportsScene: true,
    supportsScreenshare: true
  },
  zoom: {
    id: "zoom",
    label: "Zoom",
    hosts: ["zoom.us", "zoom.com"],
    openMode: "external",
    supportsNativeMedia: false,
    supportsScene: false,
    supportsScreenshare: false
  },
  teams: {
    id: "teams",
    label: "Microsoft Teams",
    hosts: ["teams.microsoft.com", "teams.live.com"],
    openMode: "external",
    supportsNativeMedia: false,
    supportsScene: false,
    supportsScreenshare: false
  },
  google_meet: {
    id: "google_meet",
    label: "Google Meet",
    hosts: ["meet.google.com"],
    openMode: "external",
    supportsNativeMedia: false,
    supportsScene: false,
    supportsScreenshare: false
  },
  webex: {
    id: "webex",
    label: "Webex",
    hosts: ["webex.com", "meetings.webex.com"],
    openMode: "external",
    supportsNativeMedia: false,
    supportsScene: false,
    supportsScreenshare: false
  },
  custom: {
    id: "custom",
    label: "Other",
    hosts: [],
    openMode: "describe",
    supportsNativeMedia: false,
    supportsScene: false,
    supportsScreenshare: false
  },
  in_person: {
    id: "in_person",
    label: "In person",
    hosts: [],
    openMode: "describe",
    supportsNativeMedia: false,
    supportsScene: false,
    supportsScreenshare: false
  }
};
var PROVIDER_ALIASES = {
  nexus: "nexus",
  anx: "nexus",
  room: "nexus",
  nexus_meeting: "nexus",
  nexus_room: "nexus",
  zoom: "zoom",
  teams: "teams",
  msteams: "teams",
  ms_teams: "teams",
  microsoft_teams: "teams",
  microsoftteams: "teams",
  google: "google_meet",
  google_meet: "google_meet",
  meet: "google_meet",
  webex: "webex",
  cisco: "webex",
  cisco_webex: "webex",
  custom: "custom",
  other: "custom",
  in_person: "in_person",
  onsite: "in_person",
  on_site: "in_person",
  physical: "in_person"
};
function isMeetingProviderId(value) {
  return typeof value === "string" && value in MEETING_PROVIDERS;
}
function normalizeProviderId(raw) {
  if (typeof raw !== "string") return null;
  const key = raw.trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (!key) return null;
  return PROVIDER_ALIASES[key] ?? (isMeetingProviderId(key) ? key : null);
}
function detectProviderFromUrl(url) {
  if (typeof url !== "string" || !url.trim()) return null;
  let host;
  try {
    host = new URL(url.trim()).hostname.toLowerCase();
  } catch {
    return null;
  }
  for (const spec of Object.values(MEETING_PROVIDERS)) {
    if (spec.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return spec.id;
  }
  return "custom";
}
function providerSpec(id) {
  return MEETING_PROVIDERS[id];
}
function providerOpens(id, joinUrl, roomId) {
  const spec = providerSpec(id);
  if (spec.openMode === "in_app") return Boolean(typeof roomId === "string" && roomId.trim());
  if (spec.openMode === "external") return Boolean(joinUrl);
  return false;
}

// src/card.ts
function clean(value) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
function resolveMeetingProvider(input) {
  const explicit = normalizeProviderId(input.provider);
  if (explicit) return explicit;
  if (isMeetingProviderId(input.provider)) return input.provider;
  const fromUrl = detectProviderFromUrl(input.joinUrl);
  if (fromUrl) return fromUrl;
  if (clean(input.roomId)) return "nexus";
  return "in_person";
}
function buildMeetingCard(input) {
  const provider = resolveMeetingProvider(input);
  const spec = providerSpec(provider);
  const joinUrl = clean(input.joinUrl);
  const roomId = clean(input.roomId);
  const linkList = Array.isArray(input.links) ? input.links.filter((l) => l?.entityType && l?.entityId) : [];
  return {
    id: input.id,
    title: input.title,
    provider,
    providerLabel: spec.label,
    startsAt: input.startsAt,
    endsAt: input.endsAt,
    allDay: Boolean(input.allDay),
    cancelled: input.status === "cancelled",
    clickable: !input.status || input.status !== "cancelled" ? providerOpens(provider, joinUrl, roomId) : false,
    joinUrl,
    roomId,
    location: clean(input.location),
    description: clean(input.description),
    myStatus: input.myStatus ?? null,
    surfaces: {
      video: spec.supportsNativeMedia,
      participants: true,
      scene: spec.supportsScene,
      screenshare: spec.supportsScreenshare
    },
    links: linkList
  };
}
function resolveOpenTarget(card) {
  if (card.cancelled) return { kind: "describe", provider: card.provider, description: card.description };
  if (card.provider === "nexus" && card.roomId) return { kind: "room", roomId: card.roomId };
  if (card.roomId && card.provider !== "in_person" && card.provider !== "custom") {
    return { kind: "room", roomId: card.roomId };
  }
  if (card.joinUrl && (card.provider === "custom" || providerSpec(card.provider).openMode === "external")) {
    return { kind: "external", url: card.joinUrl };
  }
  return { kind: "describe", provider: card.provider, description: card.description };
}

// src/room-session.ts
function clamp01(n) {
  if (!Number.isFinite(n)) return 1;
  return Math.min(1, Math.max(0, n));
}
function createEmptyRoomSession(roomId, conversationId = null) {
  return {
    roomId,
    conversationId,
    local: { audio: false, video: false, screensharing: false },
    recording: false,
    participants: [],
    sceneId: null
  };
}
function upsertParticipant(session, participant) {
  const idx = session.participants.findIndex((p) => p.id === participant.id);
  const participants = [...session.participants];
  if (idx >= 0) participants[idx] = { ...participants[idx], ...participant };
  else participants.push(participant);
  return { ...session, participants };
}
function removeParticipant(session, participantId) {
  return { ...session, participants: session.participants.filter((p) => p.id !== participantId) };
}
function canDisableListening(participant) {
  return participant.kind === "agent" || participant.kind === "virtual_agent" || participant.kind === "asset_agent";
}
function applyModeration(session, action) {
  const target = session.participants.find((p) => p.id === action.participantId);
  if (!target) return session;
  switch (action.action) {
    case "mute":
      return upsertParticipant(session, { ...target, muted: action.muted });
    case "disable-listening":
      if (!canDisableListening(target)) return session;
      return upsertParticipant(session, { ...target, listening: !action.disabled });
    case "set-volume":
      return upsertParticipant(session, { ...target, volume: clamp01(action.volume) });
    case "remove":
      return removeParticipant(session, action.participantId);
    default:
      return session;
  }
}
function agentParticipantCount(session) {
  return session.participants.filter((p) => canDisableListening(p)).length;
}

// src/view-tabs.ts
function meetingViewTabs(card) {
  const tabs = ["participants"];
  if (card.surfaces.video) tabs.unshift("video");
  if (card.surfaces.screenshare) tabs.push("screenshare");
  if (card.surfaces.scene) tabs.push("scene");
  return tabs;
}

// src/xr.ts
var IMMERSIVE_VR_MODE = "immersive-vr";
async function detectImmersiveVrSupport(xr) {
  if (!xr || typeof xr.isSessionSupported !== "function") {
    return { status: "unavailable", detail: "This build has no WebXR runtime." };
  }
  try {
    const ok = await xr.isSessionSupported(IMMERSIVE_VR_MODE);
    if (ok) return { status: "supported" };
    return { status: "unsupported", detail: "No immersive VR headset is connected." };
  } catch (err) {
    return { status: "unavailable", detail: err instanceof Error ? err.message : "WebXR probe failed." };
  }
}

// src/scene.ts
var PARTICIPANT_STATUS_COLORS = {
  user: 5217529,
  agent: 11566335,
  virtual_agent: 16752463,
  asset_agent: 4906624
};
function isAgentKind(kind) {
  return kind !== "user";
}
function occupantMood(presence) {
  return presence?.defaultMood?.trim() || "neutral";
}
function occupantAvatarPresent(presence, opts = {}) {
  const url = presence?.vrmUrl?.trim();
  if (!url) return false;
  const status = presence?.vrmValidationStatus ?? null;
  if (opts.previewUnverified) return true;
  return status === "verified" || status == null;
}
function meetingSceneOccupants(participants, presenceByParticipantId = {}, opts = {}) {
  return participants.map((p, slotIndex) => {
    const presence = presenceByParticipantId[p.id] ?? null;
    const present = occupantAvatarPresent(presence, opts);
    return {
      id: p.id,
      label: p.displayName,
      slotIndex,
      vrmUrl: presence?.vrmUrl ?? null,
      validationStatus: presence?.vrmValidationStatus ?? null,
      mood: occupantMood(presence),
      statusColor: PARTICIPANT_STATUS_COLORS[p.kind] ?? PARTICIPANT_STATUS_COLORS.user,
      present,
      kind: p.kind,
      agent: isAgentKind(p.kind),
      speaking: Boolean(p.speaking)
    };
  });
}
function meetingSceneOccupantsFromSession(session, presenceByParticipantId = {}, opts = {}) {
  return meetingSceneOccupants(session.participants, presenceByParticipantId, opts);
}
function primaryMeetingAgent(session) {
  return session.participants.find((p) => isAgentKind(p.kind)) ?? null;
}
function hasSceneAgents(session) {
  return session.participants.some((p) => isAgentKind(p.kind));
}

// src/voice.ts
var EMPTY_VOICE_CAPABILITIES = {
  realtimeAvailable: false,
  cloudSttAvailable: false,
  cloudTtsAvailable: false,
  localSttAvailable: false,
  localTtsAvailable: false
};
function availableVoiceModes(caps) {
  const modes = [];
  if (caps.realtimeAvailable) modes.push("realtime");
  const stt = caps.cloudSttAvailable || caps.localSttAvailable;
  const tts = caps.cloudTtsAvailable || caps.localTtsAvailable;
  if (stt && tts) modes.push("pipeline");
  return modes;
}
function preferredVoiceMode(caps) {
  const modes = availableVoiceModes(caps);
  if (modes.includes("realtime")) return "realtime";
  if (modes.includes("pipeline")) return "pipeline";
  return null;
}
function voiceModeUnavailableReason(caps, mode) {
  if (mode === "realtime") {
    return caps.realtimeAvailable ? null : "No realtime voice model is available on this region.";
  }
  const stt = caps.cloudSttAvailable || caps.localSttAvailable;
  const tts = caps.cloudTtsAvailable || caps.localTtsAvailable;
  if (stt && tts) return null;
  if (!stt && !tts) return "No speech-to-text or text-to-speech engine is available.";
  if (!stt) return "No speech-to-text engine is available (the agent could speak but not listen).";
  return "No text-to-speech engine is available (the agent could listen but not speak).";
}
function resolvePipelineEngines(input, opts = {}) {
  const pick = (local, cloud) => opts.preferLocal ? local ?? cloud ?? null : cloud ?? local ?? null;
  const stt = pick(input.localStt, input.cloudStt);
  const tts = pick(input.localTts, input.cloudTts);
  const usedLocal = stt?.location === "local" || tts?.location === "local";
  return { stt, tts, usedLocal };
}
function shouldFallbackToPipeline(caps, realtimeFailed) {
  if (!realtimeFailed) return false;
  return availableVoiceModes(caps).includes("pipeline");
}

// src/voice-engine.ts
var VOICE_ENGINE_PROTOCOLS = [
  "nexus",
  "openai_audio",
  "whisper_rest",
  "ollama",
  "custom"
];
var VOICE_ENGINE_PROTOCOL_LABELS = {
  nexus: "Nexus inference (region)",
  openai_audio: "OpenAI-compatible audio",
  whisper_rest: "Whisper REST",
  ollama: "Ollama",
  custom: "Custom"
};
var VOICE_ENGINE_PROTOCOL_DEFAULTS = {
  nexus: { sttPath: "/anx.inference.stt.create", ttsPath: "/anx.inference.tts.create", baseUrl: "" },
  openai_audio: { sttPath: "/v1/audio/transcriptions", ttsPath: "/v1/audio/speech", baseUrl: "http://127.0.0.1:8000" },
  whisper_rest: { sttPath: "/inference", ttsPath: "", baseUrl: "http://127.0.0.1:9000" },
  ollama: { sttPath: "/api/transcribe", ttsPath: "", baseUrl: "http://127.0.0.1:11434" },
  custom: { sttPath: "", ttsPath: "", baseUrl: "" }
};
function isHttps(url) {
  return /^https:\/\//i.test(url);
}
function normalizeBaseUrl(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return trimmed.replace(/\/+$/, "");
}
function validateBaseUrl(raw) {
  if (typeof raw !== "string" || !raw.trim()) return "Enter a base URL.";
  let url;
  try {
    url = new URL(raw.trim());
  } catch {
    return "Not a valid URL (include http:// or https://).";
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return "Only http:// or https:// URLs are supported.";
  }
  if (!url.hostname) return "The URL is missing a host.";
  return null;
}
function resolveVoiceEngineEndpoint(input) {
  const protocol = VOICE_ENGINE_PROTOCOLS.includes(input.protocol) ? input.protocol : "custom";
  const defaults = VOICE_ENGINE_PROTOCOL_DEFAULTS[protocol];
  const baseUrl = normalizeBaseUrl(input.baseUrl) ?? (protocol === "nexus" ? null : defaults.baseUrl);
  const path = (input.path ?? "").trim() || (input.kind === "stt" ? defaults.sttPath : defaults.ttsPath);
  if (!baseUrl) {
    return {
      kind: input.kind,
      protocol,
      baseUrl: null,
      url: "",
      ignoreTls: false,
      apiKey: input.apiKey?.trim() || null
    };
  }
  const url = `${baseUrl}${path || ""}`;
  const ignoreTls = isHttps(url) && input.ignoreTls === true;
  return {
    kind: input.kind,
    protocol,
    baseUrl,
    url,
    ignoreTls,
    apiKey: input.apiKey?.trim() || null
  };
}
function voiceEngineFromEndpoint(input, label, id) {
  const endpoint = resolveVoiceEngineEndpoint(input);
  return {
    kind: input.kind,
    location: "local",
    id,
    label,
    protocol: endpoint.protocol,
    baseUrl: endpoint.baseUrl
  };
}
function endpointTlsWarning(endpoint) {
  if (endpoint.ignoreTls) {
    return "Certificate validation is disabled for this endpoint. Only do this for a server you trust on your own network.";
  }
  if (endpoint.url && isHttps(endpoint.url)) {
    return "If this server uses a self-signed certificate, enable \u201CIgnore TLS warnings\u201D.";
  }
  return null;
}

// src/voice-session.ts
var EMPTY_MEETING_VOICE_SURFACE = {
  mode: null,
  status: "idle",
  active: false,
  muted: false,
  paused: false,
  fellBack: false,
  stt: null,
  tts: null,
  usedLocal: false,
  errorMessage: null
};
function createMeetingVoiceSession(deps) {
  let capabilities = deps.capabilities;
  let preferredMode = deps.preferredMode ?? null;
  let cloudStt = deps.cloudStt ?? null;
  let cloudTts = deps.cloudTts ?? null;
  let localStt = deps.localStt ?? null;
  let localTts = deps.localTts ?? null;
  let preferLocal = false;
  let surface = { ...EMPTY_MEETING_VOICE_SURFACE };
  let realtime = null;
  let pipeline = null;
  const listeners = /* @__PURE__ */ new Set();
  function emit(patch = {}) {
    surface = { ...surface, ...patch };
    listeners.forEach((l) => {
      try {
        l(surface);
      } catch (err) {
        deps.logger?.warn?.("meeting voice listener failed", err);
      }
    });
    return surface;
  }
  function resolveMode(requested) {
    const modes = availableVoiceModes(capabilities);
    const wanted = requested ?? preferredMode;
    if (wanted && modes.includes(wanted)) return wanted;
    return preferredVoiceMode(capabilities);
  }
  function resolvedEngines() {
    return resolvePipelineEngines(
      { cloudStt, cloudTts, localStt, localTts },
      { preferLocal }
    );
  }
  async function stopHandles() {
    const rt = realtime;
    const pl = pipeline;
    realtime = null;
    pipeline = null;
    if (rt) {
      try {
        await rt.stop();
      } catch {
      }
    }
    if (pl) {
      try {
        await pl.stop();
      } catch {
      }
    }
  }
  async function start(input) {
    if (input.preferLocal !== void 0) preferLocal = input.preferLocal;
    await stopHandles();
    const mode = resolveMode(input.mode);
    if (!mode) {
      return emit({
        status: "error",
        active: false,
        errorMessage: "Voice is unavailable: no realtime or STT/TTS engine is available."
      });
    }
    if (mode === "realtime") {
      emit({ mode, status: "connecting", active: true, fellBack: false, errorMessage: null });
      try {
        realtime = await deps.startRealtime({
          agentId: input.agentId,
          conversationId: input.conversationId ?? null,
          roomId: input.roomId ?? null
        });
        return emit({ status: "live", active: true, paused: false });
      } catch (err) {
        const message = err instanceof Error ? err.message : "realtime call failed";
        deps.logger?.warn?.("realtime voice failed; falling back to pipeline", message);
        if (!shouldFallbackToPipeline(capabilities, true)) {
          return emit({ status: "error", active: false, errorMessage: message });
        }
        return startPipeline(input, message);
      }
    }
    return startPipeline(input, null);
  }
  async function startPipeline(input, fallbackReason) {
    const engines = resolvedEngines();
    if (!engines.stt || !engines.tts) {
      return emit({
        mode: "pipeline",
        status: "error",
        active: false,
        stt: engines.stt,
        tts: engines.tts,
        usedLocal: engines.usedLocal,
        errorMessage: fallbackReason ?? "STT/TTS is unavailable: both a speech-to-text and a text-to-speech engine are required."
      });
    }
    emit({
      mode: "pipeline",
      status: "connecting",
      active: true,
      fellBack: fallbackReason != null,
      stt: engines.stt,
      tts: engines.tts,
      usedLocal: engines.usedLocal,
      errorMessage: null
    });
    try {
      pipeline = await deps.startPipeline({
        agentId: input.agentId,
        conversationId: input.conversationId ?? null,
        roomId: input.roomId ?? null,
        stt: engines.stt,
        tts: engines.tts,
        preferLocal
      });
      return emit({ status: "live", active: true, paused: false });
    } catch (err) {
      return emit({
        status: "error",
        active: false,
        errorMessage: err instanceof Error ? err.message : "pipeline voice failed"
      });
    }
  }
  return {
    getSurface: () => surface,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    setCapabilities(caps) {
      capabilities = caps;
    },
    setEngines(next) {
      if (next.cloudStt !== void 0) cloudStt = next.cloudStt;
      if (next.cloudTts !== void 0) cloudTts = next.cloudTts;
      if (next.localStt !== void 0) localStt = next.localStt;
      if (next.localTts !== void 0) localTts = next.localTts;
    },
    setPreferredMode(mode) {
      preferredMode = mode;
    },
    start,
    toggleMute() {
      const next = !surface.muted;
      realtime?.setMuted?.(next);
      pipeline?.setMuted?.(next);
      emit({ muted: next });
      return next;
    },
    pause() {
      if (!surface.active || surface.paused) return;
      realtime?.setPaused?.(true);
      emit({ paused: true, status: "paused" });
    },
    resume() {
      if (!surface.active || !surface.paused) return;
      realtime?.setPaused?.(false);
      emit({ paused: false, status: "live" });
    },
    pauseOrResume() {
      if (surface.paused) this.resume();
      else this.pause();
    },
    async stop() {
      await stopHandles();
      emit({
        status: "idle",
        active: false,
        muted: false,
        paused: false
      });
    }
  };
}

// src/media-capture.ts
function captureErrorMessage(code) {
  switch (code) {
    case "unsupported":
      return "This build cannot capture media (no mediaDevices API).";
    case "denied":
      return "Permission to use the camera or screen was denied.";
    case "no_devices":
      return "No camera or screen source is available.";
    case "insecure":
      return "Media capture needs a secure context (HTTPS or localhost).";
    default:
      return "Could not start media capture.";
  }
}
function classifyCaptureError(err) {
  const name = err && typeof err === "object" && "name" in err ? String(err.name) : "";
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return "denied";
    case "SecurityError":
      return "insecure";
    case "NotFoundError":
    case "DevicesNotFoundError":
    case "OverconstrainedError":
      return "no_devices";
    case "TypeError":
    case "NotSupportedError":
      return "unsupported";
    default:
      return "unknown";
  }
}
function resolveMediaDevices(injected) {
  if (injected !== void 0) return injected;
  if (typeof navigator === "undefined") return null;
  const md = navigator.mediaDevices;
  return md ?? null;
}
function stopMediaStream(stream) {
  if (!stream || typeof stream.getTracks !== "function") return;
  for (const track of stream.getTracks() ?? []) {
    try {
      track.stop?.();
    } catch {
    }
  }
}
function hasLiveVideo(stream) {
  if (!stream || typeof stream.getVideoTracks !== "function") return false;
  return (stream.getVideoTracks() ?? []).length > 0;
}
function hasLiveAudio(stream) {
  if (!stream || typeof stream.getAudioTracks !== "function") return false;
  return (stream.getAudioTracks() ?? []).length > 0;
}
async function startCameraCapture(opts = {}) {
  const devices = resolveMediaDevices(opts.mediaDevices);
  if (!devices || typeof devices.getUserMedia !== "function") {
    return { ok: false, errorCode: "unsupported", message: captureErrorMessage("unsupported") };
  }
  const video = { width: opts.width ?? 1280, height: opts.height ?? 720 };
  if (opts.deviceId) video.deviceId = { exact: opts.deviceId };
  const constraints = {
    video,
    audio: opts.withAudio ?? true
  };
  try {
    const stream = await devices.getUserMedia(constraints);
    return { ok: true, stream };
  } catch (err) {
    const errorCode = classifyCaptureError(err);
    return {
      ok: false,
      errorCode,
      message: err instanceof Error ? err.message : captureErrorMessage(errorCode)
    };
  }
}
async function startScreenCapture(opts = {}) {
  const devices = resolveMediaDevices(opts.mediaDevices);
  if (!devices || typeof devices.getDisplayMedia !== "function") {
    return { ok: false, errorCode: "unsupported", message: captureErrorMessage("unsupported") };
  }
  const video = {};
  if (opts.preferCurrentTab) {
    video.displaySurface = "browser";
  }
  const constraints = {
    video,
    audio: opts.withAudio ?? false
  };
  try {
    const stream = await devices.getDisplayMedia(constraints);
    return { ok: true, stream };
  } catch (err) {
    const errorCode = classifyCaptureError(err);
    return {
      ok: false,
      errorCode,
      message: err instanceof Error ? err.message : captureErrorMessage(errorCode)
    };
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  EMPTY_MEETING_VOICE_SURFACE,
  EMPTY_VOICE_CAPABILITIES,
  IMMERSIVE_VR_MODE,
  MEETING_PROVIDERS,
  PARTICIPANT_STATUS_COLORS,
  VOICE_ENGINE_PROTOCOLS,
  VOICE_ENGINE_PROTOCOL_DEFAULTS,
  VOICE_ENGINE_PROTOCOL_LABELS,
  agentParticipantCount,
  applyModeration,
  availableVoiceModes,
  buildMeetingCard,
  canDisableListening,
  captureErrorMessage,
  classifyCaptureError,
  createEmptyRoomSession,
  createMeetingVoiceSession,
  detectImmersiveVrSupport,
  detectProviderFromUrl,
  endpointTlsWarning,
  hasLiveAudio,
  hasLiveVideo,
  hasSceneAgents,
  isAgentKind,
  isMeetingProviderId,
  meetingSceneOccupants,
  meetingSceneOccupantsFromSession,
  meetingViewTabs,
  normalizeBaseUrl,
  normalizeProviderId,
  occupantAvatarPresent,
  occupantMood,
  preferredVoiceMode,
  primaryMeetingAgent,
  providerOpens,
  providerSpec,
  removeParticipant,
  resolveMeetingProvider,
  resolveOpenTarget,
  resolvePipelineEngines,
  resolveVoiceEngineEndpoint,
  shouldFallbackToPipeline,
  startCameraCapture,
  startScreenCapture,
  stopMediaStream,
  upsertParticipant,
  validateBaseUrl,
  voiceEngineFromEndpoint,
  voiceModeUnavailableReason
});
