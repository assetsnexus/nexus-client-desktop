/**
 * Motion-feed row shaping.
 *
 * Ported from the oc-controller reference project's `lib/motionFeedRows.ts`
 * (same `CharacterActionEvent` source). Pure, dependency-free — the React panel
 * only renders what this returns.
 *
 * @module motion-feed-rows
 */
import type { CharacterActionEvent } from '@nexus/character-kit';
export type MotionFeedGroup = {
    key: string;
    groupId?: number;
    agent?: string;
    events: CharacterActionEvent[];
};
export type MotionFeedSeriesRow = {
    kind: 'series';
    key: string;
    groupId: number;
    count: number;
    source: CharacterActionEvent['source'];
    detail?: string;
};
export type MotionFeedEventRow = {
    kind: 'event';
    key: string;
    event: CharacterActionEvent;
    /** Display order within a series (1-based, chronological). */
    step?: number;
    total?: number;
    chain?: 'first' | 'mid' | 'last';
};
export type MotionFeedRow = MotionFeedSeriesRow | MotionFeedEventRow;
export declare function agentKey(agent?: string): string;
/** Cluster consecutive same-groupId events from the same agent. Input is newest-first. */
export declare function groupMotionFeedEvents(events: CharacterActionEvent[]): MotionFeedGroup[];
/**
 * Flatten groups into one table: a series banner row plus chronological steps,
 * otherwise a single event row. Preserves newest-first group order.
 */
export declare function flattenMotionFeedRows(groups: MotionFeedGroup[]): MotionFeedRow[];
//# sourceMappingURL=motion-feed-rows.d.ts.map