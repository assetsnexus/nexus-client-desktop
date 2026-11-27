/**
 * Phone / cardboard VR session controller for SceneRoom (and similar three canvases).
 * Prefer WebXR immersive-vr when available (Android Chrome Cardboard runtime);
 * otherwise IMU stereo via deviceorientation + StereoCamera + barrel distortion.
 */
import * as THREE from 'three';
import { type PhoneVrSettingsV1 } from './viewer-profiles.js';
import { type PhoneVrErrorCode, type VrSupportStatus } from './webxr-session.js';
export type PhoneVrMode = 'flat' | 'webxr' | 'imu_stereo';
export type PhoneVrStatus = {
    mode: PhoneVrMode;
    active: boolean;
    support: VrSupportStatus;
    message: string;
    errorCode: PhoneVrErrorCode | null;
    errorMessage: string | null;
    trackingStalled: boolean;
    settings: PhoneVrSettingsV1;
};
export type PhoneVrHost = {
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    /** Null when the window could not acquire a WebGL context (VR is then unavailable). */
    renderer: THREE.WebGLRenderer | null;
    /** Disable orbit / pointer look while VR is active. */
    setOrbitEnabled?: (enabled: boolean) => void;
    setPointerLookEnabled?: (enabled: boolean) => void;
    /** Hide CSS2D labels in stereo (they do not distort correctly). */
    setLabelsVisible?: (visible: boolean) => void;
    onStatus?: (status: PhoneVrStatus) => void;
    logger?: Pick<Console, 'info' | 'warn' | 'error'>;
};
export declare class PhoneVrController {
    private readonly host;
    private settings;
    private mode;
    private stereo;
    private xrSession;
    private recenter;
    private lastEuler;
    private lastChangeAtMs;
    private trackingStalled;
    private errorCode;
    private support;
    private savedFov;
    private onOrientation;
    private disposed;
    /** Optional native shell hooks (orientation lock). */
    private shellHooks;
    constructor(host: PhoneVrHost, settings?: PhoneVrSettingsV1);
    setShellHooks(hooks: PhoneVrController['shellHooks']): void;
    getStatus(): PhoneVrStatus;
    getSettings(): PhoneVrSettingsV1;
    updateSettings(partial: Partial<PhoneVrSettingsV1>): void;
    probeSupport(): Promise<PhoneVrStatus>;
    /**
     * Enter phone VR. Tries WebXR first; on failure uses IMU stereo and surfaces a real message.
     */
    enter(): Promise<PhoneVrStatus>;
    exit(): Promise<PhoneVrStatus>;
    recenterView(): void;
    /** Call from the host render loop when mode === 'imu_stereo'. Returns true if stereo rendered. */
    renderFrame(): boolean;
    /** Call on canvas resize while VR is active. */
    resize(width: number, height: number): void;
    dispose(): void;
    private exitInternal;
    private startImuStereo;
    private applyViewerToStereo;
    private attachOrientation;
    private detachOrientation;
    private statusMessage;
    private emit;
}
//# sourceMappingURL=phone-vr-controller.d.ts.map