/**
 * Catalog validation states from inference avatar / motion assets.
 * Field names align with the parallel inference catalog gate:
 * `validationStatus`, `visibility`, `details.clamav`, `details.aiReview`.
 */
export type AvatarAssetValidationStatus = 'pending_admin' | 'rejected' | 'verified';
/**
 * Minimal descriptor for client auto-download decisions.
 * Catalog may also carry `visibility` and `details.clamav` / `details.aiReview`;
 * those do not grant download by themselves.
 */
export type AvatarAssetDescriptor = {
    url?: string | null;
    validationStatus?: AvatarAssetValidationStatus | string | null;
    visibility?: 'public' | 'private' | string | null;
    details?: {
        clamav?: unknown;
        aiReview?: unknown;
        [key: string]: unknown;
    } | null;
    /**
     * Owner-local studio preview may load unverified assets (CompanionHost only).
     * SceneRoom occupant loads for other participants must not set this.
     */
    previewUnverified?: boolean;
};
export type AutoDownloadDecision = {
    allow: boolean;
    /** Stable machine-readable reason for host logging. */
    reason: string;
};
/** True for a model URL served by a host's own local avatar library scheme. */
export declare function isLocalLibraryAvatarUrl(url: string): boolean;
/**
 * Platform default gesture pack paths — same shape as playground
 * `/assets/vrma/manifest.json` entries (and the `/dev-vrm-assets` mount).
 */
export declare function isPlatformDefaultGestureAsset(url: string): boolean;
/** Built-in sample VRM or platform gesture / manifest URLs. */
export declare function isPlatformDefaultAvatarAsset(url: string): boolean;
/**
 * Whether a room participant may HTTP-fetch this VRM / VRMA / manifest URL.
 * Verified catalog assets and platform defaults are allowed; pending / rejected /
 * missing status are denied unless this is an owner preview (`blob:` or
 * `previewUnverified`).
 */
export declare function mayAutoDownloadAvatarAsset(asset: AvatarAssetDescriptor): AutoDownloadDecision;
//# sourceMappingURL=avatar-asset-gate.d.ts.map