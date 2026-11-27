/**
 * Native OS-cache fallback when WebView Cache API is unavailable.
 * Files live under the platform cache directory (Android getCacheDir / iOS Caches);
 * the OS may delete them at any time — never treat as durable storage.
 */
import type { AvatarAssetCacheBackend } from './asset-cache.js';
export type NativeAvatarCacheRequest = {
    type: 'cachePut';
    requestId: string;
    key: string;
    base64: string;
    contentType: string;
    fetchedAt: number;
    ttlMs: number;
} | {
    type: 'cacheGet';
    requestId: string;
    key: string;
} | {
    type: 'cacheDelete';
    requestId: string;
    key: string;
};
export type NativeAvatarCacheResult = {
    type: 'cacheResult';
    requestId: string;
    ok: boolean;
    base64?: string;
    contentType?: string;
    fetchedAt?: number;
    ttlMs?: number;
    error?: string;
};
export type NativeAvatarCacheTransport = {
    /** Post a request to the native host; host replies with matching requestId. */
    send(request: NativeAvatarCacheRequest): void;
    onResult(handler: (result: NativeAvatarCacheResult) => void): () => void;
};
export declare function createNativeAvatarCacheBackend(transport: NativeAvatarCacheTransport): AvatarAssetCacheBackend;
/**
 * Install the native backend only when Cache API is missing and a transport is provided.
 * Safe to call multiple times — no-ops when Cache API exists or a backend is already set.
 */
export declare function installNativeAvatarCacheFallback(transport: NativeAvatarCacheTransport): void;
//# sourceMappingURL=native-avatar-cache.d.ts.map