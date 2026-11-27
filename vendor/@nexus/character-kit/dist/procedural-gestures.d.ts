import * as THREE from 'three';
import { VRMHumanBoneName, type VRM } from '@pixiv/three-vrm';
type BoneName = (typeof VRMHumanBoneName)[keyof typeof VRMHumanBoneName];
interface BoneEuler {
    bone: BoneName;
    x?: number;
    y?: number;
    z?: number;
}
/**
 * Arm Z sign convention on a three-vrm normalized T-pose bind, verified against
 * a live VRM-1.0 rig: the **left** arm lowers with a **negative** Z rotation and
 * the **right** arm lowers with a **positive** one. Raises (wave, stretch,
 * think) use the opposite signs. Authoring a hang pose with the raise signs was
 * what left both arms stuck overhead — keep every hang/rest base on these signs.
 *
 * @internal exported for tests
 */
export declare const ARM_HANG_L = -1;
/** @internal exported for tests */
export declare const ARM_HANG_R = 1;
/**
 * Is this a VRM 0.x model? VRM 0.x authors the humanoid facing −Y (Unity); the
 * loader counter-rotates the scene (`VRMUtils.rotateVRM0`), which **mirrors the
 * arm bones' local frame**. A given local-axis offset therefore lowers the arm
 * on a VRM 1.0 rig but RAISES it on a VRM 0.x rig. The rest/idle offsets below
 * are authored for the VRM 1.0 frame, so VRM 0.x needs their arm-axis sign
 * flipped to converge on the same visible A-pose. Detected per-model from the
 * spec version (never hardcoded per file), matching three-vrm's own check.
 */
export declare function isVrm0(vrm: VRM): boolean;
/** −1 when a VRM 0.x arm-bone offset must be Z-flipped, +1 otherwise. */
export declare function armFrameZSign(vrm: VRM, bone: string): number;
/** @internal exported for tests — nod/agree/disagree must not key arms. */
export declare function headOnlyGestureBones(): BoneName[];
/** @internal exported for tests */
export declare function scratchNoseGestureBones(): BoneName[];
/**
 * Stamp diagnostic values onto a clip's `userData` bag.
 *
 * three.js only started initializing `AnimationClip.userData` in the
 * constructor at 0.171. On 0.170 (the version the desktop app bundles) the
 * field is `undefined`, so a direct `clip.userData.ikDist = …` throws
 * `Cannot set properties of undefined (setting 'ikDist')` and takes down the
 * whole procedural-fallback build (`buildProceduralGestureClips`), which is
 * what stopped VRM-1.0 rigs from rendering. Create the bag defensively.
 *
 * @internal exported for tests
 */
export declare function assignClipUserData(clip: {
    userData?: Record<string, unknown>;
}, data: Record<string, unknown>): void;
/** Overlay clips keep idle on unkeyed bones (nod / scratch). */
export declare function proceduralFramesAreOverlay(bones: Iterable<BoneName>): boolean;
/** Bones the fallback idle loop keys so the mixer never sits on bind T-pose. */
export declare function proceduralIdleBones(): BoneName[];
/** Snap to relaxed A-pose via relative offsets (not absolute euler overwrite). */
export declare function applyRelaxedRestPose(vrm: VRM): void;
/**
 * Fallback clips for ids without VRMA (nod / agree / disagree).
 * Prefer real VRMA from the gesture pack for everything else.
 */
export declare function buildProceduralGestureClips(vrm: VRM): Array<{
    id: string;
    clip: THREE.AnimationClip;
    loop: boolean;
    overlay: boolean;
    description: string;
}>;
/** @deprecated absolute euler rest — use applyRelaxedRestPose */
export declare function relaxedFrame(): BoneEuler[];
export {};
//# sourceMappingURL=procedural-gestures.d.ts.map