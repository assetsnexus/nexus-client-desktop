import type { LookAtTarget } from './types.js';
import { type FaceLayer } from './face-score.js';
export type InlineSequenceOp = 'play_gesture' | 'set_emotion' | 'set_expression' | 'set_mood' | 'set_clothes' | 'look_at' | 'wait' | 'walk' | 'turn' | 'jump' | 'teleport' | 'approach' | 'turn_to';
export interface InlineSequenceStep {
    op: InlineSequenceOp;
    id?: string;
    emotion?: string;
    intensity?: number;
    holdMs?: number;
    name?: string;
    weight?: number;
    loop?: boolean;
    crossFade?: number;
    ms?: number;
    mood?: string;
    clothesId?: string;
    clothesIds?: string[];
    clothesUrl?: string | null;
    target?: LookAtTarget;
    turn?: boolean;
    faces?: FaceLayer[];
    fadeMs?: number;
    walkArgs?: Record<string, unknown>;
    degrees?: number;
    speed?: number;
    objectId?: string;
    sceneTarget?: string;
    approachFrom?: 'front' | 'left' | 'right' | 'back' | 'top' | 'from';
}
export interface InlineTagCatalog {
    gestures: string[];
    moods: string[];
    emotions: string[];
    expressions: string[];
    clothes?: string[];
}
export interface InlineTagBadge {
    raw: string;
    kind: 'gesture' | 'emotion' | 'mood' | 'wait' | 'look' | 'expression' | 'clothes' | 'fish' | 'chain' | 'walk' | 'turn' | 'jump' | 'teleport' | 'approach' | 'turn_to';
    placement: 'start' | 'mid' | 'end';
}
export interface ParsedInlineTags {
    displayText: string;
    ttsText: string;
    withSpeech: InlineSequenceStep[];
    afterTts: InlineSequenceStep[];
    badges: InlineTagBadge[];
    /**
     * Character face/gesture cues positioned in `ttsText` (Fish tags excluded).
     * `ttsIndex` is the character offset in `ttsText` where the cue should fire.
     */
    timedCues: TimedInlineCue[];
}
export interface TimedInlineCue {
    ttsIndex: number;
    placement: 'start' | 'mid' | 'end';
    steps: InlineSequenceStep[];
    /** True for locomotion that should run at performance start, not phoneme-timed. */
    locomotion: boolean;
}
export declare const GESTURE_TOKEN_ALIASES: Record<string, string>;
/** Fish S2 tags that must stay in TTS; stripped from chat display. */
export declare const FISH_TTS_TAGS: Set<string>;
/** Parse `forward=1,right=-0.5,speed=2` or `to=1,0.5` style walk tag values. */
/** Parse `[walk:…]` value. Meters: forward/right, or aliases backward/back/left. */
export declare function parseWalkTagValue(value: string): Record<string, unknown>;
/** Keep commas that belong to `[look:1,1.4,-0.5]` instead of treating them as chain splits. */
export declare function splitChainParts(inner: string): string[];
export declare function isFishAnnotation(inner: string): boolean;
/**
 * Parse compact [nod,2s,laugh] cues + legacy CHARACTER:{…} lines.
 * Character tags are stripped from display and TTS. Fish annotations stay in TTS.
 */
export declare function parseInlineTags(content: string, catalog: InlineTagCatalog, opts?: {
    enabled?: boolean;
}): ParsedInlineTags;
export declare function defaultInlineCatalog(): InlineTagCatalog;
//# sourceMappingURL=inline-tags.d.ts.map