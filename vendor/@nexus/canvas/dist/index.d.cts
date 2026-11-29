/**
 * Canvas storage paths.
 *
 * A canvas is either a single markdown file (`<name>.canvas.md`) or a storage
 * folder with the same suffix containing `manifest.json` + an HTML mini-app.
 *
 * Default locations (relative to the chosen storage workspace/bucket):
 *   private bucket            /nexus/canvas/<name>.canvas.md
 *   org bucket, org-visible   /nexus/org/canvas/<name>.canvas.md
 *   org bucket, member-only   /nexus/org_members/<memberId>/canvas/<name>.canvas.md
 *
 * The member segment is the caller's membership id, never the user id, so a
 * member's private canvas follows that membership.
 */
type CanvasBucketScope = 'private' | 'org';
type CanvasVisibility = 'org' | 'member';
type CanvasKind = 'markdown' | 'mini-app';
declare const CANVAS_SUFFIX = ".canvas.md";
/** Slug a human canvas name; strips an existing `.canvas.md` suffix. */
declare function slugCanvasName(name: string): string;
/** The file/folder name for a canvas (`<slug>.canvas.md`). */
declare function canvasFileName(name: string): string;
/** True for a file or folder that is a canvas (suffix check only). */
declare function isCanvasName(name: string): boolean;
/** A folder-shaped canvas is the mini-app runtime; a file is markdown. */
declare function canvasKindFromName(_name: string, isFolder?: boolean): CanvasKind;
/** Human label for a canvas path/file (`ops-board.canvas.md` → `ops-board`). */
declare function canvasLabel(name: string): string;
/**
 * Resolve the default canvas path for a bucket + visibility choice.
 *
 * `basePath` is the user-edited folder (or full base) and wins when present.
 */
declare function defaultCanvasPath(input: {
    bucketScope: CanvasBucketScope;
    visibility?: CanvasVisibility;
    memberId?: string | null;
    name: string;
    basePath?: string | null;
}): string;

/**
 * Canvas manifest (`manifest.json`, version 1).
 *
 * Pure data. The SDK validates and sanitizes it; nothing in a manifest is
 * executed. Unknown fields are ignored so a newer canvas stays readable by an
 * older client, while malformed known fields produce a field-named error.
 */
type CanvasCommandPermissions = {
    required?: string[];
    optional?: string[];
};
type CanvasHttpPermission = {
    origin: string;
    methods?: string[];
    reason?: string;
};
type CanvasClientEventPermission = {
    type: string;
    reason?: string;
};
type CanvasLibrary = {
    name?: string;
    url: string;
    /** Subresource integrity (recommended). */
    integrity?: string;
    kind?: 'script' | 'style';
};
/** A Nexus OAuth app the canvas depends on (same vocabulary as the app manifest). */
type CanvasAppDependency = {
    clientId: string;
    /** `all` or exact/prefix tool names the app exposes. */
    tools?: 'all' | string[];
    /** Optional app capabilities/object types the canvas needs. */
    capabilities?: string[];
    reason?: string;
};
type CanvasAppPermissions = {
    required?: CanvasAppDependency[];
    optional?: CanvasAppDependency[];
};
/** Installed app as resolved by the host (grants + app manifest). */
type InstalledCanvasApp = {
    clientId: string;
    name?: string;
    tools?: string[];
    capabilities?: string[];
    toolExposure?: 'none' | 'all' | 'allowlist' | 'blocklist';
};
type CanvasAppDependencyGap = {
    clientId: string;
    kind: 'app' | 'tool' | 'capability';
    name?: string;
    message: string;
};
type NexusCanvasManifest = {
    version: 1;
    name: string;
    description?: string;
    /** Relative entry file inside the canvas folder (default `index.html`). */
    entry?: string;
    ui?: {
        width?: number;
        height?: number;
        showDataDisclosure?: boolean;
    };
    permissions?: {
        commands?: CanvasCommandPermissions;
        http?: CanvasHttpPermission[];
        clientEvents?: CanvasClientEventPermission[];
        libs?: CanvasLibrary[];
        apps?: CanvasAppPermissions;
    };
};
type CanvasManifestParseResult = {
    ok: true;
    manifest: NexusCanvasManifest;
} | {
    ok: false;
    errors: string[];
};
type CanvasPermissionSummary = {
    requiredCommands: string[];
    optionalCommands: string[];
    http: CanvasHttpPermission[];
    clientEvents: string[];
    libs: CanvasLibrary[];
    apps: {
        required: CanvasAppDependency[];
        optional: CanvasAppDependency[];
    };
};
/** Parse and validate a manifest object. */
declare function parseCanvasManifest(raw: unknown): CanvasManifestParseResult;
/** A compact description for the canvas permission/disclosure panel. */
declare function describeCanvasPermissions(manifest: NexusCanvasManifest): CanvasPermissionSummary;
/**
 * Validate the canvas' Nexus app dependencies against the apps installed for the
 * caller. Never throws and never blocks the canvas: the viewer shows the gaps and
 * logs them; only the affected calls fail.
 */
