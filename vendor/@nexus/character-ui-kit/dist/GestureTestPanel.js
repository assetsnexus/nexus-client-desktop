import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from 'react';
import { formatClipDuration } from '@nexus/character-kit';
function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
        if (signal.aborted) {
            reject(new DOMException('aborted', 'AbortError'));
            return;
        }
        const t = window.setTimeout(resolve, ms);
        const onAbort = () => {
            window.clearTimeout(t);
            reject(new DOMException('aborted', 'AbortError'));
        };
        signal.addEventListener('abort', onAbort, { once: true });
    });
}
/**
 * Catalogue of every loaded clip — play one or run all one-shots in sequence.
 *
 * Ported from the reference `GestureTestPopup`, docked instead of draggable.
 */
export function GestureTestPanel({ open, getCatalog, playingId = null, onPlay, onClose, }) {
    const [catalog, setCatalog] = useState([]);
    const [query, setQuery] = useState('');
    const [loop, setLoop] = useState(false);
    const [runningAll, setRunningAll] = useState(false);
    const [queueId, setQueueId] = useState(null);
    const abortRef = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const tick = () => setCatalog(getCatalog());
        tick();
        const id = window.setInterval(tick, 800);
        return () => window.clearInterval(id);
    }, [open, getCatalog]);
    useEffect(() => {
        if (open)
            return;
        abortRef.current?.abort();
        abortRef.current = null;
        setRunningAll(false);
        setQueueId(null);
    }, [open]);
    useEffect(() => () => abortRef.current?.abort(), []);
    const rows = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q)
            return catalog;
        return catalog.filter((g) => g.id.toLowerCase().includes(q) || (g.description || '').toLowerCase().includes(q));
    }, [catalog, query]);
    const oneshots = useMemo(() => rows.filter((g) => !g.loop), [rows]);
    async function playAll() {
        abortRef.current?.abort();
        const ac = new AbortController();
        abortRef.current = ac;
        setRunningAll(true);
        try {
            for (const g of oneshots) {
                if (ac.signal.aborted)
                    return;
                setQueueId(g.id);
                onPlay(g.id, false);
                const waitMs = Math.max(400, (g.durationMs ?? 1200) + 180);
                await sleep(waitMs, ac.signal);
            }
        }
        catch (err) {
            if (!(err instanceof DOMException && err.name === 'AbortError'))
                throw err;
        }
        finally {
            if (abortRef.current === ac) {
                abortRef.current = null;
                setRunningAll(false);
                setQueueId(null);
            }
        }
    }
    function stopAll() {
        abortRef.current?.abort();
        abortRef.current = null;
        setRunningAll(false);
        setQueueId(null);
    }
    if (!open)
        return null;
    const activeId = queueId || playingId;
    return (_jsxs("div", { className: "motion-debug-popup gesture-test-popup", role: "dialog", "aria-label": "Gesture tester", "data-ack-ignore": "", children: [_jsxs("div", { className: "motion-debug-head", children: [_jsxs("div", { children: [_jsx("strong", { children: "Gesture tester" }), _jsxs("p", { className: "muted", children: [catalog.length, " loaded", oneshots.length !== catalog.length ? ` · ${oneshots.length} one-shots` : '', runningAll ? ' · playing all' : ''] })] }), _jsxs("div", { className: "motion-debug-head-actions", children: [runningAll ? (_jsx("button", { type: "button", className: "secondary", onClick: stopAll, children: "Stop" })) : (_jsx("button", { type: "button", className: "secondary", disabled: !oneshots.length, onClick: () => void playAll(), children: "Play all" })), _jsx("button", { type: "button", className: "secondary", onClick: onClose, children: "Close" })] })] }), _jsxs("div", { className: "gesture-test-toolbar", children: [_jsx("input", { type: "search", value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Filter clips", "aria-label": "Filter gestures" }), _jsxs("label", { className: "chat-avatar-toggle", children: [_jsx("input", { type: "checkbox", checked: loop, onChange: (e) => setLoop(e.target.checked) }), "Loop"] })] }), rows.length === 0 ? (_jsx("p", { className: "muted motion-debug-empty", children: catalog.length === 0
                    ? 'No clips yet — wait for the VRM / gesture pack.'
                    : 'No clips match that filter.' })) : (_jsx("div", { className: "motion-debug-table-wrap", children: _jsxs("table", { className: "motion-debug-table", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", {}), _jsx("th", { children: "Clip" }), _jsx("th", { children: "Duration" }), _jsx("th", { children: "Kind" })] }) }), _jsx("tbody", { children: rows.map((g) => {
                                const kind = g.loop ? 'loop' : g.overlay ? 'overlay' : 'body';
                                const active = activeId === g.id;
                                return (_jsxs("tr", { className: active ? 'status-playing' : undefined, "data-status": active ? 'playing' : undefined, children: [_jsx("td", { children: _jsx("button", { type: "button", className: "secondary gesture-test-play", disabled: runningAll, onClick: () => onPlay(g.id, loop), children: "Play" }) }), _jsx("td", { title: g.description || g.id, children: g.id }), _jsx("td", { className: "muted", children: formatClipDuration(g.durationMs, g.loop) }), _jsx("td", { className: "muted", children: kind })] }, g.id));
                            }) })] }) }))] }));
}
//# sourceMappingURL=GestureTestPanel.js.map