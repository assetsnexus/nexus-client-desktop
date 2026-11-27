/** `X-Anx-Client` value, e.g. `@nexus/commands-client/0.4.0`. */
declare function sdkClientHeaderValue(): string;
type SdkAppInfo = {
    name: string;
    version: string;
};
/**
 * `X-Anx-App` value when name and version match `[A-Za-z0-9._-]{1,64}`.
 * Returns undefined for missing or invalid input — callers skip the header.
 */
declare function sdkAppHeaderValue(app?: SdkAppInfo | null): string | undefined;
/** Always sets `X-Anx-Client`. Sets `X-Anx-App` only when {@link sdkAppHeaderValue} accepts it. */
declare function applySdkHeaders(headers: Record<string, string>, app?: SdkAppInfo | null): void;

type CatalogMeta = {
    catalogVersion: string;
    catalogFingerprint: string;
    commandCount: number;
    deprecatedCount: number;
    generatedAt: string;
    regionSlug?: string;
};
type CommandDescriptor = {
    name: string;
    description?: string;
    metadata?: {
        version?: string;
        deprecated?: boolean;
        replacedBy?: string;
        permissionDomain?: string;
        permissionAction?: string;
    };
    allowed?: boolean;
    allowedReason?: string;
    parameters?: unknown[];
    returns?: unknown;
    examples?: unknown[];
};
declare class DiscoveryNamespace {
    private client;
    constructor(client: NexusClient);
    getCatalogMeta(): Promise<CatalogMeta>;
    listCommands(opts?: {
        annotatePermissions?: boolean;
    }): Promise<CommandDescriptor[]>;
    listDeprecated(): Promise<CommandDescriptor[]>;
}

type EffectiveCapability = {
    command: string;
    allowed: boolean;
    reason?: string;
    requiresApproval?: boolean;
};
type GrantView = {
    grantId: string;
    clientId: string;
    subjectType?: string;
    status: string;
    disabledReason?: string;
    grantedCommands?: string[];
    builtins?: string[];
    optionalDeclined?: string[];
    approvalOverrides?: Record<string, unknown>;
    autoRevokeAt?: string;
    inactivityDisableDueAt?: string;
    lastUsedAt?: string;
    scopeVersion?: number;
    activeTier?: unknown[];
    effectiveCapabilities?: EffectiveCapability[];
    approvalPolicy?: unknown;
};
declare class GrantNamespace {
    private client;
    constructor(client: NexusClient);
    self(): Promise<GrantView | null>;
    capabilities(): Promise<EffectiveCapability[]>;
    approvalPolicy(): Promise<unknown>;
    usage(params?: {
        fromDay?: string;
        toDay?: string;
    }): Promise<unknown>;
    calls(params?: {
        limit?: number;
        offset?: number;
        command?: string;
        outcome?: string;
        from?: string;
        to?: string;
    }): Promise<unknown>;
}

type DeprecationCommandNotice = {
    command: string;
    commandVersion: number;
    latestVersion: number;
    deprecatedSince?: string;
    sunsetAt?: string;
    replacedBy?: string;
    usedByCaller: boolean;
    lastUsedAt?: string;
};
type AnxNodeHealthV1 = {
    status: 'ok' | 'degraded';
    nodeKind: 'region' | 'asset' | 'gateway';
    serverVersion: string;
    protocolVersion: 1;
    catalogFingerprint: string;
    client?: {
        name: string;
        version: string;
        appVersion?: string;
        status: 'current' | 'outdated' | 'unsupported';
        latest?: string;
        minSupported?: string;
    };
    deprecations?: {
        warning: boolean;
        nearestSunsetAt?: string;
        commands: DeprecationCommandNotice[];
    };
};
/**
 * Fired from a health report (`deprecations.warning`) or from
 * `Deprecation` / `Sunset` / `Link` headers on a command response.
 * Delivered once per `catalogFingerprint` + `signature`.
 */
type DeprecationNotice = {
    signature: string;
    catalogFingerprint?: string;
    warning: boolean;
    command?: string;
    nearestSunsetAt?: string;
    deprecation?: string;
    sunset?: string;
    link?: string;
    commands?: DeprecationCommandNotice[];
};

type DataAccessApprovalPrompt = {
    grantId: string | null;
    access: string;
    resource: {
        kind: string;
        id: string;
        name: string | null;
    };
    granteeKind: string | null;
    parents: Array<{
        kind: string;
        id: string;
        name: string | null;
    }>;
    scopeChoices: Array<{
        kind: string;
        id: string;
        name: string;
        label: string;
        isLeaf: boolean;
    }>;
    message: string;
    decisions: Array<'once' | 'always' | 'never'>;
};
declare function mapDataAccessApprovalError(errorObject: {
    code?: string;
    message?: string;
    details?: Record<string, any>;
} | null | undefined): DataAccessApprovalPrompt | null;

type PermissionElevationPrompt = {
    elevationId: string | null;
    /** App elevation id from R5 (`elevationRequestId`). Falls back to `elevationId`. */
    elevationRequestId: string | null;
    /** Portal path the user opens to approve the batch. Relative, as the region sends it. */
    approvalUrl: string | null;
    pack: string | null;
    command: string | null;
    commandNames: string[];
    resourceRef: Record<string, unknown> | null;
    reason: string;
    requiredOnboardingType: string | null;
    onboardingSatisfied: boolean;
    message: string;
};
declare function mapPermissionElevationError(errorObject: {
    code?: string;
    message?: string;
    details?: Record<string, any>;
} | null | undefined): PermissionElevationPrompt | null;

type CommandResponse = {
    responseCode: number;
    responseObject?: any;
    errorObjects?: Array<{
        code?: string;
        message?: string;
        details?: Record<string, any>;
    }>;
    message?: string;
    authRequestId?: string;
    requestId?: string;
};
type RateLimitInfo = {
    limit?: number;
    remaining?: number;
    reset?: number;
    retryAfterSeconds?: number;
};
type SendSuccess<T = unknown> = {
    ok: true;
    kind: 'ok';
    data: T;
    response: CommandResponse;
    requestId: string;
    traceId?: string;
    rateLimit?: RateLimitInfo;
};
type ScaUiMetadata = {
    type?: 'password' | 'code' | 'biometric' | 'waiting' | 'automatic';
    instructions?: string;
    waitingMessage?: string;
    maskedChannel?: string;
    codeLength?: number;
    canResend?: boolean;
    authorizationText?: string;
    dynamicFields?: Array<{
        label: string;
        value: string;
    }>;
    dynamicFieldsHash?: string;
    contextLink?: {
        label: string;
        href: string;
        scope?: string;
    };
};
type LongRunningMode = 'poll' | 'push' | 'poll_push';
type LongRunningTaskProgress = {
    percent?: number;
    step?: string;
    completed?: number;
    total?: number;
};
type LongRunningTaskView = {
    taskId: string;
    command: string;
    status: string;
    mode: LongRunningMode;
    progress?: LongRunningTaskProgress;
    result?: Record<string, unknown>;
    error?: {
        code: string;
        message: string;
    };
    cancelRequested?: boolean;
    channels?: string[];
    createdAt: string;
    updatedAt: string;
    startedAt?: string;
    finishedAt?: string;
    expiresAt: string;
    pollAfterMs?: number;
    jobId?: string;
    sessionId?: string;
};
type SendAccepted<T = unknown> = {
    ok: true;
    kind: 'accepted';
    requestId: string;
    data: T;
    taskId?: string;
    jobId?: string;
    sessionId?: string;
    status?: string;
    mode?: LongRunningMode;
    statusCommand?: string;
    cancelCommand?: string;
    pollAfterMs?: number;
    expiresAt?: string;
    channels?: string[];
    progress?: LongRunningTaskProgress;
    response: CommandResponse;
    rateLimit?: RateLimitInfo;
};
type WaitForTaskOptions = {
    pollAfterMs?: number;
    timeoutMs?: number;
    signal?: AbortSignal;
};
type SendScaRequired = {
    ok: false;
    kind: 'sca_required';
    requestId: string;
    authRequestId: string | null;
    authorizationText?: string;
    dynamicFields?: Record<string, unknown>;
    dynamicFieldsHash?: string;
    sentTo?: string;
    channelType?: string;
    authMethod?: string;
    uiMetadata?: ScaUiMetadata;
    error: {
        code?: string;
        message?: string;
    };
    response: CommandResponse;
    rateLimit?: RateLimitInfo;
};
type SendDataAccessRequired = {
    ok: false;
    kind: 'data_access_approval_required';
    requestId: string;
    dataAccessApproval: DataAccessApprovalPrompt;
    error: {
        code?: string;
        message?: string;
        details?: Record<string, any>;
    };
    response?: CommandResponse;
    rateLimit?: RateLimitInfo;
};
type SendPermissionElevationRequired = {
    ok: false;
    kind: 'permission_elevation_required';
    requestId: string;
    permissionElevation: PermissionElevationPrompt;
    error: {
        code?: string;
        message?: string;
        details?: Record<string, any>;
    };
    response?: CommandResponse;
    rateLimit?: RateLimitInfo;
};
type SendError = {
    ok: false;
    kind: 'error' | 'rate_limited';
    requestId: string;
    error: {
        code?: string;
        message?: string;
        details?: Record<string, any>;
    };
    response?: CommandResponse;
    rateLimit?: RateLimitInfo;
};
type SendResult<T = unknown> = SendSuccess<T> | SendAccepted<T> | SendScaRequired | SendDataAccessRequired | SendPermissionElevationRequired | SendError;
type SendOptions = {
    requestId?: string;
    traceId?: string;
    idempotencyKey?: string;
    /** When false, skip auto idempotency key for non-read commands. Default true. */
    autoIdempotency?: boolean;
    responseExpected?: boolean;
    signal?: AbortSignal;
    timeoutMs?: number;
    identity?: Record<string, unknown>;
    /** Treat as read (no auto idempotency). Auto-detected from command suffix when omitted. */
    isRead?: boolean;
    /** When set, included on the command envelope as `commandVersion`. */
    commandVersion?: number;
    /** Internal: set after a single 401→refresh retry to prevent recursion. */
    _authRetried?: boolean;
};
declare function isLikelyReadCommand(command: string): boolean;

declare class LongRunningNamespace {
    private readonly client;
    constructor(client: NexusClient);
    list(payload?: {
        status?: string;
        command?: string;
        limit?: number;
        cursor?: string;
    }): Promise<SendResult<{
        items: LongRunningTaskView[];
        total: number;
        nextCursor?: string;
    }>>;
    get(taskId: string): Promise<SendResult<{
        task: LongRunningTaskView;
    }>>;
    cancel(taskId: string): Promise<SendResult<{
        task: LongRunningTaskView;
    }>>;
    waitForTask(taskId: string, options?: WaitForTaskOptions): Promise<LongRunningTaskView>;
    sendAndWait<T = unknown>(command: string, payload: Record<string, unknown>, options?: SendOptions & WaitForTaskOptions): Promise<SendResult<T> | {
        ok: true;
        kind: 'accepted';
        task: LongRunningTaskView;
        requestId: string;
    }>;
}
declare function isAcceptedResult<T>(result: SendResult<T>): result is SendAccepted<T>;

type MembershipLoginPassword = 'none' | 'user_password' | 'membership_password';
type EnforcementMode = 'warn' | 'grace_then_block';
/** Public fields from `publicPolicy` in the security-policy command handler. */
type OrgSecurityPolicyView = {
    orgId: string;
    enabled: boolean;
    requirePersonalPassword: boolean;
    membershipLoginPassword: MembershipLoginPassword;
    minTwoFactorFactors: number;
    enforcementMode: EnforcementMode;
    requireBiometric: boolean;
    graceDays?: number;
    passwordRotationDays?: number;
    totpRotationDays?: number;
    sessionMaxAgeMinutes?: number;
    idleTimeoutMinutes?: number;
};
type OrgComplianceActivation = {
    slug: string;
    name: string;
    status: string;
    green: boolean;
};
type OrgRegulatoryBundleRow = {
    slug: string;
    status: string;
};
type OrgComplianceGap = {
    standard: string;
    reason: 'missing' | 'not_green';
};
/** `anx.compliance.org-overview.get` payload. */
type OrgComplianceOverview = {
    orgId: string;
    securityPolicyEnabled: boolean;
    activations: OrgComplianceActivation[];
    regulatoryBundles: OrgRegulatoryBundleRow[];
    requiredGaps: OrgComplianceGap[];
    suggestions: Array<{
        slug: string;
        name: string;
        reason: string;
    }>;
};
type SecurityPolicyWarning = {
    code: string;
    message: string;
    deadlineAt?: string;
};
/** `anx.compliance.security-policy.self-status.get` payload. */
type SecurityPolicySelfStatus = {
    policy: OrgSecurityPolicyView | null;
    warnings: SecurityPolicyWarning[];
    missing: string[];
    blocked: boolean;
};
/**
 * Org-admin reads. These commands are unclassified for an app access token
 * and return APP_ACCESS_FORBIDDEN. Call them with the org member session or
 * an org API key — the same commands the ANX app and portal use.
 */
