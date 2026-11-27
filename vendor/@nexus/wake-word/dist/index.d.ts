/**
 * Wake-word contract (plan Part W).
 *
 * TRUST INVARIANTS (do not weaken):
 *  1. A wake word is NOT authentication. It only opens a voice session.
 *  2. A wake word must never satisfy 2FA / SCA / biometric approval / device
 *     trust, and must never trigger, approve, or confirm any command.
 *  3. Detection runs fully on-device. No audio leaves the device before a wake
 *     fires and the user has an authenticated voice session.
 *  4. A private wake sample (wav) is fetched by opaque ref, kept in memory only,
 *     never logged, never sent to a model or any remote service.
 *  5. Detection is not telemetry. A wake — and equally a *false positive* — is
 *     never reported to any backend, and no detection counters/analytics are
 *     transmitted. The backend only ever sees a transcript the user explicitly
 *     submits (an ordinary user message). See {@link WAKE_WORD_TRUST}
 *     `reportsDetectionsToBackend` / `isActivityTracker`.
 */
type WakeWordEngineKind = 'builtin' | 'custom_sample' | 'external';
type WakeWordSurface = 'app' | 'portal' | 'asset';
type WakeWordConfig = {
    /** Master switch. Default false — an engine must be explicitly enabled. */
    enabled: boolean;
    /** The spoken phrase, e.g. a character name. Display + prompt only. */
    phrase?: string;
    engine: WakeWordEngineKind;
    /** 0..1 detection sensitivity (engine-specific mapping). */
    sensitivity?: number;
    /** On mobile, require the foreground app to be unlocked (see appLock). */
    requireUnlocked?: boolean;
    /** Surfaces on which listening is allowed. */
    surfaces?: WakeWordSurface[];
    /**
     * Builtin engine model id, e.g. an openWakeWord `.onnx` name.
     * The artifact is resolved by the host, never a URL in the config.
     */
    modelId?: string;
    /** External engine id (bring-your-own, same interface). */
    externalEngineId?: string;
    /** Private wake-template ref (custom_sample). Never a public URL. */
    templateRef?: string;
    /** Private sample refs used to enrol a custom template on-device. */
    sampleRefs?: string[];
    /** Refuse to listen in the cloud: must always be true for v1. */
    onDeviceOnly?: boolean;
};
type WakeWordStatus = 'idle' | 'loading' | 'listening' | 'unavailable' | 'error' | 'stopped';
type WakeWordEngineStatus = {
    kind: WakeWordEngineKind;
    status: WakeWordStatus;
    /** Human-safe reason when status is `unavailable` / `error`. */
    message: string | null;
    /** True when the engine is genuinely detecting (never true for a stub). */
    detecting: boolean;
};
/** A single detection. `confidence` is engine-local and must not be treated as identity. */
type WakeWordDetection = {
    at: number;
    confidence: number | null;
    /** Opaque engine id (never audio, never PII). */
    engineId: string;
};
type WakeWordOnWake = (detection: WakeWordDetection) => void;
/**
 * Fetch a private artifact by opaque ref. Implementations MUST fetch from the
 * user's own device-visible storage (region private upload) and MUST NOT send
 * the bytes anywhere else.
 */
type WakeArtifactFetcher = (ref: string) => Promise<ArrayBuffer>;
/**
 * The pluggable engine. `start` may only be called after a successful `load`.
 * `onWake` fires at most once per activation; the caller is responsible for
 * opening the voice session and for stopping/re-arming listening.
 */
interface WakeWordEngine {
    readonly kind: WakeWordEngineKind;
    /** True when this engine can actually detect phrases on this device. */
    readonly available: boolean;
    getStatus(): WakeWordEngineStatus;
    load(config: WakeWordConfig, fetchArtifact?: WakeArtifactFetcher): Promise<void>;
    start(onWake: WakeWordOnWake): Promise<void>;
    stop(): void;
    dispose(): void;
}
/**
 * Roles a wake activation may drive. Deliberately only `open_voice_session`.
 * Adding an authorization-capable role here is a security regression.
 */
