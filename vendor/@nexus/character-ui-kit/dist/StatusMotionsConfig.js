import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { STATUS_MOTION_GESTURE_CHOICES, STATUS_MOTION_STATES, motionsForState, } from './agent-status-gestures.js';
/**
 * Status-motions editor: which clips rotate while the agent is thinking /
 * writing / etc. Ported from the reference `StatusMotionsConfig`.
 */
export function StatusMotionsConfig({ motions, onChange }) {
    function patch(state, next) {
        const current = motionsForState(state, motions);
        onChange({
            ...motions,
            [state]: {
                gestures: next.gestures ?? current.gestures,
                intervalMs: next.intervalMs ?? current.intervalMs,
            },
        });
    }
    function toggleGesture(state, id, checked) {
        const current = motionsForState(state, motions).gestures;
        const gestures = checked ? [...new Set([...current, id])] : current.filter((g) => g !== id);
        patch(state, { gestures: gestures.length ? gestures : current.slice(0, 1) });
    }
    return (_jsxs("div", { className: "status-motions-config", children: [_jsx("strong", { className: "muted", children: "Status motions" }), _jsx("p", { className: "muted status-motions-hint", children: "Played while the agent is thinking or writing. Several clips rotate at random if the wait is long." }), STATUS_MOTION_STATES.map((state) => {
                const cfg = motionsForState(state, motions);
                return (_jsxs("fieldset", { className: "status-motions-state", children: [_jsx("legend", { children: state }), _jsx("div", { className: "status-motions-chips", children: STATUS_MOTION_GESTURE_CHOICES.map((id) => (_jsxs("label", { className: "chat-avatar-toggle", children: [_jsx("input", { type: "checkbox", checked: cfg.gestures.includes(id), onChange: (e) => toggleGesture(state, id, e.target.checked) }), id] }, id))) }), _jsxs("label", { children: ["Rotate every (ms)", _jsx("input", { type: "number", min: 1200, max: 20000, step: 100, value: cfg.intervalMs, onChange: (e) => patch(state, { intervalMs: Number(e.target.value) || cfg.intervalMs }) })] })] }, state));
            })] }));
}
//# sourceMappingURL=StatusMotionsConfig.js.map