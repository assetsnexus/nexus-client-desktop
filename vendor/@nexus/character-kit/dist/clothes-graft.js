import * as THREE from 'three';
import { VRMSpringBoneJoint } from '@pixiv/three-vrm';
import { nearestMappedAncestorName, namedNodeDepth } from './clothes-graft-tree.js';
const HUMANOID_FALLBACK = [
    'hips',
    'spine',
    'chest',
    'upperChest',
    'neck',
    'head',
];
export function collectBonesByName(root) {
    const map = new Map();
    root.traverse((obj) => {
        const bone = obj;
        if (bone.isBone && bone.name)
            map.set(bone.name, bone);
    });
    return map;
}
function fallbackAttachParent(host) {
    for (const name of HUMANOID_FALLBACK) {
        const node = host.humanoid?.getBoneNode(name);
        if (node)
            return node;
    }
    return host.scene;
}
function cloneBoneLocal(src) {
    const clone = new THREE.Bone();
    clone.name = src.name;
    clone.position.copy(src.position);
    clone.quaternion.copy(src.quaternion);
    clone.scale.copy(src.scale);
    return clone;
}
function cloneDummyChild(src, parent) {
    const dummy = new THREE.Object3D();
    dummy.name = src.name;
    dummy.position.copy(src.position);
    dummy.quaternion.copy(src.quaternion);
    dummy.scale.copy(src.scale);
    parent.add(dummy);
    return dummy;
}
/**
 * Copy donor skeleton bones that the host lacks, parented under the nearest
 * shared ancestor (usually hips/head) so accessory chains follow the avatar.
 * Every skeleton slot must resolve to a host-side bone — leftover donor bones
 * stay in the cached donor scene and drift opposite the walking character.
 */
export function graftMissingClothesBones(mesh, host, boneIndex) {
    const donorBones = mesh.skeleton.bones;
    const mapped = new Set(boneIndex.keys());
    const grafted = [];
    const missing = [];
    const attachFallback = fallbackAttachParent(host);
    const slotGraft = new Map();
    const pendingIdx = donorBones
        .map((_bone, i) => i)
        .filter((i) => {
        const bone = donorBones[i];
        return !(bone.name && boneIndex.has(bone.name));
    });
    pendingIdx.sort((a, b) => namedNodeDepth(donorBones[a]) - namedNodeDepth(donorBones[b]));
    for (const i of pendingIdx) {
        const donor = donorBones[i];
        if (donor.name && boneIndex.has(donor.name))
            continue;
        const clone = cloneBoneLocal(donor);
        if (!clone.name)
            clone.name = `overlay_graft_${grafted.length}`;
        if (boneIndex.has(clone.name)) {
            clone.name = `overlay_graft_${grafted.length}_${i}`;
        }
        const ancestorName = donor.name ? nearestMappedAncestorName(donor, mapped) : null;
        const parent = ancestorName ? (boneIndex.get(ancestorName) ?? attachFallback) : attachFallback;
        parent.add(clone);
        clone.updateMatrix();
        boneIndex.set(clone.name, clone);
        mapped.add(clone.name);
        grafted.push(clone);
        missing.push(donor.name || clone.name);
        slotGraft.set(i, clone);
    }
    const resolved = donorBones.map((bone, i) => {
        if (bone.name && boneIndex.has(bone.name))
            return boneIndex.get(bone.name);
        return slotGraft.get(i);
    });
    const inverses = mesh.skeleton.boneInverses.map((m) => m.clone());
    mesh.bind(new THREE.Skeleton(resolved, inverses), mesh.bindMatrix);
    return { bound: resolved.length, missing, grafted };
}
function resolveSpringNode(donorNode, boneIndex, graftedParent) {
    if (!donorNode)
        return null;
    if (donorNode.name && boneIndex.has(donorNode.name))
        return boneIndex.get(donorNode.name);
    return cloneDummyChild(donorNode, graftedParent);
}
/**
 * Drive grafted accessory bones with a copy of the donor VRM's spring joints.
 * Only joints on grafted bones are added so host hair/cloth springs are untouched.
 */
export function installOverlaySpringBones(manager, donor, graftedNames, boneIndex) {
    const donorManager = donor.springBoneManager;
    if (!manager || !donorManager || graftedNames.size === 0)
        return [];
    const installed = [];
    const seen = new Set();
    for (const joint of donorManager.joints) {
        const name = joint.bone.name;
        if (!name || !graftedNames.has(name) || seen.has(name))
            continue;
        const bone = boneIndex.get(name);
        if (!bone)
            continue;
        seen.add(name);
        const child = resolveSpringNode(joint.child, boneIndex, bone);
        const next = new VRMSpringBoneJoint(bone, child, {
            hitRadius: joint.settings.hitRadius,
            stiffness: joint.settings.stiffness,
            gravityPower: joint.settings.gravityPower,
            gravityDir: joint.settings.gravityDir.clone(),
            dragForce: joint.settings.dragForce,
        });
        if (joint.center?.name && boneIndex.has(joint.center.name)) {
            next.center = boneIndex.get(joint.center.name);
        }
        manager.addJoint(next);
        next.setInitState();
        installed.push(next);
    }
    return installed;
}
export function releaseOverlayGrafts(host, joints, bones) {
    const manager = host?.springBoneManager;
    for (const joint of joints)
        manager?.deleteJoint(joint);
    for (const bone of bones) {
        bone.parent?.remove(bone);
    }
}
//# sourceMappingURL=clothes-graft.js.map