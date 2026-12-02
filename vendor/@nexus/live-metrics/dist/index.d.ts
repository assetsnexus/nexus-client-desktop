/** One ISO-timestamped sample. */
type SeriesPoint = {
    t: string;
    v: number;
};
/** A live-metrics WebSocket frame (edge or registry relay). */
type MetricsFrame = {
    type?: string;
    seq?: number;
    ts?: number | string;
    tMs?: number;
    /** `{ metricKey: [[tsMs, value], ...] }` */
    samples?: Record<string, Array<[number, number]>>;
    /** `{ metricKey: value | { value, component } }` */
    metrics?: Record<string, unknown>;
    /** `{ jointId: value }` for the read-only joint channel. */
    values?: Record<string, number>;
    /** Route disclosure carried on some frames. */
    routes?: RouteCandidate[];
    [key: string]: unknown;
};
/** A route the client may open a metrics socket on. */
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
    qosActive?: boolean;
    qosDegraded?: boolean;
    packetLoss?: number;
    fanUnsupported?: boolean;
    [key: string]: unknown;
};
/** Camera status from `GET /api/cameras`. */
type CameraEntry = {
    cameraId: string;
    label?: string;
    enabled?: boolean;
    streamActive?: boolean;
    hardwareOnline?: boolean;
    sourceType?: string;
    resolution?: string | null;
    fps?: number | null;
    codec?: string | null;
    frameSeq?: number;
    bandwidthBps?: number | null;
    ptz?: {
        pan?: boolean;
        tilt?: boolean;
        zoom?: boolean;
    } | null;
    mount?: {
        panJointId?: string;
        tiltJointId?: string;
    } | null;
    position?: {
        yawDeg?: number;
        pitchDeg?: number;
    } | null;
    /** QoS priority 0-100 (higher = keep longer under pressure). */
    priority?: number;
    [key: string]: unknown;
};
/** A sender quality profile for one stream. */
type QosProfile = {
    type: 'qos.profile';
    streamId: string;
    fps: number;
    width: number;
    height: number;
    reason: string;
};
/** Arrival-gate decision for one frame on one route. */
type ArrivalDecision = {
    accepted: boolean;
    reason: 'single' | 'first' | 'duplicate' | 'delayed' | 'untimed';
    seq?: number;
    lagMs?: number;
};

type ArrivalGateOptions = {
    /** Max recent seqs remembered (default 512). */
    windowSize?: number;
    /** Clock injection for tests. */
    now?: () => number;
};
type ArrivalGateInput = {
    routeId: string;
    seq?: number | string;
    ts?: number | string;
    /** When false, every frame is accepted (single-route mode). */
    forceParallel?: boolean;
};
type ArrivalGate = {
    reset(): void;
    consider(input: ArrivalGateInput): ArrivalDecision;
};
/**
 * First copy of a frame wins. Frames that share `seq` are the same broadcast;
 * a later copy is a duplicate and still counts as load on its route. Without
 * `seq`, fall back to the frame timestamp so older edges keep working.
 * Single-route mode accepts everything.
 */
declare function createArrivalGate(options?: ArrivalGateOptions): ArrivalGate;

/** Newest samples kept per series after the visible window is applied. */
declare const MAX_POINTS_PER_SERIES = 1800;
/** Parse Prometheus, legacy `\u001f`, or saved `name@component` keys. */
declare function parseSeriesKey(key: string): {
    name: string;
    labels: Record<string, string>;
};
/** Normalize edge `\u001f` component keys to `id@component`. Prometheus keys stay as-is. */
declare function normalizeSeriesKey(key: string): string;
declare function baseMetricId(id: string): string;
declare function tsMs(t: unknown): number;
declare function trimPoints(points: SeriesPoint[], maxPoints?: number): SeriesPoint[];
/** Drop samples older than the visible window, then cap length. */
declare function trimPointsSince(points: SeriesPoint[], fromMs: number, maxPoints?: number): SeriesPoint[];
/** Merge ISO-timestamped points, sort ascending, then trim to max. */
declare function mergeTrimPoints(existing: SeriesPoint[], incoming: SeriesPoint[], maxPoints?: number): SeriesPoint[];

