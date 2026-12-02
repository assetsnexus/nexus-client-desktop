/**
 * Presentation contract. Duplicated from the notifications contract so this
 * package does not import region-node.
 */
type NotificationLink = {
    kind: 'route';
    resource: NotificationRouteResource;
    id?: string;
    section?: string;
} | {
    kind: 'path';
    path: string;
} | {
    kind: 'url';
    url: string;
};
type NotificationRouteResource = 'crm_contact' | 'crm_lead' | 'crm_campaign' | 'crm_project' | 'marketplace_product' | 'asset' | 'cluster' | 'conversation' | 'calendar_event' | 'transaction' | 'registration' | 'section' | 'proxy_key';
type NotificationIconSymbol = 'bell' | 'info' | 'success' | 'warning' | 'error' | 'user' | 'org' | 'chat' | 'calendar' | 'payment' | 'asset' | 'cluster' | 'product' | 'crm' | 'security' | 'task' | 'ai';
type NotificationIcon = {
    kind: 'symbol';
    name: NotificationIconSymbol;
} | {
    kind: 'app_logo';
};
type NotificationActionStyle = 'primary' | 'secondary' | 'danger' | 'link';
type NotificationActionKind = 'open' | 'callback' | 'ask_ai' | 'mark_read';
interface NotificationAction {
    id: string;
    label: string;
    style: NotificationActionStyle;
    kind: NotificationActionKind;
    link?: NotificationLink;
    handlerKey?: string;
    confirm?: {
        title: string;
        body?: string;
    };
    once?: boolean;
}
interface NotificationPresentation {
    link?: NotificationLink;
    icon?: NotificationIcon;
    actions?: NotificationAction[];
}
interface NotificationActionResult {
    actionId: string;
    userId: string;
    at: Date;
    status: 'claimed' | 'delivered' | 'handled' | 'failed';
}
/** Inbox row the resolver accepts. Field names match the notification DTO. */
interface NotificationRouteInput {
    id: string;
    title?: string;
    body?: string;
    type?: string;
    tags?: string[];
    eventKey?: string;
    categoryKey?: string;
    presentation?: NotificationPresentation;
    actionResults?: NotificationActionResult[];
    data?: Record<string, unknown>;
    meta?: Record<string, unknown>;
    source?: {
        kind?: string;
    };
    createdAt?: Date | string;
}
type NotificationResolveStep = 'presentation.link' | 'deepLink' | 'eventKey' | 'objectId' | 'eventKeySection' | 'category' | 'tags' | 'type' | 'none';
interface ResolvedNotificationTarget {
    kind: 'path' | 'screen' | 'url' | 'portal-web' | 'none';
    value: string;
    params?: Record<string, string>;
    ruleId?: string;
    grade: 'detail' | 'section' | 'none';
    missingParams: string[];
}
interface ResolveNotificationOptions {
    surface: 'portal' | 'app';
    currentPath?: string;
    appScreens?: ReadonlySet<string>;
    extraRules?: readonly NotificationRouteRule[];
}
interface NotificationRouteMatch {
    eventKeys?: readonly string[];
    categoryKeys?: readonly string[];
    tagsAll?: readonly string[];
    tagsAny?: readonly string[];
    types?: readonly string[];
    resource?: NotificationRouteResource;
}
interface NotificationPortalTarget {
    /** Detail path. `:param` placeholders are filled from safe ids. */
    path?: string;
    sectionPath?: string;
    /**
     * Keep the path's console (`/b2b` or `/user`). Set when the other console
     * has no twin of this page, so a click from user home still opens the org page.
     */
    preserveConsole?: boolean;
}
interface NotificationAppScreenTarget {
    screen: string;
    /** Values may be literals or `:param` placeholders. */
    params?: Record<string, string>;
}
interface NotificationAppPortalWebTarget {
    portalWeb: true;
}
type NotificationAppTarget = NotificationAppScreenTarget | NotificationAppPortalWebTarget;
interface NotificationRouteRule {
    id: string;
    match: NotificationRouteMatch;
    /** Required ids for a detail target. Absent or unsafe ids use `sectionPath`. */
    params?: readonly string[];
    portal?: NotificationPortalTarget;
    app?: NotificationAppTarget;
}
interface ExtractedNotificationObject {
    resource: string;
    id: string;
    param: string;
}
interface NotificationRouteExplanation {
    target: ResolvedNotificationTarget;
    step: NotificationResolveStep;
    eventKey?: string;
    categoryKey?: string;
    resource?: string;
    objectId?: string;
}
interface CatalogAudit {
    detail: string[];
    section: string[];
    none: string[];
}
interface InboxClassification {
    detail: NotificationRouteInput[];
    section: NotificationRouteInput[];
    none: NotificationRouteInput[];
    counts: {
        detail: number;
        section: number;
        none: number;
    };
}
interface NotificationAskReference {
    type: string;
    entityId: string;
}
interface NotificationAskContextBody {
    id: string;
    title?: string;
    body?: string;
    eventKey?: string;
    categoryKey?: string;
    type?: string;
    createdAt?: string;
    sender?: string;
}
interface NotificationAskContext {
    references: NotificationAskReference[];
    context: NotificationAskContextBody;
    label: string;
}

