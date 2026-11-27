import type { LoadedGestureInfo } from './types.ts';
/**
 * The gesture catalog the companion UI exposes — the single source of truth for
 * "which gestures must work".
 *
 * Before this list existed the catalog lived only in the procedural builder and
 * the UI, so a rename/removal (`v_sign_short` → `vsign_short`) silently broke a
 * button: `playGesture` logged "unknown gesture" and the avatar froze. The
 * coverage test (`gesture-catalog.test.ts`) asserts every entry here resolves to
 * a real, loadable clip with the declared layer + duration, so drift fails CI
 * instead of shipping a dead button.
 *
 * `layer`:
 * - `overlay` — additive upper-body mask; must blend over the base loop and
 *   release the bones afterwards.
 * - `body` — drives the whole body; must drive and return to the base pose.
 * - `loop` — continuous; must be cancellable (never leaves the pose stuck).
 */
export interface GestureCatalogEntry {
    id: string;
    /** UI grouping: `overlay` | `body` | `loop` (loops are also body clips). */
    layer: 'overlay' | 'body' | 'loop';
    /** Looping clips have no fixed length. */
    loop: boolean;
    /** Wall-clock one-shot length in ms (after the per-id timeScale). */
    durationMs: number | null;
}
/**
 * Every gesture in the product catalog, in the order the UI groups them.
 * Kept hand-written on purpose: it is the independent expectation the tests
 * check the runtime against.
 */
export declare const GESTURE_CATALOG: readonly GestureCatalogEntry[];
/** The declared layer of a loaded clip, derived from its loop + overlay flags. */
export declare function catalogLayer(loop: boolean, overlay: boolean): 'overlay' | 'body' | 'loop';
/**
 * Check one loaded clip against its catalog expectation. Returns a list of
 * human-readable mismatches (empty when the clip matches).
 */
export declare function diffCatalogEntry(expected: GestureCatalogEntry, actual: Pick<LoadedGestureInfo, 'id' | 'loop' | 'overlay' | 'durationMs'>): string[];
//# sourceMappingURL=gesture-catalog.d.ts.map