declare class OrgAdminNamespace {
    private readonly client;
    constructor(client: NexusClient);
    securityPolicy(): Promise<OrgSecurityPolicyView>;
    selfStatus(): Promise<SecurityPolicySelfStatus>;
    complianceOverview(): Promise<OrgComplianceOverview>;
}

type PrivacyRequestType = 'access' | 'erasure' | 'rectification' | 'restriction' | 'objection';
type PrivacyRequestView = {
    requestId: string;
    clientId: string;
    grantId: string;
    sub: string;
    type: PrivacyRequestType;
    status: string;
    dueAt: string;
    extendedUntil?: string | null;
    overdue?: boolean;
    details?: string;
    outcome?: 'fulfilled' | 'rejected' | null;
    summary?: string | null;
    exportReady?: boolean;
    history?: Array<{
        at: string;
        actor: string;
        action: string;
        note?: string;
    }>;
};
type PrivacyExportUpload = {
    requestId: string;
    fileId: string;
    uploadUrl: string;
    method: 'PUT';
    expiresInSeconds: number;
    headers: Record<string, string>;
};
type PrivacyCompleteInput = {
    requestId: string;
    outcome: 'fulfilled' | 'rejected';
    summary?: string;
    rejectionReason?: string;
    legalBasis?: string;
    retainedCategories?: Array<{
        category: string;
        legalBasis: string;
    }>;
};
declare class PrivacyCommandError extends Error {
    readonly code: string;
    readonly httpStatus: number;
    readonly details?: Record<string, unknown>;
    constructor(error: {
        code?: string;
        message?: string;
        details?: Record<string, unknown>;
    }, httpStatus?: number);
}
/** Partner (app client-credentials) privacy-request commands. Scoped to the caller client. */
declare class PrivacyRequestsNamespace {
    private client;
    constructor(client: NexusClient);
    list(options?: {
        cursor?: string;
        limit?: number;
    }): Promise<{
        items: PrivacyRequestView[];
        nextCursor: string | null;
        limit?: number;
    }>;
    get(requestId: string): Promise<PrivacyRequestView>;
    acknowledge(requestId: string): Promise<PrivacyRequestView>;
    extend(requestId: string, months: 1 | 2, extensionReason: string): Promise<PrivacyRequestView>;
    exportUploadUrl(input: {
        requestId: string;
        contentType: string;
        contentLength: number;
        sha256: string;
    }): Promise<PrivacyExportUpload>;
    complete(input: PrivacyCompleteInput): Promise<PrivacyRequestView>;
}

declare class PermissionBatchValidationError extends Error {
    readonly code = "VALIDATION";
    constructor(message: string);
}
type PermissionResourceRef = {
    type: string;
    id: string;
};
type PermissionBatchItem = {
    kind: 'command' | 'data_access';
    commandName?: string;
    dataDomain?: string;
    access?: 'read' | 'write';
    resourceRef?: PermissionResourceRef;
};
declare function normalizePermissionBatch(raw: PermissionBatchItem[]): PermissionBatchItem[];

type PermissionBatchResult = {
    requestId: string;
    approvalUrl: string;
    created: boolean;
    status: string;
    items: unknown[];
};
declare class PermissionsNamespace {
    private readonly client;
    constructor(client: NexusClient);
    /**
     * Pre-declare a batch of command or data-access items.
     * The region coalesces items for the same grant for 30 seconds (max 40).
     */
    requestBatch(input: {
        items: PermissionBatchItem[];
        subjectType?: 'user' | 'org_member';
    }): Promise<PermissionBatchResult>;
}

type RegionRouteKind = 'primary' | 'alternative' | 'internal_lan';
type RegionRoute = {
    url: string;
    /** Lower numbers are preferred. */
    priority: number;
    kind?: RegionRouteKind;
};
type RegionRoutes = {
    slug: string;
    routes: RegionRoute[];
    home?: boolean;
    issuer?: string;
    publicKeyId?: string;
};
type ParseRegionRoutesOptions = {
    /**
     * Allow non-localhost `http:` URLs. `http://localhost`, `127.0.0.1`, and `::1`
     * are accepted even when this is false.
     */
    allowHttp?: boolean;
};
/**
 * Weight passed to {@link scoreRoute}. Lower route priority produces a higher
 * weight so {@link resolveRoutes} (score descending) prefers it.
 */
declare function kindWeightFromPriority(priority: number): number;
/**
 * Accepts an OAuth token body (`anx_region`) or a login response (`region`).
 * Returns undefined when the field is missing or the shape is invalid.
 * Does not throw. Routes are sorted by priority ascending, de-duplicated by
 * URL, and capped at 8.
 */
declare function parseRegionRoutes(body: unknown, options?: ParseRegionRoutesOptions): RegionRoutes | undefined;
/** https always; http only for localhost or when `allowHttp` is set. */
declare function canonicalRouteUrl(raw: string, allowHttp: boolean): string | undefined;

/**
 * Shape returned by `OAuth2AppSubscriptionGetHandler`.
 * The handler ignores the caller and always returns the free tier.
 * Paid tiers, `APP_PLAN`, and reseller offer seeds are not implemented.
 */
type AppSubscriptionSnapshot = {
    tiers: Array<{
        tierId: string;
        name?: string;
        isDefault?: boolean;
        price?: number;
    }>;
    activeTier: Array<{
        tierId: string;
    }>;
    managedExternally: boolean;
};
type AppStoreListingSummary = {
    clientId: string;
    name: string;
    description?: string;
    tagline?: string;
    category?: string;
    targetAudience: string[];
    visibility: string;
    publishedAt?: string;
};
type AppStoreListResult = {
    items: AppStoreListingSummary[];
    total: number;
};
declare class SubscriptionsNamespace {
    private client;
    constructor(client: NexusClient);
    /**
     * `anx.oauth2.app-subscription.get`. Builtin-allowed for an app token.
     * The region handler currently returns a fixed free tier and `managedExternally: false`.
     */
    getActiveTier(): Promise<AppSubscriptionSnapshot>;
    listAppStoreListings(params?: {
        category?: string;
        targetAudience?: string;
        q?: string;
        limit?: number;
        offset?: number;
    }): Promise<AppStoreListResult>;
    getListing(clientId: string): Promise<AppStoreListingSummary>;
}

/** Partner-facing shapes for R3 login requirements, R4 fields, and R5 catalog groups. */
type MinVerificationLevel = 0 | 1 | 2;
type RequirementBundleTarget = 'user' | 'org';
type RequirementBundle = {
    slug: string;
    target: RequirementBundleTarget;
};
/** Stored on the OAuth client. Unset `defaultSubjectType` keeps the region org-id heuristic. */
type LoginRequirements = {
    minVerificationLevel: MinVerificationLevel;
    requiredBundles: RequirementBundle[];
};
type DefaultSubjectType = 'user' | 'org_member';
type RequirementAction = {
    type: 'add_contact';
    channel?: string;
} | {
    type: 'verify_contact';
    channel?: string;
} | {
    type: 'open_regulatory_bundle';
    portalPath: string;
    returnUrl?: string;
    bundleSlug?: string;
};
/** `anx.oauth2.authorize.info` requirements block. */
type AuthorizeRequirements = {
    met: boolean;
    missing: string[];
    actions: RequirementAction[];
};
type DataAccessMode = 'on_request' | 'allow_all' | 'deny';
/**
 * Consent / wizard group. Storage and contacts set `resourceScoped` so the UI
 * shows resource pickers instead of a plain checkbox.
 */
type CatalogGroup = {
    key: string;
    label: string;
    subPortal?: string;
    readOnly?: boolean;
    read: string[];
    write: string[];
    dataDomains?: string[];
    resourceScoped?: boolean;
};
type RegulatoryStatusKind = 'kyc' | 'kyb' | 'age' | 'identity';
type RegulatoryStatusValue = 'verified' | 'pending' | 'rejected' | 'expired' | 'revoked' | 'none';
type RegulatoryStatusTarget = 'user' | 'org';
type RegulatoryStatusRow = {
    bundleSlug: string;
    kind: RegulatoryStatusKind;
    target: RegulatoryStatusTarget;
    status: RegulatoryStatusValue;
    verifiedAt?: string;
    expiresAt?: string;
};
type RegulatoryStatusResult = {
    statuses: RegulatoryStatusRow[];
    /** RS256 JWS. `aud` is the client id. Lifetime is about five minutes. */
    attestation: string;
    attestationExpiresAt: string;
};
type RegulatoryAttestationClaims = {
    iss: string;
    aud: string | string[];
    sub: string;
    typ: 'anx-regulatory-status';
    grantId: string;
    subjectType: 'user' | 'org_member';
    statuses: RegulatoryStatusRow[];
    exp: number;
    iat?: number;
};
type SubjectIdentity = {
    subjectType: 'user' | 'org_member';
    sub: string;
    grantId: string;
    organization?: {
        orgId: string;
        name?: string;
        logoUrl?: string;
    };
};
type SubjectIdentitiesResult = {
    identities: SubjectIdentity[];
};
type FieldOmittedReason = 'not_verified' | 'unavailable';
type FieldsGetResult = {
    fields: Record<string, unknown>;
    omitted: Array<{
        field: string;
        reason: FieldOmittedReason;
    }>;
};
type FieldRequestItem = {
    field: string;
    purpose?: string;
};
type FieldsRequestResult = {
    requestId: string | null;
    alreadyGranted: string[];
    pending: string[];
};

declare class SubjectFieldsNamespace {
    private readonly client;
    constructor(client: NexusClient);
    get(): Promise<FieldsGetResult>;
    request(fields: FieldRequestItem[]): Promise<FieldsRequestResult>;
}
declare class SubjectNamespace {
    private readonly client;
    readonly fields: SubjectFieldsNamespace;
    constructor(client: NexusClient);
    /** Consented identities for this user and client. Does not list unconsented memberships. */
    identities(): Promise<SubjectIdentitiesResult>;
    /**
     * Public regulatory rows plus a short-lived RS256 attestation.
     * Verify the JWS with `verifyAttestation` before trusting `statuses`.
     */
    regulatoryStatus(): Promise<RegulatoryStatusResult>;
}

type TokenProvider = {
    getAccessToken(): Promise<string | null>;
    /** Optional refresh hook invoked on 401. Return true if a new token is available. */
    refresh?(): Promise<boolean>;
};
declare class StaticTokenProvider implements TokenProvider {
    private token;
    constructor(token: string | null);
    getAccessToken(): Promise<string | null>;
    setToken(token: string | null): void;
}
declare class BearerTokenProvider implements TokenProvider {
    private getToken;
    private onRefresh?;
    constructor(getToken: () => string | null | Promise<string | null>, onRefresh?: (() => Promise<boolean>) | undefined);
    getAccessToken(): Promise<string | null>;
    refresh(): Promise<boolean>;
}
type IdentityContext = {
    userId?: string;
    orgId?: string;
    membershipId?: string;
    deviceId?: string;
    subjectType?: 'user' | 'org_member' | 'app';
};

type Logger = {
    debug?: (msg: string, meta?: Record<string, unknown>) => void;
    info?: (msg: string, meta?: Record<string, unknown>) => void;
    warn?: (msg: string, meta?: Record<string, unknown>) => void;
    error?: (msg: string, meta?: Record<string, unknown>) => void;
};
declare function redactForLog(value: unknown): unknown;
declare function createRequestId(): string;
declare function createIdempotencyKey(): string;

