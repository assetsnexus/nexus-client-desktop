/**
 * Meeting provider catalog (@nexus/meetings-core).
 *
 * Nexus meetings are not nexus-only: an entry may be a Zoom / Teams / Google
 * Meet / Webex call or a fully custom description. This module is the single
 * source of truth for provider identity — the label, how to open the meeting,
 * and which in-app surfaces (video, participants, screenshare, 3D scene) a
 * provider supports.
 *
 * The same catalog is consumed by the portal, mobile, desktop, and external
 * nexus apps, so meeting cards render and route identically.
 */
type MeetingProviderId = 'nexus' | 'zoom' | 'teams' | 'google_meet' | 'webex' | 'custom' | 'in_person';
/** How clicking a meeting card opens the meeting. */
type MeetingOpenMode = 
/** Route inside the host app (nexus room). */
'in_app'
/** Open a provider URL in the system browser / new tab. */
 | 'external'
/** No remote target — show the description (custom / in person). */
 | 'describe';
type MeetingProviderSpec = {
    id: MeetingProviderId;
    label: string;
    /** Provider URL host fragments used to detect the provider from a join URL. */
    hosts: string[];
    openMode: MeetingOpenMode;
    /** Whether the native nexus media surface (video/participants) applies. */
    supportsNativeMedia: boolean;
    /** Whether a 3D scene tab can be shown for this meeting (cluster editor). */
    supportsScene: boolean;
    /** Whether a screenshare tab is meaningful. */
    supportsScreenshare: boolean;
};
declare const MEETING_PROVIDERS: Record<MeetingProviderId, MeetingProviderSpec>;
declare function isMeetingProviderId(value: unknown): value is MeetingProviderId;
/**
 * Normalize a raw token (client input or metadata) to a canonical provider id.
 *
 * Separators (`-`/whitespace) are folded to `_` before the alias lookup, so the
 * loose spellings the region accepts in `normalizeMeetingProvider` (and the
 * portal-era slugs legacy events stored: `nexus_meeting`, `ms_teams`,
 * `cisco_webex`, `on_site`) resolve identically in every host.
 */
declare function normalizeProviderId(raw: unknown): MeetingProviderId | null;
/**
 * Detect the provider from a join URL host.
 *
 * Returns `nexus` only when the caller says so; an unknown external URL is
 * `custom` (the user picks / it is described), never silently in-person.
 */
declare function detectProviderFromUrl(url: string | null | undefined): MeetingProviderId | null;
declare function providerSpec(id: MeetingProviderId): MeetingProviderSpec;
/**
 * Should the card render a clickable join action?
 *
 * Must agree with `resolveOpenTarget` — a card that is `clickable` but resolves
 * to `describe` is a dead click in every host (portal, app, desktop). An
 * `in_app` provider therefore needs a room id: a `nexus` meeting whose room
 * never got provisioned (region is fail-soft here) has nowhere to go and must
 * render as a non-clickable description instead.
 */
declare function providerOpens(id: MeetingProviderId, joinUrl: string | null, roomId?: string | null): boolean;

/**
 * Shared meeting card model (@nexus/meetings-core).
 *
 * A calendar entry (region `anx.calendar.event.*`) projects into a
 * `MeetingCardModel` that the portal, mobile, and desktop all render the same
 * way. The card is presentation-only: it never performs IO and never carries a
 * token. `resolveOpenTarget` decides where a click goes.
 */

