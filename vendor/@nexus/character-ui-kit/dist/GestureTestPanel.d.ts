import { type LoadedGestureInfo } from '@nexus/character-kit';
export type GestureTestPanelProps = {
    open: boolean;
    /** Live catalogue reader (polled while open). */
    getCatalog: () => LoadedGestureInfo[];
    playingId?: string | null;
    onPlay: (id: string, loop: boolean) => void;
    onClose: () => void;
};
/**
 * Catalogue of every loaded clip — play one or run all one-shots in sequence.
 *
 * Ported from the reference `GestureTestPopup`, docked instead of draggable.
 */
export declare function GestureTestPanel({ open, getCatalog, playingId, onPlay, onClose, }: GestureTestPanelProps): import("react").JSX.Element | null;
//# sourceMappingURL=GestureTestPanel.d.ts.map