type Transport = {
    request(input: {
        method: string;
        path: string;
        headers: Record<string, string>;
        body?: string;
        signal?: AbortSignal;
        /** Read hint for failover classification (reads carry no idempotency key). */
        isRead?: boolean;
    }): Promise<{
        status: number;
        headers: Headers;
        text: string;
    }>;
};
type NexusClientHealthOptions = {
    /** Reset after every successful request. Default 5 minutes. */
    idleIntervalMs?: number;
    onReport?: (health: AnxNodeHealthV1) => void;
    onDeprecation?: (notice: DeprecationNotice) => void;
};
type NexusClientCoreOptions = {
    tokenProvider?: TokenProvider;
    identity?: IdentityContext | (() => IdentityContext | null);
    fetchImpl?: typeof fetch;
    transport?: Transport;
    logger?: Logger;
    defaultTimeoutMs?: number;
    maxRetries?: number;
    docsBaseUrl?: string;
    /** Sent as `X-Anx-App: <name>/<version>` when both tokens match `[A-Za-z0-9._-]{1,64}`. */
    app?: SdkAppInfo;
    /** Opt-in idle `GET /health` on the current primary. */
    health?: NexusClientHealthOptions;
    /**
     * Region origins. When set and `transport` is omitted, the client builds a
     * {@link RoutedTransport}. `baseUrl` is then optional.
     */
    routes?: RegionRoutes;
    /** Caller's home region origin. Not used as a failover target unless it is also in `routes`. */
    homeBaseUrl?: string;
};
/** `baseUrl` is required unless `routes.routes` is non-empty. */
type NexusClientOptions = NexusClientCoreOptions & ({
    baseUrl: string;
} | {
    baseUrl?: string;
    routes: RegionRoutes;
});
declare class NexusClient {
    readonly grant: GrantNamespace;
    readonly subscriptions: SubscriptionsNamespace;
    readonly discovery: DiscoveryNamespace;
    readonly longRunning: LongRunningNamespace;
    readonly subject: SubjectNamespace;
    readonly permissions: PermissionsNamespace;
    readonly orgAdmin: OrgAdminNamespace;
    readonly privacyRequests: PrivacyRequestsNamespace;
    private readonly baseUrl;
    private readonly homeBaseUrl?;
    private readonly configuredRoutes?;
    private readonly tokenProvider?;
    private readonly identity?;
    private readonly fetchImpl;
    private readonly transport?;
    private readonly ownedTransport?;
    private readonly app?;
    private readonly healthPinger?;
    private readonly logger;
    private readonly defaultTimeoutMs;
    private readonly maxRetries;
    private readonly docsBaseUrl?;
    private circuitOpenUntil;
    private consecutiveFailures;
    constructor(opts: NexusClientOptions);
    /** Current primary origin, without a trailing slash. */
    getBaseUrl(): string;
    getHomeBaseUrl(): string | undefined;
    /** Stop the health pinger and owned route probes. */
    dispose(): void;
    getJson<T>(path: string, signal?: AbortSignal): Promise<T>;
    send<T = unknown>(command: string, payload?: Record<string, unknown>, options?: SendOptions): Promise<SendResult<T>>;
    /**
     * Complete SCA via anx.security.auth.verify-2fa then retry the original command
     * with the **same** requestId (required for dynamic-linking / SCA correlation).
     */
    sendWithSca<T = unknown>(command: string, payload: Record<string, unknown>, verify: {
        authRequestId: string;
        code: string;
        deviceId?: string;
    }, options?: SendOptions): Promise<SendResult<T>>;
    verifyTwoFactor(params: {
        authRequestId: string;
        code: string;
        deviceId?: string;
    }): Promise<SendResult>;
    private mapResponse;
    private resolveIdentity;
    private postCommand;
    private healthHeaders;
    private observeResponse;
    private rawRequest;
}

/**
 * Package version injected by tsup (`__NEXUS_SDK_VERSION__`).
 * Vitest sets the same define so tests see the package.json version.
 */
declare const SDK_VERSION: string;

/**
 * Canonical idempotency header already sent by {@link NexusClient}.
 * Region-node should treat this as the write-replay key.
 */
declare const IDEMPOTENCY_HEADER = "Idempotency-Key";
/**
 * Alternate header. Routed transport treats either header as permission
 * to fail a write over onto the next route after timeout or connection reset.
 */
declare const IDEMPOTENCY_HEADER_ALT = "x-anx-idempotency-key";
declare function hasIdempotencyHeader(headers: Record<string, string> | undefined): boolean;

type NexusErrorCode = 'TRANSPORT_ERROR' | 'TIMEOUT' | 'RATE_LIMITED' | 'INVALID_RESPONSE' | 'UNAUTHORIZED' | 'FORBIDDEN' | 'NOT_FOUND' | 'SCA_REQUIRED' | 'DATA_ACCESS_APPROVAL_REQUIRED' | 'PERMISSION_ELEVATION_REQUIRED' | 'ATTESTATION_INVALID' | 'APPROVER_INSUFFICIENT_PERMISSION' | 'ONBOARDING_REQUIRED_FOR_GRANT' | 'INVALID_GRANT' | 'INVALID_CLIENT' | 'REQUIREMENTS_NOT_MET' | 'REGION_NOT_FOUND' | 'NOT_IMPLEMENTED' | 'UNKNOWN';
type NexusErrorCatalogEntry = {
    code: NexusErrorCode;
    httpStatus: number;
    retryable: boolean;
    meaning: string;
    remediation: string;
    docsAnchor: string;
};
/** Partner-visible error catalog — must stay aligned with region oauth2-contract. */
declare const NEXUS_ERROR_CATALOG: Record<NexusErrorCode, NexusErrorCatalogEntry>;
declare class NexusError extends Error {
    readonly code: NexusErrorCode;
    readonly retryable: boolean;
    readonly docsUrl: string;
    readonly httpStatus: number;
    readonly cause?: unknown;
    readonly meta?: Record<string, unknown>;
    constructor(code: NexusErrorCode, message?: string, opts?: {
        cause?: unknown;
        meta?: Record<string, unknown>;
        docsBaseUrl?: string;
    });
}
declare function mapHttpStatusToCode(status: number): NexusErrorCode;

type PermissionRequestStatus = 'open' | 'decided' | 'revoked';
type PermissionRequestSnapshot = {
    requestId: string;
    status: PermissionRequestStatus | string;
    approvalUrl: string | null;
    items: Array<{
        itemId?: string;
        kind?: string;
        decision?: string;
        commandName?: string;
        dataDomain?: string;
    }>;
};
type CommandSender = {
    send<T = unknown>(command: string, payload?: Record<string, unknown>): Promise<SendResult<T>>;
};
/** Reads `permission_request` and `status` after the portal sends the user back. */
declare function parsePermissionRequestReturn(raw: string): {
    requestId: string;
    status: 'approved' | 'denied' | 'pending';
} | null;
/**
 * 403 PERMISSION_ELEVATION_REQUIRED for an app command inside the requestable ceiling.
 * `approvalUrl` is the portal path from the region. `waitForDecision` polls
 * `anx.permission-grants.requests.list` until the request leaves `open`.
 */
declare class ElevationRequiredError extends NexusError {
    readonly approvalUrl: string;
    readonly elevationRequestId: string;
    readonly command: string | null;
    constructor(input: {
        approvalUrl?: string | null;
        elevationRequestId: string;
        command?: string | null;
        message?: string;
    });
    /**
     * Portal URL for the permission-request page, with `return_to` for the app.
     * Relative approval paths stay on `portalOrigin`. A different host is rejected.
     */
    buildRedirectUrl(input: {
        portalOrigin: string;
        returnTo: string;
    }): string;
    static fromSendResult(result: SendResult): ElevationRequiredError | null;
    waitForDecision(client: CommandSender | NexusClient, opts?: {
        timeoutMs?: number;
        pollAfterMs?: number;
        signal?: AbortSignal;
    }): Promise<PermissionRequestSnapshot>;
}

type AttestationLogger = {
    warn?: (message: string, meta?: Record<string, unknown>) => void;
};
type JwksKeySource = {
    getKey(kid?: string): Promise<Record<string, unknown> | null>;
};
/**
 * Verify an RS256 regulatory attestation.
 * `aud` must be the calling client id. HS256 and missing `kid` are rejected.
 * The token itself is never logged.
 */
declare function verifyAttestation(opts: {
    attestation: string;
    issuer: string;
    audience: string;
    jwks: JwksKeySource;
    nowMs?: number;
    clockSkewSeconds?: number;
    logger?: AttestationLogger;
}): Promise<RegulatoryAttestationClaims>;

declare class FieldClaimValidationError extends Error {
    readonly code = "FIELD_CONSENT_INVALID";
    constructor(message: string);
}
declare function isCatalogField(field: string): boolean;
/** Canonicalize a batched field request before it is sent. */
declare function normalizeFieldRequest(raw: Array<{
    field?: unknown;
    purpose?: unknown;
}>): Array<{
    field: string;
    purpose?: string;
}>;

type RegionPublicEndpoints = {
    regionSlug: string;
    countryCode?: string;
    displayName?: string;
    publicBaseUrl: string;
    oauthIssuer?: string;
};
type RegionResolver = {
    resolve(query: {
        countryCode?: string;
        regionSlug?: string;
        loginHintHash?: string;
    }): Promise<RegionPublicEndpoints | null>;
    list?(countryCode?: string): Promise<RegionPublicEndpoints[]>;
};
declare class StaticRegionIndex implements RegionResolver {
    private regions;
    constructor(regions: RegionPublicEndpoints[]);
    resolve(query: {
        countryCode?: string;
        regionSlug?: string;
    }): Promise<RegionPublicEndpoints | null>;
    list(countryCode?: string): Promise<RegionPublicEndpoints[]>;
}
/**
 * Resolves regions via a region's public `anx.country.list` / `anx.region.list`
 * endpoints. Requires a bootstrap base URL (any known public region or docs BFF).
 */
declare class CountryRegionResolver implements RegionResolver {
    private bootstrapBaseUrl;
    private fetchImpl;
    constructor(bootstrapBaseUrl: string, fetchImpl?: typeof fetch);
    list(countryCode?: string): Promise<RegionPublicEndpoints[]>;
    resolve(query: {
        countryCode?: string;
        regionSlug?: string;
    }): Promise<RegionPublicEndpoints | null>;
}
/**
 * Planned gateway contract (not implemented — throws NOT_IMPLEMENTED):
 *
 * The client sends an encrypted login envelope sealed to the target region's
 * public key (`publicKeyId`). The gateway forwards that ciphertext and does
 * not learn the login hint. The region's response is a {@link RegionRoutes}
 * document: `slug`, prioritized https origins (`priority`, optional `kind`),
 * and optional `home`, `issuer`, and `publicKeyId`.
 *
 * Use {@link StaticRegionIndex}, {@link CountryRegionResolver}, or a token
 * `anx_region` / login `region` payload parsed with `parseRegionRoutes` until
 * anx-gateway ships this flow.
 */
declare class GatewayRegionResolver implements RegionResolver {
    private _gatewayUrl;
    constructor(_gatewayUrl: string);
    resolve(_query: {
        countryCode?: string;
        regionSlug?: string;
        loginHintHash?: string;
    }): Promise<RegionPublicEndpoints | null>;
}

type PkcePair = {
    codeVerifier: string;
    codeChallenge: string;
    codeChallengeMethod: 'S256';
};
declare function generatePkce(): Promise<PkcePair>;
declare function generateOAuthState(): string;
type AuthorizeUrlParams = {
    issuer: string;
    clientId: string;
    redirectUri: string;
    scope?: string;
    state: string;
    codeChallenge: string;
    codeChallengeMethod?: 'S256';
    subjectType?: 'user' | 'org_member';
    orgId?: string;
    /**
     * OIDC prompt. One value or a space-separated list: `login`, `consent`,
     * `select_account`, `create`. `create` opens registration. `login` and
     * `create` together are rejected.
     */
    prompt?: AuthorizePrompt | readonly AuthorizePrompt[];
};
declare const AUTHORIZE_PROMPT_VALUES: readonly ["login", "consent", "select_account", "create"];
type AuthorizePrompt = (typeof AUTHORIZE_PROMPT_VALUES)[number];
declare function buildAuthorizeUrl(params: AuthorizeUrlParams): string;
type TokenResponse = {
    access_token: string;
    token_type: string;
    expires_in: number;
    refresh_token?: string;
    id_token?: string;
    scope?: string;
    grant_id?: string;
    subject_type?: string;
    org_id?: string;
    membership_id?: string;
    /** Present when the token body includes a valid `anx_region` document. */
    anx_region?: RegionRoutes;
};
declare function exchangeAuthorizationCode(opts: {
    issuer: string;
    clientId: string;
    clientSecret?: string;
    code: string;
    redirectUri: string;
    codeVerifier: string;
    fetchImpl?: typeof fetch;
}): Promise<TokenResponse>;
declare function refreshAccessToken(opts: {
    issuer: string;
    clientId: string;
    clientSecret?: string;
    refreshToken: string;
    fetchImpl?: typeof fetch;
}): Promise<TokenResponse>;
type IntrospectionResponse = {
    active: boolean;
    scope?: string;
    client_id?: string;
    sub?: string;
    exp?: number;
    iat?: number;
    jti?: string;
    anx_subject_type?: string;
    anx_grant_id?: string;
    anx_grant_status?: string;
};
declare function introspectToken(opts: {
    issuer: string;
    clientId: string;
    clientSecret: string;
    token: string;
    fetchImpl?: typeof fetch;
}): Promise<IntrospectionResponse>;
declare function fetchUserInfo(opts: {
    issuer: string;
    accessToken: string;
    fetchImpl?: typeof fetch;
}): Promise<Record<string, unknown>>;
declare function revokeToken(opts: {
    issuer: string;
    token: string;
    clientId: string;
    clientSecret?: string;
    tokenTypeHint?: 'access_token' | 'refresh_token';
    fetchImpl?: typeof fetch;
}): Promise<void>;
declare function fetchDiscovery(opts: {
    issuer: string;
    fetchImpl?: typeof fetch;
}): Promise<Record<string, unknown>>;
type Jwks = {
    keys: Array<Record<string, unknown> & {
        kid?: string;
    }>;
};
declare class JwksCache {
    private issuer;
    private fetchImpl;
    private cache;
    private negativeUntil;
    private readonly ttlMs;
    private readonly negativeTtlMs;
    private readonly minRefreshIntervalMs;
    private lastRefreshAt;
    constructor(issuer: string, fetchImpl?: typeof fetch, opts?: {
        ttlMs?: number;
        negativeTtlMs?: number;
        minRefreshIntervalMs?: number;
    });
    getKey(kid?: string): Promise<Record<string, unknown> | null>;
    getJwks(force?: boolean): Promise<Jwks | null>;
}
/** Clock skew tolerance for id_token validation (seconds). */
declare const ID_TOKEN_CLOCK_SKEW_SECONDS = 60;

