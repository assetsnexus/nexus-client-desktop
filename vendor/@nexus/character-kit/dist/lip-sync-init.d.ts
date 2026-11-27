/**
 * AudioWorkletNode construction is not re-entrant on one AudioContext.
 * Parallel VRMLipSync.create() calls hit:
 *   InvalidStateError: No execution context available
 * while addModule is still installing the processor.
 *
 * Chromium also refuses the first AudioWorkletNode until the context has a
 * worklet backing thread. wlipsync tries `new AudioWorkletNode` before
 * addModule; that throws this error instead of "processor not defined".
 */
export declare function enqueueAudioWorkletInit<T>(fn: () => Promise<T>): Promise<T>;
export declare function ensureAudioContextRunning(ctx: AudioContext): Promise<void>;
/** Start the AudioWorklet backing thread so AudioWorkletNode can be constructed. */
export declare function ensureAudioWorkletReady(ctx: AudioContext): Promise<void>;
//# sourceMappingURL=lip-sync-init.d.ts.map