declare function validateCanvasAppDependencies(manifest: NexusCanvasManifest, installed: InstalledCanvasApp[]): {
    ok: boolean;
    gaps: CanvasAppDependencyGap[];
};
/**
 * Whether a command may run. Required commands are always allowed after the
 * disclosure; optional ones only when the viewer granted that exact pattern.
 */
declare function isCommandAllowed(manifest: NexusCanvasManifest, command: string, grantedOptional?: Iterable<string>): boolean;
/** Whether an outbound HTTP request matches the manifest origin/method list. */
declare function isHttpAllowed(manifest: NexusCanvasManifest, url: string, method?: string): boolean;
/** Whether the canvas may ask the host to perform a client action. */
declare function isClientEventAllowed(manifest: NexusCanvasManifest, type: string): boolean;

/**
 * Build the strict CSP for a canvas iframe.
 *
 * Inline script/style are allowed because the canvas is delivered as `srcdoc`;
 * third-party libraries are limited to the origins declared in the manifest.
 * Network is denied entirely (`connect-src 'none'`) — every request goes through
 * the parent bridge, which enforces the manifest HTTP allowlist.
 */
declare function buildCanvasCsp(manifest: NexusCanvasManifest): string;
type CanvasSourceFiles = {
    /** Entry HTML (document or fragment). When omitted a minimal document is built. */
    html?: string;
    css?: string;
    js?: string;
};
/**
 * Build the iframe `srcdoc` for a mini-app canvas. The CSP + bridge are injected
 * before any canvas script, so a canvas cannot run before the policy applies.
 */
declare function buildCanvasSrcdoc(manifest: NexusCanvasManifest, files?: CanvasSourceFiles): string;

/**
 * Canvas-scoped error log.
 *
 * Only errors produced by this canvas (iframe runtime errors, failed command /
 * HTTP / app-dependency calls) are collected. The log stays in the client; the
 * user copies it explicitly or an agent reads it through the canvas page tools.
 */
type CanvasErrorKind = 'error' | 'unhandledrejection' | 'console' | 'command' | 'http' | 'app' | 'manifest';
type CanvasErrorEntry = {
    id: number;
    at: string;
    kind: CanvasErrorKind;
    message: string;
    stack?: string;
    source?: string;
    requestId?: string;
    context?: string;
};
type CanvasErrorInput = {
    kind: CanvasErrorKind;
    message: string;
    stack?: string | null;
    source?: string | null;
    requestId?: string | null;
    context?: string | null;
};
declare const CANVAS_ERROR_LIMIT = 200;
/** Bounded, append-only log for one open canvas. */
declare class CanvasErrorCollector {
    private readonly limit;
    private readonly now;
    private readonly entries;
    private nextId;
    constructor(limit?: number, now?: () => Date);
    push(input: CanvasErrorInput): CanvasErrorEntry;
    list(): readonly CanvasErrorEntry[];
    count(): number;
    clear(): void;
    /** Plain text for the copy button / paste into chat. */
    toText(): string;
}

