export type ActionTimedProgress = {
    /** 0–1 of expected duration, frozen at cancel. */
    ratio: number;
    canceled: boolean;
};
export type TimedActionSnapshot = {
    at: number;
    durationMs?: number;
    endedAt?: number;
    status: string;
};
/**
 * OP-column fill for one-shot gestures / waits. Null when the op has no fixed length.
 */
export declare function actionTimedProgress(ev: TimedActionSnapshot, now: number): ActionTimedProgress | null;
//# sourceMappingURL=action-progress.d.ts.map