/**
 * Inbound MCP server (JSON-RPC 2.0 over HTTP).
 *
 * This is the app side of the MCP story: the region's agent calls
 * `mcp__<slug>__<tool>` and the region forwards the call to the app. The app
 * only implements `initialize`, `tools/list` and `tools/call`; everything else
 * is the transport's job.
 *
 * Registering the server on the agent is a portal step (an app may not widen its
 * own agent's MCP servers), so this module deliberately has no registration
 * side effect.
 */
type McpToolSchema = {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
};
type McpToolResult = {
    content: Array<{
        type: 'text';
        text: string;
    }>;
    isError?: boolean;
};
type McpToolHandler = (args: Record<string, unknown>) => McpToolResult | Promise<McpToolResult>;
type JsonRpcRequest = {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: Record<string, unknown>;
};
type JsonRpcResponse = {
    jsonrpc: '2.0';
    id: string | number | null;
    result?: unknown;
    error?: {
        code: number;
        message: string;
        data?: unknown;
    };
};
declare const MCP_PROTOCOL_VERSION = "2024-11-05";
/** A tool result carrying JSON. */
declare function mcpJsonResult(value: unknown): McpToolResult;
/** A tool result carrying an error message. */
declare function mcpErrorResult(message: string): McpToolResult;
type McpServerOptions = {
    /** The MCP slug; the agent sees `mcp__<slug>__<tool>`. */
    slug: string;
    version?: string;
    tools: McpToolSchema[];
    handlers: Record<string, McpToolHandler>;
};
type McpServer = {
    /** Handles one JSON-RPC request. Returns null for a notification. */
    handle: (request: JsonRpcRequest) => Promise<JsonRpcResponse | null>;
    /** Synchronous variant, for tests and simple tools. */
    handleRequest: (request: JsonRpcRequest) => JsonRpcResponse | null;
    tools: McpToolSchema[];
};
declare function createMcpServer(opts: McpServerOptions): McpServer;

/**
 * Seed-catalog helpers.
 *
 * An app that seeds its own agent from code needs three things, and they are
 * the same for every app:
 *
 * - a deterministic serialization, so the same config always hashes the same;
 * - a hash, so a boot re-seed whose config did not change is a no-op;
 * - a diff against the live grant, so a missing permission is reported instead
 *   of surfacing as a random failure later.
 */
/** Deterministic JSON: object keys sorted, arrays kept in order. */
declare function canonicalJson(value: unknown): string;
/**
 * `sha256:<hex>` over the canonical payload.
 *
 * Uses WebCrypto (`globalThis.crypto.subtle`), which is present in browsers and
 * in Node 19+. Deliberately no `node:crypto` fallback: a bundler that walks this
 * module (the portal's webpack build does) cannot resolve a `node:` scheme and
 * fails the whole build, and every supported runtime already has WebCrypto.
 */
declare function catalogHash(payload: unknown): Promise<string>;
/**
 * Commands the app declares it needs but the grant does not include.
 *
 * `grantedCommands` is what the region actually allows; a command missing here
 * is the exact thing the developer has to add to the app's requested
 * permissions.
 */
declare function missingPermissions(required: readonly string[], granted: readonly string[]): string[];
/**
 * Reads `grantedCommands` out of `anx.oauth2.grants.list`.
 *
 * The app token is scoped to its own client, so the first active grant is the
 * one this session is using.
 */
declare function grantedCommandsFromList(data: unknown): string[] | null;

type AppRequirementTarget = {
    kind: 'app';
    clientId: string;
} | {
    kind: 'objectType' | 'capability' | 'signal';
    slug: string;
};
interface AppRequirement {
    target: AppRequirementTarget;
    /** Semver floor for a specific app. */
    minVersion?: string;
    /** Required stops install/consent; optional only warns. */
    required: boolean;
    /** One line shown to the user (max 280). */
    purpose: string;
    /** Minimum tier the subject must hold on the producer. */
    minTierId?: string;
}
interface AppRequirements {
    requires: AppRequirement[];
}
interface AppObjectType {
    slug: string;
    label: string;
    description?: string;
    operations?: {
        list?: string;
        get?: string;
        create?: string;
        update?: string;
        delete?: string;
    };
}
interface AppSignal {
    slug: string;
    title: string;
    description?: string;
    channels?: Array<'notification' | 'toolset'>;
}
interface AppCapability {
    slug: string;
    title: string;
    description?: string;
    exclusive?: boolean;
}
interface AppToolExposure {
    mode: 'none' | 'all' | 'allowlist' | 'blocklist';
    patterns?: string[];
    partnerClientIds?: string[];
}
interface AppNativeToolPolicy {
    disable?: Array<{
        pattern: string;
        reason: string;
    }>;
    customize?: Array<{
        pattern: string;
        reason: string;
    }>;
}
interface AppManifest {
    version: string;
    objectTypes?: AppObjectType[];
    signals?: AppSignal[];
    capabilities?: AppCapability[];
    toolExposure?: AppToolExposure;
    nativeToolPolicy?: AppNativeToolPolicy;
    agentDm?: {
        enabled: boolean;
    };
}
type AppRequirementState = 'satisfied' | 'missing' | 'version_mismatch' | 'ambiguous' | 'tier_required' | 'conflict';
interface AppRequirementResolution {
    target: AppRequirementTarget;
    required: boolean;
    purpose: string;
    status: AppRequirementState;
    resolved?: {
        clientId: string;
        name: string;
        version?: string;
    };
    candidates?: Array<{
        clientId: string;
        name: string;
        version?: string;
    }>;
    action?: {
        kind: 'install_app' | 'choose_app' | 'choose_tier' | 'choose_primary';
        clientId?: string;
        appstorePath?: string;
    };
}
interface AppRequirementsPayload {
    requirements: AppRequirementResolution[];
    warnings: string[];
}
interface AppManifestSeed {
    manifest: AppManifest;
    requirements?: AppRequirements;
}
interface AppManifestSeedResult {
    /** `sha256:<hex>` over the canonical seed. */
    hash: string;
    /** The canonical JSON the hash was taken over. */
    canonical: string;
}
/**
 * Hash a manifest + requirements seed. A re-seed whose hash is unchanged is a
 * no-op; a changed hash re-applies.
 */
declare function createAppManifest(seed: AppManifestSeed): Promise<AppManifestSeedResult>;
interface AppManifestDiff {
    changed: boolean;
    hash: string;
    /** Top-level keys that differ (`manifest`, `requirements`). */
    changedKeys: string[];
}
/**
 * Diff a previous seed against the next one. `previousHash` is what the app
 * stored last time it pushed; when it is absent the seed is treated as changed.
 */
declare function diffAppManifest(previous: AppManifestSeed | null | undefined, next: AppManifestSeed, previousHash?: string | null): Promise<AppManifestDiff>;
/** The exact next step for one resolved requirement, or null when satisfied. */
declare function requirementAction(resolution: AppRequirementResolution): AppRequirementResolution['action'] | null;
/** True when a required dependency still blocks approval. */
declare function blocksApproval(payload: AppRequirementsPayload | null | undefined): boolean;
/** The requirements that still need the user's attention (non-satisfied). */
declare function pendingRequirements(payload: AppRequirementsPayload | null | undefined): AppRequirementResolution[];
/**
 * True when `consumerClientId` may call `toolName` on a producer that declares
 * `exposure`. Mirrors the region's pure rule so an app can predict the outcome.
 */
declare function isToolExposed(input: {
    exposure?: AppToolExposure;
    consumerClientId?: string;
    toolName: string;
}): boolean;
/** Filter a producer's tool names down to what a consumer may call. */
declare function exposedTools(input: {
    exposure?: AppToolExposure;
    consumerClientId?: string;
    toolNames: string[];
}): string[];
/**
 * Nexus commands a producer's `nativeToolPolicy` removes from an agent's belt.
 * `customize` patterns are kept (the app's rules are injected instead).
 */
declare function disabledNativeCommands(policy: AppNativeToolPolicy | undefined): string[];

/**
 * `custom_http` brain contract, app side.
 *
 * The region's `CustomHttpAdapter` calls four endpoints. The contract is small
 * on purpose: the partner owns its store, Nexus only reads and (when an ingest
 * path is configured) writes.
 *
 *   GET  <base>/health                      -> { healthy, readyForIngestion }
 *   POST <base>/query   {query,topK,...}    -> { items: [{id,text,score,metadata}] }
 *   POST <base>/ingest  {items:[...]}       -> { batchId }
 *   GET  <base>/ingest/status?batchId=...   -> { status, processedCount, totalCount }
 *
 * Ingest is asynchronous by contract: acknowledge a batch id, then report
 * progress. A synchronous "indexed" reply would be a claim the region cannot
 * verify.
 */
type BrainQueryBody = {
    query?: string;
    topK?: number;
    filters?: Record<string, unknown>;
    scopes?: string[];
};
type BrainQueryItem = {
    id: string;
    text: string;
    score: number;
    metadata: Record<string, unknown>;
};
type BrainIngestItem = {
    externalId: string;
    text: string;
    type: 'memory' | 'knowledge';
    metadata?: Record<string, unknown>;
};
type BrainIngestStatus = {
    status: 'pending' | 'processing' | 'completed' | 'failed';
    processedCount: number;
    totalCount: number;
    errors?: string[];
};
type BrainHealth = {
    healthy: boolean;
    readyForIngestion: boolean;
    version?: string;
    error?: string;
};
type CustomBrainHandlers = {
    /** Search the store. */
    query: (body: BrainQueryBody) => {
        items: BrainQueryItem[];
    } | Promise<{
        items: BrainQueryItem[];
    }>;
    /** Accept a batch. Optional: without it the brain is read-only. */
    ingest?: (body: {
        items: BrainIngestItem[];
        database?: string | null;
    }) => {
        batchId: string;
    } | Promise<{
        batchId: string;
    }>;
    /** Report progress for a batch. Required when `ingest` is set. */
    ingestStatus?: (batchId: string) => BrainIngestStatus | null | Promise<BrainIngestStatus | null>;
    /** Optional health override; the default reports healthy. */
    health?: () => BrainHealth;
};
type CustomBrain = {
    health: () => BrainHealth;
    query: (body: BrainQueryBody) => Promise<{
        items: BrainQueryItem[];
    }>;
    ingest: (body: {
        items?: BrainIngestItem[];
        database?: string | null;
    }) => Promise<{
        batchId: string;
    }>;
    ingestStatus: (batchId: string) => Promise<BrainIngestStatus | null>;
    /** True when an ingest handler is configured. */
    writable: boolean;
};
declare function createCustomBrain(handlers: CustomBrainHandlers): CustomBrain;

/**
 * Fallback chat for "Nexus is down / the grant was revoked".
 *
 * Deliberately limited: a plain OpenAI-compatible completion with no tools, no
 * memory and no subagents. That is Nexus's job when it is reachable. The point
 * is that the app never dead-ends.
 *
 * With no provider configured the app answers from a local function, so a fresh
 * clone works offline. A broken provider degrades to the local answer instead of
 * surfacing a dead end.
 */
