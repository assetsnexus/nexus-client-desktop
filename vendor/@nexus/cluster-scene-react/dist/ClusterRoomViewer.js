import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { SceneRoomCanvas } from '@nexus/character-react';
import { applyRobotJointsFromSceneFrame } from './robots-bridge.js';
export function ClusterRoomViewer({ roomId, sceneClient: sceneClientProp, createSceneClient, occupants, gestureManifestUrl, robotSceneLayer, sceneGraph, phoneVrEnabled = true, onVrShellRequest, onRoomReady, }) {
    const [client] = useState(() => sceneClientProp ?? createSceneClient?.() ?? null);
    const [jointDebug, setJointDebug] = useState({});
    const [joined, setJoined] = useState(false);
    useEffect(() => {
        if (sceneClientProp)
            return;
        return () => client?.dispose();
    }, [client, sceneClientProp]);
    useEffect(() => {
        const c = sceneClientProp ?? client;
        if (!c)
            return;
        let cancelled = false;
        void c.join([]).then(() => {
            if (!cancelled)
                setJoined(true);
        });
        return () => {
            cancelled = true;
        };
    }, [sceneClientProp, client, roomId]);
    useEffect(() => {
        const c = sceneClientProp ?? client;
        if (!c)
            return;
        const onJoints = (frame) => {
            const f = frame;
            if (!f?.assetId)
                return;
            const joints = f.joints || {};
            if (robotSceneLayer && sceneGraph) {
                void applyRobotJointsFromSceneFrame(sceneGraph, f.assetId, joints);
                return;
            }
            setJointDebug((prev) => ({ ...prev, [f.assetId]: joints }));
        };
        c.on('joints', onJoints);
        return () => c.off('joints', onJoints);
    }, [sceneClientProp, client, robotSceneLayer, sceneGraph]);
    const debugLines = useMemo(() => Object.entries(jointDebug).map(([assetId, joints]) => (_jsxs("pre", { style: { fontSize: 11, margin: 0 }, children: [assetId, ": ", JSON.stringify(joints)] }, assetId))), [jointDebug]);
    return (_jsxs("div", { style: { display: 'grid', gap: 8 }, children: [_jsxs("div", { style: { fontSize: 13, opacity: 0.85 }, children: ["Room ", roomId, " \u00B7 scene ", joined ? 'joined' : 'connecting…', " \u00B7 transport", ' ', (sceneClientProp ?? client)?.transport ?? '—'] }), _jsx(SceneRoomCanvas, { occupants: occupants, gestureManifestUrl: gestureManifestUrl, phoneVrEnabled: phoneVrEnabled, phoneVrScopeKey: `cluster:${roomId}`, onRoomReady: onRoomReady, onVrShellRequest: onVrShellRequest }), !robotSceneLayer || !sceneGraph ? (_jsxs("details", { children: [_jsx("summary", { children: "Joint debug (skeleton stand-ins)" }), debugLines.length ? debugLines : _jsx("p", { children: "No joint frames yet." })] })) : null] }));
}
//# sourceMappingURL=ClusterRoomViewer.js.map