type MetricsStoreOptions = {
    /** Newest samples kept per series (default 1800). */
    maxPoints?: number;
    /** Auto-flush cadence in ms (default 250). 0 disables the timer. */
    flushMs?: number;
    /** Only buffer series that pass this filter (default: all). */
    acceptSeries?: (key: string) => boolean;
    /** Clock injection for tests. */
    now?: () => number;
};
type MetricsStore = {
    /** Buffer a frame's samples/metrics; applied on the next flush. */
    ingestFrame(frame: MetricsFrame): void;
    /** Buffer one point; applied on the next flush. */
    pushPoint(key: string, t: string, v: number): void;
    /** Apply buffered points to the series and notify subscribers. */
    flush(): void;
    /** Drop samples older than `fromMs` (visible-window trim). */
    setRange(fromMs: number): void;
    getSeries(key: string): SeriesPoint[];
    getLatest(key: string): number | undefined;
    getLatestTs(key: string): string | undefined;
    /** All latest values as a plain object. */
    latestMap(): Record<string, number>;
    /** Keys that have a latest value. */
    latestKeys(): string[];
    getKeys(): string[];
    clear(): void;
    start(): void;
    stop(): void;
    subscribe(listener: (changedKeys: string[]) => void): () => void;
};
/**
 * Framework-free live-metrics store.
 *
 * Frames are buffered and applied at a fixed cadence so a high-rate stream does
 * not re-render the UI per message. Parallel-route fan-in is handled upstream by
 * the arrival gate; this store only merges accepted points (dedup by timestamp).
 */
declare function createMetricsStore(options?: MetricsStoreOptions): MetricsStore;

type QosTier = {
    width: number;
    height: number;
    fps: number;
};
declare const QOS_STEPS: ReadonlyArray<QosTier>;
declare const QOS_FPS_LOW_MS = 1000;
declare const QOS_RECOVER_FPS = 30;
/** Default priority for a stream that does not declare one. */
declare const QOS_DEFAULT_PRIORITY = 50;
/** Minimum spacing between coordinated degrade/recover steps. */
declare const QOS_COORDINATE_COOLDOWN_MS = 1000;
type QosSample = {
    fps?: number;
    lowForMs?: number;
};
type QosController = {
    streamId: string;
    priority: number;
    readonly step: number;
    readonly maxStep: number;
    notePing(msg: {
        type?: string;
        streamId?: string;
        rtt?: number;
        t?: number;
    }, now: number): void;
    degrade(reason?: string): QosProfile | null;
    recover(reason?: string): QosProfile | null;
    readonly rtt: number | null;
    readonly latest: QosProfile | null;
};
type QosControllerOptions = {
    streamId: string;
    transport?: ((profile: QosProfile) => void) | null;
    priority?: number;
};
declare function rttFromPing(msg: {
    type?: string;
    rtt?: number;
    t?: number;
} | null | undefined, now: number): number | null;
declare function createQosController(options: QosControllerOptions): QosController;
type QosCoordinateState = {
    lastChangeAt?: number;
};
/**
 * Priority-aware allocation: under pressure degrade the lowest-priority stream
 * that can still drop a tier; on recovery raise the highest-priority stream that
 * can still climb. The main camera (highest priority) is affected last.
 */
declare function coordinateQos(controllers: Iterable<QosController>, sample: QosSample, now: number, state?: QosCoordinateState): QosCoordinateState;

/** Default priority for a camera (media) stream. */
declare const CAMERA_STREAM_PRIORITY = 80;
/** Normalize a `GET /api/cameras` payload into camera entries. */
declare function normalizeCameras(raw: unknown): CameraEntry[];
/** Camera priority (explicit `priority`, else 80). */
declare function cameraPriority(cam: CameraEntry | null | undefined): number;
/**
 * Max fps a camera stream may request, by QoS priority (higher = higher cap).
 * Mirrors the node's server-side floor so the client never asks for more than
 * the edge will deliver.
 */
