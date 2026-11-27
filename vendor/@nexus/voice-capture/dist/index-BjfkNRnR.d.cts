import './stream-graph-D6RHU_D2.cjs';

/**
 * Signal-level helpers shared by the microphone graph, the VAD segmenter and the
 * dictation controller. Pure math, no DOM.
 */
/** Root-mean-square level of a PCM frame (0..1-ish). */
declare function frameRms(frame: Float32Array): number;
/** Concatenate PCM chunks into one buffer (no copy when there is a single chunk). */
declare function concatPcm(chunks: readonly Float32Array[]): Float32Array;

export { concatPcm as c, frameRms as f };
