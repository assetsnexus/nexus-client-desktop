/**
 * Gesture / routine configuration for the companion surface.
 *
 * A tolerant, JSON-safe view over the embodiment routine + status-motion config:
 * the agent profile may be partial, hand-edited, or absent, and the UI still
 * needs a complete, valid object to edit. Framework-free (no React, no three).
 *
 * @module gesture-routines
 */
import { type PresenceMoodId } from '@nexus/character-kit/presence-moods';
import { STATUS_MOTION_STATES, type StatusMotionMap, type StatusMotionState } from './agent-status-gestures.js';
/** One routine step: a compact inline-tag string or a structured step object. */
export type RoutineStep = string | {
    id?: string;
    mood?: string;
    waitMs?: number;
    text?: string;
};
export type RoutineName = 'greeting' | 'farewell' | 'onListen' | 'onThink';
export declare const ROUTINE_NAMES: RoutineName[];
export type GestureRoutineConfig = {
    routines: Record<RoutineName, RoutineStep[]>;
    statusMotions: StatusMotionMap;
    /** Ambient mood pools (read-only reference, surfaced for the config UI). */
    moods: Record<PresenceMoodId, {
        micro: string[];
        medium: string[];
        long: string[];
    }>;
};
/** The union of every gesture id the ambient moods can fidget with. */
export declare function moodGesturePool(moodId: PresenceMoodId): string[];
/** Every gesture id referenced anywhere in the ambient + status config. */
export declare function allConfiguredGestureIds(): string[];
/** Defaults mirror the character-kit greeting/thinking ladder when unset. */
export declare function defaultRoutineConfig(): GestureRoutineConfig;
/**
 * Parse a partial embodiment / presence settings blob into a complete config.
 * Never throws: malformed fields fall back per-field to the defaults.
 */
export declare function parseGestureRoutineConfig(settings?: Record<string, unknown> | null, embodiment?: Record<string, unknown> | null): GestureRoutineConfig;
/** Serialize back to the `settings`-shaped object an agent profile accepts. */
export declare function serializeGestureRoutineConfig(config: GestureRoutineConfig): Record<string, unknown>;
/** Update one status-motion state without mutating the input config. */
export declare function withStatusMotion(config: GestureRoutineConfig, state: StatusMotionState, next: Partial<{
    gestures: string[];
    intervalMs: number;
}>): GestureRoutineConfig;
export { STATUS_MOTION_STATES, type StatusMotionMap, type StatusMotionState };
//# sourceMappingURL=gesture-routines.d.ts.map