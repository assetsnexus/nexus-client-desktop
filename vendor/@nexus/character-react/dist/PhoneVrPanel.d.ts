import type { SceneRoom } from '@nexus/character-kit';
export type PhoneVrPanelProps = {
    room: SceneRoom | null;
    /** Persist key; defaults to "default". */
    scopeKey?: string;
    /** Ask native shell to lock landscape / unlock. */
    onShellRequest?: (action: 'lockLandscape' | 'unlockOrientation') => void;
    className?: string;
    style?: React.CSSProperties;
};
/**
 * Smartphone VR glasses controls for SceneRoom (Cardboard-class viewers).
 * Enter → landscape stereo + head tracking; config persists in localStorage.
 */
export declare function PhoneVrPanel({ room, scopeKey, onShellRequest, className, style, }: PhoneVrPanelProps): import("react").JSX.Element;
//# sourceMappingURL=PhoneVrPanel.d.ts.map