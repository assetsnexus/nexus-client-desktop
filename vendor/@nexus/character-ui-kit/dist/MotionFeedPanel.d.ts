import { type CharacterActionEvent } from '@nexus/character-kit';
export type MotionFeedPanelProps = {
    open: boolean;
    events: CharacterActionEvent[];
    onClose: () => void;
    onClear: () => void;
    /** Rendered as the "Gestures" toolbar button when provided. */
    onOpenGestureTest?: () => void;
};
/**
 * Live motion feed for the 3D viewport.
 *
 * Ported from the reference `MotionDebugPopup`. Docked rather than draggable so
 * it can sit in a host-defined slot (dev panel, settings drawer, side rail).
 */
export declare function MotionFeedPanel({ open, events, onClose, onClear, onOpenGestureTest, }: MotionFeedPanelProps): import("react").JSX.Element | null;
//# sourceMappingURL=MotionFeedPanel.d.ts.map