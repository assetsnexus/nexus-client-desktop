import { StorageCapabilityFlags, CollectionItemRef } from '@nexus/files-core';

/**
 * `@nexus/storage-browser` — headless Nexus storage client + explorer model.
 *
 * Drives the region's `anx.file.*` / `anx.storage.*` surface with the same
 * capability fallbacks the portal uses (presign-PUT -> base64 upload-complete,
 * presign-GET -> proxy URL). Framework-free so the Electron renderer, the CLI
 * and Phase 3's mount daemon all share one implementation, and the transport is
 * a plain `send(command, payload)` so it is trivially testable.
 */

/** Narrow transport: the same shape `@nexus/commands-client` and node-core send. */
type StorageCommandSender = (command: string, payload?: Record<string, unknown>) => Promise<unknown>;
type FileRecord = {
    id: string;
    name: string;
    mimeType: string;
    sizeBytes: number;
    status: string;
    workspaceId: string | null;
    folderId: string | null;
    encryptionTier: string;
    createdAt: string | null;
    revisionNo: number | null;
    raw: Record<string, unknown>;
};
type BucketFilePage = {
    items: FileRecord[];
    total: number | null;
    nextCursor: string | null;
    encryptionSummary: Record<string, number>;
};
type StorageContract = {
    id: string;
    kind: 'org' | 'user';
    isFreeTier: boolean;
    region: string;
    raw: Record<string, unknown>;
};
type StorageWorkspace = {
    id: string;
    name: string;
    ownerUserId: string | null;
    orgId: string | null;
    memberUserIds: string[];
    raw: Record<string, unknown>;
};
type BackendCapabilities = StorageCapabilityFlags & {
    presignPut: boolean;
    presignGet: boolean;
};
/** Unwrap a region envelope's body, tolerating both `data` and `responseObject`. */
declare function unwrapEnvelope(raw: unknown): Record<string, unknown>;
/** True when a region envelope indicates failure. */
declare function envelopeFailed(raw: unknown): {
    failed: boolean;
    code?: string;
    message?: string;
};
declare function parseFileRecord(raw: unknown): FileRecord;
declare function toCollectionItemRef(file: FileRecord): CollectionItemRef;
type StorageClient = ReturnType<typeof createStorageClient>;
declare function createStorageClient(send: StorageCommandSender): {
    listBucketFiles: (input: {
        workspaceId?: string;
        folderId?: string | null;
        cursor?: string | null;
        search?: string;
        status?: string;
        limit?: number;
    }) => Promise<BucketFilePage>;
    listWorkspaces: () => Promise<StorageWorkspace[]>;
    listContracts: () => Promise<StorageContract[]>;
    folderList: (workspaceId: string, parentFolderId?: string | null) => Promise<{
        id: string;
        name: string;
        parentFolderId: string | null;
    }[]>;
    folderTree: (workspaceId: string) => Promise<{
        id: string;
        name: string;
        parentFolderId: string | null;
    }[]>;
    createFolder: (input: {
        workspaceId: string;
        name: string;
        parentFolderId?: string | null;
    }) => Promise<{
        id: string;
        name: string;
        parentFolderId: string | null;
    }>;
    backendCapabilities: (kind?: string) => Promise<BackendCapabilities>;
    uploadInit: (input: {
        workspaceId?: string;
        folderId?: string | null;
        name: string;
        contentType: string;
        sizeBytes?: number;
        /**
         * Region `module` for the FileRecord (e.g. `chat-attachment`). Chat
         * attachments default their encryption tier from the identity when omitted.
         */
        module?: string;
        /** Explicit encryption tier override (`org` | `user-known` | ...). */
        encryptionTier?: string;
    }) => Promise<UploadInit>;
    upload: (input: {
        workspaceId?: string;
        folderId?: string | null;
        name: string;
        contentType: string;
        bytes: Uint8Array;
        /** Region `upload-init` result, to avoid a re-init when the caller already has it. */
        init?: UploadInit;
        fetchFn?: typeof fetch;
        /** Region `module` for the FileRecord (e.g. `chat-attachment`). */
        module?: string;
        /** Explicit encryption tier override (`org` | `user-known` | ...). */
        encryptionTier?: string;
        /**
         * Force the base64 `upload-complete` path and skip presign entirely.
         * App identities are not allowed to use presigned object URLs, so the
         * mobile adapter sets this even when the backend advertises `presignPut`.
         */
        forceBase64?: boolean;
    }) => Promise<FileRecord>;
    resolveDownloadUrl: (input: {
        fileId: string;
        regionBaseUrl: string;
    }) => Promise<{
        url: string;
        presigned: boolean;
    }>;
    downloadBytes: (input: {
        fileId: string;
        regionBaseUrl: string;
        fetchFn?: typeof fetch;
    }) => Promise<Uint8Array>;
    listTrash: (input: {
        workspaceId?: string;
        limit?: number;
        cursor?: string | null;
    }) => Promise<BucketFilePage>;
    renameFile: (fileId: string, newName: string) => Promise<Record<string, unknown>>;
    linkConversationItem: (input: {
        conversationId?: string;
        workspaceId?: string;
        fileId: string;
        source?: "conversation_media" | "storage_bucket";
        label?: string;
        mimeType?: string;
    }) => Promise<void>;
    moveFile: (input: {
        fileId: string;
        targetFolderId?: string | null;
    }) => Promise<Record<string, unknown>>;
    copyFile: (input: {
        fileId: string;
        targetFolderId?: string | null;
        name?: string;
    }) => Promise<Record<string, unknown>>;
    trashFile: (fileId: string) => Promise<Record<string, unknown>>;
    deleteFile: (fileId: string) => Promise<Record<string, unknown>>;
    restoreFile: (fileId: string) => Promise<Record<string, unknown>>;
    subscriptionContingent: (subscriptionId: string) => Promise<Record<string, unknown>>;
    listRevisions: (input: {
        fileId: string;
        limit?: number;
    }) => Promise<RevisionPage>;
    readRevision: (input: {
        fileId: string;
        revisionNo: number;
    }) => Promise<{
        bytes: Uint8Array;
        sizeBytes: number;
        contentType: string;
    }>;
    revertRevision: (input: {
        fileId: string;
        revisionNo: number;
        ifMatchRevision?: number;
    }) => Promise<{
        revertedTo: number;
        revisionNo: number;
        sha256: string | null;
    }>;
};
/** One revision row in a file's history. */
type RevisionRow = {
    revisionNo: number;
    parentRevisionNo: number;
    sizeBytes: number;
    sha256: string;
    contentType: string;
    command: string;
    reason: string | null;
    createdBy: Record<string, unknown>;
    createdAt: string | null;
};
type RevisionPage = {
    fileId: string;
    currentRevisionNo: number | null;
    sha256: string | null;
    items: RevisionRow[];
    /**
     * True when the connected region does not serve `anx.file.revision.list`
     * (`COMMAND_NOT_FOUND`). The explorer then shows a deliberate "history is
     * unavailable on this region" state instead of a raw error.
     */
    unsupported: boolean;
};
declare function parseRevisionRow(raw: unknown): RevisionRow;
type UploadInit = {
    fileId: string;
    storageKey: string | null;
    /** Authoritative per-file presign-PUT signal from `upload-init`. */
    presignPut: boolean;
    presignUrl: string | null;
    raw: Record<string, unknown>;
};
declare class StorageCommandError extends Error {
    readonly command: string;
    readonly code?: string;
    constructor(command: string, fail: {
        code?: string;
        message?: string;
    });
}
/**
 * Encode bytes to base64. Pure JS so the same code path runs in Node
 * (desktop / CLI) and React Native (Hermes, where `btoa`/`Buffer` may be
 * missing or only shimmed inconsistently).
 */