declare function priorityFpsCap(priority: number): number;
type MjpegUrlOptions = {
    fps?: number;
    maxWidth?: number;
    /** Apply the priority fps cap (default true). */
    capByPriority?: boolean;
    priority?: number;
};
/** Build the MJPEG URL for one camera (fps capped by priority). */
declare function buildMjpegUrl(baseUrl: string, cameraId: string, options?: MjpegUrlOptions): string;
/** Cameras sorted by priority descending (main camera first). */
declare function sortCamerasByPriority(cameras: CameraEntry[]): CameraEntry[];

declare const DEGRADED_RTT_MS = 150;
declare const DEGRADED_LOSS_PCT = 2;
type RouteModel = 'region_proxy' | 'p2p' | 'other';
/** Coarse connection model for a route (p2p vs region proxy). */
declare function routeModel(route: RouteCandidate | null | undefined): RouteModel;
type RouteQosState = 'active' | 'degraded' | 'offline' | 'standby';
/** Active (in use) is green, degraded is yellow, offline is gray. */
declare function routeQosState(route: RouteCandidate | null | undefined): RouteQosState;
/**
 * HTTP(S) route the metrics client can open. STUN/TURN and the dummy
 * localhost:80 registry placeholder are not sockets.
 */
declare function metricsRouteKind(candidate: RouteCandidate | null | undefined): 'region_proxy' | 'p2p' | null;
/** Lowest reachable latency per connection model. Missing model stays null. */
declare function bestLatencyByModel(routes: RouteCandidate[]): {
    region_proxy: number | null;
    p2p: number | null;
};
/**
 * Pick the primary metrics route: reachable, socket-capable, p2p preferred over
 * region proxy, then lowest latency. Returns null when nothing is usable.
 */
declare function pickPrimaryRoute(routes: RouteCandidate[]): RouteCandidate | null;

/** Minimal socket surface the client needs (injectable for tests). */
type MetricsSocket = {
    send(data: string): void;
    close(): void;
    onMessage(handler: (data: string) => void): void;
    onOpen(handler: () => void): void;
    onClose(handler: () => void): void;
};
type SessionHandle = {
    sessionId: string;
    baseUrl: string;
};
type HistoryPage = {
    rows: MetricsFrame[];
    nextBefore?: string;
    hasMore?: boolean;
};
type LiveMetricsClientOptions = {
    /** Resolve the routes for the asset (region/registry). */
    fetchRoutes: () => Promise<RouteCandidate[]>;
    /** Open a metrics WS for a route. */
    openSocket: (route: RouteCandidate, sessionId: string) => MetricsSocket;
    /** Issue a stream session token + create a session on the route. */
    openSession: (route: RouteCandidate) => Promise<SessionHandle | null>;
    /** Registry history fallback (region `asset_heartbeats`). */
    fetchHistory?: (opts: {
        from: number;
        to: number;
        before?: string;
    }) => Promise<HistoryPage | null>;
    /** Camera list from the edge. */
    fetchCameras?: (baseUrl: string) => Promise<CameraEntry[]>;
    /** POST the edge camera stream prepare/sleep. */
    cameraCommand?: (baseUrl: string, cameraId: string, action: 'prepare' | 'sleep', body?: unknown) => Promise<boolean>;
    flushMs?: number;
    maxPoints?: number;
    now?: () => number;
};
type LiveMetricsClient = {
    connect(): Promise<void>;
    disconnect(): void;
    subscribe(listener: (changedKeys: string[]) => void): () => void;
    getStore(): MetricsStore;
    getRoutes(): RouteCandidate[];
    getPrimaryRoute(): RouteCandidate | null;
    setForceParallel(force: boolean): void;
    getCameras(): CameraEntry[];
    refreshCameras(): Promise<CameraEntry[]>;
    startCamera(cameraId: string, opts?: MjpegUrlOptions): Promise<string | null>;
    stopCamera(cameraId: string): Promise<void>;
    loadHistory(opts: {
        from: number;
        to: number;
        maxChunks?: number;
    }): Promise<void>;
};
/**
 * Framework-free live-metrics + camera-stream client.
 *
 * One primary route socket feeds a buffered metrics store; parallel routes are
 * deduped by the arrival gate (first copy wins, late/duplicate discarded). The
 * camera list and MJPEG URLs come from the same edge base URL.
 */
