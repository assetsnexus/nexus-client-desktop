import { MetricsStore, SeriesPoint } from '@nexus/live-metrics';

/** Shared types for the headless asset-control client. */
type CommandResult = {
    ok: boolean;
    responseCode: number;
    responseObject: unknown;
    message?: string;
    code?: string;
};
/** Region command sender (desktop: bridge.sendCommand; web: fetch /command). */
type CommandSender = (command: string, payload?: Record<string, unknown>) => Promise<CommandResult>;
/** Edge HTTP fetch (asset node allows any origin). */
type EdgeFetchResult = {
    ok: boolean;
    status: number;
    data: unknown;
    error?: string;
};
type EdgeFetch = (url: string, init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
}) => Promise<EdgeFetchResult>;
/** Minimal WebSocket surface (injectable for tests). */
type SocketLike = {
    send(data: string): void;
    close(): void;
    onMessage(handler: (data: string) => void): void;
    onOpen(handler: () => void): void;
    onClose(handler: () => void): void;
};
type SocketFactory = (url: string) => SocketLike;
type RouteErrorKind = 'timeout' | 'network' | 'cert' | 'http' | 'auth' | 'mixed-content';
type RouteCandidate = {
    id: string;
    url?: string;
    routeType?: string;
    route_type?: string;
    kind?: string;
    latency?: number;
    reachable?: boolean;
    role?: string;
    isCurrent?: boolean;
    state?: string;
    priorityWeight?: number;
    protocol?: string;
    transport?: string;
    /** User preference: false disables the route for selection. */
    enabled?: boolean;
    errorKind?: RouteErrorKind;
    errorMessage?: string;
    [key: string]: unknown;
};
type RoutingMode = 'auto' | 'p2p' | 'proxy';
type CertChallenge = {
    host: string;
    subject: string;
    issuer: string;
    validFrom: string;
    validTo: string;
    fingerprintSha256: string;
    reason: 'self-signed' | 'authority-invalid' | 'name-mismatch' | 'expired';
};
type SessionPhase = 'idle' | 'auth' | 'connecting' | 'live' | 'reconnecting' | 'error';
/** Sub-step of the connect flow, for a dialing-style progress UI. */
type ConnectStep = 'idle' | 'discovering' | 'token' | 'session' | 'waiting' | 'connected';
type SessionSnapshot = {
    phase: SessionPhase;
    assetId: string;
    authMode: 'owner' | 'contract' | 'job';
    route: RouteCandidate | null;
    routes: RouteCandidate[];
    cert: CertChallenge | null;
    error: {
        code: string;
        message: string;
    } | null;
    startedAt: number | null;
    lastFrameAt: number | null;
    sessionId: string | null;
    baseUrl: string | null;
    mode: 'control' | 'view';
    banner: string | null;
    routingMode: RoutingMode;
    /** routeId -> enabled (false disables selection). */
    routeSettings: Record<string, boolean>;
    /** Current connect sub-step (dialing-style progress). */
    connectStep: ConnectStep;
};
type AssetInstanceLike = {
    _id?: string;
    id?: string;
    name?: string;
    blueprintId?: string;
    status?: string;
    registrationStatus?: string;
    hosting?: {
        mode?: string;
        registryId?: string;
    };
    runtimeState?: {
        activeSide?: string;
        edgeLastHeartbeatAt?: number | string | null;
        twinLastHeartbeatAt?: number | string | null;
    };
    primaryRegistryId?: string;
    config?: Record<string, unknown>;
    clonedConfigs?: Record<string, unknown>;
    endpointUrls?: unknown[];
    metadata?: Record<string, unknown>;
    [key: string]: unknown;
};
type ControlAction = {
    id: string;
    key?: string;
    label?: string;
    name?: string;
    type?: string;
    kind?: string;
    requiredCap?: string;
    group?: string;
    [key: string]: unknown;
};
type OperationMode = {
    id: string;
    name?: string;
    actions?: Record<string, unknown>;
    [key: string]: unknown;
};
type ControlCatalog = {
    actions: ControlAction[];
    operationModes: OperationMode[];
    defaultModeId: string;
    controllerMappings: Record<string, unknown>;
    remoteControl: Record<string, unknown>;
    supportedInterfaces: string[];
    source: string;
};
type ControlEvent = {
    interfaceType: string;
    control: string;
    value: number;
    sessionId?: string;
    source?: string;
    controllerId?: string;
    padIndex?: number;
};
type CameraEntry = {
    cameraId: string;
    label?: string;
    enabled?: boolean;
    streamActive?: boolean;
    hardwareOnline?: boolean;
    codec?: string | null;
    fps?: number | null;
    ptz?: {
        pan?: boolean;
        tilt?: boolean;
        zoom?: boolean;
    } | null;
    [key: string]: unknown;
};

