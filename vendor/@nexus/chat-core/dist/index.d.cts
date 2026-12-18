/**
 * Pending-pause contract shared by every chat adapter (React, Vue2, Vue3, app
 * webview). A turn can pause on three rails, discriminated by `kind`:
 *
 * - `client_tool` — the original browser/portal tool request (a `page.*` /
 *   `anx.page.*` schema the model called, whose handler lives in the client).
 * - `approval`   — a Plan-mode `business_write` / `external_send` command the
 *   model forced: the user gets a one-click preview card, and an approve mints
 *   the server-side execution marker.
 * - `mode_switch`— a `request_mode_switch` proposal from the agent.
 * - `org_context`— "may this chat use this linked org": the first use of an org
 *   in a conversation needs the human's consent for THAT conversation.
 *
 * The shapes mirror the inference `ChatPendingPauseService` payloads exactly so
 * a host card can render without guessing which server it talks to.
 *
 * @module tools/pending-pause
 */
/** Which rail a paused turn is on. Older servers omit it → `client_tool`. */
type PendingPauseKind = 'client_tool' | 'approval' | 'mode_switch' | 'org_context';
/** Access a client tool needs. `read` runs directly; `write` pauses in Plan. */
type ClientToolAccess = 'read' | 'write';
/** `approval_request` stream payload → host card. */
type PendingApprovalCard = {
    callId: string;
    kind: 'approval';
    name: string;
    /** The `anx.*` command the model tried to force. */
    command: string;
    arguments: Record<string, unknown>;
    /** Layer-2 mutation class that made it a gated write (`business_write`, …). */
    mutationClass: string | null;
    /** Mode the call was attempted in. */
    mode: string | null;
    /** Region-built preview (diff / payload); opaque to the SDK. */
    preview: unknown;
};
/** `mode_switch_request` stream payload → host card. */
type PendingModeSwitchCard = {
    callId: string;
    kind: 'mode_switch';
    from: string | null;
    to: string | null;
    reason: string | null;
    /** Plan file/row the agent proposes to switch into, when the target is Plan. */
    planRef: string | null;
};
/**
 * `org_context_request` stream payload → host card.
 *
 * Names only: the org id is the server's, and the card never carries org content.
 */
type PendingOrgContextCard = {
    callId: string;
    kind: 'org_context';
    name: string;
    orgId: string;
    orgName: string | null;
    agentName: string | null;
    reason: string | null;
};
/** `client_tool_request` stream payload → host card (existing rail, now typed). */
type PendingClientToolCard = {
    callId: string;
    kind: 'client_tool';
    name: string;
    arguments: Record<string, unknown>;
    /** Defaults to `write`. */
    access: ClientToolAccess;
    /** True → the client shows the one-click approval card before running the handler. */
    requiresApproval: boolean;
    /** `request` runs the handler; `bind` asks for the full schema of a discoverable tool. */
    action: 'request' | 'bind';
};
type PendingPauseCard = PendingClientToolCard | PendingApprovalCard | PendingModeSwitchCard | PendingOrgContextCard;
/** Narrow a raw stream payload to a known pause kind, defaulting to `client_tool`. */
declare function normalizePendingPauseKind(raw: unknown): PendingPauseKind;
/** Normalise a declared access, defaulting to `write` (the safe default). */
declare function normalizeClientToolAccess(raw: unknown): ClientToolAccess;
/**
 * Parse an `approval_request` payload into its card. Returns null when the
 * payload is malformed (no callId), so a host never renders an empty card.
 */
declare function parsePendingApprovalCard(data: unknown): PendingApprovalCard | null;
/** Parse a `mode_switch_request` payload into its card. */
declare function parsePendingModeSwitchCard(data: unknown): PendingModeSwitchCard | null;
/** Parse a `client_tool_request` payload into its card. */
declare function parsePendingClientToolCard(data: unknown): PendingClientToolCard | null;
/**
 * Parse any pending-pause payload by its stream event type. The event name is
 * authoritative (a payload cannot claim a different rail than the one the
 * server emitted), so `kind` in the payload is ignored.
 */
declare function parsePendingPauseCard(eventType: string, data: unknown): PendingPauseCard | null;
/**
 * Resume decision a host submits over `anx.communicate.client-tool.result`,
 * normalised off the shared rail payload. Mirrors the server
 * `ChatPendingPauseService.normalizeDecision`.
 *
 * - `client_tool`: the handler result itself is the payload (not a decision).
 * - `approval`: `{ approved, switchToMode? }`.
 * - `mode_switch`: `{ approved, to? }`.
 * - `org_context`: `{ decision: 'allow_thread' | 'deny' }` — only the explicit
 *   thread decision is consent.
 */
declare function normalizePendingResumeDecision(kind: PendingPauseKind, result: unknown): {
    approved: boolean;
    to: string | null;
    switchToMode: string | null;
};

/**
 * P8-8/C-4b: shared animated mode-transition primitive.
 *
 * Every chat-mode switch (chrome picker, ask<->plan<->agent, and the
 * ModeRefusalChip "switch to {required} mode" action) must render a short
 * intentional transition with a visible countdown instead of flipping the
 * mode chip silently. State and timing live here — framework-free — so the
 * chrome chip, the message-level badge, and any future surface subscribe to
 * the SAME instance and cannot disagree about which mode is "current"
 * mid-transition.
 *
 * Presentation only: `executionMode` enforcement always happens server-side
 * (the mode-switch command is dispatched independently of this timer). A
 * second `start()` call before settle supersedes the first rather than
 * queueing.
 */
type ChatExecutionMode = 'ask' | 'plan' | 'agent';
/**
 * `mode_changed` stream payload — an approved mode switch already applied
 * server-side. Mirrors inference `ConversationModeService.buildModeChangedEvent`.
 * The host updates its mode chip from this; it must NOT re-dispatch `set-chat-mode`.
 */
type ChatModeChangedEvent = {
    conversationId: string;
    from: ChatExecutionMode;
    to: ChatExecutionMode;
    switchedBy: 'user' | 'agent' | 'system';
    reason: string;
    catalogRevision: number;
    /** Plan the switch belongs to, when the target was Plan. */
    planRef?: string | null;
};
/** Parse a `mode_changed` stream payload; null when malformed. */
declare function parseModeChangedEvent(data: unknown): ChatModeChangedEvent | null;
type ModeTransitionPhase = 'idle' | 'transitioning' | 'settled';
type ModeTransitionState = {
    from: ChatExecutionMode | null;
    to: ChatExecutionMode | null;
    startedAt: number | null;
    durationMs: number;
    phase: ModeTransitionPhase;
    /** 0..1 — progress toward settle. 0 when idle. */
    progress: number;
    /** Milliseconds remaining until settle (0 when idle/settled). */
    remainingMs: number;
    /** `prefers-reduced-motion` — settle is immediate but countdown text stays legible. */
    reducedMotion: boolean;
};
type ModeTransitionListener = (state: ModeTransitionState) => void;
type ModeTransitionOptions = {
    /** Default 600ms — a confirmation affordance, not a loading spinner. */
    durationMs?: number;
    /** Explicit override; auto-detected from matchMedia when omitted. */
    reducedMotion?: boolean;
    /** Injectable clock for tests. */
    now?: () => number;
    /** Tick cadence while transitioning (default 50ms). */
    tickMs?: number;
};
type ModeTransitionController = {
    getState: () => ModeTransitionState;
    subscribe: (listener: ModeTransitionListener) => () => void;
    /** Start (or supersede) a transition toward `to`. */
    start: (to: ChatExecutionMode, opts?: {
        from?: ChatExecutionMode | null;
    }) => void;
    /** Snap back to idle with no in-flight transition — used to recover from a failed dispatch. */
    cancel: () => void;
    destroy: () => void;
};
declare function useModeTransition(opts?: ModeTransitionOptions): ModeTransitionController;
/** `0.4s`-style short countdown for the transition ring center label. */
declare function formatModeTransitionCountdown(remainingMs: number): string;
declare function modeLabel(mode: ChatExecutionMode | string | null | undefined): string;

type ChatTransport = 'direct' | 'bff';
type AgentSource = 'nexus' | 'app' | 'raw_models' | 'both';
type ChatFeatures = {
    contacts: boolean;
    groups: boolean;
    aiGroups: boolean;
    userDatabases: boolean;
    modelPicker: boolean;
    /**
     * The dictation (hold-to-talk) control in the composer. `false` removes it,
     * for an app that does not want audio capture in its surface.
     */
    dictation: boolean;
    modelPricing: boolean;
    publicEdgeBadges: boolean;
    agentContextDetails: boolean;
    agentApprovals: boolean;
    encryptionModes: boolean;
    spendLimits: boolean;
    calls: boolean;
    /**
     * The voice surface (live call + transcript + avatar). `false` removes the
     * voice layout entirely; a Nexus app that only wants text chat sets this off.
     */
    voice: boolean;
    /** Text-to-speech (auto-voice toggle + manual Speak button). */
    tts: boolean;
    /** Speech-to-text (dictation / live STT). `dictation` remains the legacy alias. */
    stt: boolean;
    /** 3D companion avatar (VRM). `false` renders the transcript without a rig. */
    companionVrm: boolean;
    adminPanels: boolean;
};
/** Intentionally NOT part of ChatFeatures — AI disclosure cannot be disabled. */
declare const AI_DISCLOSURE_REQUIRED: true;
declare const CONTACT_BANNED_CODE: "CONTACT_BANNED";
declare const DEFAULT_FEATURES: ChatFeatures;
/** Access a client tool needs. `read` runs directly; `write` pauses for approval in Plan. */
type ChatClientToolAccess = 'read' | 'write';
type ChatToolDescriptor = {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
    /**
     * Declared access for a client tool. Defaults to `write` (the safe default):
     * in Plan mode a `write` tool pauses for one-click approval, a `read` one runs
     * directly. UI-only — it never unlocks a region command.
     */
    access?: ChatClientToolAccess;
    /**
     * How the tool reaches the model:
     * - `pinned` (default): joins `browserFunctionCalls` every send, so the model
     *   always sees it.
     * - `discoverable`: only its compact index entry is sent; the model finds it via
     *   `search_anx_commands` and the SDK answers `bind_client_tool` with the full
     *   schema on demand.
     */
    availability?: 'pinned' | 'discoverable';
    /**
     * Concept slugs a host linked to this tool (optional). Discoverable-only:
     * they ride in the compact `clientToolIndex` entry so discovery can match the
     * conversation's pinned concepts; the server normalises and caches them.
     */
    conceptSlugs?: string[];
};
type IoDescriptor = {
    kind: 'inline';
    mimeType: string;
    dataBase64: string;
    byteLength: number;
    filename?: string;
} | {
    kind: 'bucket';
    bucketId: string;
    path: string;
    mimeType?: string;
    filename?: string;
} | {
    kind: 'entity';
    entityType: 'conversation_attachment' | 'knowledge_artifact' | string;
    ref: string;
    mimeType?: string;
    filename?: string;
    /** Client-only blob/object URL for the sent bubble. Stripped before the command. */
    previewUrl?: string;
    thumbnailUrl?: string;
    url?: string;
    downloadUrl?: string;
};
type ChatContextSnapshot = {
    /** Post-trim size of the last real dispatch (the donut/gauge numerator). */
    dispatchedTokens?: number | null;
    /** Full live (non-compacted) message set size. */
    totalTokens?: number | null;
    /** Real input budget for one provider call (legacy trim target). */
    dispatchBudgetTokens?: number | null;
    /** The selected model's real context window. */
    maxContextTokens?: number | null;
    /** Recently reclaimed by compaction. */
    reclaimableTokens?: number | null;
    /** Provider prompt-cache hit ratio of the last turn (`tokensCachedInput / contextTokens`). */
    cacheHitRate?: number | null;
    /** Input tokens billed across every tool round of the last turn. */
    lastTurnInputTokens?: number | null;
    /** Provider calls the last turn took (1 = no tool use). */
    lastTurnRounds?: number | null;
    categories?: Array<{
        category?: string;
        tokens?: number;
        pct?: number;
    }>;
    measured?: boolean;
    measuredAt?: string | null;
};
type ChatUsageSnapshot = {
    tokensUsed?: number;
    maxContextTokens?: number;
    /**
     * Prompt-cache hit ratio of the last turn (0–1). Kept alongside
     * `contextSnapshot.cacheHitRate` so chrome can read it without narrowing the
     * snapshot.
     */
    cacheHitRate?: number;
    costCents?: number;
    creditsCents?: number;
    /** Money minor units for UI when not prepaid platform credits. */
    displayCostMinor?: number;
    /** ISO 4217 currency for displayCostMinor / money formatting. */
    displayCurrency?: string;
    /** Local / region billing mode (credits | byok | free | admin_waived | …). */
    billingMode?: string;
    /** Platform prepaid credits actually charged (0 on BYOK). */
    creditsChargedCents?: number;
    contextSnapshot?: ChatContextSnapshot;
    /** Asset chat: who the usage event billed. */
    subscriberType?: string;
    /** Asset chat: `edge` (local) or `twin` (registry inference). */
    side?: string;
    /** Display name of the hosting registry when `side` is `twin`. */
    registryName?: string;
};
type ChatSpendLimitsState = {
    dailyCents?: number | null;
    weeklyCents?: number | null;
    monthlyCents?: number | null;
    reached?: boolean;
    scope?: string | null;
};
type ChatThrottleState = {
    retryAfterMs?: number;
    remainingMs?: number;
    lockedUntil?: string | null;
    reason?: string | null;
};
type ChatCreditsState = {
    availableCents?: number | null;
    usedCents?: number | null;
    billingMode?: 'credits' | 'free' | 'admin_waived' | string | null;
    /** When set, usedCents/availableCents are money minor units in this currency. */
    displayCurrency?: string | null;
};
/** Stable billing / quota issue shown by portal BillingIssueWidget. */
type ChatBillingIssueCode = 'INSUFFICIENT_CREDITS' | 'SUBSCRIPTION_INACTIVE' | 'SPENDING_LIMIT' | 'AGENT_USAGE_LIMIT' | 'CREDIT_DISPATCH_SUSPENDED';
type ChatBillingIssueState = {
    code: ChatBillingIssueCode;
    message?: string | null;
    at?: string | null;
};
type ChatRoomSummary = {
    id: string;
    title: string;
    /** Custom room name when set; empty/unnamed rooms leave this null. */
    name?: string | null;
    type?: 'dm' | 'group' | string;
    participantCount?: number;
    participantNames?: string[];
    unreadCount?: number;
    /** ISO time of the last room message (createdAt when empty). */
    lastActivityAt?: string | null;
    /** Asset ids of `asset_agent` participants. */
    assetIds?: string[];
    assetAgents?: Array<{
        assetId: string;
        assetAgentKey: string | null;
    }>;
    purpose?: 'conversation' | 'room';
    sceneLink?: {
        kind: 'cluster';
        clusterId: string;
        active?: boolean;
        rails?: string[];
    } | null;
};
/** Per-turn model selection for anx.communicate.message.send. */
type ChatModelOverride = {
    /** Catalog id or `static:<registryKey>` (resolved via ensureDbModelId). */
    modelId: string;
    externalModelId?: string;
    preferredHostingType?: 'public_cloud' | 'managed_cloud' | 'private_cloud' | 'edge_processing';
    /** Picker catalog hint so IV is not skipped when sidecar I/O types are empty. */
    visionSupported?: boolean;
};
type ChatRoomLeaveAction = 'leave' | 'archive' | 'transfer_and_leave';
type ChatRoomParticipantAiConfig = {
    modelId?: string | null;
    responseMode?: 'mention_only' | 'always' | null;
    compactBeforeReply?: boolean;
};
type ChatRoomParticipant = {
    type: 'user' | 'agent' | 'virtual_agent' | string;
    id: string;
    role?: string | null;
    displayName?: string | null;
    username?: string | null;
    avatarUrl?: string | null;
    /** Per-agent orchestration overrides from `orchestration.aiParticipants`. */
    aiConfig?: ChatRoomParticipantAiConfig | null;
};
type ChatRoomOrchestration = {
    defaultAiResponseMode?: 'mention_only' | 'always' | string | null;
    maxAgentTurnsLimit?: number | null;
    maxAiOnlyChainLength?: number | null;
    maxAutoBurstCreditsCents?: number | null;
    autoChatStyle?: 'efficient' | 'story' | 'mixed' | string | null;
    roomRules?: string[] | null;
    mentionInfoBubbleDismissed?: boolean | null;
    aiParticipants?: Array<{
        participantType?: string;
        participantId?: string;
        type?: string;
        id?: string;
        modelId?: string | null;
        responseMode?: 'mention_only' | 'always' | null;
        compactBeforeReply?: boolean;
    }> | null;
};
type ChatRoomDetail = {
    id: string;
    title: string;
    type?: string;
    ownerUserId?: string | null;
    viewerUserId?: string | null;
    viewerIsOwner?: boolean;
    viewerIsModerator?: boolean;
    viewerCanManage?: boolean;
    participants: ChatRoomParticipant[];
    encryptionMode?: string | null;
    /** Disappearing-message TTL (seconds); null = retain indefinitely. */
    messageTtlSeconds?: number | null;
    orchestration?: ChatRoomOrchestration | null;
};
type ChatRoomPresence = {
    roomId: string;
    participantId: string;
    status: 'online' | 'offline' | 'typing' | 'unknown';
    updatedAt?: string;
};
type ChatVoiceCallStatus = 'idle' | 'connecting' | 'live' | 'paused' | 'active' | 'waiting_inbound' | 'ringing' | 'ended' | 'error';
type ChatVoiceDialInInfo = {
    phoneE164?: string | null;
    phoneDisplay?: string | null;
    accessCode?: string | null;
    channelId?: string | null;
    resolvedPricing?: Record<string, unknown> | null;
};
type ChatVoiceCallSession = {
    agentId: string;
    callSid: string;
    conversationId?: string | null;
    mode?: 'browser' | 'inbound' | 'outbound';
    status?: ChatVoiceCallStatus;
    muted?: boolean;
    paused?: boolean;
    elapsedSec?: number;
    errorMessage?: string | null;
    answerSdp?: string | null;
    realtime?: Record<string, unknown> | null;
    dialIn?: ChatVoiceDialInInfo | null;
    toMasked?: string | null;
    /**
     * Part D item 29 — the running group room the call was started from, when
     * the host supplied one. Members of that room read the live transcript and
     * see the call controls.
     */
    roomId?: string | null;
    /** True when a chat surface is attached to this call (item 23/24). */
    chatVisible?: boolean;
    /** Epoch-ms when the call went live, for the banner clock. */
    startedAtMs?: number | null;
    /** Human who owns an inbound PSTN call, when known. */
    ownerUserId?: string | null;
    /** Participants the room can see on the call controls. */
    participants?: Array<{
        id: string;
        label: string;
        kind: 'human' | 'agent' | 'support';
    }>;
};
type ChatSendOutcomeCode = 'ok' | 'client_preflight' | 'command_error' | 'stream_init' | 'exception';
type ChatWakeSurfaceStateSnapshot = {
    state: 'off' | 'wake_listening' | 'opening' | 'active' | 'unavailable' | 'suspended';
    listening: boolean;
    micActive: boolean;
    optedIn: boolean;
    phrase: string | null;
    message: string | null;
    surface: string;
};
type ChatHooks = {
    onScaRequired?: (info: {
        authRequestId: string | null;
        command: string;
    }) => void;
    onDataAccessApproval?: (info: unknown) => void;
    onPermissionElevationRequired?: (info: {
        elevationId?: string | null;
        pack?: string | null;
        command?: string | null;
        commandNames?: string[];
        callId?: string | null;
        resourceRef?: Record<string, unknown> | null;
        reason?: string | null;
        requiredOnboardingType?: string | null;
        onboardingSatisfied?: boolean;
        /** Present when a subagent (not the parent turn) requested elevation. */
        runId?: string | null;
        subAgentRunId?: string | null;
        linkedConversationId?: string | null;
        parentConversationId?: string | null;
    }) => void;
    /**
     * The idle sub-agent observer saw a new parent generation start (e.g. the
     * follow-up turn after a background sub-agent settled). Hosts route this to
     * their live-attach path; without the hook the controller attaches itself.
     */
    onObservedGenerationStart?: (info: {
        conversationId: string;
    }) => void;
    onToolCall?: (name: string, args: unknown) => void;
    onToolApprovalRequired?: (run: {
        callId: string;
        tool: string;
        approvalId?: string | null;
        conversationId?: string | null;
    }) => void;
    /**
     * Portal/page client tool: model called an injected `anx.page.*` (or mapped) schema.
     * Host must execute and call `resumeClientTool({ callId, result })`.
     */
    onClientToolRequest?: (req: {
        callId: string;
        name: string;
        arguments: Record<string, unknown>;
        conversationId: string | null;
    }) => void | Promise<void>;
    /**
     * An approved `request_mode_switch` resumed the turn under a new mode. The host
     * updates its mode chip + shared `useModeTransition` from this (never by
     * re-dispatching `set-chat-mode` — the switch already happened server-side).
     */
    onModeChanged?: (event: ChatModeChangedEvent) => void;
    /**
     * The turn paused on a one-click card the host must render: `approval` (a
     * forced Plan-mode write), `mode_switch` (a `request_mode_switch` proposal), or
     * `client_tool` (page tool). Resume the matching rail via the controller.
     */
    onPendingPause?: (card: PendingPauseCard) => void;
    onStreamState?: (state: string) => void;
    onUsage?: (usage: ChatUsageSnapshot) => void;
    /** Server-side slash command, e.g. `/model` switching the picker. */
    onChatCommand?: (command: {
        name?: string;
        modelId?: string;
        hostingType?: string | null;
    }) => void;
    /** Fired once per `sendMessage` attempt with the terminal outcome code. */
    onSendOutcome?: (code: ChatSendOutcomeCode) => void;
    onError?: (err: unknown) => void;
    /** Region billing signal — host should end or block when credits hit zero. */
    onCreditsExhausted?: (info: {
        callSid: string | null;
        agentId: string | null;
    }) => void;
    onVoiceSurfaceChange?: (surface: {
        status: string;
        elapsedSec: number;
        muted: boolean;
        paused: boolean;
        errorMessage: string | null;
        agentId: string | null;
        callSid: string | null;
        mode: 'browser' | 'inbound' | 'outbound' | null;
    }) => void;
    /**
     * Plan Part W2 — idle wake-word surface state (`off | wake_listening |
     * opening | active | unavailable | suspended`). Drives the mic indicator.
     */
    onWakeStateChange?: (snapshot: ChatWakeSurfaceStateSnapshot) => void;
};
type ChatContact = {
    id: string;
    name: string;
    type: 'agent' | 'user' | 'group' | 'asset_agent';
    /** Asset instance id when type=asset_agent. */
    assetId?: string | null;
    /** Edge-ai agent key when type=asset_agent. */
    assetAgentKey?: string | null;
    /** Human-readable asset name when type=asset_agent. */
    assetName?: string | null;
    /** Owner of the asset, or an operator on someone else's asset. */
    relation?: 'owner' | 'operator' | null;
    unreadCount?: number;
    /**
     * Agent availability when type=agent (`Agent.contactStatus`).
     * `disabled` = owner turned the agent off (gray presence).
     */
    contactStatus?: 'available' | 'away' | 'disabled' | null;
    /** Sidecar Agent Mongo id when type=agent (after create/open). */
    agentId?: string | null;
    /** Region VE id when type=agent. */
    virtualEmployeeId?: string | null;
    /** Avatar image URL when available (http(s)/relative; never inline data from list). */
    avatarUrl?: string | null;
    /**
     * List media ref for post-load avatar hydrate via
     * `anx.ai-agents.virtual-employees.media.get`.
     */
    avatarRef?: {
        kind: string;
        value?: string;
        fileId?: string;
        slot?: string;
    } | null;
    /** Alternate ids (Mongo `_id`, legacy keys) that resolve to this contact. */
    aliases?: string[];
    /**
     * True when this agent came from the caller's owned VE list
     * (`anx.ai-agents.virtual-employees.list`), so the portal may deep-link to config.
     */
    canConfigure?: boolean;
    /** VE responsible owner (billing / admin contact). */
    responsibleUserId?: string | null;
    /** Org that owns the VE when scoped to an organization. */
    orgId?: string | null;
    /** Region VE scope — `global` platform agents appear in list-public. */
    scope?: 'global' | 'org' | 'user' | null;
};

type SendResult$3 = {
    ok: true;
    data?: unknown;
    kind?: string;
} | {
    ok: false;
    kind: string;
    message?: string;
    [key: string]: unknown;
};
type CommandClient$3 = {
    send: (command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }) => Promise<SendResult$3 | unknown>;
};
type ContactVoiceSampleRef = {
    bucketId: string;
    objectKey: string;
};
type ContactTtsView = {
    agentId: string;
    virtualAgentId: string | null;
    isOwner: boolean;
    canAdjust: boolean;
    /** Owners may still upload a chat-side custom WAV onto the contact. */
    canSetVoiceSample: boolean;
    ttsModelId: string | null;
    ttsVoiceConfigId: string | null;
    ttsVoicePreset: string | null;
    voiceSampleRef: ContactVoiceSampleRef | null;
    voiceSampleTranscript: string | null;
    effectiveTtsModelId: string | null;
    effectiveTtsVoiceConfigId: string | null;
    /** Resolved voice preset string for `anx.inference.tts.create` (`voice`). */
    effectiveVoicePreset: string | null;
    effectiveVoiceSampleRef: ContactVoiceSampleRef | null;
    effectiveVoiceSampleTranscript: string | null;
};
type SpeakTurnPhase = 'idle' | 'processing' | 'playing' | 'done' | 'error' | 'needs_setup';
type SpeakTurnState = {
    phase: SpeakTurnPhase;
    errorMessage: string | null;
    audioUrl: string | null;
    workloadId: string | null;
    /**
     * The text this controller is speaking (or last spoke). Null when idle.
     * Lets a chat surface highlight the spoken message and a companion window
     * render live subtitles without re-deriving the utterance from the turn list.
     */
    text: string | null;
};
type SpeakTurnController = {
    getState: () => SpeakTurnState;
    subscribe: (listener: (state: SpeakTurnState) => void) => () => void;
    speak: (text: string, opts?: {
        forceRecreate?: boolean;
    }) => Promise<void>;
    /**
     * Synthesise `text` without playing it (parallel chunk synthesis). Returns the
     * audio URL, or null when no model is configured / synthesis failed.
     */
    prepare: (text: string, opts?: {
        signal?: AbortSignal;
    }) => Promise<{
        audioUrl: string;
        workloadId: string;
    } | null>;
    /** Play an audio URL produced by {@link prepare}. */
    playPrepared: (audioUrl: string) => Promise<void>;
    cancel: () => Promise<void>;
    replay: () => Promise<void>;
    dispose: () => void;
};
declare function getContactTts(client: CommandClient$3, input: {
    agentId: string;
    virtualAgentId?: string | null;
}): Promise<ContactTtsView | null>;
/**
 * True when chat UI should open TTS setup (agent/contact has no effective model).
 * Ignores portal fallback model — that is for auto-voice soft-start only.
 */
declare function contactTtsNeedsSetup(view: ContactTtsView | null): boolean;
/** Message shown when a speak turn cannot run because no TTS model resolves. */
declare const SPEAK_NEEDS_SETUP_MESSAGE = "Configure a TTS model to speak replies.";
/** Result of {@link probeSpeakSetup}: whether a speak turn can run, and why. */
type SpeakSetupProbe = {
    /** True when at least one model (contact override, host default, or subscription) resolves. */
    ready: boolean;
    /** The model that would be used, or null. */
    modelId: string | null;
    /** Where the model came from, for the UI to explain the state. */
    source: 'contact' | 'fallback' | 'subscription' | 'none';
    /** The contact view when the lookup returned one (null on 404/transport error). */
    contact: ContactTtsView | null;
};
/**
 * Pre-flight for the Speak button / auto-voice: resolve whether a TTS model is
 * available without starting synthesis. Mirrors the resolution inside the
 * controller — a contact override wins over the host's app-default fallback.
 *
 * Safe to call on every voice-mode toggle: a dead `contact-tts.get` (404 for an
 * unreachable agent, or a transport error) degrades to "no override" instead of
 * throwing, so the caller can still fall back to the app default.
 */
declare function probeSpeakSetup(client: CommandClient$3, input: {
    agentId?: string | null;
    virtualAgentId?: string | null;
    fallbackModelId?: string | null;
}): Promise<SpeakSetupProbe>;
declare function setContactTts(client: CommandClient$3, input: {
    agentId: string;
    ttsModelId: string;
    ttsVoiceConfigId?: string | null;
    ttsVoicePreset?: string | null;
    voiceSampleRef?: ContactVoiceSampleRef | null;
    voiceSampleTranscript?: string | null;
    clearVoiceSample?: boolean;
    virtualAgentId?: string | null;
}): Promise<ContactTtsView | null>;
declare function clearContactTts(client: CommandClient$3, input: {
    agentId: string;
    virtualAgentId?: string | null;
}): Promise<ContactTtsView | null>;
/**
 * Per-turn TTS controller: process → play → done, with cancel / replay.
 * Emits `needs_setup` when no effective TTS model is configured.
 */
declare function createSpeakTurnController(opts: {
    client: CommandClient$3;
    agentId?: string | null;
    virtualAgentId?: string | null;
    /** Fallback when contact-tts has no model. */
    fallbackModelId?: string | null;
    /**
     * Voice preset for `fallbackModelId` (the host's app-default voice). Only
     * applied while the fallback model is in effect — once the contact has a model
     * of its own, that model owns its voice and this is ignored, so an app default
     * can never leak a `reference_id` from one model into another.
     */
    fallbackVoiceId?: string | null;
    /**
     * Optional WAV clone sample for `fallbackModelId` (a `voice-cloning` model).
     * Same scoping rule as {@link fallbackVoiceId}: only used while the fallback
     * model is in effect, so a clone never crosses onto the contact's own model.
     */
    fallbackVoiceSampleRef?: ContactVoiceSampleRef | null;
    /** Transcript for {@link fallbackVoiceSampleRef}. */
    fallbackVoiceSampleTranscript?: string | null;
    /** Lip-sync: MediaStream from the TTS AudioContext graph (null when done). */
    onPlaybackStream?: (stream: MediaStream | null, audioContext: AudioContext | null) => void;
}): SpeakTurnController;

type BrowserRealtimeCallStatus = 'idle' | 'connecting' | 'live' | 'paused' | 'error';
/** Module-level WebRTC state that survives Vue/React remounts. */
type BrowserRealtimeCallRuntime = {
    agentId: string;
    callSid: string;
    conversationId: string | null;
    status: BrowserRealtimeCallStatus;
    elapsedSec: number;
    muted: boolean;
    paused: boolean;
    pc: any;
    dc: any;
    audioEl: any | null;
    localStream: any;
    localTrack: any | null;
    /** Remote WebRTC audio (agent TTS / realtime voice). Used for lip-sync analysis. */
    remoteStream: MediaStream | null;
    timerInterval: ReturnType<typeof setInterval> | null;
    connectTimeout: ReturnType<typeof setTimeout> | null;
    liveStartedAtMs: number | null;
};
type PlaybackStreamMeta = {
    agentId: string;
    conversationId: string | null;
    source: 'webrtc' | 'tts';
};
type PlaybackStreamHandler = (stream: MediaStream | null, meta: PlaybackStreamMeta & {
    audioContext?: AudioContext | null;
}) => void;
type VoiceCallSurface = {
    status: BrowserRealtimeCallStatus;
    elapsedSec: number;
    muted: boolean;
    paused: boolean;
    errorMessage: string | null;
    agentId: string | null;
    callSid: string | null;
    mode: 'browser' | 'inbound' | 'outbound' | null;
};
type VoiceBridgeEvent = 'user_utterance' | 'assistant_utterance' | 'tool_call' | 'tool_result' | 'call_state' | 'stream_error';
type VoiceBridgeEventPayload = {
    event: VoiceBridgeEvent;
    text?: string;
    utteranceId?: string;
    toolName?: string;
    toolCallId?: string;
    toolArgs?: Record<string, unknown>;
    toolResult?: unknown;
    state?: string;
    usageInputTokens?: number;
    usageOutputTokens?: number;
    usageCachedTokens?: number;
};
type BrowserCallRuntimeOptions = {
    createPeerConnection?: (config?: Record<string, unknown>) => any;
    getUserMedia?: (constraints: Record<string, unknown>) => Promise<any>;
    rtcConfig?: Record<string, unknown>;
    createAudioElement?: () => any;
    documentBody?: {
        appendChild: (el: any) => void;
    };
};

/**
 * Client-side E2E (`client_v1`) room crypto.
 *
 * The client generates a P-256 device keypair, publishes the public key, and
 * wraps the per-room key for each member device via ECDH. The server stores the
 * public keys and the wrapped keys; it never sees the room key.
 *
 * Wire (wrapped key): `base64url(ephemeralSpki || iv || tag || ct)`.
 * Message payload: `{ encrypted: true, keyScope: 'client', ciphertext, iv, authTag }`.
 */