type MeetingCardInput = {
    id: string;
    title: string;
    startsAt: string;
    endsAt: string;
    /** Provider token from metadata (may be an alias or absent). */
    provider?: unknown;
    joinUrl?: string | null;
    /** Nexus conversation room id, when the meeting runs in a room. */
    roomId?: string | null;
    location?: string | null;
    description?: string | null;
    allDay?: boolean;
    status?: 'tentative' | 'confirmed' | 'cancelled';
    /** The viewer's own RSVP, when they are an attendee. */
    myStatus?: 'needs_action' | 'accepted' | 'declined' | 'tentative' | null;
    /** Optional link back to a CRM lead / asset / job entity. */
    links?: Array<{
        entityType: string;
        entityId: string;
        role?: string;
    }>;
};
type MeetingOpenTarget = {
    kind: 'room';
    roomId: string;
} | {
    kind: 'external';
    url: string;
} | {
    kind: 'describe';
    provider: MeetingProviderId;
    description: string | null;
};
type MeetingCardModel = {
    id: string;
    title: string;
    provider: MeetingProviderId;
    providerLabel: string;
    startsAt: string;
    endsAt: string;
    allDay: boolean;
    cancelled: boolean;
    /** Whether the card exposes a clickable open action. */
    clickable: boolean;
    joinUrl: string | null;
    roomId: string | null;
    location: string | null;
    description: string | null;
    myStatus: MeetingCardInput['myStatus'];
    /** Which tab surfaces are meaningful for this provider. */
    surfaces: {
        video: boolean;
        participants: boolean;
        scene: boolean;
        screenshare: boolean;
    };
    links: Array<{
        entityType: string;
        entityId: string;
        role?: string;
    }>;
};
/** Pick the provider id from explicit input, then the join URL host. */
declare function resolveMeetingProvider(input: Pick<MeetingCardInput, 'provider' | 'joinUrl' | 'roomId'>): MeetingProviderId;
declare function buildMeetingCard(input: MeetingCardInput): MeetingCardModel;
/**
 * Where a click on the card should go.
 *
 * A nexus room wins (route in-app); otherwise the provider URL opens externally;
 * custom / in-person meetings fall back to showing the description.
 */
declare function resolveOpenTarget(card: MeetingCardModel): MeetingOpenTarget;

/**
 * Room media session contract (@nexus/meetings-core).
 *
 * A meeting creates a normal linked conversation room. Voice/WebRTC and the 3D
 * scene ride the **same room rails** as DMs with agents, so this module defines
 * one shape for "who is in the room and over which transport" plus the agent
 * moderation actions already supported in group conversations (mute, disable
 * listening, and per-participant volume).
 *
 * It is transport-descriptive only — no ICE/SFU implementation. The desktop,
 * portal, and mobile adapters subscribe to a room and render the roster.
 */
type ParticipantKind = 'user' | 'agent' | 'virtual_agent' | 'asset_agent';
/** How a participant's media is delivered to the viewer. */
type MediaTransport = 'none' | 'audio' | 'video' | 'video_screenshare';
type MeetingParticipant = {
    id: string;
    kind: ParticipantKind;
    displayName: string;
    avatarUrl?: string | null;
    /** Voice call sid, when this participant has an active call leg. */
    callSid?: string | null;
    /** Transport the viewer receives for this participant. */
    transport: MediaTransport;
    muted: boolean;
    /** Agents can have listening disabled (they still exist but do not hear). */
    listening: boolean;
    /** Per-participant playback volume, 0..1. Agents default to 1. */
    volume: number;
    speaking?: boolean;
    /** Asset agents stream their camera/metrics over the same rail. */
    isAssetStream?: boolean;
};
type RoomMediaSession = {
    roomId: string;
    /** Conversation id backing the room (one room = one conversation). */
    conversationId: string | null;
    /** Whether the local user is publishing their own audio/video. */
    local: {
        audio: boolean;
        video: boolean;
        screensharing: boolean;
    };
    /** Whether the SFU/room is recording (nexus rooms only). */
    recording: boolean;
    participants: MeetingParticipant[];
    /** Optional 3D scene bound to the room (assets cluster). */
    sceneId: string | null;
};
/** Moderation actions already implemented for group conversations with agents. */
type ModerationAction = {
    action: 'mute';
    participantId: string;
    muted: boolean;
} | {
    action: 'disable-listening';
    participantId: string;
    disabled: boolean;
} | {
    action: 'set-volume';
    participantId: string;
    volume: number;
} | {
    action: 'remove';
    participantId: string;
};
declare function createEmptyRoomSession(roomId: string, conversationId?: string | null): RoomMediaSession;
/** Add or replace a participant, preserving list order by id. */
declare function upsertParticipant(session: RoomMediaSession, participant: MeetingParticipant): RoomMediaSession;
declare function removeParticipant(session: RoomMediaSession, participantId: string): RoomMediaSession;
/** Only agents (VE / asset) can have listening disabled. */
declare function canDisableListening(participant: MeetingParticipant): boolean;
/**
 * Apply a moderation action. Returns a new session; invalid actions (e.g.
 * disabling listening for a human) are no-ops so a client cannot misuse the API.
 */