/** Per-asset session cache (localStorage when available, memory otherwise). */
type SessionRecord = {
    assetId: string;
    baseUrl: string;
    sessionId: string;
    mode: 'control' | 'view';
    savedAt: number;
    routingMode?: 'auto' | 'p2p' | 'proxy';
    routeSettings?: Record<string, boolean>;
};
type SessionCache = {
    save(assetId: string, record: SessionRecord): void;
    load(assetId: string): SessionRecord | null;
    clear(assetId: string): void;
};
declare function createSessionCache(): SessionCache;

type AssetSessionOptions = {
    assetId: string;
    /** Region command sender (desktop: bridge.sendCommand; web: fetch /command). */
    sendCommand: CommandSender;
    /** Edge HTTP fetch (asset node allows any origin). */
    fetchJson: EdgeFetch;
    /** Open a WebSocket (metrics/control). */
    openSocket: SocketFactory;
    /** Explicit edge base URL (skips discovery). */
    edgeUrl?: string;
    /** Session cache (localStorage / memory). */
    cache?: SessionCache;
    now?: () => number;
};
type AssetSession = {
    getSnapshot(): SessionSnapshot;
    subscribe(listener: (snap: SessionSnapshot) => void): () => void;
    connect(): Promise<void>;
    disconnect(): Promise<void>;
    /** Disconnect and connect again (e.g. after pinning a different route). */
    reconnect(): Promise<void>;
    resume(): Promise<boolean>;
    invoke(actionId: string, value?: number, steps?: unknown[]): Promise<CommandResult>;
    publishEvents(events: ControlEvent[]): Promise<CommandResult>;
    getCatalog(): Promise<ControlCatalog>;
    getCameras(): Promise<CameraEntry[]>;
    getMjpegUrl(cameraId: string, opts?: {
        fps?: number;
        maxWidth?: number;
    }): string | null;
    /** Drive a camera's hardware PTZ (pan/tilt/zoom). */
    ptz(cameraId: string, patch: {
        pan?: number;
        tilt?: number;
        zoom?: number;
    }): Promise<boolean>;
    getMetricsSocketUrl(): string | null;
    getControlSocketUrl(): string | null;
    getBaseUrl(): string | null;
    getSessionId(): string | null;
    /** Override the edge base URL (skips discovery). */
    setEdgeUrl(url: string | null): void;
    /** Routing preference: auto (best), p2p (direct edge), proxy (registry relay). */
    setRoutingMode(mode: RoutingMode): void;
    /** Enable/disable a route for selection (persisted). */
    setRouteEnabled(routeId: string, enabled: boolean): void;
    /** Re-probe all routes. */
    refreshRoutes(): Promise<void>;
    /** Live/control sessions on the asset node (edge `anx.asset.streams.sessions.list`). */
    listSessions(): Promise<Array<Record<string, unknown>>>;
};
/** Collect HTTP(S) edge URLs advertised on the instance. */
declare function collectEdgeUrls(instance: AssetInstanceLike | null): string[];
declare function createAssetSession(options: AssetSessionOptions): AssetSession;

