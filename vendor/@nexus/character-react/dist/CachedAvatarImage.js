import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { fetchCachedPictureObjectUrl, shouldPersistAssetUrl, } from '@nexus/character-kit';
/**
 * 2D portrait / contact avatar: remote http(s) bytes go through the shared
 * `nexus-avatar-assets-v1` Cache API (same TTL / key rules as VRM). blob:/data:
 * and other non-persistable URLs render as-is with no store.
 */
export function CachedAvatarImage({ src, assetId, alt = '', className, style, fallback = null, }) {
    const [broken, setBroken] = useState(false);
    const [displaySrc, setDisplaySrc] = useState(() => {
        if (!src)
            return null;
        return shouldPersistAssetUrl(src) ? null : src;
    });
    useEffect(() => {
        setBroken(false);
        if (!src) {
            setDisplaySrc(null);
            return;
        }
        if (!shouldPersistAssetUrl(src)) {
            setDisplaySrc(src);
            return;
        }
        let cancelled = false;
        let objectUrl = null;
        setDisplaySrc(null);
        void fetchCachedPictureObjectUrl(src, { assetId })
            .then((url) => {
            if (cancelled) {
                URL.revokeObjectURL(url);
                return;
            }
            objectUrl = url;
            setDisplaySrc(url);
        })
            .catch(() => {
            if (!cancelled)
                setDisplaySrc(src);
        });
        return () => {
            cancelled = true;
            if (objectUrl)
                URL.revokeObjectURL(objectUrl);
        };
    }, [src, assetId]);
    if (!displaySrc || broken)
        return _jsx(_Fragment, { children: fallback });
    return (_jsx("img", { src: displaySrc, alt: alt, className: className, style: style, onError: () => setBroken(true) }));
}
//# sourceMappingURL=CachedAvatarImage.js.map