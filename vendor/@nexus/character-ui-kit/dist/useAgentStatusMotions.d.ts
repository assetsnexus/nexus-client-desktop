import { type AgentLiveStatus, type StatusMotionMap } from './agent-status-gestures.js';
/**
 * Minimal playable host: the flat `CompanionHost` and the single-avatar scene
 * host both satisfy this, so the hook works on either stage without importing
 * a concrete host class.
 */
export type StatusMotionPlayableHost = {
    playGesture: (id: string, loop?: boolean, source?: string, detail?: string) => unknown;
    setMood: (mood: string, source?: string, detail?: string) => boolean;
    pausePresence?: (reason?: string) => void;
    resumePresence?: () => void;
};
/**
 * A host that may expose only part of the playable surface. Passing a loose
 * stage host (e.g. the chat façade) is safe: every optional method is guarded
 * before use, so an unsupported host is simply a no-op rather than a crash.
 */
type PlayableHost = Partial<StatusMotionPlayableHost>;
export type UseAgentStatusMotionsArgs = {
    host: PlayableHost | null;
    agentStatus?: AgentLiveStatus | null;
    motions: StatusMotionMap;
    enabled?: boolean;
    focusedSlug?: string;
    onMood?: (mood: string) => void;
    /**
     * Plan §P6c — the live emotion `presenceMood` (from `companionState`).
     * When set, leaving a live status restores THIS mood instead of the
     * hardcoded `STATUS_MOOD.done = 'neutral'`, so a `worried`/`annoyed` agent
     * does not snap back to neutral when its thinking beat ends.
     */
    emotionMood?: string | null;
    /** Plan §P6c — the profile default mood, used when no emotion mood is live. */
    defaultMood?: string | null;
};
/**
 * While the agent is thinking/writing, pause idle presence and cycle the
 * configured gestures. Coalesces planning/reading/running into one phase so
 * high-churn tool-progress events do not restart the loop every tick.
 *
 * Ported from the reference `useAgentStatusMotions` hook.
 */
export declare function useAgentStatusMotions({ host, agentStatus, motions, enabled, focusedSlug, onMood, emotionMood, defaultMood, }: UseAgentStatusMotionsArgs): void;
export {};
//# sourceMappingURL=useAgentStatusMotions.d.ts.map