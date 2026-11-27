/** Clicks on these targets must not fire character click-ack (nod). */
export declare const ACK_IGNORE_SELECTOR: string;
export declare const DEFAULT_ZOOM_IN_GESTURE = "v_sign";
export declare const DEFAULT_ZOOM_OUT_GESTURE = "wave";
export declare const DEFAULT_CLICK_ACK_GESTURE = "nod";
/** Pixel-equivalent |deltaY| before a zoom ack fires. */
export declare const ZOOM_ACK_DELTA_THRESHOLD = 40;
/** Ignore further wheel ticks after a zoom gesture starts. */
export declare const ZOOM_ACK_COOLDOWN_MS = 550;
/** Ignore further page clicks after a click-ack gesture. */
export declare const CLICK_ACK_COOLDOWN_MS = 180;
/** Pointer travel (px) treated as orbit/drag rather than a click. */
export declare const CLICK_ACK_DRAG_PX = 8;
export declare const ACK_GESTURE_FALLBACK: readonly ["nod", "nod_soft", "agree", "disagree", "v_sign", "v_sign_short", "wave"];
export type InteractionAckOptions = {
    clickEnabled: boolean;
    clickGesture: string;
    clickSpeed: number;
    zoomEnabled: boolean;
    zoomInGesture: string;
    zoomOutGesture: string;
};
export declare const DEFAULT_INTERACTION_ACK: InteractionAckOptions;
export type InteractionAckReason = 'click' | 'zoom';
export type InteractionAckPlay = (gestureId: string, meta: {
    reason: InteractionAckReason;
    timeScale?: number;
}) => void;
/**
 * True when a click is on UI (motion debug, buttons, dialogs) rather than the page/canvas.
 * Duck-typed so Node tests can mock `closest` without a DOM.
 */
export declare function isInteractiveAckTarget(target: EventTarget | null): boolean;
/** Normalize wheel deltaY to CSS pixels (OrbitControls: +Y = dolly out). */
export declare function normalizeWheelDeltaY(e: Pick<WheelEvent, 'deltaY' | 'deltaMode'>): number;
/** Map accumulated wheel delta to zoom-in / zoom-out. */
export declare function zoomAckDirection(accumulatedDeltaY: number, threshold?: number): 'in' | 'out' | null;
export declare function normalizeClickAckSpeed(raw: unknown): number;
export declare function normalizeInteractionAck(partial?: Partial<InteractionAckOptions> | null): InteractionAckOptions;
/** Prefer loaded fallbacks, then the rest of the pack, always keeping current ids. */
export declare function mergeAckGestureOptions(loadedIds: string[], current?: string[]): string[];
/**
 * Page-click nod + canvas-wheel zoom gestures. Same rules as the playground:
 * document clicks (UI ignored), canvas wheel only, drag does not ack.
 */
export declare class InteractionAck {
    private opts;
    private ready;
    private active;
    private ptrDown;
    private lastClickAt;
    private lastZoomAt;
    private zoomAcc;
    private readonly play;
    private readonly unbind;
    constructor(canvas: HTMLCanvasElement, play: InteractionAckPlay);
    setOptions(partial: Partial<InteractionAckOptions>): void;
    getOptions(): InteractionAckOptions;
    /** False until VRM/gestures are loaded. */
    setReady(ready: boolean): void;
    /** False for unfocused split-view companions so they do not all nod. */
    setActive(active: boolean): void;
    dispose(): void;
    private onPointerDown;
    private onClick;
    private onWheel;
}
//# sourceMappingURL=interaction-ack.d.ts.map