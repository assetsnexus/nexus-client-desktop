/**
 * Agent status → ambient mood + status motion map.
 *
 * Ported from the oc-controller reference project's `lib/agentStatusGestures.ts`.
 * Framework-free so both the React hook and any headless host can use it.
 *
 * @module agent-status-gestures
 */
/** Map Hermes / CLI agent status labels to SceneRoom mood + optional gesture id. */
export type AgentLiveStatus = {
    state: string;
    emoji?: string;
    label?: string;
    authorSlug?: string;
};
export type StatusMotionConfig = {
    gestures: string[];
    intervalMs: number;
};
export type StatusMotionMap = Record<string, StatusMotionConfig>;
/** Default clips played while the agent stays in a live status (thinking/writing/…). */
export declare const DEFAULT_STATUS_MOTIONS: StatusMotionMap;
/**
 * Collapse high-churn agent statuses into a stable motion phase.
 * tool_progress often flips running↔planning↔reading every few hundred ms.
 */
export declare function coalesceAgentStatusPhase(state: string): string;
export declare const STATUS_MOTION_STATES: readonly ["thinking", "writing", "reasoning", "running"];
export type StatusMotionState = (typeof STATUS_MOTION_STATES)[number];
export declare const STATUS_MOTION_GESTURE_CHOICES: readonly ["think", "look_around", "nod", "nod_soft", "weight_shift", "stretch", "wave", "clap"];
export declare function statusEmoji(state: string, fallback?: string): string;
export declare function statusMood(state: string): string;
/**
 * Plan §P6c — the mood to show when a status motion ENDS.
 *
 * `STATUS_MOOD.done = 'neutral'` is right when nothing else is driving the
 * avatar, but it silently clobbers a live emotion `presenceMood`: an agent that
 * was `worried` about a cooling promise snapped back to `neutral` the moment its
 * thinking beat finished. Prefer the live emotion mood, then the profile
 * default, and only fall back to the status map.
 */
export declare function statusMoodAfterMotion(state: string, opts?: {
    emotionMood?: string | null;
    defaultMood?: string | null;
}): string;
export declare function statusGesture(state: string): string | null;
export declare function isLiveAgentState(state: string | undefined | null): boolean;
export declare function formatStatusChip(status: AgentLiveStatus): string;
export declare function defaultMotionsForState(state: string): StatusMotionConfig;
/** Merge `presence.settings.status_motions` with defaults. */
export declare function parseStatusMotions(settings?: Record<string, unknown> | null): StatusMotionMap;
export declare function serializeStatusMotions(motions: StatusMotionMap): Record<string, unknown>;
export declare function motionsForState(state: string, motions: StatusMotionMap): StatusMotionConfig;
/** Random clip from the pool; avoids repeating the last id when several are configured. */
export declare function pickStatusGesture(gestures: string[], last?: string | null): string | null;
//# sourceMappingURL=agent-status-gestures.d.ts.map