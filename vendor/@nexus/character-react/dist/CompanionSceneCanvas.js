import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { SceneRoom, emptyAvatarAssetLoadProgress, } from '@nexus/character-kit';
import { AvatarLoadProgressBars } from './AvatarLoadProgressBars.js';
import { ensureAvatarAssetCacheBridge } from './ensureAvatarAssetCacheBridge.js';
/** Single-occupant id used inside the companion scene room. */
export const COMPANION_SCENE_AVATAR_ID = 'companion';
function occupantFromPresence(presence) {
    return {
        id: COMPANION_SCENE_AVATAR_ID,
        label: 'Companion',
        slotIndex: 0,
        vrmUrl: presence?.vrmUrl ?? null,
        validationStatus: presence?.vrmValidationStatus ?? 'verified',
        mood: presence?.defaultMood ?? 'neutral',
        statusColor: 0x6ab0ff,
        present: true,
    };
}
/**
 * Minimal walkable companion stage: a {@link SceneRoom} with one occupant, the
 * ground grid + soft room bounds, and orbit framing. Rendered in place of the
 * flat {@link CompanionCanvas} when locomotion should be visible
 * (`character_walk` / `character_approach` / `character_turn_to`).
 *
 * Nametags and status circles are suppressed (`soloStage`) so the companion does
 * not look like a meeting roster.
 */
export function CompanionSceneCanvas({ presence, className, style, roomOptions, theme, onHostReady, onRendererStatus, }) {
    const canvasRef = useRef(null);
    const roomRef = useRef(null);
    const hostRef = useRef(null);
    const onHostReadyRef = useRef(onHostReady);
    onHostReadyRef.current = onHostReady;
    const onRendererStatusRef = useRef(onRendererStatus);
    onRendererStatusRef.current = onRendererStatus;
    // Read the manifest once at room construction without re-creating the room on
    // every presence change (an occupant sync below handles avatar swaps).
    const presenceRef = useRef(presence);
    presenceRef.current = presence;
    const [loadProgress, setLoadProgress] = useState(emptyAvatarAssetLoadProgress());
    useEffect(() => {
        ensureAvatarAssetCacheBridge();
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const room = new SceneRoom(canvas, {
            orbitControls: true,
            pointerLook: true,
            theme,
            soloStage: true,
            gestureManifestUrl: presenceRef.current?.gestureManifestUrl,
            ...roomOptions,
        });
        roomRef.current = room;
        const offProgress = room.onLoadProgress(setLoadProgress);
        const offRendererStatus = room.onRendererStatus((status) => onRendererStatusRef.current?.(status));
        const host = createCompanionSceneHost(room);
        hostRef.current = host;
        onHostReadyRef.current?.(host);
        return () => {
            offProgress();
            offRendererStatus();
            onHostReadyRef.current?.(null);
            hostRef.current = null;
            roomRef.current = null;
            room.dispose();
            setLoadProgress(emptyAvatarAssetLoadProgress());
        };
        // The room is created once; presence changes sync occupants below.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [roomOptions]);
    // Switch the stage palette without rebuilding the room.
    useEffect(() => {
        roomRef.current?.setTheme(theme ?? 'dark');
    }, [theme]);
    useEffect(() => {
        const room = roomRef.current;
        if (!room)
            return;
        void room.setOccupants([occupantFromPresence(presence)]);
    }, [presence]);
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
        }, children: [_jsx("canvas", { ref: canvasRef, className: className, style: canvasStyle, "aria-label": "3D companion scene" }), _jsx(AvatarLoadProgressBars, { progress: loadProgress })] }));
}
/**
 * Adapt a {@link SceneRoom} + its single occupant to the flat-host contract the
 * chat surface and tool pack expect. Pure fan-out; no Three.js here.
 */
export function createCompanionSceneHost(room, occupantId = COMPANION_SCENE_AVATAR_ID) {
    return {
        kind: 'scene',
        sceneRoom: room,
        occupantId,
        runToolCall: (name, args = {}) => room.runToolCall(occupantId, name, args),
        setMood: (mood, source = 'user', detail = 'config') => room.setAvatarMood(occupantId, mood, source, detail),
        playGesture: (id, loop = false, source = 'user', detail = 'config') => {
            void room.playAvatarGesture(occupantId, id, { loop, source });
            room.getAvatar(occupantId)?.director.pushAction('gesture', id, source, detail);
        },
        listLoadedGestures: () => room.listLoadedAvatarGestures(occupantId),
        listGestures: () => room.listAvatarGestures(occupantId),
        onAction: (listener) => room.onAction(listener),
        setPointerNdc: (x, y) => room.setPointerNdc(x, y),
        setExternalPointerEnabled: (on) => room.setExternalPointerEnabled(on),
        setGazeLimits: (limits) => room.setGazeLimits(limits),
        setClickAck: (opts) => room.setClickAckOptions(opts),
        getClickAck: () => {
            const opts = room.getClickAckOptions();
            return opts ? { enabled: opts.enabled, clickGesture: opts.clickGesture } : null;
        },
        setCameraPreset: (pose) => room.setCameraPreset(pose ?? null, occupantId),
        setMoveInput: (input) => {
            const handle = room.getAvatar(occupantId);
            if (!handle)
                return;
            handle.controller.setMoveInput(input);
        },
        setAnalogSpeed: (speed) => {
            const handle = room.getAvatar(occupantId);
            if (!handle)
                return;
            handle.controller.setAnalogSpeed(speed);
        },
        getPoseFeedback: (nearbyRadiusM) => {
            const handle = room.getAvatar(occupantId);
            if (!handle)
                return null;
            return handle.controller.getPoseFeedback(nearbyRadiusM);
        },
        getGestureId: () => {
            const controller = room.getAvatar(occupantId)?.controller;
            return controller?.getGestureId ? controller.getGestureId() : null;
        },
        getGazeDebugState: () => {
            const handle = room.getAvatar(occupantId);
            if (!handle)
                return null;
            return handle.controller.getGazeDebugState();
        },
        getBonePoseDeg: () => {
            const controller = room.getAvatar(occupantId)?.controller;
            return controller?.getBonePoseDeg ? controller.getBonePoseDeg() : null;
        },
        pausePresence: (reason = 'agent_status') => {
            room.getAvatar(occupantId)?.director.pausePresence(reason);
        },
        resumePresence: () => {
            room.getAvatar(occupantId)?.director.resumePresence();
        },
        resetPose: (reason = 'manual') => {
            const handle = room.getAvatar(occupantId);
            if (!handle)
                return;
            handle.director.pausePresence('reset_pose');
            handle.controller.resetToIdlePose(reason);
            handle.director.resumePresence();
        },
        speakWithLipSync: (stream, ctx) => room.speakWithLipSync(occupantId, stream, ctx),
        stopLipSync: () => room.stopLipSync(occupantId),
        ensureLipSync: async (ctx) => {
            const controller = room.getAvatar(occupantId)?.controller;
            if (!controller)
                return undefined;
            return controller.ensureLipSync(ctx);
        },
        playInlineTags: (text, opts = {}) => room.playInlineTags(occupantId, text, {
            enabled: opts.enabled,
            source: opts.source,
            locomotionOnly: opts.locomotionOnly,
        }),
    };
}
