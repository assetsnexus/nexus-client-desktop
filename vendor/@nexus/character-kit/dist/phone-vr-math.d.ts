/**
 * Pure phone-VR math — eye offsets, barrel distortion, yaw recenter.
 * Unit-testable; no DOM / Three dependency. Self-contained (no sibling imports).
 */
export type EyeId = 'left' | 'right';
export type Vec3 = {
    x: number;
    y: number;
    z: number;
};
export type ViewerDistortion = {
    k1: number;
    k2: number;
};
/**
 * Half-IPD offset along the camera local +X for the given eye (metres).
 * Left eye is −IPD/2, right is +IPD/2 (OpenXR / three.js StereoCamera convention).
 */
export declare function eyeOffsetLocalX(ipdM: number, eye: EyeId): number;
/** World-space camera position for one eye given a centre pose and right-axis unit vector. */
export declare function eyeWorldPosition(centre: Vec3, rightAxis: Vec3, ipdM: number, eye: EyeId): Vec3;
/**
 * Forward radial barrel: r' = r * (1 + k1*r² + k2*r⁴) * scale.
 * Used to build distortion shader uniforms (sample from distorted → source UV).
 */
export declare function barrelScale(r: number, distortion: ViewerDistortion, scale?: number): number;
/**
 * Inverse-ish sample offset for a unit-disk UV (centred at 0, radius in [0,1]).
 * Approximates the Cardboard inverse polynomial with a few Newton steps.
 */
export declare function undistortRadius(distortedR: number, distortion: ViewerDistortion, scale?: number, iterations?: number): number;
/** Remap a centred eye UV (u,v in [-1,1]) through inverse barrel for texture lookup. */
export declare function distortSampleUv(u: number, v: number, distortion: ViewerDistortion, scale?: number): {
    u: number;
    v: number;
};
export type YawRecenterState = {
    /** Radians subtracted from sensor yaw so "forward" matches scene look. */
    yawOffsetRad: number;
};
/** Capture current sensor yaw as the new zero (reset view). */
export declare function recenterYaw(sensorYawRad: number): YawRecenterState;
/** Apply recenter offset: displayYaw = sensorYaw − offset. */
export declare function applyYawRecenter(sensorYawRad: number, state: YawRecenterState): number;
/**
 * Convert deviceorientation (deg) + screen orientation to a yaw/pitch/roll in radians
 * suitable for a Y-up three.js camera looking along −Z when phone is landscape.
 * Returns null when beta/gamma are missing (no gyro data yet).
 */
export declare function orientationEulerRad(opts: {
    alpha: number | null | undefined;
    beta: number | null | undefined;
    gamma: number | null | undefined;
    screenAngleDeg?: number;
}): {
    yaw: number;
    pitch: number;
    roll: number;
} | null;
/** True when consecutive orientation samples have not moved beyond epsilon for stallMs. */
export declare function isOrientationStalled(opts: {
    lastChangeAtMs: number;
    nowMs: number;
    stallMs?: number;
}): boolean;
export declare function orientationDeltaSignificant(a: {
    yaw: number;
    pitch: number;
    roll: number;
}, b: {
    yaw: number;
    pitch: number;
    roll: number;
}, epsRad?: number): boolean;
//# sourceMappingURL=phone-vr-math.d.ts.map