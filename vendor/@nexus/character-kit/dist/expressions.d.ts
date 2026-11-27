export type ExpressionKind = 'emotion' | 'viseme' | 'blink' | 'look' | 'custom';
export interface ExpressionInfo {
    name: string;
    kind: ExpressionKind;
    binary: boolean;
    /** Current blendshape weight 0..1 */
    weight: number;
}
/** Canonical VRM1 presets plus common VRM0 group names. */
export declare const EMOTION_ALIASES: Record<string, string>;
export declare function classifyExpressionName(name: string): ExpressionKind;
/**
 * Map an LLM/user emotion id onto a name that exists on this VRM.
 * Handles VRM0 Joy/Fun/Sorrow vs VRM1 happy/relaxed/sad.
 */
export declare function resolveEmotionExpression(requested: string, available: readonly string[]): string | null;
export declare function groupExpressionNames(infos: readonly ExpressionInfo[]): {
    emotion: string[];
    viseme: string[];
    blink: string[];
    look: string[];
    custom: string[];
};
//# sourceMappingURL=expressions.d.ts.map