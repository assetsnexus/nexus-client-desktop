import type { LookAtTarget } from './types.js';
import type { FaceLayer } from './face-score.js';
export type SequenceOp = 'play_gesture' | 'set_emotion' | 'set_expression' | 'set_mood' | 'set_clothes' | 'look_at' | 'wait' | 'walk' | 'turn' | 'jump' | 'teleport' | 'approach' | 'turn_to';
export interface SequenceStep {
    op: SequenceOp | string;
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
    /** Walk / teleport args (forward, right, objectId, …). */
    walkArgs?: Record<string, unknown>;
    degrees?: number;
    speed?: number;
    objectId?: string;
    /** Scene object id or @participant for gesture / approach / turn-to. */
    sceneTarget?: string;
    approachFrom?: 'front' | 'left' | 'right' | 'back' | 'top' | 'from';
}
export declare function resolveSequenceOp(op: string): SequenceOp | null;
//# sourceMappingURL=sequence.d.ts.map