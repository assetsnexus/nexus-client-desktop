import { SceneRoom, type SceneRoomOccupant, type SceneRoomOptions, type PhoneVrStatus } from '@nexus/character-kit';
export type SceneRoomCanvasProps = {
    occupants: SceneRoomOccupant[];
    gestureManifestUrl?: string;
    className?: string;
    style?: React.CSSProperties;
    roomOptions?: Omit<SceneRoomOptions, 'logger' | 'onPhoneVrStatus'>;
    onRoomReady?: (room: SceneRoom | null) => void;
    /** Show smartphone VR glasses controls (default true). */
    phoneVrEnabled?: boolean;
    phoneVrScopeKey?: string;
    onPhoneVrStatus?: (status: PhoneVrStatus) => void;
    onVrShellRequest?: (action: 'lockLandscape' | 'unlockOrientation') => void;
};
export declare function SceneRoomCanvas({ occupants, gestureManifestUrl, className, style, roomOptions, onRoomReady, phoneVrEnabled, phoneVrScopeKey, onPhoneVrStatus, onVrShellRequest, }: SceneRoomCanvasProps): import("react").JSX.Element;
//# sourceMappingURL=SceneRoomCanvas.d.ts.map