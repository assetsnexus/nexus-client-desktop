/**
 * Agent status → ambient mood + status motion map.
 *
 * Ported from the oc-controller reference project's `lib/agentStatusGestures.ts`.
 * Framework-free so both the React hook and any headless host can use it.
 *
 * @module agent-status-gestures
 */
const STATUS_EMOJI = {
    thinking: '🤔',
    planning: '🧭',
    reading: '📖',
    reasoning: '🧠',
    writing: '✍️',
    running: '⚙️',
    done: '✅',
    cancelled: '⏹️',
};
const STATUS_MOOD = {
    thinking: 'focused',
    planning: 'curious',
    reading: 'curious',
    reasoning: 'focused',
    writing: 'focused',
    running: 'focused',
    done: 'neutral',
    cancelled: 'neutral',
};
const STATUS_GESTURE = {
    thinking: 'think',
    planning: 'think',
    reading: 'look_around',
    reasoning: 'think',
    writing: 'nod',
    running: 'nod',
    done: 'nod',
};
/** Default clips played while the agent stays in a live status (thinking/writing/…). */
export const DEFAULT_STATUS_MOTIONS = {
    thinking: { gestures: ['think', 'look_around', 'weight_shift'], intervalMs: 5500 },
    planning: { gestures: ['think', 'look_around'], intervalMs: 6000 },
    reading: { gestures: ['look_around'], intervalMs: 6000 },
    reasoning: { gestures: ['think', 'nod'], intervalMs: 5500 },
    writing: { gestures: ['nod', 'think'], intervalMs: 5000 },
    /** Tool-call / generic busy — kept calm; avoid nod spam. */
    running: { gestures: ['weight_shift', 'think'], intervalMs: 6000 },
};
/**
 * Collapse high-churn agent statuses into a stable motion phase.
 * tool_progress often flips running↔planning↔reading every few hundred ms.
 */
export function coalesceAgentStatusPhase(state) {
    const s = (state || '').trim().toLowerCase();
    if (!s)
        return 'thinking';
    if (s === 'done' || s === 'cancelled')
        return s;
    if (s === 'writing')
        return 'writing';
    if (s === 'reasoning' || s === 'thinking')
        return 'thinking';
    // planning / reading / running / tool / unknown busy → one "working" bucket
    if (s === 'planning' || s === 'reading' || s === 'running')
        return 'running';
    return 'running';
}
export const STATUS_MOTION_STATES = ['thinking', 'writing', 'reasoning', 'running'];
export const STATUS_MOTION_GESTURE_CHOICES = [
    'think',
    'look_around',
    'nod',
    'nod_soft',
    'weight_shift',
    'stretch',
    'wave',
    'clap',
];
const MIN_INTERVAL_MS = 1200;
const MAX_INTERVAL_MS = 20000;
export function statusEmoji(state, fallback) {
    return STATUS_EMOJI[state] || fallback || '💭';
}
export function statusMood(state) {
    return STATUS_MOOD[coalesceAgentStatusPhase(state)] || STATUS_MOOD[state] || 'focused';
}
/**
 * Plan §P6c — the mood to show when a status motion ENDS.
 *
 * `STATUS_MOOD.done = 'neutral'` is right when nothing else is driving the
 * avatar, but it silently clobbers a live emotion `presenceMood`: an agent that
 * was `worried` about a cooling promise snapped back to `neutral` the moment its
 * thinking beat finished. Prefer the live emotion mood, then the profile
 * default, and only fall back to the status map.
 */
export function statusMoodAfterMotion(state, opts = {}) {
    const emotion = typeof opts.emotionMood === 'string' ? opts.emotionMood.trim() : '';
    if (emotion)
        return emotion;
    const fallback = typeof opts.defaultMood === 'string' ? opts.defaultMood.trim() : '';
    if (fallback)
        return fallback;
    return statusMood(state);
}
export function statusGesture(state) {
    return STATUS_GESTURE[coalesceAgentStatusPhase(state)] || STATUS_GESTURE[state] || null;
}
export function isLiveAgentState(state) {
    return Boolean(state) && state !== 'done' && state !== 'cancelled';
}
export function formatStatusChip(status) {
    const emoji = status.emoji || statusEmoji(status.state);
    const label = status.label || status.state;
    return `${emoji} ${label}`;
}
function clampInterval(ms) {
    if (!Number.isFinite(ms))
        return 4500;
    return Math.min(MAX_INTERVAL_MS, Math.max(MIN_INTERVAL_MS, Math.round(ms)));
}
function normalizeGestures(value, fallback) {
    const raw = Array.isArray(value)
        ? value.filter((item) => typeof item === 'string' && item.trim().length > 0)
        : typeof value === 'string'
            ? value
                .split(/[,\s]+/)
                .map((item) => item.trim())
                .filter(Boolean)
            : [];
    const unique = [...new Set(raw)];
    return unique.length ? unique : fallback;
}
export function defaultMotionsForState(state) {
    const fallbackGesture = statusGesture(state);
    return (DEFAULT_STATUS_MOTIONS[state] || {
        gestures: fallbackGesture ? [fallbackGesture] : [],
        intervalMs: 4500,
    });
}
/** Merge `presence.settings.status_motions` with defaults. */
export function parseStatusMotions(settings) {
    const raw = settings?.status_motions ?? settings?.statusMotions;
    const out = {};
    for (const [state, defaults] of Object.entries(DEFAULT_STATUS_MOTIONS)) {
        out[state] = { gestures: [...defaults.gestures], intervalMs: defaults.intervalMs };
    }
    if (!raw || typeof raw !== 'object')
        return out;
    for (const [state, value] of Object.entries(raw)) {
        if (!value || typeof value !== 'object')
            continue;
        const rec = value;
        const defaults = defaultMotionsForState(state);
        const intervalRaw = rec.interval_ms ?? rec.intervalMs;
        out[state] = {
            gestures: normalizeGestures(rec.gestures, defaults.gestures),
            intervalMs: clampInterval(typeof intervalRaw === 'number' ? intervalRaw : defaults.intervalMs),
        };
    }
    return out;
}
export function serializeStatusMotions(motions) {
    const out = {};
    for (const [state, cfg] of Object.entries(motions)) {
        out[state] = { gestures: cfg.gestures, interval_ms: cfg.intervalMs };
    }
    return out;
}
export function motionsForState(state, motions) {
    return motions[state] || defaultMotionsForState(state);
}
/** Random clip from the pool; avoids repeating the last id when several are configured. */
export function pickStatusGesture(gestures, last) {
    const ids = [...new Set(gestures.map((id) => id.trim()).filter(Boolean))];
    if (!ids.length)
        return null;
    if (ids.length === 1)
        return ids[0];
    const pool = last ? ids.filter((id) => id !== last) : ids;
    const use = pool.length ? pool : ids;
    return use[Math.floor(Math.random() * use.length)];
}
//# sourceMappingURL=agent-status-gestures.js.map