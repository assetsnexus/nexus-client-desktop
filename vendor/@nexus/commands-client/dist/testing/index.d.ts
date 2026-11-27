type SdkAppInfo = {
    name: string;
    version: string;
};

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

type FixtureHandler = (envelope: {
    command: string;
    payload: Record<string, unknown>;
    requestId: string;
}) => CommandResponse | Promise<CommandResponse>;
declare function createInMemoryTransport(handlers: Record<string, FixtureHandler>): Transport;
declare function fixtureOk(data?: unknown): CommandResponse;
declare function fixtureAccepted(overrides?: Partial<{
    jobId: string;
    sessionId: string;
    status: string;
}>): CommandResponse;
declare function fixtureLongRunning(overrides?: Partial<{
    taskId: string;
    status: string;
    mode: string;
    command: string;
    sessionId: string;
    jobId: string;
    pollAfterMs: number;
    expiresAt: string;
}>): CommandResponse;
declare function fixtureAcceptedLegacy202(overrides?: Partial<{
    jobId: string;
    sessionId: string;
    status: string;
}>): CommandResponse;
declare function fixtureTaskView(overrides?: Partial<{
    taskId: string;
    status: string;
    command: string;
}>): CommandResponse;
declare function fixtureSca(authRequestId?: string): CommandResponse;
declare function fixtureDataAccessApproval(overrides?: Partial<{
    grantId: string;
    resourceId: string;
}>): CommandResponse;
declare function fixturePermissionElevation(overrides?: Partial<{
    elevationId: string;
    pack: string;
    command: string;
    requiredOnboardingType: string | null;
    onboardingSatisfied: boolean;
}>): CommandResponse;
declare function fixtureRateLimited(): {
    status: number;
    headers: Headers;
    text: string;
};
declare function createTestClient(handlers: Record<string, FixtureHandler>): NexusClient;

export { type FixtureHandler, createInMemoryTransport, createTestClient, fixtureAccepted, fixtureAcceptedLegacy202, fixtureDataAccessApproval, fixtureLongRunning, fixtureOk, fixturePermissionElevation, fixtureRateLimited, fixtureSca, fixtureTaskView };
