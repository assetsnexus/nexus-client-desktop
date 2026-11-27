/**
 * WebXR immersive-vr session helpers — same rails as portal play-webxr / play-vr-config.
 * Framework-agnostic (no three / Vue). Phone stereo falls back when immersive-vr is unavailable.
 */
export type VrReferenceSpaceId = 'local-floor' | 'local';
export type ImmersiveVrSessionInit = {
    referenceSpace: VrReferenceSpaceId;
    optionalFeatures: string[];
};
export type XrLikeNavigator = {
    xr?: {
        isSessionSupported?: (mode: string) => Promise<boolean>;
        requestSession?: (mode: string, init?: object) => Promise<XrSessionLike>;
    };
} | null | undefined;
export type XrSessionLike = {
    end?: () => Promise<void>;
    addEventListener?: (type: string, listener: (...args: unknown[]) => void) => void;
};
export type XrRendererLike = {
    xr?: {
        enabled?: boolean;
        setReferenceSpaceType?: (type: string) => void;
        setSession?: (session: XrSessionLike | null) => void | Promise<void>;
    };
};
export declare function normalizeVrReferenceSpace(value: unknown): VrReferenceSpaceId;
/**
 * Options passed to XRSession request + three's reference space.
 * Standing needs the local-floor optional feature. Seated uses the required local space.
 */
export declare function immersiveVrSessionInit(referenceSpace?: unknown): ImmersiveVrSessionInit;
/** Session-start guard: true only when immersive-vr is supported. */
export declare function canStartImmersiveVr(nav?: XrLikeNavigator): Promise<boolean>;
export type StartImmersiveVrOpts = {
    navigator?: XrLikeNavigator;
    referenceSpace?: unknown;
};
export declare function startImmersiveVrSession(renderer: XrRendererLike | null | undefined, opts?: StartImmersiveVrOpts): Promise<XrSessionLike>;
export declare function stopImmersiveVrSession(session: XrSessionLike | null | undefined, renderer: XrRendererLike | null | undefined): Promise<void>;
export type VrSupportStatus = 'checking' | 'ready' | 'insecure' | 'unavailable' | 'imu_fallback';
export declare function vrSupportMessage(status: VrSupportStatus): string;
export type PhoneVrErrorCode = 'insecure_context' | 'motion_permission_denied' | 'no_gyroscope' | 'webxr_unavailable' | 'stereo_failed' | 'tracking_stalled'
/** The window never acquired a WebGL context, so stereo/immersive VR has no renderer. */
 | 'no_render_context';
export declare function phoneVrErrorMessage(code: PhoneVrErrorCode): string;
//# sourceMappingURL=webxr-session.d.ts.map