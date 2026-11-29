/**
 * Framework-free contracts for the Nexus chat home dashboard.
 *
 * A widget is a pure async loader over an injected command client + cache. The
 * React / Vue / React Native renderers only translate `HomeWidgetResult` into
 * markup, so the business logic (payloads, parsing, permission gaps, caching)
 * lives in one place and cannot drift between clients.
 */
/** Minimal command surface a host must provide (chat-core's `CommandClient`). */
type HomeCommandClient = {
    send(command: string, payload?: Record<string, unknown>, opts?: {
        requestId?: string;
    }): Promise<unknown>;
};
/** Subset of `ChatCacheStore` the dashboard uses. */
type HomeCache = {
    get(key: string): Promise<string | null>;
    set(key: string, value: string, ttlMs?: number): Promise<void>;
};
type HomeIdentity = {
    /**
     * Opaque, stable cache key for the active identity (user + org/membership).
     * Widgets never inspect it; it only partitions cached payloads.
     */
    key: string;
    userId?: string;
    orgId?: string;
    membershipId?: string;
    locale?: string;
};
/** One identity the client manages (private context or an org membership). */
type HomeIdentityRef = {
    key: string;
    label: string;
    userId?: string;
    orgId?: string;
    role?: string;
    kind: 'private' | 'org';
    /** Already-resolved org logo (org identities) or owner avatar (private). */
    avatarUrl?: string;
};
type HomeWidgetContext = {
    command: HomeCommandClient;
    cache: HomeCache;
    identity: HomeIdentity;
    /**
     * Every identity the client manages (private + each org membership).
     * Org-scoped applets fan out over the `org` entries; a personal-only client
     * leaves this empty and falls back to `identity`.
     */
    identities?: HomeIdentityRef[];
    /**
     * Send a command as one of `identities` (the host updates its auth rail
     * before the call). Falls back to `command.send` when absent.
     */
    sendAs?: (identityKey: string, command: string, payload?: Record<string, unknown>) => Promise<unknown>;
    /**
     * Region/gateway base URL used to absolutize `/public-files/...` assets. An
     * app origin would turn a relative path into an HTML history fallback, which
     * is why a logo renders as a broken-image placeholder without it.
     */
    publicFilesBaseUrl?: string;
    /** Portal origin, for app assets that live on the portal (`/static/...`). */
    portalBaseUrl?: string;
    /** Chat/shell translator. Widgets pass stable keys (see `HOME_I18N`). */
    t?: (key: string, vars?: Record<string, unknown>) => string;
    /** Resume or start a conversation with an agent (used by the Apps widget). */
    openConversation?: (agentId: string) => void | Promise<void>;
    /** Open an external URL or deep link. */
    openUrl?: (url: string) => void;
    now?: () => number;
    /** Cooperative cancellation, checked between async steps. */
    signal?: {
        aborted?: boolean;
    };
};
/**
 * Why a block cannot show data. Renderers turn `install_app` into a market
 * install CTA and `grant` into the existing elevation/grant prompt — no new
 * permission rail is introduced by the dashboard.
 */
