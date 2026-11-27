/** Camera placement helpers for SceneRoom (no Three.js — unit-testable). */
export declare const DEFAULT_FRAME_DISTANCE_M = 2.35;
export declare const DEFAULT_FRAME_HEAD_Y = 1.45;
export type FacingCameraPose = {
    camera: {
        x: number;
        y: number;
        z: number;
    };
    target: {
        x: number;
        y: number;
        z: number;
    };
};
/**
 * Put the camera in front of a character (along facing, +Z at facing 0)
 * looking at their head so they face the lens.
 */
export declare function cameraPoseFacingAvatar(opts: {
    x: number;
    z: number;
    facingRad: number;
    headY?: number;
    distance?: number;
}): FacingCameraPose;
export declare function cameraYawTowardTarget(cameraX: number, cameraZ: number, targetX: number, targetZ: number): number;
//# sourceMappingURL=scene-camera.d.ts.map