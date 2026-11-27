"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  DefaultWakeWordEngine: () => DefaultWakeWordEngine,
  WAKE_WORD_ALLOWED_ACTIONS: () => WAKE_WORD_ALLOWED_ACTIONS,
  WAKE_WORD_TRUST: () => WAKE_WORD_TRUST,
  WakeWordController: () => WakeWordController,
  createCustomSampleDetector: () => createCustomSampleDetector,
  createOnnxDetector: () => createOnnxDetector,
  createStubDetector: () => createStubDetector,
  createWakeAudioSource: () => createWakeAudioSource,
  createWakeWordEngine: () => createWakeWordEngine,
  decodeWavToFloat32: () => decodeWavToFloat32,
  defaultWakeWordConfig: () => defaultWakeWordConfig,
  fingerprintPcm: () => fingerprintPcm,
  frameRms: () => frameRms,
  templateScore: () => templateScore,
  wakeWordSurfaceLabel: () => wakeWordSurfaceLabel
});
module.exports = __toCommonJS(index_exports);

// src/types.ts
var WAKE_WORD_ALLOWED_ACTIONS = ["open_voice_session"];
var WAKE_WORD_TRUST = {
  satisfiesAuthentication: false,
  satisfiesTwoFactor: false,
  satisfiesSca: false,
  satisfiesBiometricApproval: false,
  satisfiesDeviceTrust: false,
  isSpeakerVerification: false,
  mayTriggerCommand: false,
  mayApproveCommand: false,
  audioLeavesDeviceBeforeWake: false,
  /** No detection event (true positive OR false positive) is sent to a backend. */
  reportsDetectionsToBackend: false,
  /** Wake listening is not an activity/usage tracker; it emits no telemetry. */
  isActivityTracker: false,
  /** Nothing is sent anywhere until the user explicitly submits a transcript. */
  transmitsOnlyOnUserSubmit: true
};
function defaultWakeWordConfig(partial = {}) {
  const { onDeviceOnly: _ignored, ...rest } = partial;
  return {
    enabled: false,
    engine: "builtin",
    sensitivity: 0.5,
    requireUnlocked: true,
    surfaces: ["app", "portal"],
    ...rest,
    // Never allow a caller to relax on-device-only for v1.
    onDeviceOnly: true
  };
}
function wakeWordSurfaceLabel(surface) {
  return surface === "portal" ? "Portal" : surface === "app" ? "App" : "Asset";
}

// src/audio-source.ts
function audioGlobals() {
  return globalThis;
}
function createWakeAudioSource(opts = {}) {
  const framesPerSecond = opts.framesPerSecond ?? 30;
  const frameSamples = opts.frameSamples ?? 512;
  const intervalMs = Math.max(10, Math.round(1e3 / framesPerSecond));
  let status = "idle";
  let message = null;
  let timer = null;
  let stream = null;
  let context = null;
  let analyser = null;
  let buffer = null;
  let handler = null;
  const stop = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    try {
      analyser?.disconnect();
    } catch {
    }
    analyser = null;
    try {
      stream?.getTracks?.().forEach((t) => t.stop());
    } catch {
    }
    stream = null;
    try {
      void context?.close?.();
    } catch {
    }
    context = null;
    buffer = null;
    if (status !== "unavailable" && status !== "error") status = "stopped";
  };
  return {
    get status() {
      return status;
    },
    get message() {
      return message;
    },
    async start(nextHandler) {
      const g = audioGlobals();
      const getUserMedia = g.navigator?.mediaDevices?.getUserMedia;
      const Ctor = g.AudioContext || g.webkitAudioContext;
      if (!getUserMedia) {
        status = "unavailable";
        message = "Microphone capture unavailable (no getUserMedia).";
        return;
      }
      if (!Ctor) {
        status = "unavailable";
        message = "Web Audio unavailable for on-device wake detection.";
        return;
      }
      try {
        stream = await getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true
          }
        });
        context = new Ctor();
        const source = context.createMediaStreamSource(stream);
        analyser = context.createAnalyser();
        analyser.fftSize = Math.max(256, frameSamples);
        source.connect(analyser);
        buffer = new Float32Array(analyser.fftSize);
        handler = nextHandler;
        status = "listening";
        message = null;
        timer = setInterval(() => {
          if (!analyser || !buffer || !handler) return;
          analyser.getFloatTimeDomainData(buffer);
          handler(buffer);
        }, intervalMs);
      } catch (err) {
        status = "error";
        message = err instanceof Error ? err.message : "Wake audio capture failed.";
        stop();
      }
    },
    stop
  };
}
function frameRms(frame) {
  if (!frame.length) return 0;
  let sum = 0;
  for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i];
  return Math.sqrt(sum / frame.length);
}

