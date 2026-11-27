import { a as MicStreamGraph } from '../stream-graph-D6RHU_D2.cjs';
import { AudioBatch } from '../batch/index.cjs';
import { UtteranceSource } from '../dictation/index.cjs';

/**
 * Dual-mode utterance source.
 *
 * One microphone subscription serves *both* capture modes at once:
 *
 *  - **Live preview**: contiguous PCM is accumulated and handed to the dictation
 *    controller, which streams an on-device transcript into the composer as the
 *    user speaks (`pcmSnapshot`), and ends the turn on trailing silence.
 *  - **Audio batch**: the same frames are segmented by a VAD and every speech
 *    chunk is appended to a single audio batch, so a fallback "send the audio
 *    itself" message is always available even if the on-device transcript is
 *    poor (or no local engine exists at all).
 *
 * A pre-roll prefix (the audio captured *before* the wake phrase fired) can be
 * seeded into both the batch and the level clock so the utterance is not clipped.
 *
 * The microphone is owned by the shared `MicStreamGraph`, so this source never
 * opens a second `getUserMedia` stream on the same device.
 */

type PreviewSourceOptions = {
    /** The shared mic graph that owns the device stream. */
    graph: MicStreamGraph;
    /** Input device; null/omitted = the OS default microphone. */
    deviceId?: string | null;
    /** PCM sample rate (default 16000). */
    sampleRate?: number;
    /** Delivered frame size (default 512 samples). */
    frameSamples?: number;
    /** Audio captured before the wake, prepended to the batch and the preview. */
    prefix?: Float32Array | null;
    /** Keep a rolling pre-roll while the source is idle (ms; 0 disables). */
    preRollMs?: number;
    /** Fired when the accumulated batch duration changes (throttle upstream). */
    onBatchProgress?: (info: {
        durationMs: number;
        chunks: number;
    }) => void;
    /**
     * When true (default), the VAD segments the audio into an audio batch. Set
     * false for a "live only" surface that has no use for the raw audio.
     */
    recordBatch?: boolean;
};
type PreviewSource = UtteranceSource & {
    /**
     * The audio batch recorded so far (a snapshot; does not reset). Null when the
     * batch is disabled or nothing was recorded.
     */
    batch(): AudioBatch | null;
    /** Accumulated batch duration, ms. */
    readonly batchDurationMs: number;
    /** Number of VAD bursts folded into the batch so far. */
    readonly batchChunks: number;
    /** True once at least one speech chunk was recorded. */
    readonly batchAvailable: boolean;
    /** Finish and return the batch (resets the recorder). */
    finishBatch(): AudioBatch | null;
    /** Push a frame from an external stream into the pre-roll (when idle). */
    primePreRoll(frame: Float32Array): void;
    /** Detach the pre-roll buffer and stop priming. */
    dispose(): void;
};
declare function createPreviewSource(options: PreviewSourceOptions): PreviewSource;
/** True when a Blob carries audio the transcriber can consume. */
declare function hasAudio(blob: Blob | null | undefined): boolean;

/**
 * Transcriber abstraction.
 *
 * A voice surface can transcribe in several places: an on-device GPU engine
 * (fast, private, needs a model), a local CPU engine (whisper.cpp), the region
 * cloud (best quality, audio leaves the device), or a partner endpoint. The
 * capture pipeline must not care *where* the text comes from — it only needs a
 * uniform "transcribe this audio" contract plus an honest flag for whether the
 * audio leaves the machine (the UI must warn about that).
 *
 * Pure: no Electron, no region client. Hosts implement a `Transcriber` and inject
 * it (the desktop app backs it with the local GPU runner and `@nexus/chat-core`).
 */
type TranscribeInput = {
    /** Whole-utterance audio as a Blob (WAV/WebM; whichever the capture produced). */
    blob: Blob;
    /** Raw PCM of the current capture, when available, for engines that prefer it. */
    pcm?: Float32Array;
    /** Sample rate of `pcm`, Hz. */
    sampleRate?: number;
    /**
     * Phrases to bias the decoder toward (agent names, wake phrases). A local
     * engine maps these to its own biasing knob (`--hotwords`, `--prompt`).
     */
    phrases?: string[];
    /** True for a live preview call rather than the final transcription. */
    partial?: boolean;
    /** Language hint, when known. */
    language?: string | null;
};
type Transcriber = {
    /** Stable id for diagnostics ("local-gpu", "region-cloud", …). */
    readonly id: string;
    /**
     * True when audio leaves the device for this transcriber. The UI keeps an
     * explicit "streaming" surface visible when this is true.
     */
    readonly leavesDevice: boolean;
    /** Transcribe one capture; resolves null when nothing usable was recognised. */
    transcribe(input: TranscribeInput): Promise<string | null>;
    /** Best-effort readiness probe for the settings/status UI. */
    status?: () => Promise<{
        ready: boolean;
        label: string;
        reason?: string | null;
    }>;
};
/**
 * Pick the first transcriber whose `status()` reports ready, preferring the
 * order given (callers pass the local engine first, then cloud). Falls back to
 * the last entry when nothing reports ready, so a capture still has an engine.
 */
declare function pickTranscriber(candidates: readonly Transcriber[], opts?: {
    phrases?: () => string[];
}): Promise<Transcriber | null>;

export { type PreviewSource, type PreviewSourceOptions, type TranscribeInput, type Transcriber, createPreviewSource, hasAudio, pickTranscriber };
