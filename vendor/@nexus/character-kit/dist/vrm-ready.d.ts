import type { Object3D } from 'three';
/**
 * True when a loaded VRM can actually draw (has mesh data and finite transforms).
 * Ignore NaN on empty helper nodes — some VRM1 extras do that on mobile GLES,
 * and rejecting the whole file left the stand-in up forever.
 */
export declare function vrmSceneIsRenderable(root: Object3D): boolean;
//# sourceMappingURL=vrm-ready.d.ts.map