/**
 * Keyboard input source.
 *
 * Sends raw keyboard events (`interfaceType: 'keyboard'`, `control: 'KeyW'`,
 * `value: 1|0`). The asset node's mapping engine maps them to actions
 * (`KeyW -> forward -> mqtt:forward`), exactly like the portal.
 */
type KeyboardSource = {
    start(): void;
    stop(): void;
    /** True while any mapped key is held. */
    isActive(): boolean;
};
type KeyboardSourceOptions = {
    /** Element to listen on (defaults to window). */
    target?: EventTarget | null;
    /** Called for each keydown/keyup. */
    onEvent: (event: ControlEvent) => void;
    /** Keys to capture (defaults to the WASD/arrow/action set). */
    keys?: string[];
};
declare const DEFAULT_KEYBOARD_KEYS: string[];
declare function createKeyboardSource(options: KeyboardSourceOptions): KeyboardSource;

/** USB / Bluetooth gamepad input source (Gamepad API). */
type GamepadSource = {
    start(): void;
    stop(): void;
    /** Number of connected pads seen on the last poll. */
    count(): number;
};
type GamepadSourceOptions = {
    onEvent: (event: ControlEvent) => void;
    /** Axis deadzone (default 0.12). */
    deadzone?: number;
    /** Poll rate in Hz (default 60). */
    hz?: number;
};
declare function createGamepadSource(options: GamepadSourceOptions): GamepadSource;

/**
 * Virtual on-screen controller.
 *
 * The browser cannot inject a fake device into `navigator.getGamepads()`, so the
 * virtual pad emits the same raw events a physical pad would. By default it
 * emits **keyboard** events (the `keyboard_wasd` preset), which the asset node's
 * mapping engine already understands for every blueprint. A `controller` mode
 * emits `generic_controller` axis/button events for blueprints that map them.
 */
type VirtualPadMode = 'keyboard' | 'controller';
type VirtualPadState = {
    /** Left stick: x = turn, y = forward (up = +1). */
    left: {
        x: number;
        y: number;
    };
    /** Right stick: x = camera pan, y = camera tilt. */
    right: {
        x: number;
        y: number;
    };
    /** Button id -> pressed. */
    buttons: Record<string, boolean>;
};
type VirtualControllerDefinition = {
    id: 'virtual-generic' | 'virtual-robot' | 'virtual-camera';
    name: string;
    mode: VirtualPadMode;
    /** Keyboard bindings for the keyboard mode. */
    keys: {
        forward: string;
        backward: string;
        turnLeft: string;
        turnRight: string;
        cameraLeft: string;
        cameraRight: string;
        cameraUp: string;
        cameraDown: string;
        actionA: string;
        actionB: string;
        actionC: string;
        actionD: string;
    };
    /** Controller axis/button indices for the controller mode. */
    controller: {
        forwardAxis: number;
        turnAxis: number;
        cameraPanAxis: number;
        cameraTiltAxis: number;
        buttons: Record<string, number>;
    };
};
declare const VIRTUAL_CONTROLLER_DEFINITIONS: Record<string, VirtualControllerDefinition>;
declare function emptyPadState(): VirtualPadState;
/**
 * Convert a pad state to raw control events. Only changed keys/buttons are
 * emitted (the caller keeps the previous state).
 */
declare function padStateToEvents(def: VirtualControllerDefinition, state: VirtualPadState, previous: VirtualPadState, mode?: VirtualPadMode): ControlEvent[];

type CameraStreamClient = {
    list(): Promise<CameraEntry[]>;
    mjpegUrl(cameraId: string, opts?: {
        fps?: number;
        maxWidth?: number;
    }): string | null;
    ptz(cameraId: string, patch: {
        pan?: number;
        tilt?: number;
        zoom?: number;
    }): Promise<boolean>;
};
declare function createCameraStreamClient(opts: {
    baseUrl: string | null;
    fetchJson: EdgeFetch;
}): CameraStreamClient;