type StoredDeviceKey = {
    deviceId: string;
    algorithm: 'p256';
    /** base64url SPKI. */
    publicKey: string;
    /** Private key JWK (never leaves the client). */
    privateKeyJwk: JsonWebKey;
};
type RoomCryptoStore = {
    loadDeviceKey(): Promise<StoredDeviceKey | null>;
    saveDeviceKey(key: StoredDeviceKey): Promise<void>;
    loadRoomKey(roomId: string): Promise<string | null>;
    saveRoomKey(roomId: string, key: string | null): Promise<void>;
};
type RoomCryptoClient = {
    send(command: string, payload?: Record<string, unknown>): Promise<unknown>;
};
type RoomCrypto = {
    ensureDeviceKey(): Promise<StoredDeviceKey>;
    getRoomKey(roomId: string): Promise<string | null>;
    upgradeRoom(roomId: string): Promise<void>;
    downgradeRoom(roomId: string): Promise<void>;
    encryptPayload(roomKey: string, plaintext: string): Promise<string>;
    decryptPayload(roomKey: string, payload: string): Promise<string>;
};
/** Wrap a room key for one recipient device (P-256 ECDH + AES-GCM). */
declare function wrapRoomKeyForDevice(roomKeyBase64: string, recipientPublicKeySpki: string): Promise<string>;
/** Unwrap a room key with this device's private key. */
declare function unwrapRoomKeyForDevice(wrapped: string, device: StoredDeviceKey): Promise<string>;
/** Encrypt a room message body with the room key (client-scoped payload). */
declare function encryptRoomPayload(roomKeyBase64: string, plaintext: string): Promise<string>;
/** Decrypt a client-scoped room message body; a plaintext body is returned as-is. */
declare function decryptRoomPayload(roomKeyBase64: string, payload: string): Promise<string>;
/**
 * localStorage-backed store for the room crypto. Suitable for browsers and
 * Electron renderers; a host with a stronger store (OS keychain, IndexedDB)
 * can implement `RoomCryptoStore` itself.
 */
declare function createWebRoomCryptoStore(prefix?: string): RoomCryptoStore;
declare function createRoomCrypto(opts: {
    client: RoomCryptoClient;
    store: RoomCryptoStore;
    deviceId?: string;
}): RoomCrypto;

/**
 * Structured context the host app sets on a chat turn.
 *
 * Optional. `projectId` is one field an app may set; it is not required.
 * A later context brain can write these same fields. An empty project id
 * is treated as no page context.
 */
type HostPageContext = {
    projectId?: string;
    projectName?: string;
};
declare function normalizeHostPageContext(value: HostPageContext | null | undefined): HostPageContext | undefined;
/**
 * Plan Part C11 — native app route / screen context.
 *
 * Mirrors the portal `browserContext` (`anx.portal.browser.*`) pattern for the
 * app: privacy-safe, opt-in, and structure-only. It is injected as a system
 * prompt block by inference (see `injectedSystemPrompts` / `browserContext`).
 *
 * NEVER include: field values, credentials, message bodies, tokens, or file
 * contents. Only the route, screen name, and coarse entity identity.
 */
type AppRouteContext = {
    /** Navigation route, e.g. `/wallet/123`. */
    route: string;
    /** Human screen name, e.g. `Wallet`. */
    screen?: string;
    /** Route params reduced to safe, structure-only identity. */
    params?: Record<string, string | number | boolean | null>;
    /** Coarse entity identity for the focused record (id + type + name). */
    entityRef?: {
        type: string;
        id?: string | null;
        name?: string | null;
    } | null;
    /** Platform, for wording only. */
    platform?: 'ios' | 'android' | 'web';
    /** ISO timestamp the context was captured. */
    capturedAt?: string;
};
/**
 * Normalize an opted-in app route context. Returns undefined when there is no
 * usable route, so callers never send an empty block.
 */
declare function normalizeAppRouteContext(value: AppRouteContext | null | undefined): AppRouteContext | undefined;
/**
 * Wrap a normalized route context as the `browserContext` payload the region /
 * inference already understands, tagged so the two surfaces are distinguishable.
 */
declare function appRouteToBrowserContext(value: AppRouteContext | null | undefined): Record<string, unknown> | undefined;

/** AgentRun / subagent control types (portal + shared UI). */

type AgentRunOrigin = 'chat_agent' | 'agent_task' | 'schedule' | 'definition' | 'media' | string;
type AgentRunStatus = 'queued' | 'pending' | 'running' | 'paused' | 'awaiting_approval' | 'completed' | 'failed' | 'cancelled' | 'canceled' | string;
/** How a parent message is delivered into a live AgentRun. */
type MessageDelivery = 'queue' | 'interrupt' | 'steer';
type AgentRunPlanStep = {
    id?: string;
    title: string;
    status?: string;
    detail?: string | null;
};
type AgentRunPlan = {
    title?: string | null;
    summary?: string | null;
    steps?: AgentRunPlanStep[];
    updatedAt?: string | null;
};
type AgentRunTaskStatus = 'pending' | 'in_progress' | 'done' | 'cancelled' | string;
type AgentRunTask = {
    id: string;
    title: string;
    status: AgentRunTaskStatus;
    deliverables?: unknown[];
    detail?: string | null;
};
type AgentRunSummary = {
    runId: string;
    workloadId?: string | null;
    origin?: AgentRunOrigin | null;
    status: AgentRunStatus;
    mission?: string | null;
    /** Short human-readable display title (2-6 words). Prefer over runId in UI. */
    name?: string | null;
    /** One-sentence purpose shown next to the name. */
    description?: string | null;
    parentConversationId?: string | null;
    linkedConversationId?: string | null;
    costLimitMinor?: number | null;
    costUsedMinor?: number | null;
    plan?: AgentRunPlan | null;
    tasks?: AgentRunTask[];
    toolCallsSummary?: unknown;
    /** Spawning `run_sub_agent` call id (chat-spawned runs, while live). */
    parentCallId?: string | null;
    /** Client-safe pause reason when `status === 'awaiting_approval'`. */
    pendingApproval?: SubAgentPendingApproval | null;
    createdAt?: string | null;
    updatedAt?: string | null;
};
type SubAgentStripItem = {
    id: string;
    runId: string | null;
    parentCallId: string;
    mission: string;
    /** Human-readable sub-agent name; UI chip/header should prefer this over any id. */
    name?: string | null;
    /** One-sentence purpose shown next to the name. */
    description?: string | null;
    status: string;
    finalStatus?: string | null;
    linkedConversationId?: string | null;
    startedAtMs?: number | null;
    plan?: AgentRunPlan | null;
    tasks?: AgentRunTask[];
    /** Failure message for error/failed runs (strip body, not just chip). */
    error?: string | null;
};

type ChatToolRunStatus = 'running' | 'success' | 'error' | 'needs_approval' | 'approved' | 'reverted' | 'paused'
/**
 * P8-8: the region tool bridge refused the call because the conversation's
 * execution mode (ask|plan) does not allow the mutation class the command
 * needs. Must render as a distinct refusal chip, never as "done" (success).
 */
 | 'mode_blocked';
/** WP23: sub-agent completion status chip values. */
type SubAgentFinalStatus = 'completed' | 'error' | 'failed' | 'timeout' | 'cancelled' | 'interrupted' | 'paused';
type ChatToolRun = {
    id: string;
    tool: string;
    label: string;
    status: ChatToolRunStatus;
    args: Record<string, unknown>;
    result?: unknown;
    error?: string | null;
    round?: number;
    approvalRequired?: boolean;
    approvalId?: string | null;
    parentCallId?: string | null;
    kind?: 'tool' | 'sub_agent' | 'compaction' | 'mention';
    /** WP23: accumulated sub-agent streamed text (not appended to parent bubble). */
    subAgentText?: string;
    /** WP23: sub-agent token count from progress events. */
    subAgentTokensUsed?: number;
    /** WP23: sub-agent current tool from last progress event. */
    subAgentCurrentTool?: string;
    /** WP23: structured summary from sub_agent_done. */
    subAgentSummary?: unknown;
    /** WP23: sub-agent final status. */
    subAgentFinalStatus?: SubAgentFinalStatus;
    /** Human-readable sub-agent display title (2-6 words). Prefer this over any run id in UI. */
    subAgentName?: string | null;
    /** One-sentence sub-agent purpose shown next to its name. */
    subAgentDescription?: string | null;
    /** AgentRun id when origin=chat_agent (stable across refresh). */
    subAgentRunId?: string | null;
    /** Linked child conversation for open-in-chat. */
    linkedConversationId?: string | null;
    /** Epoch ms when the sub-agent started (for elapsed UI). */
    startedAtMs?: number | null;
    /** queue | interrupt | steer preferred for follow-up messages. */
    deliveryMode?: 'queue' | 'interrupt' | 'steer' | string | null;
    plan?: AgentRunPlan | null;
    tasks?: AgentRunTask[];
    costLimitMinor?: number | null;
    /** Live sub-agent phase from progress / run status (`awaiting_approval` = paused on the user). */
    subAgentPhase?: 'running' | 'awaiting_approval' | 'paused' | null;
    /** Approval the sub-agent waits on (safe metadata only; drives the in-chat prompt). */
    subAgentPendingApproval?: SubAgentPendingApproval | null;
};
type SubAgentPendingApproval = {
    approvalKind: 'permission_elevation' | 'sca' | 'data_access' | string;
    elevationId?: string | null;
    pack?: string | null;
    command?: string | null;
    reason?: string | null;
    resourceRef?: Record<string, unknown> | null;
    authRequestId?: string | null;
    requiredOnboardingType?: string | null;
    onboardingSatisfied?: boolean;
};
type ChatDeliveryStatus = 'sending' | 'sent' | 'failed';
type ChatTurn = {
    id: string;
    role: 'user' | 'assistant' | 'system';
    text: string;
    attachments?: IoDescriptor[];
    media?: Array<{
        kind: 'image' | 'audio';
        url?: string | null;
        mimeType?: string | null;
        title?: string | null;
        workloadId?: string | null;
    }>;
    /** Merged tool runs (callId upsert). Prefer over raw stream appends. */
    toolEvents?: ChatToolRun[];
    /** Raw stream events kept for re-merge / debug. */
    rawToolStream?: Array<{
        type: string;
        data?: unknown;
    }>;
    audioUrl?: string | null;
    audioStatus?: 'loading' | 'ready' | 'failed';
    compaction?: {
        beforeTokens?: number;
        afterTokens?: number;
        summary?: string;
    } | null;
    mentions?: Array<{
        id: string;
        label: string;
        start?: number;
        end?: number;
    }>;
    usage?: ChatUsageSnapshot | null;
    /** Outbound user-message delivery (messenger-style). */
    deliveryStatus?: ChatDeliveryStatus;
    deliveryError?: {
        code?: string;
        message: string;
        details?: string;
    } | null;
    /** ISO timestamp or epoch-ms string when the turn was created. */
    createdAt?: string | null;
    /**
     * Part D item 29: `voice` render a mic marker (a spoken utterance streamed
     * into the chat), `chat_only` render a "posted from voice" marker (an
     * assistant message the agent posted with `post_to_chat`). Absent on typed
     * messages.
     */
    modality?: 'voice' | 'chat_only' | null;
    /** Dedupe key for a voice utterance; the client replaces a partial in place. */
    utteranceId?: string | null;
    /** Voice call the utterance belongs to (only set when `modality === 'voice'`). */
    callSid?: string | null;
    /** Human-readable speaker label for a voice utterance. */
    speakerLabel?: string | null;
    /** True while a live partial transcript is still being replaced. */
    pending?: boolean;
    /** Actor id (user / agent) that authored the turn. */
    senderId?: string | null;
    /** Display name when known (rooms / multi-party). */
    senderName?: string | null;
    /**
     * Cards returned by a host fallback transport.
     * These are not tool-timeline rows.
     */
    cards?: Array<{
        id?: string;
        title?: string;
        body?: string;
        kind?: string;
    }>;
    /**
     * Ambient presence mood the agent's emotion engine produced for this turn
     * (e.g. `calm`, `happy`, `alert`, `energetic`). Drives the 3D avatar mood when
     * present; absent means "keep the presence/profile default". Tolerant: an
     * unknown value is ignored by the character host.
     */
    presenceMood?: string | null;
    /** Voice style hint paired with `presenceMood` (`warm` / `soft` / `quick`). */
    voiceStyleHint?: string | null;
};
type PanelState = {
    id: string;
    contactId: string;
    contactType: 'agent' | 'user' | 'group' | 'asset_agent';
    conversationId: string | null;
    /**
     * Region-resolved human-readable label for the open row (never a raw id).
     * Prefer this over `contactId` when the panel has not resolved a contact yet.
     */
    displayTitle?: string | null;
    /** Agent/participant name the region resolved for the open row, when known. */
    agentName?: string | null;
    /** Stored room/thread title when the row was ever named. */
    title?: string | null;
    roomId?: string | null;
    roomPurpose?: 'conversation' | 'room';
    turns: ChatTurn[];
    streaming: boolean;
    /** Alias of streaming from conversations.list generationInProgress. */
    generationInProgress?: boolean;
    queuedMessages: string[];
    unreadCount: number;
    /** Active chat_agent AgentRuns for this conversation. */
    activeSubAgentCount?: number;
    /** True when a background subagent finished while the panel was closed. */
    backgroundSubAgentCompleted?: boolean;
    conversationRole?: 'parent' | 'subagent' | 'room' | string | null;
    parentConversationId?: string | null;
    subAgentName?: string | null;
    subAgentDescription?: string | null;
    subAgentRunId?: string | null;
    usage?: ChatTurn['usage'];
    spendLimits?: ChatSpendLimitsState | null;
    throttle?: ChatThrottleState | null;
    credits?: ChatCreditsState | null;
    billingIssue?: ChatBillingIssueState | null;
    presence?: ChatRoomPresence[];
    activeCall?: ChatVoiceCallSession | null;
    pausedCallId?: string | null;
    /** Which rail the paused turn is on. Defaults to `client_tool`. */
    pendingPauseKind?: 'client_tool' | 'approval' | 'mode_switch' | 'org_context' | null;
    /** Typed card the paused turn renders (same discriminator as `pendingPauseKind`). */
    pendingPause?: PendingPauseCard | null;
};

/**
 * Companion state (plan §P6c) — the framework-free driver for a companion view.
 *
 * Desktop, Portal (Vue 2) and the Nexus app all render the same companion, so
 * the *state machine* must not live in any one of them. This module owns:
 *
 *   - the ambient presence mood (`presenceMood` + `voiceStyleHint`), fed by
 *     assistant-turn metadata, history rehydrate, and the live
 *     `activity { kind: 'emotion_state' }` frame, and
 *   - the conversation phase (`idle` | `listening` | `thinking` | `speaking`),
 *     plus the one-shot reaction beat a silent mood shift may carry.
 *
 * Everything here is pure so it can be unit-tested without a DOM, and so
 * `chat-react` / a Vue binding can each be a thin adapter over the same rules.
 *
 * The two bugs this exists to fix:
 *
 *  1. A mood shift that arrives while nothing is being generated (a silent warm
 *     `skip` tick, or an async post-turn appraisal) had no path to the avatar at
 *     all — `VoiceLayout` only applied a mood when a new turn appeared.
 *  2. A reaction beat was only ever playable from assistant *text* tags, so an
 *     invisible mood change could not produce a one-shot gesture.
 */

/** The conversation phase a companion renders (drives `onListen` / `onThink`). */
type CompanionPhase = 'idle' | 'listening' | 'thinking' | 'speaking';
/** A one-shot gesture the server asked the companion to play. */
interface CompanionReactionBeat {
    /**
     * Monotonic sequence so the host plays each beat exactly once. Derived from
     * the server's arrival order; a re-delivered frame must not re-play.
     */
    seq: number;
    /** The inline tag, e.g. `[look_around|surprised=35]`. */
    cue: string;
    /** The presence mood that was set with the beat (kick its idle fidget pool). */
    mood: string | null;
    /** ISO timestamp of the frame that carried it. */
    at: string;
}
/** The whole companion-facing slice of chat state. */
interface CompanionState {
    /** Coarse avatar mood id (engine vocabulary; the host aliases it). */
    presenceMood: string | null;
    /** Prosody hint paired with `presenceMood` (`warm` / `soft` / `quick`). */
    voiceStyleHint: string | null;
    phase: CompanionPhase;
    /** Last unplayed/played beat, kept so a late-attaching host can catch up. */
    lastReactionBeat: CompanionReactionBeat | null;
    /**
     * The mood the *profile* would show with no emotion engine in play. Restored
     * when a status motion finishes, instead of hardcoding `neutral`.
     */
    defaultMood: string | null;
}
declare const INITIAL_COMPANION_STATE: CompanionState;
/** Read mood fields off any frame that may carry them, tolerantly. */
declare function readMoodFields(data: unknown): {
    presenceMood: string | null;
    voiceStyleHint: string | null;
    reactionBeat: string | null;
};
/**
 * Apply a mood-carrying payload (a stream `assistant_final` / `done`, an
 * `activity { kind: 'emotion_state' }` frame, or a rehydrated turn) onto the
 * companion state.
 *
 * A null/absent field means "leave it alone", never "clear it": the server only
 * omits a field when it has nothing to say, and a mood that silently reset to
 * `neutral` on every frame would defeat the whole rail.
 */
declare function applyCompanionMood(state: CompanionState, data: unknown, opts?: {
    at?: string;
    seq?: number;
}): CompanionState;
/** Set the phase (idempotent; used by the stream/voice lifecycle). */
declare function setCompanionPhase(state: CompanionState, phase: CompanionPhase): CompanionState;
/** Remember the profile's default mood (restored after a status motion). */
declare function setCompanionDefaultMood(state: CompanionState, mood: string | null): CompanionState;
/**
 * The mood to *restore* when a transient status motion (`thinking` / `writing` /
 * `running`) finishes: the live emotion mood if one is set, otherwise the
 * profile default. Never a hardcoded `neutral` — that clobber is the §P6c bug.
 */
declare function restoreCompanionMood(state: CompanionState): string | null;
/**
 * The mood a turn carries, for history rehydrate. Newest turn with a mood wins,
 * so a re-open restores the companion exactly where the live rail left it.
 */
declare function moodFromTurns(turns: readonly ChatTurn[]): {
    presenceMood: string | null;
    voiceStyleHint: string | null;
};
/** Fold a panel's turns into the companion state (rehydrate / prepend). */
declare function applyTurnsToCompanionState(state: CompanionState, turns: readonly ChatTurn[]): CompanionState;
/**
 * Whether a beat still needs playing. The host tracks what it has played; this
 * keeps the rule in one place instead of in each app.
 */
declare function pendingReactionBeat(state: CompanionState, playedSeq: number | null): CompanionReactionBeat | null;
/** Convenience: phase derived from a panel's own streaming flags. */
declare function phaseFromPanel(panel: Pick<PanelState, 'streaming' | 'generationInProgress'> | null | undefined): CompanionPhase;

/**
 * Caller timezone detection for the per-turn clock anchor.
 *
 * The server has no per-user timezone (region profiles do not carry one), so the
 * client is the authoritative source. The resolved IANA zone is sent on every
 * chat turn so the agent measures relative requests ("in 15 minutes") and names
 * wall-clock times in the user's day, not the server's UTC day.
 *
 * Pure and side-effect free; returns `undefined` when the runtime cannot answer
 * (never throws), so a caller can simply omit the field.
 */
/** The host's IANA timezone (e.g. "Europe/Berlin"), or undefined if unknown. */
declare function detectClientTimezone(): string | undefined;

/**
 * Commands the chat surface needs, grouped by capability.
 *
 * A host declares these on its OAuth2 app so the chat's features work. The
 * `voice` group is TTS/STT (speak a turn, dictation, live STT); `chat`,
 * `directory` and `files` cover the rest. A host that wants the whole surface
 * can request `chatCommandsFor('chat', 'directory', 'voice', 'files')`.
 *
 * Keep this list in sync with the commands the chat actually sends: a missing
 * command is a runtime "Command not allowed for this OAuth2 app grant".
 */
declare const CHAT_COMMAND_CAPABILITIES: {
    /** Send and read conversations. */
    readonly chat: readonly ["anx.communicate.conversations.list", "anx.communicate.conversations.create", "anx.communicate.conversations.get", "anx.communicate.conversations.messages.list", "anx.communicate.message.send", "anx.communicate.stream-init", "anx.communicate.client-tool.result"];
    /** The agent/contact directory behind the "Message agent" and DM pickers. */
    readonly directory: readonly ["anx.communicate.contacts.list", "anx.communicate.contacts.asset-agents.list", "anx.ai-agents.virtual-employees.list", "anx.ai-agents.virtual-employees.list-public"];
    /** Text-to-speech and speech-to-text (speak a turn, dictation, live STT). */
    readonly voice: readonly ["anx.inference.tts.create", "anx.inference.tts.voices.list", "anx.inference.stt.create", "anx.inference.stt.get", "anx.inference.stt.live-session.create", "anx.inference.stt.models.list", "anx.inference.workloads.get"];
    /** Attachments upload into the user's Nexus storage. */
    readonly files: readonly ["anx.file.upload-init", "anx.file.upload-complete", "anx.file.upload-complete-presign", "anx.storage.presign.put"];
};
type ChatCommandCapability = keyof typeof CHAT_COMMAND_CAPABILITIES;
/** Flatten one or more capabilities into a de-duplicated command list. */
declare function chatCommandsFor(...capabilities: ChatCommandCapability[]): string[];

/**
 * Prompt-forwarding rail (framework-free).
 *
 * Any surface (canvas viewer, Nexus OAuth app, portal widget) can hand a prompt
 * to the Nexus chat without knowing how chat is rendered. The chat app
 * registers a forwarder on mount; requests made before that are queued and
 * drained once. The rail only *prefills* the composer — sending stays a user
 * action unless a caller explicitly asks for `send` and the forwarder supports
 * it.
 */
type ChatPromptTarget = {
    /**
     * Contact / agent id whose thread should be opened. Omit to use the current
     * (or most recent) conversation.
     */
    contactId?: string;
    /** Optional agent id for callers that only know the agent (resolved by the host). */
    agentId?: string;
    /** Client-side preferred agent (e.g. a Nexus app's own app agent). */
    preferredAgentId?: string;
};
type ChatPromptRequest = ChatPromptTarget & {
    /** Draft text to place in the composer. */
    text: string;
    /** Where the prompt came from (canvas, oauth-app, …) for logs/telemetry. */
    source?: string;
    /** Ask the forwarder to send instead of prefill. Default false. */
    send?: boolean;
};
type ChatPromptForwarder = (request: ChatPromptRequest) => void | Promise<void>;
/** Resolve the effective target id for a request (preferred agent wins when set). */
declare function resolvePromptTarget(request: ChatPromptRequest): string | undefined;
/**
 * Register (or clear) the chat-side handler. Registering drains any prompts
 * that arrived while chat was not mounted.
 */
declare function registerChatPromptForwarder(next: ChatPromptForwarder | null): () => void;
/**
 * Hand a prompt to the chat. Returns whether it was delivered immediately or
 * queued for the chat to mount.
 */
declare function forwardChatPrompt(request: ChatPromptRequest): {
    queued: boolean;
};
declare function hasChatPromptForwarder(): boolean;
/** Test-only reset (also useful for hot reload in dev). */
declare function resetChatPromptForwarderForTests(): void;
/**
 * Adapter for the existing `prefillComposer` host rail: opens the target
 * contact (when different) and appends the draft. Never sends.
 */
declare function chatPromptToPrefillMessage(request: ChatPromptRequest): {
    type: 'prefillComposer';
    text: string;
    contactId?: string;
};

/**
 * Live client surfaces (framework-free).
 *
 * A "surface" is an open client view that mirrors backend objects — a canvas,
 * a CRM lead, an OAuth-app screen. The agent gets page tools whose names and
 * schemas match the backend commands, but calling them through the surface
 * applies changes **live in the UI without persisting**. An explicit
 * `surface_save` tool persists after the user confirms.
 *
 * This is the generic overlap between page tools and backend tools: the client
 * decides which commands it can mirror; the agent can choose to edit live
 * (client) or persist directly (backend), and is told that both refer to the
 * same object.
 */
type SurfaceToolSchema = {
    name: string;
    description?: string;
    parameters?: {
        type?: string;
        properties?: Record<string, unknown>;
        required?: string[];
    };
};
type SurfaceSaveResult = {
    ok: boolean;
    message?: string;
};
type SurfaceBinding = {
    id: string;
    /** `canvas` | `crm-lead` | `page` | any app-specific kind. */
    kind: string;
    /** Human label used in tool descriptions and the save prompt. */
    label: string;
    /** Backend command schemas this surface mirrors (identical tool names). */
    tools: SurfaceToolSchema[];
    /**
     * Apply a mirrored command live; never persists. Return the command's result
     * payload so read tools (errors, manifest, file text) can answer the agent;
     * writes may return nothing.
     */
    apply: (name: string, args: Record<string, unknown>) => unknown | Promise<unknown>;
    /** Persist pending live changes (called by `surface_save` after confirmation). */
    save?: () => Promise<SurfaceSaveResult>;
    /** Drop live changes. */
    discard?: () => void;
    /** Stable ids the agent should use with backend tools (canvas id, lead id…). */
    context?: Record<string, unknown>;
    /** Whether live changes are waiting to be saved. */
    dirty?: boolean;
};
declare const SURFACE_SAVE_TOOL = "surface_save";
declare const SURFACE_DISCARD_TOOL = "surface_discard";
declare const SURFACE_LIST_TOOL = "surface_list";
/** Register a live surface; returns an unregister function. */
declare function registerSurfaceBinding(binding: SurfaceBinding): () => void;
declare function updateSurfaceBinding(id: string, patch: Partial<SurfaceBinding>): void;
declare function clearSurfaceBinding(id: string): void;
declare function listSurfaceBindings(): SurfaceBinding[];
declare function getSurfaceBinding(id: string): SurfaceBinding | undefined;
declare function subscribeSurfaceBindings(listener: () => void): () => void;
/** Test-only reset. */
declare function resetSurfaceBindingsForTests(): void;
/**
 * Prompt context so the agent understands that the page tools it just saw are
 * the *same* object as the backend commands, but live (not yet persisted).
 */
declare function surfaceBindingContextNote(list?: SurfaceBinding[]): string;
type SurfacePageToolSource = {
    schemas(): SurfaceToolSchema[];
    canExecute(name: string): boolean;
    execute(name: string, args: Record<string, unknown>, context?: Record<string, unknown>): Promise<unknown>;
};
/**
 * Build a page-tools source from the registered surfaces. The host supplies the
 * save confirmation (a user prompt); the surface persists on confirm.
 */
declare function buildSurfacePageTools(options?: {
    bindings?: () => SurfaceBinding[];
    confirmSave?: (binding: SurfaceBinding) => Promise<boolean> | boolean;
}): SurfacePageToolSource;

/**
 * CRM lead live surface (framework-free).
 *
 * The generic surface rail (`surface-binding.ts`) lets an open client view
 * mirror backend commands as page tools: applying a change updates the UI live
 * without persisting, and an explicit `surface_save` persists after the user
 * confirms. Canvas is one consumer; this is the CRM lead consumer.
 *
 * The agent sees the *same* command names as the backend rail
 * (`anx.crm.lead.update`, `anx.crm.lead.get`). The difference is only where the
 * change lands: the live surface mutates the open lead detail view, the backend
 * command writes immediately. `surfaceBindingContextNote()` teaches that
 * overlap, so the agent can choose.
 *
 * The binding is deliberately field-scoped: `save()` sends only the fields that
 * actually changed, so a live edit of `summary` never wholesale-replaces `tags`
 * or `metadata` (the region's `lead.update` replaces those bags).
 */

/** Editable lead fields the live surface mirrors. */
declare const CRM_LEAD_EDITABLE_FIELDS: readonly ["title", "summary", "priority", "expectedValue", "currency", "tags", "fitScore", "wave", "waveLabel", "primaryLanguage"];
type CrmLeadEditableField = (typeof CRM_LEAD_EDITABLE_FIELDS)[number];
type CrmLeadSurfaceSnapshot = {
    leadId: string;
    title?: string;
    summary?: string;
    priority?: 'low' | 'normal' | 'high' | 'urgent';
    expectedValue?: number | null;
    currency?: string;
    tags?: string[];
    fitScore?: number | null;
    wave?: number | null;
    waveLabel?: string | null;
    primaryLanguage?: string | null;
    /** Any extra read-only fields the host wants to expose to the agent. */
    [key: string]: unknown;
};
type CrmLeadSurfaceOptions = {
    leadId: string;
    /** The lead as currently loaded in the detail view. */
    lead: CrmLeadSurfaceSnapshot;
    /** Send a command through the host's rail (region command envelope). */
    sendCommand: (command: string, payload: Record<string, unknown>) => Promise<unknown>;
    /** Called whenever the live draft changes, so the UI can re-render. */
    onDraftChange?: (draft: CrmLeadSurfaceSnapshot) => void;
    /** Called after a successful save with the persisted lead payload. */
    onSaved?: (lead: unknown) => void;
};
/** Fields whose draft value differs from the saved snapshot. */
declare function changedCrmLeadFields(saved: CrmLeadSurfaceSnapshot, draft: CrmLeadSurfaceSnapshot): Partial<CrmLeadSurfaceSnapshot>;
/**
 * Build a `SurfaceBinding` for one open CRM lead detail view.
 *
 * Register it with `registerSurfaceBinding()` on mount and call the returned
 * cleanup on unmount. The host's chat page-tools source merges the binding's
 * mirrored tools via `buildSurfacePageTools()`.
 */
declare function buildCrmLeadSurfaceBinding(options: CrmLeadSurfaceOptions): SurfaceBinding;

/**
 * Resolves ordered stream endpoints + token from anx.communicate.stream-init.
 * Client retries endpoints in order on connection failure.
 *
 * Handshake query must carry the same purpose/resource binding as the minted
 * stream token (`pur` / `res`); the gateway rejects PURPOSE_MISMATCH otherwise.
 */
declare class StreamEndpointResolver {
    endpoints: string[];
    token: string | null;
    purpose: string | null;
    resourceId: string | null;
    lastRequestId: string | null;
    setFromStreamInit(streamInitResponse: Record<string, unknown> | null | undefined): void;
    getOrderedEndpoints(): string[];
    getToken(): string | null;
    resolveWebSocketUrl(index?: number): string | null;
    connectWebSocket(handlers?: {
        onOpen?: (ev: Event) => void;
        onMessage?: (ev: MessageEvent) => void;
        onError?: (ev: Event) => void;
        onClose?: (ev: CloseEvent) => void;
    }): Promise<WebSocket>;
    private openSocket;
}

/**
 * Re-attach bookkeeping for a server-side generation that outlived the page
 * (reload / navigate away and back). The socket + turn mutation live in the
 * chat controller; this owns the settle-once outcome and the idle watchdog.
 */
type LiveAttachOutcome = 
/** Turn finished normally while attached. */
'done' | 'error'
/** Turn paused for approval / elevation; socket closed by the controller. */
 | 'paused'
/** No events and the server reports the generation is no longer live. */
 | 'ended'
/** A send / resume / conversation switch replaced the socket. */
 | 'superseded'
/** Nothing to attach to (flag cleared, other conversation, already streaming). */
 | 'not_live'
/** Stream endpoints unavailable or the socket failed to open. */
 | 'failed';
interface LiveAttachResult {
    attached: boolean;
    outcome: LiveAttachOutcome;
}
declare const LIVE_ATTACH_IDLE_CHECK_MS = 15000;
interface LiveAttachSessionOptions {
    /** Resolves false only when the server confirms the generation is gone. */
    checkLive: () => Promise<boolean>;
    /** Called once when the watchdog decides the generation ended silently. */
    onEnded: () => void;
    idleMs?: number;
    now?: () => number;
    setIntervalFn?: (fn: () => void, ms: number) => unknown;
    clearIntervalFn?: (handle: unknown) => void;
}
declare class LiveAttachSession {
    private readonly o;
    readonly promise: Promise<LiveAttachResult>;
    private resolve;
    private settled;
    private pendingOutcome;
    private lastEventAt;
    private timer;
    private checking;
    private readonly idleMs;
    private readonly now;
    private readonly clearIntervalFn;
    constructor(o: LiveAttachSessionOptions);
    get isSettled(): boolean;
    /** Record an inbound stream event; terminal types fix the eventual outcome. */
    noteEvent(type: string | undefined): void;
    /** Settle once. A terminal event seen earlier wins over the close reason. */
    settle(fallback: LiveAttachOutcome): void;
    /** @internal exposed for tests */
    tick(): Promise<void>;
}