declare function createLiveMetricsClient(options: LiveMetricsClientOptions): LiveMetricsClient;

/**
 * Cross-tab MJPEG stream hub.
 *
 * A remote asset has limited uplink. Opening the same camera in several videos
 * (main view, preview cards, the VR cones, a popped-out window) must never mean
 * several connections to the edge — and never one per browser tab either.
 *
 * This hub keeps exactly one fetch per stream key:
 *  - inside a tab, every subscriber shares one reader and the latest frame,
 *  - across tabs, one tab is elected owner (BroadcastChannel heartbeat) and
 *    forwards frames to the others; if the owner disappears, a follower takes
 *    over.
 *
 * Frames are transferred as ArrayBuffers; each subscriber turns them into a
 * Blob URL itself (object URLs are per-document).
 */
type SharedFrameHandler = (jpeg: ArrayBuffer) => void;
type SharedStreamHubOptions = {
    /** Channel name prefix; one channel per stream key. */
    channelPrefix?: string;
    /** How long to wait for an owner before claiming ownership (ms). */
    claimDelayMs?: number;
    /** Owner heartbeat period (ms). */
    heartbeatMs?: number;
    /** Owner silence after which a follower re-elects (ms). */
    ownerTimeoutMs?: number;
    /** Injectable for tests. */
    now?: () => number;
    /** Injectable for tests; defaults to the global BroadcastChannel. */
    createChannel?: (name: string) => BroadcastChannelLike$1 | null;
};
type BroadcastChannelLike$1 = {
    postMessage: (msg: unknown) => void;
    addEventListener: (type: 'message', cb: (ev: {
        data: unknown;
    }) => void) => void;
    removeEventListener: (type: 'message', cb: (ev: {
        data: unknown;
    }) => void) => void;
    close?: () => void;
};
declare function createSharedMjpegHub(options?: SharedStreamHubOptions): {
    subscribe: (key: string, url: string, onFrame: SharedFrameHandler) => () => void;
    stats: (key: string) => {
        subscribers: number;
        owner: boolean;
    } | null;
};

/**
 * Cross-tab registry of active asset live/control sessions.
 *
 * One tab owns a session (it holds the metrics/camera sockets). Every other
 * tab reads the registry so it can preload the discovered route, cameras,
 * metric list, controller mapping and 3D/VR model cache instead of starting a
 * redundant session.
 *
 * Persistence: localStorage (survives a refresh). Cross-tab: BroadcastChannel
 * (instant). Expiry: a session that stops heartbeating is dropped after
 * `ttlMs`, so a crashed/closed owner tab cannot leave a phantom session.
 *
 * Framework-free and fully injectable (`now`, `storage`, `channel`, `tabId`)
 * so it is unit-testable without a browser.
 */
