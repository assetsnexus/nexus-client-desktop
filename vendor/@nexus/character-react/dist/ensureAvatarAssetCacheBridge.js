/**
 * Install Cache API fallback via ANX WebView host bridge when `caches` is missing.
 * Host must keep files under the OS cache directory (may be purged anytime).
 */
import { installNativeAvatarCacheFallback, } from '@nexus/character-kit';
function isCacheResult(value) {
    if (!value || typeof value !== 'object')
        return false;
    const v = value;
    return v.type === 'cacheResult' && typeof v.requestId === 'string';
}
let installed = false;
export function ensureAvatarAssetCacheBridge() {
    if (installed || typeof window === 'undefined')
        return;
    const w = window;
    if (w.__ANX_AVATAR_CACHE_BRIDGE_INSTALLED__) {
        installed = true;
        return;
    }
    if (typeof caches !== 'undefined' && typeof caches.open === 'function') {
        w.__ANX_AVATAR_CACHE_BRIDGE_INSTALLED__ = true;
        installed = true;
        return;
    }
    if (typeof w.__anxChatPostToHost !== 'function')
        return;
    const listeners = new Set();
    const onMessage = (event) => {
        const data = event.data;
        const parsed = typeof data === 'string'
            ? (() => {
                try {
                    return JSON.parse(data);
                }
                catch {
                    return null;
                }
            })()
            : data;
        if (!isCacheResult(parsed))
            return;
        for (const listener of listeners)
            listener(parsed);
    };
    window.addEventListener('message', onMessage);
    installNativeAvatarCacheFallback({
        send(request) {
            w.__anxChatPostToHost?.(request);
        },
        onResult(handler) {
            listeners.add(handler);
            return () => listeners.delete(handler);
        },
    });
    w.__ANX_AVATAR_CACHE_BRIDGE_INSTALLED__ = true;
    installed = true;
}
//# sourceMappingURL=ensureAvatarAssetCacheBridge.js.map