// src/detector.ts
function createOnnxDetector(opts) {
  const windowSamples = opts.windowSamples ?? 20480;
  const threshold = opts.threshold ?? 0.5;
  const inputName = opts.inputName ?? "input";
  const outputName = opts.outputName ?? "output";
  let session = null;
  let loading = null;
  let ring = new Float32Array(windowSamples);
  let filled = 0;
  let inFlight = false;
  const queue = [];
  const ensure = () => {
    if (session || loading) return loading;
    loading = opts.runtime.InferenceSession.create(opts.modelBytes).then((s) => {
      session = s;
    });
    return loading;
  };
  const score = async (at) => {
    if (!session) return;
    inFlight = true;
    try {
      const tensor = new opts.runtime.Tensor("float32", ring.slice(), [1, windowSamples]);
      const out = await session.run({ [inputName]: tensor });
      const raw = out[outputName]?.data;
      if (!raw) return;
      const confidence = typeof raw[0] === "number" ? raw[0] : 0;
      if (confidence >= threshold) queue.push({ at, confidence });
    } catch {
    } finally {
      inFlight = false;
    }
  };
  return {
    id: opts.id,
    detecting: true,
    reset() {
      ring = new Float32Array(windowSamples);
      filled = 0;
      queue.length = 0;
    },
    push({ frame, at }) {
      const hit = queue.shift();
      if (hit) return { fired: true, confidence: hit.confidence };
      if (frame.length >= windowSamples) {
        ring.set(frame.subarray(frame.length - windowSamples));
        filled = windowSamples;
      } else {
        ring.copyWithin(0, frame.length);
        ring.set(frame, windowSamples - frame.length);
        filled = Math.min(windowSamples, filled + frame.length);
      }
      if (frameRms(frame) < 5e-4) {
        return { fired: false, confidence: null };
      }
      if (filled < windowSamples) {
        void ensure();
        return { fired: false, confidence: null };
      }
      if (!inFlight) void score(at);
      return { fired: false, confidence: null };
    }
  };
}
function createStubDetector(opts = {}) {
  let frames = 0;
  return {
    id: opts.id ?? "stub",
    detecting: false,
    reset() {
      frames = 0;
    },
    push() {
      frames += 1;
      if (opts.fireOnFrame && frames === opts.fireOnFrame) {
        return { fired: true, confidence: opts.confidence ?? 1 };
      }
      return { fired: false, confidence: null };
    }
  };
}