declare function applyModeration(session: RoomMediaSession, action: ModerationAction): RoomMediaSession;
/** Count of active agent legs (used by the moderation summary chip). */
declare function agentParticipantCount(session: RoomMediaSession): number;

/**
 * Meeting view tab gating (@nexus/meetings-core).
 *
 * The set of meaningful tabs for a meeting is derived purely from the card's
 * capability `surfaces`, so every adapter (React, Vue 2, Vue 3, native) shows
 * the same tabs for the same meeting. Kept in core so adapters never re-implement
 * the rule.
 */

type MeetingViewTab = 'video' | 'participants' | 'scene' | 'screenshare';
/** Capability-gated tabs for a meeting, in display order. */
declare function meetingViewTabs(card: MeetingCardModel): MeetingViewTab[];

/**
 * VR headset preview support (@nexus/meetings-core).
 *
 * The desktop app can preview a room's 3D scene in an attached headset. This is
 * a presentation capability, not a transport: we only ask the browser's WebXR
 * runtime whether an `immersive-vr` session can start, and report the reason
 * when it cannot. Kept pure (the `xr` object is injected) so it is testable
 * without a browser and reusable by portal/mobile adapters.
 */
/** Minimal shape of `navigator.xr` we depend on (WebXR `XRSystem` subset). */
type XrSystemLike = {
    isSessionSupported?: (mode: string) => Promise<boolean>;
};
type ImmersiveVrSupport = {
    status: 'supported';
} | {
    status: 'unsupported';
    detail: string;
} | {
    status: 'unavailable';
    detail: string;
};
declare const IMMERSIVE_VR_MODE = "immersive-vr";
/**
 * Resolve whether an immersive VR session can start. Never throws:
 * a missing `navigator.xr`, a rejection, or an explicit `false` all map to a
 * reportable status so the UI can show "Preview in VR headset" availability.
 */
declare function detectImmersiveVrSupport(xr: XrSystemLike | null | undefined): Promise<ImmersiveVrSupport>;

/**
 * Meeting scene / agent embodiment projection (@nexus/meetings-core).
 *
 * Phase 11e: a nexus meeting is a normal linked conversation room, so the same
 * agent embodiment rail used in DMs and group chats applies verbatim in the
 * meeting `Scene` tab. This module turns the room roster + each participant's
 * presence payload (`ParticipantPresenceV1` shape) into the occupant cohort the
 * `SceneRoom`/`ClusterRoomViewer` renderer expects — no meeting-only avatar path.
 *
 * It is framework-free and dependency-free: it mirrors the `@nexus/character-kit`
 * `SceneRoomOccupant` contract structurally so the React adapter (and any other
 * host) can hand the result straight to the scene renderer.
 */

/**
 * Agent/user embodiment presence carried on the same rail as DMs.
 * Structurally compatible with `@nexus/chat-core` `ParticipantPresenceV1`.
 */
