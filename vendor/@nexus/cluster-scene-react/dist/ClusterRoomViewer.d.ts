import type { SceneClient } from '@nexus/scene-client';
import type { Nexus3DTheme, Nexus3DThemeName, SceneRoom } from '@nexus/character-kit';
import type { SceneRoomOccupant } from './scene-occupant-ref.js';
import type { SceneGraphRef } from './scene-graph-ref.js';
/** Opaque handle — attach a {@link @nexus/robots-kit#RobotSceneLayer} in the host. */
export type RobotSceneLayerRef = unknown;
export type ClusterRoomViewerProps = {
    roomId: string;
    sceneClient?: SceneClient | null;
    createSceneClient?: () => SceneClient;
    occupants: SceneRoomOccupant[];
    gestureManifestUrl?: string;
    /** When set with sceneGraph, joint frames update robot entities. */
    robotSceneLayer?: RobotSceneLayerRef | null;
    sceneGraph?: SceneGraphRef | null;
    /** Smartphone VR glasses mode (default on). */
    phoneVrEnabled?: boolean;
    /** 3D stage theme (dark/light); follows the host palette. */
    theme?: Nexus3DThemeName | Nexus3DTheme;
    onVrShellRequest?: (action: 'lockLandscape' | 'unlockOrientation') => void;
    /**
     * Receives the live {@link SceneRoom} once the 3D stage is ready (and `null` on
     * teardown), so a host can drive per-avatar lip-sync from a voice session.
     */
    onRoomReady?: (room: SceneRoom | null) => void;
};
export declare function ClusterRoomViewer({ roomId, sceneClient: sceneClientProp, createSceneClient, occupants, gestureManifestUrl, robotSceneLayer, sceneGraph, phoneVrEnabled, theme, onVrShellRequest, onRoomReady, }: ClusterRoomViewerProps): import("react").JSX.Element;