declare function bytesToBase64(bytes: Uint8Array): string;
/** Decode base64 to bytes. Tolerates padding and embedded whitespace. */
declare function base64ToBytes(base64: string): Uint8Array;

/**
 * Mount plan model (Phase 3 scaffolding).
 *
 * The OS-level mount daemon (FUSE / WinFsp / macFUSE-or-NFS) is a separate
 * native deliverable. What lives here is the *plan* — which bucket maps to which
 * local mountpoint, on which OS, with which mode, and how the daemon proxies
 * reads/writes through region commands (region never exposes object-store creds,
 * only short-TTL single-object presigns).
 *
 * Pure and OS-agnostic so it is unit-testable and identical across platforms.
 */
type MountMode = 'read-only' | 'read-write';
type MountDriver = 'fuse' | 'winfsp' | 'macfuse' | 'nfs';
type MountBinding = {
    id: string;
    /** Region storage workspace / bucket id. */
    workspaceId: string;
    /** Local directory the bucket appears under. */
    mountpoint: string;
    mode: MountMode;
    /** Cached data directory; the daemon keeps a content-addressed cache here. */
    cacheDir: string;
    /** Offline write-back journal file. */
    journalPath: string;
};
type MountPlan = {
    driver: MountDriver;
    bindings: MountBinding[];
    /** Filesystem label shown by the OS. */
    volumeName: string;
    warnings: string[];
};
/** Pick the native mount driver for a platform. */
declare function driverForPlatform(platform: NodeJS.Platform): MountDriver;
/**
 * Build a mount plan from bindings. Validates that mountpoints are absolute,
 * unique, and that a read-write binding has a writable cache + journal.
 * Read-write is only allowed when the region workspace grants it (the caller
 * passes `workspaceWritable`).
 */
