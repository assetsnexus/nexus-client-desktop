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
type HomeWidgetContext = {
    command: HomeCommandClient;
    cache: HomeCache;
    identity: HomeIdentity;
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
type HomeWidgetResult<D = unknown> = {
    status: HomeWidgetStatus;
    data?: D;
    gap?: HomePermissionGap;
    error?: {
        code?: string;
        message: string;
    };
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
    deepLink?: string;
    appId?: string;
    actionCount?: number;
};
/**
 * Unread notifications for the active identity. The region already scopes the
 * org/user rail from the caller identity, so this never enumerates another
 * org's inbox.
 */
declare const notificationsWidget: HomeWidgetDefinition<HomeNotificationItem[]>;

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
 * Installed Nexus apps with their app-owned agents.
 *
 * - `anx.oauth2.grants.list` is the installed-app rail and carries the app
 *   branding (name, logo, homepage) the block renders.
 * - Agents come from the org list UNION `list-public`, deduped by id (a private
 *   app agent is only visible to its owner; a global public one only through
 *   `list-public`).
 * - `app-installs.list` is advisory: it tells us which of the caller's agents
 *   have the app enabled, and a failure there must not hide the app list.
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
 * Tabbed "work" block: recent tasks, notes and CRM activity. Each variant hits
 * the module that owns the data; the future object-type rail replaces the tasks
 * variant's source with `anx.objects.list` without changing the renderer.
 */
declare const workWidget: HomeWidgetDefinition<HomeWorkItem[]>;

type HomeRecentFileItem = {
    id: string;
    name: string;
    module?: string;
    contentType?: string;
    sizeBytes?: number;
    updatedAt?: string;
    workspaceId?: string;
    /** Agent-recognisable open path (`bfstorage://<workspaceId>/<fileId>`). */
    openPath?: string;
};
/**
 * Recently touched files for the caller's org/user storage. The list command is
 * tenant-scoped from the identity; the widget only asks for a small page.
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
/**
 * Idempotently register the native set. Hosts that want a fully custom home can
 * register their own widgets instead and never call this.
 */
declare function registerNativeHomeWidgets(): void;

export { HOME_CACHE_TTL_MS, type HomeActionItem, type HomeAppAgent, type HomeAppItem, type HomeCache, type HomeCommandClient, HomeCommandError, type HomeIdentity, type HomeLayoutConfig, type HomeNotificationItem, type HomePermissionGap, type HomeRecentFileItem, type HomeWidgetContext, type HomeWidgetDefinition, type HomeWidgetLoadResult, type HomeWidgetResult, type HomeWidgetSnapshot, type HomeWidgetStatus, type HomeWidgetVariant, type HomeWorkItem, type HomeWorkKind, type HomeWorkVariant, type KeyValueCacheAdapter, NATIVE_HOME_WIDGETS, WORK_VARIANTS, actionInboxWidget, appsWidget, asArray, asRecord, bool, defineHomeWidget, errorCode, errorMessage, firstStr, getHomeWidgets, homeCacheFromAdapter, homeCacheKey, isPermissionError, iso, listFrom, loadHomeWidget, normalizePermissionGap, notificationsWidget, num, readCachedHomeWidget, recentFilesWidget, registerHomeWidget, registerHomeWidgets, registerNativeHomeWidgets, resetHomeWidgets, resolveHomeLayout, runHomeWidget, str, unwrapCommandResult, workWidget, writeCachedHomeWidget };