type HomePermissionGap = {
    kind: 'install_app';
    clientId: string;
    appName?: string;
    message: string;
} | {
    kind: 'grant';
    message: string;
    command?: string;
    /** Raw `permissionElevation` payload from chat-core's `SendResult`. */
    elevation?: unknown;
} | {
    kind: 'org_access';
    message: string;
    orgId?: string;
} | {
    kind: 'other';
    message: string;
    details?: unknown;
};
type HomeWidgetStatus = 'ok' | 'empty' | 'permission' | 'error';
type HomeWidgetStat = {
    id: string;
    labelKey: string;
    value: number;
    tone?: 'muted' | 'warning' | 'danger';
};
type HomeWidgetResult<D = unknown> = {
    status: HomeWidgetStatus;
    data?: D;
    gap?: HomePermissionGap;
    error?: {
        code?: string;
        message: string;
    };
    /** Small counts shown next to the applet footer (unread, important, …). */
    stats?: HomeWidgetStat[];
    /**
     * Total rows the source holds (not just the page). Lets a renderer offer a
     * "Show all" footer without a second query.
     */
    total?: number;
    /**
     * `true` when at least one source answered while another was unavailable
     * (aggregated object widgets). Renderers show a "some sources unavailable"
     * hint instead of pretending the list is complete.
     */
    partial?: boolean;
    /** Per-provider gaps for aggregated widgets. */
    providerGaps?: Array<{
        provider: string;
        gap: HomePermissionGap;
    }>;
    /** Epoch ms when the loader produced this result. */
    fetchedAt: number;
};
/** What a loader returns; `runHomeWidget` stamps `fetchedAt`. */
type HomeWidgetLoadResult<D = unknown> = Omit<HomeWidgetResult<D>, 'fetchedAt'>;
type HomeWidgetVariant = {
    id: string;
    titleKey: string;
};
/** A per-row action a widget exposes (e.g. "Mark read"). */
type HomeWidgetItemAction = {
    id: string;
    titleKey: string;
    perform(ctx: HomeWidgetContext, item: unknown): Promise<void>;
};
/** File metadata a renderer can hand to its file viewer. */
type HomeFileRef = {
    id: string;
    name: string;
    mimeType?: string;
    url?: string;
    downloadUrl?: string;
    openPath?: string;
};
/**
 * A quick-review popup for an applet row (pending approval, contact/DM request).
 * The renderer shows the details and sends the approve/deny command as the
 * row's own identity.
 */
type HomeWidgetReview = {
    title: string;
    summary?: string;
    details?: Array<{
        label: string;
        value: string;
    }>;
    approve?: {
        command: string;
        payload?: Record<string, unknown>;
    };
    deny?: {
        command: string;
        payload?: Record<string, unknown>;
        /** Payload key the denial comment is written to (default `comment`). */
        commentField?: string;
    };
    identityKey?: string;
};
type HomeWidgetDefinition<D = unknown> = {
    /** Stable id used in layout config and cache keys. */
    id: string;
    /** i18n key for the block title. */
    titleKey: string;
    /** Default position; lower first. */
    order?: number;
    /** Hide unless explicitly enabled by the host. Defaults to `true`. */
    defaultVisible?: boolean;
    /** Optional tabs within one block (e.g. tasks | notes | crm). */
    variants?: HomeWidgetVariant[];
    /** Default variant id when `variants` is set. */
    defaultVariant?: string;
    /** Push/event names that should invalidate the cached payload. */
    refreshOn?: string[];
    /** Per-row actions the renderer should offer (mark read, complete, …). */
    itemActions?: (item: unknown) => HomeWidgetItemAction[];
    load(ctx: HomeWidgetContext, opts?: {
        variant?: string;
    }): Promise<HomeWidgetLoadResult<D>>;
};
type HomeLayoutConfig = {
    /** Explicit ordered widget ids (usually the user's saved order). */
    widgets?: string[];
    /** Widget ids the user turned off. */
    hidden?: string[];
    /** Per-widget order override; lower first. */
    order?: Record<string, number>;
};
/** Snapshot returned to a renderer: paint `cached` first, then swap in `fresh`. */
type HomeWidgetSnapshot<D = unknown> = {
    cached: HomeWidgetResult<D> | null;
    fresh: HomeWidgetResult<D>;
    cacheKey: string;
};
/** A home **applet**: one card on the dashboard (notifications, apps, work…). */
type HomeAppletDefinition<D = unknown> = HomeWidgetDefinition<D>;
type HomeAppletContext = HomeWidgetContext;
type HomeAppletResult<D = unknown> = HomeWidgetResult<D>;
type HomeAppletLoadResult<D = unknown> = HomeWidgetLoadResult<D>;
type HomeAppletItemAction = HomeWidgetItemAction;
type HomeAppletLayoutConfig = HomeLayoutConfig;
type HomeAppletVariant = HomeWidgetVariant;
type HomeAppletSnapshot<D = unknown> = HomeWidgetSnapshot<D>;
type HomeAppletStat = HomeWidgetStat;

