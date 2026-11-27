import type { AnimationClip } from 'three';
import type { VRM } from '@pixiv/three-vrm';
/**
 * Re-anchor hips position tracks so crossfading Mixamo/VRMA clips does not
 * sink the avatar (AIRI reAnchorRootPositionTrack / three-vrm#1643).
 */
export declare function reAnchorRootPositionTrack(clip: AnimationClip, vrm: VRM): void;
//# sourceMappingURL=reanchor.d.ts.map