type MeetingPresence = {
    vrmUrl?: string | null;
    vrmValidationStatus?: 'pending_admin' | 'rejected' | 'verified' | string | null;
    gestureManifestUrl?: string | null;
    defaultMood?: string | null;
    clothes?: unknown;
    embodiment?: Record<string, unknown> | null;
    voiceId?: string | null;
    lipSyncEnabled?: boolean;
};
type MeetingPresenceMap = Record<string, MeetingPresence | null | undefined>;
/** Matches `@nexus/character-kit` `SceneRoomOccupant` (kept structural). */
type MeetingSceneOccupant = {
    id: string;
    label: string;
    slotIndex: number;
    vrmUrl?: string | null;
    validationStatus?: string | null;
    mood?: string;
    statusColor: number;
    present: boolean;
    /** Meeting-specific annotations (ignored by the renderer, used by hosts/UI). */
    kind: ParticipantKind;
    agent: boolean;
    speaking: boolean;
};
/** Status colors match the cluster editor convention (ring + nametag dot). */
declare const PARTICIPANT_STATUS_COLORS: Record<ParticipantKind, number>;
declare function isAgentKind(kind: ParticipantKind): boolean;
/** Effective mood for an occupant: presence default, then `neutral`. */
declare function occupantMood(presence: MeetingPresence | null | undefined): string;
/**
 * Whether an occupant VRM may be auto-loaded. Unverified owner previews are
 * only safe when the caller explicitly opts in (`previewUnverified`); otherwise a
 * `pending_admin`/`rejected` avatar renders as a status-coloured stand-in.
 */
declare function occupantAvatarPresent(presence: MeetingPresence | null | undefined, opts?: {
    previewUnverified?: boolean;
}): boolean;
/** One occupant per roster participant, keeping roster order (slot = index). */
declare function meetingSceneOccupants(participants: MeetingParticipant[], presenceByParticipantId?: MeetingPresenceMap, opts?: {
    previewUnverified?: boolean;
}): MeetingSceneOccupant[];
/** Convenience: project straight from a room session. */
declare function meetingSceneOccupantsFromSession(session: RoomMediaSession, presenceByParticipantId?: MeetingPresenceMap, opts?: {
    previewUnverified?: boolean;
}): MeetingSceneOccupant[];
/**
 * The single agent a meeting voice session should attach to: the first agent by
 * roster order. Returns null when the room has no agent (voice then targets
 * nothing and the host must pick a 1:1 DM instead).
 */
declare function primaryMeetingAgent(session: RoomMediaSession): MeetingParticipant | null;
/** Whether a room has anything an agent embodiment surface can render. */
declare function hasSceneAgents(session: RoomMediaSession): boolean;

/**
 * Meeting voice contract (@nexus/meetings-core).
 *
 * Phase 11e: real-time audio chat with agents, in two modes — exactly like the
 * portal chat, and shared verbatim between the meeting `Scene`/media view and a
 * 1:1 agent DM:
 *
 *  - `realtime` — a WebRTC duplex session against the `gpt-realtime` model
 *    (`anx.inference.realtime.call.create` after
 *    `anx.agents.voice-channel.browser-call.create`). Lowest latency, native
 *    barge-in.
 *  - `pipeline` — classic STT → agent turn → TTS: the mic is transcribed (batch
 *    `anx.inference.stt.create` / live `anx.inference.stt.live-session.create`)
 *    and the agent reply is spoken with `anx.inference.tts.create`.
 *
 * The `pipeline` mode has an extra axis: the STT/TTS engines may run **on this
 * machine** (desktop-local Whisper / local TTS) instead of a cloud model. This
 * module defines the engine descriptor + resolution rules so a host can decide
 * whether a local model can satisfy the mode before it starts a session.
 *
 * Framework-free: the React adapter and native hosts consume this model.
 */
/** How agent audio is delivered. Mirrors the portal's two chat voice modes. */
type MeetingVoiceMode = 'realtime' | 'pipeline';
/** Where an STT/TTS engine runs. */
type VoiceEngineLocation = 'cloud' | 'local';
type VoiceEngineKind = 'stt' | 'tts';
/**
 * A concrete voice engine the host can drive. `cloud` engines are region
 * models (`anx.inference.stt.models.list` rows); `local` engines are installed
 * on this machine (see the desktop local-model manager).
 */