declare function buildMountPlan(input: {
    platform: NodeJS.Platform;
    bindings: Array<Omit<MountBinding, 'mode'> & {
        mode?: MountMode;
        workspaceWritable?: boolean;
    }>;
    volumeName?: string;
}): MountPlan;
/**
 * True when a path segment is safe inside a mounted bucket (no traversal).
 * The daemon applies this before touching the cache or journal.
 */
declare function isSafeMountRelPath(rel: string): boolean;
/**
 * A read/write decision for a binding, mirroring the region's optimistic
 * concurrency: a write carries the revision it was based on, and the daemon
 * only commits when the region still reports that revision.
 */
type JournalEntry = {
    bindingId: string;
    relPath: string;
    op: 'write' | 'delete' | 'mkdir';
    /** Base64 payload for writes. */
    contentBase64?: string;
    /** Remote file id when the mutation targets an existing object. */
    fileId?: string;
    /** Revision the write was based on, for conflict detection. */
    baseRevision: number | null;
    enqueuedAt: string;
};
declare function makeJournalEntry(entry: Omit<JournalEntry, 'enqueuedAt'>, now?: () => Date): JournalEntry;
/** Replay order: oldest first, never reordering concurrent edits. */
declare function orderJournal(entries: JournalEntry[]): JournalEntry[];

/**
 * Multi-sync binding model (Phase 3).
 *
 * A *sync* links one **Nexus storage bucket sub-directory** (a folder, or the
 * bucket root) to one **local directory**, and keeps them in step. Multiple
 * syncs run side by side — the same bucket can be linked to several local
 * directories, a different sub-dir to each, and different buckets at once.
 *
 * This module is pure and OS-agnostic: the Electron main process owns the file
 * IO and the region commands, while the shape, validation, and matching rules
 * live here so they are identical in the desktop app, the CLI, and tests.
 */
type SyncMode = 'two-way' | 'download-only' | 'upload-only';
type ConflictPolicy = 'newest-wins' | 'local-wins' | 'remote-wins' | 'keep-both';
declare const SYNC_MODES: readonly SyncMode[];
declare const CONFLICT_POLICIES: readonly ConflictPolicy[];
/**
 * One bucket-subdir -> local-dir link.
 *
 * `remoteFolderId === null` means the whole bucket/workspace root; otherwise it
 * is the folder id of the sub-directory. `remoteFolderPath` is a human label
 * (e.g. `/Projects/Clients`) so the UI can show the link without re-walking the
 * folder tree.
 */