/** Chat entity types the agent can resolve. CRM and asset rows are not in this set. */
declare const CHAT_ENTITY_REFERENCE_TYPES: readonly string[];
/**
 * Shared Ask AI payload. Context is the row summary only — never the raw `data` bag.
 * Body is truncated to 500 characters. Both clients must send `formatAskFragment` of this result.
 */
declare function buildNotificationAskContext(input: NotificationRouteInput): NotificationAskContext;
/**
 * `@type:id` tokens plus the compact context JSON.
 * Same shape as the portal `buildAskReferenceFragment`.
 */
declare function formatAskFragment(ask: NotificationAskContext): string;

/** Hides once-callbacks that this user has already completed or claimed. `once` defaults to true for callbacks. */
declare function visibleActions(input: NotificationRouteInput, opts: {
    userId: string;
}): NotificationAction[];
/** Resolves an `open` action through the same precedence as the row, with the action link first. */
declare function actionTarget(action: NotificationAction, input: NotificationRouteInput, opts: ResolveNotificationOptions): ResolvedNotificationTarget;

/** The only thing a host has to provide: a way to call `anx.*` commands. */
interface NotificationCommandClient {
    command<T = unknown>(name: string, payload?: unknown): Promise<T>;
}
/** Region command names this client uses. Exported so a host can allowlist them. */
declare const NOTIFICATION_COMMANDS: {
    readonly DISPATCH: "anx.notification.dispatch";
    readonly LIST: "anx.notification.list";
    readonly GET: "anx.notification.get";
    readonly MARK_READ: "anx.notification.mark-read";
    readonly MARK_UNREAD: "anx.notification.mark-unread";
    readonly MARK_ALL_READ: "anx.notification.mark-all-read";
    readonly ACTION_INVOKE: "anx.notification.action.invoke";
    readonly DEFAULTS_LIST: "anx.notification.defaults.list";
};
type NotificationPriority = 'lowest' | 'low' | 'normal' | 'high' | 'highest';
/** What an app may ask for when it sends a notification. */
interface DispatchNotificationInput {
    type: string;
    title: string;
    body: string;
    /** Semantic event key; the region derives the category when omitted. */
    eventKey?: string;
    categoryKey?: string;
    priority?: NotificationPriority;
    tags?: string[];
    /** Structured payload. Images are stripped server-side. */
    data?: Record<string, unknown>;
    /** Validated link/icon/actions. App senders cannot use path links or handlerKey. */
    presentation?: NotificationPresentation;
    /** The caller's own user (default) or a member of the caller's org. */
    recipientUserId?: string;
    /** Fan-out to a team of the caller's org. */
    recipientTeamId?: string;
    /** Explicit channel list; omit to let the recipient's preferences decide. */
    channels?: string[];
    urgent?: boolean;
}
/** One inbox row, as the region returns it. */
interface NotificationInboxItem {
    id: string;
    type?: string;
    title: string;
    body: string;
    priority?: string;
    tags?: string[];
    eventKey?: string;
    categoryKey?: string;
    presentation?: NotificationPresentation;
    actionResults?: Array<{
        actionId: string;
        userId: string;
        at?: string | Date;
        status: 'claimed' | 'delivered' | 'handled' | 'failed';
    }>;
    data?: Record<string, unknown>;
    meta?: Record<string, unknown>;
    readAt?: string | Date;
    createdAt?: string | Date;
    oauthClientId?: string;
    source?: {
        kind?: string;
    };
    [key: string]: unknown;
}
interface ListNotificationsInput {
    unreadOnly?: boolean;
    limit?: number;
    offset?: number;
    type?: string;
    priority?: string;
    tags?: string[];
}
interface DispatchResult {
    notification?: NotificationInboxItem;
    notifications?: NotificationInboxItem[];
    dispatched: number;
}
interface NotificationsClient {
    /** Send a notification. Returns the created row and how many were dispatched. */
    dispatch(input: DispatchNotificationInput): Promise<DispatchResult>;
    list(input?: ListNotificationsInput): Promise<{
        notifications: NotificationInboxItem[];
        total: number;
    }>;
    get(id: string): Promise<NotificationInboxItem | null>;
    markRead(id: string): Promise<unknown>;
    markUnread(id: string): Promise<NotificationInboxItem | null>;
    markAllRead(): Promise<{
        updated: number;
    }>;
    /** Invoke a `callback` action on a row. */
    invokeAction(notificationId: string, actionId: string): Promise<unknown>;
    /** Actions this user should still see (a consumed once-callback is hidden). */
    actions(notification: NotificationInboxItem, userId: string): NotificationAction[];
    /** Where a tap on the row should go, using the shared route catalog. */
    resolveTap(notification: NotificationInboxItem, opts?: Omit<ResolveNotificationOptions, 'surface'> & {
        surface?: 'portal' | 'app';
    }): ResolvedNotificationTarget;
    /** The platform's notification categories and their default channels. */
    defaults(): Promise<unknown>;
}
declare function createNotificationsClient(input: {
    command: NotificationCommandClient['command'];
}): NotificationsClient;

