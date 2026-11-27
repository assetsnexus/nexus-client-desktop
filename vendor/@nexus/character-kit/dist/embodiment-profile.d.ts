/**
 * Embodiment profile (plan Part C1).
 *
 * The agent profile carries an `embodiment` block that tells the client how to
 * play a character: which VRM/gesture pack, the default ambient mood, the
 * greeting/farewell/etc. routines, per-face (public vs owner) intensity caps,
 * speaking intensity scales and a Zen / quiet preference.
 *
 * Everything here is TOLERANT: an absent / malformed profile must degrade to the
 * current behaviour, never throw. This module is framework-free (no `three`) so
 * both the React chat surface and headless hosts can parse it.
 */
import { type PresenceMoodDef, type PresenceMoodId } from './presence-moods.js';
import { type InlineSequenceStep } from './inline-tags.js';
/** Which face of the agent is looking at us. */
export type EmbodimentFace = 'public' | 'owner';
/** A routine step is either a compact inline-tag string or a structured step. */
export type EmbodimentRoutineStep = string | InlineSequenceStep;
export interface EmbodimentFaceProfileV1 {
    /** Ambient mood for this face. */
    mood?: string;
    /** Absolute cap on emotion/face weight for this face (0..1 or 0..100). */
    intensityCap?: number;
    /** Multiplier on gesture intensity (<= 0 drops gestures). */
    gestureIntensityScale?: number;
    /** Prefer face-only beats on this face (Zen public surface). */
    preferFaceOnly?: boolean;
}
export interface EmbodimentRoutinesV1 {
    greeting?: EmbodimentRoutineStep[];
    farewell?: EmbodimentRoutineStep[];
    onListen?: EmbodimentRoutineStep[];
    onThink?: EmbodimentRoutineStep[];
}
export interface EmbodimentIdleV1 {
    /** Ambient mood overrides seeded into PRESENCE_MOODS (partial per mood). */
    moodOverrides?: Record<string, Partial<PresenceMoodDef>>;
}
export interface EmbodimentSpeakingV1 {
    /** Multiplier on emotion/face weight while speaking. Default 1. */
    emotionIntensityScale?: number;
    /** Multiplier on gesture intensity while speaking. Default 1. */
    gestureIntensityScale?: number;
}
export interface EmbodimentProfileV1 {
    v?: number;
    vrmUrl?: string | null;
    vrmAssetId?: string | null;
    gestureManifestUrl?: string | null;
    defaultMood?: string | null;
    lipSyncEnabled?: boolean;
    /** character-kit expression name overrides (logical -> model name). */
    expressionMap?: Record<string, string>;
    /** Inline-tag gesture token aliases (e.g. `hi` -> `wave`). */
    gestureAliases?: Record<string, string>;
    idle?: EmbodimentIdleV1;
    routines?: EmbodimentRoutinesV1;
    speaking?: EmbodimentSpeakingV1;
    faces?: {
        public?: EmbodimentFaceProfileV1;
        owner?: EmbodimentFaceProfileV1;
    };
    zen?: {
        preferFaceOnly?: boolean;
    };
}
export declare const EMBODIMENT_SPEAKING_DEFAULTS: Required<EmbodimentSpeakingV1>;
/**
 * Parse an embodiment profile from an untrusted payload (agent profile,
 * presence doc, session payload). Returns `null` when there is nothing usable,
 * so callers can keep the current behaviour.
 */
export declare function parseEmbodimentProfile(raw: unknown): EmbodimentProfileV1 | null;
/**
 * Seed idle mood overrides into PRESENCE_MOODS. Deep-merges the provided
 * partials onto the catalog so the ambient director picks up character-specific
 * pacing without a code change. Returns the list of mood ids actually changed.
 */
export declare function seedPresenceMoodOverrides(overrides: Record<string, Partial<PresenceMoodDef>> | null | undefined): string[];
export interface ResolvedEmbodimentFace extends EmbodimentFaceProfileV1 {
    /** Normalized 0..1 cap (always set). */
    cap: number;
    /** Normalized gesture scale (always set). */
    gestureScale: number;
    preferFaceOnly: boolean;
}
/**
 * Resolve the effective face config for a viewer, applying Zen globally and the
 * built-in public-face default (public is quieter than owner unless overridden).
 */
export declare function resolveEmbodimentFace(profile: EmbodimentProfileV1 | null | undefined, face: EmbodimentFace): ResolvedEmbodimentFace;
export type EmbodimentRoutineName = keyof EmbodimentRoutinesV1;
/**
 * Apply face caps + speaking scales to parsed inline steps.
 *
 * - `emotionScale` multiplies every face weight.
 * - `cap` clamps the resulting weight.
 * - `dropGestures` (Zen / zero gesture scale) removes body ops, keeping faces.
 */
export declare function applyEmbodimentToSteps(steps: InlineSequenceStep[], opts?: {
    emotionScale?: number;
    cap?: number;
    dropGestures?: boolean;
}): InlineSequenceStep[];
/** Normalize a routine's string steps through the inline-tag parser. */
export declare function resolveEmbodimentRoutine(profile: EmbodimentProfileV1 | null | undefined, name: EmbodimentRoutineName): InlineSequenceStep[];
/** Default ambient mood for a face, falling back to the profile default. */
export declare function resolveEmbodimentMood(profile: EmbodimentProfileV1 | null | undefined, face: EmbodimentFace): PresenceMoodId | null;
/** True when the profile seeds anything meaningful for the ambient director. */
export declare function hasEmbodimentIdleOverrides(profile: EmbodimentProfileV1 | null | undefined): boolean;
/** True when the profile declares at least one routine beat. */
export declare function HAS_EMBODIMENT_ROUTINES(profile: EmbodimentProfileV1 | null | undefined): boolean;
/**
 * Rewrite compact inline-tag gesture tokens using `gestureAliases`
 * (e.g. `[hi]` -> `[wave]`, `[hi|happy=30]` -> `[wave|happy=30]`).
 *
 * Tokens are matched case-insensitively against the alias map; unknown tokens
 * pass through untouched.
 */
export declare function applyGestureAliasesToText(text: string, gestureAliases: Record<string, string> | null | undefined): string;
/** Test/reset helper: restore catalog defaults after a seeded override. */
export declare function snapshotPresenceMoods(): Record<string, PresenceMoodDef>;
export declare function restorePresenceMoods(snapshot: Record<string, PresenceMoodDef>): void;
//# sourceMappingURL=embodiment-profile.d.ts.map