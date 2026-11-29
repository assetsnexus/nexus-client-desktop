import { type ReactNode } from 'react';
import { type ClusterListFilters, type ClusterSummary } from './ClusterList.js';
import { type AskAgentToJoinProps } from './AskAgentToJoin.js';
import type { SceneClient } from '@nexus/scene-client';
import type { SceneRoomOccupant } from './scene-occupant-ref.js';
import type { RobotSceneLayerRef } from './ClusterRoomViewer.js';
import type { Nexus3DTheme, Nexus3DThemeName } from '@nexus/character-kit';
import type { SceneGraphRef } from './scene-graph-ref.js';
export type ClusterSceneAppProps = {
    listClusters: (filters: ClusterListFilters) => Promise<{
        items: ClusterSummary[];
    }>;
    resolveRoomId?: (cluster: ClusterSummary) => string;
    resolveOccupants?: (cluster: ClusterSummary) => SceneRoomOccupant[];
    sceneClient?: SceneClient | null;
    createSceneClient?: (roomId: string) => SceneClient;
    inviteParticipant: AskAgentToJoinProps['inviteParticipant'];
    addRoomParticipant?: AskAgentToJoinProps['addRoomParticipant'];
    gestureManifestUrl?: string;
    robotSceneLayer?: RobotSceneLayerRef | null;
    sceneGraph?: SceneGraphRef | null;
    chatWidget?: ReactNode;
    listFilters?: ClusterListFilters;
    /** Pre-select a cluster (id or roomId) when opening from a deep link / host route. */
    initialClusterId?: string | null;
    phoneVrEnabled?: boolean;
    /** 3D stage theme (dark/light); follows the host palette. */
    theme?: Nexus3DThemeName | Nexus3DTheme;
    onVrShellRequest?: (action: 'lockLandscape' | 'unlockOrientation') => void;
};
export declare function ClusterSceneApp({ listClusters, resolveRoomId, resolveOccupants, sceneClient, createSceneClient, inviteParticipant, addRoomParticipant, gestureManifestUrl, robotSceneLayer, sceneGraph, chatWidget, listFilters, initialClusterId, phoneVrEnabled, theme, onVrShellRequest, }: ClusterSceneAppProps): import("react").JSX.Element;