type CanvasHttpRequest = {
    url: string;
    method?: string;
    headers?: Record<string, string>;
    body?: string;
};
type CanvasHttpResponse = {
    status: number;
    headers?: Record<string, string>;
    body?: string;
};
type CanvasHostHandlers = {
    /** The parent client's command rail (same auth/identity as the applet). */
    command: (command: string, payload: Record<string, unknown>) => Promise<unknown>;
    /** Parent-mediated HTTP (the iframe itself has `connect-src 'none'`). */
    http?: (request: CanvasHttpRequest) => Promise<CanvasHttpResponse>;
    /** Allowlisted host actions (`navigate`, `openFile`, …). */
    clientEvents?: Record<string, (payload: Record<string, unknown>) => void | Promise<void>>;
};
type CanvasHostBridgeOptions = {
    manifest: NexusCanvasManifest;
    host: CanvasHostHandlers;
    /** The iframe content window (null before mount). */
    target: {
        postMessage(message: unknown, targetOrigin?: string): void;
    } | null;
    /** Optional command patterns the user enabled in the disclosure panel. */
    grantedOptionalCommands?: Iterable<string>;
    /** Scoped error log (iframe errors + failed calls). */
    errors?: CanvasErrorCollector;
    onReady?: () => void;
};
type CanvasHostBridge = {
    /** Handle one `message` event from the iframe. Never throws. */
    handleMessage(event: {
        data?: unknown;
        source?: unknown;
    }): Promise<void>;
    /** Ask the iframe to reload after a file revision change. */
    reload(revisionNo: number): void;
};
/**
 * Parent half of the canvas bridge. Enforces the manifest allowlists and runs
 * commands/HTTP/client events on the host's normal rails. The iframe is never
 * trusted: every message is shape-checked and permission-checked here.
 */
declare function createCanvasHostBridge(options: CanvasHostBridgeOptions): CanvasHostBridge;

/**
 * Canvas creation over the existing storage rails (no canvas-specific backend
 * commands yet): ensure the folder chain, then upload text files with the
 * correct encryption tier. Phase 2 replaces the upload calls with the generic
 * `anx.storage.file.create-text`; the public API stays the same.
 */
type CanvasCommandClient = {
    send(command: string, payload?: Record<string, unknown>): Promise<unknown>;
};
type CanvasBucket = {
    id: string;
    name: string;
    scope: 'private' | 'org';
    orgId?: string;
    ownerUserId?: string;
};
type CanvasTemplate = 'markdown' | 'html';
type CreateCanvasInput = {
    workspaceId: string;
    bucketScope: 'private' | 'org';
    visibility?: 'org' | 'member';
    memberId?: string;
    name: string;
    template?: CanvasTemplate;
    /** User-edited base folder (optional). */
    basePath?: string;
    /**
     * Existing folder to create inside (from the storage picker). Wins over
     * `basePath`; the folder must belong to `workspaceId`.
     */
    folderId?: string;
    /**
     * Explicit encryption tier. When omitted it follows bucket scope + visibility
     * (org-visible org bucket → org DEK, otherwise member key).
     */
    encryptionTier?: 'org' | 'user-known';
    /** Markdown body for the markdown template. */
    content?: string;
    /** Entry HTML for the html template (fragment or full document). */
    html?: string;
    css?: string;
    js?: string;
    /** Extra manifest fields (merged over the generated defaults). */
    manifest?: Record<string, unknown>;
};
type CreateCanvasResult = {
    workspaceId: string;
    canvasPath: string;
    kind: 'markdown' | 'mini-app';
    /** Canvas folder id for a mini-app; the base folder id for markdown. */
    folderId?: string;
    /** Markdown file id. */
    fileId?: string;
    fileIds: string[];
};
declare class CanvasApiError extends Error {
    readonly code?: string;
    constructor(message: string, code?: string);
}
/** Storage workspaces (buckets) the caller can create a canvas in. */
declare function listCanvasBuckets(command: CanvasCommandClient): Promise<CanvasBucket[]>;
/**
 * Create a canvas in a storage workspace. Encryption follows the folder scope:
 * `/nexus/org` uses the org DEK; private and member-private use the member key.
 */
