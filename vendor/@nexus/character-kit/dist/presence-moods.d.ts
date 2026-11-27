import type { EmotionId } from './types.js';
export type PresenceMoodId = 'neutral' | 'relaxed' | 'happy' | 'playful' | 'curious' | 'focused' | 'tired' | 'sad' | 'excited' | 'worried' | 'annoyed';
export interface PresenceMoodDef {
    id: PresenceMoodId;
    description: string;
    /** Default face while ambient (not speaking) */
    faceEmotion: EmotionId;
    faceIntensity: number;
    /** Scale ambient timing (<1 = fidget sooner) */
    tempo: number;
    /** Scale long-idle threshold (<1 = rest sooner) */
    longIdleScale: number;
    /** Standing rest-loop timeScale (tired slower, excited faster). */
    idleTimeScale: number;
    /** One-shots while the sit rest loop is active. */
    sitFidgets: string[];
    microGestures: string[];
    mediumGestures: string[];
    longGestures: string[];
}
/** Catalog the LLM can list / set; drives IdlePresenceDirector pools. */
export declare const PRESENCE_MOODS: Record<PresenceMoodId, PresenceMoodDef>;
export declare function listPresenceMoods(): PresenceMoodDef[];
/**
 * Coerce any inbound mood label (engine output, profile seed, LLM tool arg) to a
 * canonical `PresenceMoodId`, or `null` when nothing matches. Case- and
 * whitespace-tolerant; shared by the emotion engine and the character host.
 */
export declare function coercePresenceMoodId(id: string | null | undefined): PresenceMoodId | null;
export declare function resolvePresenceMood(id: string): PresenceMoodDef | null;
//# sourceMappingURL=presence-moods.d.ts.map