declare const WAKE_WORD_ALLOWED_ACTIONS: readonly ["open_voice_session"];
type WakeWordAllowedAction = (typeof WAKE_WORD_ALLOWED_ACTIONS)[number];
/** Documented, test-enforced guarantees about what a wake is NOT. */
declare const WAKE_WORD_TRUST: {
    readonly satisfiesAuthentication: false;
    readonly satisfiesTwoFactor: false;
    readonly satisfiesSca: false;
    readonly satisfiesBiometricApproval: false;
    readonly satisfiesDeviceTrust: false;
    readonly isSpeakerVerification: false;
    readonly mayTriggerCommand: false;
    readonly mayApproveCommand: false;
    readonly audioLeavesDeviceBeforeWake: false;
    /** No detection event (true positive OR false positive) is sent to a backend. */
    readonly reportsDetectionsToBackend: false;
    /** Wake listening is not an activity/usage tracker; it emits no telemetry. */
    readonly isActivityTracker: false;
    /** Nothing is sent anywhere until the user explicitly submits a transcript. */
    readonly transmitsOnlyOnUserSubmit: true;
};
declare function defaultWakeWordConfig(partial?: Partial<WakeWordConfig>): WakeWordConfig;
/** True when a spoken wake may, at most, open the voice surface for this agent. */
declare function wakeWordSurfaceLabel(surface: WakeWordSurface): string;

/**
 * On-device microphone capture for wake-word engines.
 *
 * This module owns the ONLY microphone path for wake detection. It:
 *  - requests `getUserMedia` (the host must already have permission),
 *  - runs a ScriptProcessor-free loop through an `AnalyserNode`,
 *  - hands raw PCM frames to a detector that lives entirely in the browser,
 *  - never sends audio anywhere.
 *
 * When WebAudio / getUserMedia is unavailable the source reports a clear
 * `unavailable` reason instead of pretending to listen.
 */
type WakeAudioFrame = Float32Array;
type WakeAudioSourceStatus = 'idle' | 'listening' | 'stopped' | 'unavailable' | 'error';
type WakeAudioSourceOptions = {
    /** Frames per second delivered to the detector (default 30). */
    framesPerSecond?: number;
    /** Samples per frame (16 kHz mono target; the browser resamples). */
    frameSamples?: number;
};
type WakeAudioFrameHandler = (frame: WakeAudioFrame) => void;
type WakeAudioSource = {
    readonly status: WakeAudioSourceStatus;
    readonly message: string | null;
    start(handler: WakeAudioFrameHandler): Promise<void>;
    stop(): void;
};
declare function createWakeAudioSource(opts?: WakeAudioSourceOptions): WakeAudioSource;
/** Root-mean-square level of a frame, for a mic indicator / silence gate. */
declare function frameRms(frame: Float32Array): number;

/**
 * Wake-word detectors (plan Part W).
 *
 * A detector consumes 16 kHz mono PCM frames and decides whether the phrase
 * fired. Detectors run entirely on-device and hold no network capability.
 *
 * Two implementations ship here:
 *  - {@link createOnnxDetector}: the real openWakeWord ONNX path. It is only
 *    usable when a host-provided ONNX runtime + model bytes are supplied.
 *  - {@link createStubDetector}: NEVER detects. Used so the full wiring can be
 *    exercised while the model artifact is missing; it reports `detecting:false`
 *    and the UI must surface "wake unavailable" rather than silently doing
 *    nothing.
 */

type WakeDetectorInput = {
    frame: WakeAudioFrame;
    /** ms timestamp of the frame. */
    at: number;
};
type WakeDetectorResult = {
    fired: boolean;
    confidence: number | null;
};
interface WakeWordDetector {
    readonly id: string;
    /** True when this detector can genuinely fire. A stub is always false. */
    readonly detecting: boolean;
    /** Reset internal buffers between activations. */
    reset(): void;
    push(input: WakeDetectorInput): WakeDetectorResult;
}
/**
 * Minimal ONNX runtime surface we rely on. The host injects an implementation
 * (onnxruntime-web / react-native-ort) so this package stays runtime-agnostic.
 */
type OnnxRuntimeLike = {
    InferenceSession: {
        create(bytes: Uint8Array): Promise<{
            run(feeds: Record<string, unknown>): Promise<Record<string, {
                data: Float32Array | number[];
            }>>;
        }>;
    };
    Tensor: new (type: string, data: Float32Array, dims: number[]) => unknown;
};
type OnnxDetectorOptions = {
    id: string;
    modelBytes: Uint8Array;
    runtime: OnnxRuntimeLike;
    /** Feature window in samples fed to the model, default 16 kHz * 1.28s. */
    windowSamples?: number;
    /** Confidence threshold, overridden by config sensitivity. */
    threshold?: number;
    inputName?: string;
    outputName?: string;
};
/**
 * Real openWakeWord-style detector. Feed it a sliding PCM window and it runs a
 * single ONNX session per frame. No network, no logging of audio.
 */
declare function createOnnxDetector(opts: OnnxDetectorOptions): WakeWordDetector;
type StubDetectorOptions = {
    id?: string;
    /**
     * Test-only escape hatch: forces a single fire on the Nth frame. Never wire
     * this to a real UI affordance.
     */
    fireOnFrame?: number;
    confidence?: number;
};
/**
 * A detector that NEVER detects for real. It is the default engine body while
 * the required ONNX model artifact is not bundled. It reports
 * `detecting: false` so callers must show "wake unavailable".
 */