declare function createCanvas(command: CanvasCommandClient, input: CreateCanvasInput): Promise<CreateCanvasResult>;

/**
 * Canvas document loading (framework-free).
 *
 * A canvas is either a markdown file (`<name>.canvas.md`) or a folder with the
 * same suffix holding `manifest.json` + an HTML mini-app. This module turns a
 * file/folder reference into renderable content by calling the generic storage
 * commands (`anx.storage.file.read-text`, `anx.storage.bucket.list-files`), so
 * the React/Vue viewers stay thin and share one loading path.
 */

type CanvasDocumentRef = {
    /** File id for a markdown canvas. */
    fileId?: string;
    /** Folder id for a mini-app canvas (takes precedence over `fileId`). */
    folderId?: string;
    workspaceId?: string;
    name?: string;
    mimeType?: string;
};
type CanvasFileMeta = {
    fileId: string;
    name: string;
    contentType?: string;
    revisionNo?: number;
    sha256?: string;
    sizeBytes?: number;
};
type LoadedMarkdownCanvas = {
    kind: 'markdown';
    name: string;
    content: string;
    truncated: boolean;
    file: CanvasFileMeta;
};
type LoadedMiniAppCanvas = {
    kind: 'mini-app';
    name: string;
    folderId: string;
    workspaceId?: string;
    manifest: NexusCanvasManifest;
    /** Raw file map keyed by lower-case basename. */
    fileIds: Record<string, string>;
    html: string;
    css: string;
    js: string;
    files: CanvasFileMeta[];
    /** Highest revision across the files (for the live-reload guard). */
    revisionNo: number;
};
type LoadedCanvas = LoadedMarkdownCanvas | LoadedMiniAppCanvas;
/**
 * Load a canvas for display.
 *
 * A `folderId` selects the mini-app runtime; otherwise the reference is read as
 * markdown via `read-text`. Mini-app files are listed with
 * `anx.storage.bucket.list-files` and only the declared entry plus conventional
 * `*.css` / `*.js` companions are read.
 */
declare function loadCanvasDocument(command: CanvasCommandClient, ref: CanvasDocumentRef): Promise<LoadedCanvas>;
/** True when a file/folder reference looks like a canvas (name or folder id). */
declare function isCanvasRef(ref: CanvasDocumentRef): boolean;

/**
 * Portable canvas opener for SDK consumers.
 *
 * A host may have a native canvas view/window (the desktop). If it does, the
 * opener hands the canvas over and nothing else happens. If it does not (a web
 * app, a Nexus OAuth app, the mobile app before it renders canvases), the opener
 * redirects to the current region's portal deep link instead. The portal origin
 * is derived from the active region when the host does not pass one.
 */
type CanvasOpenTarget = {
    fileId?: string;
    /** Mini-app canvas folder. */
    folderId?: string;
    workspaceId?: string;
    name?: string;
    /** Set for an org-owned canvas so the portal opens the B2B surface. */
    orgId?: string;
};
type CanvasOpenHost = {
    /**
     * Host-native canvas view/window. Return `false` to fall through to the
     * portal (e.g. the view failed to mount).
     */
    openCanvas?: (target: CanvasOpenTarget) => boolean | void | Promise<boolean | void>;
    /** Open an external/browser URL (Electron shell, `window.open`, …). */
    openExternal?: (url: string) => void | Promise<void>;
    /** Explicit portal origin; otherwise derived from `regionBaseUrl`. */
    portalBaseUrl?: string | null;
    /** Active region REST origin, used to derive the portal origin. */
    regionBaseUrl?: string | null;
    /** Optional display name used in the portal deep link. */
    name?: string;
};
type CanvasOpenResult = 'host' | 'portal' | 'unavailable';
/**
 * Derive the portal origin from a region URL.
 *
 *   `https://1.west.eu.region.sandbox.assetsnexus.org` → `https://portal.sandbox.assetsnexus.org`
 *   `https://comhub.west.eu.region.sandbox.assetsnexus.org` → same
 *   `https://127.0.0.1:3005` → `null` (caller must pass `portalBaseUrl`)
 */