type SessionStatus = 'connecting' | 'live' | 'placeholder' | 'ended';
type SessionRoute = {
    id: string;
    url?: string;
    routeType?: string;
    latency?: number;
    reachable?: boolean;
    isCurrent?: boolean;
    certError?: boolean;
};
type SessionCamera = {
    cameraId: string;
    label?: string;
    streamActive?: boolean;
};
type LiveSessionRecord = {
    assetId: string;
    assetName?: string;
    blueprintId?: string;
    sessionId?: string;
    baseUrl?: string;
    /** Best/current route discovered by the owning tab. */
    routeId?: string;
    routeUrl?: string;
    routes?: SessionRoute[];
    cameras?: SessionCamera[];
    /** Metric ids the session is streaming (for time-series repopulation). */
    metricIds?: string[];
    /** Client-side controller mapping/profile id. */
    controllerProfileId?: string;
    controllerModeId?: string;
    /** Cache key for the 3D/VR blueprint model. */
    modelCacheKey?: string;
    status: SessionStatus;
    ownerTabId: string;
    startedAt: number;
    updatedAt: number;
    expiresAt: number;
};
type StorageLike = {
    getItem: (k: string) => string | null;
    setItem: (k: string, v: string) => void;
    removeItem: (k: string) => void;
};
type BroadcastChannelLike = {
    postMessage: (msg: unknown) => void;
    addEventListener: (type: 'message', cb: (ev: {
        data: unknown;
    }) => void) => void;
    removeEventListener: (type: 'message', cb: (ev: {
        data: unknown;
    }) => void) => void;
    close?: () => void;
};
type SessionRegistryOptions = {
    storage?: StorageLike | null;
    channel?: BroadcastChannelLike | null;
    now?: () => number;
    tabId?: string;
    /** A session with no heartbeat for this long is dropped. */
    ttlMs?: number;
    storageKey?: string;
    channelName?: string;
};
type SessionRegistry = {
    readonly tabId: string;
    /** Create or update a session owned by this tab. */
    register: (input: Partial<LiveSessionRecord> & {
        assetId: string;
    }) => LiveSessionRecord;
    /** Patch fields on an existing session (owner tab). */
    update: (assetId: string, patch: Partial<LiveSessionRecord>) => LiveSessionRecord | null;
    /** Refresh `updatedAt`/`expiresAt` so the session is not expired. */
    heartbeat: (assetId: string) => void;
    get: (assetId: string) => LiveSessionRecord | null;
    /** Active (connecting/live) session for an asset, if any. */
    activeForAsset: (assetId: string) => LiveSessionRecord | null;
    list: () => LiveSessionRecord[];
    /** Mark a session ended and remove it (owner tab). */
    release: (assetId: string) => void;
    /** Drop sessions past their expiry. Returns the removed asset ids. */
    cleanupExpired: () => string[];
    subscribe: (fn: (list: LiveSessionRecord[]) => void) => () => void;
    /** Detach the channel listener (tests / teardown). */
    close: () => void;
};
declare function createSessionRegistry(options?: SessionRegistryOptions): SessionRegistry;

export { type ArrivalDecision, type ArrivalGate, type ArrivalGateInput, type ArrivalGateOptions, type BroadcastChannelLike, CAMERA_STREAM_PRIORITY, type CameraEntry, DEGRADED_LOSS_PCT, DEGRADED_RTT_MS, type HistoryPage, type LiveMetricsClient, type LiveMetricsClientOptions, type LiveSessionRecord, MAX_POINTS_PER_SERIES, type MetricsFrame, type MetricsSocket, type MetricsStore, type MetricsStoreOptions, type MjpegUrlOptions, QOS_COORDINATE_COOLDOWN_MS, QOS_DEFAULT_PRIORITY, QOS_FPS_LOW_MS, QOS_RECOVER_FPS, QOS_STEPS, type QosController, type QosControllerOptions, type QosCoordinateState, type QosProfile, type QosSample, type QosTier, type RouteCandidate, type RouteModel, type RouteQosState, type SeriesPoint, type SessionCamera, type SessionHandle, type SessionRegistry, type SessionRegistryOptions, type SessionRoute, type SessionStatus, type SharedFrameHandler, type SharedStreamHubOptions, type StorageLike, baseMetricId, bestLatencyByModel, buildMjpegUrl, cameraPriority, coordinateQos, createArrivalGate, createLiveMetricsClient, createMetricsStore, createQosController, createSessionRegistry, createSharedMjpegHub, mergeTrimPoints, metricsRouteKind, normalizeCameras, normalizeSeriesKey, parseSeriesKey, pickPrimaryRoute, priorityFpsCap, routeModel, routeQosState, rttFromPing, sortCamerasByPriority, trimPoints, trimPointsSince, tsMs };