type AssetMetricsClient = {
    connect(): void;
    disconnect(): void;
    subscribe(cb: (keys: string[]) => void): () => void;
    getStore(): MetricsStore;
    /** Latest numeric value per metric key. */
    getLatest(): Record<string, number>;
    /** Buffered points for one metric key (for sparklines). */
    getSeries(key: string): SeriesPoint[];
    /** All metric keys with buffered series. */
    getKeys(): string[];
};
declare function createAssetMetricsClient(opts: {
    url: string | null;
    openSocket: SocketFactory;
    now?: () => number;
}): AssetMetricsClient;

/**
 * Classify a metric key as a physical **control/drive** metric or a **config**
 * metric (limits, rated values, settings — e.g. an inverter's max input
 * ampere). Everything else is `other` (telemetry).
 *
 * The classifier is deliberately heuristic: the asset node's metric catalog
 * carries a `category` for many metrics, but the live stream may include
 * protocol-mapped keys that are not in the catalog. The UI groups by this
 * classifier so a config value never sits next to a live drive value.
 */
type MetricCategory = 'control' | 'config' | 'other';
declare function categorizeMetric(key: string): MetricCategory;
/** Group metric entries by category, preserving insertion order. */
declare function groupMetricsByCategory(entries: Array<[string, number]>): Record<MetricCategory, Array<[string, number]>>;

/** Asset status badge: green = twin online (or virtual + registry online), blue = registry online / twin offline, gray = otherwise. */
type AssetBadge = 'green' | 'blue' | 'gray';
type AssetBadgeInput = {
    hostingMode: 'edge' | 'registry_hosted' | 'virtual' | null;
    registrationStatus: 'unregistered' | 'pending' | 'registered' | null;
    status: 'pre-registered' | 'registered' | 'online' | 'offline' | 'error' | null;
    runtimeState: {
        activeSide: 'edge' | 'twin' | null;
        edgeLastHeartbeatAt: number | null;
        twinLastHeartbeatAt: number | null;
    } | null;
    /** True when the blueprint plans an edge (i.e. not a virtual-only asset). */
    blueprintPlansEdge: boolean;
    now: number;
    /** Heartbeat freshness window (default 90s). */
    freshMs?: number;
};
declare function deriveAssetBadge(input: AssetBadgeInput): AssetBadge;

/**
 * Split-face asset status for list surfaces.
 *
 * The left face is the registry (twin) liveness; the right face is the edge
 * heartbeat. The edge face is the important one: it says whether the machine is
 * actually talking to us, and when it is not, why (scheduled downtime,
 * unscheduled outage, registry offline, not registered yet, active alerts).
 *
 * Pure and framework-free so the portal, the Nexus app, the desktop app and
 * partner SDK consumers all render the same status.
 */
