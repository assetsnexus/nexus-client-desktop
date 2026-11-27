/**
 * Dictation controller (pure, framework-free).
 *
 * Captures one spoken utterance, ends the turn on trailing silence, transcribes
 * it, and hands back the text — with an optional live STT preview streamed as the
 * user speaks. Dependency-injected so the end-of-speech policy is unit-testable
 * without a microphone or a region.
 *
 * This is the portable half of the desktop wake dictation: the *transport* (local
 * GPU engine vs region cloud STT) and the *capture* (microphone, MediaRecorder)
 * are injected by the host, so the same policy serves a desktop app, a web chat
 * widget and a mobile client.
 *
 * TRUST: the transcript is an ordinary *user* message and carries no authority.
 * A wake word is not authentication and never approves anything.
 */
type DictationCapture = {
    stop: () => Promise<Blob>;
    cancel: () => void;
    /**
     * The audio captured so far, without ending the turn — used for a live STT
     * preview. Optional: a capture without it simply produces no partials.
     */
    snapshot?: () => Promise<Blob | null>;
    /**
     * Deliver the live PCM instead of a Blob. Preferred when the transcriber can
     * work frame-by-frame (a local engine), because re-encoding a Blob every few
     * hundred ms is wasteful. Optional.
     */
    pcmSnapshot?: () => Float32Array | null;
};
/**
 * A capture that also reports the input level, so the session can detect the
 * end of speech. `onLevel` receives a 0..1-ish RMS per frame.
 */
type UtteranceSource = {
    start: (onLevel: (level: number) => void) => Promise<DictationCapture>;
};
type DictationState = 'listening' | 'transcribing' | 'done' | 'empty' | 'error' | 'cancelled';
type DictationOptions = {
    /** Open one utterance on the microphone. */
    source: UtteranceSource;
    /** Transcribe a captured blob; resolves null when nothing was recognised. */
    transcribe: (blob: Blob) => Promise<string | null>;
    /**
     * Transcribe live PCM for the preview (optional). When supplied it takes
     * precedence over `transcribe(snapshotBlob)` for the partial path, which lets a
     * local engine skip the WAV/Blob round-trip.
     */
    transcribePcm?: (pcm: Float32Array, sampleRate: number) => Promise<string | null>;
    /** Sample rate of the PCM the capture produces (default 16000). */
    sampleRate?: number;
    onStateChange?: (state: DictationState) => void;
    /**
     * Live STT preview: called with the best-effort transcript of the audio so far
     * (only fires when the source can `snapshot()`/`pcmSnapshot()`). Kept separate
     * from the final result so a partial is never mistaken for the committed text.
     */
    onPartial?: (text: string) => void;
    /** Hard cap on utterance length (default 15s). */
    maxMs?: number;
    /** Trailing silence that ends the turn (default 1.2s). */
    silenceMs?: number;
    /** Level below which a frame counts as silence (default 0.02). */
    silenceLevel?: number;
    /** Time to wait for the first speech before giving up (default 6s). */
    noSpeechMs?: number;
    /** Assumed spacing between level frames, ms (default 40 ≈ 25fps). */
    frameMs?: number;
    /**
     * How often to refresh the live preview, ms (default 900). 0 disables it — the
     * preview is off by default when no `onPartial` is supplied.
     */
    partialMs?: number;
};
type DictationSession = {
    /** Resolves with the transcript, or null when nothing usable was captured. */
    readonly done: Promise<string | null>;
    /** Stop now and transcribe what was captured. */
    finish(): void;
    /** Abandon the capture without transcribing. */
    cancel(): void;
};
/**
 * Run one dictation turn. Returns the transcript (or null when the user said
 * nothing / the microphone or transcription failed).
 */
declare function runDictation(options: DictationOptions): DictationSession;

export { type DictationCapture, type DictationOptions, type DictationSession, type DictationState, type UtteranceSource, runDictation };