declare function createStubDetector(opts?: StubDetectorOptions): WakeWordDetector;

/**
 * Custom-sample wake detection (plan Part W "pluggable custom-sample path").
 *
 * The user enrols a private phrase by recording one or more wav samples. We
 * derive a compact, non-invertible fingerprint (log-mel energy envelope) once,
 * keep it in memory, and spot the phrase by sliding-window normalised
 * correlation. This is intentionally a lightweight on-device approach: it is
 * not speaker verification and it never stores or transmits raw audio beyond
 * the device-local enrolment step.
 *
 * NOTE: the private wav is only ever read through the injected
 * `WakeArtifactFetcher`; this module never logs bytes or refs.
 */

type WakeTemplateFingerprint = {
    /** Normalised log-energy envelope, length = `frames`. */
    envelope: Float32Array;
    frames: number;
    sampleRate: number;
    hopSamples: number;
};
/**
 * Compute a fingerprint from mono float PCM. Public so hosts can pre-compute
 * templates on-device at enrolment time and store only the fingerprint.
 */
declare function fingerprintPcm(pcm: Float32Array, opts?: {
    sampleRate?: number;
    hopSamples?: number;
}): WakeTemplateFingerprint;
/** Normalised cross-correlation of a short window against the template. */
declare function templateScore(window: Float32Array, template: Float32Array): number;
type CustomSampleDetectorOptions = {
    id?: string;
    fingerprint: WakeTemplateFingerprint;
    /** Correlation threshold, derived from config sensitivity. */
    threshold?: number;
    /** Consecutive frames above threshold required to fire (debounce). */
    consecutive?: number;
    /** Frames skipped after firing so the phrase is not re-triggered. */
    cooldownFrames?: number;
};
/**
 * Detects a user-enrolled phrase by sliding the template over an incoming
 * envelope. On-device only; never sends the sample anywhere.
 */
declare function createCustomSampleDetector(opts: CustomSampleDetectorOptions): WakeWordDetector;

/**
 * WakeWordEngine implementations (plan Part W).
 *
 * `createWakeWordEngine()` is the single entry point used by chat surfaces.
 * It returns an engine that:
 *  - loads a detector (ONNX builtin, custom-sample, or external),
 *  - owns the on-device microphone path,
 *  - fires `onWake` at most once per activation,
 *  - NEVER authorizes anything.
 *
 * The builtin engine is a hard requirement of the spec. Because the openWakeWord
 * ONNX artifact is not vendored in this workspace, the builtin engine resolves
 * to a *stub detector* unless the host injects `{ runtime, modelBytes }`. A stub
 * detector reports `detecting: false` and `status: 'unavailable'`, so surfaces
 * must show "wake unavailable" and never present a listening affordance.
 */

/** Decode a mono 16-bit PCM wav to Float32 (device-local enrolment only). */
declare function decodeWavToFloat32(bytes: ArrayBuffer): Float32Array;
type WakeWordEngineDeps = {
    /**
     * Builtin ONNX runtime + model bytes. Without both, the builtin engine
     * degrades to the stub detector (unavailable, never detecting).
     */
    builtin?: {
        runtime: OnnxRuntimeLike;
        modelBytes: Uint8Array;
    };
    /** Custom-sample enrolment fingerprint (already computed on-device). */
    customSample?: {
        fingerprint: WakeTemplateFingerprint;
    };
    /** Bring-your-own engine for a host-provided detector factory. */
    external?: {
        kind: WakeWordEngineKind;
        create: (config: WakeWordConfig) => WakeWordDetector;
    };
    audio?: WakeAudioSourceOptions;
};
declare class DefaultWakeWordEngine implements WakeWordEngine {
    readonly kind: WakeWordEngineKind;
    private readonly deps;
    private readonly audio;
    private detector;
    private config;
    private status;
    private message;
    private onWake;
    private firedThisActivation;
    constructor(kind: WakeWordEngineKind, deps: WakeWordEngineDeps);
    /** A stub/no-runtime engine can never genuinely detect. */
    get available(): boolean;
    getStatus(): WakeWordEngineStatus;
    load(config: WakeWordConfig, fetchArtifact?: WakeArtifactFetcher): Promise<void>;
    private resolveDetector;
    /**
     * Enrol a custom template from a private wav ref. The bytes stay in memory;
     * only the derived fingerprint is retained. The ref and bytes are never logged.
     */
    enrolFromRef(ref: string, fetchArtifact: WakeArtifactFetcher): Promise<WakeTemplateFingerprint | null>;
    start(onWake: WakeWordOnWake): Promise<void>;
    private handleFrame;
    stop(): void;
    dispose(): void;
}
/**
 * Create the wake-word engine for a surface. Defaults to the builtin engine so
 * callers get the spec'd shape even when no artifacts are present.
 */
