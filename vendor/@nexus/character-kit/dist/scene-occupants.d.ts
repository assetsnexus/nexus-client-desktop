/** Occupant roster helpers for SceneRoom — kept free of Three.js for unit tests. */
export type OccupantUrlFields = {
    present?: boolean;
    vrmUrl?: string | null;
};
export type OccupantRosterFields = OccupantUrlFields & {
    id: string;
    slotIndex: number;
    mood?: string;
    statusColor: number;
    label?: string;
};
export declare const OCCUPANT_LOAD_CANCELLED = "SceneRoom occupant load cancelled";
/** Same URL as `DEFAULT_SAMPLE_VRM`; mirrored here so this module stays Three-free. */
export declare const OCCUPANT_FALLBACK_VRM = "https://cdn.jsdelivr.net/gh/pixiv/three-vrm@dev/packages/three-vrm/examples/models/VRM1_Constraint_Twist_Sample.vrm";
export declare function occupantPresentUrl(occ: OccupantUrlFields | undefined): string;
/**
 * The URL a *present* occupant should actually render.
 *
 * A present participant with no configured `vrmUrl` still has a body: the
 * companion / meeting stage must spawn the platform sample so the agent is
 * visible and animated instead of silently vanishing until an avatar is picked
 * in the gallery. Returning `''` here (only for absent participants) is what
 * tells the reconcile loop to drop a stale avatar.
 *
 * Gated on `present` so a genuinely-absent participant still resolves to `''`
 * and its avatar is torn down — this is a presence fallback, not a "keep every
 * occupant forever" rule.
 */
export declare function occupantRenderUrl(occ: OccupantUrlFields | undefined): string;
/**
 * Whether a present occupant's resolved URL is the platform sample rather than a
 * per-agent `vrmUrl`. The asset gate treats platform URLs as always-downloadable,
 * so the fallback never needs a catalog validation status.
 */
export declare function isOccupantFallbackUrl(url: string): boolean;
export declare function isStaleOccupantLoad(wantedUrl: string, loadedUrl: string, disposed: boolean): boolean;
export declare function isOccupantLoadCancelled(err: unknown): boolean;
export declare function occupantRosterKey(occupants: OccupantRosterFields[]): string;
/** Saved XZ pose from a previous visit. Missing/non-finite values mean "use spawn". */
export declare function occupantWorldPose(occ: {
    x?: number;
    z?: number;
    facing?: number;
}): {
    x: number;
    z: number;
    yawRad: number;
} | null;
export declare function resolveOccupantSpawnPose(occ: {
    x?: number;
    z?: number;
    facing?: number;
}, fallback: {
    x: number;
    z: number;
    yawRad: number;
}): {
    x: number;
    z: number;
    yawRad: number;
};
export declare function normalizeOccupants<T extends {
    id: string;
    slotIndex: number;
}>(occupants: T[]): T[];
//# sourceMappingURL=scene-occupants.d.ts.map