type FallbackMessage = {
    role: 'system' | 'user' | 'assistant';
    content: string;
};
type FallbackCompletion = {
    choices: Array<{
        message: {
            role: 'assistant';
            content: string;
        };
    }>;
    /** Which path answered, so the UI can label it honestly. */
    source: 'provider' | 'local';
};
type FallbackChatOptions = {
    /** OpenAI-compatible base URL, e.g. `https://openrouter.ai/api/v1`. */
    baseUrl?: string;
    apiKey?: string;
    model?: string;
    /** Prepended as a system message when a provider is used. */
    systemPrompt?: string;
    /** The offline answer. Receives the last user message. */
    localAnswer: (question: string) => string;
    fetchImpl?: typeof fetch;
};
type FallbackChat = {
    complete: (input: {
        messages?: FallbackMessage[];
        model?: string;
    }) => Promise<FallbackCompletion>;
};
declare function createFallbackChat(opts: FallbackChatOptions): FallbackChat;

/**
 * Browser command allowlist for a server-side command proxy.
 *
 * The region grant is the authoritative bound: an app token can only call what
 * the user consented to. This is the second gate, and it exists because the
 * browser is the least trusted part of the app: a compromised page must not be
 * able to reach a credential surface even if the grant happens to include it.
 *
 * The rule is a prefix allowlist with a deny list that always wins. It is
 * deliberately coarse — a new chat command under `anx.communicate.` works
 * without editing anything, while `anx.oauth2.client.*` stays unreachable from
 * the page no matter what.
 *
 * The defaults are the Nexus surfaces a browser legitimately drives. Pass your
 * own `allow` to narrow them further; the default deny list is not meant to be
 * removed.
 */
type BrowserCommandAllowlistOptions = {
    /** Prefixes the browser may call. Defaults to the Nexus chat/app surfaces. */
    allow?: readonly string[];
    /** Prefixes that are never reachable, even inside an allowed prefix. */
    deny?: readonly string[];
    /** Exact commands that are never reachable. */
    denyExact?: readonly string[];
};
type BrowserCommandDecision = {
    allowed: boolean;
    reason?: 'not_allowed' | 'denied_prefix' | 'denied_exact';
};
/** Surfaces a browser legitimately drives. */
declare const NEXUS_BROWSER_ALLOW_PREFIXES: readonly string[];
/**
 * Never reachable from the browser, even inside an allowed prefix. These mint
 * or rotate credentials, move money, or manage the app's own registration.
 */
declare const NEXUS_BROWSER_DENY_PREFIXES: readonly string[];
/** Exact commands denied despite an allowed prefix. */
declare const NEXUS_BROWSER_DENY_EXACT: readonly string[];
type BrowserCommandAllowlist = {
    check(command: string): BrowserCommandDecision;
    allow: readonly string[];
    deny: readonly string[];
    denyExact: readonly string[];
};
declare function createBrowserCommandAllowlist(opts?: BrowserCommandAllowlistOptions): BrowserCommandAllowlist;

/**
 * Client-side configuration: code defaults + user overrides.
 *
 * A Nexus app usually ships sensible defaults in code and lets the user adjust
 * a few of them. That is the same shape for chat (which panels, which model
 * picker, voice on/off) and for the app's own settings (which perspective,
 * which units), so it lives here once instead of in every app.
 *
 * The rules:
 *
 * - `defaults` come from code and are never persisted.
 * - `overrides` are what the user changed, persisted under one key.
 * - `get()` is `defaults` deep-merged with `overrides`, so a new default in a
 *   later release reaches a user who never touched that key.
 * - `version` guards a schema change: a stored payload from an older version is
 *   dropped (or migrated) rather than merged into a shape it no longer matches.
 * - Arrays replace, they do not merge: a user who removes an item means it.
 *
 * The store is synchronous to read (it hydrates from storage once) and async to
 * hydrate, so a browser `localStorage` and a native async store both work.
 */
/** A partial that also allows partial nested objects. */
type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends Record<string, unknown> ? DeepPartial<T[K]> : T[K];
};
type ClientConfigStorage = {
    getItem(key: string): string | null | Promise<string | null>;
    setItem(key: string, value: string): void | Promise<void>;
    removeItem(key: string): void | Promise<void>;
};
type ClientConfigLogger = {
    warn?: (message: string, meta?: Record<string, unknown>) => void;
};
type ClientConfigStoreOptions<T extends Record<string, unknown>> = {
    /** Code defaults. Never persisted. */
    defaults: T;
    /** Storage key. Namespace it per app, e.g. `myapp.settings`. */
    key: string;
    /** Bump when the shape changes incompatibly. Default 1. */
    version?: number;
    /** Defaults to `localStorage` when available, otherwise memory. */
    storage?: ClientConfigStorage;
    /** Optional: turn an older stored payload into overrides for the new shape. */
    migrate?: (stored: unknown, fromVersion: number) => DeepPartial<T> | null;
    logger?: ClientConfigLogger;
};
type ClientConfigSnapshot<T extends Record<string, unknown>> = {
    version: number;
    overrides: Partial<T>;
};
type ClientConfigStore<T extends Record<string, unknown>> = {
    /** Defaults deep-merged with the current overrides. */
    get(): T;
    /** Only what the user changed. */
    overrides(): Partial<T>;
    /** Deep-merges a patch into the overrides, persists, and notifies. */
    set(patch: DeepPartial<T>): T;
    /** Resets one key to its default, or every key when called with no argument. */
    reset(key?: keyof T): T;
    /** Replaces the overrides wholesale (e.g. "restore defaults"). */
    replace(overrides: DeepPartial<T>): T;
    /** Subscribe to changes. Returns an unsubscribe. */
    subscribe(listener: (config: T) => void): () => void;
    /** Loads from storage. Call once at startup; `get()` works before it too. */
    hydrate(): Promise<T>;
    /** A portable snapshot, for export/import or a server-side profile. */
    export(): ClientConfigSnapshot<T>;
    /** Applies a snapshot, ignoring one from a different version. */
    import(payload: unknown): T;
};
/** Deep merge: objects merge, arrays and primitives replace. */
declare function mergeConfig<T extends Record<string, unknown>>(base: T, patch: Record<string, unknown>): T;
declare function createClientConfigStore<T extends Record<string, unknown>>(opts: ClientConfigStoreOptions<T>): ClientConfigStore<T>;

/**
 * A small typed event bus.
 *
 * A host needs to hook into what the SDK does — analytics, SEO page events, a
 * toast, a UI refresh — without forking the SDK or polling state. The bus is
 * deliberately tiny and synchronous:
 *
 * - `on(type | '*', listener)` and `on(predicate, listener)` both return an
 *   unsubscribe function.
 * - `emit` is public, so a host can publish its own `app.*` events on the same
 *   rail and keep one subscription model for its UI.
 * - A throwing listener is isolated: it is reported to `onError` and never
 *   breaks the operation that emitted the event.
 *
 * No event carries a token, a message body or any other secret. The payloads
 * are ids, command names, codes and timings.
 */

type NexusSessionEvent = {
    type: 'session.started';
    sessionId: string;
    subjectType: NexusSubjectType;
} | {
    type: 'session.completed';
    sessionId: string;
    level: NexusIdentityLevel;
} | {
    type: 'session.refreshed';
    sessionId: string;
} | {
    type: 'session.revoked';
    sessionId: string;
} | {
    type: 'session.failed';
    sessionId: string;
    code: NexusTokenErrorCode;
} | {
    type: 'command.sent';
    sessionId: string;
    command: string;
    ok: boolean;
    responseCode: number;
    durationMs: number;
} | {
    type: 'command.failed';
    sessionId: string;
    command: string;
    responseCode: number;
    code?: string;
} | {
    type: 'probe';
    sessionId: string;
    result: NexusAccessProbe;
} | {
    type: 'identity.switched';
    from: string;
    to: string;
    subjectType: NexusSubjectType;
};
/** Host-published events. `app.` is reserved so they cannot collide. */
type NexusAppEvent = {
    type: `app.${string}`;
} & Record<string, unknown>;
type NexusEvent = NexusSessionEvent | NexusAppEvent;
type NexusEventListener = (event: NexusEvent) => void;
type NexusEventFilter = (event: NexusEvent) => boolean;
type NexusEventBus = {
    /** Subscribe by exact type, or `'*'` for everything. Returns an unsubscribe. */
    on(type: NexusEvent['type'] | '*', listener: NexusEventListener): () => void;
    /** Subscribe with a predicate. Returns an unsubscribe. */
    on(filter: NexusEventFilter, listener: NexusEventListener): () => void;
    /** One-shot subscription. Returns an unsubscribe. */
    once(type: NexusEvent['type'] | '*', listener: NexusEventListener): () => void;
    /** Publish an event. Hosts use this for their own `app.*` events. */
    emit(event: NexusEvent): void;
    /** Remove every listener. */
    clear(): void;
    listenerCount(): number;
};
declare function createNexusEventBus(opts?: {
    onError?: (err: unknown, event: NexusEvent) => void;
}): NexusEventBus;

/**
 * Server-side Nexus session types.
 *
 * The host owns persistence: pass any store (memory, file, Postgres, Redis).
 * The manager never assumes a single session, a single org, or a single
 * identity — a session can hold a personal identity and several org
 * memberships, and switching between them is a new authorize.
 */

type NexusSubjectType = 'user' | 'org_member';
/** What a pending login needs to finish. Never persisted outside the store. */
type NexusLoginIntent = {
    state: string;
    codeVerifier: string;
    subjectType: NexusSubjectType;
    orgId?: string;
    /** Same-origin path to land on after the callback. */
    returnTo?: string;
};
/**
 * One session, as the store holds it.
 *
 * `accessToken` is optional because a restored session starts with only the
 * refresh token; the manager mints an access token on demand.
 */
type NexusSessionRecord = {
    id: string;
    accessToken?: string;
    refreshToken?: string;
    subjectType?: NexusSubjectType;
    orgId?: string;
    intent?: NexusLoginIntent;
    /** Unix milliseconds, derived from the access token's `exp` when known. */
    accessExpiresAt?: number;
};
/**
 * The persistence port. Every method may be sync or async, so an in-memory map
 * and a database repository are both valid implementations.
 */
type NexusSessionStore = {
    get(id: string): NexusSessionRecord | undefined | Promise<NexusSessionRecord | undefined>;
    set(record: NexusSessionRecord): void | Promise<void>;
    delete(id: string): void | Promise<void>;
    /** Optional. Used by boot-time work that has no session id yet. */
    list?(): NexusSessionRecord[] | Promise<NexusSessionRecord[]>;
};
/**
 * What the region actually granted, not what the app wishes for.
 *
 * - `anonymous` — no session.
 * - `user` — a personal (`subject_type=user`) grant.
 * - `tenant` — an `org_member` grant. The app token does not carry the member's
 *   Nexus role, so this means "member of a tenant", never "tenant admin".
 * - `app_admin` — the token carries `app_roles: ['app_admin']`.
 */
type NexusIdentityLevel = 'anonymous' | 'user' | 'tenant' | 'app_admin';
type NexusSessionView = {
    signedIn: boolean;
    level: NexusIdentityLevel;
    subjectType: NexusSubjectType | null;
    orgId: string | null;
    appRoles: string[];
    appTenantOrg: string | null;
    /** Unix milliseconds, when the token said. */
    accessExpiresAt: number | null;
};
type NexusTokenErrorCode = 'NEXUS_UNAVAILABLE' | 'GRANT_REVOKED' | 'INVALID_GRANT' | 'CLIENT_AUTH_FAILED' | 'CLOCK_SKEW' | 'AUDIENCE_MISMATCH' | 'REFRESH_MISSING' | 'SESSION_NOT_FOUND' | 'UNKNOWN';
type NexusTokenError = {
    code: NexusTokenErrorCode;
    message: string;
    /** What to check, in the order worth checking it. */
    hint: string;
};
type NexusTokenResult = {
    ok: true;
} | {
    ok: false;
    error: NexusTokenError;
};
/** One command result, shaped for a host that renders its own UI. */
type NexusCommandOutcome = {
    ok: boolean;
    responseCode: number;
    data: unknown;
    errorCode?: string;
    message?: string;
};
/**
 * Three states, and they are not interchangeable.
 *
 * - `granted` — the grant works.
 * - `grant_required` — no grant, revoked, or the session expired. The answer is
 *   "sign in", not a fallback product.
 * - `degraded` — Nexus is unreachable or the token is unusable for a reason
 *   that is not consent. This is the only state that warrants a fallback.
 */
