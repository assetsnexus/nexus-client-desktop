import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import { ClusterList } from './ClusterList.js';
import { ClusterRoomViewer } from './ClusterRoomViewer.js';
import { AskAgentToJoin } from './AskAgentToJoin.js';
export function ClusterSceneApp({ listClusters, resolveRoomId, resolveOccupants, sceneClient, createSceneClient, inviteParticipant, addRoomParticipant, gestureManifestUrl, robotSceneLayer, sceneGraph, chatWidget, listFilters, initialClusterId, phoneVrEnabled = true, onVrShellRequest, }) {
    const [selected, setSelected] = useState(null);
    useEffect(() => {
        const want = initialClusterId?.trim();
        if (!want || selected)
            return;
        let cancelled = false;
        void listClusters({ ...listFilters }).then((res) => {
            if (cancelled)
                return;
            const hit = (res.items ?? []).find((c) => c.id === want || c.roomId === want || String(c.clusterId || '') === want);
            if (hit)
                setSelected(hit);
        });
        return () => {
            cancelled = true;
        };
    }, [initialClusterId, listClusters, listFilters, selected]);
    const roomId = useMemo(() => {
        if (!selected)
            return null;
        return resolveRoomId?.(selected) ?? selected.roomId ?? selected.id;
    }, [selected, resolveRoomId]);
    const occupants = useMemo(() => {
        if (!selected)
            return [];
        return resolveOccupants?.(selected) ?? [];
    }, [selected, resolveOccupants]);
    const roomClient = useMemo(() => {
        if (!roomId)
            return null;
        if (sceneClient)
            return sceneClient;
        return createSceneClient?.(roomId) ?? null;
    }, [roomId, sceneClient, createSceneClient]);
    return (_jsxs("div", { className: "nexus-cluster-scene-app", style: { display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, minHeight: 520 }, children: [_jsx("aside", { children: _jsx(ClusterList, { listClusters: listClusters, onSelect: setSelected, selectedId: selected?.id ?? null, initialFilters: listFilters }) }), _jsxs("main", { style: { position: 'relative' }, children: [roomId ? (_jsxs(_Fragment, { children: [_jsx(ClusterRoomViewer, { roomId: roomId, sceneClient: roomClient, occupants: occupants, gestureManifestUrl: gestureManifestUrl, robotSceneLayer: robotSceneLayer, sceneGraph: sceneGraph, phoneVrEnabled: phoneVrEnabled, onVrShellRequest: onVrShellRequest }), _jsxs("section", { style: { marginTop: 16 }, children: [_jsx("h3", { style: { margin: '0 0 8px' }, children: "Invite agent" }), _jsx(AskAgentToJoin, { roomId: roomId, inviteParticipant: inviteParticipant, addRoomParticipant: addRoomParticipant })] })] })) : (_jsx("p", { children: "Select a cluster to open the room viewer." })), chatWidget ? (_jsx("div", { style: {
                            position: 'absolute',
                            right: 12,
                            bottom: 12,
                            maxWidth: 360,
                            zIndex: 2,
                        }, children: chatWidget })) : null] })] }));
}
//# sourceMappingURL=ClusterSceneApp.js.map