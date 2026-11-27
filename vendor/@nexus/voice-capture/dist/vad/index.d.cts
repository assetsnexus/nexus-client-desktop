/**
 * Energy VAD segmenter (pure).
 *
 * Turns a stream of fixed-size PCM frames into whole "speech segments": it opens
 * a segment on the first frame above the silence level, keeps appending while
 * speech continues, and closes it after enough trailing silence (or at a hard
 * cap). Each closed segment is handed to `onSegment` exactly once.
 *
 * This is the portable core of the wake STT-phrase engine: it segments once and
 * the caller decides what to do with each segment (transcribe locally, match a
 * phrase, append to an audio batch). It is deliberately unaware of transcription
 * and of *why* the segments exist.
 *
 * Pure of DOM/Electron/React so the segmentation policy is unit-testable without
 * a microphone.
 */
type Segment = {
    /** Contiguous PCM of one speech segment (includes its trailing silence). */
    pcm: Float32Array;
    /** Speech duration inside the segment, ms (excludes trailing silence). */
    speechMs: number;
    /** Sample rate of `pcm`, Hz. */
    sampleRate: number;
    /** Monotonic index of this segment since the last reset. */
    index: number;
};
type SegmenterOptions = {
    /** Frame sample rate (Hz). */
    sampleRate: number;
    /** RMS at/below which a frame counts as silence (default 0.012). */
    silenceLevel?: number;
    /** Trailing silence that ends a segment, ms (default 500). */
    silenceMs?: number;
    /** Ignore segments whose speech is shorter than this, ms (default 300). */
    minSpeechMs?: number;
    /** Hard cap on one segment, ms (default 8000). */
    maxSegmentMs?: number;
    /** Called once per accepted segment, in order. */
    onSegment: (segment: Segment) => void;
    /**
     * Called on every frame with the current level and open/closed state, for a
     * meter or "is the user speaking" indicator (optional).
     */
    onFrame?: (info: {
        rms: number;
        sawSpeech: boolean;
        speechMs: number;
    }) => void;
};
type Segmenter = {
    /** Feed one frame. `at` is a monotonic timestamp (ms). */
    push(frame: Float32Array, at: number): void;
    /**
     * Update the capture rate. The microphone may pick a rate other than the one
     * requested, so the caller calls this once the stream is live to keep segment
     * timing honest.
     */
    setSampleRate(sampleRate: number): void;
    /** Close and emit the in-progress segment now (e.g. the user pressed stop). */
    flush(): void;
    /** Drop buffered audio without emitting. */
    reset(): void;
    /** True while a segment is open (speech has been seen). */
    readonly open: boolean;
};
declare function createSegmenter(options: SegmenterOptions): Segmenter;

/**
 * Pre-roll ring buffer (pure).
 *
 * When a wake phrase fires, the user has usually already started speaking — the
 * name *is* the first thing they said. A capture that only starts on the trigger
 * would clip the beginning of the utterance. This buffer continuously keeps the
 * last N milliseconds of PCM so a capture can prepend the audio that arrived
 * just *before* the trigger.
 *
 * It stores copies of recent frames and is cheap: a frame older than the window
 * is dropped as new frames arrive, so memory is bounded by `ms`.
 */
type PreRollBuffer = {
    /** Append one frame (a copy is stored). */
    push(frame: Float32Array): void;
    /**
     * Remove and return the buffered prefix as one contiguous buffer, oldest
     * first. Empties the buffer. `sampleRate` is returned for the caller.
     */
    drain(): Float32Array | null;
    /** Peek at the buffered prefix without emptying it. */
    peek(): Float32Array | null;
    /** Buffered audio length, ms (approximate; uses the current sample rate). */
    readonly durationMs: number;
    /** Drop all buffered audio. */
    clear(): void;
};
type PreRollOptions = {
    /** How much preceding audio to keep, ms (default 800). */
    ms?: number;
    /** Frame sample rate (Hz) used for the duration math (default 16000). */
    sampleRate?: number;
};
declare function createPreRollBuffer(options?: PreRollOptions): PreRollBuffer;

/**
 * Optional Silero VAD adapter.
 *
 * The energy segmenter in `./segmenter.ts` is the portable default: no model, no
 * WASM download, deterministic in tests. For environments that want a trained
 * VAD (better rejection of keyboard noise, breathing, music), this adapter wraps
 * a host-supplied Silero session behind the same `Segmenter` interface so callers
 * can swap engines without changing their pipeline.
 *
 * The Silero implementation itself is injected (`createSession`) rather than
 * imported, so this package keeps zero runtime dependencies and stays usable in
 * Node/tests. A browser host typically passes `@ricky0123/vad-web`'s `MicVAD`.
 */

/** A Silero session emitting speech-start / speech-end PCM (16 kHz mono). */
type SileroSession = {
    start(): Promise<void>;
    stop(): void;
    /** Called when a speech segment ends; receives its PCM. */
    onSpeechEnd?: (pcm: Float32Array) => void;
    /** Called once when speech starts (optional, for a live indicator). */
    onSpeechStart?: () => void;
};
type SileroAdapterOptions = SegmenterOptions & {
    /** Build the underlying Silero session (host-injected). */
    createSession: (callbacks: {
        onSpeechStart: () => void;
        onSpeechEnd: (pcm: Float32Array) => void;
        onError: (err: unknown) => void;
    }) => Promise<SileroSession> | SileroSession;
};
type SileroSegmenter = Segmenter & {
    /** Open the Silero session and begin detecting. */
    start(): Promise<boolean>;
    /** Tear the Silero session down. */
    dispose(): void;
};
/**
 * Wrap a host-supplied Silero session as a `Segmenter`. Frames pushed to the
 * returned segmenter are ignored — Silero owns the microphone and reports whole
 * segments — but the interface stays identical so callers can swap VADs.
 */
declare function createSileroSegmenter(options: SileroAdapterOptions): SileroSegmenter;

export { type PreRollBuffer, type PreRollOptions, type Segment, type Segmenter, type SegmenterOptions, type SileroAdapterOptions, type SileroSegmenter, type SileroSession, createPreRollBuffer, createSegmenter, createSileroSegmenter };
