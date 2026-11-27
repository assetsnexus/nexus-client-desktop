/**
 * Audio batch recorder (pure orchestration + Blob assembly).
 *
 * The dual-mode capture keeps a *whole* audio recording of a wake turn alive in
 * parallel with the live STT preview, so the user can always fall back to sending
 * the audio itself (cloud / custom STT, or a higher-quality offline pass) rather
 * than trusting an on-device transcript.
 *
 * A wake turn can contain several VAD-separated bursts ("Xeni … do the thing").
 * The recorder concatenates them into **one** batch until a real end (submit, the
 * session timeout, or a long silence), so the user gets a single voice message
 * rather than one per sentence.
 *
 * The Blob assembly is DOM-light (`Blob` only) and the timing is injectable, so
 * the concatenation/cut policy is unit-testable without a microphone.
 */
type VADChunk = {
    /** PCM of one VAD-detected chunk (16 kHz mono). */
    pcm: Float32Array;
    /** Chunk duration, ms. */
    durationMs: number;
};
type AudioBatchRecorderOptions = {
    /** Sample rate of the appended PCM (default 16000). */
    sampleRate?: number;
    /**
     * Silence that separates "same input" from "new input" (default 2500 ms).
     * A chunk arriving within this window of the previous one is appended to the
     * same batch; a longer gap still appends (the batch runs until an explicit
     * end) but is tracked so the UI can show the number of bursts.
     */
    gapMs?: number;
    /** Fired whenever the accumulated duration changes. */
    onProgress?: (info: {
        durationMs: number;
        chunks: number;
    }) => void;
    /** Clock, injectable for tests. */
    now?: () => number;
};
type AudioBatch = {
    /** Concatenated PCM of every appended chunk. */
    pcm: Float32Array;
    sampleRate: number;
    durationMs: number;
    /** Number of VAD bursts folded into this batch. */
    chunks: number;
};
type AudioBatchRecorder = {
    /** Append one VAD chunk to the running batch. */
    append(chunk: VADChunk): void;
    /** Current accumulated duration, ms (0 before any chunk). */
    readonly durationMs: number;
    /** Number of chunks appended so far. */
    readonly chunks: number;
    /** True when at least one chunk with audio was appended. */
    readonly hasAudio: boolean;
    /** The batch so far, or null when empty. Does not reset. */
    snapshot(): AudioBatch | null;
    /**
     * Finish the batch: return it and reset. Returns null when nothing was
     * recorded, so a caller can distinguish "silence" from "audio".
     */
    finish(): AudioBatch | null;
    /** Drop everything. */
    reset(): void;
    /** Encode the batch as a WAV Blob for transcription by a normal STT path. */
    toBlob(batch?: AudioBatch): Blob | null;
};
declare function createAudioBatchRecorder(options?: AudioBatchRecorderOptions): AudioBatchRecorder;
/** Encode mono Float32 PCM as a 16-bit PCM WAV Blob (in memory). */
declare function encodeWavBlob(pcm: Float32Array, sampleRate: number): Blob;

export { type AudioBatch, type AudioBatchRecorder, type AudioBatchRecorderOptions, type VADChunk, createAudioBatchRecorder, encodeWavBlob };
