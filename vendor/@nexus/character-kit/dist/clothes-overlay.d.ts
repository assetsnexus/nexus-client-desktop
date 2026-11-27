import * as THREE from 'three';
import { type VRM } from '@pixiv/three-vrm';
import { type ClothesSlot } from './clothes.js';
import type { ClothesItem } from './clothes-parse.js';
import type { ClothesOverlayPiece } from './clothes-transform.js';
interface DonorPack {
    url: string;
    vrm: VRM;
    slots: ClothesSlot[];
    items: ClothesItem[];
}
/**
 * Loads overlay VRMs once and clones selected clothing meshes onto a host avatar.
 */
export declare class ClothesOverlayCache {
    private packs;
    private inflight;
    private graftedBones;
    private overlayJoints;
    private host;
    private extraSprings;
    ensure(url: string): Promise<DonorPack>;
    listItems(url: string): Promise<ClothesItem[]>;
    /** Drop grafted accessory bones and copied spring joints from the host. */
    releaseHost(host?: VRM | null): void;
    buildOverlayGroup(host: VRM, pieces: ClothesOverlayPiece[]): Promise<{
        group: THREE.Group;
        bound: number;
        missing: string[];
        skipped: string[];
        grafted: string[];
    }>;
    /** Advance fallback spring simulation when the host VRM has no spring manager. */
    update(delta: number): void;
    /** Call after the overlay group is parented to the host VRM (rest pose). */
    sealBinds(root: THREE.Object3D, _moveRoot?: THREE.Object3D): void;
    /** Attached bindMode — nothing to refresh per frame. */
    refreshBinds(_root: THREE.Object3D | null): void;
    applyTransforms(root: THREE.Object3D, pieces: ClothesOverlayPiece[], _moveRoot?: THREE.Object3D): void;
    dispose(): void;
    private load;
}
export {};
//# sourceMappingURL=clothes-overlay.d.ts.map