type SyncBinding = {
    id: string;
    /** User-facing label; unique per install. */
    name: string;
    workspaceId: string;
    /**
     * Identity context the workspace belongs to (`personal` / `org:<id>`). Persisted
     * so a sync of an org workspace keeps routing to that org's context across
     * restarts, even while a different identity is active. Absent = personal.
     */
    identityKey?: string;
    /** Remote sub-directory folder id, or null for the bucket root. */
    remoteFolderId: string | null;
    /** Display path of the remote sub-directory (e.g. `/Projects/Clients`). */
    remoteFolderPath: string;
    /** Absolute local directory. */
    localDir: string;
    mode: SyncMode;
    conflictPolicy: ConflictPolicy;
    enabled: boolean;
    /** Poll interval in seconds; 0 means manual-only (Sync now). */
    intervalSeconds: number;
    /** Glob-ish prefixes (relative path) to skip, e.g. `node_modules`, `.git`. */
    exclude: string[];
    createdAt: string;
    updatedAt: string;
};
type SyncBindingInput = {
    name: string;
    workspaceId: string;
    /** Identity context owning the workspace (`personal` / `org:<id>`). */
    identityKey?: string;
    remoteFolderId?: string | null;
    remoteFolderPath?: string;
    localDir: string;
    mode?: SyncMode;
    conflictPolicy?: ConflictPolicy;
    enabled?: boolean;
    intervalSeconds?: number;
    exclude?: string[];
};
declare const DEFAULT_EXCLUDES: readonly string[];
/**
 * Normalize + validate a raw binding input into a `SyncBinding`.
 * Returns the binding plus any soft warnings (downgrades / clamps).
 */
declare function normalizeSyncBinding(input: SyncBindingInput, opts: {
    id: string;
    now?: () => Date;
}): {
    binding: SyncBinding;
    warnings: string[];
};
/** Apply a patch to a binding, re-normalizing the fields that can change. */
declare function updateSyncBinding(binding: SyncBinding, patch: Partial<SyncBindingInput>, now?: () => Date): {
    binding: SyncBinding;
    warnings: string[];
};
type BindingIssue = {
    bindingId: string;
    field: 'name' | 'workspaceId' | 'localDir' | 'remoteDir' | 'general';
    message: string;
};
/**
 * Validate a set of bindings. Enforces the invariants of *managing multiple
 * syncs*: unique names, unique local directories (two syncs writing the same
 * local dir would fight), and unique remote sub-dir per workspace.
 */
declare function validateSyncBindings(bindings: SyncBinding[]): BindingIssue[];
declare function addSyncBinding(bindings: SyncBinding[], input: SyncBindingInput, opts: {
    id: string;
    now?: () => Date;
}): {
    bindings: SyncBinding[];
    binding: SyncBinding;
    warnings: string[];
    issues: BindingIssue[];
};
declare function removeSyncBinding(bindings: SyncBinding[], id: string): SyncBinding[];
declare function findSyncBinding(bindings: SyncBinding[], id: string): SyncBinding | null;
/** Normalize a remote display path to a leading-slash form. */
declare function normalizeRemotePath(path: string): string;
/** True when a relative path is excluded by any pattern (prefix or substring-of-segment). */
declare function isExcluded(relPath: string, exclude: string[]): boolean;

/**
 * Sync reconcile engine (Phase 3).
 *
 * Pure decision logic for keeping a local directory and a remote bucket
 * sub-directory in step. Given the *current* local entries and *current* remote
 * entries, it emits the action list the main process executes (download,
 * upload, delete, skip, conflict).
 *
 * Keeping this pure is what makes "multiple syncs" safe: the same rules run for
 * every binding, and every decision is unit-testable without touching disk or
 * the region. The main process only performs IO for the returned actions.
 */

