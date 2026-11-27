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

export { type AppCapability, type AppManifest, type AppManifestDiff, type AppManifestSeed, type AppManifestSeedResult, type AppNativeToolPolicy, type AppObjectType, type AppRequirement, type AppRequirementResolution, type AppRequirementState, type AppRequirementTarget, type AppRequirements, type AppRequirementsPayload, type AppSignal, type AppToolExposure, type BrainHealth, type BrainIngestItem, type BrainIngestStatus, type BrainQueryBody, type BrainQueryItem, type BrowserCommandAllowlist, type BrowserCommandAllowlistOptions, type BrowserCommandDecision, type ClientConfigLogger, type ClientConfigSnapshot, type ClientConfigStorage, type ClientConfigStore, type ClientConfigStoreOptions, type CustomBrain, type CustomBrainHandlers, type FallbackChat, type FallbackChatOptions, type FallbackCompletion, type FallbackMessage, type JsonRpcRequest, type JsonRpcResponse, MCP_PROTOCOL_VERSION, type McpServer, type McpServerOptions, type McpToolHandler, type McpToolResult, type McpToolSchema, NEXUS_BROWSER_ALLOW_PREFIXES, NEXUS_BROWSER_DENY_EXACT, NEXUS_BROWSER_DENY_PREFIXES, blocksApproval, canonicalJson, catalogHash, createAppManifest, createBrowserCommandAllowlist, createClientConfigStore, createCustomBrain, createFallbackChat, createMcpServer, diffAppManifest, disabledNativeCommands, exposedTools, grantedCommandsFromList, isToolExposed, mcpErrorResult, mcpJsonResult, mergeConfig, missingPermissions, pendingRequirements, requirementAction };
