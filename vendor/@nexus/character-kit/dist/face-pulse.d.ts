/** Slow idle rest-face LFO. Centered on mood intensity; peaks are flattened. */
export declare const FACE_PULSE_FADE_MS = 1600;
export declare const FACE_PULSE_SETTLE_MS = 900;
export interface MoodFacePulseState {
    phase: number;
    /** rad/s */
    omega: number;
    amp: number;
    retuneIn: number;
}
export declare function createMoodFacePulse(rng?: () => number): MoodFacePulseState;
export declare function retuneMoodFacePulse(state: MoodFacePulseState, restIntensity: number, rng?: () => number): void;
/**
 * Advance the pulse and return the rest-emotion target weight.
 * Usually near `restIntensity`, slowly up and back; never a hard 0/1.
 */
export declare function stepMoodFacePulse(state: MoodFacePulseState, dt: number, restIntensity: number, rng?: () => number): number;
//# sourceMappingURL=face-pulse.d.ts.map