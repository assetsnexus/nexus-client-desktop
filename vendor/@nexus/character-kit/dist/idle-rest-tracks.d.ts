import * as THREE from 'three';
import { type VRM } from '@pixiv/three-vrm';
export interface BoneRestHold {
    bone: string;
    trackName: string;
    quat: THREE.Quaternion;
}
export interface HumanoidRestSource {
    humanoid?: {
        getNormalizedBoneNode: (name: string) => {
            name: string;
            quaternion: {
                clone: () => THREE.Quaternion;
            };
        } | null | undefined;
    } | null;
}
/** Bind-pose quaternions for every normalized humanoid bone. Capture before clips play. */
export declare function captureHumanoidRestQuats(vrm: HumanoidRestSource | VRM): BoneRestHold[];
export declare function clipKeyedBones(clip: {
    tracks: Array<{
        name: string;
    }>;
}): Set<string>;
/** Gaze multiplies onto these; leftover overlay pose here is a broken neck. */
export declare const HEAD_REST_BONES: Set<string>;
/**
 * Bones that must slerp to bind after a clip because idle does not key them.
 * Do not include bones idle already owns — RestPoseReturn runs after the mixer
 * and would overwrite idle with bind T-pose (the nod blink).
 */
export declare function restReturnBones(occupied: readonly string[], idleClip: {
    tracks: Array<{
        name: string;
    }>;
} | null | undefined): string[];
export declare function bonesMissingFromClip(clip: {
    tracks: Array<{
        name: string;
    }>;
}, occupied: readonly string[]): string[];
/** Normalize VRMA `Normalized_Head` and procedural `head` into one occupancy set. */
export declare function occupancySet(names: Iterable<string>): Set<string>;
export declare function idleTrackIsOccupied(trackName: string, occupied: ReadonlySet<string>): boolean;
export declare function filterIdleTracksForOccupancy<T extends {
    name: string;
}>(tracks: readonly T[], occupied: ReadonlySet<string>): T[];
/**
 * Idle VRMA often omits head/neck. Without those tracks the mixer leaves the last
 * overlay quaternion on the bone, and gaze look deltas then break the neck.
 * Constant rest holds let idle own the return.
 */
export declare function padClipWithRestHolds(clip: THREE.AnimationClip, holds: readonly BoneRestHold[]): {
    clip: THREE.AnimationClip;
    added: string[];
};
/** ~10°. VRMA nod/wave files often key every bone at bind; those are not motion. */
export declare const NEAR_REST_MAX_RAD = 0.18;
/** Static hips.position holds (~1cm) are rest anchors, not locomotion. */
export declare const NEAR_REST_POS_MAX = 0.01;
/**
 * Drop quaternion tracks that never leave bind, and static position holds.
 * A nod VRMA that keys hips/arms at T-pose would otherwise replace idle and
 * flash bind on those bones.
 */
export declare function omitNearRestTracks(clip: THREE.AnimationClip, holds: readonly BoneRestHold[], maxRad?: number): {
    clip: THREE.AnimationClip;
    dropped: string[];
};
export interface RestBlendNode {
    quaternion: THREE.Quaternion;
}
export interface RestBlendTarget {
    node: RestBlendNode;
    rest: THREE.Quaternion;
}
export declare function restHoldForBone(holds: readonly BoneRestHold[], occupiedBone: string): BoneRestHold | undefined;
/**
 * Slerp occupied humanoid bones back to bind after the mixer.
 * Mixer rest-hold tracks can exist on the clip but bind a different node than
 * `humanoid.getNormalizedBoneNode`, which is what gaze multiplies onto.
 */
export declare class RestPoseReturn {
    private blends;
    get active(): boolean;
    begin(targets: readonly RestBlendTarget[], duration: number): void;
    drop(nodes: Iterable<RestBlendNode>): void;
    cancel(): void;
    /** After mixer, before gaze. Returns true while still blending. */
    update(dt: number): boolean;
}
//# sourceMappingURL=idle-rest-tracks.d.ts.map