/**
 * Command envelope helpers.
 *
 * Hosts differ: chat-react's `CommandClient.send` may resolve to a chat-core
 * `SendResult` (`{ok,data}`), a region envelope (`{responseCode,responseObject}`)
 * or a raw payload. Normalize all three here so widget loaders stay simple and
 * a failed command is never mistaken for an empty list.
 */
declare class HomeCommandError extends Error {
    readonly kind?: string;
    readonly code?: string;
    readonly status?: number;
    readonly elevation?: unknown;
    readonly dataAccessApproval?: unknown;
    readonly details?: unknown;
    constructor(input: {
        message: string;
        kind?: string;
        code?: string;
        status?: number;
        elevation?: unknown;
        dataAccessApproval?: unknown;
        details?: unknown;
    });
}
/**
 * Returns the useful payload. Throws `HomeCommandError` for chat-core soft
 * failures and region error envelopes.
 */
declare function unwrapCommandResult(result: unknown): unknown;
/** Array coercion for the several list shapes region commands return. */
declare function asArray(value: unknown): unknown[];
/**
 * Array coercion with command-specific container keys first (e.g.
 * `{notifications:[…]}`, `{installs:[…]}`), then the generic shapes.
 */
declare function listFrom(value: unknown, ...keys: string[]): unknown[];
declare function asRecord(value: unknown): Record<string, unknown>;
declare function str(value: unknown): string | undefined;
declare function num(value: unknown): number | undefined;
declare function bool(value: unknown): boolean | undefined;
/** First defined non-empty string among the candidates. */
declare function firstStr(...values: unknown[]): string | undefined;
/** ISO string for a date-ish value, preserving strings the server formatted. */
declare function iso(value: unknown): string | undefined;

/**
 * True when the failure is an access/permission problem rather than a real
 * error. Widgets then render a grant CTA (`status: 'permission'`) instead of an
 * "unavailable" error.
 */
declare function isPermissionError(error: unknown): boolean;
/**
 * Normalize any command failure into a renderable gap. Returns `null` for
 * failures that are not about permissions (callers then use `status: 'error'`).
 */
declare function normalizePermissionGap(error: unknown, command?: string): HomePermissionGap | null;
declare function errorMessage(error: unknown): string;
declare function errorCode(error: unknown): string | undefined;

/**
 * Client-side TTL for dashboard payloads. Deliberately longer than a chat turn:
 * the home is a summary surface, and every widget has an explicit refresh path.
 */
declare const HOME_CACHE_TTL_MS: number;
declare function homeCacheKey(widgetId: string, identityKey: string, variant?: string): string;
/** Read a cached widget payload. Corrupt/legacy entries degrade to `null`. */
declare function readCachedHomeWidget<D = unknown>(cache: HomeCache, key: string): Promise<HomeWidgetResult<D> | null>;
/**
 * Persist a payload. Permission gaps and errors are never cached: a just-granted
 * permission must become visible immediately.
 */
declare function writeCachedHomeWidget<D = unknown>(cache: HomeCache, key: string, result: HomeWidgetResult<D>, ttlMs?: number): Promise<void>;
/**
 * Run a loader and guarantee it resolves. A loader that throws becomes a
 * `permission` result when the failure is access-shaped, otherwise `error`.
 * One broken widget must never take down the home.
 */
declare function runHomeWidget<D = unknown>(def: HomeWidgetDefinition<D>, ctx: HomeWidgetContext, opts?: {
    variant?: string;
}): Promise<HomeWidgetResult<D>>;
/**
 * Stale-while-revalidate: returns the cached payload (for an instant paint)
 * plus the freshly loaded one. Renderers show `cached` first when present.
 */
