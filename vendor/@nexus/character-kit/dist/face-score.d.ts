/**
 * Face-name typos / VRM0 names. Do not alias gesture tokens here
 * (`lough` / `laugh` are body clips — see GESTURE_TOKEN_ALIASES).
 */
export declare const FACE_NAME_ALIASES: Record<string, string>;
export interface FaceLayer {
    name: string;
    /** 0..1 blend weight */
    weight: number;
}
/** `30` → 0.30 (percent). `0.3` stays 0.3. `30%` → 0.30. */
export declare function parseFaceScore(raw: string | number | undefined | null): number;
/** Tool/tag intensities: values > 1 are treated as 0–100 percent. */
export declare function normalizeFaceWeight(n: number): number;
export declare function aliasFaceName(raw: string): string;
/**
 * `angry=30` or `angry=30+surprised=10` or `angry`.
 * `+` layers extra shapes on the same beat (comma is the tag-chain separator).
 */
export declare function parseFaceLayers(spec: string): FaceLayer[];
export interface GestureFaceToken {
    gesture: string;
    layers: FaceLayer[];
}
/** `wave|angry=30` / `lough|happy=30`. */
export declare function parseGestureFaceToken(token: string): GestureFaceToken | null;
export declare const FACE_FADE_IN_MS = 220;
export declare const FACE_FADE_REST_MS = 480;
export declare const FACE_FADE_MOOD_MS = 360;
//# sourceMappingURL=face-score.d.ts.map