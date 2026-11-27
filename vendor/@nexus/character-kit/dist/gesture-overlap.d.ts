import type { CharacterActionSource } from './action-feed.js';
/**
 * Bones that make a clip own the stance: keying any of them means the clip
 * replaces the body instead of stacking as a head/arm overlay. The spine/chest
 * chain counts because a torso gesture (turn, stretch, startle) is a body
 * performance, not a mask — and the procedural builder classifies with the same
 * set, so the effective routing matches the catalog's declared layer.
 */
export declare const STANCE_BONE_TOKENS: ReadonlySet<string>;
/** True when `tokens` (canonical bone tokens) include a stance-owning bone. */
export declare function keysStanceBones(tokens: readonly string[]): boolean;
/** Mixer outcome when a gesture is requested while others are already playing. */
export type GestureOverlapKind = 'play' | 'merge' | 'skip' | 'queue';
export type GesturePlayResult = 'played' | 'merged' | 'queued' | 'skipped';
export declare const MAX_GESTURE_QUEUE = 4;
export interface GestureOccupancyClip {
    tracks: Array<{
        name: string;
    }>;
}
export interface PlayingGestureSpec {
    id: string;
    source: CharacterActionSource;
    overlay: boolean;
    occupied: string[];
    loop?: boolean;
}
/**
 * Canonical comparison token for a track target. Maps VRMA `Normalized_Head`,
 * procedural `head` and VRoid `Normalized_J_Bip_C_Head` onto the same token so
 * overlay/body classification and occupancy agree across clip sources.
 */
export declare function normalizeTrackTarget(trackName: string): string;
export declare function trackOccupancy(clip: GestureOccupancyClip): string[];
export declare function occupancyConflicts(a: readonly string[], b: readonly string[]): boolean;
export declare function clipIsOverlay(occupied: readonly string[]): boolean;
export declare function logicalGestureId(id: string): string;
export declare function sameLogicalMotion(a: string, b: string): boolean;
export declare function shouldDropQueued(incomingId: string, queued: ReadonlyArray<{
    id: string;
}>): boolean;
/**
 * Never interrupt. Merge non-overlapping overlays; skip same motion or same
 * source when they cannot stack; otherwise FIFO-queue. Looping clips cannot
 * be chained after, so those skip instead of queue forever.
 */
export declare function decideGestureOverlap(incoming: PlayingGestureSpec, playing: readonly PlayingGestureSpec[]): GestureOverlapKind;
//# sourceMappingURL=gesture-overlap.d.ts.map