declare function derivePortalBaseUrl(regionBaseUrl: string | null | undefined): string | null;
declare function resolvePortalBaseUrl(input: {
    portalBaseUrl?: string | null;
    regionBaseUrl?: string | null;
}): string | null;
/**
 * Portal deep link for a canvas. Portal routes are `/user|/b2b/workspaces/:id`
 * with the file/folder carried as a query so the storage browser can focus it.
 */
declare function canvasPortalUrl(target: CanvasOpenTarget, input: {
    portalBaseUrl?: string | null;
    regionBaseUrl?: string | null;
}): string | null;
/**
 * Open a canvas: host-native view first, portal deep link otherwise. Safe to
 * call from any framework; never throws.
 */
declare function openCanvas(target: CanvasOpenTarget, host?: CanvasOpenHost): Promise<CanvasOpenResult>;

/**
 * Canvas file watcher (Phase 4 client rail).
 *
 * `anx.storage.file.watch` registers interest; while a canvas window is open we
 * poll `read-text` with a 1-byte cap (cheap metadata: revision + sha256) and
 * refresh only when the row changed. This is the documented fallback when a WS
 * fan-out is not available; the event contract is the same.
 */

type CanvasWatchSnapshot = {
    revisionNo: number;
    sha256?: string;
};
type CanvasWatcher = {
    start(): void;
    stop(): void;
    snapshot(): CanvasWatchSnapshot | null;
};
/**
 * Optional push transport (e.g. an `anx:canvas:<fileId>` WebSocket). When
 * supplied, the watcher does not poll; the transport calls `onChanged`.
 */
type CanvasWatchTransport = (input: {
    fileId: string;
    /** Watch a whole folder (mini-app canvas); the channel is `folder:<folderId>`. */
    folderId?: string;
    onChanged: (snapshot: CanvasWatchSnapshot) => void;
    onError?: (error: unknown) => void;
}) => () => void;
declare function createCanvasWatcher(command: CanvasCommandClient, input: {
    fileId: string;
    intervalMs?: number;
    /** Baseline from the loaded document; a change already on the server fires. */
    initial?: CanvasWatchSnapshot | null;
    /** Prefer a push transport; polling is the fallback when omitted. */
    transport?: CanvasWatchTransport;
    /** Watch a whole folder (mini-app canvas): polls the folder revision cursor. */
    folderId?: string;
}, onChanged: (snapshot: CanvasWatchSnapshot) => void): CanvasWatcher;

/**
 * Canvas stream transport (Phase 4 push rail).
 *
 * Mints a purpose=canvas stream token through region
 * (`anx.storage.file.stream-token`, ACL-checked) and connects to the inference
 * `anx:canvas:<fileId>` stream. Reconnects with backoff; on mint/connect failure
 * it reports `onError` so the watcher can fall back to polling.
 */

type CanvasWebSocketLike = {
    onmessage: ((event: {
        data: unknown;
    }) => void) | null;
    onclose: (() => void) | null;
    onerror: ((error: unknown) => void) | null;
    close(): void;
};
type CanvasStreamTransportOptions = {
    fileId: string;
    /** Watch a whole folder (mini-app canvas); the channel is `folder:<folderId>`. */
    folderId?: string;
    /** Injectable socket factory (tests / non-browser hosts). */
    connect?: (url: string) => CanvasWebSocketLike;
    reconnectMs?: number;
    maxReconnectMs?: number;
};
declare function createCanvasStreamTransport(command: CanvasCommandClient, options: CanvasStreamTransportOptions): CanvasWatchTransport;