type AssetStatusTone = 'ok' | 'warn' | 'error' | 'unknown';
type AssetRegistryHealth = 'online' | 'stale' | 'offline' | 'unknown';
type AssetOffReason = 'scheduled' | 'unscheduled' | 'registry_offline' | 'registry_stale' | 'not_registered' | 'never_connected' | 'error_alerts' | null;
interface AssetStatusSignals {
    hostingMode?: 'edge' | 'registry_hosted' | 'virtual' | null;
    registrationStatus?: 'unregistered' | 'pending' | 'registered' | null;
    status?: 'pre-registered' | 'registered' | 'online' | 'offline' | 'error' | null;
    /** Edge heartbeat only. Registry-twin heartbeats are not edge heartbeats. */
    edgeLastHeartbeatAt?: number | string | null;
    twinLastHeartbeatAt?: number | string | null;
    /** Registry node heartbeat (integration.lastHeartbeatAt), not the twin asset heartbeat. */
    registryLastHeartbeatAt?: number | string | null;
    registryLinked?: boolean;
    activeAlerts?: number;
    errorAlerts?: number;
    scheduledOff?: boolean;
    scheduledReason?: string | null;
    scheduledUntil?: number | string | null;
    now?: number;
    /** Edge heartbeat online window (default 3 min). */
    edgeFreshMs?: number;
    /** Registry heartbeat online window (default 3 min). */
    registryFreshMs?: number;
    /** Registry heartbeat stale window (default 15 min). */
    registryStaleMs?: number;
}
interface AssetStatusFace {
    tone: AssetStatusTone;
    label: string;
    detail: string;
    /** Number of standing alerts behind the label (edge face only). */
    alertCount?: number;
    /** Label without the alert suffix, for rendering the count as a link. */
    labelPrefix?: string;
    /** The alert suffix itself, e.g. "2 alerts". */
    alertLabel?: string;
}
interface AssetSplitFaceStatus {
    registry: AssetStatusFace;
    edge: AssetStatusFace;
    tone: AssetStatusTone;
    offReason: AssetOffReason;
    edgeAgeMs: number | null;
    edgeOnline: boolean;
    registryHealth: AssetRegistryHealth;
    scheduledOff: boolean;
}
/** Raw batch payload from `anx.asset.instance.status-summary`. */
interface AssetStatusSummary {
    assetInstanceId: string;
    name?: string | null;
    blueprintId?: string | null;
    hostingMode?: 'edge' | 'registry_hosted' | 'virtual' | null;
    registrationStatus?: 'unregistered' | 'pending' | 'registered' | null;
    status?: 'pre-registered' | 'registered' | 'online' | 'offline' | 'error' | null;
    registry?: {
        linked?: boolean;
        id?: string | null;
        health?: AssetRegistryHealth;
        lastHeartbeatAt?: number | string | null;
    } | null;
    edge?: {
        lastHeartbeatAt?: number | string | null;
        ageMs?: number | null;
        online?: boolean;
    } | null;
    scheduledOff?: boolean;
    scheduledReason?: string | null;
    scheduledUntil?: number | string | null;
    activeAlerts?: number;
    errorAlerts?: number;
}
declare const ASSET_EDGE_FRESH_MS: number;
declare const ASSET_REGISTRY_FRESH_MS: number;
declare const ASSET_REGISTRY_STALE_MS: number;
/** Minimal instance shape shared by the portal, app and desktop list rows. */
interface AssetInstanceStatusLike {
    hosting?: {
        mode?: string | null;
        registryId?: string | null;
    } | null;
    primaryRegistryId?: string | null;
    registrationStatus?: 'unregistered' | 'pending' | 'registered' | null;
    status?: 'pre-registered' | 'registered' | 'online' | 'offline' | 'error' | null;
    lastHeartbeat?: number | string | null;
    runtime?: {
        edgeLastHeartbeatAt?: number | string | null;
        twinLastHeartbeatAt?: number | string | null;
    } | null;
    runtimeState?: {
        edgeLastHeartbeatAt?: number | string | null;
        twinLastHeartbeatAt?: number | string | null;
    } | null;
    selfDowntime?: {
        schedules?: Array<{
            returnedAt?: string | null;
            shutdownAt?: string;
            latestWakeAt?: string;
            reason?: string;
        }>;
    } | null;
}
interface AssetInstanceStatusOptions {
    alerts?: Array<{
        resolvedAt?: unknown;
        severity?: string;
        state?: string;
    }>;
    now?: number;
}
/** "9s ago", "3m ago", "2h ago", "4d ago"; "never" when there is no timestamp. */
declare function formatAssetAge(ms: number | null | undefined): string;
/**
 * Derive the split-face status from cached signals. No network calls.
 */
declare function deriveAssetSplitFace(signals?: AssetStatusSignals): AssetSplitFaceStatus;
/** Map the batch command payload to the pure signals. */
declare function deriveAssetStatusFromSummary(summary: AssetStatusSummary, now?: number): AssetSplitFaceStatus;
/**
 * Derive the split-face status from a cached list row (no status-summary
 * command). Useful as an immediate fallback and for clients that only hold the
 * instance list.
 */
declare function deriveAssetSplitFaceFromInstance(instance: AssetInstanceStatusLike | null | undefined, options?: AssetInstanceStatusOptions): AssetSplitFaceStatus;