/** An entry on the local side (file or directory). */
type LocalEntry = {
    /** Path relative to the sync root, POSIX-separated. */
    relPath: string;
    kind: 'file' | 'dir';
    /** File size in bytes (0 for dirs). */
    size: number;
    /** Last modified time, epoch ms. */
    mtimeMs: number;
    /** Content hash when known (used to detect a real change vs a touch). */
    hash?: string | null;
};
/** An entry on the remote side. */
type RemoteEntry = {
    /** Path relative to the sync root, POSIX-separated. */
    relPath: string;
    kind: 'file' | 'dir';
    size: number;
    /** Last modified time, epoch ms (derived from the region record). */
    mtimeMs: number;
    hash?: string | null;
    /** Region file id (null for dirs). */
    fileId: string | null;
    /** Region revision number for optimistic concurrency. */
    revision: number | null;
};
type SyncActionKind = 'download' | 'upload' | 'delete-local' | 'delete-remote' | 'mkdir-local' | 'mkdir-remote' | 'conflict' | 'skip';
type SyncAction = {
    kind: SyncActionKind;
    relPath: string;
    reason: string;
    /** For conflicts, how it was (or will be) resolved. */
    resolution?: ConflictResolution;
    /** Remote file id, set for `download` actions so the executor can fetch it. */
    fileId?: string | null;
};
type ConflictResolution = 'local' | 'remote' | 'both' | 'none';
type ReconcileResult = {
    actions: SyncAction[];
    /** Counts per kind, for the UI summary. */
    summary: Record<SyncActionKind, number>;
    /** Conflicts that need a decision (when the policy could not auto-resolve). */
    conflicts: SyncAction[];
};
type ReconcileOptions = {
    mode: SyncMode;
    conflictPolicy: ConflictPolicy;
};
/**
 * Reconcile local vs remote entries for one sync binding.
 *
 * Rules, per path present on either side:
 * - only local  -> upload (two-way / upload-only); skip in download-only.
 * - only remote -> download (two-way / download-only); skip in upload-only.
 * - both, same content (hash, or size+mtime as fallback) -> skip.
 * - both, different   -> the newer side wins (per `conflictPolicy`); equal
 *                        mtimes that differ in content are a `conflict`.
 * - directory on one side only -> mkdir on the other.
 *
 * Deletions are *not* inferred here: a path missing on one side is treated as a
 * create, not a delete (safe default — never destroys data). Explicit deletes
 * are emitted by the caller via `deletions` when it can prove a prior sync saw
 * the path (tracked by the state file). This keeps a wiped local dir from
 * deleting the bucket.
 */
declare function reconcile(local: LocalEntry[], remote: RemoteEntry[], opts: ReconcileOptions): ReconcileResult;
/**
 * Decide what to do when both sides differ. Uses the conflict policy; a genuine
 * "both changed at the same instant" is surfaced as a conflict for the UI.
 */
declare function decideConflict(local: LocalEntry, remote: RemoteEntry, opts: ReconcileOptions): SyncAction;
/** Same content: prefer hash when both sides have one, else size + mtime. */
declare function sameContent(local: LocalEntry, remote: RemoteEntry): boolean;
/** Build the remote path of a binding's sub-dir under a bucket listing. */
declare function joinRemotePath(base: string, rel: string): string;
/** Turn a region file record list into remote entries relative to a sub-dir. */
declare function toRemoteEntries(rows: Array<{
    id: string;
    name: string;
    sizeBytes: number;
    createdAt?: string | null;
    revisionNo?: number | null;
    folderId?: string | null;
}>, relBase?: string): RemoteEntry[];
type FolderRecord = {
    id: string;
    name: string;
    parentFolderId: string | null;
};
/**
 * Resolve a remote display path (`/Projects/Clients`) to a folder id by walking
 * the flat folder list from the workspace root. Returns null for the root, and
 * `undefined` when a segment is missing (the caller can then create it).
 */
declare function resolveFolderIdByPath(path: string, folders: FolderRecord[]): {
    folderId: string | null;
} | {
    missingAt: string[];
};

