type SceneKind = 'user' | 'agent' | 'asset_agent';
type SceneEntity = {
    id: string;
    kind?: string;
    pose?: {
        x?: number;
        y?: number;
        z?: number;
        yaw?: number;
        [k: string]: unknown;
    };
    presenceOpacity?: number;
    [k: string]: unknown;
};
type SceneSnapshot = {
    version?: number;
    mode?: string;
    roomId?: string;
    seq?: number;
    entities: SceneEntity[];
    tMs?: number;
    presence?: Record<string, unknown>;
    [k: string]: unknown;
};
type SceneIntent = {
    op: string;
    entityId?: string;
    kind?: string;
    x?: number;
    y?: number;
    z?: number;
    yaw?: number;
    pose?: Record<string, unknown>;
    entity?: SceneEntity;
    ghost?: unknown;
    connection?: unknown;
    movementPrefs?: Record<string, unknown>;
    [k: string]: unknown;
};
type SceneSocket = {
    emit: (event: string, payload?: unknown, ack?: (res: unknown) => void) => void;
    on: (event: string, handler: (...args: unknown[]) => void) => void;
    off?: (event: string, handler: (...args: unknown[]) => void) => void;
    connected?: boolean;
};
type SceneClientEvent = 'snapshot' | 'delta' | 'joints' | 'status' | 'controlSession' | 'cameraPermission' | 'marker' | 'ping';
type SceneClient = {
    transport: 'remote' | 'local-fallback';
    join(seedEntities?: SceneEntity[]): Promise<SceneSnapshot>;
    sendIntent(intent: SceneIntent): unknown;
    on(event: SceneClientEvent | string, handler: (payload: unknown) => void): (() => void) | void;
    off(event: SceneClientEvent | string, handler: (payload: unknown) => void): void;
    getSnapshot(): SceneSnapshot;
    dispose(): void;
    registerJointSource?(opts: {
        assetId: string;
        metricsWsUrl: string;
        hz?: number;
    }): unknown;
    getLatestJoints?(assetId: string): Record<string, number> | null;
    setControlSession?(payload: Record<string, unknown>): unknown;
    setCameraGrant?(payload: {
        assetId: string;
        viewerId: string;
        grant: boolean;
    }): unknown;
};
type JoinTicketResponse = {
    token: string;
    expiresAt: string;
    jti: string;
    roomId: string;
    kind: SceneKind;
};

type FetchSceneJoinTicketOpts = {
    baseUrl: string;
    roomId: string;
    kind?: SceneKind;
    token?: string;
    ttlSeconds?: number;
    fetchFn?: typeof fetch;
};
declare function fetchSceneJoinTicket(opts: FetchSceneJoinTicketOpts): Promise<JoinTicketResponse>;

type ProbeSceneServerOpts = {
    statusUrl: string;
    headers?: Record<string, string>;
    fetchFn?: typeof fetch;
};
declare function probeSceneServer(opts: ProbeSceneServerOpts): Promise<boolean>;
declare function buildSceneStatusUrl(roomId: string, httpBase: string): string;

type LocalSceneClientOptions = {
    roomId?: string;
    prediction?: boolean;
};
declare function createLocalSceneClient(options?: LocalSceneClientOptions): SceneClient;

type RemoteSceneClientOptions = {
    roomId: string;
    socket: SceneSocket;
    joinTicket?: string;
    fetchJoinTicket?: () => Promise<string | {
        token?: string;
        joinTicket?: string;
    }>;
    kind?: SceneKind;
    prediction?: boolean;
    giveUpMs?: number;
};
declare function createRemoteSceneClient(options: RemoteSceneClientOptions): SceneClient;

type CreateSceneClientOptions = LocalSceneClientOptions & Partial<RemoteSceneClientOptions> & {
    remoteFactory?: (opts: CreateSceneClientOptions) => SceneClient;
    statusUrl?: string;
    fetchFn?: typeof fetch;
    headers?: Record<string, string>;
};
declare function shouldUseRemoteSceneClient(options?: CreateSceneClientOptions): boolean;
declare function createSceneClient(options?: CreateSceneClientOptions): SceneClient;
declare function createSceneClientAsync(options?: CreateSceneClientOptions): Promise<SceneClient>;

declare function createLocalPrediction(enabled?: boolean): {
    enabled: boolean;
    setPose(pose: Record<string, unknown> | null): void;
    getPose(): Record<string, unknown> | null;
    reconcile(serverPose: Record<string, unknown> | null | undefined): Record<string, unknown> | null;
    clear(): void;
};

export { type CreateSceneClientOptions, type FetchSceneJoinTicketOpts, type JoinTicketResponse, type LocalSceneClientOptions, type ProbeSceneServerOpts, type RemoteSceneClientOptions, type SceneClient, type SceneClientEvent, type SceneEntity, type SceneIntent, type SceneKind, type SceneSnapshot, type SceneSocket, buildSceneStatusUrl, createLocalPrediction, createLocalSceneClient, createRemoteSceneClient, createSceneClient, createSceneClientAsync, fetchSceneJoinTicket, probeSceneServer, shouldUseRemoteSceneClient };
