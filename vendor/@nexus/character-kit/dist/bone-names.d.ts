/**
 * Cross-convention VRM humanoid bone-name resolution — the single mapping.
 *
 * The same bone is named differently by each layer:
 *
 * - the rig reports the canonical VRM enum name (`leftUpperArm`) because that is
 *   what `VRMHumanBoneName` / `humanoid.getNormalizedBoneNode` speak;
 * - a VRoid-authored node is `J_Bip_L_UpperArm` (and its normalized bone is
 *   `Normalized_J_Bip_L_UpperArm`);
 * - a VRMA / retargeted clip track is `Normalized_LeftUpperArm` (or, for a
 *   retargeted rig, `Normalized_<node.name>`);
 * - the procedural fallbacks build tracks straight from `<node.name>`.
 *
 * Every consumer (the rig-compatibility guard, the overlay/body classifier, and
 * the rest-return bookkeeping) must agree on **one** token or the whole gesture
 * pipeline misbehaves: a full-body clip that keys `Normalized_J_Bip_C_Hips`
 * looks like an overlay because `FULL_BODY_TARGET` never matches `jbipchips`,
 * and — worse — the rig guard compares `jbipcspine` against the rig's canonical
 * `spine`, reports 0% coverage, and refuses to play every clip with 3+ bones.
 *
 * This module is deliberately free of Three.js so the guard stays unit-testable.
 * {@link CANONICAL_BONES} is cross-checked against `VRMHumanBoneName` in the
 * tests so the two lists cannot drift.
 */
/**
 * Canonical VRM humanoid bone names. Mirrors `VRMHumanBoneName` from
 * `@pixiv/three-vrm`; verified against it in `bone-names.test.ts`.
 */
export declare const CANONICAL_BONES: readonly ["hips", "spine", "chest", "upperChest", "neck", "head", "jaw", "leftEye", "rightEye", "leftShoulder", "leftUpperArm", "leftLowerArm", "leftHand", "rightShoulder", "rightUpperArm", "rightLowerArm", "rightHand", "leftUpperLeg", "leftLowerLeg", "leftFoot", "leftToes", "rightUpperLeg", "rightLowerLeg", "rightFoot", "rightToes", "leftThumbMetacarpal", "leftThumbProximal", "leftThumbDistal", "leftIndexProximal", "leftIndexIntermediate", "leftIndexDistal", "leftMiddleProximal", "leftMiddleIntermediate", "leftMiddleDistal", "leftRingProximal", "leftRingIntermediate", "leftRingDistal", "leftLittleProximal", "leftLittleIntermediate", "leftLittleDistal", "rightThumbMetacarpal", "rightThumbProximal", "rightThumbDistal", "rightIndexProximal", "rightIndexIntermediate", "rightIndexDistal", "rightMiddleProximal", "rightMiddleIntermediate", "rightMiddleDistal", "rightRingProximal", "rightRingIntermediate", "rightRingDistal", "rightLittleProximal", "rightLittleIntermediate", "rightLittleDistal"];
/** Sanitize a bone name into the comparison token used across the pipeline. */
export declare function boneToken(name: string): string;
/** True when `name` resolves to a known canonical VRM humanoid bone. */
export declare function isCanonicalBone(name: string): boolean;
/** Last path/namespace segment of a track or node name, without its property suffix. */
export declare function trackNodeName(trackName: string): string;
/**
 * Resolve any known bone spelling to the canonical VRM bone name, or `null`.
 *
 * Handles canonical (`Head`), VRMA (`Normalized_Head`), VRoid
 * (`J_Bip_L_UpperArm`, `Normalized_J_Bip_C_Head`, `J_Adj_R_FaceEye`) and common
 * third-party prefixes (`mixamorig:Head`, `Armature|Hips`).
 */
export declare function resolveBoneName(raw: string): string | null;
/**
 * Canonical comparison token for a bone/track name. Unlike {@link resolveBoneName}
 * this never returns `null`: an unrecognized bone falls back to its sanitized
 * leaf so foreign props and helper bones still occupy a stable slot.
 */
export declare function resolveBoneToken(raw: string): string;
/**
 * VRoid node name for a canonical bone (`leftUpperArm` → `J_Bip_L_UpperArm`).
 * Exported so tests can round-trip the full table, and so callers can map a
 * normalized rig back onto the VRoid convention.
 */
export declare function vroidBoneNodeName(bone: string): string | null;
//# sourceMappingURL=bone-names.d.ts.map