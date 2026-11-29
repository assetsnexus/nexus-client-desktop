import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from 'react';
import { SceneRoom, emptyAvatarAssetLoadProgress, } from '@nexus/character-kit';
import { AvatarLoadProgressBars } from './AvatarLoadProgressBars.js';
import { ensureAvatarAssetCacheBridge } from './ensureAvatarAssetCacheBridge.js';
import { PhoneVrPanel } from './PhoneVrPanel.js';
export function SceneRoomCanvas({ occupants, gestureManifestUrl, className, style, roomOptions, theme, onRoomReady, phoneVrEnabled = true, phoneVrScopeKey = 'default', onPhoneVrStatus, onVrShellRequest, }) {
    const canvasRef = useRef(null);
    const roomRef = useRef(null);
    const [room, setRoom] = useState(null);
    const [loadProgress, setLoadProgress] = useState(emptyAvatarAssetLoadProgress());
    const onPhoneVrStatusRef = useRef(onPhoneVrStatus);
    onPhoneVrStatusRef.current = onPhoneVrStatus;
    // Held in a ref, not an effect dep: callers pass inline arrows
    // (`onRoomReady={(r) => setRoomHost(...)}`), and depending on their identity
    // would tear down and rebuild the whole SceneRoom on every render.
    const onRoomReadyRef = useRef(onRoomReady);
    onRoomReadyRef.current = onRoomReady;
    useEffect(() => {
        ensureAvatarAssetCacheBridge();
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const next = new SceneRoom(canvas, {
            orbitControls: true,
            pointerLook: true,
            theme,
            gestureManifestUrl,
            onPhoneVrStatus: (status) => onPhoneVrStatusRef.current?.(status),
            ...roomOptions,
        });
        roomRef.current = next;
        setRoom(next);
        const offProgress = next.onLoadProgress(setLoadProgress);
        onRoomReadyRef.current?.(next);
        return () => {
            offProgress();
            next.dispose();
            roomRef.current = null;
            setRoom(null);
            setLoadProgress(emptyAvatarAssetLoadProgress());
            onRoomReadyRef.current?.(null);
        };
    }, [gestureManifestUrl, roomOptions]);
    // Switch the stage palette without rebuilding the room.
    useEffect(() => {
        roomRef.current?.setTheme(theme ?? 'dark');
    }, [theme, room]);
    useEffect(() => {
        const r = roomRef.current;
        if (!r)
            return;
        void r.setOccupants(occupants);
    }, [occupants]);
    const shellRequest = useCallback((action) => {
        onVrShellRequest?.(action);
    }, [onVrShellRequest]);
    // Fill the host pane by default; callers that need a fixed slab pass `style`.
    const canvasStyle = {
        width: '100%',
        height: '100%',
        display: 'block',
        ...style,
    };
    return (_jsxs("div", { style: {
            position: 'relative',
            width: '100%',
            height: '100%',
            minHeight: 0,
            ...(style?.height === undefined ? {} : { height: style.height }),
        }, children: [_jsx("canvas", { ref: canvasRef, className: className, style: canvasStyle, "aria-label": "3D scene room" }), _jsx(AvatarLoadProgressBars, { progress: loadProgress }), phoneVrEnabled ? (_jsx("div", { style: { position: 'absolute', left: 8, top: 36, zIndex: 3 }, children: _jsx(PhoneVrPanel, { room: room, scopeKey: phoneVrScopeKey, onShellRequest: shellRequest }) })) : null] }));
}