type WorkloadPollOptions = {
    intervalMs?: number;
    maxAttempts?: number;
    requestId?: string;
    signal?: AbortSignal;
};
declare function pollWorkload(client: CommandClient, workloadId: string, opts?: WorkloadPollOptions): Promise<Record<string, unknown>>;

/** Resolve when ICE gathering completes (or timeout) so the SDP offer includes candidates. */
declare function waitForIceGatheringComplete(pc: any, timeoutMs?: number): Promise<void>;

declare function getBrowserRealtimeCallRuntime(): BrowserRealtimeCallRuntime | null;
/** Close WebRTC resources held by the module runtime (safe if refs were lost on remount). */
declare function destroyBrowserRealtimeCallRuntime(): void;
declare function isBrowserRealtimeCallConnected(agentId?: string | null): boolean;

type BrowserCallSessionHooks = {
    onSurfaceChange?: (surface: VoiceCallSurface) => void;
    onTranscript?: (turn: {
        role: 'user' | 'assistant';
        text: string;
        dedupeKey: string;
    }) => void;
    onBridgeEvent?: (payload: VoiceBridgeEventPayload) => void | Promise<void>;
    onError?: (message: string) => void;
    onCreditsExhausted?: () => void;
    logger?: {
        debug?: Function;
        warn?: Function;
        error?: Function;
    };
};
type StartBrowserCallSessionInput = {
    agentId: string;
    callSid: string;
    conversationId?: string | null;
    /** SDP answer from anx.inference.realtime.call.create */
    negotiateAnswer: (localSdp: string) => Promise<{
        answerSdp: string;
        postConnectSessionUpdate?: Record<string, unknown> | null;
    }>;
    mediaConstraints?: Record<string, unknown>;
    runtimeOptions?: BrowserCallRuntimeOptions;
};
/**
 * Framework-free WebRTC browser call session.
 * PeerConnection lives in module-level runtime so UI remounts reattach instead of tearing down.
 */
declare class BrowserCallSession {
    private hooks;
    private seenUser;
    private seenAssistant;
    private mode;
    private failConnectRef;
    constructor(hooks?: BrowserCallSessionHooks);
    setHooks(hooks: BrowserCallSessionHooks): void;
    getSurface(): VoiceCallSurface;
    /** Reattach listeners after UI remount without recreating the PeerConnection. */
    reattach(agentId?: string | null): boolean;
    isConnected(agentId?: string | null): boolean;
    start(input: StartBrowserCallSessionInput): Promise<BrowserRealtimeCallRuntime>;
    toggleMute(): boolean;
    pause(): void;
    resume(): void;
    pauseOrResume(): void;
    /** Billing signal from region (no sidecar SCA). Ends live call when credits are exhausted. */
    signalCreditsAvailable(available: number | null | undefined): void;
    stop(): void;
    private bindHandlers;
    private handleDcMessage;
    private markLive;
    private sendDc;
    private startElapsedTimer;
    private teardownLocal;
    private emitSurface;
}
/**
 * Thin PeerConnection helper (offer/answer) kept for unit tests and low-level hosts.
 * Prefer {@link BrowserCallSession} for full SolarTome-grade call lifecycle.
 */
declare class BrowserCallRuntime {
    readonly peer: any;
    private readonly getUserMediaImpl;
    private localStream;
    constructor(opts?: BrowserCallRuntimeOptions);
    startLocalAudio(constraints?: Record<string, unknown>): Promise<any>;
    createOffer(): Promise<string>;
    acceptAnswer(sdp: string, type?: 'answer' | 'offer' | 'pranswer' | 'rollback'): Promise<void>;
    setMuted(muted: boolean): void;
    close(): void;
}

type SendResult$2 = {
    ok: true;
    data?: unknown;
    kind?: string;
} | {
    ok: false;
    kind: string;
    message?: string;
    [key: string]: unknown;
};
type CommandClient$2 = {
    send: (command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }) => Promise<SendResult$2 | unknown>;
};
type VoiceApiDeps = {
    client: CommandClient$2;
    hooks?: ChatHooks;
    logger?: {
        debug?: Function;
        error?: Function;
        warn?: Function;
    };
    getState: () => {
        calls: ChatVoiceCallSession[];
        turns: ChatTurn[];
        conversationId: string | null;
    };
    setState: (patch: Record<string, unknown>) => void;
    patchCurrentPanel: (patch: Partial<PanelState>) => void;
    syncMessagesFromTurns: (turns: ChatTurn[]) => void;
    unwrapData: (result: unknown) => Record<string, unknown>;
};
declare function createVoiceApi(deps: VoiceApiDeps): {
    session: BrowserCallSession;
    getVoiceSurface(): VoiceCallSurface;
    /**
     * Subscribe to WebRTC remote audio (and optionally receive the current stream).
     * Used by avatar lip-sync; analysis-only — does not replace HTMLAudioElement playback.
     */
    subscribeRemotePlaybackStream(handler: PlaybackStreamHandler): () => void;
    getRemotePlaybackStream(): MediaStream | null;
    /**
     * Phase 7d — silence/restore the inbound (remote agent) audio without
     * ending the call. A moderator's "disable listening" / "mute" on an agent
     * seat calls this so the local client stops playing that agent immediately.
     */
    setRemoteMuted(muted: boolean): void;
    /** TTS speak-turn with optional lip-sync MediaStream callback. */
    createSpeakTurn(opts: {
        agentId?: string | null;
        virtualAgentId?: string | null;
        fallbackModelId?: string | null;
        fallbackVoiceId?: string | null;
        fallbackVoiceSampleRef?: {
            bucketId: string;
            objectKey: string;
        } | null;
        fallbackVoiceSampleTranscript?: string | null;
        onPlaybackStream?: (stream: MediaStream | null, audioContext: AudioContext | null) => void;
    }): SpeakTurnController;
    probeSpeakSetup(opts: {
        agentId?: string | null;
        virtualAgentId?: string | null;
        fallbackModelId?: string | null;
    }): Promise<SpeakSetupProbe>;
    reattachVoice(agentId?: string | null): boolean;
    createBrowserCall: (agentId: string, conversationId?: string | null, roomId?: string | null) => Promise<ChatVoiceCallSession>;
    createRealtimeCall: (input: {
        agentId: string;
        callSid: string;
        sdp: string;
        conversationId?: string | null;
        virtualAgentId?: string | null;
        pageContext?: Record<string, unknown>;
        instructions?: string;
    }) => Promise<Record<string, unknown>>;
    createLiveSttSession(input?: {
        bookId?: string;
        modelId?: string;
        agentId?: string;
        difficultWords?: string[];
    }): Promise<{
        [key: string]: unknown;
        mode: string;
        modelId: string | null;
        difficultWords?: string[];
        token?: string;
        expiresAt?: string;
        endpoints?: string[];
        wsPath?: string;
    }>;
    /**
     * Connect to the live STT WebSocket and return a session handle.
     * Prefer `session.endpoints[0]` + `session.token` from createLiveSttSession.
     */
    connectLiveSttWebSocket(params: {
        wsUrl: string;
        token: string;
        onPartial?: (text: string) => void;
        onFinal?: (text: string) => void;
        onError?: (error: string) => void;
        onClosed?: () => void;
    }): {
        send: (audioFrame: ArrayBuffer | Uint8Array) => void;
        close: () => void;
    };
    /**
     * Full browser WebRTC path:
     * browser-call.create → getUserMedia → offer → realtime.call.create → acceptAnswer
     */
    startBrowserCall(input: {
        agentId: string;
        conversationId?: string | null;
        virtualAgentId?: string | null;
        /** Part D item 29 — start the call from a running group room. */
        roomId?: string | null;
        pageContext?: Record<string, unknown>;
        instructions?: string;
    }): Promise<ChatVoiceCallSession>;
    createOutboundCall(input: {
        agentId: string;
        conversationId?: string | null;
        virtualAgentId?: string | null;
        continueConversation?: boolean;
    }): Promise<ChatVoiceCallSession>;
    getVoiceChannel: (agentId: string) => Promise<Record<string, unknown> | null>;
    getDialInOptions(agentId: string, opts?: {
        country?: string | null;
        virtualAgentId?: string | null;
    }): Promise<Record<string, unknown> | null>;
    prepareInboundCall(agentId: string): Promise<ChatVoiceCallSession>;
    getActiveVoiceCall(agentId: string, virtualAgentId?: string | null): Promise<Record<string, unknown> | null>;
    appendVoiceEvent(payload: VoiceBridgeEventPayload & {
        callSid: string;
    }): Promise<Record<string, unknown>>;
    injectCallText(input: {
        agentId: string;
        callSid: string;
        text: string;
        conversationId?: string | null;
    }): Promise<Record<string, unknown>>;
    endVoiceCall: (input: {
        agentId: string;
        callSid: string;
    }) => Promise<boolean>;
    endCall: (input: {
        agentId: string;
        callSid: string;
    }) => Promise<boolean>;
    toggleMute(): boolean;
    pauseCall(): void;
    resumeCall(): void;
    pauseOrResumeCall(): void;
    /** Host passes region billing balance; ends call when available <= 0 (no sidecar SCA). */
    signalBillingCredits(availableCents: number | null | undefined): void;
};

type SendResult$1 = {
    ok: true;
    data?: unknown;
    kind?: string;
} | {
    ok: false;
    kind: string;
    message?: string;
    [key: string]: unknown;
};
type CommandClient$1 = {
    send: (command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }) => Promise<SendResult$1 | unknown>;
    /**
     * Optional host hook: fetch a JWT-gated audio URL with the host's auth and
     * return a playable (`data:`/`blob:`) URL. Region TTS results are served from
     * an authenticated endpoint the renderer cannot play directly.
     */
    fetchAudio?: (url: string) => Promise<string | null>;
};
type AudioModalityFilter = 'stt' | 'tts' | 'both';
type AudioModalityTransport = 'stt_batch' | 'stt_stream' | 'tts_batch' | 'tts_stream' | 'realtime_duplex';
type AudioModelListItem = {
    id: string;
    displayName: string;
    modality: 'stt' | 'tts';
    /** All modalities this model supports (may include both for duplex). */
    modalities: Array<'stt' | 'tts'>;
    /** Batch vs streaming vs duplex — annotate only; list includes both. */
    modalityTransport: AudioModalityTransport | null;
    capabilities: string[];
    runnable: boolean;
    externalModelId: string | null;
    dataPolicyBadges: string[];
};
/** List entitled runnable STT/TTS models (`anx.inference.stt.models.list`). */
type AudioModelsResult = {
    models: AudioModelListItem[];
    /** Platform default for the requested modality, resolved by the inference side. */
    defaultModelId: string | null;
};
declare function listAudioModelsWithDefault(client: CommandClient$1, modality?: AudioModalityFilter): Promise<AudioModelsResult>;
declare function listAudioModels(client: CommandClient$1, modality?: AudioModalityFilter): Promise<AudioModelListItem[]>;
type SttCreateResult = {
    jobId: string;
    workloadId: string;
    status: string;
    model: string | null;
    /** Present only if the create response already includes transcript (rare). */
    text: string | null;
};
/**
 * Enqueue STT via `anx.inference.stt.create` with inline IoDescriptor.
 * Poll for the result with {@link getSttJobResult} or {@link pollSttJob}.
 */
declare function createSttJob(client: CommandClient$1, input: {
    model: string;
    audio: Blob;
    language?: string | null;
    prompt?: string | null;
}): Promise<SttCreateResult>;
/**
 * `anx.inference.stt.create` (inline audio → `stt_gen` workload) then poll
 * `anx.inference.workloads.get`. Never writes a workspace file.
 */
declare function createAndPollStt(client: CommandClient$1, input: {
    model: string;
    audio: Blob;
    language?: string | null;
    prompt?: string | null;
}, pollOpts?: WorkloadPollOptions): Promise<SttCreateResult & {
    error?: string;
}>;
type LiveSttSession = {
    mode: string;
    modelId: string | null;
    token?: string;
    expiresAt?: string;
    endpoints?: string[];
    wsPath?: string;
    [key: string]: unknown;
};
/** Mint a live STT session (`anx.inference.stt.live-session.create`). */
declare function createLiveSttSession(client: CommandClient$1, input?: {
    bookId?: string;
    modelId?: string;
    agentId?: string;
    difficultWords?: string[];
    /** ISO-639 hint. Omit / `null` = auto-detect. Never send a fake code. */
    language?: string | null;
}): Promise<LiveSttSession>;
type LiveSttSocket = {
    send: (audioFrame: ArrayBuffer | Uint8Array) => void;
    close: () => void;
    ready: Promise<void>;
};
/**
 * Connect to `/stt/live` and stream PCM/WebM frames. Queues frames until open.
 */
declare function connectLiveSttWebSocket(params: {
    wsUrl: string;
    token: string;
    modelId?: string | null;
    onPartial?: (text: string) => void;
    onFinal?: (text: string) => void;
    onError?: (error: string) => void;
    onClosed?: () => void;
}): LiveSttSocket;
type SttGetResult = {
    jobId: string;
    status: string;
    text: string | null;
    model: string | null;
    progressPercent: number;
    error?: string;
};
type SttPollOptions = {
    intervalMs?: number;
    maxAttempts?: number;
    signal?: AbortSignal;
};
/** Poll a single STT job via `anx.inference.stt.get`. */
declare function getSttJobResult(client: CommandClient$1, jobId: string): Promise<SttGetResult>;
/**
 * Poll `anx.inference.stt.get` until the job reaches a terminal status.
 * Returns the final result with transcript text (on success) or error (on failure).
 */
declare function pollSttJob(client: CommandClient$1, jobId: string, opts?: SttPollOptions): Promise<SttGetResult>;
type TtsPlaybackResult = {
    ok: true;
    audioUrl: string;
    workloadId: string;
} | {
    ok: false;
    errorMessage: string;
    workloadId?: string;
};
/**
 * `anx.inference.tts.create` → poll `anx.inference.workloads.get` → resolve audio URL.
 * Reuses backend 7-day chat-audio retention when `resultServeUrl` / `audioUrl` is returned.
 */
declare function createAndPollTts(client: CommandClient$1, input: {
    /** Omit (or `default`) to let the inference resolve the platform default. */
    model?: string | null;
    text: string;
    voice?: string | null;
    speed?: number | null;
    outputFormat?: 'mp3' | 'wav' | 'opus' | 'aac';
    /** Contact/agent voice-clone sample (Fish instant clone / GPU reference). */
    voiceSampleRef?: {
        bucketId: string;
        objectKey: string;
    } | null;
    voiceSampleTranscript?: string | null;
}, pollOpts?: WorkloadPollOptions): Promise<TtsPlaybackResult>;
type PlayAudioUrlOpts = {
    /**
     * When set, tap the element into an AudioContext graph and expose a MediaStream
     * for lip-sync analysis (same AudioContext as playback). Called with `null` when
     * playback ends or fails.
     */
    onPlaybackStream?: (stream: MediaStream | null, audioContext: AudioContext | null) => void;
    /**
     * Output device(s) to play on, by `MediaDeviceInfo.deviceId`
     * (`HTMLMediaElement.setSinkId`). Omitted → the host's default sink provider
     * (see {@link setAudioOutputSinkProvider}) → the OS default. More than one sink
     * mirrors the same audio to each device (a "broadcast"). Unsupported devices
     * are ignored rather than failing playback.
     */
    sinkIds?: string[] | null;
};
declare function setAudioOutputSinkProvider(provider: (() => string[] | null) | null): void;
/** Resolve which sinks a playback should use (explicit → provider → none). */
declare function resolvePlaybackSinks(opts?: PlayAudioUrlOpts): string[];
/**
 * Play a TTS (or other) audio URL. Optionally tap a MediaStream for lip-sync.
 */
declare function playAudioUrl(audioUrl: string, opts?: PlayAudioUrlOpts): Promise<HTMLAudioElement>;
type TtsVoiceListItem = {
    id: string;
    title: string;
    languages?: string[];
};
type TtsVoicesListResult = {
    voices: TtsVoiceListItem[];
    voiceSelectMode: 'reference_id' | 'name' | null;
    source: 'live' | 'catalog' | 'static';
};
/** List TTS voices for a model (`anx.inference.tts.voices.list`). */
declare function listTtsVoices(client: CommandClient$1, input: {
    modelId: string;
}): Promise<TtsVoicesListResult>;
type TtsVoicePickerOption = {
    id: string;
    title: string;
};
/**
 * Build TTS voice `<select>` options. Keeps a custom override when the current
 * id is not in the fetched list. Falls back to catalogPreview when live is empty.
 */
declare function ttsVoicesForPicker(input: {
    voices?: TtsVoiceListItem[] | null;
    catalogPreview?: TtsVoiceListItem[] | null;
    currentVoiceId?: string | null;
    customAllowed?: boolean;
}): {
    options: TtsVoicePickerOption[];
    selectedId: string;
    allowCustom: boolean;
};
/**
 * Dictate path (batch): inline IoDescriptor → stt_gen workload → poll transcript.
 */
declare function transcribeOrNull(client: CommandClient$1, input: {
    modelId: string;
    audioBlob: Blob;
    language?: string | null;
}): Promise<{
    text: string | null;
    jobId: string | null;
    workloadId?: string | null;
    usedStt: boolean;
    status?: string;
}>;
/** Speak text via TTS create/poll then play. */
declare function speakText(client: CommandClient$1, input: {
    modelId: string;
    text: string;
    voice?: string | null;
    onPlaybackStream?: PlayAudioUrlOpts['onPlaybackStream'];
}): Promise<TtsPlaybackResult & {
    ok: boolean;
}>;

/**
 * Filter the entitled chat-model catalog to STT / STT-stream rows.
 * Capability names match static-model-registry + inference `classifyAudioRow`.
 */
type CapModel = {
    id?: string;
    modelRef?: string;
    category?: string | null;
    capabilities?: unknown;
    modalityTransport?: string | null;
};
/** True when a picker row can run speech-to-text (batch and/or stream). */
declare function modelHasSttCapability(model: CapModel | null | undefined): boolean;
/** True when live / streaming STT should be used while recording. */
declare function modelSupportsSttStream(model: CapModel | null | undefined): boolean;
declare function filterSttModelsForPicker<T extends CapModel>(models: T[] | null | undefined): T[];
declare function findSttModel<T extends CapModel>(models: T[] | null | undefined, modelId: string | null | undefined): T | null;

type VoiceLayoutMode = 'avatar' | 'transcript' | 'split';
type VoiceModeState = {
    layout: VoiceLayoutMode;
    splitRatio: number;
    active: boolean;
};
type VoiceModeListener = (state: VoiceModeState) => void;
declare function createVoiceModeState(initial?: Partial<VoiceModeState>): {
    get: () => VoiceModeState;
    set: (patch: Partial<VoiceModeState>) => void;
    subscribe: (listener: VoiceModeListener) => () => void;
};

/**
 * Dictation outcome policy (pure, framework-free).
 *
 * Hold-to-talk has three rails — the phone/browser recogniser, a speech model
 * over the region STT workload, and "send the audio straight to the model" — and
 * every one of them can come back empty for a different reason. Collapsing them
 * into a single "the recording was empty" message hid the real cause (a press
 * shorter than the microphone needed, a blocked mic, a subscription with no
 * speech model, an unreachable speech service) and told the user nothing they
 * could act on.
 *
 * This module owns the finish decision and the user-facing copy for each
 * failure, so every surface (the React composer, the Vue 2 portal overlay, the
 * desktop host) shares one source of truth for the wording. It stays
 * dependency-free so it can be unit-tested without a microphone, a region, or a
 * DOM.
 */
/** Failure codes the surface can present. Never a raw recorder error string. */
type DictationFailureCode = 'mic-denied' | 'mic-missing' | 'mic-unavailable' | 'too-short' | 'no-audio' | 'no-transcript' | 'no-speech-model' | 'speech-unavailable' | 'network' | 'transcription-failed';
/**
 * Shortest press worth sending to a transcriber. Below this the microphone has
 * not delivered a single encoded frame yet, so an empty capture means "you let
 * go too early", not "the microphone is broken".
 */
declare const MIN_CAPTURE_MS = 300;
/** Which rail produced (or failed to produce) the capture. */
type DictationRail = 'phone' | 'model' | 'direct';
declare function dictationFailureMessage(code: DictationFailureCode): string;
/** Error carrying a failure code, so callers never parse message text. */
declare class DictationFailure extends Error {
    readonly code: DictationFailureCode;
    /**
     * `message` overrides the canned copy — used when the host already computed a
     * more specific hint (e.g. the dictation note explaining which rail is missing).
     */
    constructor(code: DictationFailureCode, options?: {
        message?: string | null;
    });
}
/**
 * Map a batch-transcriber rejection to a failure code. A transport-shaped
 * message (unreachable / timed out / HTTP 5xx) reads as a connection problem
 * rather than "the model returned nothing", which is what the user needs.
 */
declare function transcriptionFailureCode(error: unknown): DictationFailureCode;
/**
 * Copy for a batch-transcriber rejection: the actionable rail (network vs a
 * generic service failure), never the raw server string. The caller logs the
 * raw detail to the console; the user only ever sees this.
 */
declare function transcriptionFailureMessage(error: unknown): string;
/** Map a `getUserMedia` rejection to a microphone failure code. */
declare function micFailureCode(error: unknown): DictationFailureCode;
/** Copy for a `getUserMedia` rejection. */
declare function micFailureMessage(error: unknown): string;
/**
 * Map a browser/native recogniser error string to a failure code. The phone
 * rail reports failures asynchronously (`SpeechRecognition.onerror`, or the
 * native bridge's `speechResult.error`) *after* the user released, so an empty
 * transcript plus a reported error must not be reported as "no speech".
 */
declare function recognitionFailureCode(error: string | null | undefined): DictationFailureCode;
type DictationCaptureInput = {
    /** Transcript streamed live while the button was held. */
    liveText: string;
    /** Encoded audio size, bytes. */
    blobBytes: number;
    /** How long the microphone actually captured, ms. */
    captureMs: number;
    /** Rail that produced the capture. */
    rail: DictationRail;
    /** A speech model id is required to run the batch transcriber. */
    hasSpeechModel: boolean;
    /** Recogniser-reported error on the phone rail (never the empty string). */
    recognitionError?: string | null;
};
type DictationCaptureDecision = 
/** The live preview already has the transcript; insert it. */
{
    action: 'insert';
    text: string;
    source: 'live';
}
/** The active chat model takes audio directly; send the recording. */
 | {
    action: 'send-audio';
}
/** Run the batch transcriber on the recording. */
 | {
    action: 'transcribe';
} | {
    action: 'fail';
    code: DictationFailureCode;
    message: string;
};
/**
 * Decide what a finished hold-to-talk capture should do.
 *
 * Order matters: a live transcript wins even when the encoded blob is empty
 * (the streamed rail does not need one), and a real recogniser error beats the
 * generic "nothing was recognised" so the user sees the actionable cause.
 */
declare function decideDictationCapture(input: DictationCaptureInput): DictationCaptureDecision;

/**
 * Chat-core wake-word surface (plan Part W2).
 *
 * chat-core stays framework-free and does NOT depend on `@nexus/wake-word`; the
 * host injects an engine that satisfies {@link WakeWordEngineLike}. The
 * controller owns the idle `wake_listening` state that sits *ahead* of
 * `startBrowserCall`.
 *
 * TRUST INVARIANT: `onWake` can only call `openVoiceSession`. This module has no
 * command client, no approval path, and never touches 2FA/SCA/biometric/device
 * trust. `authenticated` is always false.
 */
type WakeSurfaceState = 'off' | 'wake_listening' | 'opening' | 'active' | 'unavailable' | 'suspended';
type WakeWordEngineLike = {
    readonly available?: boolean;
    getStatus(): {
        status: string;
        detecting: boolean;
        message?: string | null;
    };
    load(config: Record<string, unknown>, fetchArtifact?: WakeArtifactFetcherLike): Promise<void>;
    start(onWake: (detection: WakeDetectionLike) => void): Promise<void>;
    stop(): void;
    dispose(): void;
};
type WakeDetectionLike = {
    at: number;
    confidence: number | null;
    engineId: string;
};
/**
 * Fetch a private wake sample by opaque ref. Implementations must only read
 * device-visible private storage and must never forward bytes to a model or log
 * them.
 */
type WakeArtifactFetcherLike = (ref: string) => Promise<ArrayBuffer>;
type WakeWordSurfaceConfig = {
    enabled: boolean;
    phrase?: string;
    engine?: string;
    sensitivity?: number;
    requireUnlocked?: boolean;
    surfaces?: string[];
    templateRef?: string;
    sampleRefs?: string[];
    [key: string]: unknown;
};
type WakeSurfaceStateSnapshot = {
    state: WakeSurfaceState;
    /** True only while an actual on-device detector is armed. */
    listening: boolean;
    /** True when the detector is genuinely running (drives the mic indicator). */
    micActive: boolean;
    optedIn: boolean;
    phrase: string | null;
    message: string | null;
    surface: string;
};
type WakeVoiceOpenRequest = {
    reason: 'wake_word';
    detection: WakeDetectionLike;
    surface: string;
    /** Always false: a wake never proves identity. */
    authenticated: false;
};
type WakeControllerDeps = {
    surface: string;
    config?: WakeWordSurfaceConfig | null;
    engine?: WakeWordEngineLike | null;
    fetchArtifact?: WakeArtifactFetcherLike | null;
    /**
     * Opens the voice session (`startBrowserCall` in the chat surface). MUST NOT
     * authenticate or dispatch commands.
     */
    openVoiceSession: (request: WakeVoiceOpenRequest) => void | Promise<void>;
    isUnlocked?: () => boolean;
    isSurfaceOpen?: () => boolean;
    onStateChange?: (snapshot: WakeSurfaceStateSnapshot) => void;
    logger?: {
        debug?: Function;
        warn?: Function;
    };
};
declare function createWakeController(deps: WakeControllerDeps): {
    getState(): WakeSurfaceStateSnapshot;
    subscribe(listener: (snapshot: WakeSurfaceStateSnapshot) => void): () => void;
    /** Install / replace the agent-level wake config (from the presence payload). */
    configure(next: WakeWordSurfaceConfig | null | undefined, nextEngine?: WakeWordEngineLike | null): void;
    /** User opts in to wake listening (portal/app toggle). */
    optIn(): Promise<boolean>;
    optOut(): void;
    /** Re-arm after the surface reopens / app unlocks. */
    refresh(): Promise<boolean>;
    /** Voice session started; pause listening while it runs. */
    suspendForSession(): void;
    /** Voice session ended; re-arm if the user is still opted in. */
    resumeAfterSession(): Promise<boolean>;
    /** Surface hidden or app locked: gate off without losing the opt-in. */
    suspend(): void;
    dispose(): void;
};
type WakeController = ReturnType<typeof createWakeController>;

/**
 * Per-conversation voice activity store.
 *
 * TTS / auto-voice is an OPTIONAL client feature: a client that never enables
 * it simply never emits events, and every consumer degrades to "no voice".
 * The store is the single source of truth for
 *
 *   - whether auto-voice is enabled for a conversation (persisted, per
 *     conversation, so switching threads does not leak the flag),
 *   - whether an agent is currently speaking in that conversation, which agent
 *     it is, and which rail started it (`auto` / `manual` / `call`), and
 *   - the chunk currently being played (for subtitles and text highlighting).
 *
 * It is event-based and transport-agnostic: in-process subscribers get every
 * event synchronously, and when a `BroadcastChannel` exists (browser/Electron)
 * events are mirrored to sibling windows so a toggle or a speaking state in one
 * window is reflected in every other window without a reload. React Native has
 * no `BroadcastChannel`, so the store degrades to in-process only — the host can
 * bridge events over its own rails if it needs cross-window sync there.
 *
 * The store never touches audio itself. It only records intent and activity;
 * the surface that owns the speak controller reacts to `cancel-speech` and
 * reports `speaking-start` / `speaking-end` / `chunk-progress`.
 */
/** Which rail started the current utterance. */
type VoiceActivitySource = 'auto' | 'manual' | 'call';
/** Progress of one TTS chunk within the current utterance. */
type VoiceChunkState = {
    /** Zero-based chunk index. */
    index: number;
    /** Total chunks known so far (grows while the reply streams). */
    total: number;
    /** Character range in the turn text (for highlighting). */
    from: number;
    to: number;
    /** queued → ready (synthesised) → playing → done. */
    status: 'queued' | 'ready' | 'playing' | 'done';
};
type VoiceActivityState = {
    conversationId: string;
    /** Auto-voice enabled for this conversation. */
    autoVoice: boolean;
    /** An agent is speaking in this conversation right now. */
    speaking: boolean;
    /** Which rail owns the current utterance (null when idle). */
    source: VoiceActivitySource | null;
    /** The agent speaking (null when idle / unknown). */
    agentId: string | null;
    /** Turn being spoken (for highlighting the chat bubble). */
    turnId: string | null;
    /** Utterance being spoken (for subtitles / list previews). */
    text: string | null;
    /**
     * Audio URL currently playing. A sibling window (the companion) plays it muted
     * and lip-syncs its avatar from the same source, so the mouth matches the
     * audio the user actually hears.
     */
    audioUrl: string | null;
    /** The chunk currently being played (null when idle / not chunked). */
    chunk: VoiceChunkState | null;
};
type VoiceActivityEvent = {
    type: 'auto-voice-toggle';
    conversationId: string;
    enabled: boolean;
} | {
    type: 'speaking-start';
    conversationId: string;
    turnId: string;
    text: string;
    agentId?: string | null;
    source?: VoiceActivitySource;
    chunk?: VoiceChunkState | null;
    audioUrl?: string | null;
} | {
    type: 'speaking-end';
    conversationId: string;
    source?: VoiceActivitySource;
} | {
    type: 'chunk-progress';
    conversationId: string;
    chunk: VoiceChunkState | null;
    audioUrl?: string | null;
} | {
    type: 'cancel-speech';
    conversationId: string;
    source?: VoiceActivitySource;
};
type VoiceActivityListener = (event: VoiceActivityEvent) => void;
/** How long a spoken/local-turn fingerprint is remembered. */
declare const VOICE_MEMORY_TTL_MS: number;
/** Stable content fingerprint (djb2) so a reload under a fresh id still matches. */
declare function hashContent(text: string): string;
declare class VoiceActivityStore {
    private listeners;
    private states;
    /** `conversationId:contentKey` → expiry epoch ms of utterances already spoken. */
    private spoken;
    /** `conversationId:contentKey` → expiry epoch ms of user turns sent here. */
    private localUserTurns;
    /** Last local chat activity (epoch ms), for the idle standby rail. */
    private lastLocalActivityAt;
    private channel;
    /** `storage`-event fallback for cross-window sync (see constructor). */
    private storageListener;
    constructor();
    /** Subscribe to every event. Returns an unsubscribe function. */
    subscribe(listener: VoiceActivityListener): () => void;
    /** Current state for a conversation (auto-voice read lazily from storage). */
    getState(conversationId: string): VoiceActivityState;
    /** Emit an event locally and mirror it to sibling windows when possible. */
    emit(event: VoiceActivityEvent): void;
    /** Toggle auto-voice for a conversation. */
    setAutoVoice(conversationId: string, enabled: boolean): void;
    /** Report that an agent started speaking. */
    speakingStart(conversationId: string, turnId: string, text: string, opts?: {
        agentId?: string | null;
        source?: VoiceActivitySource;
        chunk?: VoiceChunkState | null;
        audioUrl?: string | null;
    }): void;
    /**
     * Report that speaking stopped. When `source` is supplied, a stop from a rail
     * that does not own the current utterance is ignored, so the auto rail ending
     * cannot clear a manual utterance (and vice versa).
     */
    speakingEnd(conversationId: string, opts?: {
        source?: VoiceActivitySource;
    }): void;
    /** Report the chunk currently being played (or null when none). */
    chunkProgress(conversationId: string, chunk: VoiceChunkState | null, audioUrl?: string | null): void;
    /** Ask the owning surface to cancel playback. */
    cancelSpeech(conversationId: string, opts?: {
        source?: VoiceActivitySource;
    }): void;
    /**
     * Whether this exact utterance was already spoken in the conversation.
     *
     * A history reload can hand the same reply back under a fresh turn id, so an
     * id-only guard would replay it. The content fingerprint lets the guard
     * survive id churn, and the fingerprint is persisted (expiring) so a reload or
     * a second window does not replay either.
     */
    isSpoken(conversationId: string, contentKey: string): boolean;
    /** Remember that an utterance was spoken (see {@link isSpoken}). */
    markSpoken(conversationId: string, contentKey: string): void;
    /**
     * Remember a user turn this client sent. A reply whose preceding user turn is
     * NOT in this set was sent from another client (portal, another device), so
     * this client must not autoplay it.
     */
    markLocalUserTurn(conversationId: string, contentKey: string): void;
    /** Whether this client sent the user turn (see {@link markLocalUserTurn}). */
    isLocalUserTurn(conversationId: string, contentKey: string): boolean;
    /** Record local chat activity (a user send or a reply in this client). */
    noteLocalActivity(at?: number): void;
    /** Last local chat activity (epoch ms), or null when never seen. */
    getLastLocalActivityAt(): number | null;
    /**
     * Whether auto-voice is in standby: no local chat activity for `timeoutMs`.
     * Remote messages/notifications deliberately do not reset this.
     */
    isStandby(timeoutMs: number, now?: number): boolean;
    /** Drop all in-memory state (identity switch / sign-out). */
    reset(): void;
    /** Close the cross-window channel (tests / teardown). */
    close(): void;
    private persistSpoken;
    private persistLocalUserTurns;
    private apply;
}
/**
 * Process-wide singleton. Clients that want an isolated store (tests, a second
 * app instance in the same page) can construct their own `VoiceActivityStore`.
 */