declare function explain(input: NotificationRouteInput, opts: ResolveNotificationOptions): NotificationRouteExplanation;
/** Classifies event keys with no object id. Unmapped keys land in `none`. */
declare function auditCatalog(eventKeys: readonly string[], opts?: Partial<ResolveNotificationOptions>): CatalogAudit;
declare function classifyInbox(rows: readonly NotificationRouteInput[], opts: ResolveNotificationOptions): InboxClassification;

/**
 * Generic notification avatar hydration for the React clients.
 *
 * Mirrors the portal's `notification-source-avatars`: inbox rows carry a
 * `source` id only (no image bytes), and the client resolves the same avatar a
 * chat row would — asset → blueprint thumbnail, AI employee → profile picture,
 * org → logo, app → OAuth branding, system → region branding.
 *
 * Loaders are injected so the SDK stays headless (no region/portal imports).
 */
type NotificationSourceLike = {
    kind?: string;
    oauthClientId?: string;
    assetId?: string;
    blueprintId?: string;
    virtualEmployeeId?: string;
    orgId?: string;
    userId?: string;
};
type NotificationAvatarLoaders = {
    getAssetInstance?: (assetId: string) => Promise<{
        blueprintId?: string;
        name?: string;
    } | null>;
    getBlueprintMedia?: (blueprintId: string, slot?: string) => Promise<{
        src?: string;
    } | null>;
    getVirtualEmployeeMedia?: (id: string, slot?: string) => Promise<{
        src?: string;
    } | null>;
    /** Resolve the agent's display name (the media loader only returns an image). */
    getVirtualEmployee?: (id: string) => Promise<{
        name?: string;
    } | null>;
    getAppBranding?: (clientId: string) => Promise<{
        logo?: string;
        name?: string;
    } | null>;
    getOrgBranding?: (orgId: string) => Promise<{
        logo?: string;
        name?: string;
    } | null>;
    getRegionBranding?: () => Promise<{
        logo?: string;
        name?: string;
    } | null>;
};
type AvatarHydratable = {
    source?: NotificationSourceLike | null;
    avatarUrl?: string;
    sourceLabel?: string;
    sourceKind?: string;
    data?: Record<string, unknown> | null;
};
declare function inferNotificationSource(row: AvatarHydratable): NotificationSourceLike;
/**
 * Attach client-only `avatarUrl` / `sourceLabel` / `sourceKind` to each row.
 * Never mutates the input; resolved URLs are cached per source for the call.
 *
 * Unique sources are resolved with a small concurrency pool so a page of rows
 * does not serialize dozens of network lookups.
 */
