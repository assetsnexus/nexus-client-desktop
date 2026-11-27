import * as THREE from 'three';
/**
 * Lightweight floor-ring + ghost silhouette shown while a VRM is missing or loading.
 */
export declare class StandInMarker {
    readonly root: THREE.Group;
    private readonly floorMat;
    private readonly bodyMat;
    private readonly headMat;
    private readonly trackMat;
    private readonly fillMat;
    private readonly floorRing;
    private readonly body;
    private readonly head;
    private readonly bar;
    private readonly fill;
    private occupied;
    private loadFailed;
    /** Target 0–1, or -1 for indeterminate. null hides the bar. */
    private loadRatio;
    private displayRatio;
    private raf;
    private lastTick;
    private readonly color;
    constructor(color?: number);
    setColor(color: number): void;
    /** VRM is present: keep a faint floor mark, hide the ghost body. */
    setOccupied(occupied: boolean): void;
    setVisible(visible: boolean): void;
    /**
     * `0–1` determinate, `-1` indeterminate (no Content-Length), `null` hide.
     */
    setLoadProgress(ratio: number | null): void;
    setLoadFailed(failed: boolean): void;
    placeAt(x: number, z: number): void;
    dispose(): void;
    private applyStatusTint;
    private applyFill;
    private startTick;
    private stopTick;
}
//# sourceMappingURL=stand-in.d.ts.map