declare function loadHomeWidget<D = unknown>(def: HomeWidgetDefinition<D>, ctx: HomeWidgetContext, opts?: {
    variant?: string;
    ttlMs?: number;
}): Promise<HomeWidgetSnapshot<D>>;

/**
 * The subset of a durable key/value adapter the dashboard can share with the
 * chat cache (`ChatCacheAdapter` matches this structurally).
 */
type KeyValueCacheAdapter = {
    get(key: string): Promise<string | null> | string | null;
    set(key: string, value: string): Promise<void> | void;
};
/**
 * Wrap a host cache adapter as a `HomeCache`.
 *
 * The chat adapter has no TTL, so the TTL lives in a small JSON envelope and is
 * checked on read. This keeps dashboard payloads on the same durable cache (and
 * eviction) as the conversation cache instead of adding a second store.
 */
declare function homeCacheFromAdapter(adapter: KeyValueCacheAdapter, opts?: {
    now?: () => number;
    defaultTtlMs?: number;
}): HomeCache;

declare function isDirectAssetUrl(value: string): boolean;
declare function isFileIdRef(value: string): boolean;
/**
 * Absolutize a region-relative asset path (`/public-files/...`,
 * `/ai-agents/ve/...`). Mirrors the portal rule: a relative path resolved
 * against an app/SPA origin returns HTML, which is what makes a logo a
 * broken-image placeholder. Absolute and bundled URLs pass through.
 */
declare function resolvePublicAssetUrl(ref: string | undefined, baseUrl?: string, portalBaseUrl?: string): string | undefined;
/**
 * Resolve an app/agent logo reference to a URL the client can cache normally.
 *
 * - absolute / blob / data / `/static` → unchanged
 * - `/public-files/...` and other root paths → prefixed with the region base
 * - a legacy bare file id (or `bfstorage://…`) → `anx.file.get-url`
 *
 * Returns `undefined` when a file-id lookup fails, so the renderer can fall back
 * to an initial instead of showing a broken image.
 */
declare function resolveLogoUrl(ref: string | undefined, opts: {
    baseUrl?: string;
    portalBaseUrl?: string;
    command?: HomeCommandClient;
}): Promise<string | undefined>;

type AppletIdentityScope = 'all' | 'private' | 'org';
/**
 * Identities an applet should query.
 *
 * Nexus clients manage several identities at once: the private context plus one
 * per org membership. A personal-only client has no `identities` list, so the
 * active identity is the single fallback (never "no org → nothing").
 */
declare function appletIdentities(ctx: HomeWidgetContext, scope?: AppletIdentityScope): HomeIdentityRef[];
/** Stable cache scope for a multi-identity applet result. */
declare function appletCacheScope(ctx: HomeWidgetContext): string;
/** Run a command as one identity. Falls back to the active client. */
declare function sendAsIdentity(ctx: HomeWidgetContext, identity: HomeIdentityRef, command: string, payload?: Record<string, unknown>): Promise<unknown>;
/** Run a command as the identity with `key` (falls back to the active client). */
declare function sendAsIdentityKey(ctx: HomeWidgetContext, identityKey: string | undefined, command: string, payload?: Record<string, unknown>): Promise<unknown>;
/**
 * Fan a loader out over several identities. One failing identity never hides
 * the others; `failed` lets the applet report a partial answer.
 */
declare function fanOutIdentities<T>(identities: HomeIdentityRef[], load: (identity: HomeIdentityRef) => Promise<T[]>): Promise<{
    items: T[];
    failed: number;
    error?: unknown;
}>;
/** Dedupe merged rows by a stable id, keeping the first. */
declare function dedupeBy<T>(items: T[], key: (item: T) => string): T[];
/** Sort newest first by an ISO date accessor. */
declare function sortByDateDesc<T>(items: T[], date: (item: T) => string | undefined): T[];