declare function createWakeWordEngine(deps?: WakeWordEngineDeps, kind?: WakeWordEngineKind): WakeWordEngine;

/**
 * Wake-word listening controller (plan Part W2/W3 wiring).
 *
 * A surface-local controller that gates wake listening on:
 *  - an explicit user opt-in,
 *  - the chat surface being open,
 *  - (mobile) the app being unlocked when `requireUnlocked` is set.
 *
 * CRITICAL INVARIANT: `onWake` can ONLY request the voice session opener passed
 * to `arm()`. This controller has no access to the command dispatcher and never
 * exposes any authentication/approval capability. See `WAKE_WORD_TRUST`.
 */

type WakeListeningState = 'off' /** user has not opted in, or config disabled */ | 'wake_listening' /** armed, waiting for the phrase */ | 'opening' /** phrase fired, opening the voice session */ | 'active' /** voice session open, listening paused */ | 'unavailable' /** engine cannot detect on this device */ | 'suspended'; /** surface hidden / app locked */
type WakeDictationOpenRequest = {
    reason: 'wake_word';
    detection: WakeWordDetection;
    surface: WakeWordSurface;
    /** Always false: wake never proves identity. */
    authenticated: false;
};
type WakeWordControllerOptions = {
    engine: WakeWordEngine;
    config: WakeWordConfig;
    surface: WakeWordSurface;
    /** Opens the voice session. Must not authenticate or run commands. */
    openVoiceSession: (request: WakeDictationOpenRequest) => void | Promise<void>;
    /** Observability only; must not carry audio or refs. */
    onStateChange?: (state: WakeListeningState, status: WakeWordEngineStatus) => void;
    /** Mobile lock gate. Return false to keep listening suspended. */
    isUnlocked?: () => boolean;
    /** Whether the chat surface is currently visible/open. */
    isSurfaceOpen?: () => boolean;
};
declare class WakeWordController {
    private readonly engine;
    private readonly config;
    private readonly surface;
    private readonly openVoiceSession;
    private readonly onStateChange;
    private readonly isUnlocked;
    private readonly isSurfaceOpen;
    private optedIn;
    private state;
    private armed;
    private disposed;
    constructor(opts: WakeWordControllerOptions);
    getState(): WakeListeningState;
    getStatus(): WakeWordEngineStatus;
    /** True only when a real detector is armed and the gates are satisfied. */
    isListening(): boolean;
    private setState;
    /** Does the surface gate allow listening right now? */
    private gatesOpen;
    /** User toggles wake listening on. */
    optIn(): Promise<boolean>;
    optOut(): void;
    /** (Re)arm listening when all gates are open. */
    arm(): Promise<boolean>;
    private availableToStart;
    disarm(): void;
    /** Called when the voice session becomes active; pause listening. */
    suspendForSession(): void;
    /** Called when the voice session ends; re-arm if still opted in. */
    resumeAfterSession(): Promise<boolean>;
    /** App locked / surface closed: gate off without losing the opt-in. */
    suspend(): void;
    private handleWake;
    dispose(): void;
}

export { type CustomSampleDetectorOptions, DefaultWakeWordEngine, type OnnxDetectorOptions, type OnnxRuntimeLike, type StubDetectorOptions, WAKE_WORD_ALLOWED_ACTIONS, WAKE_WORD_TRUST, type WakeArtifactFetcher, type WakeAudioFrame, type WakeAudioFrameHandler, type WakeAudioSource, type WakeAudioSourceOptions, type WakeAudioSourceStatus, type WakeDetectorInput, type WakeDetectorResult, type WakeDictationOpenRequest, type WakeListeningState, type WakeTemplateFingerprint, type WakeWordAllowedAction, type WakeWordConfig, WakeWordController, type WakeWordControllerOptions, type WakeWordDetection, type WakeWordDetector, type WakeWordEngine, type WakeWordEngineDeps, type WakeWordEngineKind, type WakeWordEngineStatus, type WakeWordOnWake, type WakeWordStatus, type WakeWordSurface, createCustomSampleDetector, createOnnxDetector, createStubDetector, createWakeAudioSource, createWakeWordEngine, decodeWavToFloat32, defaultWakeWordConfig, fingerprintPcm, frameRms, templateScore, wakeWordSurfaceLabel };
