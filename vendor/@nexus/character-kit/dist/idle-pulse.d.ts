/** Slow idle-loop timeScale LFO — same “breathe” feel as the rest-face pulse. */
export interface IdleScalePulseState {
    phase: number;
    /** rad/s */
    omega: number;
    amp: number;
    retuneIn: number;
}
export declare function createIdleScalePulse(rng?: () => number): IdleScalePulseState;
export declare function retuneIdleScalePulse(state: IdleScalePulseState, rng?: () => number): void;
/**
 * Advance the pulse and return a timeScale around `center`.
 * Typical swing is about ±4–8%.
 */
export declare function stepIdleTimeScalePulse(state: IdleScalePulseState, dt: number, center: number, rng?: () => number): number;
//# sourceMappingURL=idle-pulse.d.ts.map