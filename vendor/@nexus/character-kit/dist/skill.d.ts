import { isCharacterSkillTool, isDeferredCharacterTool, isImmediateCharacterTool, resolveCharacterToolName } from './tools.js';
import type { ChatCompletionTool } from './types.js';
/** OpenAI / Hermes / OpenClaw function-name prefix. Always `character_*`. */
export declare const CHARACTER_SKILL_PREFIX = "character";
export declare const CHARACTER_SKILL_ID = "character";
export declare function characterToolName(action: string): string;
export interface CharacterSkillCatalog {
    gestureIds: string[];
    moods: string[];
    expressions: Array<{
        name: string;
        kind: string;
    }>;
    clothes?: string[];
}
/**
 * One skill object for playground, OpenClaw, and Hermes:
 * OpenAI tool schemas + name resolver + prompt fragment.
 */
export declare const CHARACTER_SKILL: {
    readonly id: "character";
    readonly prefix: "character";
    readonly name: "character";
    readonly description: "Browser VRM companion: gestures, face, ambient moods, clothes, look-at, walk, scene objects. Client-executed OpenAI tools.";
    readonly tools: ChatCompletionTool[];
    readonly locomotionTools: ChatCompletionTool[];
    readonly sceneTools: ChatCompletionTool[];
    readonly resolveToolName: typeof resolveCharacterToolName;
    readonly isCharacterTool: typeof isCharacterSkillTool;
    readonly isImmediate: typeof isImmediateCharacterTool;
    readonly isDeferred: typeof isDeferredCharacterTool;
    readonly allTools: () => ChatCompletionTool[];
};
export declare function buildCharacterSkillPrompt(opts: {
    catalog: CharacterSkillCatalog;
    inlineTagsEnabled?: boolean;
    ttsEnabled?: boolean;
    ttsGuide?: string;
}): string;
//# sourceMappingURL=skill.d.ts.map