// src/custom-sample.ts
var DEFAULT_SAMPLE_RATE = 16e3;
var DEFAULT_HOP = 512;
function fingerprintPcm(pcm, opts = {}) {
  const sampleRate = opts.sampleRate ?? DEFAULT_SAMPLE_RATE;
  const hopSamples = opts.hopSamples ?? DEFAULT_HOP;
  const frames = Math.max(1, Math.floor(pcm.length / hopSamples));
  const envelope = new Float32Array(frames);
  let lo = Infinity;
  let hi = -Infinity;
  for (let f = 0; f < frames; f++) {
    const start = f * hopSamples;
    let sum = 0;
    for (let i = start; i < start + hopSamples && i < pcm.length; i++) {
      const v = pcm[i];
      sum += v * v;
    }
    const rms = Math.sqrt(sum / hopSamples);
    const e = Math.log10(rms + 1e-6);
    envelope[f] = e;
    if (e < lo) lo = e;
    if (e > hi) hi = e;
  }
  const mean = envelope.reduce((a, b) => a + b, 0) / frames;
  let varSum = 0;
  for (let f = 0; f < frames; f++) {
    envelope[f] = envelope[f] - mean;
    varSum += envelope[f] * envelope[f];
  }
  const std = Math.sqrt(varSum / frames) || 1;
  for (let f = 0; f < frames; f++) envelope[f] = envelope[f] / std;
  void lo;
  void hi;
  return { envelope, frames, sampleRate, hopSamples };
}
function templateScore(window, template) {
  const n = Math.min(window.length, template.length);
  if (n < 8) return 0;
  let dot = 0;
  let wa = 0;
  let ta = 0;
  for (let i = 0; i < n; i++) {
    dot += window[i] * template[i];
    wa += window[i] * window[i];
    ta += template[i] * template[i];
  }
  const denom = Math.sqrt(wa) * Math.sqrt(ta);
  return denom === 0 ? 0 : dot / denom;
}
function createCustomSampleDetector(opts) {
  const template = opts.fingerprint.envelope;
  const threshold = opts.threshold ?? 0.82;
  const needConsecutive = Math.max(1, opts.consecutive ?? 2);
  const cooldownFrames = Math.max(0, opts.cooldownFrames ?? 40);
  const hop = opts.fingerprint.hopSamples;
  const capacity = Math.max(template.length * 2, 128);
  const recent = new Float32Array(capacity);
  let write = 0;
  let count = 0;
  let hits = 0;
  let cooldown = 0;
  const pushEnvelope = (value) => {
    recent[write] = value;
    write = (write + 1) % capacity;
    count = Math.min(count + 1, capacity);
  };
  const readWindow = () => {
    const out = new Float32Array(template.length);
    for (let i = 0; i < template.length; i++) {
      const idx = (write - template.length + i + capacity) % capacity;
      out[i] = recent[idx];
    }
    return out;
  };
  return {
    id: opts.id ?? "custom-sample",
    detecting: true,
    reset() {
      recent.fill(0);
      write = 0;
      count = 0;
      hits = 0;
      cooldown = 0;
    },
    push({ frame, at }) {
      void at;
      if (cooldown > 0) {
        cooldown -= 1;
        return { fired: false, confidence: null };
      }
      const steps = Math.max(1, Math.round(frame.length / hop));
      const rms = frameRms(frame);
      const e = Math.log10(rms + 1e-6);
      for (let s = 0; s < steps; s++) pushEnvelope(e);
      if (count < template.length) return { fired: false, confidence: null };
      const win = readWindow();
      const mean = win.reduce((a, b) => a + b, 0) / win.length;
      let varSum = 0;
      for (let i = 0; i < win.length; i++) {
        win[i] = win[i] - mean;
        varSum += win[i] * win[i];
      }
      const std = Math.sqrt(varSum / win.length) || 1;
      for (let i = 0; i < win.length; i++) win[i] = win[i] / std;
      const score = templateScore(win, template);
      if (score >= threshold) {
        hits += 1;
        if (hits >= needConsecutive) {
          hits = 0;
          cooldown = cooldownFrames;
          return { fired: true, confidence: Math.min(1, score) };
        }
      } else {
        hits = 0;
      }
      return { fired: false, confidence: null };
    }
  };
}