type NexusAccessProbe = 'granted' | 'grant_required' | 'degraded';
type NexusSessionLogger = {
    info?: (message: string, meta?: Record<string, unknown>) => void;
    warn?: (message: string, meta?: Record<string, unknown>) => void;
};
type NexusSessionManagerOptions = {
    /** Optional bus to use instead of the manager's own. */
    events?: NexusEventBus;
    /** Region public REST origin (the OAuth2 issuer), not the portal. */
    issuer: string;
    clientId: string;
    clientSecret?: string;
    redirectUri: string;
    /** Defaults to `openid`. */
    scope?: string;
    /** The host's persistence. */
    store: NexusSessionStore;
    fetchImpl?: typeof fetch;
    logger?: NexusSessionLogger;
    /** Clock, for tests. */
    now?: () => number;
    /** Session id factory, for tests. */
    newSessionId?: () => string;
};
/**
 * The whole Nexus session surface a host needs.
 *
 * Every method takes a session id, so a host with several users (or several
 * identities per user) keeps its own keying and passes it through.
 */
type NexusSessionManager = {
    /** Starts a login and returns the authorize URL to redirect to. */
    startLogin(input: {
        subjectType: NexusSubjectType;
        orgId?: string;
        returnTo?: string;
    }): Promise<{
        sessionId: string;
        authorizeUrl: string;
    }>;
    /** Finishes the callback. Throws on a state mismatch or a rejected exchange. */
    completeLogin(input: {
        sessionId: string;
        code: string;
        state: string;
    }): Promise<{
        sessionId: string;
        returnTo?: string;
    }>;
    refresh(sessionId: string): Promise<NexusTokenResult>;
    revoke(sessionId: string): Promise<NexusTokenResult>;
    /** Sends a command with the session's token, refreshing once on a 401. */
    sendCommand(sessionId: string, command: string, payload?: Record<string, unknown>): Promise<NexusCommandOutcome>;
    /** One cheap read that separates a missing grant from an outage. */
    probe(sessionId: string): Promise<NexusAccessProbe>;
    /** What the region actually granted, for rendering. */
    view(sessionId: string): Promise<NexusSessionView>;
    /** Consented identities (personal + org memberships). */
    identities(sessionId: string): Promise<unknown>;
    /** A different identity is a new authorize, not a local flag. */
    switchIdentity(sessionId: string, input: {
        subjectType: NexusSubjectType;
        orgId?: string;
        returnTo?: string;
    }): Promise<{
        sessionId: string;
        authorizeUrl: string;
    }>;
    /** Restores a persisted session by minting an access token from its refresh token. */
    restore(sessionId: string): Promise<NexusTokenResult>;
    /**
     * The raw access token, for host-side calls that need a `NexusClient` (field
     * claims, regulatory status, permission batches). Server-side only: never
     * send this to a browser.
     */
    accessToken(sessionId: string): Promise<string | null>;
    /**
     * Lifecycle events. Subscribe for analytics, UI hooks or your own `app.*`
     * events; no event carries a token or a message body.
     */
    events: NexusEventBus;
};

declare function createNexusSessionManager(opts: NexusSessionManagerOptions): NexusSessionManager;

/**
 * Identity helpers for an app token.
 *
 * The region puts only what the app is allowed to see into the token: a
 * pairwise `sub`, the subject type, and (when granted) the org and the app
 * roles. There is no platform user id, so the app must never try to derive one.
 */

type NexusAppTokenClaims = {
    sub?: string;
    subjectType?: string;
    orgId?: string;
    membershipId?: string;
    app_roles?: string[];
    app_roles_v?: number;
    app_tenant_org?: string;
    scope?: string;
    /** Unix seconds. */
    exp?: number;
    [key: string]: unknown;
};
declare function decodeAppTokenClaims(token: string | undefined | null): NexusAppTokenClaims | null;
/** Unix milliseconds from the token's `exp`, or null when absent. */
declare function accessExpiresAtFromClaims(claims: NexusAppTokenClaims | null): number | null;
declare function deriveIdentityLevel(input: {
    signedIn: boolean;
    claims: NexusAppTokenClaims | null;
}): NexusIdentityLevel;
/** The view a host renders. Pure, so it is testable without a store. */
declare function buildSessionView(input: {
    accessToken?: string | null;
    subjectType?: NexusSubjectType | null;
    orgId?: string | null;
}): NexusSessionView;
/**
 * A post-login landing path: same-origin, absolute path, no scheme, no `..`.
 * Anything else is dropped so a callback cannot become an open redirect.
 */
declare function safeReturnTo(value: string | undefined | null): string | undefined;

declare function tokenError(code: NexusTokenErrorCode, message: string): NexusTokenError;
/**
 * Classifies a refresh/revoke failure. Deliberately conservative: an unknown
 * shape stays `UNKNOWN` rather than guessing, because a wrong hint sends the
 * developer down the wrong path.
 */
declare function classifyTokenError(err: unknown): NexusTokenError;
/** Codes that mean "the user has to sign in again". */
declare function nexusGrantRequired(code: string | null | undefined): boolean;
/** Grant missing, login expired, or Nexus unreachable. */
declare function nexusOfflineCode(code: string | null | undefined): boolean;
declare function classifyNexusProbe(input: {
    code?: string | null;
    responseCode?: number | null;
}): NexusAccessProbe;
/**
 * The fallback is for an outage, never for a consent problem: a missing grant
 * must show the sign-in panel, not a different product.
 */
declare function fallbackSelected(probe: NexusAccessProbe): boolean;
/** The minimal client shape a browser probe needs. */
type NexusProbeClient = {
    send: (command: string, payload?: Record<string, unknown>) => Promise<{
        ok?: boolean;
        responseCode?: number;
        code?: string;
        data?: unknown;
    } | unknown>;
};
/**
 * One cheap read that separates a missing grant from an outage.
 *
 * Browser-side: the host passes its `CommandClient`. The server-side equivalent
 * is `NexusSessionManager.probe(sessionId)`.
 */
declare function probeNexusAvailability(client: NexusProbeClient): Promise<NexusAccessProbe>;
/** User-facing copy for a command failure. The code stays machine-readable. */
declare function nexusErrorMessage(code: string | null | undefined): string;

/**
 * Browser session for Login with Nexus.
 *
 * The host owns where the credential lives (httpOnly cookie via its BFF, or
 * the same persisted session store it already uses). This module never writes
 * a global and never logs token material. It restores one session:
 *
 *   - still inside the expiry skew → use it
 *   - inside the skew or already expired → refresh once
 *   - refresh rejected and the access token is already past expiry → clear and reauth
 *   - refresh rejected while the access token is still inside its real expiry → keep it
 *   - transport failure → keep the stored session and do not ask for login
 *
 * A second `restore()` shares the in-flight attempt so two mounts cannot
 * rotate the refresh token twice.
 */
declare const NEXUS_SESSION_EXPIRY_SKEW_MS = 60000;
type NexusSessionRead = {
    present: boolean;
    /** Unix milliseconds. Null means the store did not say — refresh once. */
    accessExpiresAt: number | null;
};
type NexusSessionRefreshResult = {
    ok: true;
    accessExpiresAt: number | null;
} | {
    ok: false;
    reason: 'rejected' | 'unavailable';
};
interface NexusBrowserSessionPort {
    read(): Promise<NexusSessionRead>;
    /** One refresh. Do not retry a rejected refresh inside the port. */
    refresh(): Promise<NexusSessionRefreshResult>;
    /** Drop the persisted session. Used only after a dead refresh token. */
    clear(): Promise<void>;
}
type NexusSessionRestoreResult = {
    outcome: 'restored';
    refreshed: boolean;
} | {
    outcome: 'reauth';
    reason: 'signed_out' | 'refresh_rejected';
} | {
    outcome: 'unavailable';
};
type NexusSessionMetricOutcome = 'restore' | 'reauth' | 'unavailable';
type NexusSessionLogFields = {
    outcome: NexusSessionMetricOutcome;
    refreshed?: boolean;
    reason?: string;
};
declare function readNexusBrowserSessionMetrics(): Record<NexusSessionMetricOutcome, number>;
declare function resetNexusBrowserSessionMetrics(): void;
/** True when the access token should be refreshed before it is sent. */
declare function accessTokenNeedsRefresh(expiresAt: number | null, now: number, skewMs?: number): boolean;
/** True when the access token is still inside its real expiry, ignoring skew. */
declare function accessTokenStillValid(expiresAt: number | null, now: number): boolean;
type SessionLogger = (event: 'nexus_session_restore', fields: NexusSessionLogFields) => void;
declare class NexusBrowserSession {
    private readonly port;
    private readonly options;
    private flight;
    constructor(port: NexusBrowserSessionPort, options?: {
        now?: () => number;
        skewMs?: number;
        log?: SessionLogger;
        metric?: (sample: {
            outcome: NexusSessionMetricOutcome;
        }) => void;
    });
    restore(): Promise<NexusSessionRestoreResult>;
    private now;
    private skew;
    private emit;
    private restoreOnce;
}

/**
 * Browser binding for an OAuth `state` value.
 *
 * The PKCE verifier stays on the BFF. This record is only the CSRF state and
 * an expiry, so a portal round-trip can survive a new navigation. The host
 * chooses the storage and the key. Nothing here is a token.
 */
declare const NEXUS_OAUTH_STATE_TTL_MS: number;
declare function writeOAuthState(storage: Storage, key: string, state: string, now?: number, ttlMs?: number): void;
/**
 * Single-use. A missing, expired, or different state is a CSRF failure.
 * A legacy raw state string (no JSON) is accepted until it expires by being
 * consumed, so a login that started before the durable record still finishes.
 */
declare function takeOAuthState(storage: Storage, key: string, state: string, now?: number): boolean;

/**
 * Strict transport-disconnect classifier for region-node HTTP commands.
 *
 * A disconnect means the region gateway never returned an HTTP response
 * (connection refused / DNS / offline). Long command timeouts and HTTP
 * 4xx/5xx must NOT be treated as "region down".
 */
declare const SHORT_TIMEOUT_DISCONNECT_MS = 8000;
type TransportDisconnectInput = {
    /** Axios/fetch-style error (or NexusError). */
    error: unknown;
    /**
     * Request timeout used for this call (ms). When omitted, abort/timeout
     * is never treated as disconnect (long AI commands use 300s).
     * When ≤ SHORT_TIMEOUT_DISCONNECT_MS, abort/timeout may count.
     */
    requestTimeoutMs?: number;
    /** Optional navigator.onLine override (tests / non-browser). */
    online?: boolean;
};
/**
 * Returns true when the failure indicates the region gateway is unreachable
 * (no HTTP response, connection-level).
 */
declare function isTransportDisconnect(input: TransportDisconnectInput): boolean;
/**
 * Convenience for axios-style errors where timeout lives on config.
 */
declare function isTransportDisconnectFromAxios(error: unknown, opts?: {
    online?: boolean;
}): boolean;

/**
 * Retry schedule: 3 total attempts spread over ~10 seconds.
 * Delays between attempts ≈ 3.333s each (with optional jitter).
 */
declare const DEFAULT_MAX_ATTEMPTS = 3;
declare const DEFAULT_RETRY_WINDOW_MS = 10000;
type RetryScheduleOptions = {
    maxAttempts?: number;
    windowMs?: number;
    /** Deterministic jitter factor 0..1; omit for ±10% random. Pass 0 for tests. */
    jitterFactor?: number;
    /** Inject RNG for tests. */
    random?: () => number;
};
/**
 * Delays (ms) to wait AFTER each failed attempt before the next try.
 * Length = maxAttempts - 1. Sum ≈ windowMs when jitter is 0.
 */
declare function computeRetryDelaysMs(opts?: RetryScheduleOptions): number[];
/**
 * Sleep helper that respects AbortSignal.
 */
declare function sleepMs(ms: number, signal?: AbortSignal): Promise<void>;

/**
 * Command connectivity controller: retry queue + degraded/down state machine.
 *
 * Framework-free. Portal/app inject transport + health probe and subscribe
 * to snapshots for overlay / taskbar UX.
 */

