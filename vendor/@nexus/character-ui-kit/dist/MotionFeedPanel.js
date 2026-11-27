import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { actionTimedProgress, formatActionDelta, formatActionSource, formatActionStatus, } from '@nexus/character-kit';
import { flattenMotionFeedRows, groupMotionFeedEvents } from './motion-feed-rows.js';
/**
 * Live motion feed for the 3D viewport.
 *
 * Ported from the reference `MotionDebugPopup`. Docked rather than draggable so
 * it can sit in a host-defined slot (dev panel, settings drawer, side rail).
 */
export function MotionFeedPanel({ open, events, onClose, onClear, onOpenGestureTest, }) {
    const rows = useMemo(() => flattenMotionFeedRows(groupMotionFeedEvents(events)), [events]);
    const playing = useMemo(() => events.filter((e) => e.status === 'playing'), [events]);
    const pending = useMemo(() => events.filter((e) => e.status === 'pending'), [events]);
    const liveTimed = useMemo(() => events.some((e) => e.status === 'playing' && e.durationMs && e.durationMs > 0), [events]);
    const [now, setNow] = useState(() => Date.now());
    useEffect(() => {
        if (!open)
            return;
        setNow(Date.now());
        if (!liveTimed)
            return;
        const id = window.setInterval(() => setNow(Date.now()), 50);
        return () => window.clearInterval(id);
    }, [open, liveTimed]);
    if (!open)
        return null;
    return (_jsxs("div", { className: "motion-debug-popup", role: "dialog", "aria-label": "Motion debug feed", "data-ack-ignore": "", children: [_jsxs("div", { className: "motion-debug-head", children: [_jsxs("div", { children: [_jsx("strong", { children: "Motion feed" }), _jsxs("p", { className: "muted", children: [playing.length ? `${playing.length} playing` : 'idle', pending.length ? ` · ${pending.length} pending` : '', ' · ', "groups / waits / cancels"] })] }), _jsxs("div", { className: "motion-debug-head-actions", children: [onOpenGestureTest ? (_jsx("button", { type: "button", className: "secondary", onClick: onOpenGestureTest, children: "Gestures" })) : null, _jsx("button", { type: "button", className: "secondary", disabled: !events.length, onClick: onClear, children: "Clear" }), _jsx("button", { type: "button", className: "secondary", onClick: onClose, children: "Close" })] })] }), (playing.length > 0 || pending.length > 0) && (_jsxs("div", { className: "motion-debug-live", children: [playing.map((ev) => (_jsxs("span", { className: "motion-debug-pill playing", children: ["\u25B6 ", ev.op, " ", ev.label] }, `p-${ev.id}`))), pending.map((ev) => (_jsxs("span", { className: "motion-debug-pill pending", children: ["\u2026 ", ev.op, " ", ev.label] }, `w-${ev.id}`)))] })), events.length === 0 ? (_jsx("p", { className: "muted motion-debug-empty", children: "No actions yet. Sequences show pending\u2192playing\u2192done; cancels mark discarded steps." })) : (_jsx("div", { className: "motion-debug-table-wrap", children: _jsxs("table", { className: "motion-debug-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "Source" }), _jsx("th", { children: "Status" }), _jsx("th", { children: "\u0394" }), _jsx("th", { children: "Op" }), _jsx("th", { children: "Detail" })] }) }), _jsx("tbody", { children: rows.map((row) => {
                                if (row.kind === 'series') {
                                    return (_jsx("tr", { className: "motion-debug-series", "data-group": row.groupId, children: _jsxs("td", { colSpan: 5, children: ["series #", row.groupId, " \u00B7 ", row.count, " steps", ' · ', formatActionSource(row.source, row.detail)] }) }, row.key));
                                }
                                const ev = row.event;
                                return (_jsxs("tr", { className: `status-${ev.status || 'done'}`, "data-status": ev.status || 'done', "data-chain": row.chain, "data-group": row.chain ? row.event.groupId : undefined, children: [_jsxs("td", { "data-src": ev.source, children: [row.step != null && row.total != null ? (_jsxs("span", { className: "motion-debug-step", children: [row.step, "/", row.total] })) : null, formatActionSource(ev.source, ev.detail)] }), _jsx("td", { children: _jsx("span", { className: `motion-status status-${ev.status || 'done'}`, children: formatActionStatus(ev.status || 'done') }) }), _jsx("td", { className: "muted", children: formatActionDelta(ev.dtMs) }), _jsx(MotionOpCell, { event: ev, now: now }), _jsx("td", { title: ev.label, children: ev.label })] }, row.key));
                            }) })] }) }))] }));
}
function MotionOpCell({ event, now }) {
    const timed = actionTimedProgress(event, now);
    const canceledUntimed = !timed && (event.status === 'canceled' || event.status === 'discarded');
    const fillPct = timed ? `${(timed.ratio * 100).toFixed(2)}%` : null;
    return (_jsxs("td", { className: timed || canceledUntimed ? 'motion-debug-op has-bar' : 'motion-debug-op', children: [timed ? (_jsxs("span", { className: "motion-debug-op-bar", "aria-hidden": "true", children: [_jsx("span", { className: "motion-debug-op-fill", style: { width: fillPct } }), timed.canceled ? (_jsx("span", { className: "motion-debug-op-cancel", style: { left: fillPct } })) : null] })) : canceledUntimed ? (_jsx("span", { className: "motion-debug-op-bar motion-debug-op-bar-full-cancel", "aria-hidden": "true" })) : null, _jsx("span", { className: "motion-debug-op-text", children: event.op })] }));
}
//# sourceMappingURL=MotionFeedPanel.js.map