type VoiceEngine = {
    kind: VoiceEngineKind;
    location: VoiceEngineLocation;
    /** Region catalog id (`cloud`) or a local model id (`local`). */
    id: string;
    label: string;
    /**
     * API protocol the host speaks to the engine. Region models use the nexus
     * `anx.inference.*` protocol; local/self-hosted engines use a selectable
     * protocol (OpenAI-compatible, Whisper REST, Ollama, …).
     */
    protocol: VoiceEngineProtocol;
    /** Base URL for `local`/custom engines; null for region-managed models. */
    baseUrl: string | null;
};
/** API protocols a custom/self-hosted engine may speak. */
type VoiceEngineProtocol = 'nexus' | 'openai_audio' | 'whisper_rest' | 'ollama' | 'custom';
type MeetingVoiceCapabilities = {
    /** Region advertises a realtime model (WebRTC duplex). */
    realtimeAvailable: boolean;
    /** A cloud STT model is entitled + runnable. */
    cloudSttAvailable: boolean;
    /** A cloud TTS model is entitled + runnable. */
    cloudTtsAvailable: boolean;
    /** A local STT engine is installed and can be started. */
    localSttAvailable: boolean;
    /** A local TTS engine is installed and can be started. */
    localTtsAvailable: boolean;
};
declare const EMPTY_VOICE_CAPABILITIES: MeetingVoiceCapabilities;
/**
 * Which modes can actually be offered. Realtime needs a realtime model; the
 * pipeline needs *both* an STT and a TTS engine (local or cloud) — a TTS-only
 * setup can speak but cannot listen.
 */
declare function availableVoiceModes(caps: MeetingVoiceCapabilities): MeetingVoiceMode[];
/** Prefer realtime when available; otherwise the classic pipeline. */
declare function preferredVoiceMode(caps: MeetingVoiceCapabilities): MeetingVoiceMode | null;
/** Why a mode cannot be offered (for honest UI copy). */
declare function voiceModeUnavailableReason(caps: MeetingVoiceCapabilities, mode: MeetingVoiceMode): string | null;
/**
 * Resolve the STT + TTS engines for a pipeline session, preferring local
 * engines when asked and available (so the desktop can keep audio on-device and
 * avoid cloud tokens). Returns nulls for whichever side is missing.
 */
declare function resolvePipelineEngines(input: {
    cloudStt?: VoiceEngine | null;
    cloudTts?: VoiceEngine | null;
    localStt?: VoiceEngine | null;
    localTts?: VoiceEngine | null;
}, opts?: {
    preferLocal?: boolean;
}): {
    stt: VoiceEngine | null;
    tts: VoiceEngine | null;
    usedLocal: boolean;
};
/**
 * Whether the host should fall back from realtime to the pipeline. Realtime is
 * preferred, but a transport failure (WebRTC blocked, model error) must degrade
 * to STT/TTS rather than dead-end the call — same as the portal chat.
 */
declare function shouldFallbackToPipeline(caps: MeetingVoiceCapabilities, realtimeFailed: boolean): boolean;

/**
 * Local / custom voice engine descriptor (@nexus/meetings-core).
 *
 * Phase 11e: STT/TTS engines may be region cloud models, self-hosted servers on
 * the LAN, or models installed on this machine. All three are described by one
 * shape so the settings UI, the desktop local-model manager, and the meeting
 * voice resolver speak the same language.
 *
 * Nothing here does IO: it validates + normalizes an untrusted descriptor (a
 * URL typed by a user, a catalog row from the region) so a malformed entry can
 * never crash the UI or start a session against the wrong endpoint.
 */

declare const VOICE_ENGINE_PROTOCOLS: VoiceEngineProtocol[];
/** Human labels for the protocol picker. */
declare const VOICE_ENGINE_PROTOCOL_LABELS: Record<VoiceEngineProtocol, string>;
/**
 * Default ports/paths per protocol, so a user only has to type a host. These
 * are the *suggested* base URLs — the user may always override.
 */