declare const voiceActivityStore: VoiceActivityStore;

/**
 * Speech chunking for streamed replies.
 *
 * A long agent reply should not be spoken as one giant TTS job: the listener
 * waits for the whole stream, then waits for one huge synthesis, then hears one
 * long file. Instead the reply is cut into speakable chunks as it streams, each
 * chunk is synthesised as soon as it is complete, and playback follows in order.
 *
 * This module is the pure, shared definition of *where to cut* and *what to
 * skip*, so the React and Vue clients (and SDK users) share one policy:
 *
 *  - default cut: paragraphs (`\n\n`), falling back to sentences while a
 *    paragraph is still incomplete;
 *  - default skip: markdown tables and fenced code blocks (agents emit these
 *    often, and reading a table aloud is noise);
 *  - every chunk carries its character range so a client can highlight the
 *    section that is queued / playing / done.
 *
 * The config is optional and default-on. A client that disables chunking keeps
 * the legacy "speak the whole reply" behaviour.
 */
type SpeechChunkKind = 'paragraph' | 'sentence' | 'table' | 'code' | 'heading' | 'list';
type SpeechChunk = {
    text: string;
    /** Character range in the turn text (inclusive start, exclusive end). */
    from: number;
    to: number;
    kind: SpeechChunkKind;
    /** Skip this chunk for TTS (still advances the cursor / highlights). */
    skip: boolean;
};
type SpeechCutRule = {
    id: string;
    /** Return true when this chunk should not be spoken. */
    skip?: (chunk: SpeechChunk) => boolean;
    /** Optional custom splitter; return null to fall back to the default policy. */
    split?: (text: string) => SpeechChunk[] | null;
};
type SpeechChunkingConfig = {
    /** Cut the reply into chunks (default true). */
    enabled: boolean;
    /**
     * Start the next chunk's TTS while the previous one is still playing
     * (default true). The queue currently plays sequentially; this flag is
     * carried so a client can opt into a future parallel synthesis rail.
     */
    parallel: boolean;
    /** Extra/replacement cut rules. Defaults are always applied first. */
    rules: SpeechCutRule[];
    /** Emit chunk progress so the UI can highlight the spoken sections. */
    highlight: boolean;
    /**
     * Minimum characters to accumulate before cutting on a sentence while
     * streaming (default 160). A paragraph boundary always cuts immediately.
     * Keeps a token-by-token stream from producing one chunk per sentence.
     */
    minChunkChars: number;
};
/**
 * Split a complete text into chunks. Paragraphs are the primary unit; a very
 * long paragraph is further split on sentence boundaries so one huge block does
 * not become one huge TTS job.
 */
declare function splitSpeechChunks(text: string, config?: Pick<SpeechChunkingConfig, 'rules'>): SpeechChunk[];
/**
 * The next chunk to speak, starting at `spokenChars`.
 *
 * While streaming, only a complete paragraph (or, failing that, a complete
 * sentence) is returned so the listener hears the reply as it is written. Once
 * the stream finishes the remaining tail is returned in paragraph-sized chunks.
 */
declare function nextSpeechChunk(text: string, spokenChars: number, streaming: boolean, config?: Pick<SpeechChunkingConfig, 'enabled' | 'rules' | 'minChunkChars'>): SpeechChunk | null;
/** Default config: chunking on, parallel synthesis preferred, tables/code skipped. */
declare const DEFAULT_SPEECH_CHUNKING_CONFIG: SpeechChunkingConfig;

/**
 * Streaming TTS sentence boundaries (shared).
 *
 * Auto-voice should start speaking as soon as the model has produced a complete
 * sentence — not wait for the whole reply to finish streaming. This module is
 * the pure, shared definition of "what is safe to speak next", so the React and
 * Vue clients cannot drift.
 *
 * The caller tracks how many characters of the turn it has already handed to
 * TTS; this module returns the next unspoken chunk (or null when there is
 * nothing new to say yet).
 */
/**
 * Index just past the last complete sentence in `text`, or 0 when there is no
 * complete sentence yet.
 *
 * While streaming we only flush up to a terminator so the listener hears the
 * first sentence while the model is still writing. Once the stream finishes we
 * flush the whole tail. A terminator at the very end of the text counts as a
 * complete sentence — mid-stream it may be growing.
 */
declare function lastSentenceBoundary(text: string, streaming: boolean): number;

/**
 * Client-side chat attachment ingest helpers (paste / drop / multi-file pick).
 * Caps match region + communicate send: 10 per message, 100 MiB per file.
 */
declare const MAX_CHAT_ATTACHMENTS_PER_MESSAGE = 10;
/** Region default max object size (file-storage). */
declare const MAX_CHAT_ATTACHMENT_BYTES: number;
/** Default TTL when the user drops files into the conversation (not the bucket). */
declare const CHAT_CONVERSATION_ATTACHMENT_TTL_MS: number;
type ChatFileDestination = 'conversation' | 'bucket';
type ChatAttachmentRejectReason = 'empty' | 'too_large' | 'too_many';
type ChatAttachmentFileLike = {
    name?: string;
    type?: string;
    size: number;
    lastModified?: number;
};
type ChatAttachmentReject<T extends ChatAttachmentFileLike = ChatAttachmentFileLike> = {
    file: T;
    reason: ChatAttachmentRejectReason;
};
type ChatAttachmentRetentionPolicy = {
    kind: 'permanent' | 'temporary';
    maxRetentionMs?: number;
    deleteOnJobSuccess?: boolean;
};
type ChatFileUploadOpts = {
    workspaceId?: string;
    folderId?: string;
    originalName?: string;
    module?: string;
    retentionPolicy?: ChatAttachmentRetentionPolicy;
    /** When set, upload also CAS-links the file onto the conversation workspace. */
    conversationId?: string;
};
declare function extFromMime(mime: string | undefined): string;
declare function looksLikeImageFile(file: ChatAttachmentFileLike | null | undefined): boolean;
type ClipboardLike = {
    items?: ArrayLike<{
        kind?: string;
        getAsFile?: () => File | null;
    }>;
    files?: ArrayLike<File>;
};
/**
 * Collect File objects from a paste clipboard. Screenshots often appear on
 * `items` (kind=file) and not on `files`.
 */
declare function collectFilesFromClipboard(clipboard: ClipboardLike | DataTransfer | null | undefined): File[];
type DataTransferLike = {
    files?: ArrayLike<File>;
    items?: ArrayLike<{
        kind?: string;
        getAsFile?: () => File | null;
    }>;
};
/** Collect File objects from a drag-and-drop DataTransfer. */
declare function collectFilesFromDataTransfer(transfer: DataTransferLike | DataTransfer | null | undefined): File[];
declare function dataTransferHasFiles(transfer: {
    types?: ArrayLike<string>;
} | null | undefined): boolean;
/**
 * Give unnamed clipboard blobs a stable filename so region originalName is not empty.
 */
declare function ensureNamedFile(file: File, index?: number): File;
/**
 * Clone clipboard/drop File objects into durable bytes.
 * `DataTransferItem.getAsFile()` / paste blobs can become empty after the
 * originating event returns (e.g. after an async destination dialog).
 */
declare function snapshotChatFiles(files: File[]): Promise<File[]>;
declare function partitionChatAttachmentFiles<T extends ChatAttachmentFileLike>(files: T[], opts?: {
    alreadyPending?: number;
    maxCount?: number;
    maxBytes?: number;
}): {
    accepted: T[];
    rejected: Array<ChatAttachmentReject<T>>;
};
/**
 * Map a UI destination to region `upload-init` options.
 * Conversation (default): chat-attachment module; optional temporary retention on drop.
 * Bucket: durable storage-browser object (agent can edit in place).
 */
declare function uploadOptsForChatFileDestination(destination: ChatFileDestination, extra?: {
    workspaceId?: string;
    folderId?: string;
    withExpiry?: boolean;
    retentionPolicy?: ChatAttachmentRetentionPolicy;
    conversationId?: string;
}): ChatFileUploadOpts;

type UploadAttachmentClient = {
    send: (command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }) => Promise<unknown>;
};
type UploadAttachmentFile = {
    name?: string;
    type?: string;
    size: number;
    /** Browser File / Blob, or any body fetch accepts for PUT. */
    body: Blob | ArrayBuffer | Uint8Array | string;
};
type UploadAttachmentResult = {
    fileId: string;
    storageKey: string;
    workspaceId: string;
    mimeType: string;
    filename: string;
    descriptor: Extract<IoDescriptor, {
        kind: 'entity';
    }>;
};
declare function conversationAttachmentDescriptor(fileId: string, opts?: {
    mimeType?: string;
    filename?: string;
}): Extract<IoDescriptor, {
    kind: 'entity';
}>;
/**
 * Region J1: first items.add with conversationId CAS-creates+links the workspace.
 * Duplicate fileId is a no-op on the region side.
 */
declare function linkConversationWorkspaceItem(client: UploadAttachmentClient, args: {
    conversationId?: string;
    workspaceId?: string;
    fileId: string;
    source?: 'conversation_media' | 'storage_bucket';
    label?: string;
    mimeType?: string;
}): Promise<void>;
/** Send-time backfill: first items.add CAS-creates+links; duplicate fileId is a no-op. */
declare function linkConversationAttachments(client: UploadAttachmentClient, args: {
    conversationId?: string;
    attachments?: IoDescriptor[];
    onError?: (info: {
        fileId: string;
        err: unknown;
    }) => void;
}): Promise<void>;
/**
 * Thin consumer of region S1 upload path:
 * upload-init → (presign.put + HTTP PUT + complete-presign) when the backend supports
 * presigned PUT, else upload-complete (base64) — same split as Storage Explorer.
 * Returns the region fileId (only accepted conversation_attachment ref).
 */
type ChatAttachmentEncryptionTier = 'org' | 'user-known' | 'region' | 'user-device' | 'none';
type UploadAttachmentOpts = {
    workspaceId?: string;
    folderId?: string;
    originalName?: string;
    module?: string;
    /** Conversation to CAS-bind on first chat upload (`anx.workspace.items.add`). */
    conversationId?: string;
    /**
     * Chat attachments should use `org` (org session) or `user-known` (personal).
     * When omitted for `module:'chat-attachment'`, region defaults from identity.orgId.
     */
    encryptionTier?: ChatAttachmentEncryptionTier;
    /** Region FileRecord retention; drop-to-conversation uses `{ kind:'temporary', maxRetentionMs }`. */
    retentionPolicy?: ChatAttachmentRetentionPolicy;
    /** Abort in-flight PUT / complete; pending FileRecord is trashed. */
    signal?: AbortSignal;
    onProgress?: (evt: UploadProgressEvent) => void;
};
type UploadProgressEvent = {
    fraction: number;
    stage: 'init' | 'put' | 'complete';
};
declare function isUploadAbortError(err: unknown): boolean;
declare function uploadAttachment(client: UploadAttachmentClient, file: UploadAttachmentFile | File | Blob, opts?: UploadAttachmentOpts): Promise<UploadAttachmentResult>;

/**
 * Identity keys for matching a chat contact to itself across list/session upserts.
 * Sidecar `agentId` is intentionally omitted — it can collide across virtual employees.
 */
declare function chatContactIdentityKeys(contact: Partial<ChatContact> | null | undefined): Set<string>;
/** True when both records are the same person/agent — not merely the same sidecar Agent._id. */
declare function chatContactsAreSameIdentity(a: Partial<ChatContact> | null | undefined, b: Partial<ChatContact> | null | undefined): boolean;
declare function mergeContactAvatarUrl(prev: string | null | undefined, incoming: string | null | undefined, sameIdentity: boolean): string | null;
/**
 * When the main panel is rebound to another contact, never keep the previous
 * agent's picture. Same-contact rebinds may keep a hydrated URL until a new one arrives.
 */
declare function applyPanelAvatarOnContactSwitch(args: {
    prevContactId?: string | null;
    nextContactId?: string | null;
    prevAvatarUrl?: string | null;
    nextAvatarUrl?: string | null;
}): string | null;
declare function resolveConversationAvatarUrl(contact?: Partial<ChatContact> | null, panel?: {
    contactId?: string | null;
    avatarUrl?: string | null;
    virtualEmployeeId?: string | null;
} | null): string | null;
/**
 * Index contacts for session overlay. Never let a later `agentId` steal another
 * contact's canonical / VE key.
 */
declare function indexChatContactsById(contacts: Array<Partial<ChatContact> & {
    id?: string;
}> | null | undefined): Map<string, Partial<ChatContact> & {
    id?: string;
    avatarUrl?: string | null;
}>;
/** Resolve a contact by canonical id, VE id, alias, then sidecar agentId last. */
declare function findChatContact(contacts: ChatContact[] | undefined | null, contactId: string | null | undefined): ChatContact | null;

/**
 * Server-side AgentRun state → the parent chat's `run_sub_agent` rows.
 *
 * The live stream only reaches a parent while a socket is subscribed; after a
 * reload (or while the parent was idle) the history rows know nothing about a
 * sub-agent that paused for approval or finished in the background. The host
 * lists runs for the parent conversation and folds them in here.
 */
type SubAgentPhase = NonNullable<ChatToolRun['subAgentPhase']>;
/** Minimal run shape — `AgentRunSummary` or an activity-event projection. */
type SubAgentRunState = Pick<AgentRunSummary, 'runId' | 'status'> & Partial<Pick<AgentRunSummary, 'parentCallId' | 'linkedConversationId' | 'pendingApproval' | 'name' | 'description'>>;
declare function subAgentPhaseForRunStatus(status: string | null | undefined): SubAgentPhase | null;
/** Returns the same array instance when nothing matched or changed. */
declare function applySubAgentRunStatesToTurns(turns: ChatTurn[], runs: SubAgentRunState[]): ChatTurn[];

type ContactThreadIndexEntry = {
    contactId: string;
    contactType?: string;
    displayName?: string;
    avatarUrl?: string | null;
    lastActivityAt?: string | null;
    unreadCount: number;
    latestConversationId?: string | null;
    latestStatus?: 'active' | 'archived' | string | null;
    hasMessages: boolean;
};
type ConversationHistoryItem = {
    conversationId: string;
    title?: string | null;
    /**
     * Region-resolved row label. Prefer this over `title`: it is guaranteed to be
     * a human-readable name (stored title, then agent name, then a neutral
     * literal) and is never a bare conversation id.
     */
    displayTitle?: string | null;
    /** Agent/participant name when the region resolved one for the row. */
    agentName?: string | null;
    status?: string | null;
    lastActivityAt?: string | null;
    oneLineSummary?: string | null;
    unreadCount?: number;
};
/**
 * One conversation row from `anx.communicate.conversations.list` / `.get`.
 *
 * Left open (`Record<string, unknown>`) because the region row carries many
 * optional fields, but the label-related fields are declared so consumers can
 * read them without a cast. Prefer {@link ConversationHistoryItem.displayTitle}
 * over `title` for anything a person sees: the region resolves `displayTitle`
 * to a human-readable name and never to a bare `conversationId`.
 */
type ConversationRow = Record<string, unknown> & {
    conversationId?: string;
    /** Region-resolved label; never a raw id. */
    displayTitle?: string | null;
    /** Stored room/thread title, when the thread was ever named. */
    title?: string | null;
    /** Agent/participant name the region resolved for the row, when known. */
    agentName?: string | null;
};
declare function conversationIdFromRow(row: ConversationRow | null | undefined): string;
/** Match a conversation row to a contact id (virtualEmployeeId, agentId, peerUserId, contactId, aliases). */
declare function conversationBelongsToContact(row: ConversationRow, contactId: string, contact?: Partial<ChatContact> | null): boolean;
/** Pick latest active conversation for a contact from list rows. */
declare function pickLatestOpenConversation(conversations: ConversationRow[], contactId: string, contact?: Partial<ChatContact> | null): ConversationRow | null;
/** List history for a contact, newest first (active + archived). */
declare function historyForContact(conversations: ConversationRow[], contactId: string, contact?: Partial<ChatContact> | null): ConversationHistoryItem[];
/** Build contact index from contacts + conversation list rows. Sort: latest message first, then contacts with no messages. */
declare function buildContactThreadIndex(contacts: Array<Partial<ChatContact> & {
    id?: string;
}>, conversations: ConversationRow[]): ContactThreadIndexEntry[];

/**
 * Single-agent lock. Partners use this when a chat may talk to one
 * virtual employee and must not browse the rest of the directory.
 */
type LockedAgent = {
    virtualEmployeeId: string;
    /**
     * Host label. When set, it overwrites the server agent name.
     * Omitted when it is empty or the same as `virtualEmployeeId`.
     */
    displayName?: string;
    /**
     * Host avatar. When set, it overwrites the server picture.
     * Omitted when empty so the UI does not render a broken image.
     */
    avatarUrl?: string;
};
/**
 * `anx.communicate.conversations.list` accepts `virtualEmployeeId`. Inference
 * limits the page to that employee and keeps the employee when an app
 * identity would otherwise hide its own agents. The client still drops any
 * other agent's rows.
 */
declare const CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID = true;
/** A label safe to show. The raw virtual-employee id is not a name. */
declare function humanAgentLabel(value: unknown, virtualEmployeeId?: string | null): string | null;
/** A picture URL safe to put on an img. Blank and script URLs are dropped. */
declare function usableAvatarUrl(value: unknown): string | null;
/**
 * Header picture. The host override wins. Otherwise the server picture.
 * An empty value is null so the UI does not render a broken image.
 */
declare function resolveDisplayAvatar(hostAvatarUrl?: string | null, serverAvatarUrl?: string | null): string | null;
/**
 * Header text for a locked embed. A host `displayName` overwrites the server
 * agent name. Never returns the raw virtual-employee id.
 */
declare function lockedAgentVisibleName(locked: Pick<LockedAgent, 'virtualEmployeeId' | 'displayName'> | null | undefined, resolvedName?: string | null): string;
/** Empty-thread copy. A selected or locked agent is not a contact picker. */
declare function threadEmptyLabel(input: {
    lockedAgent?: Pick<LockedAgent, 'virtualEmployeeId'> | null;
    contactSelected: boolean;
}): string;
declare function parseLockedAgent(input: LockedAgent | null | undefined): LockedAgent | null;
/** Drop every conversation that is not with the locked agent. */
declare function filterConversationsForLockedAgent(rows: ConversationRow[], locked: LockedAgent | null): ConversationRow[];
/** Where the shared conversation list is drawn. Omitted follows the lock. */
type ConversationListMode = 'sidebar' | 'hidden' | 'drawer';
/**
 * A locked chat hides the list. An explicit mode wins, so a host can show
 * the full list, keep it hidden, or open a filtered drawer.
 */
declare function resolveConversationListMode(input: {
    conversationList?: ConversationListMode | null;
    lockedAgent?: Pick<LockedAgent, 'virtualEmployeeId'> | null;
}): ConversationListMode;
/** Optional id used only to mark rows. Empty or oversized values mark nothing. */
declare function parseHighlightAgentId(value: unknown): string | null;
/** True when a list row is the agent a host asked to mark. Other rows stay visible. */
declare function conversationHighlightsAgent(row: {
    virtualEmployeeId?: string | null;
    agentId?: string | null;
    contactId?: string | null;
    id?: string | null;
}, highlightAgentId: string | null | undefined): boolean;

/** `sendMessage` included a room while the embed is locked to one agent. */
declare const LOCKED_AGENT_SEND_ROOM = "locked_agent_room";
/** `sendMessage` targeted a conversation that belongs to a different agent. */
declare const LOCKED_AGENT_SEND_CONVERSATION = "locked_agent_conversation";
/**
 * The client has no inbox row or conversation record that identifies the
 * conversation's agent. Fail closed — do not post.
 */
declare const LOCKED_AGENT_SEND_UNKNOWN = "locked_agent_unknown_conversation";
type ConversationAgentNote = {
    conversationId: string;
    virtualEmployeeId: string | null;
    agentId: string | null;
    contactId: string | null;
};

type CommandClientLike = {
    send: (command: string, payload?: Record<string, unknown>) => Promise<unknown>;
};
type ContactRef = Partial<ChatContact> & {
    id: string;
};
/** Forward/backward cursor for `messages.list`. */
type MessagesPageCursor = {
    messageId: string;
    createdAt: string;
};
declare function createContactThreadApi(client: CommandClientLike, options?: {
    lockedAgent?: LockedAgent | null;
    onConversationAgents?: (notes: ConversationAgentNote[]) => void;
}): {
    listConversations(opts?: {
        status?: "active" | "archived" | string;
        limit?: number;
        contactId?: string;
    }): Promise<ConversationRow[]>;
    listMessages(conversationId: string, opts?: {
        limit?: number;
        before?: MessagesPageCursor | null;
        after?: MessagesPageCursor | null;
    }): Promise<unknown[]>;
    archiveConversation(conversationId: string): Promise<void>;
    reopenConversation(conversationId: string): Promise<void>;
    deleteConversation(conversationId: string): Promise<void>;
    /**
     * Resume the latest active thread for a contact.
     *
     * `createIfMissing: false` makes this a *pure lookup*: it returns an empty
     * `conversationId` when the contact has no active thread instead of minting
     * one. Callers that must resume an existing session without ever triggering
     * `anx.communicate.conversations.create` (companion windows opening against an
     * agent the viewer may not own) use that so a denied create cannot surface as
     * "conversations.create failed" from the reuse path.
     */
    openLatest(contact: ContactRef, opts?: {
        title?: string;
        createIfMissing?: boolean;
    }): Promise<{
        conversationId: string;
        created: boolean;
        messages?: unknown[];
        /** Last model used on the resumed thread (inference `metadata.modelId`). */
        lastModelId?: string | null;
    }>;
    resetConversation(contact: ContactRef, currentConversationId?: string | null): Promise<{
        conversationId: string;
        archivedId: string | null;
    }>;
    history(contact: ContactRef, opts?: {
        includeArchived?: boolean;
    }): Promise<ReturnType<typeof historyForContact>>;
};
type ContactThreadApi = ReturnType<typeof createContactThreadApi>;

/**
 * Host-supplied chat completion used when Nexus is offline or the user
 * has no Nexus grant. The library does not know which product implements it.
 * The request matches the OpenAI chat-completions shape.
 */
type FallbackChatMessage = {
    role: 'system' | 'user' | 'assistant';
    content: string;
};
type FallbackChatRequest = {
    model?: string;
    messages: FallbackChatMessage[];
};
/** Optional cards from the host transport. Not a tool timeline. */
type FallbackChatCard = {
    id?: string;
    title?: string;
    body?: string;
    kind?: string;
};
type FallbackChatCompletion = {
    choices?: Array<{
        message?: {
            role?: string;
            content?: string | null;
        };
    }>;
    cards?: FallbackChatCard[];
};
type FallbackChatTransport = {
    /**
     * Host says the Nexus command path cannot be used.
     * Read again on every send so the host can flip it without rebuilding the chat.
     */
    nexusUnavailable: boolean | (() => boolean);
    complete: (request: FallbackChatRequest) => Promise<FallbackChatCompletion>;
};
declare function fallbackTransportSelected(transport: FallbackChatTransport | null | undefined): boolean;
declare function fallbackMessagesFromTurns(turns: Array<{
    role?: string | null;
    text?: string | null;
}>): FallbackChatMessage[];
declare function normalizeFallbackCards(cards: unknown): FallbackChatCard[];
declare function assistantFromFallbackCompletion(completion: FallbackChatCompletion | null | undefined): {
    text: string;
    cards: FallbackChatCard[];
};

type AvailableChatModel = {
    id: string;
    modelRef: string;
    displayName: string;
    externalModelId: string | null;
    providerId: string | null;
    intelligenceIndex: number | null;
    chatPriceCreditsPerMillion: number | null;
    preferredHostingType: ChatModelOverride['preferredHostingType'] | null;
    availableHostingTypes: string[];
    visionSupported: boolean;
    reasoningSupported: boolean;
    reasoningEffortLevels: string[] | null;
    capabilities: string[];
    category: string | null;
    supportsTools: boolean | null;
    /**
     * Provider data-policy membership (`no_logging`, `no_training`, …, or the
     * `cloud` marker). Carried so the privacy dashboard can show the same
     * commitments the audio catalog already exposes — the region has always
     * returned this for chat models; the client just never surfaced it.
     */
    dataPolicyBadges: string[];
};
type ModelsAvailableCatalog = {
    models: AvailableChatModel[];
    priceScaleReference: {
        platformCreditsPerMillionInput?: number;
        floorCreditsPerMillionInput?: number;
    } | null;
};
type SendClient = {
    send: (command: string, payload?: Record<string, unknown>) => Promise<unknown>;
};
declare function mapAvailableChatModels(raw: unknown): ModelsAvailableCatalog;
declare function buildChatModelOverride(selectedId: string | null | undefined, models: AvailableChatModel[]): ChatModelOverride | null;
declare function listAvailableChatModels(client: SendClient, payload?: {
    agentId?: string;
    category?: string;
    role?: 'owner' | 'orgMember' | 'public';
}): Promise<ModelsAvailableCatalog>;

declare const SCHEDULE_CHECK_BACK_TOOL_NAME = "schedule_check_back";
type ScheduleCheckBackResult = {
    scheduled: boolean;
    delaySec: number;
    reason: string;
    wakeAt: string;
    watchIds?: string[];
    iteration?: number;
    message?: string;
    wakeUp?: boolean;
    elapsedSinceStartSec?: number;
    jobStatuses?: unknown[];
};
declare function parseScheduleCheckBackResult(result: unknown): ScheduleCheckBackResult | null;
declare function isScheduleCheckBackTool(toolName: string): boolean;
/**
 * Picks the tool run whose "Scheduled check-back" card must stay visible even
 * when the finished tool timeline is collapsed into its summary row (otherwise
 * the countdown is hidden inside the collapsed tools and the user cannot tell
 * the agent is waiting).
 *
 * Returns the newest AI-initiated check-back that has NOT fired yet
 * (`wakeUp !== true`), or `null` when there is nothing to promote. The backend
 * patches a scheduled row to `wakeUp: true` once the wake-up turn runs, so a
 * completed row is deliberately ignored — a stale countdown must never be kept
 * on screen next to finished work.
 */
declare function selectPromotedCheckBackRun<T extends {
    tool: string;
    result?: unknown;
}>(runs: readonly T[]): T | null;
declare function checkBackWakeAtMs(result: ScheduleCheckBackResult): number;
declare function checkBackRemainingMs(result: ScheduleCheckBackResult, nowMs?: number): number;
declare function isCheckBackWaiting(result: ScheduleCheckBackResult, _nowMs?: number): boolean;
declare function isCheckBackOverdue(result: ScheduleCheckBackResult, nowMs?: number): boolean;
declare function formatCheckBackCountdown(totalSec: number): string;
declare function checkBackProgress(result: ScheduleCheckBackResult, nowMs?: number): number;
declare function isCheckBackInProgressError(err: unknown): boolean;
declare function isCheckBackAlreadyCompletedError(err: unknown): boolean;
declare function isCheckBackNoPendingError(err: unknown): boolean;
declare function isCheckBackTriggerSettledError(err: unknown): boolean;

type PresentFileItem = {
    label: string;
    mimeType: string;
    presignedUrl: string | null;
    explorerUrl: string | null;
    storageReference: string | null;
    displayMode: 'inline' | 'download';
    bucketId?: string;
    objectKey?: string;
    workspaceId?: string;
    fileId?: string;
};
/** Personal console is `/user`. An org page (`/b2b/...`) must stay on that console. */
declare function storageConsolePrefix(pathname?: string): '/user' | '/b2b';
/**
 * Portal explorer deep-link. `pathname` selects `/b2b` or `/user`.
 * Omit it to follow the page the browser is on.
 */
declare function buildStorageExplorerUrl(workspaceId: string | null | undefined, fileId: string | null | undefined, pathname?: string): string | null;
/** Rewrite a stored `/user/storage/...` link onto the console that is open. */
declare function toConsoleStorageExplorerUrl(url: string | null | undefined, pathname?: string): string | null;
declare function fileIdFromStorageExplorerUrl(url: string | null | undefined): string | null;
declare function parsePresentFileItem(row: unknown): PresentFileItem | null;
declare function parsePresentFileItems(result: unknown): PresentFileItem[];
declare function presentFileKind(mime: string, label: string): 'image' | 'audio' | 'video' | 'pdf' | 'other';

type ToolCallNameParts = {
    /** Tool name, e.g. `list_projects`. */
    name: string;
    /** MCP server id when the raw name is `mcp__<server>__<tool>`. */
    server: string | null;
};
type ToolRunRowModel = {
    name: string;
    server: string | null;
    status: string;
    files: PresentFileItem[];
    resultText: string | null;
};
/**
 * `mcp__catalog__list_projects` → name `list_projects`, server `catalog`.
 * Other tool names stay as given. Does not invent a description.
 */
declare function displayToolCallName(raw: string | null | undefined): ToolCallNameParts;
/** Pretty-print a tool result for the row. Null only when there is no result. */
declare function formatToolResultText(result: unknown): string | null;
/**
 * What a generic tool row should show. File chips only when the result is a
 * real stored file. Otherwise the result text stays visible.
 */
declare function presentToolRunRow(run: {
    tool?: string | null;
    label?: string | null;
    status?: string | null;
    result?: unknown;
}): ToolRunRowModel;

type MediaCarouselImage = {
    index: number;
    label: string;
    imageUrl: string;
    explorerUrl: string | null;
    storageReference?: string | null;
    bucketId?: string | null;
    objectKey?: string | null;
    workspaceId?: string | null;
    fileId?: string | null;
};
/**
 * Portal-relative inference result path. It has no media extension and the
 * portal does not serve those bytes, so an <img> stays a broken placeholder.
 */
declare function isWorkloadResultApiPath(url: unknown): boolean;
declare function workloadResultPathsNeedFileUrl(images: Array<{
    imageUrl?: string | null;
}>): boolean;
/** Parse generate_image tool result into carousel entries (incl. images[] carousel URLs). */
declare function parseMediaImages(result: unknown): MediaCarouselImage[];
/** Images from a completed workload payload (batchAcceptedImageUrls / resultServeUrl). */
declare function parseWorkloadMediaImages(workload: Record<string, unknown>): MediaCarouselImage[];
declare function parseMediaAudioUrl(result: unknown): string | null;
declare function parseMediaWorkloadId(result: unknown): string | null;
type UserChoiceOption = {
    id: string;
    label: string;
    description?: string;
    /** At most one option may be marked; the card badges it as recommended. */
    recommended?: boolean;
};
declare function parseUserChoiceOptions(run: {
    args?: Record<string, unknown>;
    result?: unknown;
}): UserChoiceOption[];

/**
 * `ask_user_choice` client contract — the question card's data and the answer
 * the host submits back.
 *
 * The question the agent asked lives on the conversation (`openQuestion`) and is
 * the record an answer is validated against server-side. This module owns the
 * shared shapes + parsers so every adapter (React, Vue2, Vue3, app webview)
 * renders the same card and submits the same payload.
 *
 * Backward compatibility: the legacy `parseUserChoiceOptions` (labels only, from
 * a tool row's args/result) stays in `media-result.ts` and is re-exported here;
 * the new typed helpers are additive.
 *
 * @module tools/ask-user-choice
 */
/** One offered option on the card. Mirrors inference `AskUserChoiceOption`. */
type UserChoiceQuestionOption = {
    id: string;
    label: string;
    description?: string;
    /** At most one option may be marked; the card badges it as recommended. */
    recommended?: boolean;
};
/** Where a question is asked. `chatter` is the in-thread card. */
type UserChoiceQuestionTarget = {
    kind: 'chatter';
} | {
    kind: 'group';
    groupId: string;
};
type UserChoiceQuestionStatus = 'open' | 'answered' | 'expired' | 'cancelled';
/** The stored question the card renders and an answer is validated against. */
type UserChoiceQuestion = {
    questionId: string;
    question: string;
    options: UserChoiceQuestionOption[];
    multiSelect: boolean;
    target: UserChoiceQuestionTarget;
    rememberDecision: boolean;
    topicKey: string | null;
    summary: string | null;
    urgency: string;
    deadlineSeconds: number | null;
    onTimeout: 'decide_self' | 'wait' | string;
    status: UserChoiceQuestionStatus;
    askedAt: string;
    deadlineAt: string | null;
    answeredAt?: string | null;
};
/** Scopes a remembered decision may be persisted to. */
type PersistScope = 'user' | 'org' | 'agent';
/** Persist-mode controls for a `remember_decision` question. */
type PersistChoice = {
    enabled?: boolean;
    scope?: PersistScope;
    why?: string | null;
};
/** The answer a host submits; validated server-side against the stored question. */
type QuestionAnswer = {
    questionId: string;
    selectedIds: string[];
    customText?: string | null;
    explanation?: string | null;
    persist?: PersistChoice | null;
};
/**
 * Parse a stored question / `ask_user_choice` tool result into the card model.
 * Returns null when no question id or body is present, so a host never renders
 * an empty card. Accepts both the stored `openQuestion` doc and the tool result
 * (which carries the same field names).
 */
