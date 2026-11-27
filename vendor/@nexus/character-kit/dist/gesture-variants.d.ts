/**
 * Logical gesture ids → concrete clip ids. playGesture resolves randomly
 * among clips that are actually loaded.
 */
export declare const GESTURE_VARIANT_GROUPS: Record<string, string[]>;
/** Pick a random loaded variant for a logical id (or the id itself). */
export declare function resolveGestureVariant(id: string, available: Iterable<string>, opts?: {
    preferExact?: boolean;
}): string;
export declare function listLogicalGestureIds(): string[];
/** Default mixer timeScale for a resolved clip id. Nods play slower than 1×. */
export declare const DEFAULT_NOD_TIME_SCALE = 0.7;
export declare function defaultGestureTimeScale(id: string): number;
/**
 * Wall-clock length of a one-shot clip. Looping clips have no fixed length.
 */
export declare function clipPlaybackDurationMs(durationSec: number, opts?: {
    loop?: boolean;
    timeScale?: number;
}): number | null;
/** Compact length for catalogs: `loop`, `—`, `450ms`, `1.2s`. */
export declare function formatClipDuration(durationMs: number | null, loop?: boolean): string;
//# sourceMappingURL=gesture-variants.d.ts.map