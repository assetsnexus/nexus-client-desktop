/** Canonical VRM1 presets plus common VRM0 group names. */
export const EMOTION_ALIASES = {
    neutral: 'neutral',
    happy: 'happy',
    joy: 'happy',
    angry: 'angry',
    angy: 'angry',
    sad: 'sad',
    sorrow: 'sad',
    relaxed: 'relaxed',
    fun: 'relaxed',
    surprised: 'surprised',
    blink: 'blink',
};
const EMOTION_KEYS = new Set([
    'neutral',
    'happy',
    'angry',
    'sad',
    'relaxed',
    'surprised',
    'joy',
    'fun',
    'sorrow',
]);
const VISEME_KEYS = new Set(['aa', 'ih', 'ou', 'ee', 'oh', 'a', 'i', 'u', 'e', 'o']);
const BLINK_KEYS = new Set(['blink', 'blinkleft', 'blinkright', 'blink_l', 'blink_r']);
const LOOK_KEYS = new Set(['lookup', 'lookdown', 'lookleft', 'lookright']);
function keyOf(name) {
    return name.replace(/[\s-]/g, '_').toLowerCase();
}
export function classifyExpressionName(name) {
    const k = keyOf(name);
    if (EMOTION_KEYS.has(k))
        return 'emotion';
    if (VISEME_KEYS.has(k))
        return 'viseme';
    if (BLINK_KEYS.has(k))
        return 'blink';
    if (LOOK_KEYS.has(k))
        return 'look';
    return 'custom';
}
/**
 * Map an LLM/user emotion id onto a name that exists on this VRM.
 * Handles VRM0 Joy/Fun/Sorrow vs VRM1 happy/relaxed/sad.
 */
export function resolveEmotionExpression(requested, available) {
    const req = requested.trim();
    if (!req)
        return null;
    if (available.length === 0)
        return req;
    const byLower = new Map(available.map((n) => [n.toLowerCase(), n]));
    const lower = req.toLowerCase();
    const hit = byLower.get(lower);
    if (hit)
        return hit;
    const canonical = EMOTION_ALIASES[lower] ?? lower;
    const canonHit = byLower.get(canonical);
    if (canonHit)
        return canonHit;
    for (const [alias, canon] of Object.entries(EMOTION_ALIASES)) {
        if (canon === canonical || canon === lower || alias === lower) {
            const aliasHit = byLower.get(alias);
            if (aliasHit)
                return aliasHit;
        }
    }
    return null;
}
export function groupExpressionNames(infos) {
    const grouped = {
        emotion: [],
        viseme: [],
        blink: [],
        look: [],
        custom: [],
    };
    for (const info of infos)
        grouped[info.kind].push(info.name);
    return grouped;
}
//# sourceMappingURL=expressions.js.map