type ConnectivityState = 'ok' | 'degraded' | 'down';
type ConnectivitySnapshot = {
    state: ConnectivityState;
    queuedCount: number;
    oldestQueuedAgeMs: number;
    disconnectCount: number;
    consecutiveFailures: number;
    firstUnreachableAt: number | null;
    lastDisconnectAt: number | null;
    lastRecoveredAt: number | null;
    queuedPeak: number;
    /** True when oldestQueuedAgeMs > queueVisibleAfterMs (taskbar hint). */
    queueVisible: boolean;
};
type WrapOptions = {
    command: string;
    payload?: Record<string, unknown>;
    /** Skip retry queue (health, SCA verify, non-critical polls). */
    skipQueue?: boolean;
    /** Background / widget poll — never enqueue, never drive overlay. */
    isNonCritical?: boolean;
    signal?: AbortSignal;
    /** Request timeout used for disconnect classification. */
    requestTimeoutMs?: number;
    /** Override read detection for coalesce. */
    isRead?: boolean;
};
type CommandConnectivityOptions = {
    /** Health probe — any resolved HTTP response means reachable. Throw on transport fail. */
    healthProbe?: () => Promise<void>;
    /** Whether the session is authenticated (affects down threshold). */
    isAuthenticated?: () => boolean;
    /** Logged-in: show overlay after this many ms unreachable. Default 20_000. */
    downAfterMsAuthenticated?: number;
    /** Anonymous: show overlay after this many ms. Default 10_000. */
    downAfterMsAnonymous?: number;
    /** Show queue count in UI after this age. Default 1_000. */
    queueVisibleAfterMs?: number;
    maxAttempts?: number;
    retryWindowMs?: number;
    /** Health probe interval while degraded/down. Default 2_000. */
    probeIntervalMs?: number;
    logger?: Logger;
    now?: () => number;
    /** Emit when state transitions to/from down (portal maps to backend-down/up). */
    onDownChange?: (down: boolean) => void;
    /** Optional clock for retry delays (tests). */
    sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
    random?: () => number;
};
declare class CommandConnectivityController {
    private state;
    private queued;
    private disconnectCount;
    private consecutiveFailures;
    private firstUnreachableAt;
    private lastDisconnectAt;
    private lastRecoveredAt;
    private queuedPeak;
    private listeners;
    private probeTimer;
    private probing;
    private readonly opts;
    private readonly now;
    private readonly sleep;
    private readonly logger;
    constructor(opts?: CommandConnectivityOptions);
    getSnapshot(): ConnectivitySnapshot;
    subscribe(listener: (s: ConnectivitySnapshot) => void): () => void;
    setAuthenticated(fn: () => boolean): void;
    setHealthProbe(fn: () => Promise<void>): void;
    /**
     * Report a transport failure from outside wrap (e.g. axios interceptor for
     * non-command GETs). Does not enqueue; only advances degraded/down.
     */
    reportTransportFailure(error?: unknown, requestTimeoutMs?: number): void;
    /** Report successful reachability (command or health). */
    reportReachable(): void;
    /**
     * Wrap a one-shot transport call with retry queue on disconnect.
     */
    wrap<T>(execute: () => Promise<T>, options: WrapOptions): Promise<T>;
    destroy(): void;
    private emit;
    private isAuth;
    private downThresholdMs;
    private setState;
    private onDisconnect;
    private onRecovered;
    private maybePromoteDown;
    private startProbe;
    private stopProbe;
    private runProbe;
    private enqueueRetry;
    private removeEntry;
    private processEntry;
    private flushQueueImmediate;
}
/** Format a short tooltip for taskbar (English; portal may i18n later). */
declare function formatConnectivityTooltip(snap: ConnectivitySnapshot): string;

/**
 * Shared route score: (1 - loss) * 1000 / max(rtt + 2 * jitter, 1) * kindWeight
 * Must stay identical to Rust RouteScorer::score.
 */
declare function scoreRoute(opts: {
    rttMs: number;
    jitterMs: number;
    lossRatio: number;
    kindWeight: number;
    failed?: boolean;
}): number;
type RouteKind = 'p2p_direct' | 'intranet' | 'lan_mdns' | 'wifi_direct' | 'cluster_peer_relay' | 'registry_relay' | 'turn_relay' | 'federation_relay' | 'ble' | string;
/**
 * Default kind weights aligned with Rust `RouteType::priority_weight`.
 * Order: LAN / intranet > Wi-Fi Direct > peer relay > STUN P2P > registry > TURN > BLE.
 */
declare function defaultKindWeight(kind: RouteKind): number;

/**
 * Shared route resolver: normalize candidate kinds, apply default weights, score
 * and order routes. Used by portal / app / edge once candidates are known.
 * Framework-free; pairs with RouteMonitor for live QoS.
 */

interface RouteCandidateInput {
    id: string;
    kind?: RouteKind;
    /** Override weight; defaults from `defaultKindWeight(kind)`. */
    kindWeight?: number;
    url?: string | null;
    host?: string | null;
    port?: number | null;
    /** Optional measured QoS; missing values score as unknown (rtt 0, loss 0). */
    rttMs?: number;
    jitterMs?: number;
    lossRatio?: number;
    failed?: boolean;
    /** When true, BLE is excluded (media paths). Default false. */
    media?: boolean;
}
interface ResolvedRoute {
    id: string;
    kind: RouteKind;
    kindWeight: number;
    url?: string;
    host?: string;
    port?: number;
    score: number;
    reachable: boolean;
}
/** Normalize asset-node / portal candidate shapes into resolver input. */
declare function normalizeCandidate(raw: {
    routeId?: string;
    route_id?: string;
    id?: string;
    routeType?: string;
    route_type?: string;
    kind?: string;
    priorityWeight?: number;
    priority_weight?: number;
    kindWeight?: number;
    url?: string | null;
    host?: string | null;
    port?: number | null;
}): RouteCandidateInput | null;
/**
 * Score and sort candidates (best first). BLE is dropped when `media` is set
 * on the candidate or when `opts.forMedia` is true.
 */
declare function resolveRoutes(candidates: RouteCandidateInput[], opts?: {
    forMedia?: boolean;
}): ResolvedRoute[];
/** Best non-failed route, or undefined. */
declare function pickBestRoute(candidates: RouteCandidateInput[], opts?: {
    forMedia?: boolean;
}): ResolvedRoute | undefined;
/**
 * App / edge browse hook: turn an mDNS-discovered `_anx._tcp` endpoint into a
 * `lan_mdns` route candidate for {@link resolveRoutes}. Does not perform the
 * native browse itself (platform-specific).
 */
declare function mdnsEndpointToLanCandidate(input: {
    /** Stable id; defaults to `lan_mdns:<host>:<port>`. */
    id?: string;
    host: string;
    port: number;
    /** Prefer https when the asset advertises TLS. Default true. */
    https?: boolean;
    /** Optional asset id from TXT (`assetId`). */
    assetId?: string;
    path?: string;
}): RouteCandidateInput;
/** Merge mDNS discoveries into an existing candidate list (dedupe by id/url). */
declare function mergeLanMdnsCandidates(existing: RouteCandidateInput[], discovered: Array<Parameters<typeof mdnsEndpointToLanCandidate>[0]>): RouteCandidateInput[];

type RouteRole = 'primary' | 'redundant' | 'standby' | 'down';
type ProbeResult = {
    ok: boolean;
    /** Measured RTT in ms when ok. */
    rttMs?: number;
    /** True when RTT was estimated (neither in-band nor HTTP probe available). */
    estimated?: boolean;
};
type RouteProbeFn = (routeId: string) => Promise<ProbeResult>;
type RouteMonitorInput = {
    id: string;
    /** Kind used only for display/weight fallback. */
    kind?: string;
    /** Explicit weight; overrides kind default when set. */
    kindWeight?: number;
    /** Whether this route currently carries control/data traffic. */
    carryingTraffic?: boolean;
};
type RouteQosSnapshot = {
    routeId: string;
    latency: number;
    averageLatency: number;
    jitter: number;
    packetLoss: number;
    lossRatio: number;
    score: number;
    role: RouteRole;
    reachable: boolean;
    isBest: boolean;
    isCurrent: boolean;
    latencyEstimated: boolean;
    lastSeenMs: number;
    kindWeight: number;
    consecutiveLosses: number;
};
type CommandRedundancyConfig = {
    enabled: boolean;
    minRoutes: number;
    maxRoutes: number;
    preferDiverse: boolean;
    includeDegraded: boolean;
};
declare const DEFAULT_COMMAND_REDUNDANCY: CommandRedundancyConfig;
type RouteMonitorClock = {
    now: () => number;
    setTimeout: (fn: () => void, ms: number) => unknown;
    clearTimeout: (id: unknown) => void;
};
type RouteMonitorOptions = {
    clock?: Partial<RouteMonitorClock>;
    probeTimeoutMs?: number;
    windowSize?: number;
    ewmaAlpha?: number;
    hysteresisRatio?: number;
    hysteresisEvals?: number;
    minSwitchIntervalMs?: number;
    fastFailoverLostProbes?: number;
    fastFailoverSilenceMs?: number;
    activeIntervalMs?: number;
    standbyIntervalMs?: number;
    unreachableBaseMs?: number;
    unreachableMaxMs?: number;
    redundancy?: Partial<CommandRedundancyConfig>;
    onUpdate?: (snapshots: RouteQosSnapshot[], primaryId: string | null) => void;
    onSwitch?: (fromId: string | null, toId: string, reason: string) => void;
};
/**
 * Parallel per-route QoS monitor with hysteresis and fast failover.
 * Framework-free; inject a fake clock for tests.
 */
declare class RouteMonitor {
    private readonly clock;
    private readonly probeTimeoutMs;
    private readonly windowSize;
    private readonly ewmaAlpha;
    private readonly hysteresisRatio;
    private readonly hysteresisEvals;
    private readonly minSwitchIntervalMs;
    private readonly fastFailoverLostProbes;
    private readonly fastFailoverSilenceMs;
    private readonly activeIntervalMs;
    private readonly standbyIntervalMs;
    private readonly unreachableBaseMs;
    private readonly unreachableMaxMs;
    private redundancy;
    private readonly onUpdate?;
    private readonly onSwitch?;
    private probeFn;
    private routes;
    private primaryId;
    private lockedRouteId;
    private lastSwitchAt;
    private hysteresisCandidate;
    private hysteresisCount;
    private running;
    private redundantIds;
    constructor(options?: RouteMonitorOptions);
    setProbeFn(fn: RouteProbeFn | null): void;
    setRedundancy(cfg: Partial<CommandRedundancyConfig>): void;
    getRedundancy(): CommandRedundancyConfig;
    /** Manual lock disables auto-switch. Pass null to unlock. */
    setLockedRoute(routeId: string | null): void;
    isLocked(): boolean;
    getPrimaryId(): string | null;
    /** Top-N route ids for redundant command fan-out (primary first). */
    getSendRouteIds(): string[];
    /** Mark which routes currently carry open control/data channels. */
    setCarryingTraffic(routeIds: string[]): void;
    setRoutes(inputs: RouteMonitorInput[]): void;
    start(): void;
    stop(): void;
    /** Record an in-band pong RTT for a route (from control WS / data channel). */
    recordInBandRtt(routeId: string, rttMs: number): void;
    /** Force one parallel probe round (e.g. after route list load). */
    probeAll(): Promise<void>;
    snapshots(): RouteQosSnapshot[];
    private toSnapshot;
    private lossRatio;
    private schedule;
    private nextInterval;
    private clearTimer;
    private runProbe;
    private applyProbe;
    private afterProbe;
    private evaluateSwitch;
    private switchPrimary;
    private recomputeRoles;
    private kindBucket;
    private emit;
}
/**
 * Pick top-N diverse reachable routes for redundant send (pure helper).
 */
declare function pickRedundantRoutes(routes: Array<{
    id: string;
    score: number;
    reachable: boolean;
    kind?: string;
    lossRatio?: number;
}>, cfg?: Partial<CommandRedundancyConfig>): string[];

type RouteAttemptClass = {
    isRead: boolean;
    idempotent: boolean;
};

/** Minimal request shape needed to classify an attempt. */
type ClassifiableRequest = {
    method: string;
    path: string;
    headers: Record<string, string>;
    /** Explicit read hint from the caller (`SendOptions.isRead`). Wins over path inference. */
    isRead?: boolean;
};
/**
 * Classify an ANX command request for {@link RoutedTransport} failover.
 *
 * Every command is a POST, so without this the transport treats reads as
 * non-idempotent writes and refuses to fail over on timeout / connection reset
 * (reads intentionally carry no idempotency key). An explicit `isRead` hint
 * wins; otherwise the command name is inferred with {@link isLikelyReadCommand}.
 * Writes stay idempotent only when they carry an idempotency header.
 */
declare function classifyCommandRequest(input: ClassifiableRequest): RouteAttemptClass;

/**
 * HTTP transport that pins each call to the best region origin and fails over
 * across {@link RegionRoutes}. Background {@link RouteMonitor} probes
 * `GET {origin}/health` and may switch back when a recovered route scores
 * better by {@link RoutedTransportOptions.hysteresisMargin}.
 */

