import type { ChatCompletionTool } from './types.js';
/**
 * OpenAI-compatible tool definitions executed in the browser via CharacterController
 * + AnimationDirector. Hermes server-agent mode ignores these — use an OpenAI-compatible
 * tools provider (e.g. OpenRouter) for real tool_calls.
 */
export declare const CHARACTER_TOOL_DEFINITIONS: ChatCompletionTool[];
/** Ground locomotion + teleport (registered on Hermes with character tools). */
export declare const CHARACTER_LOCOMOTION_TOOL_DEFINITIONS: ChatCompletionTool[];
/** Scene catalog tools — prefix scene_ (not character_). */
export declare const SCENE_TOOL_DEFINITIONS: ChatCompletionTool[];
/** Aliases accepted inbound — short names, dotted character.*, extras. */
export declare const CHARACTER_TOOL_ALIASES: Record<string, string>;
export declare const CHARACTER_IMMEDIATE_TOOLS: Set<string>;
export declare const CHARACTER_DEFERRED_TOOLS: Set<string>;
/**
 * Map any inbound name (character_play_gesture, character.play_gesture, play_gesture)
 * onto the canonical character_* / scene_* name. Unknown names pass through unchanged.
 */
export declare function resolveCharacterToolName(name: string): string;
export declare function isCharacterSkillTool(name: string): boolean;
export declare function isImmediateCharacterTool(name: string): boolean;
export declare function isDeferredCharacterTool(name: string): boolean;
//# sourceMappingURL=tools.d.ts.map