import { resolveCharacterToolName } from './tools.js';
const SEQUENCE_OP_MAP = {
    play_gesture: 'play_gesture',
    set_emotion: 'set_emotion',
    set_expression: 'set_expression',
    set_mood: 'set_mood',
    look_at: 'look_at',
    wait: 'wait',
    walk: 'walk',
    turn: 'turn',
    jump: 'jump',
    teleport: 'teleport',
    character_play_gesture: 'play_gesture',
    character_set_emotion: 'set_emotion',
    character_set_expression: 'set_expression',
    character_set_mood: 'set_mood',
    character_set_clothes: 'set_clothes',
    set_clothes: 'set_clothes',
    character_look_at: 'look_at',
    character_wait: 'wait',
    character_walk: 'walk',
    character_walk_to: 'walk',
    character_turn: 'turn',
    character_jump: 'jump',
    character_teleport: 'teleport',
    character_approach: 'approach',
    approach: 'approach',
    character_turn_to: 'turn_to',
    turn_to: 'turn_to',
    turnto: 'turn_to',
};
export function resolveSequenceOp(op) {
    const n = resolveCharacterToolName(op);
    return SEQUENCE_OP_MAP[op] ?? SEQUENCE_OP_MAP[n] ?? null;
}
//# sourceMappingURL=sequence.js.map