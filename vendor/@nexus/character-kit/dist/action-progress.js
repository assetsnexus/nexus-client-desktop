/**
 * OP-column fill for one-shot gestures / waits. Null when the op has no fixed length.
 */
export function actionTimedProgress(ev, now) {
    const dur = ev.durationMs;
    if (typeof dur !== 'number' || !Number.isFinite(dur) || dur <= 0)
        return null;
    const canceled = ev.status === 'canceled' || ev.status === 'discarded';
    if (ev.status === 'pending')
        return { ratio: 0, canceled: false };
    if (canceled) {
        const end = ev.endedAt ?? now;
        const ratio = Math.min(1, Math.max(0, (end - ev.at) / dur));
        return { ratio, canceled: true };
    }
    if (ev.status === 'done') {
        const end = ev.endedAt ?? ev.at + dur;
        const ratio = Math.min(1, Math.max(0, (end - ev.at) / dur));
        return { ratio, canceled: false };
    }
    const ratio = Math.min(1, Math.max(0, (now - ev.at) / dur));
    return { ratio, canceled: false };
}
//# sourceMappingURL=action-progress.js.map