/**
 * Sync state file (Phase 3) — the *proof* a path was previously synced.
 *
 * The reconcile engine deliberately never infers a delete from a missing path:
 * a wiped local directory must not erase the bucket. To make deletes safe we
 * keep a per-binding state file recording, for every path that has successfully
 * synced at least once:
 *   - the content hash + size + mtime we last saw on each side, and
 *   - the **remote revision number** (`revisionNo`) we last synced against.
 *
 * A delete is only emitted when the state proves the path existed on *both*
 * sides and has since disappeared from exactly one of them — never on a first
 * sighting, and never when the state has no row (e.g. a freshly added binding).
 *
 * The revision number is the same value `FileEditGuardService` appends on every
 * guarded write, so a remote revision greater than the one we recorded means
 * *someone else* changed the file since our last sync — an authoritative
 * conflict signal that does not depend on clock skew between machines.
 */

/** One synced path's last-known state on both sides. */
type SyncStateEntry = {
    relPath: string;
    /** Content hash of the last synced bytes (sha256 hex, or a synthetic key). */
    hash: string | null;
    size: number;
    /** Local mtime, epoch ms, at the last successful sync. */
    localMtimeMs: number;
    /** Remote mtime, epoch ms, at the last successful sync. */
    remoteMtimeMs: number;
    /** Remote revision number at the last successful sync. */
    remoteRevision: number | null;
    /** Remote file id at the last successful sync (for deletes). */
    remoteFileId: string | null;
    /** When the row was last written. */
    syncedAt: string;
};
type SyncState = {
    bindingId: string;
    entries: Record<string, SyncStateEntry>;
};
declare function emptySyncState(bindingId: string): SyncState;
/** The revision we last synced a path against, or null when unknown. */
declare function syncedRevisionOf(state: SyncState, relPath: string): number | null;
/**
 * Record the outcome of one successful sync pass. Only paths that now exist on
 * both sides (or were created on one side) are recorded; a path the run deleted
 * is removed from the state so it is not re-deleted next pass.
 */
declare function recordSyncState(state: SyncState, input: {
    local: LocalEntry[];
    remote: RemoteEntry[];
    deleted: string[];
    /** Resolved content hash per relPath, when the caller computed one. */
    hashes?: Record<string, string | null>;
    now?: () => Date;
}): SyncState;
type DeletionPlan = {
    /** Paths to delete locally (they were synced, then removed from the remote). */
    deleteLocal: SyncAction[];
    /** Paths to delete remotely (they were synced, then removed locally). */
    deleteRemote: SyncAction[];
    /**
     * Paths that vanished on one side but changed on the other since our last
     * sync — deleting would lose an edit, so they are surfaced as conflicts.
     */
    conflicts: SyncAction[];
};
/**
 * Decide the deletions for one pass, using the state file as proof.
 *
 * Rules (per state row, keyed by relPath):
 * - Row exists, now missing locally, still remote:
 *   - download-only/upload-only modes: never delete; surface as conflict-free
 *     "resurrect" by letting the normal reconcile handle it (skip here).
 *   - two-way: if the remote revision advanced past the recorded revision, the
 *     remote changed since we last saw it, so deleting remotely would lose work
 *     -> conflict. Otherwise the local side is the sole change -> delete remote.
 * - Row exists, now missing remotely, still local:
 *   - two-way: if the local mtime advanced past the recorded local mtime, the
 *     local changed after the remote vanished -> conflict. Otherwise delete local.
 * - Row exists, missing on BOTH sides: the path was deleted on both; drop the row.
 * - No row: never delete (first sighting — safe default).
 */
declare function planDeletions(state: SyncState, local: LocalEntry[], remote: RemoteEntry[], opts: {
    mode: SyncMode;
    conflictPolicy: ConflictPolicy;
}): DeletionPlan;
/** Drop state rows that are no longer relevant (both sides gone). */
declare function pruneSyncState(state: SyncState, keep: string[]): SyncState;