declare const VOICE_ENGINE_PROTOCOL_DEFAULTS: Record<VoiceEngineProtocol, {
    sttPath: string;
    ttsPath: string;
    baseUrl: string;
}>;
type VoiceEngineEndpointInput = {
    kind: VoiceEngineKind;
    protocol: VoiceEngineProtocol;
    /** Base URL for a self-hosted/custom engine (ignored for `nexus`). */
    baseUrl?: string | null;
    /**
     * When true the engine may use a self-signed / untrusted TLS certificate.
     * The host must then relax certificate validation *only* for this endpoint.
     */
    ignoreTls?: boolean;
    /** Optional explicit path override (else {@link VOICE_ENGINE_PROTOCOL_DEFAULTS}). */
    path?: string | null;
    /** Optional bearer/API key for the self-hosted engine. */
    apiKey?: string | null;
};
type VoiceEngineEndpoint = {
    kind: VoiceEngineKind;
    protocol: VoiceEngineProtocol;
    baseUrl: string | null;
    /** Fully-resolved request URL (`""` when the protocol has no native path). */
    url: string;
    ignoreTls: boolean;
    apiKey: string | null;
};
/** Normalize a base URL: trim, drop trailing slashes, keep scheme + host[:port]. */
declare function normalizeBaseUrl(raw: string | null | undefined): string | null;
/**
 * Validate a base URL. Returns an error string (for inline UI copy) or null.
 * Only `http`/`https` are accepted — never a bare host, so `fetch` cannot guess.
 */
declare function validateBaseUrl(raw: string | null | undefined): string | null;
/**
 * Resolve a concrete endpoint from user input, applying protocol defaults and
 * flagged TLS relaxation. Never throws; a bad URL yields `url: ''` so callers
 * can show {@link validateBaseUrl} and refuse to start.
 */
declare function resolveVoiceEngineEndpoint(input: VoiceEngineEndpointInput): VoiceEngineEndpoint;
/** Build the meeting-core `VoiceEngine` from an endpoint input. */
declare function voiceEngineFromEndpoint(input: VoiceEngineEndpointInput, label: string, id: string): VoiceEngine;
/**
 * Whether the endpoint needs the "ignore TLS warnings" escape hatch. A user
 * typing a self-signed LAN endpoint must be told before we relax anything.
 */
declare function endpointTlsWarning(endpoint: VoiceEngineEndpoint): string | null;

/**
 * Meeting voice session controller (@nexus/meetings-core).
 *
 * Phase 11e: one headless state machine drives *both* real-time voice modes and
 * is shared verbatim by the meeting view and the 1:1 agent DM in the desktop
 * app. It owns mode selection, the realtime→pipeline fallback, and the local vs
 * cloud engine choice; the side effects (WebRTC, mic capture, STT/TTS calls) are
 * injected adapters so the whole thing is framework-free and unit-testable.
 *
 * The controller never talks to a vendor directly and never renders UI — it just
 * answers "what should happen next" and emits surface snapshots that the React /
 * Vue adapters paint.
 */

