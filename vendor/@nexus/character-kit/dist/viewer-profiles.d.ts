/**
 * Smartphone VR viewer presets + local settings persistence.
 * Distortion uses Brown–Conrady radial coeffs (k1, k2) as in Cardboard device params.
 * Sources: immersive-web/cardboard-vr-display CardboardV1/V2; Google Cardboard viewer params.
 * Self-contained for unit tests (no sibling .js imports).
 */
export type ViewerDistortion = {
    /** Brown–Conrady k1 (r² term). */
    k1: number;
    /** Brown–Conrady k2 (r⁴ term). */
    k2: number;
};
export type ViewerProfile = {
    id: string;
    label: string;
    /** Interpupillary / inter-lens distance in metres. */
    ipdM: number;
    /** Approximate monocular FOV (degrees). */
    fovDeg: number;
    distortion: ViewerDistortion;
    note?: string;
};
/** Clamp IPD to a human-usable range (metres). */
export declare const IPD_MIN_M = 0.05;
export declare const IPD_MAX_M = 0.075;
export declare const IPD_DEFAULT_M = 0.064;
export declare const PHONE_VR_STORAGE_KEY = "nexus.scene.phoneVr.v1";
export type PhoneVrSettingsV1 = {
    v: 1;
    profileId: string;
    /** Metres; overrides profile default when set. */
    ipdM: number;
    /** Multiplier on profile k1/k2 (1 = preset). */
    distortionScale: number;
    /** Last chosen reference space when WebXR path is used. */
    referenceSpace?: 'local-floor' | 'local';
};
export declare const VIEWER_PROFILES: readonly ViewerProfile[];
export declare function findViewerProfile(id: string | null | undefined): ViewerProfile;
export declare function clampIpdM(metres: number): number;
export declare function clampDistortionScale(scale: number): number;
export declare function defaultPhoneVrSettings(): PhoneVrSettingsV1;
export declare function normalizePhoneVrSettings(raw: unknown): PhoneVrSettingsV1;
/** Read settings for a scene scope (room id / "default"). */
export declare function readPhoneVrSettings(scopeKey?: string): PhoneVrSettingsV1;
export declare function writePhoneVrSettings(scopeKey: string, settings: PhoneVrSettingsV1): void;
export declare function resolveActiveViewer(settings: PhoneVrSettingsV1): {
    profile: ViewerProfile;
    ipdM: number;
    distortionScale: number;
    distortion: {
        k1: number;
        k2: number;
    };
    fovDeg: number;
};
//# sourceMappingURL=viewer-profiles.d.ts.map