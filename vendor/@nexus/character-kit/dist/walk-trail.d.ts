import * as THREE from 'three';
export type WalkTrailOptions = {
    enabled: boolean;
    /** CSS hex (`#fff`) or integer `0xffffff`. */
    color: string | number;
    /** How long a trail segment stays visible before fully fading out. */
    durationSec: number;
    /** Minimum distance (m) between recorded samples. */
    spacingM?: number;
    /** Hard cap on stored samples. */
    maxPoints?: number;
    /** Trail draw height above the floor plane. */
    heightY?: number;
};
export declare const DEFAULT_WALK_TRAIL: Readonly<WalkTrailOptions>;
export declare function normalizeWalkTrailOptions(partial?: Partial<WalkTrailOptions> | null): WalkTrailOptions;
export declare function parseWalkTrailColor(color: string | number): THREE.Color;
/**
 * Fading ground-plane polyline following locomotion. Samples while moving;
 * vertex brightness falls off over `durationSec`.
 */
export declare class WalkTrail {
    readonly object: THREE.Line;
    private readonly geometry;
    private readonly material;
    private opts;
    private samples;
    private lastX;
    private lastZ;
    private readonly scratchColor;
    constructor(opts?: Partial<WalkTrailOptions>);
    getOptions(): WalkTrailOptions;
    setOptions(partial: Partial<WalkTrailOptions>): void;
    clear(): void;
    /**
     * Record a foot position when locomoting. Pass `moving=false` to only age/fade.
     */
    update(nowSec: number, x: number, z: number, moving: boolean): void;
    dispose(): void;
    private rebuild;
}
//# sourceMappingURL=walk-trail.d.ts.map