/** Browser `fetch` adapter for the asset node (CORS allows any origin). */
declare function createBrowserFetch(): EdgeFetch;
/** Browser `WebSocket` adapter for the metrics/control sockets. */
declare function createBrowserSocket(url: string): SocketLike;

/**
 * Avatar URL cache: memory + localStorage, with a TTL.
 *
 * The resolved URL is cached (not the bytes); the browser then caches the image
 * by URL. A signed URL that expires is re-resolved after the TTL.
 */
type AvatarCache = {
    get(key: string): string | null;
    set(key: string, url: string, ttlMs: number): void;
    clear(): void;
};
declare function createAvatarCache(): AvatarCache;

type AvatarSlot = 'profilePicture' | 'avatar' | 'thumbnail';
type AvatarResolverOptions = {
    /** Region command sender (desktop: bridge.sendCommand; web: fetch /command). */
    sendCommand: CommandSender;
    cache?: AvatarCache;
    /** Cache TTL for a resolved URL (default 24 h). */
    ttlMs?: number;
};
type AvatarResolver = {
    /** Resolve an agent's avatar URL (cached). */
    agentAvatar(employeeId: string, slot?: AvatarSlot): Promise<string | null>;
    /** Resolve a user's avatar URL by business email (cached). */
    userAvatar(businessEmail: string): Promise<string | null>;
    /** Resolve an org's logo URL by business email (cached). */
    orgAvatar(businessEmail: string): Promise<string | null>;
    clear(): void;
};
/**
 * Resolve agent / user / org avatar URLs through the existing region commands,
 * caching the resolved URL in memory + localStorage so the same client does not
 * re-resolve (or re-fetch the bytes) on every render.
 *
 * - Agent: `anx.ai-agents.virtual-employees.media.get` (`delivery: 'url'`).
 * - User/org: `anx.membership.get-public-profile` (keyed by business email;
 *   `publicProfile.avatar` / `org.logo`, respecting `avatarVisible`).
 */
declare function createAvatarResolver(options: AvatarResolverOptions): AvatarResolver;

export { ASSET_EDGE_FRESH_MS, ASSET_REGISTRY_FRESH_MS, ASSET_REGISTRY_STALE_MS, type AssetBadge, type AssetBadgeInput, type AssetInstanceLike, type AssetInstanceStatusLike, type AssetInstanceStatusOptions, type AssetMetricsClient, type AssetOffReason, type AssetRegistryHealth, type AssetSession, type AssetSessionOptions, type AssetSplitFaceStatus, type AssetStatusFace, type AssetStatusSignals, type AssetStatusSummary, type AssetStatusTone, type AvatarCache, type AvatarResolver, type AvatarResolverOptions, type AvatarSlot, type CameraEntry, type CameraStreamClient, type CertChallenge, type CommandResult, type CommandSender, type ConnectStep, type ControlAction, type ControlCatalog, type ControlEvent, DEFAULT_KEYBOARD_KEYS, type EdgeFetch, type GamepadSource, type GamepadSourceOptions, type KeyboardSource, type KeyboardSourceOptions, type MetricCategory, type OperationMode, type RouteCandidate, type RouteErrorKind, type RoutingMode, type SessionCache, type SessionPhase, type SessionRecord, type SessionSnapshot, type SocketFactory, type SocketLike, VIRTUAL_CONTROLLER_DEFINITIONS, type VirtualControllerDefinition, type VirtualPadMode, type VirtualPadState, categorizeMetric, collectEdgeUrls, createAssetMetricsClient, createAssetSession, createAvatarCache, createAvatarResolver, createBrowserFetch, createBrowserSocket, createCameraStreamClient, createGamepadSource, createKeyboardSource, createSessionCache, deriveAssetBadge, deriveAssetSplitFace, deriveAssetSplitFaceFromInstance, deriveAssetStatusFromSummary, emptyPadState, formatAssetAge, groupMetricsByCategory, padStateToEvents };
