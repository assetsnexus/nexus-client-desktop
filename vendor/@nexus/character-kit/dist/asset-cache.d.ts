/** Type-only — keeps picture/cache helpers free of a runtime `three` import. */
import type { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
/** Cache Storage name kept under the WebView/app cache directory (cleared with OS "clear cache"). */
export declare const CHARACTER_ASSET_CACHE = "nexus-avatar-assets-v1";
/** @deprecated Prefer CHARACTER_ASSET_CACHE (`nexus-avatar-assets-v1`). */
export declare const LEGACY_CHARACTER_ASSET_CACHE = "openclaw-character-assets-v1";
export declare const MIN_ASSET_BYTES = 8;
/** Default TTL: 7 days. Overridable per put / fetch. */
export declare const DEFAULT_ASSET_TTL_MS: number;
export declare const FETCHED_AT_HEADER = "X-Nexus-Fetched-At";
export declare const TTL_MS_HEADER = "X-Nexus-Ttl-Ms";
/** Synthetic Request URL prefix when the cache key is a catalog asset id. */
export declare const ASSET_ID_CACHE_PREFIX = "https://nexus.local/avatar-asset/";
/** Total tries including the first (VPN / ERR_NETWORK_CHANGED often needs a few). */
export declare const ASSET_FETCH_ATTEMPTS = 5;
/** First retry delay; doubles each subsequent retry (300 → 600 → 1200 → 2400). */
export declare const ASSET_FETCH_RETRY_BASE_MS = 300;
export type AvatarAssetCacheEntryMeta = {
    fetchedAt: number;
    ttlMs: number;
    contentType: string;
};
export type AvatarAssetCacheStored = AvatarAssetCacheEntryMeta & {
    data: ArrayBuffer;
};
/**
 * Optional native fallback when Cache API is missing.
 * Host must store blobs under the OS cache dir (Android `getCacheDir` / iOS Caches) —
 * the OS may delete them at any time; never use documents/filesDir.
 */
export type AvatarAssetCacheBackend = {
    get(cacheKey: string): Promise<AvatarAssetCacheStored | null>;
    put(cacheKey: string, entry: AvatarAssetCacheStored): Promise<void>;
    delete(cacheKey: string): Promise<void>;
};
export type AvatarAssetCacheKeyInput = {
    /** Canonical public serve URL (preferred when no assetId). */
    url?: string | null;
    /** Catalog asset id — shared across users for the same public asset. */
    assetId?: string | null;
    /** Ignored: public assets must not be keyed per account. */
    userId?: string | null;
};
export type AvatarAssetStoreDecisionInput = {
    url: string;
    /** Owner-local studio preview — never write into the shared cache. */
    previewUnverified?: boolean;
    validationStatus?: string | null;
};
export type FetchCachedOptions = {
    assetId?: string | null;
    userId?: string | null;
    previewUnverified?: boolean;
    validationStatus?: string | null;
    ttlMs?: number;
    nowMs?: number;
    onProgress?: (ratio: number) => void;
};
/** Register a host fetch for avatar/VRM/picture bytes. Pass null to clear. */
export declare function setAvatarAssetFetch(fetchFn: typeof fetch | null): void;
/** Register a native FS cache backend (bridge). Pass null to clear. */
export declare function setAvatarAssetCacheBackend(backend: AvatarAssetCacheBackend | null): void;
export declare function getAvatarAssetCacheBackend(): AvatarAssetCacheBackend | null;
export declare function resourcePathForUrl(url: string): string;
/** Strip fragment; keep query (CDN versioning). Does not incorporate userId. */
export declare function canonicalizePublicAssetUrl(url: string): string;
/**
 * Shared cache key: catalog asset id when present, else canonical public URL.
 * `userId` is intentionally ignored so two accounts share the same entry.
 */
export declare function avatarAssetCacheKey(input: AvatarAssetCacheKeyInput): string;
export declare function shouldPersistAssetUrl(url: string): boolean;
/**
 * Whether bytes may be written into the shared OS-clearable cache.
 * Skips blob/data/file and owner-preview (`previewUnverified`) payloads.
 */
export declare function shouldStoreAvatarAsset(input: AvatarAssetStoreDecisionInput): boolean;
export declare function isAvatarAssetCacheEntryFresh(fetchedAt: number, ttlMs: number, nowMs?: number): boolean;
export declare function assetBodyLooksValid(url: string, data: ArrayBuffer): boolean;
/** 0–1 when Content-Length is known; -1 means indeterminate. */
export declare function assetLoadRatio(loaded: number, total: number): number;
/** Delay before retry `attemptIndex` (0 = first retry after initial failure). */
export declare function assetFetchRetryDelayMs(attemptIndex: number): number;
export declare function isRetryableAssetFetchError(err: unknown): boolean;
export declare function withAssetFetchRetries<T>(url: string, run: () => Promise<T>, opts?: {
    attempts?: number;
}): Promise<T>;
/** Fetch a VRM/VRMA/JSON/picture body, preferring Cache Storage (with TTL) then HTTP. */
export declare function fetchCachedArrayBuffer(url: string, opts?: FetchCachedOptions): Promise<ArrayBuffer>;
/**
 * Picture / portrait avatar helper — same shared Cache API store as VRM/VRMA.
 * Returns an object URL the caller should eventually revoke.
 */
export declare function fetchCachedPictureObjectUrl(url: string, opts?: FetchCachedOptions): Promise<string>;
/**
 * Load a GLTF/VRM/VRMA through the shared avatar asset cache.
 * Cache hits parse from ArrayBuffer (no second network round-trip).
 */
export declare function loadCachedGltf(loader: GLTFLoader, url: string, onProgress?: (ratio: number) => void, opts?: FetchCachedOptions): Promise<GLTF>;
export declare function preloadCharacterAssets(urls: string[], opts?: FetchCachedOptions): Promise<void>;
//# sourceMappingURL=asset-cache.d.ts.map