/**
 * Shared microphone stream graph.
 *
 * Every browser capture feature needs the same thing: contiguous 16 kHz mono
 * PCM frames from a microphone. The naive approach is one `getUserMedia` +
 * `AudioContext` per feature, so an app that listens for wake words, dictates an
 * utterance and draws a level meter holds three independent capture streams on
 * the same physical device — wasteful, and a common source of "device busy" /
 * echo / permission churn.
 *
 * This module owns **exactly one** stream per device id and fans the frames out
 * to every interested subscriber (wake detection, dictation capture, meter).
 * Subscribers are ref-counted: the stream is opened on the first acquire and
 * released when the last handle is released.
 *
 * Frames are delivered **contiguously** (no dropped samples), which the STT
 * segmenter needs — it transcribes whole speech segments, so gaps would corrupt
 * the audio it sends to the local speech model. The preferred path is a
 * `ScriptProcessorNode` with a fallback to analyser polling. Capture is
 * requested at 16 kHz so the sample rate the STT engine reports matches what the
 * model expects; audio is re-chunked into fixed-size frames so the cadence is
 * deterministic regardless of the browser's block size.
 *
 * TRUST: this never records to disk and never sends audio anywhere. Frames only
 * reach the subscribers that asked for them.
 */

type MicAcquireOptions = {
    /** Specific input device (`MediaDeviceInfo.deviceId`); null/omitted = OS default. */
    deviceId?: string | null;
    /** Called with contiguous PCM frames until the handle is released. */
    onFrame: (frame: Float32Array) => void;
    /** Frames per second for the analyser fallback (default 30). */
    framesPerSecond?: number;
    /** Preferred delivered frame size (default 512 samples). */
    frameSamples?: number;
    /** Preferred capture rate; the browser resamples the mic to this (default 16000). */
    preferredSampleRate?: number;
};
type MicStreamHandle = {
    /** Sample rate of the delivered frames (Hz). */
    readonly sampleRate: number;
    /** Frame size delivered to `onFrame` (samples). */
    readonly frameSamples: number;
    /** True while frames are still being delivered. */
    readonly active: boolean;
    /** Release this subscriber; the device stream closes on the last release. */
    release(): void;
};
type MicStreamGraph = {
    /**
     * Subscribe to a device's frames, opening the stream if needed. Resolves with
     * a handle whose `release()` detaches this subscriber.
     */
    acquire(options: MicAcquireOptions): Promise<MicStreamHandle>;
    /** The current sample rate for a device, or null when it is not open. */
    sampleRate(deviceId?: string | null): number | null;
    /** Number of live streams (one per open device). */
    readonly size: number;
    /** The device keys currently open (the OS default key is `default`). */
    keys(): string[];
    /** Force-close every stream and drop all subscribers. */
    stopAll(): void;
};
declare function createMicStreamGraph(): MicStreamGraph;

export { type MicAcquireOptions as M, type MicStreamGraph as a, type MicStreamHandle as b, createMicStreamGraph as c };