// src/engine.ts
function decodeWavToFloat32(bytes) {
  const view = new DataView(bytes);
  if (view.byteLength < 44) return new Float32Array(0);
  const riff = String.fromCharCode(view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
  if (riff !== "RIFF") return new Float32Array(0);
  let offset = 12;
  let dataOffset = -1;
  let dataLength = 0;
  let channels = 1;
  let bitsPerSample = 16;
  while (offset + 8 <= view.byteLength) {
    const id = String.fromCharCode(
      view.getUint8(offset),
      view.getUint8(offset + 1),
      view.getUint8(offset + 2),
      view.getUint8(offset + 3)
    );
    const size = view.getUint32(offset + 4, true);
    const body = offset + 8;
    if (id === "fmt ") {
      channels = view.getUint16(body + 2, true) || 1;
      bitsPerSample = view.getUint16(body + 14, true) || 16;
    } else if (id === "data") {
      dataOffset = body;
      dataLength = size;
      break;
    }
    offset = body + size + size % 2;
  }
  if (dataOffset < 0 || bitsPerSample !== 16) return new Float32Array(0);
  const available = Math.min(dataLength, view.byteLength - dataOffset);
  const frames = Math.floor(available / 2 / channels);
  const out = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    const idx = dataOffset + i * channels * 2;
    out[i] = view.getInt16(idx, true) / 32768;
  }
  return out;
}
function sensitivityToThreshold(sensitivity, base) {
  const s = typeof sensitivity === "number" ? Math.min(1, Math.max(0, sensitivity)) : 0.5;
  return Math.min(0.99, Math.max(0.05, base - (s - 0.5) * 0.4));
}
var DefaultWakeWordEngine = class {
  constructor(kind, deps) {
    this.detector = null;
    this.config = defaultWakeWordConfig();
    this.status = "idle";
    this.message = null;
    this.onWake = null;
    this.firedThisActivation = false;
    this.kind = kind;
    this.deps = deps;
    this.audio = createWakeAudioSource(deps.audio);
  }
  /** A stub/no-runtime engine can never genuinely detect. */
  get available() {
    if (this.detector) return this.detector.detecting;
    if (this.kind === "builtin") return Boolean(this.deps.builtin);
    if (this.kind === "custom_sample") return Boolean(this.deps.customSample);
    return Boolean(this.deps.external);
  }
  getStatus() {
    return {
      kind: this.kind,
      status: this.status,
      message: this.message,
      detecting: this.status === "listening" && (this.detector?.detecting ?? false)
    };
  }
  async load(config, fetchArtifact) {
    this.config = defaultWakeWordConfig(config);
    this.status = "loading";
    this.message = null;
    try {
      this.detector = await this.resolveDetector(this.config, fetchArtifact);
      this.status = "idle";
      if (!this.available) {
        this.status = "unavailable";
        this.message = this.kind === "builtin" ? "Wake-word model artifact not installed on this device." : "Wake-word engine not configured for this surface.";
      }
    } catch (err) {
      this.status = "error";
      this.message = err instanceof Error ? err.message : "Wake-word engine failed to load.";
      this.detector = null;
    }
  }
  async resolveDetector(config, fetchArtifact) {
    if (config.engine === "external") {
      if (!this.deps.external) return null;
      return this.deps.external.create(config);
    }
    if (config.engine === "custom_sample") {
      if (this.deps.customSample) {
        return createCustomSampleDetector({
          fingerprint: this.deps.customSample.fingerprint,
          threshold: sensitivityToThreshold(config.sensitivity, 0.82)
        });
      }
      const ref = config.templateRef ?? config.sampleRefs?.[0];
      if (ref && fetchArtifact) {
        const fingerprint = await this.enrolFromRef(ref, fetchArtifact);
        if (fingerprint) {
          return createCustomSampleDetector({
            fingerprint,
            threshold: sensitivityToThreshold(config.sensitivity, 0.82)
          });
        }
      }
      return createStubDetector({ id: "custom-sample-unavailable" });
    }
    if (this.deps.builtin) {
      return createOnnxDetector({
        id: config.modelId ?? "openwakeword",
        modelBytes: this.deps.builtin.modelBytes,
        runtime: this.deps.builtin.runtime,
        threshold: sensitivityToThreshold(config.sensitivity, 0.5)
      });
    }
    return createStubDetector({ id: config.modelId ?? "openwakeword-stub" });
  }
  /**
   * Enrol a custom template from a private wav ref. The bytes stay in memory;
   * only the derived fingerprint is retained. The ref and bytes are never logged.
   */
  async enrolFromRef(ref, fetchArtifact) {
    try {
      const bytes = await fetchArtifact(ref);
      const pcm = decodeWavToFloat32(bytes);
      if (!pcm.length) return null;
      return fingerprintPcm(pcm);
    } catch {
      return null;
    }
  }
  async start(onWake) {
    if (!this.config.enabled) {
      this.status = "stopped";
      this.message = "Wake word is disabled.";
      return;
    }
    if (!this.detector) {
      this.status = "unavailable";
      this.message = "Wake-word engine is not loaded.";
      return;
    }
    if (!this.detector.detecting) {
      this.status = "unavailable";
      this.message = "Wake-word detection is unavailable on this device.";
      return;
    }
    this.onWake = onWake;
    this.firedThisActivation = false;
    this.detector.reset();
    await this.audio.start((frame) => this.handleFrame(frame));
    if (this.audio.status !== "listening") {
      this.status = this.audio.status === "unavailable" ? "unavailable" : "error";
      this.message = this.audio.message ?? "Microphone is unavailable.";
    } else {
      this.status = "listening";
      this.message = null;
    }
  }
  handleFrame(frame) {
    if (!this.detector || this.firedThisActivation) return;
    const result = this.detector.push({ frame, at: Date.now() });
    if (!result.fired) return;
    this.firedThisActivation = true;
    const detection = {
      at: Date.now(),
      confidence: result.confidence,
      engineId: this.detector.id
    };
    try {
      this.onWake?.(detection);
    } catch {
    }
  }
  stop() {
    this.audio.stop();
    this.detector?.reset();
    if (this.status !== "unavailable" && this.status !== "error") this.status = "stopped";
  }
  dispose() {
    this.stop();
    this.detector = null;
    this.onWake = null;
    this.status = "idle";
  }
};
function createWakeWordEngine(deps = {}, kind = "builtin") {
  return new DefaultWakeWordEngine(kind, deps);
}