declare function parseUserChoiceQuestion(raw: unknown): UserChoiceQuestion | null;
/**
 * Build the answer payload from the card selection. Empty `selectedIds` and no
 * text is rejected by the server ("choose at least one option or write an
 * answer"), so this only trims and de-duplicates; it never invents a choice.
 */
declare function buildQuestionAnswer(input: {
    questionId: string;
    selectedIds?: string[];
    customText?: string | null;
    explanation?: string | null;
    persist?: PersistChoice | null;
}): QuestionAnswer;
/** True when the answer has at least one option or some free text. */
declare function questionAnswerIsActionable(answer: QuestionAnswer): boolean;
/** True when an open question has passed its own deadline (client-side hint). */
declare function userChoiceQuestionIsExpired(question: UserChoiceQuestion | null | undefined, nowMs?: number): boolean;

/**
 * Plan card contract — the read model for a conversation's active plan.
 *
 * The plan is authored by the agent with the L0 `plan` tool and stored as a
 * markdown row (`anx_agent_plans`); the conversation keeps only a cache pointer.
 * The card renders the same projection the server injects into the model's
 * Active-plan context segment (title, status, todos), so the card and the model
 * never disagree about what the plan says.
 *
 * Todos use the GFM task-list grammar the `plan` tool writes:
 *   - [ ] pending   - [>] in progress   - [x] done   - [-] cancelled
 * (`- [/]` is accepted on read as in-progress.)
 *
 * @module tools/plan-card
 */
type PlanTodoStatus = 'pending' | 'in_progress' | 'done' | 'cancelled';
type PlanTodoItem = {
    /** 1-based position among todo lines (what `plan set_todo` targets by index). */
    index: number;
    status: PlanTodoStatus;
    text: string;
};
type PlanCardStatus = 'draft' | 'active' | 'completed' | 'abandoned' | string;
/** Read model a plan card renders. */
type PlanCard = {
    planId: string;
    title: string;
    description?: string;
    status: PlanCardStatus;
    revision: number | null;
    markdown?: string;
    todos: PlanTodoItem[];
    updatedAt?: string | null;
};
/** Compact conversation-pointer form (no body, todo digest only). */
type PlanPointer = {
    planId: string;
    title?: string;
    status?: PlanCardStatus;
    revision?: number | null;
    todos: PlanTodoItem[];
};
/**
 * Extract the task-list todos from a plan markdown body. Mirrors the server
 * `listPlanTodos` so the card's checkboxes line up 1:1 with `plan set_todo`.
 */
declare function parsePlanTodos(markdown: string | null | undefined): PlanTodoItem[];
/** Count todos by status; `total` is every task-list line. */
declare function summarizePlanTodos(markdown: string | null | undefined): Record<PlanTodoStatus, number> & {
    total: number;
};
/**
 * Parse a `plan` tool result into the card model. Accepts the `create` / `get`
 * shapes (which carry `markdown`) and the `set_todo` / `set_status` shapes
 * (which carry a `todos` summary array instead).
 */
declare function parsePlanCard(raw: unknown): PlanCard | null;
declare function normalizePlanTodoStatus(raw: unknown): PlanTodoStatus;
/**
 * Parse the conversation's active-plan pointer (the `activePlan` cache) into the
 * compact card header. Returns null when the conversation has no plan.
 */
declare function parsePlanPointer(raw: unknown): PlanPointer | null;
/** Progress label, e.g. `3/7 done` — how the card footers the checklist. */
declare function planProgressLabel(todos: PlanTodoItem[]): {
    done: number;
    total: number;
    label: string;
};

/**
 * Precedent-used chip model.
 *
 * When the agent applies a remembered decision, the `decision_usage` record_use
 * result (or a `precedent_found` ask result / `find-similar` match) carries the
 * decision it used. The host renders a small "Precedent used" chip with a
 * "Not applicable" action that flags a false positive.
 *
 * Pure and tolerant: a run with no recognisable precedent payload yields null,
 * so the host never renders an empty chip.
 */
type PrecedentUse = {
    decisionId: string;
    /** Short generalized summary the chip shows. */
    summary: string | null;
    /** Filled after record_use; lets the chip flag that exact usage. */
    usageId: string | null;
    /** The agent's/decision's scope label, when supplied. */
    scope: string | null;
    /** Labels of the options the precedent chose, when supplied. */
    chosenLabels: string[];
};
/**
 * Parse a tool result (decision_usage `record_use`, ask `precedent_found`, or
 * `find-similar`) into the chip model. Returns null when no decision id is
 * present, so unrelated tool runs never render a chip.
 */
declare function parsePrecedentUse(result: unknown): PrecedentUse | null;
/** The "Not applicable" reason is required server-side; keep a safe default. */
declare const PRECEDENT_NOT_APPLICABLE_DEFAULT_REASON = "Did not fit this case";

/**
 * One registry for every client-executed tool a host offers, pinned or
 * discoverable.
 *
 * Two rails share this registry so a host registers a tool once:
 *
 * - **pinned** (default): the full schema joins `browserFunctionCalls` on every
 *   send, so the model always sees it. This is what `registerTool` always did.
 * - **discoverable**: only a compact `clientToolIndex` entry (name + one line +
 *   access) rides along; the model finds it through `search_anx_commands` and the
 *   SDK answers `bind_client_tool` with the full schema for that assemble loop
 *   only. Nothing about a discoverable tool is persisted server-side.
 *
 * The registry is additive: a host that only calls the legacy `registerTool` /
 * `tools` keeps exactly the old behaviour (its tools are `pinned`).
 *
 * @module tools/client-tool-registry
 */

/** Compact index entry sent with a message so the model can discover a tool. */
type ClientToolIndexEntry = {
    name: string;
    description: string;
    /** Defaults to `write`. */
    access: ChatClientToolAccess;
    /** Optional pack hint (portal page, storage, …) so discovery can group rows. */
    pack?: string;
    /**
     * Concept slugs the host linked to this tool (optional). Matched against the
     * conversation's pinned concepts during discovery; normalised + de-duped
     * server-side. Discoverable-only.
     */
    conceptSlugs?: string[];
};
/** A tool the host can execute when the model calls it. */
type ClientToolRegistration = {
    descriptor: ChatToolDescriptor;
    handler: (args: unknown) => Promise<unknown> | unknown;
};
/** Schema shape `browserFunctionCalls` expects (pinned rail). */
type ClientToolFunctionSchema = {
    name: string;
    description: string;
    /**
     * Declared access. Carried on the bound schema so the server keeps its own
     * `read`-vs-`write` classification after a `bind_client_tool` round-trip —
     * without it a `read` discoverable tool is treated as `write` and pauses for
     * approval in Plan mode. Optional: absent means `write` (the safe default).
     */
    access?: ChatClientToolAccess;
    parameters: {
        type: string;
        properties?: Record<string, unknown>;
        required?: string[];
    };
};
/** Default access for a tool that does not declare one: `write`. */
declare function clientToolAccessOf(descriptor: {
    access?: ChatClientToolAccess;
} | null | undefined): ChatClientToolAccess;
/** Default availability: `pinned` (the legacy rail). */
declare function clientToolAvailabilityOf(descriptor: {
    availability?: 'pinned' | 'discoverable';
} | null | undefined): 'pinned' | 'discoverable';
/**
 * Resolve a registration out of a plain map by exact name **or** wire form.
 *
 * Dots and underscores are the same separator: the wire names a tool by its
 * `bind_client_tool` spelling (`app_xcamp_suggestion_show`) while the registry
 * holds the dotted host spelling (`app.xcamp.suggestion.show`), so an
 * exact-string lookup silently misses and the handler never runs.
 *
 * This mirrors `ClientToolRegistry.resolveEntry` for callers that hold the
 * registry's `map()` rather than the registry itself (notably
 * `selectClientToolHandler`), so a `client_tool_request` that arrives in wire
 * form resolves to the same handler an exact-name lookup would.
 */
declare function resolveClientToolEntry<T>(name: unknown, registered: Map<string, T>): T | undefined;
declare class ClientToolRegistry {
    private readonly tools;
    /** Register (or replace) a tool by name. A blank name is ignored. */
    register(input: {
        name?: string;
        description?: string;
        parameters?: Record<string, unknown>;
        access?: ChatClientToolAccess;
        availability?: 'pinned' | 'discoverable';
        conceptSlugs?: string[];
        handler: (args: unknown) => Promise<unknown> | unknown;
    }): void;
    /** Register from an existing `ChatToolDescriptor` + handler (legacy shape). */
    registerDescriptor(descriptor: ChatToolDescriptor, handler: (args: unknown) => Promise<unknown> | unknown): void;
    has(name: string): boolean;
    /**
     * Resolve an entry by exact name, or by wire form (dots ↔ underscores).
     * Mirrors `isIndexedClientTool`, so a name that passes the index gate always
     * resolves to the same tool here instead of returning null.
     */
    private resolveEntry;
    get(name: string): ClientToolRegistration | undefined;
    get size(): number;
    /** The underlying map, so the existing resolution helper keeps working. */
    map(): Map<string, ClientToolRegistration>;
    entries(): Array<[string, ClientToolRegistration]>;
    /** Pinned tools (and pinned only), in the `browserFunctionCalls` shape. */
    pinnedSchemas(): ClientToolFunctionSchema[];
    /** Discoverable tools as the compact index sent with a message. */
    indexEntries(): ClientToolIndexEntry[];
    /**
     * Full schema for one tool (used to answer a `bind_client_tool` pause), or
     * null when the name is unknown / not registered.
     */
    schemaFor(name: string): ClientToolFunctionSchema | null;
    /** `bind_client_tool` result the server expects: `{ extraFunctionSchemas: [...] }`. */
    bindResult(name: string): {
        extraFunctionSchemas: ClientToolFunctionSchema[];
    } | null;
}
/**
 * Does this client-tool-request name match the index (dotted or wire form)?
 * Mirrors the server `isIndexedClientTool` so a bind resolves the same name.
 */
declare function isIndexedClientTool(name: string, index: readonly ClientToolIndexEntry[] | undefined | null): boolean;
/**
 * Stable-ish content hash of an index, used purely as a client-side cache key in
 * the same conversation. It must NOT be sent as the server's `clientToolIndexHash`
 * — the server computes and returns its own hash from the index it stored, so the
 * two sides can never disagree. This one only lets the SDK recognise "the host
 * did not change the registry" and remember whether it already sent the index
 * this conversation.
 */
declare function localClientToolIndexFingerprint(index: readonly ClientToolIndexEntry[] | undefined | null): string | null;

type ChatCacheStats = {
    /** Bytes currently accounted for across all live entries. */
    bytes: number;
    /** Configured cap in bytes. */
    maxBytes: number;
    /** Live entry count. */
    entries: number;
    /** Entries evicted by the byte budget since create. */
    evictions: number;
    /** Writes the adapter refused (quota / IO). */
    writeFailures: number;
};
/**
 * Durable key/value surface a host provides. Byte accounting is the store's
 * job, so the adapter only has to persist opaque strings.
 */
type ChatCacheAdapter = {
    get: (key: string) => Promise<string | null> | string | null;
    set: (key: string, value: string) => Promise<void> | void;
    delete: (key: string) => Promise<void> | void;
    /** All keys the adapter holds, for a full wipe / stats. */
    keys: () => Promise<string[]> | string[];
    /** Optional synchronous byte estimate; the store falls back to value length. */
    bytes?: () => Promise<number> | number;
};
/** Conversation-list row as cached. Mirrors the inference list item (metadata only). */
type CachedConversationListItem = {
    conversationId: string;
    title?: string | null;
    agentId?: string | null;
    agentName?: string | null;
    avatarUrl?: string | null;
    virtualEmployeeId?: string | null;
    status?: string | null;
    pinned?: boolean;
    messageCount?: number;
    lastMessageAt?: string | null;
    lastMessagePreview?: string | null;
    oneLineSummary?: string | null;
    unreadCount?: number;
    updatedAt?: string | null;
};
type CachedConversationList = {
    /** Epoch ms the list was cached. */
    cachedAt: number;
    /** Newest `updatedAt` across the rows — the delta cursor for the next fetch. */
    newestUpdatedAt: string | null;
    rows: CachedConversationListItem[];
};
/** One turn header. No body: `preview` is a short string the list already carries. */
type CachedTurnSkeleton = {
    id: string;
    role: 'user' | 'assistant' | 'system';
    createdAt?: string | null;
    preview?: string | null;
    senderId?: string | null;
    senderName?: string | null;
};
type CachedThreadSkeleton = {
    conversationId: string;
    cachedAt: number;
    /** Newest turn id — the `after` cursor for the delta fetch. */
    lastMessageId: string | null;
    /** Oldest turn id — the `before` cursor for load-older. */
    firstMessageId: string | null;
    /** Whether older turns exist beyond `firstMessageId`. */
    hasMore: boolean;
    turns: CachedTurnSkeleton[];
    /**
     * Last measured context usage / prompt-cache snapshot. Persisted alongside the
     * skeleton so a reload paints the context meter immediately instead of waiting
     * for the next turn (same TTL/eviction rail as the rest of the cache).
     */
    usage?: CachedUsageSnapshot | null;
};
/**
 * The subset of `ChatUsageSnapshot` worth caching: the context meter and cache
 * hit rate. Kept structural (not imported) so this module stays dependency-free.
 */
type CachedUsageSnapshot = {
    tokensUsed?: number;
    maxContextTokens?: number;
    costCents?: number;
    displayCostMinor?: number;
    displayCurrency?: string | null;
    billingMode?: string | null;
    creditsChargedCents?: number;
    contextSnapshot?: unknown;
};
type ChatCacheKeyParts = {
    /** Identity scope so two users on one device never share a cache. */
    scope?: string | null;
};
declare const DEFAULT_CHAT_CACHE_MAX_BYTES: number;
declare const CHAT_CACHE_KEY_PREFIX = "nexus:chat-cache:v1";
declare function listKey(parts: ChatCacheKeyParts, status?: string | null): string;
declare function threadKey(parts: ChatCacheKeyParts, conversationId: string): string;
declare const chatCacheListKey: typeof listKey;
declare const chatCacheThreadKey: typeof threadKey;
/** Adapter that keeps everything in memory — the default when a host injects none. */
declare class MemoryChatCacheAdapter implements ChatCacheAdapter {
    private readonly map;
    get(key: string): string | null;
    set(key: string, value: string): void;
    delete(key: string): void;
    keys(): string[];
}
type ChatCacheStoreOptions = {
    adapter: ChatCacheAdapter;
    maxBytes?: number;
    /** Per-entry TTL in ms. Defaults to 7 days. */
    ttlMs?: number;
    /** Injectable clock for tests. */
    now?: () => number;
};
/**
 * Byte-budgeted LRU over a `ChatCacheAdapter`. Metadata only, so entries stay
 * small; the budget exists so a long-lived device cannot grow unbounded.
 */
declare class ChatCacheStore {
    private readonly adapter;
    private readonly maxBytes;
    private readonly ttlMs;
    private readonly now;
    private readonly tracked;
    private bytes;
    private evictions;
    private writeFailures;
    private ready;
    constructor(options: ChatCacheStoreOptions);
    private ensureIndexed;
    private safeReadIndexEntry;
    get(key: string): Promise<string | null>;
    set(key: string, value: string): Promise<void>;
    delete(key: string): Promise<void>;
    /** Drop every entry this store owns (`keys()` prefix-filtered). */
    clear(): Promise<void>;
    stats(): ChatCacheStats;
    private evictToBudget;
    getConversationList(parts: ChatCacheKeyParts, status?: string | null): Promise<CachedConversationList | null>;
    putConversationList(parts: ChatCacheKeyParts, list: CachedConversationList, status?: string | null): Promise<void>;
    getThreadSkeleton(parts: ChatCacheKeyParts, conversationId: string): Promise<CachedThreadSkeleton | null>;
    putThreadSkeleton(parts: ChatCacheKeyParts, skeleton: CachedThreadSkeleton): Promise<void>;
    /**
     * Update only the cached usage meter for a conversation, leaving the turns
     * untouched. A no-op when no skeleton is cached yet (the next full persist
     * will carry the usage). Keeps a new turn's context/cache reading fresh
     * without re-serializing the whole transcript.
     */
    putThreadUsage(parts: ChatCacheKeyParts, conversationId: string, usage: CachedUsageSnapshot | null): Promise<void>;
    invalidateConversation(parts: ChatCacheKeyParts, conversationId: string): Promise<void>;
}
declare function buildThreadSkeleton(conversationId: string, turns: Array<{
    id: string;
    role: 'user' | 'assistant' | 'system';
    text?: string;
    createdAt?: string | null;
    senderId?: string | null;
    senderName?: string | null;
}>, opts?: {
    hasMore?: boolean;
    cachedAt?: number;
    usage?: CachedUsageSnapshot | null;
}): CachedThreadSkeleton;

/** Pure model-capability helpers for portal / chat pickers (ported from anx-inference frontend). */
type ChatPickerModelFields = {
    capabilities?: string[] | null;
    category?: string | null;
    dedicatedGpu?: boolean;
    externalModelId?: string | null;
    supportsTools?: boolean | null;
};
declare const NON_CHAT_AGENT_CAPABILITIES: readonly ["image_gen", "t2i", "i2i", "image_edit", "image_to_text", "i2t", "stt", "tts", "embedding", "video", "t2v", "i2v", "realtime_voice"];
declare const NON_CHAT_AGENT_CATEGORIES: readonly ["image", "video", "tts", "stt", "embedding"];
type ReasoningEffortLevel = 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh';
declare const ALL_REASONING_EFFORT_LEVELS: readonly ReasoningEffortLevel[];
/**
 * Models that accept OpenAI/OpenRouter-style reasoning effort controls.
 * GPT-5+/branded OpenAI tiers, modern Claude, o-series, thinking variants.
 */
declare function inferSupportsReasoning(externalModelId: string, category?: string | null, capabilities?: string[] | null): boolean;
/** Effort levels valid for this model, or null when unsupported. */
declare function resolveReasoningEffortLevels(externalModelId: string, category?: string | null, capabilities?: string[] | null): ReasoningEffortLevel[] | null;
/** True when catalog flags indicate tool / agent calling support. */
declare function modelSupportsToolCalling(capabilities: string[] | undefined, supportsTools?: boolean | null): boolean;
/** True when a model may appear in the agent chat model picker. */
declare function isChatAgentPickerModel(model: ChatPickerModelFields | null | undefined): boolean;
/** Public catalog label: `Model · Vendor` when vendor is known. */
declare function formatCatalogModelLabel(name: string | null | undefined, vendorLabel?: string | null): string;

type StreamEvent = {
    type: string;
    data?: unknown;
};
declare function isGenerationStartStreamEvent(ev: {
    type?: string;
    data?: unknown;
}): boolean;
/**
 * `requireGenerationStart` drops replay until this turn's marker. Attach leaves
 * the gate open because that buffer is the in-flight turn.
 */
declare function shouldDropReplayedStreamEvent(ev: {
    type?: string;
    data?: unknown;
}, acceptStreamTokens: boolean): boolean;
declare function parseStreamMessage(raw: unknown): StreamEvent | null;
/** A streaming assistant turn that received nothing renderable. */
declare function isEmptyAssistantTurn(turn: ChatTurn | undefined): boolean;
/**
 * Apply one stream event onto the assistant turn (tokens, tools, usage, compaction, pause).
 */
declare function applyStreamEventToTurns(turns: ChatTurn[], assistantTurnId: string, ev: StreamEvent): ChatTurn[];

declare function isToolOnlyPlaceholderText(text: string | undefined | null): boolean;
/**
 * Portal history is append-only: a resumed / retried / follow-up-patched tool call
 * is persisted again in a later message with its new state. Fold every later row
 * into the first turn that holds that callId (later state wins) and drop assistant
 * turns left with nothing but a tool-update placeholder.
 */
declare function collapseRepeatedToolRows(turns: ChatTurn[]): ChatTurn[];

/** Host-facing payload for `hooks.onDataAccessApproval`. */
type DataAccessApprovalInfo = {
    callId: string | null;
    grantId: string | null;
    resource: unknown;
    parents: unknown[];
    access: string;
    details: Record<string, unknown>;
    resume: unknown;
    message: string;
};
/** True for a tool result that is an open region data-access approval request. */
declare function isDataAccessApprovalResult(result: unknown): boolean;
/**
 * Normalize a `data_access_approval_request` event payload or a data-access tool
 * result into the hook payload. Top-level fields win; `details` is the fallback
 * (region errors nest grant info there).
 */
declare function dataAccessApprovalInfoFrom(payload: unknown, fallbackCallId?: string | null): DataAccessApprovalInfo;

declare function isChatBillingIssueCode(code: unknown): code is ChatBillingIssueCode;
/**
 * Classify billing / quota failures from stream error data or command soft-fail.
 */
declare function classifyChatBillingIssue(input: {
    code?: unknown;
    kind?: unknown;
    message?: unknown;
}): ChatBillingIssueState | null;

declare function mapAgentRunRow(row: Record<string, unknown> | null | undefined): AgentRunSummary | null;
declare function listAgentRuns(client: CommandClient, payload?: Record<string, unknown>): Promise<{
    items: AgentRunSummary[];
    raw: Record<string, unknown>;
}>;
declare function getAgentRun(client: CommandClient, id: {
    runId?: string | null;
    workloadId?: string | null;
}): Promise<AgentRunSummary>;
declare function pauseAgentRun(client: CommandClient, id: {
    runId?: string | null;
    workloadId?: string | null;
}): Promise<Record<string, unknown>>;
declare function cancelAgentRun(client: CommandClient, id: {
    runId?: string | null;
    workloadId?: string | null;
}): Promise<Record<string, unknown>>;
declare function resumeAgentRun(client: CommandClient, id: {
    runId?: string | null;
    workloadId?: string | null;
}): Promise<Record<string, unknown>>;
declare function messageAgentRun(client: CommandClient, input: {
    runId?: string | null;
    workloadId?: string | null;
    text: string;
    delivery: MessageDelivery;
}): Promise<Record<string, unknown>>;
declare function getAgentRunPlan(client: CommandClient, id: {
    runId?: string | null;
    workloadId?: string | null;
}): Promise<AgentRunPlan | null>;
declare function listAgentRunTasks(client: CommandClient, id: {
    runId?: string | null;
    workloadId?: string | null;
}): Promise<AgentRunTask[]>;
declare function updateAgentRunTask(client: CommandClient, input: {
    runId?: string | null;
    workloadId?: string | null;
    taskId: string;
    status?: string;
    title?: string;
    detail?: string | null;
}): Promise<Record<string, unknown>>;

/**
 * Idle-parent observer: while background sub-agents of the open conversation
 * are live and no send / live-attach socket is open, keep a lightweight stream
 * subscription so the parent chat still receives
 *  - `sub_agent_*` progress (widget live output + child tool calls),
 *  - sub-agent approval requests (`permission_elevation_request`, …),
 *  - `generationStart` of a follow-up turn (handed to the live-attach path).
 *
 * It never creates an assistant turn or touches streaming chrome. The primary
 * socket always wins: the controller calls `suspend()` before connecting one
 * and `ensure()` after it closes.
 */
interface ObserverSocket {
    close(): void;
}
interface SubAgentObserverDeps {
    /** stream-init for the conversation (refreshes endpoints); false when unavailable. */
    prepare(conversationId: string): Promise<boolean>;
    connect(handlers: {
        onMessage: (ev: MessageEvent) => void;
        onClose: () => void;
    }): Promise<ObserverSocket | null>;
    /** Primary socket closed, same conversation still open, not streaming. */
    canObserve(conversationId: string): boolean;
    onEvent(conversationId: string, event: StreamEvent): void;
    onGenerationStart(conversationId: string): void;
    logger?: {
        debug?: (msg: string, extra?: Record<string, unknown>) => void;
        warn?: (msg: string, extra?: Record<string, unknown>) => void;
    };
    setTimer?: (fn: () => void, ms: number) => unknown;
    clearTimer?: (handle: unknown) => void;
}
declare function isObservedEventType(type: string): boolean;
declare class SubAgentObserver {
    private readonly deps;
    private target;
    private socket;
    private socketConversationId;
    private connecting;
    /** Bumped on every suspend/stop so stale connects discard themselves. */
    private generation;
    private reconnectAttempts;
    private reconnectTimer;
    constructor(deps: SubAgentObserverDeps);
    get observing(): string | null;
    get targetConversationId(): string | null;
    /** Desired conversation (null stops). Idempotent. */
    setTarget(conversationId: string | null): void;
    stop(): void;
    /** Primary socket is taking over; keep the target so `ensure()` can resume. */
    suspend(): void;
    ensure(): Promise<void>;
    private stillWanted;
    private handleFrame;
    private handleClose;
    private scheduleReconnect;
    private closeSocket;
}

declare class SubAgentSeqTracker {
    private readonly ttlMs;
    private readonly now;
    private readonly applied;
    constructor(ttlMs?: number, now?: () => number);
    private mark;
    static isTracked(type: string): boolean;
    static seqOf(ev: unknown): number | null;
    /** True when this frame was already applied by another socket. Frames without seq are never skipped. */
    alreadyApplied(conversationId: string | null | undefined, ev: {
        type: string;
    }): boolean;
    record(conversationId: string | null | undefined, ev: {
        type: string;
    }): void;
    /** Drop state when turns are rebuilt from history (rows no longer carry the old raw stream). */
    reset(conversationId?: string | null): void;
}

declare class ElevationPromptTracker {
    private readonly ttlMs;
    private readonly now;
    private readonly raised;
    constructor(ttlMs?: number, now?: () => number);
    private bucket;
    hasRaised(conversationId: string | null | undefined, elevationId: string | null | undefined): boolean;
    markRaised(conversationId: string | null | undefined, elevationId: string | null | undefined): void;
    /**
     * True the first time this elevation id is seen for the conversation (and
     * records it). A frame without an id can never be deduped, so it always passes.
     */
    shouldRaise(conversationId: string | null | undefined, elevationId: string | null | undefined): boolean;
    /** Drop state for one conversation (or all) — used when the chat is torn down. */
    forget(conversationId?: string | null): void;
}

type PermissionElevationInfo = Parameters<NonNullable<ChatHooks['onPermissionElevationRequired']>>[0];
/** `permission_elevation_request` stream payload → host hook info. */
declare function permissionElevationInfoFromEvent(data: unknown): PermissionElevationInfo;
/**
 * A background sub-agent paused — the parent turn is *not* paused, so the
 * parent's live socket / streaming chrome must stay untouched.
 */
declare function isSubAgentApprovalEvent(data: unknown): boolean;

declare function isActiveSubAgentStripStatus(status: string | null | undefined): boolean;
/** Collect unique subagent tool runs across turns for the compact strip. */
declare function collectSubAgentRuns(turns: ChatTurn[] | null | undefined): SubAgentStripItem[];
/**
 * Strip visibility:
 * - If any run is active → show active only (hide prior completed).
 * - Else → show non-dismissed completed/error/cancelled.
 */
declare function visibleSubAgentStripRuns(runs: SubAgentStripItem[] | null | undefined, dismissedIds?: Iterable<string> | null): SubAgentStripItem[];
declare function activeSubAgentCountFromTurns(turns: ChatTurn[] | null | undefined): number;

type ConversationRole = 'parent' | 'subagent' | 'room' | string;
/**
 * Session fields expected from `anx.communicate.conversations.list`
 * (and applied onto panel / session-list rows). Defaults are safe when
 * the backend has not shipped the fields yet.
 */
type ChatSessionSummary = {
    conversationId: string;
    title?: string | null;
    /**
     * Region-resolved row label. Prefer over `title`: it is always a
     * human-readable name and is never a bare conversation id.
     */
    displayTitle?: string | null;
    /** Agent/participant name the region resolved for the row, when known. */
    agentName?: string | null;
    generationInProgress: boolean;
    isStreaming: boolean;
    unreadCount: number;
    activeSubAgentCount: number;
    backgroundSubAgentCompleted: boolean;
    conversationRole?: ConversationRole | null;
    parentConversationId?: string | null;
    subAgentRunId?: string | null;
    linkedConversationId?: string | null;
    /** Agent.contactStatus when known from list enrichment. */
    contactStatus?: 'available' | 'away' | 'disabled' | null;
};
declare function mapConversationListItem(row: Record<string, unknown> | null | undefined): ChatSessionSummary | null;
/** Session-list row patch derived from conversations.list fields. */
declare function sessionBadgeFieldsFromSummary(summary: ChatSessionSummary): {
    generationInProgress: boolean;
    isStreaming: boolean;
    unreadCount: number;
    activeSubAgentCount: number;
    backgroundSubAgentCompleted: boolean;
    conversationRole: ConversationRole | null;
    parentConversationId: string | null;
    subAgentRunId: string | null;
};
declare function applySessionSummaryToPanel(panel: PanelState, summary: ChatSessionSummary): PanelState;
/** Merge list-item fields onto an existing session row (portal host). */
declare function mergeSessionRowWithListItem<T extends Record<string, unknown>>(row: T, listItem: Record<string, unknown>): T & ReturnType<typeof sessionBadgeFieldsFromSummary>;

/**
 * Merge per-node conversation lists into one client list.
 *
 * A user's conversations can live on several nodes (home region + hosted
 * Spheres). The client fetches each node's list through the directory and
 * merges them here: dedupe by `conversationId`, keep the freshest row, and sort
 * newest-first. Pure so it is unit-tested without a transport.
 */

/** A row plus the epoch-ms timestamp the node reported for it. */
type MergeableConversationRow = ChatSessionSummary & {
    /** Epoch ms of the last activity; used for ordering. */
    updatedAt?: number;
};
/**
 * Merge several per-node lists into one, deduped by `conversationId` and sorted
 * newest-first. Rows without an `updatedAt` sort last but are kept.
 */
declare function mergeConversationLists(lists: Array<Array<MergeableConversationRow>>): MergeableConversationRow[];

type ActivityEventData = {
    conversationId: string;
    /** Persona org, or null for a private identity. Absent means the client refreshes every identity. */
    orgId?: string | null;
    roomId?: string;
    kind?: 'sub_agent' | 'generation' | 'unread' | 'message' | string;
    /** Short message preview for a live row / OS notification (never required). */
    preview?: string;
    /** Stored message id, so a host can dedupe an OS notification. */
    messageId?: string | null;
    /** Authoring agent, so a native host can resolve a card title. */
    agentId?: string;
    activeSubAgentCount?: number;
    backgroundSubAgentCompleted?: boolean;
    generationInProgress?: boolean;
    unreadDelta?: number;
    unreadCount?: number;
    runId?: string;
    subAgentRunId?: string;
    linkedConversationId?: string | null;
    status?: string;
    title?: string | null;
    /** Subagent pause → parent elevation prompt (pass-through from activity payload). */
    approvalKind?: string;
    elevationId?: string | null;
    pack?: string | null;
    command?: string | null;
    commandNames?: string[];
    reason?: string | null;
    resourceRef?: Record<string, unknown> | null;
    requiredOnboardingType?: string | null;
    onboardingSatisfied?: boolean;
};
type ActivityEvent = {
    type: 'activity' | `sub_agent_${string}` | string;
    data: ActivityEventData;
};
type ActivityConnectionStatus = 'connecting' | 'connected' | 'disconnected' | 'error';
type ActivitySubscribeOptions = {
    client: CommandClient;
    streamResolver: StreamEndpointResolver;
    /**
     * True when any open panel already holds a live conversation/room WebSocket.
     * When true, list polling is skipped (events arrive on that socket / inbox).
     */
    isLiveConnected?: () => boolean;
    /**
     * Emitted only for normalised session activity. Every raw `StreamEvent` is
     * routed through `toActivityEvent` first (and the poll fallback synthesises
     * `type: 'activity'`), so the callback never receives a bare `StreamEvent` —
     * the previous `ActivityEvent | StreamEvent` union forced every host to
     * re-narrow a shape that could never actually reach it.
     */
    onEvent: (ev: ActivityEvent) => void;
    /** Optional full session refresh when list poll runs (disconnected fallback only). */
    onSessions?: (sessions: ChatSessionSummary[]) => void;
    onConnectionStatus?: (status: ActivityConnectionStatus) => void;
    pollIntervalMs?: number;
    signal?: AbortSignal;
};
/**
 * Keep the session list warm while the chat panel is open:
 * one shared user-inbox WebSocket for push (conversation start / generation /
 * unread), with rare list-poll fallback only when no live socket is connected.
 *
 * Does **not** open per-conversation WebSockets (panel chat owns those; voice
 * keeps its own dedicated sockets).
 */