/**
 * Canvas collaboration presence (Phase 6 client rail).
 *
 * `anx.storage.collab.subscribe` registers this viewer as a peer and returns the
 * current peer list; `anx.storage.collab.presence` refreshes it. The region
 * service keeps peers in Redis with a 120s staleness cutoff, so a periodic
 * refresh is enough — no socket is required. The same commands are used by the
 * portal's storage editor, so "who else is editing" is one rail everywhere.
 *
 * Framework-free: the React/Vue viewers own the timer and rendering.
 */

type CanvasPresencePeer = {
    userId: string;
    displayName?: string;
    /** Epoch ms of the peer's last heartbeat. */
    lastSeen?: number;
};
type CanvasPresence = {
    start(): void;
    stop(): void;
    /** Refresh now (e.g. on window focus). */
    refresh(): Promise<void>;
    peers(): readonly CanvasPresencePeer[];
};
type CanvasPresenceOptions = {
    fileId: string;
    /** Shown to other peers; defaults to the server's own resolution. */
    displayName?: string;
    /** Refresh cadence; the region cutoff is 120s so 20s is plenty. */
    intervalMs?: number;
    /** Called on every successful refresh and on the initial subscribe. */
    onPeers?: (peers: readonly CanvasPresencePeer[]) => void;
    /** Called when a refresh fails; presence is best-effort and never fatal. */
    onError?: (error: unknown) => void;
};
declare function createCanvasPresence(command: CanvasCommandClient, options: CanvasPresenceOptions): CanvasPresence;

export { CANVAS_ERROR_LIMIT, CANVAS_SUFFIX, CanvasApiError, type CanvasAppDependency, type CanvasAppDependencyGap, type CanvasAppPermissions, type CanvasBucket, type CanvasBucketScope, type CanvasClientEventPermission, type CanvasCommandClient, type CanvasCommandPermissions, type CanvasDocumentRef, CanvasErrorCollector, type CanvasErrorEntry, type CanvasErrorInput, type CanvasErrorKind, type CanvasFileMeta, type CanvasHostBridge, type CanvasHostBridgeOptions, type CanvasHostHandlers, type CanvasHttpPermission, type CanvasHttpRequest, type CanvasHttpResponse, type CanvasKind, type CanvasLibrary, type CanvasManifestParseResult, type CanvasOpenHost, type CanvasOpenResult, type CanvasOpenTarget, type CanvasPermissionSummary, type CanvasPresence, type CanvasPresenceOptions, type CanvasPresencePeer, type CanvasSourceFiles, type CanvasStreamTransportOptions, type CanvasTemplate, type CanvasVisibility, type CanvasWatchSnapshot, type CanvasWatchTransport, type CanvasWatcher, type CanvasWebSocketLike, type CreateCanvasInput, type CreateCanvasResult, type InstalledCanvasApp, type LoadedCanvas, type LoadedMarkdownCanvas, type LoadedMiniAppCanvas, type NexusCanvasManifest, buildCanvasCsp, buildCanvasSrcdoc, canvasFileName, canvasKindFromName, canvasLabel, canvasPortalUrl, createCanvas, createCanvasHostBridge, createCanvasPresence, createCanvasStreamTransport, createCanvasWatcher, defaultCanvasPath, derivePortalBaseUrl, describeCanvasPermissions, isCanvasName, isCanvasRef, isClientEventAllowed, isCommandAllowed, isHttpAllowed, listCanvasBuckets, loadCanvasDocument, openCanvas, parseCanvasManifest, resolvePortalBaseUrl, slugCanvasName, validateCanvasAppDependencies };