type MeetingVoiceStatus = 'idle' | 'connecting' | 'live' | 'paused' | 'error' | 'ended';
type MeetingVoiceSurface = {
    mode: MeetingVoiceMode | null;
    status: MeetingVoiceStatus;
    active: boolean;
    muted: boolean;
    paused: boolean;
    /** True when a realtime attempt failed and the pipeline took over. */
    fellBack: boolean;
    /** Which engines the pipeline actually resolved (null in realtime mode). */
    stt: VoiceEngine | null;
    tts: VoiceEngine | null;
    usedLocal: boolean;
    errorMessage: string | null;
};
declare const EMPTY_MEETING_VOICE_SURFACE: MeetingVoiceSurface;
/** A live realtime (WebRTC duplex) session; provided by the host. */
type RealtimeSessionHandle = {
    /** Stop the session and release the mic / peer connection. */
    stop: () => void | Promise<void>;
    setMuted?: (muted: boolean) => void;
    setPaused?: (paused: boolean) => void;
};
/** A pipeline (STT → agent → TTS) session; provided by the host. */
type PipelineSessionHandle = {
    stop: () => void | Promise<void>;
    setMuted?: (muted: boolean) => void;
};
type MeetingVoiceSessionDeps = {
    /**
     * Start a realtime WebRTC session against the `gpt-realtime` model. Resolves
     * once the call is live; throws to trigger the pipeline fallback.
     */
    startRealtime: (input: {
        agentId: string;
        conversationId?: string | null;
        roomId?: string | null;
    }) => Promise<RealtimeSessionHandle>;
    /**
     * Start the pipeline session for the resolved engines. The host wires the mic
     * → STT → agent turn → TTS loop; this controller only picks the engines.
     */
    startPipeline: (input: {
        agentId: string;
        conversationId?: string | null;
        roomId?: string | null;
        stt: VoiceEngine | null;
        tts: VoiceEngine | null;
        preferLocal: boolean;
    }) => Promise<PipelineSessionHandle>;
    /** Whether a realtime model is entitled on this region. */
    capabilities: MeetingVoiceCapabilities;
    /** Preferred mode; defaults to `preferredVoiceMode(capabilities)`. */
    preferredMode?: MeetingVoiceMode | null;
    /** Cloud engines the region can serve (fallback when local is absent). */
    cloudStt?: VoiceEngine | null;
    cloudTts?: VoiceEngine | null;
    /** Local engines installed on this machine. */
    localStt?: VoiceEngine | null;
    localTts?: VoiceEngine | null;
    logger?: {
        warn?: Function;
        debug?: Function;
    };
};
type MeetingVoiceSession = {
    getSurface: () => MeetingVoiceSurface;
    subscribe: (listener: (surface: MeetingVoiceSurface) => void) => () => void;
    setCapabilities: (caps: MeetingVoiceCapabilities) => void;
    setEngines: (engines: {
        cloudStt?: VoiceEngine | null;
        cloudTts?: VoiceEngine | null;
        localStt?: VoiceEngine | null;
        localTts?: VoiceEngine | null;
    }) => void;
    setPreferredMode: (mode: MeetingVoiceMode | null) => void;
    start: (input: {
        agentId: string;
        conversationId?: string | null;
        roomId?: string | null;
        /** Override the auto-selected mode for this call. */
        mode?: MeetingVoiceMode | null;
        preferLocal?: boolean;
    }) => Promise<MeetingVoiceSurface>;
    toggleMute: () => boolean;
    pause: () => void;
    resume: () => void;
    pauseOrResume: () => void;
    stop: () => Promise<void>;
};
declare function createMeetingVoiceSession(deps: MeetingVoiceSessionDeps): MeetingVoiceSession;

/**
 * Media capture for room meetings (Phase 7c).
 *
 * The desktop (and any host with a DOM) publishes a webcam and/or a screen
 * share into the room. Capture is a browser capability (`navigator.mediaDevices`)
 * so the device surface is injected, exactly like `xr.ts`, keeping this module
 * pure and unit-testable without a browser. Nothing here touches the SFU — the
 * caller hands the returned `MediaStream` to the room transport.
 */
/** Minimal `MediaStream` subset we depend on. */
type MediaTrackLike = {
    kind?: string;
    stop?: () => void;
};
type MediaStreamLike = {
    getTracks?: () => MediaTrackLike[];
    getVideoTracks?: () => MediaTrackLike[];
    getAudioTracks?: () => MediaTrackLike[];
};
/** Minimal `navigator.mediaDevices` subset we depend on. */
type MediaDevicesLike = {
    getUserMedia?: (constraints: Record<string, unknown>) => Promise<MediaStreamLike>;
    getDisplayMedia?: (constraints: Record<string, unknown>) => Promise<MediaStreamLike>;
};
type CaptureErrorCode = 'unsupported' | 'denied' | 'no_devices' | 'insecure' | 'unknown';
type CaptureResult = {
    ok: true;
    stream: MediaStreamLike;
} | {
    ok: false;
    errorCode: CaptureErrorCode;
    message: string;
};
type CameraCaptureOptions = {
    /** Specific camera device id (from `enumerateDevices`); omitted = default. */
    deviceId?: string | null;
    /** Also request the microphone (a meeting wants audio + video together). */
    withAudio?: boolean;
    /** Requested capture resolution. */
    width?: number;
    height?: number;
    /** Injected for tests / non-browser hosts. */
    mediaDevices?: MediaDevicesLike | null;
};
type ScreenCaptureOptions = {
    /** Also mix system audio into the share when the platform allows it. */
    withAudio?: boolean;
    /** Prefer a full-monitor/self-capture hint over a picker where supported. */
    preferCurrentTab?: boolean;
    mediaDevices?: MediaDevicesLike | null;
};
/** Human-readable message for a capture failure code. */
declare function captureErrorMessage(code: CaptureErrorCode): string;
/**
 * Map a `getUserMedia`/`getDisplayMedia` rejection to a reportable code.
 * `NotAllowedError` and `SecurityError` are permission/secure-context failures;
 * `NotFoundError`/`OverconstrainedError` mean no usable source.
 */