declare function subscribeConversationActivity(opts: ActivitySubscribeOptions): () => void;

/**
 * The single label-precedence rule for a conversation/room/contact row.
 *
 * The region resolves a human-readable `displayTitle` for every
 * `anx.communicate.conversations.list` row (stored title → agent name → a
 * neutral literal) precisely so a client never has to synthesize a name. Before
 * that field existed, clients fell back to `conversationId` and rendered an
 * opaque internal id (`1792316062792-nm26u6zve`) where a person's name belongs —
 * that is a bug, not a design. **A raw id is never a label.**
 *
 * Every adapter (chat-core mappings, chat-react inbox rows and action sheet, the
 * Vue 2/3 panels) resolves through here rather than forking a second rule, so
 * the precedence cannot drift between surfaces.
 */
/** Shown when a row has neither a resolved label nor a resolvable name. */
declare const UNTITLED_CONVERSATION_LABEL = "Untitled conversation";
/** True when `value` is an internal identifier and must not be shown as a name. */
declare function looksLikeInternalId(value: unknown): boolean;
/** Partner/participant names, which may arrive as `participantNames` or a single label. */
declare function conversationPartnerNameOf(raw: Record<string, unknown> | null | undefined): string;
/**
 * Resolve the label a person should read for one row.
 *
 * Precedence: the region's `displayTitle`, then a stored `title`/`name`, then
 * the `agentName`, then a partner/participant name, then
 * {@link UNTITLED_CONVERSATION_LABEL}. It **never** returns the raw
 * `conversationId`.
 */
declare function resolveConversationLabel(raw: Record<string, unknown> | null | undefined): string;

/**
 * Presence dot used by the portal session list (`SessionList.presenceStatus`).
 * A connected activity socket, or a live conversation stream (the activity
 * subscriber reports that as connected), means the agent is online.
 * Owner-disabled and asset edge presence are different states.
 */
type SessionListPresence = 'online' | 'connecting' | 'offline' | 'error' | 'disabled' | 'edge-online' | 'edge-offline' | 'registry-offline-edge-online' | 'both-offline';
declare function sessionListPresence(input: {
    contactStatus?: string | null;
    agentContactStatus?: string | null;
    assetPresence?: string | null;
    activityConnectionStatus?: ActivityConnectionStatus | null;
    /** Open conversation WebSocket. Folded into `connected` by the activity subscriber. */
    liveStreamConnected?: boolean;
}): SessionListPresence;
declare function isUnreachableLabel(message: string | null | undefined): boolean;
declare function isGrantFailureCode(code: string | null | undefined): boolean;
/**
 * Sticky host flags are not the online check. The unreachable sentence is
 * false while the session list would show online, and it clears when a Nexus
 * assistant reply was delivered. A fallback reply must not clear it.
 */
declare function unreachableLabelVisible(input: {
    presence: SessionListPresence;
    nexusReplyDelivered: boolean;
    message?: string | null;
}): boolean;
declare function reduceReachLatch(prev: boolean, event: {
    type: 'nexus_reply';
} | {
    type: 'fallback_reply';
} | {
    type: 'transport_failure';
    liveStreamConnected: boolean;
}): boolean;
declare function outgoingQueueBannerText(input: {
    count: number;
    lastError?: string | null;
    presence: SessionListPresence;
    nexusReplyDelivered: boolean;
}): string;
/** One automatic flush when the path is actually up. Not a timer. */
declare function shouldAutoFlushOutgoing(input: {
    pending: number;
    streaming: boolean;
    presence: SessionListPresence;
    nexusReplyDelivered: boolean;
    flushAttempted: boolean;
}): boolean;
/**
 * Session banner after a command error. Grant copy stays. The unreachable
 * sentence is dropped when the session list would show the agent online or a
 * Nexus reply already proved the path.
 */
declare function sessionErrorAfterFailure(input: {
    current: string | null;
    message: string;
    code?: string | null;
    presence: SessionListPresence;
    nexusReplyDelivered: boolean;
}): string | null;
/**
 * Do not skip the send because the host flag is set.
 * That flag also covers a missing grant, and `connecting` is not a failed
 * transport. Queue only after `sendMessage` returns a retryable transport error.
 */
declare function shouldHoldOutgoingForNexus(input: {
    hostUnavailable: boolean;
    presence: SessionListPresence;
    nexusReplyDelivered: boolean;
}): boolean;

type OutgoingHold = 'streaming' | 'unreachable';
type OutgoingQueuedMessage = {
    id: string;
    threadKey: string;
    text: string;
    attachmentRefs?: unknown[];
    modelOverride?: unknown;
    reasoningEffort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | null;
    localTurnId?: string | null;
    createdAt: number;
    lastError?: string;
    hold: OutgoingHold;
};
declare function outgoingThreadKey(input: {
    conversationId?: string | null;
    contactId?: string | null;
}): string;
type OutgoingSendQueue = ReturnType<typeof createOutgoingSendQueue>;
declare function createOutgoingSendQueue(opts?: {
    now?: () => number;
    nextId?: () => string;
}): {
    list(): OutgoingQueuedMessage[];
    listForThread(threadKey: string): OutgoingQueuedMessage[];
    enqueue(entry: Omit<OutgoingQueuedMessage, "id" | "createdAt">): string | null;
    remove(id: string): void;
    markError(id: string, message: string): void;
    /** Drops this thread's unsent queue only. Other threads stay. */
    cancelThread(threadKey: string): OutgoingQueuedMessage[];
};

/** Labelled counter for outgoing-queue outcomes. Hosts may mirror `snapshot()` into Prometheus. */
declare const OUTGOING_QUEUE_METRIC = "anx_chat_outgoing_queue_total";
declare const OUTGOING_QUEUE_OUTCOMES: readonly ["enqueued", "flushed", "cancelled", "flush_failed"];
type OutgoingQueueOutcome = (typeof OUTGOING_QUEUE_OUTCOMES)[number];
type OutgoingQueueLogger = {
    info?: (message: string, extra?: Record<string, unknown>) => void;
    warn?: (message: string, extra?: Record<string, unknown>) => void;
};
type OutgoingQueueMetrics = {
    record: (outcome: OutgoingQueueOutcome, value?: number) => void;
    snapshot: () => Record<OutgoingQueueOutcome, number>;
};
declare function createOutgoingQueueMetrics(opts?: {
    logger?: OutgoingQueueLogger;
    /** Optional Prometheus-style counter. The in-process snapshot is always updated. */
    counter?: {
        inc: (labels: {
            outcome: string;
        }, value?: number) => void;
    };
}): OutgoingQueueMetrics;

type OutgoingFlushSendResult = {
    ok: boolean;
    message?: string;
    code?: string;
    /** Fallback completion is not a Nexus delivery. */
    transport?: 'fallback' | string;
};
/**
 * Sends queued items on the Nexus path. Stops at the first real failure so a
 * down transport is not hammered. A fallback `ok` is not treated as delivered.
 */
declare function flushOutgoingMessages(opts: {
    items: OutgoingQueuedMessage[];
    send: (item: OutgoingQueuedMessage) => Promise<OutgoingFlushSendResult>;
    onSent: (item: OutgoingQueuedMessage) => void;
    onFailed: (item: OutgoingQueuedMessage, message: string) => void;
    metrics: OutgoingQueueMetrics;
    logger?: OutgoingQueueLogger;
    /** False after Cancel removed the item, so a flush already in flight does not send it. */
    shouldSend?: (item: OutgoingQueuedMessage) => boolean;
    reason: 'auto' | 'manual';
    threadKey: string;
}): Promise<'empty' | 'flushed' | 'failed'>;

/** Failures that mean Nexus did not accept the message, so it can stay queued. */
declare function isRetryableOutgoingFailure(input: {
    code?: string | null;
    message?: string | null;
}): boolean;

/**
 * A resume rejected because another resume/generation already holds the
 * conversation is **not** a failure: inference answers `409 RESUME_IN_FLIGHT`
 * ("a resume is already in flight for this conversation; retry shortly") when a
 * `client-tool.result` lands while the turn is genuinely live.
 *
 * Treating it as fatal is the bug that killed the thinking/cancel chrome for a
 * permission-elevation resume: every client must keep `streaming: true` and let
 * the live stream deliver the (already running) turn. One predicate, shared by
 * React and Vue hosts, so the two rails never diverge.
 *
 * @module session/resume-inflight
 */
/**
 * True when a soft-failed command result just means "already generating".
 *
 * Matches the structured `code` first (region/inference `RESUME_IN_FLIGHT`,
 * `GENERATION_IN_PROGRESS`) and falls back to the human message so an older
 * server that only sends prose still keeps the client out of a false error
 * state.
 */
declare function isResumeInFlight(result: unknown): boolean;

type UnsentTurnLike = {
    id: string;
    role?: string | null;
    deliveryStatus?: string | null;
};
/**
 * Local optimistic rows only. Server history has no deliveryStatus, and a
 * `sent` row already reached Nexus.
 */
declare function isDiscardableUnsentUserTurn(turn: UnsentTurnLike): boolean;
declare function latestUnsentUserTurnId(turns: UnsentTurnLike[]): string | null;
declare function discardableUnsentTurnIds(turns: UnsentTurnLike[], requested: string[]): string[];

/**
 * Part D item 29 — the client-side surface model for a voice call living inside a
 * chat.
 *
 * One conversation now carries both voice utterances and typed chat, so the chat
 * UI has to know a little about a call in progress. This module is the pure,
 * framework-free part of that: what the "call in progress" banner says, which
 * bubbles are voice (mic marker), which are "posted from voice" (chat-only), and
 * how a live partial is replaced in place by the final transcript without ever
 * showing the utterance twice.
 *
 * It deliberately holds NO transport or socket code — the portal and the app
 * bind their own gateway, and this decides what to render.
 */
/** The voice-specific fields a chat message may carry (mirrors the sink output). */
type VoiceMessageModality = 'voice' | 'chat_only' | null;
type ChatVoiceMessageFields = {
    id: string;
    role?: string;
    text?: string;
    /** Partition key from `VoiceTranscriptSink` (absent on typed messages). */
    utteranceId?: string | null;
    modality?: VoiceMessageModality;
    callSid?: string | null;
    speakerLabel?: string | null;
};
type CallInProgressState = {
    callSid: string | null;
    surface: 'browser' | 'app' | 'pstn' | null;
    /** True when this call has a chat surface the reader can see (item 24). */
    chatVisible: boolean;
    startedAtMs: number | null;
    /** Participants the room can see on the call controls (1 human + agent). */
    participants: Array<{
        id: string;
        label: string;
        kind: 'human' | 'agent' | 'support';
    }>;
};
declare const EMPTY_CALL_STATE: CallInProgressState;
type CallBannerView = {
    visible: boolean;
    /** Short, localisable line for the banner. */
    label: string;
    /** True when the reader can act (mute, leave) on the call. */
    controlsVisible: boolean;
    elapsedSec: number | null;
};
/**
 * Banner for the chat. `controlsVisible` is true in a room (so everyone can see
 * who is on the call) or for the human who owns the call; a passive reader of a
 * PSTN call still sees the banner but gets no controls.
 */
declare function buildCallBanner(state: CallInProgressState | null | undefined, opts?: {
    viewerIsOwner?: boolean;
    nowMs?: number;
}): CallBannerView;
/** True when a message should show the little mic marker. */
declare function isVoiceBubble(message: ChatVoiceMessageFields | null | undefined): boolean;
/** True when an assistant message is a "posted from voice" chat-only message. */
declare function isPostedFromVoice(message: ChatVoiceMessageFields | null | undefined): boolean;
/** Marker text for a chat-only message, or null when it is not one. */
declare function postedFromVoiceMarker(message: ChatVoiceMessageFields | null | undefined): string | null;
/** Speaker label fallback so an unidentified PSTN caller reads sensibly. */
declare function voiceSpeakerLabel(message: ChatVoiceMessageFields | null | undefined): string | null;
type PartialTranscriptEvent = {
    utteranceId: string;
    callSid?: string | null;
    role: 'user' | 'assistant';
    text: string;
    speakerLabel?: string | null;
    /** `partial` streams token by token; `final` replaces the partial in place. */
    kind: 'partial' | 'final';
};
type TranscriptMessage = ChatVoiceMessageFields & {
    pending?: boolean;
};
/**
 * Apply one live transcript event to the message list.
 *
 * The contract the plan pins: a PARTIAL is replaced in place (never appended as
 * a new bubble), and the FINAL replaces the partial for the same `utteranceId`.
 * Dedupe is by `utteranceId`, so the same event arriving twice from the socket
 * (a replica fan-out, a client retry) cannot double-post, and the final arriving
 * twice cannot either.
 */
declare function applyTranscriptEvent<T extends TranscriptMessage>(messages: T[], event: PartialTranscriptEvent): T[];
/**
 * Merge a stored message page with the live transcript. The store is the source
 * of truth for finals (it has the server id); a live bubble for the SAME
 * `utteranceId` is dropped so the reader never sees it twice.
 */
declare function mergeStoredWithLive<T extends TranscriptMessage>(stored: T[], live: T[]): T[];
type StartCallFromRoomCheck = {
    ok: boolean;
    reason?: 'no_room' | 'not_a_member' | 'agent_not_participant' | 'contact_policy';
};
/**
 * Client-side pre-check for starting a call from a room (item 23's `roomId`).
 * The SERVER is authoritative — this only avoids an obviously-doomed call and
 * gives the UI a precise message.
 */
declare function canStartCallFromRoom(input: {
    roomId?: string | null;
    viewerIsMember?: boolean;
    agentIsParticipant?: boolean;
    viewerMayTalkToAgent?: boolean;
}): StartCallFromRoomCheck;
/**
 * `chatVisible` may change mid-call (a client subscribes or leaves). The server
 * refreshes the session; the client should re-render the banner and the
 * "stored vs live" hint, so this returns whether the value actually changed.
 */
declare function applyChatVisibility(state: CallInProgressState, chatVisible: boolean): CallInProgressState;
/** Where a `post_to_chat` message went, for the agent-facing hint. */
declare function deliveredHint(delivered: 'live' | 'stored' | null | undefined): string;

type TurnSenderLineOpts = {
    /** Authenticated viewer user id (maps to youLabel). */
    viewerUserId?: string | null;
    /** Fallback name for the counterpart (1:1 agent/user). */
    contactName?: string | null;
    /** Room participant id → display name. */
    participantNames?: Record<string, string> | null;
    /** Clock used for "today" checks (tests). */
    now?: Date;
    /** Localized role / viewer labels. */
    youLabel?: string | null;
    assistantLabel?: string | null;
    systemLabel?: string | null;
    unknownLabel?: string | null;
    /** Optional localized short month names (index 0 = January). */
    monthNames?: string[] | null;
};
/** Compact local time: `HH:mm`, or `D MMM HH:mm` when not today. */
declare function formatTurnTime(createdAt: string | number | Date | null | undefined, now?: Date, monthNames?: string[] | null): string;
/**
 * Compact selectable meta line: `You · 16:42` / `Alex · 16:42`.
 * Real text (not CSS ::before) so mouse selection copies names + timestamps.
 */
declare function formatTurnSenderLine(turn: Pick<ChatTurn, 'role' | 'senderId' | 'senderName' | 'createdAt'>, opts?: TurnSenderLineOpts): string;

type AvatarValidationStatus = 'pending_admin' | 'rejected' | 'verified';
type ParticipantPresenceV1 = {
    v?: 1;
    vrmUrl?: string | null;
    /** Catalog row id when `vrmUrl` came from anx.inference.avatar-assets. */
    vrmAssetId?: string | null;
    vrmValidationStatus?: AvatarValidationStatus | null;
    /**
     * Selected entry in the agent's multi-picture carousel, remembered per contact
     * alongside the VRM overwrite so reopening a companion shows the picture the
     * user rotated to last. Tolerant: absent means "use the primary picture".
     */
    profilePictureIndex?: number | null;
    gestureManifestUrl?: string | null;
    gestureManifestAssetId?: string | null;
    gestureManifestValidationStatus?: AvatarValidationStatus | null;
    defaultMood?: string | null;
    clothes?: unknown;
    fishVoiceId?: string | null;
    voiceId?: string | null;
    /**
     * Plan Part C1 — agent embodiment profile (vrmUrl, gestureManifestUrl,
     * routines, faces, zen…). Tolerant: absent means "keep current behaviour".
     */
    embodiment?: Record<string, unknown> | null;
    /** Part W — agent-level wake-word config, tolerant / opt-in. */
    wakeWord?: Record<string, unknown> | null;
    settings?: {
        lip_sync_enabled?: boolean;
        status_motions?: unknown;
        routines?: unknown;
    };
};
declare function parseParticipantPresenceV1(raw: unknown): ParticipantPresenceV1 | null;
declare function mergeParticipantPresenceV1(base: ParticipantPresenceV1 | null | undefined, patch: ParticipantPresenceV1 | null | undefined): ParticipantPresenceV1;
declare function createPresenceStore(storageKeyPrefix: string): {
    get: (subjectId: string) => ParticipantPresenceV1 | null;
    set: (subjectId: string, doc: ParticipantPresenceV1) => void;
    clear: (subjectId: string) => void;
};
declare function readPresenceFromProfile(profileLike: unknown): ParticipantPresenceV1 | null;
/** Patch shape for publicProfile / user.profile soft fields. */
declare function writePresenceIntoProfilePatch(doc: ParticipantPresenceV1): {
    presence?: ParticipantPresenceV1;
    vrmUrl?: string;
    avatar3dUrl?: string;
};

type ToolStreamEvent = {
    type: string;
    data?: unknown;
};
declare function normalizeToolRunStatus(raw: unknown, opts?: {
    hasError?: boolean;
    hasResult?: boolean;
}): ChatToolRunStatus;
/** Merge raw stream tool events into callId-keyed runs. */
declare function mergeToolStreamEvents(events: ToolStreamEvent[], seed?: ChatToolRun[]): ChatToolRun[];
/** Rehydrate tool runs from persisted conversation toolCalls rows. */
declare function rehydrateToolRunsFromHistory(toolCalls: Array<Record<string, unknown>> | null | undefined): ChatToolRun[];
declare function patchToolRunStatus(runs: ChatToolRun[], callId: string, patch: Partial<Pick<ChatToolRun, 'status' | 'error' | 'approvalRequired' | 'approvalId' | 'result'>>): ChatToolRun[];

/**
 * Where a tool run sits in the chat timeline.
 *
 * `interactive` and `output` stay on screen after the turn ends and while later
 * plain calls stream. `plain` folds into "N tools called".
 */
type ToolTimelineLane = 'interactive' | 'output' | 'plain';
declare function isNavigationTool(toolName: string | undefined | null): boolean;
declare function classifyToolRun(run: {
    tool?: string;
    status?: string;
    result?: unknown;
    kind?: string;
}): ToolTimelineLane;
declare function partitionTimelineRuns<T extends {
    tool?: string;
    status?: string;
    result?: unknown;
    kind?: string;
}>(runs: readonly T[]): {
    pinned: T[];
    plain: T[];
};

/**
 * Second image on a conversation: who the agent belongs to.
 * The same rule is used by the React list, the React header, and both Vue panels.
 */
type OwnerAttribution = {
    kind: 'user' | 'org' | 'none';
    label: string | null;
    avatarUrl: string | null;
};
declare function parseOwnerAttribution(value: unknown): OwnerAttribution | null;
/**
 * List mark. When the server sent attribution, the listing identity's logo is
 * not used. Older payloads still use that logo when `showListingIdentity` is set.
 */
declare function ownerMarkUrl(input: {
    ownerAttribution?: OwnerAttribution | null;
    listingIdentityLogo?: string | null;
    showListingIdentity?: boolean;
}): string | null;
/**
 * Open-chat header. A global agent and a hidden private picture show nothing.
 * An organisation with no stored logo may use the host's known logo.
 * Without attribution, the host fallback is shown.
 */
declare function resolveOwnerAvatarUrl(input: {
    ownerAttribution?: unknown;
    fallbackUrl?: string | null;
}): string | null;

/**
 * WP9 — Chat chrome helpers ported from inference chat chrome patterns.
 * Pure logic utilities for tier icons, hosting failover, @mentions,
 * activity bar state, FAB badge, and draft persistence.
 */
type ModelTier = 'free' | 'basic' | 'pro' | 'enterprise' | 'custom';
declare function tierIcon(tier: ModelTier | string | undefined): string;
declare function tierSortKey(tier: ModelTier | string | undefined): number;
type ComputeTier = 'very_fast' | 'fast' | 'balanced' | 'heavy' | 'very_heavy';
declare const COMPUTE_TIER_META: Record<ComputeTier, {
    label: string;
    icon: string;
    sortKey: number;
}>;
declare function normalizeComputeTier(raw: unknown): ComputeTier;
declare function computeTierIcon(tier: ComputeTier | string | undefined): string;
declare function computeTierSortKey(tier: ComputeTier | string | undefined): number;
/** Relative $–$$$$$ price level (0 = free/unknown dash, 1–5 = $–$$$$$). */
declare function chatModelPriceLevel(creditsPerMillion: number | null | undefined, scale?: {
    platformCreditsPerMillionInput?: number;
    floorCreditsPerMillionInput?: number;
}): number;
declare function modelPriceSymbols(level: number): string;
type HostingType = 'public_cloud' | 'managed_cloud' | 'private_cloud' | 'edge_processing';
declare const HOSTING_BADGE_LABELS: Record<HostingType, string>;
/**
 * Compact text + full label for a provider data-policy badge. Canonical keys are
 * produced by the region's catalog mapper (`no_logging`, `no_moderation`,
 * `no_training`, `uncensored`, `self_hosted`, `cloud`). Kept next to the hosting
 * labels so the picker and the privacy dashboard share one vocabulary.
 */
declare const DATA_POLICY_BADGE_LABELS: Record<string, {
    short: string;
    label: string;
}>;
/**
 * Given a set of available hosting types, return the best fallback
 * when the preferred type is unavailable.
 */
declare function resolveHostingFallback(preferred: HostingType | undefined, available: HostingType[]): HostingType | null;
type MentionToken = {
    id: string;
    label: string;
    start: number;
    end: number;
};
/**
 * Parse `@[Display Name](id)` tokens from a draft string.
 * Returns ordered mentions and the cleaned text (mentions replaced by `@Display Name`).
 */
declare function parseMentions(text: string): {
    mentions: MentionToken[];
    cleanText: string;
};
type ActivityBarState = {
    unreadTotal: number;
    activeStreams: number;
    pendingApprovals: number;
    hasVoiceCall: boolean;
    activeSubAgents: number;
    backgroundSubAgentCompleted: number;
};
declare function computeActivityBar(panels: Array<{
    unreadCount?: number;
    streaming?: boolean;
    generationInProgress?: boolean;
    activeSubAgentCount?: number;
    backgroundSubAgentCompleted?: boolean;
    pendingApprovals?: number;
}>): ActivityBarState;
declare function fabBadgeCount(activity: ActivityBarState): number;
declare function fabBadgeLabel(count: number): string;
declare function saveDraft(panelId: string, text: string): void;
declare function loadDraft(panelId: string): string;
declare function clearDraft(panelId: string): void;
declare function clearAllDrafts(): void;

/**
 * Plan Part C quick wins — pure derivation helpers for the chat chrome cards.
 *
 * C5 permission summary card, C8 explain-last-action chip, C9 "working on" strip.
 * Kept framework-free so the shapes are unit-testable and shared by React/Vue.
 */
type PermissionSummaryInput = {
    /** Capability ids / names the agent can use. */
    capabilities?: Array<string | {
        id?: string;
        name?: string;
        description?: string;
        category?: string;
    }>;
    /** Tool pack ids the agent is granted. */
    toolPacks?: Array<string | {
        id?: string;
        name?: string;
        description?: string;
    }>;
    /** Outbound audiences (contacts / groups) the agent may reach. */
    outboundAudiences?: Array<string | {
        id?: string;
        name?: string;
        kind?: string;
    }>;
    /** Channels the agent can send on (email, sms…). */
    outboundChannels?: string[];
    /** Free-text approval policy, e.g. 'per_command' | 'auto'. */
    toolApprovalMode?: string | null;
};
type PermissionSummarySection = {
    key: 'capabilities' | 'toolPacks' | 'outboundAudiences' | 'outboundChannels';
    label: string;
    items: string[];
    /** True when the section reads nothing personal (safe to show a stranger). */
    masked: boolean;
};
type PermissionSummary = {
    sections: PermissionSummarySection[];
    approvalMode: string;
    /** Human sentence for the header. */
    headline: string;
    totalItems: number;
};
/** Mask a single outbound audience label so the card is safe to render publicly. */
declare function maskAudience(entry: unknown, index?: number): string;
/**
 * Build a read-only summary of what an agent can do. Outbound audiences are
 * always masked (plan C5: "channels (masked) for users").
 */
declare function buildPermissionSummary(input: PermissionSummaryInput): PermissionSummary;
/** True when a summary has nothing to render. */
declare function permissionSummaryIsEmpty(summary: PermissionSummary): boolean;
type ExplainActionInput = {
    toolName?: string | null;
    /** Why the model chose this (from B4 activity data / reasoning summary). */
    reason?: string | null;
    /** Arguments the tool was called with (already redacted by the host). */
    args?: Record<string, unknown> | null;
    /** Result summary / status. */
    resultSummary?: string | null;
    status?: string | null;
    approvalRequired?: boolean;
};
type ExplainAction = {
    title: string;
    /** Ordered reasons; first is the model's own explanation when present. */
    reasons: string[];
    /** Short argument digest, e.g. "query=…". */
    argSummary: string | null;
    /** A one-line "why" for the chip. */
    why: string;
    needsApproval: boolean;
};
/** Summarise tool args without leaking long values. */
declare function summarizeArgs(args: Record<string, unknown> | null | undefined): string | null;
/**
 * Derive the "why" for the last action from the data the backend provides.
 * Never invents a reason: when none is supplied it says so plainly.
 */
declare function explainLastAction(input: ExplainActionInput): ExplainAction;
/** Minimal tool-run shape the explainer reads (avoids importing chat state). */
type ExplainableToolRun = {
    tool?: string;
    label?: string;
    status?: string;
    args?: Record<string, unknown> | null;
    result?: unknown;
    error?: string | null;
    approvalRequired?: boolean;
    reason?: string | null;
    resultSummary?: string | null;
};
/**
 * Plan Part C8 — build `ExplainActionInput` from a tool run. Tolerant: the
 * reason may live on the run or nested in its result (`reason` / `rationale` /
 * `why`). Never invents a reason; absence yields the honest fallback.
 */
declare function explainInputFromRun(run: ExplainableToolRun): ExplainActionInput;
/** True only when the backend actually supplied a reason or outcome to explain. */
declare function explainHasReason(run: ExplainableToolRun): boolean;
type WorkingOnRunInput = {
    id: string;
    label?: string | null;
    status?: string | null;
    startedAt?: string | null;
    agentName?: string | null;
};
type WorkingOnLedgerInput = {
    id: string;
    summary?: string | null;
    kind?: string | null;
    status?: string | null;
    dueAt?: string | null;
};
type WorkingOnItem = {
    id: string;
    kind: 'run' | 'ledger';
    label: string;
    status: string;
    /** True when the item is waiting on the user rather than the agent. */
    needsUser: boolean;
};
type WorkingOnSummary = {
    items: WorkingOnItem[];
    runCount: number;
    ledgerCount: number;
    /** True while the agent has at least one live run. */
    busy: boolean;
    headline: string;
};
/**
 * Combine active AgentRuns and open ledger items into one "working on" strip.
 * Terminal runs/ledger items (completed, failed, cancelled, closed) are dropped.
 */
declare function buildWorkingOnSummary(input: {
    runs?: WorkingOnRunInput[];
    ledger?: WorkingOnLedgerInput[];
}): WorkingOnSummary;
/** Minimal shape we read off a chat turn (avoids importing chat-core here). */
type TurnLikeForRuns = {
    toolEvents?: Array<{
        id?: string;
        tool?: string;
        label?: string;
        kind?: string;
        status?: string;
        subAgentRunId?: string | null;
        startedAtMs?: number | null;
    }>;
};
/**
 * Derive C9 run inputs from the thread's live tool/sub-agent rows. Tolerant:
 * works with an empty/absent thread and never throws on partial data.
 */
declare function workingOnRunsFromTurns(turns: TurnLikeForRuns[] | null | undefined): WorkingOnRunInput[];

/**
 * Client-side view of the region agent-access decision.
 * The region contract is the source of truth; these fields match AccessDecisionV1.
 */
type FundedModality = 'chat' | 'vision' | 'stt' | 'tts' | 'realtime' | 'image' | 'embedding';
type AgentAccessTarget = {
    kind: 'asset_agent';
    assetId: string;
    agentKey: string;
} | {
    kind: 'virtual_employee';
    veId: string;
};
interface CoverageRow {
    id: string;
    source: 'subscription' | 'byok' | 'proxy_key';
    label: string;
    covers: Partial<Record<FundedModality, boolean>>;
    /** Catalog model keys this row can serve, when the list endpoints return them. */
    modelRefs?: string[];
    disabledReason?: string;
}
interface ByoOptions {
    marginBps: number;
    minPerTurnMillicents: number;
    models: Partial<Record<FundedModality, string>>;
    rows: CoverageRow[];
}
interface ResaleUnitPrice {
    modality: FundedModality;
    unit: string;
    priceMinorPerDisplayUnit: number;
    modelKey: string;
}
interface ResaleOffer {
    marginBps: number;
    minPassMinor: number;
    maxPassMinor?: number;
    passTtlHours: number;
    models: Partial<Record<FundedModality, string>>;
    unitPrices: ResaleUnitPrice[];
    realtimeAvailable: boolean;
    realtimeUnavailableReason?: string;
}
type AccessDecision = {
    mode: 'owner';
} | {
    mode: 'sponsored';
    remainingMillicents: number;
    resetsAt: string;
    allowanceMillicents?: {
        daily?: number;
        weekly?: number;
    };
} | {
    mode: 'caller_required';
    options: {
        byo?: ByoOptions;
        ownerResale?: ResaleOffer;
    };
    reason?: string;
} | {
    mode: 'funded';
    grantId: string;
    funding: 'byo' | 'owner_resale';
    remainingMillicents: number;
} | {
    mode: 'denied';
    reason: string;
};
interface SubscriptionLimitSwitch {
    code: 'SUBSCRIPTION_LIMIT_REACHED';
    failedFunding: 'byo' | 'owner_resale';
    alternateFunding: 'byo' | 'owner_resale';
    message: string;
}
type FundingGatePhase = 'closed' | 'meter' | 'open' | 'switch' | 'denied' | 'login_required';
interface FundingGateState {
    phase: FundingGatePhase;
    decision: AccessDecision | null;
    /** The funding the room is attached to. A limit does not change this on its own. */
    activeFunding: 'owner' | 'sponsor' | 'byo' | 'owner_resale' | null;
    grantId: string | null;
    /** What the user picked in the dialog. Applied only after grant create or pass purchase. */
    selectedFunding: 'byo' | 'owner_resale' | null;
    switchOffer: SubscriptionLimitSwitch | null;
    reason: string | null;
    /** Set when an anonymous guest must sign in. The link and the QR use this URL. */
    loginUrl: string | null;
}

declare function initialFundingGate(): FundingGateState;
/**
 * Apply a region resolve decision. Sponsored stays on the meter.
 * Caller-required opens the gate. Nothing picks a paid mode for the user.
 */
declare function applyAccessDecision(state: FundingGateState, decision: AccessDecision): FundingGateState;
interface TurnFundingFailure {
    httpStatus?: number;
    code?: string;
    kind?: string;
    message?: string;
    loginUrl?: string | null;
    switchOffer?: SubscriptionLimitSwitch | null;
}
/**
 * A 402 or an expired grant re-opens the gate.
 * A subscription limit offers the other mode and leaves the active funding unchanged.
 */
declare function applyTurnFailure(state: FundingGateState, failure: TurnFundingFailure): FundingGateState;
/**
 * Record the user's choice. Does not attach a grant and does not change activeFunding.
 * Switching is refused when the agent does not offer that mode.
 */
declare function selectFunding(state: FundingGateState, funding: 'byo' | 'owner_resale'): FundingGateState;
declare function paidModesOffered(state: FundingGateState): {
    byo: boolean;
    ownerResale: boolean;
};
declare function canSwitchFunding(state: FundingGateState): boolean;

