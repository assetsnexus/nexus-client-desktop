import { type SequenceStep } from './sequence.js';
export declare const ACTION_FEED_MAX = 120;
/**
 * Who/what triggered the motion.
 * Legacy: tool/tag ≈ agent, auto ≈ routine.
 */
export type CharacterActionSource = 'agent' | 'routine' | 'user' | 'tool' | 'tag' | 'auto' | 'cancel';
/** Lifecycle of a tracked motion / wait / cancel row. */
export type CharacterActionStatus = 'pending' | 'playing' | 'done' | 'canceled' | 'discarded';
export interface CharacterActionEvent {
    id: number;
    at: number;
    /** Milliseconds since the previous recorded action (0 for the first). */
    dtMs: number;
    /** Short verb: gesture, emotion, mood, look, wait, clothes, face, cancel, orbit… */
    op: string;
    /** Compact payload, e.g. `nod · loop` */
    label: string;
    source: CharacterActionSource;
    /** Extra source hint: click, zoom, orbit, walk, config, status, micro, annotation… */
    detail?: string;
    status: CharacterActionStatus;
    /** Tool-call / sequence chain id — UI groups rows with the same id. */
    groupId?: number;
    /** True when this event patches an existing id (status / label update). */
    update?: boolean;
    /** Occupant / agent slug when more than one avatar shares the feed. */
    agent?: string;
    /** Scene object id or @participant the motion is aimed at. */
    target?: string;
    /** One-shot clip / wait length. Omitted for looping or untimed ops. */
    durationMs?: number;
    /** Wall clock when the row left playing (done / canceled / discarded). */
    endedAt?: number;
}
export declare function actionEventKey(ev: Pick<CharacterActionEvent, 'id' | 'agent'>): string;
export type CharacterActionListener = (ev: CharacterActionEvent) => void;
/** Human-readable source column: `agent`, `routine`, `user · zoom`, … */
export declare function formatActionSource(source: CharacterActionSource, detail?: string): string;
export declare function formatActionStatus(status: CharacterActionStatus): string;
/** Merge a feed event into a list (newest-first), upserting by id. */
export declare function upsertActionEvent(events: CharacterActionEvent[], next: CharacterActionEvent, max?: number): CharacterActionEvent[];
export declare function formatActionDelta(dtMs: number): string;
export declare function summarizeSequenceStep(step: SequenceStep): {
    op: string;
    label: string;
    detail?: string;
} | null;
export declare function summarizeToolCall(name: string, args?: Record<string, unknown>): {
    op: string;
    label: string;
    detail?: string;
} | null;
//# sourceMappingURL=action-feed.d.ts.map