/** Typed factory so host apps get inference on their own widget definitions. */
declare function defineHomeWidget<D = unknown>(def: HomeWidgetDefinition<D>): HomeWidgetDefinition<D>;
/** Register (or replace) a single widget. Later registrations win. */
declare function registerHomeWidget(def: HomeWidgetDefinition): void;
/** Register a batch — the native set or a Nexus app's own widgets. */
declare function registerHomeWidgets(defs: HomeWidgetDefinition[]): void;
declare function getHomeWidgets(): HomeWidgetDefinition[];
/** Test/shell helper: drop registrations (e.g. on identity switch). */
declare function resetHomeWidgets(): void;
/**
 * Apply a user layout to the registered widgets.
 *
 * - `config.widgets` is the explicit order. Listed ids come first, in that
 *   order, even when `defaultVisible` is false (an explicit opt-in).
 * - Everything else keeps definition order (or `config.order` overrides) and is
 *   filtered by `defaultVisible`.
 * - `hidden` always wins, including over an explicit listing.
 */
declare function resolveHomeLayout(config?: HomeLayoutConfig, defs?: HomeWidgetDefinition[]): HomeWidgetDefinition[];

type HomeNotificationItem = {
    id: string;
    title: string;
    body?: string;
    createdAt?: string;
    read: boolean;
    priority?: string;
    type?: string;
    urgent?: boolean;
    /** Priority rank >= `high`, or explicitly urgent — the shell badge counts these. */
    attention?: boolean;
    sourceLabel?: string;
    sourceKind?: string;
    /** Org id carried by an `org` source, used to pick the membership logo. */
    sourceOrgId?: string;
    avatarUrl?: string;
    tags?: string[];
    deepLink?: string;
    appId?: string;
    actionCount?: number;
    /** Identity (private context / org membership) the row came from. */
    identityKey?: string;
    identityLabel?: string;
};
/** True when an unread notification is at or above the `high`/warning band. */
declare function notificationNeedsAttention(priority: string | undefined, urgent?: boolean): boolean;
/**
 * Latest notifications across every identity the client manages (private + org
 * memberships), portal-style (priority badge, source, body, mark read). Only the
 * newest four are shown; `total` drives the renderer's "Show all" footer.
 */
declare const notificationsWidget: HomeWidgetDefinition<HomeNotificationItem[]>;

type RecentMessageKind = 'conversation' | 'contact_request' | 'approval';
type RecentMessageItem = {
    id: string;
    kind: RecentMessageKind;
    title: string;
    subtitle?: string;
    updatedAt?: string;
    unreadCount?: number;
    conversationId?: string;
    agentId?: string;
    avatarUrl?: string;
    identityKey?: string;
    identityLabel?: string;
    /** Present when the row can be approved/denied from a quick-review popup. */
    review?: HomeWidgetReview;
    /** Approval rows only: true for outreach / CRM-style actions. */
    outreach?: boolean;
};
declare const RECENT_MESSAGE_VARIANTS: readonly [{
    readonly id: "unread";
    readonly titleKey: "home.recentMessages.unread";
}, {
    readonly id: "pending";
    readonly titleKey: "home.recentMessages.pending";
}];
/**
 * "Recent messages": unread agent conversations + incoming contact/DM requests,
 * and a review queue for pending agent approvals/outreach. Both tabs fan out
 * over the client's private context and every org membership.
 */
declare const recentMessagesWidget: HomeWidgetDefinition<RecentMessageItem[]>;

type HomeAppAgent = {
    /** Agent id used to start/resume a conversation. */
    id: string;
    /** Region virtual-employee contract id (when present). */
    employeeId?: string;
    name: string;
    title?: string;
    avatarUrl?: string;
};
type HomeAppItem = {
    clientId: string;
    name: string;
    logoUrl?: string;
    homepageUrl?: string;
    tagline?: string;
    agents: HomeAppAgent[];
    /** Agents that already have this app enabled (app-install rows). */
    installedOnAgentIds: string[];
};
/**
 * Installed Nexus apps with their app-owned agents, merged across every
 * identity the client manages so an app installed in an org membership is not
 * invisible while the private identity is active.
 */
