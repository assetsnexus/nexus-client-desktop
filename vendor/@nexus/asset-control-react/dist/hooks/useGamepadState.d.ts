export type GamepadState = {
    axes: number[];
    buttons: boolean[];
};
/**
 * First connected gamepad's live state, for animating the on-screen controller.
 * Polled at ~20 Hz (visualization only; the input source sends the events).
 */
export declare function useGamepadState(): GamepadState | null;
//# sourceMappingURL=useGamepadState.d.ts.map