import * as THREE from 'three';
import { type ClothesItem } from './clothes-parse.js';
import { type ClothesPieceTransform } from './clothes-transform.js';
export { CLOTHES_CATEGORY_LABEL, CLOTHES_CATEGORY_ORDER, CLOTHES_DEFAULT_ID, CLOTHES_NONE_ID, describeClothesState, groupClothesByCategory, isClothesItemSelected, isReservedClothesId, normalizeClothesId, parseClothesIdList, parseClothesMaterialName, resolveClothesSelection, summarizeClothesSelection, uniqueClothesItems, } from './clothes-parse.js';
export type { ClothesCategory, ClothesGroup, ClothesItem, ClothesSelectMode, ClothesSelection, ClothesSpec, } from './clothes-parse.js';
export interface ClothesSlot {
    item: ClothesItem;
    mesh: THREE.Mesh;
    /** Set when the mesh uses a material array (hide one slot). */
    materialIndex: number | null;
    originalMaterial: THREE.Material;
}
export declare function collectClothesSlots(root: THREE.Object3D): ClothesSlot[];
export declare function listClothesItems(slots: ClothesSlot[]): ClothesItem[];
export declare function applyNativeClothesVisibility(slots: ClothesSlot[], spec: {
    id?: string;
    ids?: string[];
}): void;
export declare function extractClothesMeshes(root: THREE.Object3D): THREE.SkinnedMesh[];
export declare function rebindClothesMesh(mesh: THREE.SkinnedMesh, hostRoot: THREE.Object3D): {
    bound: number;
    missing: string[];
};
/** Clone donor clothing meshes for one catalog item without mutating the donor. */
export declare function cloneClothesItemMeshes(slots: ClothesSlot[], itemId: string): THREE.SkinnedMesh[];
export declare function captureClothesBindPose(obj: THREE.Object3D): void;
/**
 * Skinned overlay meshes share the host skeleton. Keep `attached` bindMode so
 * bindMatrixInverse tracks matrixWorld — the mesh stays pinned through
 * locomotion/yaw. (Detached + frozen bind was leaving accessories walking the
 * opposite way / ignoring body rotation.)
 * Local clothes TRS still applies on the Object3D; for non-identity offsets we
 * re-seal after transform so the bind matches the offset pose, then stay attached.
 */
export declare function finalizeClothesSkinBind(obj: THREE.Object3D, _root?: THREE.Object3D): void;
/** No-op: attached bindMode follows the parented mesh automatically. */
export declare function refreshClothesSkinBind(_obj: THREE.Object3D): void;
export declare function applyClothesPieceTransform(obj: THREE.Object3D, raw?: Partial<ClothesPieceTransform> | null): void;
//# sourceMappingURL=clothes.d.ts.map