type GuestContinueSurface = 'browser' | 'kiosk';
interface GuestContinueInput {
    outcome: 'chat' | 'login_required';
    loginUrl?: string | null;
    surface: GuestContinueSurface;
}
type GuestContinuePresentation = {
    kind: 'none';
} | {
    kind: 'link';
    url: string;
} | {
    kind: 'qr';
    url: string;
};
/**
 * Shared decision for the end of a free guest chat.
 * A browser shows a link. A kiosk shows a QR code. Both encode the same URL.
 */
declare function guestContinuePresentation(input: GuestContinueInput): GuestContinuePresentation;

/**
 * A row covers a modality when the region marked it, or when its model refs
 * include the model the agent (or the user) selected for that modality.
 * Rows that do not cover stay in the list with a reason.
 */
declare function rowCoversModality(row: CoverageRow, modality: FundedModality, modelKey?: string | null): boolean;
declare function annotateCoverage(rows: CoverageRow[], modality: FundedModality, modelKey?: string | null): Array<CoverageRow & {
    coversModel: boolean;
}>;
declare function coverageByModality(rows: CoverageRow[], models: Partial<Record<FundedModality, string>>): Record<string, {
    covered: number;
    total: number;
}>;

type AccessCommandClient = {
    send: (command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }) => Promise<unknown>;
};
declare class AgentAccessCommandError extends Error {
    readonly code: string;
    readonly httpStatus: number;
    readonly switchOffer: SubscriptionLimitSwitch | null;
    constructor(message: string, code: string, httpStatus: number, switchOffer?: SubscriptionLimitSwitch | null);
}
interface CommandOutcome<T> {
    data: T;
    sca: {
        authRequestId: string | null;
    } | null;
}
declare function unwrapCommand<T>(result: unknown): CommandOutcome<T>;
declare function createAgentAccessClient(client: AccessCommandClient): {
    resolve(target: AgentAccessTarget): Promise<CommandOutcome<AccessDecision>>;
    createGrant(payload: Record<string, unknown>): Promise<CommandOutcome<{
        grantId?: string;
    }>>;
    renewGrant(grantId: string): Promise<CommandOutcome<{
        grantId?: string;
    }>>;
    purchasePass(payload: {
        target: AgentAccessTarget;
        amountMinor: number;
        currency: string;
        buyerWalletId: string;
        idempotencyKey: string;
    }): Promise<CommandOutcome<{
        pass?: {
            _id?: string;
        };
    }>>;
    attachToRoom(roomId: string, grantId: string): Promise<CommandOutcome<{
        roomId?: string;
    }>>;
    coverage(target: AgentAccessTarget): Promise<CoverageRow[]>;
    byokQuick(input: {
        providerId: string;
        apiKey: string;
        scope?: "user" | "org";
        idempotencyKey: string;
        agentModelKey?: string | null;
        regionId?: string;
    }): Promise<{
        step: "register";
        sca: {
            authRequestId: string | null;
        };
        providerId: string;
        models?: undefined;
    } | {
        step: "fee-consent";
        sca: {
            authRequestId: string | null;
        };
        providerId: string;
        models?: undefined;
    } | {
        step: "models.save";
        sca: {
            authRequestId: string | null;
        };
        providerId: string;
        models?: undefined;
    } | {
        step: "saved";
        sca: null;
        providerId: string;
        models: {
            id: string | undefined;
            enabled: boolean;
        }[];
    }>;
};
type AgentAccessClient = ReturnType<typeof createAgentAccessClient>;

/** Millicents to a major-unit string using the currency exponent. EUR exponent 2: 140000 → "1.40". */
declare function formatMillicents(millicents: number, exponent?: number): string;
declare function formatMinor(minor: number, exponent?: number): string;
interface FundingQuickSelectModel {
    visible: boolean;
    blocking: boolean;
    meter: string | null;
    showByo: boolean;
    showResale: boolean;
    switchMessage: string | null;
    marginLabel: string | null;
    modalityGaps: string[];
    resalePrices: Array<{
        modality: string;
        label: string;
    }>;
}
declare function fundingQuickSelectModel(state: FundingGateState, exponent?: number): FundingQuickSelectModel;

/**
 * Compact dual progress-bar model for chat chrome: how full the model's context
 * window is, and how much of the last dispatch the provider served from its
 * prompt cache.
 *
 * Pure and framework-free so every surface (chat-vue2, chat-vue3, chat-react,
 * the portal header pill and the context donut) renders the same numbers — the
 * old `Usage: N tok /M Cost: …` string was duplicated per adapter and drifted,
 * and repeated the cost that the billing popover already shows.
 */
type UsageBarModel = {
    /** Context window fill, 0–100, or null when tokens/window are unknown. */
    contextPct: number | null;
    /** `used / max tok`, or `used tok`, or `—`. */
    contextLabel: string;
    /** Prompt-cache hit rate, 0–100, or null when the provider reported none. */
    cachePct: number | null;
    /** `NN%` or `—`. */
    cacheLabel: string;
    /** True when there is something to render (context or cache). */
    hasAny: boolean;
};
type ContextUsageModel = {
    /** Tokens in the payload last dispatched to the provider. The numerator. */
    usedTokens: number;
    /** The selected model's real context window. The denominator, or null. */
    maxTokens: number | null;
    /** Window fill, 0–100, or null when tokens/window are unknown. */
    pct: number | null;
    /** `used / max tok`, `used tok`, or `—`. */
    label: string;
};
/**
 * The one context-usage reading every chat surface derives.
 *
 * Numerator is the **post-trim size of the last dispatch** (`dispatchedTokens`),
 * falling back to stored size then `tokensUsed`. It is deliberately *not*
 * `tokensUsed`: that is the cumulative billed total for the whole conversation
 * (`conversation-usage-rollup`), so using it as the context numerator is what
 * made the SDK progress bar read 12% while the portal header pill read 93% for
 * the same thread.
 *
 * Denominator is the selected model's real window (`maxContextTokens`).
 * `dispatchBudgetTokens` (a fraction of the window) is a legacy-only fallback
 * for snapshots written before the window field existed.
 *
 * Precedence matches `contextDonutModel` (chat-react) and
 * `ContextDonutOverlay.vue` (portal) so the donut, the pill and the bar never
 * disagree.
 */
declare function contextUsageModel(input: {
    snapshot?: ChatUsageSnapshot['contextSnapshot'] | null;
    tokensUsed?: number | null;
    maxContextTokens?: number | null;
}): ContextUsageModel;
/**
 * Context fill percent from `tokensUsed / maxContextTokens` (clamped 0–100).
 *
 * Kept as a thin primitive for callers that already resolved both numbers;
 * prefer {@link contextUsageModel} when a usage snapshot is available so the
 * dispatch-first numerator is applied.
 */
declare function contextFillPercent(tokensUsed: number | null | undefined, maxContextTokens: number | null | undefined): number | null;
/**
 * Cache-hit percent from a 0–1 ratio. Floored (not rounded) so a 99.9% hit is
 * not shown as a flat "100%", which reads as "this turn was free" — mirrors the
 * inference frontend's `cacheHitPct`.
 */
declare function cacheHitPercent(rate: number | null | undefined): number | null;
declare function formatUsageTokensLabel(tokensUsed: number | null | undefined, maxContextTokens: number | null | undefined): string;
declare function usageBarModel(usage: ChatUsageSnapshot | null | undefined): UsageBarModel;

/**
 * Presence greeting settings — shared by every Nexus client.
 *
 * The backend (`Agent.presenceGreeting`) wakes an agent when its owner comes
 * online after a gap. This module is the framework-agnostic contract the portal
 * (Vue) and the desktop app (React) both use, so the toggle, defaults and
 * validation cannot drift between clients.
 *
 * The setting is optional: `normalizePresenceGreeting` returns `null` when the
 * agent has no block, and `presenceGreetingOrDefaults` returns the UI defaults.
 */
type PresenceGreetingSettings = {
    enabled: boolean;
    /** Minimum hours since the owner was last seen before a greeting is worth it. */
    minGapHours: number;
    /** Hard cap on greetings per agent per day. */
    maxPerDay: number;
    /** Optional conversation ids to greet in; empty means the most recent DM. */
    conversationIds?: string[];
};
declare const PRESENCE_GREETING_DEFAULTS: Readonly<PresenceGreetingSettings>;
declare const PRESENCE_GREETING_MIN_GAP_HOURS_MIN = 0;
declare const PRESENCE_GREETING_MIN_GAP_HOURS_MAX = 720;
declare const PRESENCE_GREETING_MAX_PER_DAY_MIN = 1;
declare const PRESENCE_GREETING_MAX_PER_DAY_MAX = 24;
declare const PRESENCE_GREETING_MAX_CONVERSATIONS = 20;
/**
 * Normalize a persisted/patched block. Returns `null` when the value is absent
 * (the agent has no presence greeting), so callers can keep the field omitted.
 */
declare function normalizePresenceGreeting(raw: unknown): PresenceGreetingSettings | null;
/** The block for a UI form: the persisted value, or the defaults when absent. */
declare function presenceGreetingOrDefaults(raw: unknown): PresenceGreetingSettings;
/** Apply a partial edit to a block, clamped and normalized. */
declare function patchPresenceGreeting(current: unknown, patch: Partial<PresenceGreetingSettings>): PresenceGreetingSettings;
/** One-line summary for a settings row / debug surface. */
declare function presenceGreetingSummary(raw: unknown): string;

declare const DEFAULT_I18N: {
    readonly messageAccepted: "(message accepted)";
    readonly awaitingResponse: "Awaiting response...";
    readonly replyTimedOut: "The reply did not arrive. Try again.";
};
type SendResult = {
    ok: true;
    data?: unknown;
    kind?: string;
} | {
    ok: false;
    kind: 'sca_required' | 'data_access_approval_required' | 'permission_elevation_required' | 'error' | 'insufficient_credits' | 'subscription_inactive' | 'spending_limit' | 'agent_usage_limit';
    authRequestId?: string | null;
    dataAccessApproval?: unknown;
    permissionElevation?: {
        elevationId?: string | null;
        pack?: string | null;
        commandNames?: string[];
        resourceRef?: Record<string, unknown> | null;
        reason?: string | null;
        requiredOnboardingType?: string | null;
        onboardingSatisfied?: boolean;
    };
    message?: string;
    /** Partner soft-fail code, e.g. NO_NEXUS_GRANT. Distinct from `kind`. */
    code?: string;
    retryAfterMs?: number;
    lockedUntil?: string | null;
    error?: Record<string, unknown>;
};
type CommandClient = {
    send: (command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }) => Promise<SendResult | unknown>;
};
type ChatState = {
    panels: PanelState[];
    activePanelIndex: number;
    contacts: ChatContact[];
    rooms: ChatRoomSummary[];
    roomPresence: Record<string, ChatRoomPresence[]>;
    calls: ChatVoiceCallSession[];
    streaming: boolean;
    /** Pending client_tool_request callId (page tools); keep WS open until resume. */
    pausedCallId?: string | null;
    /** Which rail the paused turn is on (`client_tool` | `approval` | `mode_switch`). */
    pendingPauseKind?: 'client_tool' | 'approval' | 'mode_switch' | 'org_context' | null;
    /** Typed card the paused turn renders; `null` when nothing is paused. */
    pendingPause?: PendingPauseCard | null;
    selectedAgentId: string | null;
    conversationId: string | null;
    features: ChatFeatures;
    agentSource: AgentSource;
    transport: ChatTransport;
    aiDisclosureVisible: true;
    messages: Array<{
        id: string;
        role: 'user' | 'assistant' | 'system';
        content: string;
        toolEvents?: ChatToolRun[];
        compaction?: ChatTurn['compaction'];
        usage?: ChatTurn['usage'];
    }>;
    turns: ChatTurn[];
    history?: {
        hasMore: boolean;
        oldest: {
            messageId: string;
            createdAt: string | null;
        } | null;
        /** Newest cached turn — the `after` cursor for the next delta fetch. */
        newest: {
            messageId: string;
            createdAt: string | null;
        } | null;
        /** True while newer turns exist beyond `newest` (a forward page is pending). */
        hasNewer: boolean;
        loading: boolean;
        loadingMore: boolean;
    };
    lastDispatchSkip?: string | null;
    /**
     * Plan §P6c — the framework-free companion slice (mood, phase, reaction beat).
     * Every client renders its avatar from this, so a silent warm `skip` tick or an
     * async mood shift reaches the companion without a new turn. Always present
     * (`INITIAL_COMPANION_STATE` until the first mood-carrying frame arrives).
     */
    companionState: CompanionState;
    /**
     * Commands the app grant refused while loading the chat surface. The host
     * renders a grant banner; the rest of the chat keeps working.
     */
    permissionDenied?: Array<{
        command: string;
        message: string;
    }>;
};
type Listener = (state: ChatState) => void;
/** Prefix relative region paths with gateway base when configured. */
declare function absolutizeAvatarUrl(value: string | null | undefined, publicFilesBaseUrl?: string | null): string | null;
type AiDispatchSummary = {
    responders?: Array<{
        participantType?: string;
        participantId?: string;
    }>;
    skippedReason?: string | null;
};
type SendMessageResult = {
    ok: true;
    aiDispatch?: AiDispatchSummary | null;
    dispatched?: boolean;
    transport?: 'fallback';
    greetingText?: string;
} | {
    ok: false;
    code: string;
    message: string;
    kind?: string;
    localTurnId?: string;
};
type ConversationSummaryTopic = {
    label: string;
    salience: number | null;
    firstSeenAt: string | null;
    lastSeenAt: string | null;
};
type ConversationSummaryTodo = {
    text: string;
    status: 'open' | 'done' | 'dropped';
    dueAt: string | null;
    sourceMessageId: string | null;
};
type ConversationSummaryResult = {
    conversationId: string;
    structuredSummary: {
        topics: ConversationSummaryTopic[];
        todos: ConversationSummaryTodo[];
        updatedAt: string | null;
        sourceCompactionEventId: string | null;
    } | null;
};
/**
 * Host-supplied page tools for the open screen.
 *
 * This is the SDK rail the portal page-agent, the ANX app webview, and partner
 * embeds share. `schemas()` is injected on every chat send as
 * `browserFunctionCalls`; when the model calls one the turn pauses and
 * `execute` runs on the host, then the turn resumes via `resumeClientTool`.
 *
 * `canExecute` must return true for any name `execute` can handle — including
 * tools the model learned mid-turn from `anx.page.understand`
 * (`extraFunctionSchemas`), so those are caught instead of falling through to
 * `hooks.onClientToolRequest`.
 *
 * `pointer` is optional page identity (path, tiny prompt, entity ref) attached
 * to a send only when the caller did not set those fields.
 */
type PageToolSchema = {
    name: string;
    description?: string;
    parameters?: {
        type?: string;
        properties?: Record<string, unknown>;
        required?: string[];
    };
};
type PageToolPointer = {
    path?: string;
    prompt?: string;
    entityRef?: {
        type: string;
        id?: string | null;
        name?: string | null;
        saved?: boolean;
    };
};
type PageToolExecuteContext = {
    /** Conversation the paused turn belongs to, when known. */
    conversationId?: string | null;
};
type PageToolSource = {
    /** Schemas injected on every send (merged with `registerTool`). */
    schemas: () => PageToolSchema[];
    /** True when `execute` can handle `name` (generic, pack, or understood tool). */
    canExecute: (name: string) => boolean;
    /** Run one page tool on the host; the result is sent as the client-tool result. */
    execute: (name: string, args: Record<string, unknown>, context: PageToolExecuteContext) => Promise<unknown> | unknown;
    /**
     * Optional: runs after the result reached region and the turn resumed. Use it
     * for follow-ups that must not race the resume (e.g. a navigate-arrival ping).
     */
    afterResult?: (result: unknown, context: PageToolExecuteContext) => void | Promise<void>;
    /** Optional current-page pointer for path / tiny prompt / entity ref. */
    pointer?: () => PageToolPointer | null | undefined;
};
/**
 * Resolution order for a paused client tool: registered tool (via `registerTool`
 * or `tools`) wins on name, then a page tool the host can execute, then
 * undefined so the caller falls through to `hooks.onClientToolRequest`.
 */
declare function selectClientToolHandler(name: string, registered: Map<string, {
    descriptor: ChatToolDescriptor;
    handler: (args: unknown) => unknown;
}>, pageTools: PageToolSource | null | undefined): ((args: Record<string, unknown>, context: PageToolExecuteContext) => unknown) | undefined;
/**
 * Merge several page-tool sources into one.
 *
 * Earlier sources win on a name collision; execution dispatches to the first
 * source that can handle the tool. `afterResult` runs on every source that
 * provides it (each decides whether the result is relevant), and `pointer`
 * returns the first non-null pointer.
 *
 * Framework-free so the portal (`chat-vue2`), desktop (`chat-react`) and any SDK
 * consumer can merge a host page source with live-surface sources without a
 * second mechanism. The desktop's `chat-react` helper predates this one; new
 * hosts should use this so the merge semantics stay identical.
 */
declare function mergePageToolSources(...sources: Array<PageToolSource | null | undefined>): PageToolSource | null;
type NexusChat = {
    getState: () => ChatState;
    subscribe: (listener: Listener) => () => void;
    /** Get structured summary (topics + todos) for a conversation. */
    getConversationSummary: (conversationId: string) => Promise<ConversationSummaryResult>;
    /**
     * Host page context for later sends. Pass null to clear it.
     * A context brain may call this with the same fields.
     */
    setHostPageContext: (next: HostPageContext | null) => void;
    /**
     * Plan Part C11 — opt-in app route/screen context, mirroring the portal
     * `browserContext` pattern. Structure-only; never carries field values,
     * credentials, or message bodies. Pass null to opt out / clear.
     */
    setAppRouteContext: (next: AppRouteContext | null) => void;
    sendMessage: (text: string, opts?: {
        conversationId?: string;
        contactId?: string;
        roomId?: string;
        attachments?: IoDescriptor[];
        modelOverride?: ChatModelOverride;
        reasoningEffort?: 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh';
        uiLocale?: string;
        /**
         * Caller IANA timezone (e.g. "Europe/Berlin"). Defaults to the host's
         * detected zone (see `detectClientTimezone`); pass an explicit value to
         * override it, or `null` to omit it entirely.
         */
        clientTimezone?: string | null;
        currentPagePath?: string;
        injectedSystemPrompts?: string[];
        /**
         * Host page context. Optional. When `projectId` is set, project-scoped
         * tools use it. A context brain may set the same fields later.
         */
        pageContext?: HostPageContext;
        pageEntityRef?: {
            type: string;
            id?: string | null;
            name?: string | null;
            saved?: boolean;
        };
        pageInstructions?: string;
        pageData?: Record<string, unknown>;
        browserContext?: Record<string, unknown>;
        browserFunctionCalls?: Array<{
            name: string;
            description: string;
            parameters: {
                type: string;
                properties?: Record<string, unknown>;
                required?: string[];
            };
        }>;
        pageFunctionCalls?: string[];
        /**
         * Compact index of discoverable client tools for this turn. Defaults to the
         * registry's discoverable tools; pass `[]` to send none.
         */
        clientToolIndex?: ClientToolIndexEntry[];
        /**
         * Hash of an index already sent this conversation. When the registry is
         * unchanged, the SDK sends this instead of the full index; the server reads
         * it back from its conversation cache. The SDK fills this automatically —
         * pass it only to force a specific server-issued hash.
         */
        clientToolIndexHash?: string;
        /**
         * Structured answer to the open `ask_user_choice` question. When present the
         * server validates it against the stored question and replaces `text`.
         */
        questionAnswer?: QuestionAnswer;
        /**
         * Send on the Nexus command path even when the host fallback flag is set.
         * Used when the session list would show the agent online.
         */
        bypassFallback?: boolean;
        /** Empty thread: ask the agent to greet. Do not show a user turn. */
        conversationOpen?: boolean;
        /**
         * How to deliver this turn when the agent is already generating.
         *
         * `queue` (default) runs it as soon as the live turn settles; `steer`
         * (aka `interrupt`) cooperatively cancels the live generation and runs
         * this message next. The server never drops a message either way — it is
         * already persisted, so the only question is ordering.
         */
        deliveryMode?: MessageDelivery | string | null;
        /**
         * Spoken/channel flag for this turn. When true the server authors a system
         * block asking for concise, spoken-friendly plain text (no markdown, no
         * tables, no code fences). Client-supplied flag, server-authored prompt.
         */
        voiceMode?: boolean;
    }) => Promise<SendMessageResult>;
    /** Compact conversation context via anx.communicate.conversations.compact. */
    compactConversation: (opts: {
        conversationId: string;
        compactPreserveIds?: string[];
    }) => Promise<{
        conversationId: string;
        compacted: boolean;
    }>;
    /** Cancel in-flight generation via anx.communicate.conversations.cancel. */
    cancelConversation: (opts: {
        conversationId: string;
    }) => Promise<{
        cancelled: boolean;
        generationInProgress: boolean;
    }>;
    /**
     * Re-attach to a server-side generation that is still running (page reload,
     * navigating back to the conversation). Replays the in-flight turn from the
     * stream replay buffer, keeps `streaming=true` (so Cancel stays visible) and
     * resolves once the attach settles. Call after history was rehydrated.
     */
    attachLiveGeneration: (opts: {
        conversationId: string;
    }) => Promise<LiveAttachResult>;
    /** Close an attach-owned stream (panel closed). A send-owned stream is left alone. */
    detachLiveGeneration: () => void;
    /**
     * Fold server-side AgentRun state (`anx.inference.workloads.list` with
     * `parentConversationId`) into `run_sub_agent` rows: phase, pending approval,
     * linked chat. Returns true when any row changed.
     */
    applySubAgentRunStates: (runs: SubAgentRunState[]) => boolean;
    /** Same, from a user-inbox `activity` payload (kind `sub_agent`) for the open conversation. */
    applySubAgentActivity: (data: unknown) => boolean;
    /**
     * Plan §P6c — record the presence profile's `defaultMood`, so a companion can
     * restore it after a transient status motion (`thinking` / `running`) instead
     * of falling back to a hardcoded `neutral`.
     */
    setCompanionDefaultMood: (mood: string | null | undefined) => void;
    /**
     * Keep a passive stream subscription while background sub-agents of this
     * conversation are live and no send / live-attach socket is open (null stops).
     * Delivers widget live output, sub-agent approval requests and hands a new
     * parent generation to `onObservedGenerationStart` / `attachLiveGeneration`.
     */
    observeSubAgents: (opts: {
        conversationId: string | null;
    }) => void;
    loadContacts: () => Promise<void>;
    /** Entitled chat catalog via existing `anx.inference.models.available`. */
    listAvailableModels: (input?: {
        agentId?: string;
        category?: string;
        role?: 'owner' | 'orgMember' | 'public';
    }) => Promise<ModelsAvailableCatalog>;
    /**
     * Open an agent contact and bind the panel to its thread. Resolves to the
     * **latest active** conversation for the contact (so the caller resumes the
     * same session the main chat view shows) and only allocates a new one when
     * none exists. Pass `forceNew: true` to always create a fresh thread (the
     * explicit "start a new conversation" affordance).
     */
    openContact: (contactId: string, opts?: {
        title?: string;
        forceNew?: boolean;
    }) => Promise<{
        conversationId: string;
        agentId?: string;
    }>;
    listConversations: ContactThreadApi['listConversations'];
    listMessages: ContactThreadApi['listMessages'];
    archiveConversation: ContactThreadApi['archiveConversation'];
    reopenConversation: ContactThreadApi['reopenConversation'];
    deleteConversation: ContactThreadApi['deleteConversation'];
    openLatest: ContactThreadApi['openLatest'];
    resetConversation: ContactThreadApi['resetConversation'];
    history: ContactThreadApi['history'];
    streamInit: (opts: {
        conversationId?: string;
        contactId?: string;
        roomId?: string;
    }) => Promise<void>;
    /** True while this controller holds an open/connecting conversation WebSocket. */
    hasLiveStream: () => boolean;
    /**
     * Remove local optimistic user rows that never reached the server.
     * Sent rows and server history (no deliveryStatus) are left in place.
     */
    discardLocalUnsentTurns: (turnIds: string[]) => string[];
    listRooms: () => Promise<ChatRoomSummary[]>;
    createRoom: (input: {
        title?: string;
        type?: 'dm' | 'group';
        encryptionMode?: 'server_group_v1' | 'client_v1';
        participants?: Array<{
            type: 'user' | 'agent' | 'virtual_agent' | 'asset_agent';
            id: string;
            role?: string;
            displayName?: string;
            assetAgentKey?: string;
        }>;
        /** AI contacts to add after create (`agent` / `virtual_agent` / `asset_agent`). */
        aiParticipants?: Array<{
            type: 'agent' | 'virtual_agent' | 'asset_agent';
            id: string;
            displayName?: string;
            assetAgentKey?: string;
        }>;
        /** Disappearing-message TTL in seconds; null disables. Default applied by backend when omitted. */
        messageTtlSeconds?: number | null;
    }) => Promise<{
        roomId: string;
    }>;
    updateRoom: (input: {
        roomId: string;
        name?: string | null;
    }) => Promise<{
        roomId: string;
        name: string | null;
        type?: string;
    }>;
    getRoom: (roomId: string) => Promise<ChatRoomDetail>;
    addRoomParticipant: (input: {
        roomId: string;
        participant: {
            type: 'user' | 'agent' | 'virtual_agent' | 'asset_agent';
            id: string;
            role?: string;
            displayName?: string;
            assetAgentKey?: string;
        };
    }) => Promise<unknown>;
    getRoomBillingSummary: (roomId: string) => Promise<Record<string, unknown>>;
    leaveRoom: (input: {
        roomId: string;
        action: ChatRoomLeaveAction;
        newOwnerUserId?: string;
    }) => Promise<{
        ok: boolean;
        left?: boolean;
        archived?: boolean;
        transferredTo?: string;
        roomId?: string;
    }>;
    sendRoomMessage: (roomId: string, text: string) => Promise<unknown>;
    removeRoomParticipant: (input: {
        roomId: string;
        participantId: string;
        participantType?: string;
    }) => Promise<unknown>;
    updateRoomOrchestration: (input: {
        roomId: string;
        /** Flat orchestration fields (matches backend Zod — not nested under `orchestration`). */
        defaultAiResponseMode?: 'mention_only' | 'always';
        maxAgentTurnsLimit?: number;
        maxAiOnlyChainLength?: number;
        maxAutoBurstCreditsCents?: number | null;
        autoChatStyle?: 'efficient' | 'story' | 'mixed';
        roomRules?: string[];
        mentionInfoBubbleDismissed?: boolean;
        /** @deprecated Prefer flat fields; still accepted and flattened. */
        orchestration?: Record<string, unknown>;
    }) => Promise<unknown>;
    createRoomInvite: (input: {
        roomId: string;
        expiresInMs?: number;
        maxUses?: number;
    }) => Promise<{
        inviteCode: string;
        expiresAt?: string;
    }>;
    setRoomRetention: (input: {
        roomId: string;
        messageTtlSeconds: number | null;
    }) => Promise<{
        roomId: string;
        messageTtlSeconds: number | null;
    }>;
    redeemRoomInvite: (input: {
        inviteCode: string;
    }) => Promise<{
        roomId: string;
        joined: boolean;
    }>;
    upgradeRoomEncryption: (input: {
        roomId: string;
        targetMode: string;
    }) => Promise<{
        roomId: string;
        encryptionMode: string;
    }>;
    downgradeRoomEncryption: (input: {
        roomId: string;
        targetMode: string;
        /** Current plaintext room key (required by the server for client_v1 → server_group_v1). */
        plainRoomKey?: string;
    }) => Promise<{
        roomId: string;
        encryptionMode: string;
    }>;
    upsertAiParticipant: (input: {
        roomId: string;
        participantType?: 'agent' | 'virtual_agent';
        participantId?: string;
        modelId?: string | null;
        responseMode?: 'mention_only' | 'always' | null;
        compactBeforeReply?: boolean;
        /** @deprecated Prefer flat participantType/participantId fields matching backend. */
        participant?: {
            type: 'agent' | 'virtual_agent';
            id: string;
            displayName?: string;
            config?: Record<string, unknown>;
        };
    }) => Promise<unknown>;
    updateRoomPresence: (presence: ChatRoomPresence) => void;
    pollWorkload: (workloadId: string, opts?: WorkloadPollOptions) => Promise<Record<string, unknown>>;
    createBrowserCall: (agentId: string, conversationId?: string | null, roomId?: string | null) => Promise<ChatVoiceCallSession>;
    /** Full WebRTC browser call: create → getUserMedia → offer → realtime.call.create → answer. */
    startBrowserCall: (input: {
        agentId: string;
        conversationId?: string | null;
        virtualAgentId?: string | null;
        /** Part D item 29 — start the call from a running group room. */
        roomId?: string | null;
        pageContext?: Record<string, unknown>;
        instructions?: string;
    }) => Promise<ChatVoiceCallSession>;
    createOutboundCall: (input: {
        agentId: string;
        conversationId?: string | null;
        virtualAgentId?: string | null;
        continueConversation?: boolean;
    }) => Promise<ChatVoiceCallSession>;
    prepareInboundCall: (agentId: string) => Promise<ChatVoiceCallSession>;
    getVoiceChannel: (agentId: string) => Promise<Record<string, unknown> | null>;
    getActiveVoiceCall: (agentId: string, virtualAgentId?: string | null) => Promise<Record<string, unknown> | null>;
    createRealtimeCall: (input: {
        agentId: string;
        callSid: string;
        sdp: string;
        conversationId?: string | null;
        virtualAgentId?: string | null;
        pageContext?: Record<string, unknown>;
        instructions?: string;
    }) => Promise<Record<string, unknown>>;
    createLiveSttSession: (input?: {
        bookId?: string;
        modelId?: string;
    }) => Promise<Record<string, unknown>>;
    /** Connect to the live STT WebSocket for streaming transcription. */
    connectLiveSttWebSocket: (params: {
        wsUrl: string;
        token: string;
        onPartial?: (text: string) => void;
        onFinal?: (text: string) => void;
        onError?: (error: string) => void;
        onClosed?: () => void;
    }) => {
        send: (audioFrame: ArrayBuffer | Uint8Array) => void;
        close: () => void;
    };
    appendVoiceEvent: (payload: VoiceBridgeEventPayload & {
        callSid: string;
    }) => Promise<Record<string, unknown>>;
    injectCallText: (input: {
        agentId: string;
        callSid: string;
        text: string;
        conversationId?: string | null;
    }) => Promise<Record<string, unknown>>;
    endVoiceCall: (input: {
        agentId: string;
        callSid: string;
    }) => Promise<boolean>;
    endCall: (input: {
        agentId: string;
        callSid: string;
    }) => Promise<boolean>;
    getVoiceSurface: () => VoiceCallSurface;
    /**
     * Plan Part W2 — idle wake-word surface. `configureWake` installs the agent
     * config + on-device engine; `optInWake` arms listening only while the surface
     * is open and unlocked. A wake can ONLY open the voice session.
     */
    configureWake: (config: WakeWordSurfaceConfig | null | undefined, engine?: WakeWordEngineLike | null) => void;
    getWakeState: () => WakeSurfaceStateSnapshot;
    subscribeWakeState: (listener: (snapshot: WakeSurfaceStateSnapshot) => void) => () => void;
    setWakeAgentId: (agentId: string | null) => void;
    optInWake: () => Promise<boolean>;
    optOutWake: () => void;
    setWakeSurfaceOpen: (open: boolean) => void;
    /** Plan Part W3 — mobile app-lock gate for `requireUnlocked`. */
    setWakeUnlocked: (unlocked: boolean) => void;
    refreshWake: () => Promise<boolean>;
    /** WebRTC remote audio for lip-sync (analysis). */
    subscribeRemotePlaybackStream: (handler: PlaybackStreamHandler) => () => void;
    getRemotePlaybackStream: () => MediaStream | null;
    /** Phase 7d — silence/restore inbound agent audio without ending the call. */
    setRemoteMuted: (muted: boolean) => void;
    /** TTS speak-turn controller with optional lip-sync MediaStream callback. */
    createSpeakTurn: (opts: {
        agentId?: string | null;
        virtualAgentId?: string | null;
        fallbackModelId?: string | null;
        fallbackVoiceId?: string | null;
        fallbackVoiceSampleRef?: {
            bucketId: string;
            objectKey: string;
        } | null;
        fallbackVoiceSampleTranscript?: string | null;
        onPlaybackStream?: (stream: MediaStream | null, audioContext: AudioContext | null) => void;
    }) => SpeakTurnController;
    /**
     * Pre-flight for the Speak button / voice mode: whether a TTS model resolves
     * (contact override or the supplied app-default fallback) without synthesising.
     * Never throws on an unreachable agent (404 degrades to "no override").
     */
    probeSpeakSetup: (opts: {
        agentId?: string | null;
        virtualAgentId?: string | null;
        fallbackModelId?: string | null;
    }) => Promise<SpeakSetupProbe>;
    reattachVoice: (agentId?: string | null) => boolean;
    toggleMute: () => boolean;
    pauseCall: () => void;
    resumeCall: () => void;
    pauseOrResumeCall: () => void;
    /** Region billing signal only (sidecar has empty allowed2faAliases). */
    signalBillingCredits: (availableCents: number | null | undefined) => void;
    approveTool: (opts: {
        approvalId: string;
        callId?: string;
    }) => Promise<boolean>;
    revertTool: (opts: {
        approvalId: string;
        callId?: string;
    }) => Promise<boolean>;
    /** Fire pending schedule_check_back via anx.communicate.check-back.trigger */
    triggerCheckBack: (conversationId: string) => Promise<{
        triggered: true;
        status: 'scheduled' | 'processing' | 'completed' | string;
    }>;
    /**
     * Mark the last use of a precedent in this conversation as not applicable
     * ("Not applicable" on the precedent chip). Sends
     * `anx.inference.decisions.false-positive.mark` with the reason; the server
     * resolves the most recent use in this conversation when no usage id is given.
     */
    markPrecedentNotApplicable: (opts: {
        decisionId: string;
        reason: string;
        usageRefId?: string;
        conversationId?: string;
    }) => Promise<{
        ok: boolean;
        message?: string;
    }>;
    rehydrateTurns: (rows: Array<{
        id?: string;
        role: string;
        content?: string;
        text?: string;
        toolCalls?: Array<Record<string, unknown>>;
        attachments?: IoDescriptor[];
        createdAt?: string | null;
        senderId?: string | null;
        senderName?: string | null;
        /** Plan §P6c — ambient mood carried by the persisted turn (avatar rehydrate). */
        presenceMood?: string | null;
        voiceStyleHint?: string | null;
    }>, opts?: {
        conversationId?: string | null;
        roomId?: string | null;
        detachStream?: boolean;
        history?: {
            hasMore?: boolean;
            oldest?: {
                messageId: string;
                createdAt: string | null;
            } | null;
            newest?: {
                messageId: string;
                createdAt: string | null;
            } | null;
            hasNewer?: boolean;
        };
    }) => void;
    prependTurns: (rows: Array<{
        id?: string;
        role: string;
        content?: string;
        text?: string;
        toolCalls?: Array<Record<string, unknown>>;
        attachments?: IoDescriptor[];
        createdAt?: string | null;
        senderId?: string | null;
        senderName?: string | null;
        /** Plan §P6c — ambient mood carried by the persisted turn (avatar rehydrate). */
        presenceMood?: string | null;
        voiceStyleHint?: string | null;
    }>, opts?: {
        hasMore?: boolean;
        oldest?: {
            messageId: string;
            createdAt: string | null;
        } | null;
    }) => void;
    /**
     * Append a forward delta of turns (id-deduped), skipping any id already in
     * the transcript. Used after rehydrating from the client cache so only the
     * messages the cache did not hold are fetched.
     */
    appendDelta: (rows: Array<{
        id?: string;
        role: string;
        content?: string;
        text?: string;
        toolCalls?: Array<Record<string, unknown>>;
        attachments?: IoDescriptor[];
        createdAt?: string | null;
        senderId?: string | null;
        senderName?: string | null;
        /** Plan §P6c — ambient mood carried by the persisted turn (avatar rehydrate). */
        presenceMood?: string | null;
        voiceStyleHint?: string | null;
    }>, opts?: {
        hasNewer?: boolean;
        newest?: {
            messageId: string;
            createdAt: string | null;
        } | null;
    }) => void;
    /** Apply persisted conversation usage / context snapshot (e.g. from conversations.get). */
    applyUsage: (usage: ChatUsageSnapshot | null | undefined) => void;
    /** Read the cached conversation list (metadata only) for instant render on reload. */
    getCachedConversationList: (opts?: {
        status?: string | null;
    }) => Promise<CachedConversationList | null>;
    /** Persist the conversation list (metadata only) after a list fetch. */
    putCachedConversationList: (list: CachedConversationList, opts?: {
        status?: string | null;
    }) => Promise<void>;
    /** Read a conversation's cached turn skeletons (no bodies) for instant render. */
    getCachedThreadSkeleton: (conversationId: string) => Promise<CachedThreadSkeleton | null>;
    /** Persist a conversation's turn skeletons after a history fetch. */
    putCachedThreadSkeleton: (skeleton: CachedThreadSkeleton) => Promise<void>;
    /** Drop one conversation's cached thread (archive / delete). */
    invalidateConversation: (conversationId: string) => Promise<void>;
    /** Drop every chat cache entry for this identity (logout / identity switch). */
    clearChatCache: () => Promise<void>;
    /** Cache byte usage + budget, for a settings readout. */
    chatCacheStats: () => Promise<ChatCacheStats>;
    /**
     * Open a thread with lazy history: paint the cached turn skeletons instantly
     * (metadata only), then fetch only the newest `historyInitialLimit` turns
     * (or the delta past `newest` when the cache is warm) and persist a fresh
     * skeleton. Agent context is unaffected — this is the client read path.
     */
    loadThreadHistory: (conversationId: string, opts?: {
        limit?: number;
    }) => Promise<{
        fromCache: boolean;
        fetched: number;
    }>;
    /** Load older turns (scroll-up) using the `oldest` cursor. */
    loadOlderHistory: (opts?: {
        conversationId?: string | null;
        limit?: number;
    }) => Promise<boolean>;
    /** Load newer turns via the forward `after` delta cursor. */
    loadNewerHistory: (opts?: {
        conversationId?: string | null;
        limit?: number;
    }) => Promise<boolean>;
    /** Region presign+register upload; returns region fileId as conversation_attachment ref. */
    uploadAttachment: (file: File | Blob | Parameters<typeof uploadAttachment>[1], opts?: UploadAttachmentOpts) => Promise<UploadAttachmentResult>;
    registerTool: (descriptor: ChatToolDescriptor, handler: (args: unknown) => Promise<unknown> | unknown) => void;
    /**
     * Register a client tool in the shared registry. `availability: 'discoverable'`
     * keeps its schema off the wire (only the index rides along) and binds on demand.
     * A blank name or a non-function handler is ignored.
     */
    registerClientTool: (input: {
        name?: string;
        description?: string;
        parameters?: Record<string, unknown>;
        access?: 'read' | 'write';
        availability?: 'pinned' | 'discoverable';
        conceptSlugs?: string[];
        handler: (args: unknown) => Promise<unknown> | unknown;
    }) => void;
    /** Current discoverable client tools as the compact index sent with a message. */
    getClientToolIndex: () => ClientToolIndexEntry[];
    /**
     * Swap the page-tool source for the open screen without rebuilding chat.
     * Pass null to clear it (e.g. when leaving a page that had tools).
     */
    setPageTools: (source: PageToolSource | null) => void;
    /**
     * Resume after `onClientToolRequest`. Sends `anx.communicate.client-tool.result`
     * and streams the continued turn over the conversation WebSocket.
     */
    resumeClientTool: (opts: {
        callId: string;
        result: unknown;
        conversationId?: string;
    }) => Promise<{
        ok: boolean;
        message?: string;
        code?: string;
    }>;
    /**
     * Approve and RUN a `client_tool` pause that required explicit approval (a
     * Plan-mode `write` tool). Unlike the approval card's synthetic
     * `{ ok: true, granted: true }` stub, this resolves the registered/page
     * handler for the paused call and resumes the turn with the handler's REAL
     * result — exactly once. Denial resumes with a `{ approved: false, … }`
     * decision over the same rail.
     *
     * `callId` is optional when only one pause is open (the controller remembers
     * the paused request). Returns `ok: false` with `code: 'NO_CLIENT_TOOL_HANDLER'`
     * when nothing can execute the tool, or `'NO_PAUSED_CLIENT_TOOL'` when no
     * matching pause is remembered.
     */
    approveClientTool: (opts?: {
        callId?: string;
        conversationId?: string;
        approved?: boolean;
        /** Reason surfaced to the model when `approved === false`. */
        reason?: string;
    }) => Promise<{
        ok: boolean;
        ran?: boolean;
        message?: string;
        code?: string;
    }>;
    /**
     * Public alias of the internal pause resolver: run the handler for the paused
     * `client_tool` request and resume with its result. When `result` is supplied
     * the host already ran the handler and only wants the resume (legacy
     * behaviour); otherwise the controller runs it.
     */
    answerClientToolPause: (opts: {
        callId: string;
        result?: unknown;
        conversationId?: string;
    }) => Promise<{
        ok: boolean;
        ran?: boolean;
        message?: string;
        code?: string;
    }>;
    /**
     * Resume an `approval` pause: one click on the preview card. `approved` mints
     * the server-side execution marker and re-runs the gated command; passing
     * `switchToMode: 'agent'` tells the model to continue in Agent mode instead.
     */
    resolveApproval: (opts: {
        callId: string;
        approved: boolean;
        switchToMode?: 'agent' | 'plan' | 'ask';
        conversationId?: string;
    }) => Promise<{
        ok: boolean;
        message?: string;
        code?: string;
    }>;
    /**
     * Resume a `mode_switch` pause. The server applies the switch and emits
     * `mode_changed` (hosts update their chip from that hook, never by
     * re-dispatching `set-chat-mode`).
     */
    resolveModeSwitch: (opts: {
        callId: string;
        approved: boolean;
        to?: 'agent' | 'plan' | 'ask';
        conversationId?: string;
    }) => Promise<{
        ok: boolean;
        message?: string;
        code?: string;
    }>;
    /**
     * Resume an `org_context` pause. Only `decision: 'allow_thread'` is consent,
     * and it applies to this conversation only; `deny` resumes the call as a
     * typed refusal. The server takes the org id from its stored pause, so a host
     * can never consent to an org the agent did not ask about.
     */
    resolveOrgContext: (opts: {
        callId: string;
        decision: 'allow_thread' | 'deny';
        conversationId?: string;
    }) => Promise<{
        ok: boolean;
        message?: string;
        code?: string;
    }>;
    /** Answer the open `ask_user_choice` question (structured, validated server-side). */
    answerQuestion: (opts: {
        questionId: string;
        selectedIds?: string[];
        customText?: string | null;
        explanation?: string | null;
        persist?: PersistChoice | null;
        conversationId?: string;
    }) => Promise<SendMessageResult>;
    /** Typed card the paused turn is showing, or null. */
    getPendingPause: () => PendingPauseCard | null;
    /**
     * Seed the pending-pause rail from a reload (`anx.communicate.conversations.get`
     * `pendingPause`). The stream only sets the card on a live pause, so a host
     * that re-attaches after a refresh restores the same card here — pass null
     * once the resolved card is dismissed. Does not touch a live generation.
     */
    seedPendingPause: (card: PendingPauseCard | null) => void;
    features: ChatFeatures;
    /** Set when this controller may talk to only one virtual employee. */
    lockedAgent: LockedAgent | null;
    /**
     * Resolves after the locked agent conversation is opened or created.
     * Null when `lockedAgent` was not set. Rejects if that open fails.
     */
    whenLockedAgentReady: Promise<{
        conversationId: string;
        created: boolean;
    } | null>;
    streamResolver: StreamEndpointResolver;
};
type CreateNexusChatOptions = {
    client: CommandClient;
    transport?: ChatTransport;
    agentSource?: AgentSource;
    features?: Partial<ChatFeatures>;
    /**
     * Talk only to this virtual employee. Skips the contact directory and rooms,
     * filters conversation lists to that agent, and opens or creates the thread
     * on start. Voice, attachments, approvals, and execution modes stay available.
     */
    lockedAgent?: LockedAgent | null;
    hooks?: ChatHooks;
    i18n?: Record<string, string>;
    logger?: {
        debug?: Function;
        error?: Function;
        warn?: Function;
    };
    /**
     * When the live socket is down, poll messages.list for an assistant row
     * that was not in the pre-send snapshot. Defaults: 500ms × 20.
     */
    replyPoll?: {
        intervalMs?: number;
        maxAttempts?: number;
    };
    /**
     * Region/gateway origin used to absolutize relative `/public-files/...`
     * and `/ai-agents/ve/...` avatar URLs (portal and region are different origins in local/dev).
     */
    publicFilesBaseUrl?: string | null;
    /**
     * OpenAI-like completion used when the host says Nexus is unavailable.
     * The library does not call Nexus commands on that path.
     */
    fallbackTransport?: FallbackChatTransport | null;
    /**
     * Plan Part W2 — on-device wake engine injected by the host (`@nexus/wake-word`
     * or an equivalent). When absent, wake listening stays `off`. A wake can only
     * open the voice session; it never authenticates or approves anything.
     */
    wakeEngine?: WakeWordEngineLike | null;
    /**
     * Plan Part W — fetch a private wake artifact (enrolment wav) by opaque ref.
     * MUST read only device-visible private storage; bytes are never logged.
     */
    wakeArtifactFetcher?: WakeArtifactFetcherLike | null;
    /**
     * Standing client tools registered at create time — same map `registerTool`
     * writes to. Use this when a host cannot call `registerTool` because it does
     * not build the controller (e.g. `NexusChatApp` with a `client` prop).
     */
    tools?: Array<{
        descriptor: ChatToolDescriptor;
        handler: (args: unknown) => Promise<unknown> | unknown;
    }>;
    /**
     * Client tools declared by shape, so a host can register one without building
     * a full descriptor. A `discoverable` entry stays off `browserFunctionCalls`
     * and only its index entry rides along.
     */
    clientTools?: Array<{
        name: string;
        description?: string;
        parameters?: Record<string, unknown>;
        access?: ChatClientToolAccess;
        availability?: 'pinned' | 'discoverable';
        /** Concept slugs linked to this tool; discoverable index entries only. */
        conceptSlugs?: string[];
        handler: (args: unknown) => Promise<unknown> | unknown;
    }>;
    /**
     * Page tools for the open screen (sitemap search, navigation, per-screen
     * instructions). Swappable later with `setPageTools` on a route change.
     */
    pageTools?: PageToolSource | null;
    /**
     * Durable metadata cache for the conversation list + per-thread turn
     * skeletons. Hosts inject IndexedDB / main-process file / AsyncStorage;
     * the default is in-memory. Bodies are never cached — only list metadata
     * and short turn previews.
     */
    cacheAdapter?: ChatCacheAdapter;
    /** Byte budget for the durable cache. Default 100 MB. */
    cacheMaxBytes?: number;
    /**
     * Cache namespace, normally the signed-in user id, so two identities on one
     * device never read each other's list/previews. Defaults to `anon`.
     */
    cacheScope?: string | null;
    /** Initial turns fetched when a thread opens with no cache. Default 20. */
    historyInitialLimit?: number;
    /**
     * Client-side E2E (`client_v1`) room crypto. When set, a room send encrypts
     * the body with the room key and a room read decrypts client-scoped bodies.
     */
    roomCrypto?: RoomCrypto;
};
declare function createNexusChat(opts: CreateNexusChatOptions): NexusChat;