declare const appsWidget: HomeWidgetDefinition<HomeAppItem[]>;

type HomeWorkKind = 'task' | 'note' | 'crm';
type HomeWorkVariant = 'tasks' | 'notes' | 'crm';
type HomeWorkItem = {
    id: string;
    kind: HomeWorkKind;
    title: string;
    subtitle?: string;
    status?: string;
    priority?: string;
    dueAt?: string;
    updatedAt?: string;
    deepLink?: string;
    /** Identity (private context / org membership) the row came from. */
    identityKey?: string;
    identityLabel?: string;
    /** Object-rail provenance: which provider/app the row came from. */
    source?: string;
    providerId?: string;
};
declare const WORK_VARIANTS: readonly [{
    readonly id: "tasks";
    readonly titleKey: "home.work.tasks";
}, {
    readonly id: "notes";
    readonly titleKey: "home.work.notes";
}, {
    readonly id: "crm";
    readonly titleKey: "home.work.crm";
}];
/**
 * Tabbed "work" applet. Org-scoped reads fan out over every org membership the
 * client manages (the user is not "no org" just because the private identity is
 * active); notes fan out over private + org so both scopes contribute.
 */
declare const workWidget: HomeWidgetDefinition<HomeWorkItem[]>;

type WorkspaceAppletKind = 'workspace' | 'canvas';
type WorkspaceAppletItem = {
    id: string;
    kind: WorkspaceAppletKind;
    title: string;
    subtitle?: string;
    updatedAt?: string;
    itemCount?: number;
    accessMode?: string;
    /** Workspace rows: the workspace to open. */
    workspaceId?: string;
    workspaceName?: string;
    /** Canvas rows: the markdown file to open in the viewer. */
    fileId?: string;
    /** Canvas rows: a mini-app folder (manifest.json + entry). */
    folderId?: string;
    fileName?: string;
    mimeType?: string;
    /** Canvas rows: `.plan.md` (an agent/plan doc) rather than a plain markdown canvas. */
    plan?: boolean;
    identityKey?: string;
    identityLabel?: string;
};
declare const WORKSPACE_VARIANTS: readonly [{
    readonly id: "workspaces";
    readonly titleKey: "home.workspaces.workspaces";
}, {
    readonly id: "canvases";
    readonly titleKey: "home.workspaces.canvases";
}];
/**
 * Workspaces applet: the caller's own and shared-with-them conversation
 * workspaces (most recent first), and the markdown/plan canvases linked in them.
 * One bounded `anx.workspace.list.all` per identity; no per-workspace reads.
 */
declare const workspacesWidget: HomeWidgetDefinition<WorkspaceAppletItem[]>;

type HomeFileSource = 'storage' | 'workspace' | 'data_room';
type HomeRecentFileItem = {
    id: string;
    name: string;
    /** `canvas` rows open in the canvas viewer; others in the host file viewer. */
    kind?: 'canvas' | 'file';
    module?: string;
    contentType?: string;
    sizeBytes?: number;
    updatedAt?: string;
    workspaceId?: string;
    /** Folder id when the row is a mini-app canvas folder (not a single file). */
    folderId?: string;
    /** Where the file lives, so the row can name its source. */
    source: HomeFileSource;
    sourceId?: string;
    sourceName?: string;
    /** Short-lived browser URL, so a click opens the file in the host viewer. */
    url?: string;
    /** Agent-recognisable open path (`bfstorage://<workspaceId>/<fileId>`). */
    openPath?: string;
    /** Identity (private context / org membership) the file belongs to. */
    identityKey?: string;
    identityLabel?: string;
};
/**
 * Recently touched files across the caller's private storage and every org
 * membership, each labelled with its source (storage / workspace / data room).
 */
declare const recentFilesWidget: HomeWidgetDefinition<HomeRecentFileItem[]>;

