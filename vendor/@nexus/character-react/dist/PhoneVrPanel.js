import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from 'react';
import { VIEWER_PROFILES, IPD_MIN_M, IPD_MAX_M, readPhoneVrSettings, writePhoneVrSettings, normalizePhoneVrSettings, } from '@nexus/character-kit';
const panelStyle = {
    display: 'grid',
    gap: 8,
    padding: 10,
    fontSize: 13,
    background: 'rgba(18, 23, 28, 0.92)',
    color: '#e8eef4',
    borderRadius: 8,
    maxWidth: 360,
};
const btnStyle = {
    padding: '8px 12px',
    borderRadius: 6,
    border: '1px solid #3a4654',
    background: '#1c2430',
    color: '#e8eef4',
    cursor: 'pointer',
};
/**
 * Smartphone VR glasses controls for SceneRoom (Cardboard-class viewers).
 * Enter → landscape stereo + head tracking; config persists in localStorage.
 */
export function PhoneVrPanel({ room, scopeKey = 'default', onShellRequest, className, style, }) {
    const [status, setStatus] = useState(null);
    const [settings, setSettings] = useState(() => readPhoneVrSettings(scopeKey));
    const [busy, setBusy] = useState(false);
    const [configOpen, setConfigOpen] = useState(false);
    const [holdExitMs, setHoldExitMs] = useState(0);
    const [holdingExit, setHoldingExit] = useState(false);
    useEffect(() => {
        if (!room)
            return;
        const vr = room.getPhoneVr();
        vr.updateSettings(settings);
        vr.setShellHooks({
            lockLandscape: () => {
                try {
                    const o = screen.orientation;
                    void o.lock?.('landscape')?.catch(() => undefined);
                }
                catch {
                    /* ignore */
                }
                onShellRequest?.('lockLandscape');
            },
            unlockOrientation: () => {
                try {
                    screen.orientation?.unlock?.();
                }
                catch {
                    /* ignore */
                }
                onShellRequest?.('unlockOrientation');
            },
        });
        void vr.probeSupport().then(setStatus);
        const id = window.setInterval(() => setStatus(vr.getStatus()), 500);
        return () => window.clearInterval(id);
    }, [room, scopeKey, onShellRequest, settings]);
    const persist = useCallback((next) => {
        const normalized = normalizePhoneVrSettings(next);
        setSettings(normalized);
        writePhoneVrSettings(scopeKey, normalized);
        room?.getPhoneVr().updateSettings(normalized);
    }, [room, scopeKey]);
    const enter = useCallback(async () => {
        if (!room || busy)
            return;
        setBusy(true);
        try {
            const s = await room.enterPhoneVr();
            setStatus(s);
        }
        finally {
            setBusy(false);
        }
    }, [room, busy]);
    const exit = useCallback(async () => {
        if (!room || busy)
            return;
        setBusy(true);
        try {
            const s = await room.exitPhoneVr();
            setStatus(s);
            setHoldExitMs(0);
            setHoldingExit(false);
        }
        finally {
            setBusy(false);
        }
    }, [room, busy]);
    // Hold corner ~1.2s to exit when HUD is hard to see in the viewer.
    useEffect(() => {
        if (!holdingExit)
            return;
        const id = window.setInterval(() => {
            setHoldExitMs((t) => {
                const next = t + 100;
                if (next >= 1200) {
                    void exit();
                    return 0;
                }
                return next;
            });
        }, 100);
        return () => window.clearInterval(id);
    }, [holdingExit, exit]);
    const active = !!status?.active;
    const err = status?.errorMessage;
    return (_jsxs("div", { className: className, style: { ...panelStyle, ...style }, "data-phone-vr-panel": true, children: [_jsxs("div", { style: { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }, children: [!active ? (_jsx("button", { type: "button", style: btnStyle, disabled: !room || busy, onClick: () => void enter(), children: busy ? 'Starting…' : 'Enter VR' })) : (_jsx("button", { type: "button", style: { ...btnStyle, background: '#3a1f1f' }, disabled: busy, onClick: () => void exit(), children: "Exit VR" })), _jsx("button", { type: "button", style: btnStyle, onClick: () => setConfigOpen((v) => !v), children: configOpen ? 'Hide setup' : 'Viewer setup' }), active ? (_jsx("button", { type: "button", style: btnStyle, onClick: () => room?.getPhoneVr().recenterView(), children: "Reset view" })) : null] }), status ? (_jsxs("p", { style: { margin: 0, opacity: 0.9 }, role: "status", children: [status.message, status.mode !== 'flat' ? ` · mode ${status.mode}` : ''] })) : null, err ? (_jsx("p", { style: { margin: 0, color: '#ffb4a8' }, role: "alert", children: err })) : null, status?.trackingStalled ? (_jsx("p", { style: { margin: 0, color: '#ffd48a' }, role: "alert", children: "Tracking stalled \u2014 move the phone or re-grant motion access." })) : null, configOpen ? (_jsxs("div", { style: { display: 'grid', gap: 8, borderTop: '1px solid #2a333d', paddingTop: 8 }, children: [_jsxs("label", { style: { display: 'grid', gap: 4 }, children: ["Viewer preset", _jsx("select", { value: settings.profileId, onChange: (e) => persist({ ...settings, profileId: e.target.value }), style: { ...btnStyle, cursor: 'default' }, children: VIEWER_PROFILES.map((p) => (_jsx("option", { value: p.id, children: p.label }, p.id))) })] }), _jsxs("label", { style: { display: 'grid', gap: 4 }, children: ["IPD ", (settings.ipdM * 1000).toFixed(0), " mm", _jsx("input", { type: "range", min: IPD_MIN_M * 1000, max: IPD_MAX_M * 1000, step: 1, value: Math.round(settings.ipdM * 1000), onChange: (e) => persist({ ...settings, ipdM: Number(e.target.value) / 1000 }) })] }), _jsxs("label", { style: { display: 'grid', gap: 4 }, children: ["Distortion ", (settings.distortionScale * 100).toFixed(0), "%", _jsx("input", { type: "range", min: 0, max: 150, step: 5, value: Math.round(settings.distortionScale * 100), onChange: (e) => persist({ ...settings, distortionScale: Number(e.target.value) / 100 }) })] }), _jsx("p", { style: { margin: 0, opacity: 0.7, fontSize: 12 }, children: "Drop the phone into Cardboard / Merge / DESTEK / BOBOVR Z-style glasses. There is no glasses API \u2014 head look uses the phone IMU (or WebXR on Android Chrome when available)." })] })) : null, active ? (_jsx("button", { type: "button", "aria-label": "Hold to exit VR", style: {
                    position: 'fixed',
                    left: 8,
                    bottom: 8,
                    zIndex: 40,
                    width: 72,
                    height: 72,
                    borderRadius: 12,
                    border: '2px solid #fff',
                    background: holdExitMs > 0 ? 'rgba(180,40,40,0.85)' : 'rgba(0,0,0,0.45)',
                    color: '#fff',
                    fontSize: 11,
                    cursor: 'pointer',
                }, onPointerDown: () => {
                    setHoldExitMs(1);
                    setHoldingExit(true);
                }, onPointerUp: () => {
                    setHoldExitMs(0);
                    setHoldingExit(false);
                }, onPointerLeave: () => {
                    setHoldExitMs(0);
                    setHoldingExit(false);
                }, onPointerCancel: () => {
                    setHoldExitMs(0);
                    setHoldingExit(false);
                }, children: "Hold exit" })) : null] }));
}
//# sourceMappingURL=PhoneVrPanel.js.map