declare function hydrateNotificationAvatars<T extends AvatarHydratable>(rows: readonly T[], loaders: NotificationAvatarLoaders, options?: {
    concurrency?: number;
}): Promise<Array<T & {
    avatarUrl: string;
    sourceLabel: string;
    sourceKind: string;
}>>;

/**
 * Starter catalog. Portal asset detail and conversation detail are intentionally
 * absent: those rows stay on the section path until dedicated routes exist.
 * App asset and conversation rows still open a native screen when the id is present.
 */
declare const NOTIFICATION_ROUTE_RULES: readonly NotificationRouteRule[];
/** Exact key, or a `prefix.*` pattern (the prefix plus a dot). */
declare function keyMatches(patterns: readonly string[] | undefined, value: string): boolean;

/**
 * Event keys copied from
 * anx-region-node_2/packages/modules/notifications/src/defaults.registry.ts
 * (`DEFAULT_NOTIFICATION_CATEGORIES`). Do not import that module.
 * When the registry gains a key, add it here and either map it in the catalog
 * or append it to `KNOWN_ROUTE_GAPS` on purpose.
 */
declare const NOTIFICATION_EVENT_KEYS: readonly string[];
/**
 * Registry keys that still resolve to `none` on the portal.
 * Asset and conversation keys are mapped to a section (portal detail is a follow-up).
 */
declare const KNOWN_ROUTE_GAPS: readonly string[];
declare const KNOWN_ROUTE_GAP_COUNT: number;

declare function readEventKey(input: NotificationRouteInput): string;
declare function readCategoryKey(input: NotificationRouteInput): string;
declare function readTags(input: NotificationRouteInput): string[];
/** `data.type` first (wake payloads), then the inbox `type`. */
declare function readTypes(input: NotificationRouteInput): string[];
/**
 * First safe object id.
 * Order: `data.nav`, then contact, campaign, lead, project, product,
 * asset instance / asset, cluster, conversation, calendar event (invite only), transaction.
 * An unsafe value is skipped so it cannot block a later safe id.
 */
declare function extractNotificationObject(input: NotificationRouteInput): ExtractedNotificationObject | undefined;
/** Safe ids keyed by the catalog param name. Does not include raw unsafe values. */
declare function collectParamValues(input: NotificationRouteInput): Record<string, string>;

declare function resolveNotificationTarget(input: NotificationRouteInput, opts: ResolveNotificationOptions): ResolvedNotificationTarget;
declare function explainNotification(input: NotificationRouteInput, opts: ResolveNotificationOptions): NotificationRouteExplanation;

