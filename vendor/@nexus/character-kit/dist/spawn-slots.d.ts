/** Ordered spawn slots for a shared multi-avatar scene. */
export type SpawnSlot = {
    index: number;
    x: number;
    z: number;
    /** Locomotion yaw (0 = +Z, the default SceneRoom camera). */
    yawRad: number;
};
export declare const DEFAULT_SPAWN_SPACING = 1.25;
/** Point in front of the line so spawn facing looks at the user, not each other's backs. */
export declare const SPAWN_LOOK_AT_Z = 4;
/**
 * Line/crescent of slots centered on the origin, facing the camera (+Z) with a
 * slight inward toe-in. Slot indices stay stable — empty slots remain reserved
 * instead of compacting.
 */
export declare function layoutSpawnSlots(count: number, spacing?: number): SpawnSlot[];
/**
 * Locomotion yaw toward a world XZ point. 0 = +Z (default camera).
 * Gaze converts this to rig yaw via restForwardYaw — do not add π here.
 */
export declare function facingYawRad(fromX: number, fromZ: number, toX: number, toZ: number): number;
//# sourceMappingURL=spawn-slots.d.ts.map