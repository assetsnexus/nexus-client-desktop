import { type CSSProperties, type ReactNode } from 'react';
export type CachedAvatarImageProps = {
    src?: string | null;
    /** Catalog asset id — shared cache key across users when present. */
    assetId?: string | null;
    alt?: string;
    className?: string;
    style?: CSSProperties;
    /** Shown while a remote fetch is in flight, or when `src` is empty. */
    fallback?: ReactNode;
};
/**
 * 2D portrait / contact avatar: remote http(s) bytes go through the shared
 * `nexus-avatar-assets-v1` Cache API (same TTL / key rules as VRM). blob:/data:
 * and other non-persistable URLs render as-is with no store.
 */
export declare function CachedAvatarImage({ src, assetId, alt, className, style, fallback, }: CachedAvatarImageProps): import("react").JSX.Element;
//# sourceMappingURL=CachedAvatarImage.d.ts.map