/**
 * Mount lifetime (pure).
 *
 * A mount session may expire after a relative duration (minutes / hours / days /
 * weeks) and may opt into surviving an app/OS restart. Both are plain data the
 * daemon interprets; the arithmetic lives here so the renderer, the daemon and
 * the tests share one implementation.
 */
/** Units the "expires after" picker offers, largest last. */
declare const MOUNT_LIFETIME_UNITS: readonly ["minutes", "hours", "days", "weeks"];
type MountLifetimeUnit = (typeof MOUNT_LIFETIME_UNITS)[number];
type MountExpiry = {
    /** Positive integer count of `unit`. */
    value: number;
    unit: MountLifetimeUnit;
};
/** A duration in ms, or null when the value is not a usable positive duration. */
declare function mountExpiryMs(expiry: MountExpiry | null | undefined): number | null;
/** The instant a mount expires, or null when it has no/disabled expiry. */
declare function computeExpiresAt(expiry: MountExpiry | null | undefined, startedAt: Date | string): string | null;
/** True when `now` is at/after `expiresAt` (an unparsable instant never expires). */
declare function isExpired(expiresAt: string | null | undefined, now: Date | string): boolean;
/** Normalize a possibly-malformed persisted expiry into a clean value or null. */
declare function normalizeMountExpiry(raw: unknown): MountExpiry | null;

/**
 * Mount session model (Phase 3, pure).
 *
 * A *mount session* makes a Nexus storage bucket (or one of its sub-directories)
 * appear as a local directory at a `mountpoint`. The daemon keeps that directory
 * materialized from the region: a content cache and a write-back journal sit
 * beside the mountpoint, and reads/writes proxy through region commands (the
 * region never exposes object-store credentials, only short-TTL single-object
 * presigns).
 *
 * Two delivery modes are supported and detected at runtime:
 *
 *  - `kernel` — a real FUSE/WinFsp/macFUSE kernel mount via an optional native
 *    helper. When the helper is present the daemon supervises it.
 *  - `mirror` — a dependency-free daemon that keeps the mountpoint directory
 *    populated from the bucket and applies local edits back (write-back
 *    journal). This is what runs when no native helper is installed, and it
 *    gives the same "bucket sub-dir is a local dir" experience.
 *
 * Everything here is pure and OS-agnostic so it is identical across platforms.
 */

type MountSessionMode = 'kernel' | 'mirror';
type MountSessionState = 'stopped' | 'starting' | 'mounted' | 'degraded' | 'error';
/** One bucket (or sub-dir) projected to a local mountpoint. */
type MountSession = {
    id: string;
    /** Workspace / bucket id. */
    workspaceId: string;
    /**
     * Identity context the workspace belongs to (`personal` / `org:<id>`). Persisted
     * so a mount to an org workspace re-mounts with that org's context after a
     * restart, even while a different identity is active. Absent = personal.
     */
    identityKey?: string;
    /** Remote sub-directory folder id, or null for the bucket root. */
    remoteFolderId: string | null;
    /** Display path of the remote sub-directory (e.g. `/Projects/Clients`). */
    remoteFolderPath: string;
    mountpoint: string;
    mode: MountMode;
    /** Delivery mode chosen for this session. */
    delivery: MountSessionMode;
    state: MountSessionState;
    /** Where the daemon keeps cached content + the write-back journal. */
    cacheDir: string;
    journalPath: string;
    /** Filesystem label shown by the OS (kernel mode). */
    volumeName: string;
    /**
     * Relative lifetime: when set, the daemon stops the mount once `expiresAt`
     * passes. `null` means the mount lives until stopped by hand.
     */
    expiresAfter: MountExpiry | null;
    /** Absolute instant derived from `expiresAfter` while mounted; null otherwise. */
    expiresAt: string | null;
    /**
     * When true the daemon re-mounts this session at app start; when false the
     * session stays `stopped` across a restart and waits for a manual start.
     */
    persistAcrossRestarts: boolean;
    createdAt: string;
    updatedAt: string;
    /** Last error, when `state === 'error'`. */
    error: string | null;
};
type MountSessionInput = {
    workspaceId: string;
    /** Identity context owning the workspace (`personal` / `org:<id>`). */
    identityKey?: string;
    remoteFolderId?: string | null;
    remoteFolderPath?: string;
    mountpoint: string;
    mode?: MountMode;
    volumeName?: string;
    /** Force a delivery mode; by default the daemon picks from capability. */
    delivery?: MountSessionMode;
    /** Relative lifetime after which the mount auto-stops. */
    expiresAfter?: MountExpiry | null;
    /** Re-mount this session on the next app start. */
    persistAcrossRestarts?: boolean;
};
/**
 * Whether the native driver for this platform is available. `helperPresent`
 * comes from the daemon's runtime probe; when false every session falls back to
 * the mirror daemon (the caller is told via `warnings`).
 */
