import * as THREE from 'three';
/**
 * hikari-archive `v_sign.vrma` (~11.7s): raise finishes ~1.3s, hold until ~10.2s,
 * then the hand comes down. Used to clone a short variant without a second VRMA.
 */
export declare const V_SIGN_RAISE_END_S = 1.3;
export declare const V_SIGN_LOWER_START_S = 10.2;
export declare const V_SIGN_SHORT_LENGTH_RATIO: number;
export declare const V_SIGN_SHORT_ID = "v_sign_short";
export type TimeMap = (t: number) => number;
/** Clone a clip with remapped key times. Duration is `mapTime(clip.duration)`. */
export declare function timeRemapClip(clip: THREE.AnimationClip, mapTime: TimeMap, name?: string): THREE.AnimationClip;
/**
 * Keep raise and lower at original speed; squash the middle hold to `holdDuration`.
 */
export declare function compressClipHold(clip: THREE.AnimationClip, opts: {
    raiseEnd: number;
    lowerStart: number;
    holdDuration: number;
    name?: string;
}): THREE.AnimationClip;
/** ~⅓ wall-clock length: same raise, ~1s hold, original lower. */
export declare function shortenVSignClip(clip: THREE.AnimationClip): THREE.AnimationClip;
//# sourceMappingURL=clip-time-remap.d.ts.map