type RoutedTransportRequest = {
    method: string;
    path: string;
    headers: Record<string, string>;
    body?: string;
    signal?: AbortSignal;
    /** Caller's read hint (e.g. `SendOptions.isRead`); consumed by `classify`. */
    isRead?: boolean;
};
type RoutedTransportResponse = {
    status: number;
    headers: Headers;
    text: string;
};
type RouteSwitchHandler = (fromUrl: string | null, toUrl: string, reason: string) => void;
type RegionRedirectEvent = {
    fromUrl: string | null;
    endpoints: string[];
};
type RegionRedirectHandler = (event: RegionRedirectEvent) => void;
type RouteClassifyFn = (input: RoutedTransportRequest) => {
    isRead: boolean;
    idempotent: boolean;
};
type RoutedRouteSnapshot = {
    id: string;
    url: string;
    priority: number;
    kind?: RegionRouteKind;
    score: number;
    failed: boolean;
    active: boolean;
    rttMs: number | null;
    lossRatio: number;
    probeOk: boolean;
};
type RoutedTransportOptions = {
    routes: RegionRoutes;
    fetchImpl?: typeof fetch;
    /** Background health probe interval. Default 30s. */
    probeIntervalMs?: number;
    /** Score points a recovered route must beat the active route by. Default 10. */
    hysteresisMargin?: number;
    /**
     * Allow non-localhost http endpoints adopted from a region redirect.
     * Initial `routes` are used as given (callers validate via parseRegionRoutes).
     */
    allowHttp?: boolean;
    classify?: RouteClassifyFn;
    onRouteSwitch?: RouteSwitchHandler;
    onRegionRedirect?: RegionRedirectHandler;
    logger?: Logger;
    /** Injected into RouteMonitor. Tests pass a fake clock. */
    clock?: Partial<RouteMonitorClock>;
};
declare class RoutedTransport {
    private readonly fetchImpl;
    private readonly logger;
    private readonly probeIntervalMs;
    private readonly hysteresisMargin;
    private readonly allowHttp;
    private readonly classify?;
    private readonly onRouteSwitch?;
    private readonly onRegionRedirect?;
    private readonly monitor;
    private routes;
    private activeId;
    private redirectAdopted;
    constructor(options: RoutedTransportOptions);
    /** Current primary origin without a trailing slash. */
    getPrimaryOrigin(): string;
    snapshots(): RoutedRouteSnapshot[];
    stop(): void;
    request(input: RoutedTransportRequest): Promise<RoutedTransportResponse>;
    /**
     * Failure marks last until a health probe passes. When every route is marked,
     * a request would be refused for a whole probe interval even if the origin
     * already recovered (a lone route is always in this state after one 503).
     * Clear the marks so the request itself is the probe; it re-marks on failure.
     */
    private reviveWhenAllFailed;
    private classifyAttempt;
    private selectRoute;
    private hasAnother;
    private sendOnce;
    private adoptRedirect;
    private replaceRoutes;
    private syncMonitorRoutes;
    private readonly probe;
    /**
     * Switch back only after a successful probe, and only when the candidate
     * beats the active route by the hysteresis margin. Avoids flapping.
     */
    private maybePromote;
    private setActive;
    private fireSwitch;
    private markFailed;
    private scoreAll;
    private toTransportError;
}

type HealthPingerOptions = {
    getBaseUrl: () => string;
    /** Headers for the ping, including Authorization and X-Anx-Client when available. */
    getHeaders?: () => Promise<Record<string, string>> | Record<string, string>;
    fetchImpl?: typeof fetch;
    /** Idle gap after the last successful command. Default 5 minutes. */
    idleIntervalMs?: number;
    onReport?: (health: AnxNodeHealthV1) => void;
    onDeprecation?: (notice: DeprecationNotice) => void;
    logger?: Logger;
};
/**
 * Opt-in idle health ping. The owner calls {@link HealthPinger.touch} after
 * every successful command so a busy client does not ping. Failures use
 * exponential backoff from 5s up to 5 minutes. Deprecation notices fire once
 * per catalog fingerprint + warning signature.
 */
declare class HealthPinger {
    private readonly getBaseUrl;
    private readonly getHeaders?;
    private readonly fetchImpl;
    private readonly idleIntervalMs;
    private readonly onReport?;
    private readonly onDeprecation?;
    private readonly logger;
    private timer;
    private stopped;
    private ticking;
    private pending;
    private backoffMs;
    private readonly seenDeprecations;
    private readonly invalidShapeLogged;
    constructor(options: HealthPingerOptions);
    start(): void;
    /** Reset the idle timer after successful command traffic. */
    touch(): void;
    stop(): void;
    /** Wait for an in-flight ping (tests). */
    settle(): Promise<void>;
    /**
     * Command responses may carry RFC 9745 `Deprecation`, RFC 8594 `Sunset`,
     * and `Link`. Same de-dupe key as health warnings.
     */
    noteResponseHeaders(headers: Headers, command?: string): void;
    private arm;
    private clearTimer;
    private tick;
    private failAndBackoff;
    private resolveHeaders;
    private emitDeprecation;
    private safeReport;
}

/** Parse a `/health` JSON body. Returns undefined when it is not AnxNodeHealthV1. */
declare function parseAnxNodeHealth(body: unknown): AnxNodeHealthV1 | undefined;

export { type AnxNodeHealthV1, type AppCapability, type AppManifest, type AppManifestDiff, type AppManifestSeed, type AppManifestSeedResult, type AppNativeToolPolicy, type AppObjectType, type AppRequirement, type AppRequirementResolution, type AppRequirementState, type AppRequirementTarget, type AppRequirements, type AppRequirementsPayload, type AppSignal, type AppStoreListResult, type AppStoreListingSummary, type AppSubscriptionSnapshot, type AppToolExposure, type AttestationLogger, type AuthorizeRequirements, type AuthorizeUrlParams, BearerTokenProvider, type BrainHealth, type BrainIngestItem, type BrainIngestStatus, type BrainQueryBody, type BrainQueryItem, type BrowserCommandAllowlist, type BrowserCommandAllowlistOptions, type BrowserCommandDecision, type CatalogGroup, type CatalogMeta, type ClientConfigLogger, type ClientConfigSnapshot, type ClientConfigStorage, type ClientConfigStore, type ClientConfigStoreOptions, CommandConnectivityController, type CommandConnectivityOptions, type CommandDescriptor, type CommandRedundancyConfig, type CommandResponse, type CommandSender, type ConnectivitySnapshot, type ConnectivityState, CountryRegionResolver, type CustomBrain, type CustomBrainHandlers, DEFAULT_COMMAND_REDUNDANCY, DEFAULT_MAX_ATTEMPTS, DEFAULT_RETRY_WINDOW_MS, type DataAccessApprovalPrompt, type DataAccessMode, type DefaultSubjectType, type DeprecationCommandNotice, type DeprecationNotice, DiscoveryNamespace, type EffectiveCapability, ElevationRequiredError, type EnforcementMode, type FallbackChat, type FallbackChatOptions, type FallbackCompletion, type FallbackMessage, FieldClaimValidationError, type FieldOmittedReason, type FieldRequestItem, type FieldsGetResult, type FieldsRequestResult, GatewayRegionResolver, GrantNamespace, type GrantView, HealthPinger, type HealthPingerOptions, IDEMPOTENCY_HEADER, IDEMPOTENCY_HEADER_ALT, ID_TOKEN_CLOCK_SKEW_SECONDS, type IdentityContext, type IntrospectionResponse, type JsonRpcRequest, type JsonRpcResponse, JwksCache, type JwksKeySource, type Logger, type LoginRequirements, type LongRunningMode, LongRunningNamespace, type LongRunningTaskView, MCP_PROTOCOL_VERSION, type McpServer, type McpServerOptions, type McpToolHandler, type McpToolResult, type McpToolSchema, type MembershipLoginPassword, type MinVerificationLevel, NEXUS_BROWSER_ALLOW_PREFIXES, NEXUS_BROWSER_DENY_EXACT, NEXUS_BROWSER_DENY_PREFIXES, NEXUS_ERROR_CATALOG, NEXUS_OAUTH_STATE_TTL_MS, NEXUS_SESSION_EXPIRY_SKEW_MS, type NexusAccessProbe, type NexusAppEvent, type NexusAppTokenClaims, NexusBrowserSession, type NexusBrowserSessionPort, NexusClient, type NexusClientHealthOptions, type NexusClientOptions, type NexusCommandOutcome, NexusError, type NexusErrorCatalogEntry, type NexusErrorCode, type NexusEvent, type NexusEventBus, type NexusEventFilter, type NexusEventListener, type NexusIdentityLevel, type NexusLoginIntent, type NexusProbeClient, type NexusSessionEvent, type NexusSessionLogFields, type NexusSessionLogger, type NexusSessionManager, type NexusSessionManagerOptions, type NexusSessionMetricOutcome, type NexusSessionRead, type NexusSessionRecord, type NexusSessionRefreshResult, type NexusSessionRestoreResult, type NexusSessionStore, type NexusSessionView, type NexusSubjectType, type NexusTokenError, type NexusTokenErrorCode, type NexusTokenResult, OrgAdminNamespace, type OrgComplianceOverview, type OrgSecurityPolicyView, type ParseRegionRoutesOptions, type PermissionBatchItem, type PermissionBatchResult, PermissionBatchValidationError, type PermissionElevationPrompt, type PermissionRequestSnapshot, type PermissionRequestStatus, type PermissionResourceRef, PermissionsNamespace, type PkcePair, PrivacyCommandError, type PrivacyCompleteInput, type PrivacyExportUpload, type PrivacyRequestType, type PrivacyRequestView, PrivacyRequestsNamespace, type ProbeResult, type RateLimitInfo, type RegionPublicEndpoints, type RegionRedirectEvent, type RegionRedirectHandler, type RegionResolver, type RegionRoute, type RegionRouteKind, type RegionRoutes, type RegulatoryAttestationClaims, type RegulatoryStatusKind, type RegulatoryStatusResult, type RegulatoryStatusRow, type RegulatoryStatusTarget, type RegulatoryStatusValue, type RequirementAction, type RequirementBundle, type ResolvedRoute, type RetryScheduleOptions, type RouteCandidateInput, type RouteKind, RouteMonitor, type RouteMonitorClock, type RouteMonitorInput, type RouteMonitorOptions, type RouteProbeFn, type RouteQosSnapshot, type RouteRole, type RouteSwitchHandler, type RoutedRouteSnapshot, RoutedTransport, type RoutedTransportOptions, type RoutedTransportRequest, SDK_VERSION, SHORT_TIMEOUT_DISCONNECT_MS, type ScaUiMetadata, type SdkAppInfo, type SecurityPolicySelfStatus, type SendAccepted, type SendOptions, type SendPermissionElevationRequired, type SendResult, StaticRegionIndex, StaticTokenProvider, SubjectFieldsNamespace, type SubjectIdentitiesResult, type SubjectIdentity, SubjectNamespace, SubscriptionsNamespace, type TokenProvider, type TokenResponse, type Transport, type TransportDisconnectInput, type WaitForTaskOptions, type WrapOptions, accessExpiresAtFromClaims, accessTokenNeedsRefresh, accessTokenStillValid, applySdkHeaders, blocksApproval, buildAuthorizeUrl, buildSessionView, canonicalJson, canonicalRouteUrl, catalogHash, classifyCommandRequest, classifyNexusProbe, classifyTokenError, computeRetryDelaysMs, createAppManifest, createBrowserCommandAllowlist, createClientConfigStore, createCustomBrain, createFallbackChat, createIdempotencyKey, createMcpServer, createNexusEventBus, createNexusSessionManager, createRequestId, decodeAppTokenClaims, defaultKindWeight, deriveIdentityLevel, diffAppManifest, disabledNativeCommands, exchangeAuthorizationCode, exposedTools, fallbackSelected, fetchDiscovery, fetchUserInfo, formatConnectivityTooltip, generateOAuthState, generatePkce, grantedCommandsFromList, hasIdempotencyHeader, introspectToken, isAcceptedResult, isCatalogField, isLikelyReadCommand, isToolExposed, isTransportDisconnect, isTransportDisconnectFromAxios, kindWeightFromPriority, mapDataAccessApprovalError, mapHttpStatusToCode, mapPermissionElevationError, mcpErrorResult, mcpJsonResult, mdnsEndpointToLanCandidate, mergeConfig, mergeLanMdnsCandidates, missingPermissions, nexusErrorMessage, nexusGrantRequired, nexusOfflineCode, normalizeCandidate, normalizeFieldRequest, normalizePermissionBatch, parseAnxNodeHealth, parsePermissionRequestReturn, parseRegionRoutes, pendingRequirements, pickBestRoute, pickRedundantRoutes, probeNexusAvailability, readNexusBrowserSessionMetrics, redactForLog, refreshAccessToken, requirementAction, resetNexusBrowserSessionMetrics, resolveRoutes, revokeToken, safeReturnTo, scoreRoute, sdkAppHeaderValue, sdkClientHeaderValue, sleepMs, takeOAuthState, tokenError, verifyAttestation, writeOAuthState };