type HomeActionItem = {
    id: string;
    source: string;
    title: string;
    subtitle?: string;
    urgency?: string;
    priority?: string;
    dueAt?: string;
    deepLink?: string;
    actions: string[];
    identityKey?: string;
    identityLabel?: string;
};
/**
 * Pending actions across the modules that publish them (proof requests,
 * security incidents, …). This is the same rail the desktop Approvals tab
 * renders; the home block is a compact summary.
 */
declare const actionInboxWidget: HomeWidgetDefinition<HomeActionItem[]>;

/**
 * Native Nexus widgets shipped with the SDK. A Nexus app registers additional
 * widgets through `registerHomeWidgets`; the host decides which are visible.
 */
declare const NATIVE_HOME_WIDGETS: HomeWidgetDefinition[];
/** Applet-named alias for the native set. */
declare const NATIVE_HOME_APPLETS: HomeWidgetDefinition[];
/**
 * Idempotently register the native set. Hosts that want a fully custom home can
 * register their own widgets instead and never call this.
 */
declare function registerNativeHomeWidgets(): void;
/** Applet-named alias for registering the native set. */
declare function registerNativeHomeApplets(): void;

export { type AppletIdentityScope, HOME_CACHE_TTL_MS, type HomeActionItem, type HomeAppAgent, type HomeAppItem, type HomeAppletContext, type HomeAppletDefinition, type HomeAppletItemAction, type HomeAppletLayoutConfig, type HomeAppletLoadResult, type HomeAppletResult, type HomeAppletSnapshot, type HomeAppletStat, type HomeAppletVariant, type HomeCache, type HomeCommandClient, HomeCommandError, type HomeFileRef, type HomeFileSource, type HomeIdentity, type HomeIdentityRef, type HomeLayoutConfig, type HomeNotificationItem, type HomePermissionGap, type HomeRecentFileItem, type HomeWidgetContext, type HomeWidgetDefinition, type HomeWidgetItemAction, type HomeWidgetLoadResult, type HomeWidgetResult, type HomeWidgetReview, type HomeWidgetSnapshot, type HomeWidgetStat, type HomeWidgetStatus, type HomeWidgetVariant, type HomeWorkItem, type HomeWorkKind, type HomeWorkVariant, type KeyValueCacheAdapter, NATIVE_HOME_APPLETS, NATIVE_HOME_WIDGETS, RECENT_MESSAGE_VARIANTS, type RecentMessageItem, type RecentMessageKind, WORKSPACE_VARIANTS, WORK_VARIANTS, type WorkspaceAppletItem, type WorkspaceAppletKind, actionInboxWidget, appletCacheScope, appletIdentities, appsWidget, asArray, asRecord, bool, dedupeBy, defineHomeWidget as defineHomeApplet, defineHomeWidget, errorCode, errorMessage, fanOutIdentities, firstStr, getHomeWidgets as getHomeApplets, getHomeWidgets, homeCacheKey as homeAppletCacheKey, homeCacheFromAdapter, homeCacheKey, isDirectAssetUrl, isFileIdRef, isPermissionError, iso, listFrom, loadHomeWidget as loadHomeApplet, loadHomeWidget, normalizePermissionGap, notificationNeedsAttention, notificationsWidget, num, readCachedHomeWidget as readCachedHomeApplet, readCachedHomeWidget, recentFilesWidget, recentMessagesWidget, registerHomeWidget as registerHomeApplet, registerHomeWidgets as registerHomeApplets, registerHomeWidget, registerHomeWidgets, registerNativeHomeApplets, registerNativeHomeWidgets, resetHomeWidgets as resetHomeApplets, resetHomeWidgets, resolveHomeLayout as resolveHomeAppletLayout, resolveHomeLayout, resolveLogoUrl, resolvePublicAssetUrl, runHomeWidget as runHomeApplet, runHomeWidget, sendAsIdentity, sendAsIdentityKey, sortByDateDesc, str, unwrapCommandResult, workWidget, workspacesWidget, writeCachedHomeWidget as writeCachedHomeApplet, writeCachedHomeWidget };
