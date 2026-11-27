/**
 * Phone / cardboard VR session controller for SceneRoom (and similar three canvases).
 * Prefer WebXR immersive-vr when available (Android Chrome Cardboard runtime);
 * otherwise IMU stereo via deviceorientation + StereoCamera + barrel distortion.
 */
import * as THREE from 'three';
import { applyYawRecenter, isOrientationStalled, orientationDeltaSignificant, orientationEulerRad, recenterYaw, } from './phone-vr-math.js';
import { defaultPhoneVrSettings, normalizePhoneVrSettings, resolveActiveViewer, } from './viewer-profiles.js';
import { PhoneVrStereoRenderer } from './phone-vr-stereo.js';
import { canStartImmersiveVr, phoneVrErrorMessage, startImmersiveVrSession, stopImmersiveVrSession, vrSupportMessage, } from './webxr-session.js';
function isSecure() {
    return typeof window === 'undefined' || window.isSecureContext !== false;
}
function screenAngleDeg() {
    if (typeof screen !== 'undefined' && typeof screen.orientation?.angle === 'number') {
        return screen.orientation.angle;
    }
    if (typeof window !== 'undefined' && typeof window.orientation === 'number') {
        return window.orientation;
    }
    return 0;
}
async function requestMotionPermission() {
    const DOE = (typeof DeviceOrientationEvent !== 'undefined' ? DeviceOrientationEvent : null);
    if (DOE && typeof DOE.requestPermission === 'function') {
        try {
            const res = await DOE.requestPermission();
            return res === 'granted' ? 'granted' : 'denied';
        }
        catch {
            return 'denied';
        }
    }
    return 'unsupported';
}
function hasOrientationApi() {
    return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window;
}
export class PhoneVrController {
    host;
    settings;
    mode = 'flat';
    stereo = null;
    xrSession = null;
    recenter = { yawOffsetRad: 0 };
    lastEuler = null;
    lastChangeAtMs = 0;
    trackingStalled = false;
    errorCode = null;
    support = 'checking';
    savedFov = 50;
    onOrientation = null;
    disposed = false;
    /** Optional native shell hooks (orientation lock). */
    shellHooks = {};
    constructor(host, settings) {
        this.host = host;
        this.settings = normalizePhoneVrSettings(settings ?? defaultPhoneVrSettings());
    }
    setShellHooks(hooks) {
        this.shellHooks = hooks;
    }
    getStatus() {
        return {
            mode: this.mode,
            active: this.mode !== 'flat',
            support: this.support,
            message: this.statusMessage(),
            errorCode: this.errorCode,
            errorMessage: this.errorCode ? phoneVrErrorMessage(this.errorCode) : null,
            trackingStalled: this.trackingStalled,
            settings: { ...this.settings },
        };
    }
    getSettings() {
        return { ...this.settings };
    }
    updateSettings(partial) {
        this.settings = normalizePhoneVrSettings({ ...this.settings, ...partial });
        this.applyViewerToStereo();
        this.emit();
    }
    async probeSupport() {
        if (!isSecure()) {
            this.support = 'insecure';
            this.errorCode = 'insecure_context';
            this.emit();
            return this.getStatus();
        }
        this.support = 'checking';
        this.errorCode = null;
        this.emit();
        const webxr = await canStartImmersiveVr();
        this.support = webxr ? 'ready' : 'imu_fallback';
        this.emit();
        return this.getStatus();
    }
    /**
     * Enter phone VR. Tries WebXR first; on failure uses IMU stereo and surfaces a real message.
     */
    async enter() {
        if (this.disposed || this.mode !== 'flat')
            return this.getStatus();
        this.errorCode = null;
        this.trackingStalled = false;
        // No WebGL context survived acquisition in this window (GPU saturated by
        // other companion windows): there is nothing to render into, so fail with a
        // precise, actionable message instead of a null-deref deeper down.
        if (!this.host.renderer) {
            this.errorCode = 'no_render_context';
            this.emit();
            return this.getStatus();
        }
        if (!isSecure()) {
            this.errorCode = 'insecure_context';
            this.support = 'insecure';
            this.emit();
            return this.getStatus();
        }
        this.shellHooks.lockLandscape?.();
        // Try WebXR (Android Chrome Cardboard runtime) — same rails as portal play-webxr.
        try {
            const ok = await canStartImmersiveVr();
            if (ok) {
                const session = await startImmersiveVrSession(this.host.renderer, {
                    referenceSpace: this.settings.referenceSpace,
                });
                this.xrSession = session;
                if (session && typeof session.addEventListener === 'function') {
                    session.addEventListener('end', () => {
                        if (this.xrSession === session) {
                            this.xrSession = null;
                            if (this.mode === 'webxr')
                                void this.exitInternal(false);
                        }
                    });
                }
                this.mode = 'webxr';
                this.support = 'ready';
                this.host.setOrbitEnabled?.(false);
                this.host.setPointerLookEnabled?.(false);
                this.host.setLabelsVisible?.(false);
                this.host.logger?.info?.('[phone-vr] entered WebXR immersive-vr');
                this.emit();
                return this.getStatus();
            }
            this.support = 'imu_fallback';
            this.errorCode = 'webxr_unavailable';
        }
        catch (err) {
            this.support = 'imu_fallback';
            this.errorCode = 'webxr_unavailable';
            this.host.logger?.warn?.('[phone-vr] WebXR start failed; IMU stereo', err);
        }
        // IMU stereo fallback
        try {
            await this.startImuStereo();
        }
        catch (err) {
            const code = err?.code;
            this.errorCode = code && code !== 'webxr_unavailable' ? code : 'stereo_failed';
            this.mode = 'flat';
            this.shellHooks.unlockOrientation?.();
            this.host.logger?.error?.('[phone-vr] stereo failed', err);
            this.emit();
            return this.getStatus();
        }
        this.emit();
        return this.getStatus();
    }
    async exit() {
        return this.exitInternal(true);
    }
    recenterView() {
        if (this.lastEuler) {
            this.recenter = recenterYaw(this.lastEuler.yaw);
        }
        else {
            this.recenter = { yawOffsetRad: 0 };
        }
        this.host.logger?.info?.('[phone-vr] view recentered');
        this.emit();
    }
    /** Call from the host render loop when mode === 'imu_stereo'. Returns true if stereo rendered. */
    renderFrame() {
        if (this.mode !== 'imu_stereo' || !this.stereo)
            return false;
        const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
        if (this.lastChangeAtMs > 0 && isOrientationStalled({ lastChangeAtMs: this.lastChangeAtMs, nowMs: now })) {
            if (!this.trackingStalled) {
                this.trackingStalled = true;
                this.errorCode = 'tracking_stalled';
                this.emit();
            }
        }
        this.stereo.render(this.host.scene, this.host.camera);
        return true;
    }
    /** Call on canvas resize while VR is active. */
    resize(width, height) {
        this.stereo?.setSize(width, height);
    }
    dispose() {
        if (this.disposed)
            return;
        this.disposed = true;
        void this.exitInternal(true);
    }
    async exitInternal(endXr) {
        this.detachOrientation();
        if (this.stereo) {
            this.stereo.dispose();
            this.stereo = null;
        }
        if (endXr && this.xrSession) {
            const session = this.xrSession;
            this.xrSession = null;
            await stopImmersiveVrSession(session, this.host.renderer);
        }
        else {
            this.xrSession = null;
        }
        this.host.camera.fov = this.savedFov;
        this.host.camera.updateProjectionMatrix();
        this.host.setOrbitEnabled?.(true);
        this.host.setPointerLookEnabled?.(true);
        this.host.setLabelsVisible?.(true);
        this.shellHooks.unlockOrientation?.();
        this.mode = 'flat';
        this.trackingStalled = false;
        if (this.errorCode === 'tracking_stalled')
            this.errorCode = null;
        this.host.logger?.info?.('[phone-vr] exited');
        this.emit();
        return this.getStatus();
    }
    async startImuStereo() {
        const renderer = this.host.renderer;
        if (!renderer) {
            const err = new Error(phoneVrErrorMessage('no_render_context'));
            err.code = 'no_render_context';
            throw err;
        }
        if (!hasOrientationApi()) {
            const err = new Error(phoneVrErrorMessage('no_gyroscope'));
            err.code = 'no_gyroscope';
            throw err;
        }
        const perm = await requestMotionPermission();
        if (perm === 'denied') {
            const err = new Error(phoneVrErrorMessage('motion_permission_denied'));
            err.code = 'motion_permission_denied';
            throw err;
        }
        const viewer = resolveActiveViewer(this.settings);
        this.savedFov = this.host.camera.fov;
        this.host.camera.fov = viewer.fovDeg;
        this.host.camera.updateProjectionMatrix();
        this.stereo = new PhoneVrStereoRenderer(renderer, {
            ipdM: viewer.ipdM,
            distortion: viewer.distortion,
            distortionScale: 1,
        });
        const canvas = renderer.domElement;
        this.stereo.setSize(canvas.clientWidth || canvas.width, canvas.clientHeight || canvas.height);
        this.host.setOrbitEnabled?.(false);
        this.host.setPointerLookEnabled?.(false);
        this.host.setLabelsVisible?.(false);
        this.lastChangeAtMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
        this.attachOrientation();
        this.mode = 'imu_stereo';
        this.host.logger?.info?.('[phone-vr] entered IMU stereo', viewer.profile.id);
    }
    applyViewerToStereo() {
        if (!this.stereo)
            return;
        const viewer = resolveActiveViewer(this.settings);
        this.stereo.setEyeSeparation(viewer.ipdM);
        this.stereo.setDistortion(viewer.distortion, 1);
        if (this.mode === 'imu_stereo') {
            this.host.camera.fov = viewer.fovDeg;
            this.host.camera.updateProjectionMatrix();
        }
    }
    attachOrientation() {
        this.detachOrientation();
        this.onOrientation = (ev) => {
            const euler = orientationEulerRad({
                alpha: ev.alpha,
                beta: ev.beta,
                gamma: ev.gamma,
                screenAngleDeg: screenAngleDeg(),
            });
            if (!euler)
                return;
            const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
            if (this.lastEuler && orientationDeltaSignificant(this.lastEuler, euler)) {
                this.lastChangeAtMs = now;
                if (this.trackingStalled) {
                    this.trackingStalled = false;
                    if (this.errorCode === 'tracking_stalled')
                        this.errorCode = null;
                    this.emit();
                }
            }
            else if (!this.lastEuler) {
                this.lastChangeAtMs = now;
                this.recenter = recenterYaw(euler.yaw);
            }
            this.lastEuler = euler;
            const yaw = applyYawRecenter(euler.yaw, this.recenter);
            const pitch = euler.pitch;
            // Keep camera world position; replace orientation from head pose.
            const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ'));
            this.host.camera.quaternion.copy(q);
        };
        window.addEventListener('deviceorientation', this.onOrientation, true);
    }
    detachOrientation() {
        if (this.onOrientation) {
            window.removeEventListener('deviceorientation', this.onOrientation, true);
            this.onOrientation = null;
        }
    }
    statusMessage() {
        if (this.errorCode === 'tracking_stalled')
            return phoneVrErrorMessage('tracking_stalled');
        if (this.mode === 'webxr')
            return 'WebXR session active.';
        if (this.mode === 'imu_stereo') {
            return this.errorCode === 'webxr_unavailable'
                ? vrSupportMessage('imu_fallback')
                : 'Phone VR stereo active (gyroscope).';
        }
        return vrSupportMessage(this.support);
    }
    emit() {
        this.host.onStatus?.(this.getStatus());
    }
}
//# sourceMappingURL=phone-vr-controller.js.map