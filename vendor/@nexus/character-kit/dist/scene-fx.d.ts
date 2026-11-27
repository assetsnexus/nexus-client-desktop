import * as THREE from 'three';
import type { SceneObject } from './scene-registry.js';
export type SceneGlowOpts = {
    color?: string | number;
    durationMs?: number;
    intensity?: number;
};
export type SceneMoveOpts = {
    to: {
        x?: number;
        y?: number;
        z?: number;
    };
    durationMs?: number;
    smooth?: boolean;
    trail?: boolean;
    trailColor?: string | number;
};
/**
 * Visible stand-ins + glow/move FX for named scene objects (not avatars).
 * Landmarks/seats are floor decals so they stay behind the character.
 */
export declare class SceneObjectLayer {
    readonly group: THREE.Group<THREE.Object3DEventMap>;
    private readonly meshes;
    private readonly glows;
    private readonly moves;
    private readonly raycaster;
    private readonly ndc;
    private tooltip;
    private tooltipHost;
    private hoverCanvas;
    private hoverId;
    private disposed;
    constructor();
    sync(obj: SceneObject): THREE.Mesh;
    remove(id: string): void;
    glow(id: string, opts?: SceneGlowOpts): boolean;
    move(obj: SceneObject, opts: SceneMoveOpts, onUpdate: (id: string, pos: {
        x: number;
        y: number;
        z: number;
    }) => void): boolean;
    hoverAt(camera: THREE.Camera, canvas: HTMLElement, clientX: number, clientY: number): void;
    clearHover(): void;
    tick(nowMs: number, objects: Map<string, SceneObject>): void;
    movingIds(): string[];
    dispose(): void;
    private ensureTooltip;
}
//# sourceMappingURL=scene-fx.d.ts.map