declare function classifyCaptureError(err: unknown): CaptureErrorCode;
/** Stop every track on a stream (idempotent; safe on `null`). */
declare function stopMediaStream(stream: MediaStreamLike | null | undefined): void;
/** True when the stream has a live (non-ended) video track. */
declare function hasLiveVideo(stream: MediaStreamLike | null | undefined): boolean;
/** True when the stream has a live audio track. */
declare function hasLiveAudio(stream: MediaStreamLike | null | undefined): boolean;
/** Start webcam (+ optional mic) capture. Never throws — returns a result. */
declare function startCameraCapture(opts?: CameraCaptureOptions): Promise<CaptureResult>;
/** Start screen-share capture. Never throws — returns a result. */
declare function startScreenCapture(opts?: ScreenCaptureOptions): Promise<CaptureResult>;

export { type CameraCaptureOptions, type CaptureErrorCode, type CaptureResult, EMPTY_MEETING_VOICE_SURFACE, EMPTY_VOICE_CAPABILITIES, IMMERSIVE_VR_MODE, type ImmersiveVrSupport, MEETING_PROVIDERS, type MediaDevicesLike, type MediaStreamLike, type MediaTrackLike, type MediaTransport, type MeetingCardInput, type MeetingCardModel, type MeetingOpenMode, type MeetingOpenTarget, type MeetingParticipant, type MeetingPresence, type MeetingPresenceMap, type MeetingProviderId, type MeetingProviderSpec, type MeetingSceneOccupant, type MeetingViewTab, type MeetingVoiceCapabilities, type MeetingVoiceMode, type MeetingVoiceSession, type MeetingVoiceSessionDeps, type MeetingVoiceStatus, type MeetingVoiceSurface, type ModerationAction, PARTICIPANT_STATUS_COLORS, type ParticipantKind, type PipelineSessionHandle, type RealtimeSessionHandle, type RoomMediaSession, type ScreenCaptureOptions, VOICE_ENGINE_PROTOCOLS, VOICE_ENGINE_PROTOCOL_DEFAULTS, VOICE_ENGINE_PROTOCOL_LABELS, type VoiceEngine, type VoiceEngineEndpoint, type VoiceEngineEndpointInput, type VoiceEngineKind, type VoiceEngineLocation, type VoiceEngineProtocol, type XrSystemLike, agentParticipantCount, applyModeration, availableVoiceModes, buildMeetingCard, canDisableListening, captureErrorMessage, classifyCaptureError, createEmptyRoomSession, createMeetingVoiceSession, detectImmersiveVrSupport, detectProviderFromUrl, endpointTlsWarning, hasLiveAudio, hasLiveVideo, hasSceneAgents, isAgentKind, isMeetingProviderId, meetingSceneOccupants, meetingSceneOccupantsFromSession, meetingViewTabs, normalizeBaseUrl, normalizeProviderId, occupantAvatarPresent, occupantMood, preferredVoiceMode, primaryMeetingAgent, providerOpens, providerSpec, removeParticipant, resolveMeetingProvider, resolveOpenTarget, resolvePipelineEngines, resolveVoiceEngineEndpoint, shouldFallbackToPipeline, startCameraCapture, startScreenCapture, stopMediaStream, upsertParticipant, validateBaseUrl, voiceEngineFromEndpoint, voiceModeUnavailableReason };
