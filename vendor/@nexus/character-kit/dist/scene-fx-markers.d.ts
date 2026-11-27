import * as THREE from 'three';
import type { SceneObject } from './scene-registry.js';
/** Floor decals sit just above the grid so they do not z-fight. */
export declare const FLOOR_MARKER_Y = 0.02;
export declare const FLOOR_PLATE_HEIGHT = 0.03;
export type StandInStyle = 'hidden' | 'floor-disc' | 'floor-plate' | 'box';
export declare function standInStyle(kind: string): StandInStyle;
export declare function objectMeshSize(obj: SceneObject): {
    x: number;
    y: number;
    z: number;
};
export declare function createStandInMaterial(kind: string, style: StandInStyle): THREE.MeshStandardMaterial;
export declare function createStandInGeometry(style: StandInStyle): THREE.BufferGeometry;
export declare function applyStandInTransform(mesh: THREE.Object3D, obj: SceneObject, pos?: {
    x: number;
    y: number;
    z: number;
}): void;
//# sourceMappingURL=scene-fx-markers.d.ts.map