// src/controller.ts
var WakeWordController = class {
  constructor(opts) {
    this.optedIn = false;
    this.state = "off";
    this.armed = false;
    this.disposed = false;
    this.engine = opts.engine;
    this.config = opts.config;
    this.surface = opts.surface;
    this.openVoiceSession = opts.openVoiceSession;
    this.onStateChange = opts.onStateChange;
    this.isUnlocked = opts.isUnlocked ?? (() => true);
    this.isSurfaceOpen = opts.isSurfaceOpen ?? (() => true);
  }
  getState() {
    return this.state;
  }
  getStatus() {
    return this.engine.getStatus();
  }
  /** True only when a real detector is armed and the gates are satisfied. */
  isListening() {
    return this.state === "wake_listening" && this.engine.getStatus().detecting;
  }
  setState(next) {
    if (this.state === next) return;
    this.state = next;
    this.onStateChange?.(next, this.engine.getStatus());
  }
  /** Does the surface gate allow listening right now? */
  gatesOpen() {
    if (!this.config.enabled) return false;
    if (this.config.requireUnlocked && !this.isUnlocked()) return false;
    if (this.config.surfaces && !this.config.surfaces.includes(this.surface)) return false;
    if (!this.isSurfaceOpen()) return false;
    return true;
  }
  /** User toggles wake listening on. */
  async optIn() {
    if (this.disposed) return false;
    this.optedIn = true;
    return this.arm();
  }
  optOut() {
    this.optedIn = false;
    this.disarm();
    this.setState("off");
  }
  /** (Re)arm listening when all gates are open. */
  async arm() {
    if (this.disposed || !this.optedIn) return false;
    if (!this.gatesOpen()) {
      this.setState(this.state === "off" ? "off" : "suspended");
      return false;
    }
    const status = this.engine.getStatus();
    if (status.status !== "listening" && !this.availableToStart(status)) {
      this.setState("unavailable");
      return false;
    }
    if (!this.armed) {
      await this.engine.load(this.config);
      await this.engine.start((detection) => this.handleWake(detection));
      this.armed = true;
    }
    const after = this.engine.getStatus();
    if (after.detecting) {
      this.setState("wake_listening");
      return true;
    }
    this.setState(after.status === "unavailable" ? "unavailable" : "off");
    return false;
  }
  availableToStart(status) {
    return status.status === "idle" || status.status === "stopped" || status.status === "listening";
  }
  disarm() {
    if (!this.armed) return;
    this.engine.stop();
    this.armed = false;
  }
  /** Called when the voice session becomes active; pause listening. */
  suspendForSession() {
    this.disarm();
    if (this.optedIn && this.gatesOpen()) this.setState("active");
    else this.setState("suspended");
  }
  /** Called when the voice session ends; re-arm if still opted in. */
  async resumeAfterSession() {
    if (!this.optedIn) return false;
    return this.arm();
  }
  /** App locked / surface closed: gate off without losing the opt-in. */
  suspend() {
    this.disarm();
    if (this.optedIn) this.setState("suspended");
  }
  handleWake(detection) {
    this.disarm();
    this.setState("opening");
    void Promise.resolve(
      this.openVoiceSession({
        reason: "wake_word",
        detection,
        surface: this.surface,
        authenticated: false
      })
    ).catch(() => {
      if (this.optedIn) void this.arm();
    });
  }
  dispose() {
    this.disposed = true;
    this.disarm();
    this.engine.dispose();
    this.setState("off");
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DefaultWakeWordEngine,
  WAKE_WORD_ALLOWED_ACTIONS,
  WAKE_WORD_TRUST,
  WakeWordController,
  createCustomSampleDetector,
  createOnnxDetector,
  createStubDetector,
  createWakeAudioSource,
  createWakeWordEngine,
  decodeWavToFloat32,
  defaultWakeWordConfig,
  fingerprintPcm,
  frameRms,
  templateScore,
  wakeWordSurfaceLabel
});
