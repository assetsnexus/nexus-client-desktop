import * as THREE from 'three';
import { VRMSpringBoneJoint, type VRM, type VRMSpringBoneManager } from '@pixiv/three-vrm';
export declare function collectBonesByName(root: THREE.Object3D): Map<string, THREE.Bone>;
/**
 * Copy donor skeleton bones that the host lacks, parented under the nearest
 * shared ancestor (usually hips/head) so accessory chains follow the avatar.
 * Every skeleton slot must resolve to a host-side bone — leftover donor bones
 * stay in the cached donor scene and drift opposite the walking character.
 */
export declare function graftMissingClothesBones(mesh: THREE.SkinnedMesh, host: VRM, boneIndex: Map<string, THREE.Bone>): {
    bound: number;
    missing: string[];
    grafted: THREE.Bone[];
};
/**
 * Drive grafted accessory bones with a copy of the donor VRM's spring joints.
 * Only joints on grafted bones are added so host hair/cloth springs are untouched.
 */
export declare function installOverlaySpringBones(manager: VRMSpringBoneManager | undefined, donor: VRM, graftedNames: Set<string>, boneIndex: Map<string, THREE.Bone>): VRMSpringBoneJoint[];
export declare function releaseOverlayGrafts(host: VRM | null, joints: VRMSpringBoneJoint[], bones: THREE.Bone[]): void;
//# sourceMappingURL=clothes-graft.d.ts.map