declare function assertAiDisclosureAlwaysOn(state: ChatState): void;

export { AI_DISCLOSURE_REQUIRED, ALL_REASONING_EFFORT_LEVELS, type AccessCommandClient, type AccessDecision, type ActivityBarState, type ActivityConnectionStatus, type ActivityEvent, type ActivityEventData, type ActivitySubscribeOptions, type AgentAccessClient, AgentAccessCommandError, type AgentAccessTarget, type AgentRunOrigin, type AgentRunPlan, type AgentRunPlanStep, type AgentRunStatus, type AgentRunSummary, type AgentRunTask, type AgentRunTaskStatus, type AgentSource, type AiDispatchSummary, type AppRouteContext, type AudioModalityFilter, type AudioModalityTransport, type AudioModelListItem, type AudioModelsResult, type AvailableChatModel, type AvatarValidationStatus, BrowserCallRuntime, type BrowserCallRuntimeOptions, BrowserCallSession, CHAT_CACHE_KEY_PREFIX, CHAT_COMMAND_CAPABILITIES, CHAT_CONVERSATION_ATTACHMENT_TTL_MS, COMPUTE_TIER_META, CONTACT_BANNED_CODE, CONVERSATIONS_LIST_ACCEPTS_VIRTUAL_EMPLOYEE_ID, CRM_LEAD_EDITABLE_FIELDS, type CachedConversationList, type CachedConversationListItem, type CachedThreadSkeleton, type CachedTurnSkeleton, type CallBannerView, type CallInProgressState, type ChatAttachmentEncryptionTier, type ChatAttachmentFileLike, type ChatAttachmentReject, type ChatAttachmentRejectReason, type ChatAttachmentRetentionPolicy, type ChatBillingIssueCode, type ChatBillingIssueState, type ChatCacheAdapter, type ChatCacheKeyParts, type ChatCacheStats, ChatCacheStore, type ChatCacheStoreOptions, type ChatClientToolAccess, type ChatCommandCapability, type ChatContact, type ChatContextSnapshot, type ChatCreditsState, type ChatDeliveryStatus, type ChatExecutionMode, type ChatFeatures, type ChatFileDestination, type ChatFileUploadOpts, type ChatHooks, type ChatModeChangedEvent, type ChatModelOverride, type ChatPickerModelFields, type ChatPromptForwarder, type ChatPromptRequest, type ChatPromptTarget, type ChatRoomDetail, type ChatRoomLeaveAction, type ChatRoomOrchestration, type ChatRoomParticipant, type ChatRoomParticipantAiConfig, type ChatRoomPresence, type ChatRoomSummary, type ChatSendOutcomeCode, type ChatSessionSummary, type ChatSpendLimitsState, type ChatState, type ChatThrottleState, type ChatToolDescriptor, type ChatToolRun, type ChatToolRunStatus, type ChatTransport, type ChatTurn, type ChatUsageSnapshot, type ChatVoiceCallSession, type ChatVoiceMessageFields, type ClientToolAccess, type ClientToolFunctionSchema, type ClientToolIndexEntry, type ClientToolRegistration, ClientToolRegistry, type CommandClient, type CommandClientLike, type CommandOutcome, type CompanionPhase, type CompanionReactionBeat, type CompanionState, type ComputeTier, type ContactThreadApi, type ContactThreadIndexEntry, type ContactTtsView, type ContactVoiceSampleRef, type ContextUsageModel, type ConversationHistoryItem, type ConversationListMode, type ConversationRole, type ConversationRow, type ConversationSummaryResult, type ConversationSummaryTodo, type ConversationSummaryTopic, type CoverageRow, type CreateNexusChatOptions, type CrmLeadEditableField, type CrmLeadSurfaceOptions, type CrmLeadSurfaceSnapshot, DATA_POLICY_BADGE_LABELS, DEFAULT_CHAT_CACHE_MAX_BYTES, DEFAULT_FEATURES, DEFAULT_I18N, DEFAULT_SPEECH_CHUNKING_CONFIG, type DataAccessApprovalInfo, type DictationCaptureDecision, type DictationCaptureInput, DictationFailure, type DictationFailureCode, type DictationRail, EMPTY_CALL_STATE, ElevationPromptTracker, type ExplainAction, type ExplainActionInput, type ExplainableToolRun, type FallbackChatCard, type FallbackChatCompletion, type FallbackChatMessage, type FallbackChatRequest, type FallbackChatTransport, type FundedModality, type FundingGatePhase, type FundingGateState, type FundingQuickSelectModel, type GuestContinueInput, type GuestContinuePresentation, type GuestContinueSurface, HOSTING_BADGE_LABELS, type HostPageContext, type HostingType, INITIAL_COMPANION_STATE, type IoDescriptor, LIVE_ATTACH_IDLE_CHECK_MS, LOCKED_AGENT_SEND_CONVERSATION, LOCKED_AGENT_SEND_ROOM, LOCKED_AGENT_SEND_UNKNOWN, type LiveAttachOutcome, type LiveAttachResult, LiveAttachSession, type LiveSttSession, type LiveSttSocket, type LockedAgent, MAX_CHAT_ATTACHMENTS_PER_MESSAGE, MAX_CHAT_ATTACHMENT_BYTES, MIN_CAPTURE_MS, type MediaCarouselImage, MemoryChatCacheAdapter, type MentionToken, type MergeableConversationRow, type MessageDelivery, type ModeTransitionController, type ModeTransitionListener, type ModeTransitionOptions, type ModeTransitionPhase, type ModeTransitionState, type ModelTier, type ModelsAvailableCatalog, NON_CHAT_AGENT_CAPABILITIES, NON_CHAT_AGENT_CATEGORIES, type NexusChat, OUTGOING_QUEUE_METRIC, OUTGOING_QUEUE_OUTCOMES, type OutgoingFlushSendResult, type OutgoingHold, type OutgoingQueueMetrics, type OutgoingQueueOutcome, type OutgoingQueuedMessage, type OutgoingSendQueue, type OwnerAttribution, PRECEDENT_NOT_APPLICABLE_DEFAULT_REASON, PRESENCE_GREETING_DEFAULTS, PRESENCE_GREETING_MAX_CONVERSATIONS, PRESENCE_GREETING_MAX_PER_DAY_MAX, PRESENCE_GREETING_MAX_PER_DAY_MIN, PRESENCE_GREETING_MIN_GAP_HOURS_MAX, PRESENCE_GREETING_MIN_GAP_HOURS_MIN, type PageToolExecuteContext, type PageToolPointer, type PageToolSchema, type PageToolSource, type PanelState, type PartialTranscriptEvent, type ParticipantPresenceV1, type PendingApprovalCard, type PendingClientToolCard, type PendingModeSwitchCard, type PendingOrgContextCard, type PendingPauseCard, type PendingPauseKind, type PermissionElevationInfo, type PermissionSummary, type PermissionSummaryInput, type PermissionSummarySection, type PersistChoice, type PersistScope, type PlanCard, type PlanCardStatus, type PlanPointer, type PlanTodoItem, type PlanTodoStatus, type PrecedentUse, type PresenceGreetingSettings, type PresentFileItem, type QuestionAnswer, type ReasoningEffortLevel, type RoomCrypto, type RoomCryptoClient, type RoomCryptoStore, SCHEDULE_CHECK_BACK_TOOL_NAME, SPEAK_NEEDS_SETUP_MESSAGE, SURFACE_DISCARD_TOOL, SURFACE_LIST_TOOL, SURFACE_SAVE_TOOL, type ScheduleCheckBackResult, type SendMessageResult, type SendResult, type SessionListPresence, type SpeakSetupProbe, type SpeakTurnController, type SpeakTurnPhase, type SpeakTurnState, type SpeechChunk, type SpeechChunkKind, type SpeechChunkingConfig, type SpeechCutRule, type StartCallFromRoomCheck, type StoredDeviceKey, StreamEndpointResolver, type StreamEvent, type SttCreateResult, type SttGetResult, type SttPollOptions, type SubAgentFinalStatus, SubAgentObserver, type SubAgentPendingApproval, type SubAgentPhase, type SubAgentRunState, SubAgentSeqTracker, type SubAgentStripItem, type SubscriptionLimitSwitch, type SurfaceBinding, type SurfacePageToolSource, type SurfaceSaveResult, type SurfaceToolSchema, type ToolCallNameParts, type ToolRunRowModel, type ToolTimelineLane, type TranscriptMessage, type TtsPlaybackResult, type TtsVoiceListItem, type TtsVoicePickerOption, type TtsVoicesListResult, type TurnSenderLineOpts, UNTITLED_CONVERSATION_LABEL, type UploadAttachmentClient, type UploadAttachmentFile, type UploadAttachmentOpts, type UploadAttachmentResult, type UploadProgressEvent, type UsageBarModel, type UserChoiceOption, type UserChoiceQuestion, type UserChoiceQuestionOption, type UserChoiceQuestionStatus, type UserChoiceQuestionTarget, VOICE_MEMORY_TTL_MS, type VoiceActivityEvent, type VoiceActivityListener, type VoiceActivitySource, type VoiceActivityState, VoiceActivityStore, type VoiceBridgeEventPayload, type VoiceCallSurface, type VoiceChunkState, type VoiceLayoutMode, type VoiceMessageModality, type VoiceModeState, type WakeArtifactFetcherLike, type WakeController, type WakeControllerDeps, type WakeDetectionLike, type WakeSurfaceState, type WakeSurfaceStateSnapshot, type WakeVoiceOpenRequest, type WakeWordEngineLike, type WakeWordSurfaceConfig, type WorkingOnItem, type WorkingOnLedgerInput, type WorkingOnRunInput, type WorkingOnSummary, type WorkloadPollOptions, absolutizeAvatarUrl, activeSubAgentCountFromTurns, annotateCoverage, appRouteToBrowserContext, applyAccessDecision, applyChatVisibility, applyCompanionMood, applyPanelAvatarOnContactSwitch, applySessionSummaryToPanel, applyStreamEventToTurns, applySubAgentRunStatesToTurns, applyTranscriptEvent, applyTurnFailure, applyTurnsToCompanionState, assertAiDisclosureAlwaysOn, assistantFromFallbackCompletion, buildCallBanner, buildChatModelOverride, buildContactThreadIndex, buildCrmLeadSurfaceBinding, buildPermissionSummary, buildQuestionAnswer, buildStorageExplorerUrl, buildSurfacePageTools, buildThreadSkeleton, buildWorkingOnSummary, cacheHitPercent, canStartCallFromRoom, canSwitchFunding, cancelAgentRun, changedCrmLeadFields, chatCacheListKey, chatCacheThreadKey, chatCommandsFor, chatContactIdentityKeys, chatContactsAreSameIdentity, chatModelPriceLevel, chatPromptToPrefillMessage, checkBackProgress, checkBackRemainingMs, checkBackWakeAtMs, classifyChatBillingIssue, classifyToolRun, clearAllDrafts, clearContactTts, clearDraft, clearSurfaceBinding, clientToolAccessOf, clientToolAvailabilityOf, collapseRepeatedToolRows, collectFilesFromClipboard, collectFilesFromDataTransfer, collectSubAgentRuns, computeActivityBar, computeTierIcon, computeTierSortKey, connectLiveSttWebSocket, contactTtsNeedsSetup, contextFillPercent, contextUsageModel, conversationAttachmentDescriptor, conversationBelongsToContact, conversationHighlightsAgent, conversationIdFromRow, conversationPartnerNameOf, coverageByModality, createAgentAccessClient, createAndPollStt, createAndPollTts, createContactThreadApi, createLiveSttSession, createNexusChat, createOutgoingQueueMetrics, createOutgoingSendQueue, createPresenceStore, createRoomCrypto, createSpeakTurnController, createSttJob, createVoiceApi, createVoiceModeState, createWakeController, createWebRoomCryptoStore, dataAccessApprovalInfoFrom, dataTransferHasFiles, decideDictationCapture, decryptRoomPayload, deliveredHint, destroyBrowserRealtimeCallRuntime, detectClientTimezone, dictationFailureMessage, discardableUnsentTurnIds, displayToolCallName, encryptRoomPayload, ensureNamedFile, explainHasReason, explainInputFromRun, explainLastAction, extFromMime, fabBadgeCount, fabBadgeLabel, fallbackMessagesFromTurns, fallbackTransportSelected, fileIdFromStorageExplorerUrl, filterConversationsForLockedAgent, filterSttModelsForPicker, findChatContact, findSttModel, flushOutgoingMessages, formatCatalogModelLabel, formatCheckBackCountdown, formatMillicents, formatMinor, formatModeTransitionCountdown, formatToolResultText, formatTurnSenderLine, formatTurnTime, formatUsageTokensLabel, forwardChatPrompt, fundingQuickSelectModel, getAgentRun, getAgentRunPlan, getBrowserRealtimeCallRuntime, getContactTts, getSttJobResult, getSurfaceBinding, guestContinuePresentation, hasChatPromptForwarder, hashContent, historyForContact, humanAgentLabel, indexChatContactsById, inferSupportsReasoning, initialFundingGate, isActiveSubAgentStripStatus, isBrowserRealtimeCallConnected, isChatAgentPickerModel, isChatBillingIssueCode, isCheckBackAlreadyCompletedError, isCheckBackInProgressError, isCheckBackNoPendingError, isCheckBackOverdue, isCheckBackTriggerSettledError, isCheckBackWaiting, isDataAccessApprovalResult, isDiscardableUnsentUserTurn, isEmptyAssistantTurn, isGenerationStartStreamEvent, isGrantFailureCode, isIndexedClientTool, isNavigationTool, isObservedEventType, isPostedFromVoice, isResumeInFlight, isRetryableOutgoingFailure, isScheduleCheckBackTool, isSubAgentApprovalEvent, isToolOnlyPlaceholderText, isUnreachableLabel, isUploadAbortError, isVoiceBubble, isWorkloadResultApiPath, lastSentenceBoundary, latestUnsentUserTurnId, linkConversationAttachments, linkConversationWorkspaceItem, listAgentRunTasks, listAgentRuns, listAudioModels, listAudioModelsWithDefault, listAvailableChatModels, listSurfaceBindings, listTtsVoices, loadDraft, localClientToolIndexFingerprint, lockedAgentVisibleName, looksLikeImageFile, looksLikeInternalId, mapAgentRunRow, mapAvailableChatModels, mapConversationListItem, maskAudience, mergeContactAvatarUrl, mergeConversationLists, mergePageToolSources, mergeParticipantPresenceV1, mergeSessionRowWithListItem, mergeStoredWithLive, mergeToolStreamEvents, messageAgentRun, micFailureCode, micFailureMessage, modeLabel, modelHasSttCapability, modelPriceSymbols, modelSupportsSttStream, modelSupportsToolCalling, moodFromTurns, nextSpeechChunk, normalizeAppRouteContext, normalizeClientToolAccess, normalizeComputeTier, normalizeFallbackCards, normalizeHostPageContext, normalizePendingPauseKind, normalizePendingResumeDecision, normalizePlanTodoStatus, normalizePresenceGreeting, normalizeToolRunStatus, outgoingQueueBannerText, outgoingThreadKey, ownerMarkUrl, paidModesOffered, parseHighlightAgentId, parseLockedAgent, parseMediaAudioUrl, parseMediaImages, parseMediaWorkloadId, parseMentions, parseModeChangedEvent, parseOwnerAttribution, parseParticipantPresenceV1, parsePendingApprovalCard, parsePendingClientToolCard, parsePendingModeSwitchCard, parsePendingPauseCard, parsePlanCard, parsePlanPointer, parsePlanTodos, parsePrecedentUse, parsePresentFileItem, parsePresentFileItems, parseScheduleCheckBackResult, parseStreamMessage, parseUserChoiceOptions, parseUserChoiceQuestion, parseWorkloadMediaImages, partitionChatAttachmentFiles, partitionTimelineRuns, patchPresenceGreeting, patchToolRunStatus, pauseAgentRun, pendingReactionBeat, permissionElevationInfoFromEvent, permissionSummaryIsEmpty, phaseFromPanel, pickLatestOpenConversation, planProgressLabel, playAudioUrl, pollSttJob, pollWorkload, postedFromVoiceMarker, presenceGreetingOrDefaults, presenceGreetingSummary, presentFileKind, presentToolRunRow, probeSpeakSetup, questionAnswerIsActionable, readMoodFields, readPresenceFromProfile, recognitionFailureCode, reduceReachLatch, registerChatPromptForwarder, registerSurfaceBinding, rehydrateToolRunsFromHistory, resetChatPromptForwarderForTests, resetSurfaceBindingsForTests, resolveClientToolEntry, resolveConversationAvatarUrl, resolveConversationLabel, resolveConversationListMode, resolveDisplayAvatar, resolveHostingFallback, resolveOwnerAvatarUrl, resolvePlaybackSinks, resolvePromptTarget, resolveReasoningEffortLevels, restoreCompanionMood, resumeAgentRun, rowCoversModality, saveDraft, selectClientToolHandler, selectFunding, selectPromotedCheckBackRun, sessionBadgeFieldsFromSummary, sessionErrorAfterFailure, sessionListPresence, setAudioOutputSinkProvider, setCompanionDefaultMood, setCompanionPhase, setContactTts, shouldAutoFlushOutgoing, shouldDropReplayedStreamEvent, shouldHoldOutgoingForNexus, snapshotChatFiles, speakText, splitSpeechChunks, storageConsolePrefix, subAgentPhaseForRunStatus, subscribeConversationActivity, subscribeSurfaceBindings, summarizeArgs, summarizePlanTodos, surfaceBindingContextNote, threadEmptyLabel, tierIcon, tierSortKey, toConsoleStorageExplorerUrl, transcribeOrNull, transcriptionFailureCode, transcriptionFailureMessage, ttsVoicesForPicker, unreachableLabelVisible, unwrapCommand, unwrapRoomKeyForDevice, updateAgentRunTask, updateSurfaceBinding, uploadAttachment, uploadOptsForChatFileDestination, usableAvatarUrl, usageBarModel, useModeTransition, userChoiceQuestionIsExpired, visibleSubAgentStripRuns, voiceActivityStore, voiceSpeakerLabel, waitForIceGatheringComplete, workingOnRunsFromTurns, workloadResultPathsNeedFileUrl, wrapRoomKeyForDevice, writePresenceIntoProfilePatch };
