import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { CompanionHost, emptyAvatarAssetLoadProgress, } from '@nexus/character-kit';
import { AvatarLoadProgressBars } from './AvatarLoadProgressBars.js';
import { ensureAvatarAssetCacheBridge } from './ensureAvatarAssetCacheBridge.js';
export function CompanionCanvas({ vrmUrl, gestureManifestUrl, mood = 'neutral', clothes, lipSyncEnabled = true, embodiment, embodimentFace = 'owner', className, style, hostOptions, theme, onHostReady, validationStatus, previewUnverified, onRendererStatus, }) {
    const canvasRef = useRef(null);
    const hostRef = useRef(null);
    const onHostReadyRef = useRef(onHostReady);
    onHostReadyRef.current = onHostReady;
    const onRendererStatusRef = useRef(onRendererStatus);
    onRendererStatusRef.current = onRendererStatus;
    const [hostTick, setHostTick] = useState(0);
    const [loadProgress, setLoadProgress] = useState(emptyAvatarAssetLoadProgress());
    useEffect(() => {
        ensureAvatarAssetCacheBridge();
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const host = new CompanionHost(canvas, {
            orbitControls: true,
            pointerLook: true,
            theme,
            ...hostOptions,
        });
        hostRef.current = host;
        setHostTick((n) => n + 1);
        const offProgress = host.onLoadProgress(setLoadProgress);
        const offRendererStatus = host.onRendererStatus((status) => onRendererStatusRef.current?.(status));
        onHostReadyRef.current?.(host);
        return () => {
            offProgress();
            offRendererStatus();
            host.dispose();
            hostRef.current = null;
            onHostReadyRef.current?.(null);
            setLoadProgress(emptyAvatarAssetLoadProgress());
        };
    }, [hostOptions]);
    // Switch the stage palette without rebuilding the WebGL host.
    useEffect(() => {
        hostRef.current?.setTheme(theme ?? 'dark');
    }, [theme, hostTick]);
    useEffect(() => {
        const host = hostRef.current;
        if (!host || !vrmUrl)
            return;
        void host.load({
            vrmUrl,
            gestureManifestUrl,
            mood,
            clothes,
            validationStatus,
            previewUnverified,
        });
    }, [vrmUrl, gestureManifestUrl, mood, clothes, validationStatus, previewUnverified]);
    useEffect(() => {
        const host = hostRef.current;
        if (!host || !mood)
            return;
        host.setMood(mood, 'user', 'prop');
    }, [mood]);
    // Install the embodiment profile after the host exists so a host that is
    // ready before the profile arrives still gets it (and vice versa).
    useEffect(() => {
        const host = hostRef.current;
        if (!host)
            return;
        host.setEmbodiment(embodiment ?? null, { face: embodimentFace });
    }, [embodiment, embodimentFace, hostTick]);
    useEffect(() => {
        if (!lipSyncEnabled) {
            hostRef.current?.stopLipSync();
        }
    }, [lipSyncEnabled]);
    // Fill the host pane by default; a caller can still pin a size via `style`
    // (e.g. the collapsed chat header that reserves a small strip).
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
        }, children: [_jsx("canvas", { ref: canvasRef, className: className, style: canvasStyle, "aria-label": "3D companion" }), _jsx(AvatarLoadProgressBars, { progress: loadProgress })] }));
}
/** Map ParticipantPresenceV1 into CompanionCanvas props. */
export function presenceToCompanionProps(p) {
    return {
        vrmUrl: p.vrmUrl,
        gestureManifestUrl: p.gestureManifestUrl,
        mood: p.defaultMood ?? 'neutral',
        clothes: p.clothes,
        lipSyncEnabled: p.settings?.lip_sync_enabled !== false,
        validationStatus: p.vrmValidationStatus,
        embodiment: p.embodiment ?? null,
    };
}
