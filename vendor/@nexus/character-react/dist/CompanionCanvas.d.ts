import { CompanionHost, type CompanionClothesInput, type CompanionHostOptions, type Nexus3DTheme, type Nexus3DThemeName, type RendererStatusListener } from '@nexus/character-kit';
import type { ParticipantPresenceV1 } from './presence-types.js';
export type CompanionCanvasProps = {
    vrmUrl?: string;
    gestureManifestUrl?: string;
    mood?: string;
    clothes?: CompanionClothesInput;
    lipSyncEnabled?: boolean;
    /**
     * Plan Part C1: full embodiment profile (routines, face caps, zen, idle
     * mood overrides). When omitted, the host keeps its current behaviour.
     */
    embodiment?: Record<string, unknown> | null;
    /** Which face is being embodied: public cap vs owner. Default 'owner'. */
    embodimentFace?: 'public' | 'owner';
    className?: string;
    style?: React.CSSProperties;
    hostOptions?: Omit<CompanionHostOptions, 'logger'>;
    /** 3D stage theme (dark/light); follows the host palette. */
    theme?: Nexus3DThemeName | Nexus3DTheme;
    onHostReady?: (host: CompanionHost | null) => void;
    /** Catalog gate for `vrmUrl` (owner preview may set previewUnverified via hostOptions path). */
    validationStatus?: string | null;
    previewUnverified?: boolean;
    /**
     * Optional WebGL renderer status feed (`ok` | `lost` | `restored` | `failed`).
     * Purely additive: when omitted, behaviour is unchanged.
     */
    onRendererStatus?: RendererStatusListener;
};
export declare function CompanionCanvas({ vrmUrl, gestureManifestUrl, mood, clothes, lipSyncEnabled, embodiment, embodimentFace, className, style, hostOptions, theme, onHostReady, validationStatus, previewUnverified, onRendererStatus, }: CompanionCanvasProps): import("react").JSX.Element;
/** Map ParticipantPresenceV1 into CompanionCanvas props. */
export declare function presenceToCompanionProps(p: ParticipantPresenceV1): Pick<CompanionCanvasProps, 'vrmUrl' | 'gestureManifestUrl' | 'mood' | 'clothes' | 'lipSyncEnabled' | 'validationStatus' | 'embodiment'>;