type MountCapabilities = {
    platform: NodeJS.Platform;
    driver: MountDriver;
    /** Whether the native mount helper (fuse / WinFsp / macFUSE) was found. */
    helperPresent: boolean;
    helperPath: string | null;
};
declare function describeCapabilities(caps: MountCapabilities): {
    delivery: MountSessionMode;
    warnings: string[];
};
/** Derive the cache + journal paths for a mountpoint (kept under app data). */
declare function defaultSessionPaths(mountpoint: string, baseDir: string): {
    cacheDir: string;
    journalPath: string;
};
declare function normalizeMountSession(input: MountSessionInput, opts: {
    id: string;
    baseDir: string;
    caps: MountCapabilities;
    now?: () => Date;
}): {
    session: MountSession;
    warnings: string[];
};
/** Normalize a persisted session, backfilling the fields added after Phase 3. */
declare function normalizePersistedMountSession(raw: MountSession): MountSession;
/** Normalize a remote display path to a leading-slash form. */
declare function normalizeMountPath(path: string): string;
/** Validate a set of mount sessions (unique mountpoints + ids). */
declare function validateMountSessions(sessions: MountSession[]): Array<{
    id: string;
    message: string;
}>;
/** The driver a session's platform uses (informational; the daemon owns the probe). */
declare function sessionDriver(platform: NodeJS.Platform): MountDriver;

export { type BackendCapabilities, type BindingIssue, type BucketFilePage, CONFLICT_POLICIES, type ConflictPolicy, type ConflictResolution, DEFAULT_EXCLUDES, type DeletionPlan, type FileRecord, type FolderRecord, type JournalEntry, type LocalEntry, MOUNT_LIFETIME_UNITS, type MountBinding, type MountCapabilities, type MountDriver, type MountExpiry, type MountLifetimeUnit, type MountMode, type MountPlan, type MountSession, type MountSessionInput, type MountSessionMode, type MountSessionState, type ReconcileOptions, type ReconcileResult, type RemoteEntry, type RevisionPage, type RevisionRow, SYNC_MODES, type StorageClient, StorageCommandError, type StorageCommandSender, type StorageContract, type StorageWorkspace, type SyncAction, type SyncActionKind, type SyncBinding, type SyncBindingInput, type SyncMode, type SyncState, type SyncStateEntry, type UploadInit, addSyncBinding, base64ToBytes, buildMountPlan, bytesToBase64, computeExpiresAt, createStorageClient, decideConflict, defaultSessionPaths, describeCapabilities, driverForPlatform, emptySyncState, envelopeFailed, findSyncBinding, isExcluded, isExpired, isSafeMountRelPath, joinRemotePath, makeJournalEntry, mountExpiryMs, normalizeMountExpiry, normalizeMountPath, normalizeMountSession, normalizePersistedMountSession, normalizeRemotePath, normalizeSyncBinding, orderJournal, parseFileRecord, parseRevisionRow, planDeletions, pruneSyncState, reconcile, recordSyncState, removeSyncBinding, resolveFolderIdByPath, sameContent, sessionDriver, syncedRevisionOf, toCollectionItemRef, toRemoteEntries, unwrapEnvelope, updateSyncBinding, validateMountSessions, validateSyncBindings };
