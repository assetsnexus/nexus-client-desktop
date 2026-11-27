/**
 * Cardboard-style stereo + barrel distortion for three ^0.180.
 * Uses core StereoCamera (maintained) + a small fullscreen distortion pass — not the abandoned Cardboard SDK / webxr-polyfill.
 */
import * as THREE from 'three';
import type { ViewerDistortion } from './viewer-profiles.js';
export type PhoneVrStereoOpts = {
    ipdM?: number;
    distortion?: ViewerDistortion;
    distortionScale?: number;
};
/**
 * Side-by-side stereo renderer with optional barrel distortion post-pass.
 */
export declare class PhoneVrStereoRenderer {
    private readonly renderer;
    private readonly stereo;
    private readonly size;
    private target;
    private readonly scene;
    private readonly camera;
    private readonly material;
    private readonly mesh;
    private distortionEnabled;
    constructor(renderer: THREE.WebGLRenderer, opts?: PhoneVrStereoOpts);
    setEyeSeparation(ipdM: number): void;
    setDistortion(distortion: ViewerDistortion, scale?: number): void;
    setDistortionEnabled(enabled: boolean): void;
    setSize(width: number, height: number): void;
    render(scene: THREE.Scene, camera: THREE.Camera): void;
    dispose(): void;
}
//# sourceMappingURL=phone-vr-stereo.d.ts.map