import { SceneRoom, type SceneRoomOccupant, type SceneRoomOptions, type Nexus3DTheme, type Nexus3DThemeName, type PhoneVrStatus } from '@nexus/character-kit';
export type SceneRoomCanvasProps = {
    occupants: SceneRoomOccupant[];
    gestureManifestUrl?: string;
    className?: string;
    style?: React.CSSProperties;
    roomOptions?: Omit<SceneRoomOptions, 'logger' | 'onPhoneVrStatus'>;
    /** 3D stage theme (dark/light); follows the host palette. */
    theme?: Nexus3DThemeName | Nexus3DTheme;
    onRoomReady?: (room: SceneRoom | null) => void;
    /** Show smartphone VR glasses controls (default true). */
    phoneVrEnabled?: boolean;
    phoneVrScopeKey?: string;
    onPhoneVrStatus?: (status: PhoneVrStatus) => void;
    onVrShellRequest?: (action: 'lockLandscape' | 'unlockOrientation') => void;
};
export declare function SceneRoomCanvas({ occupants, gestureManifestUrl, className, style, roomOptions, theme, onRoomReady, phoneVrEnabled, phoneVrScopeKey, onPhoneVrStatus, onVrShellRequest, }: SceneRoomCanvasProps): import("react").JSX.Element;