/** The fields a filter can look at. Extra fields are ignored. */
type NotificationLike = {
    id?: string;
    categoryKey?: string;
    eventKey?: string;
    resource?: string;
    appClientId?: string;
    urgency?: string;
    [key: string]: unknown;
};
type NotificationUrgency = 'low' | 'normal' | 'high' | 'critical';
type NotificationListenerFilter = {
    /** Exact category keys. */
    categoryKeys?: readonly string[];
    /** Event keys; a trailing `*` is a prefix match (same rule as the catalog). */
    eventKeys?: readonly string[];
    resource?: NotificationRouteResource | readonly NotificationRouteResource[];
    /** Only notifications issued by this Nexus app. */
    appClientId?: string;
    urgency?: readonly NotificationUrgency[];
    /** Anything else the host needs. Runs last. */
    predicate?: (notification: NotificationLike) => boolean;
};
/**
 * Whether a notification matches a filter. An empty filter matches everything,
 * which is what a host that wants a global hook passes.
 */
declare function matchesNotificationFilter(filter: NotificationListenerFilter | undefined, notification: NotificationLike): boolean;
type NotificationListener = (notification: NotificationLike) => void;
type NotificationListenerHandle = {
    /** Subscribe. Returns an unsubscribe. */
    on(listener: NotificationListener): () => void;
    /** Push one notification; only matching listeners run. */
    push(notification: NotificationLike): void;
    /** Remove every listener. */
    clear(): void;
    listenerCount(): number;
};
/**
 * Creates a listener set for one filter.
 *
 * A host that wants several independent hooks creates several handles, or one
 * handle with an empty filter and branches inside its listener. A throwing
 * listener is isolated and reported to `onError`.
 */
declare function createNotificationListener(opts?: {
    filter?: NotificationListenerFilter;
    onError?: (err: unknown, notification: NotificationLike) => void;
}): NotificationListenerHandle;

/** Internal portal path. Rejects protocol-relative, backslash, and embedded URL forms. */
declare function isInternalAppPath(value: unknown): boolean;
/** Route and object ids. Unsafe values must never be interpolated into a path. */
declare function isSafeId(value: unknown): value is string;
/** Absolute https URL with no userinfo, at most 2048 characters. */
declare function isHttpsUrl(value: unknown): boolean;
/**
 * Swap `/user` and `/b2b` so a link opens in the console the user is already in.
 * Same rules as the portal `alignConsoleRoot` helper.
 */
declare function alignConsoleRoot(path: string, currentPath?: string): string;

export { type AvatarHydratable, CHAT_ENTITY_REFERENCE_TYPES, type CatalogAudit, type DispatchNotificationInput, type DispatchResult, type ExtractedNotificationObject, type InboxClassification, KNOWN_ROUTE_GAPS, KNOWN_ROUTE_GAP_COUNT, type ListNotificationsInput, NOTIFICATION_COMMANDS, NOTIFICATION_EVENT_KEYS, NOTIFICATION_ROUTE_RULES, type NotificationAction, type NotificationActionKind, type NotificationActionResult, type NotificationActionStyle, type NotificationAppTarget, type NotificationAskContext, type NotificationAskContextBody, type NotificationAskReference, type NotificationAvatarLoaders, type NotificationCommandClient, type NotificationIcon, type NotificationIconSymbol, type NotificationInboxItem, type NotificationLike, type NotificationLink, type NotificationListener, type NotificationListenerFilter, type NotificationListenerHandle, type NotificationPortalTarget, type NotificationPresentation, type NotificationPriority, type NotificationResolveStep, type NotificationRouteExplanation, type NotificationRouteInput, type NotificationRouteMatch, type NotificationRouteResource, type NotificationRouteRule, type NotificationSourceLike, type NotificationUrgency, type NotificationsClient, type ResolveNotificationOptions, type ResolvedNotificationTarget, actionTarget, alignConsoleRoot, auditCatalog, buildNotificationAskContext, classifyInbox, collectParamValues, createNotificationListener, createNotificationsClient, explain, explainNotification, extractNotificationObject, formatAskFragment, hydrateNotificationAvatars, inferNotificationSource, isHttpsUrl, isInternalAppPath, isSafeId, keyMatches, matchesNotificationFilter, readCategoryKey, readEventKey, readTags, readTypes, resolveNotificationTarget, visibleActions };
