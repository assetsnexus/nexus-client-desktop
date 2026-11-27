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
  MIN_SPEECH_MS_FOR_MULTI_TOKEN: () => MIN_SPEECH_MS_FOR_MULTI_TOKEN,
  MIN_SPEECH_MS_FOR_SHORT_UTTERANCE: () => MIN_SPEECH_MS_FOR_SHORT_UTTERANCE,
  TRANSCRIPT_FILLER_WORDS: () => TRANSCRIPT_FILLER_WORDS,
  annotateTranscriptTokens: () => annotateTranscriptTokens,
  concatPcm: () => concatPcm,
  createAudioBatchRecorder: () => createAudioBatchRecorder,
  createMicStreamGraph: () => createMicStreamGraph,
  createPreRollBuffer: () => createPreRollBuffer,
  createPreviewSource: () => createPreviewSource,
  createSegmenter: () => createSegmenter,
  createSileroSegmenter: () => createSileroSegmenter,
  encodeWavBlob: () => encodeWavBlob,
  firstMatchingPhraseIndex: () => firstMatchingPhraseIndex,
  frameRms: () => frameRms,
  hasAudio: () => hasAudio,
  isFillerOnlyTranscript: () => isFillerOnlyTranscript,
  isPlausibleSpeechTranscript: () => isPlausibleSpeechTranscript,
  isRepetitionTranscript: () => isRepetitionTranscript,
  normalizePhraseText: () => normalizePhraseText,
  pickTranscriber: () => pickTranscriber,
  runDictation: () => runDictation,
  transcriptAddressesPhrase: () => transcriptAddressesPhrase
});
module.exports = __toCommonJS(index_exports);

// src/shared/phrase.ts
function normalizePhraseText(raw) {
  const text = (raw ?? "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
  return { text, tokens: text ? text.split(" ") : [] };
}
function transcriptAddressesPhrase(transcript, phrase) {
  const p = normalizePhraseText(phrase);
  if (!p.tokens.length) return false;
  const t = normalizePhraseText(transcript);
  if (t.tokens.length < p.tokens.length) return false;
  for (let i = 0; i + p.tokens.length <= t.tokens.length; i++) {
    let hit = true;
    for (let j = 0; j < p.tokens.length; j++) {
      if (t.tokens[i + j] !== p.tokens[j]) {
        hit = false;
        break;
      }
    }
    if (hit) return true;
  }
  return false;
}
function firstMatchingPhraseIndex(transcript, phrases) {
  let best = -1;
  let bestWords = -1;
  for (let i = 0; i < phrases.length; i++) {
    const words = normalizePhraseText(phrases[i]).tokens.length;
    if (words === 0) continue;
    if (!transcriptAddressesPhrase(transcript, phrases[i])) continue;
    if (words > bestWords) {
      bestWords = words;
      best = i;
    }
  }
  return best;
}
function annotateTranscriptTokens(transcript, phrases) {
  const raws = (transcript ?? "").split(/\s+/).filter(Boolean);
  const normTokens = [];
  const normToRaw = [];
  raws.forEach((raw, index) => {
    for (const token of normalizePhraseText(raw).tokens) {
      normTokens.push(token);
      normToRaw.push(index);
    }
  });
  const wake = new Array(raws.length).fill(false);
  for (const phrase of phrases) {
    const p = normalizePhraseText(phrase).tokens;
    if (!p.length) continue;
    for (let i = 0; i + p.length <= normTokens.length; i++) {
      let hit = true;
      for (let j = 0; j < p.length; j++) {
        if (normTokens[i + j] !== p[j]) {
          hit = false;
          break;
        }
      }
      if (!hit) continue;
      for (let j = 0; j < p.length; j++) wake[normToRaw[i + j]] = true;
    }
  }
  const out = [];
  raws.forEach((raw, index) => {
    if (!normalizePhraseText(raw).tokens.length) return;
    out.push({ text: raw, wake: wake[index] });
  });
  return out;
}

// src/shared/rms.ts
function frameRms(frame) {
  if (!frame.length) return 0;
  let sum = 0;
  for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i];
  return Math.sqrt(sum / frame.length);
}
function concatPcm(chunks) {
  if (chunks.length === 1) return chunks[0];
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const out = new Float32Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

// src/mic/stream-graph.ts
var DEFAULT_SAMPLE_RATE = 16e3;
var DEFAULT_FRAME_SAMPLES = 512;
function deviceKey(deviceId) {
  return deviceId ? `device:${deviceId}` : "default";
}
function audioGlobals() {
  return globalThis;
}
function createMicStreamGraph() {
  const devices = /* @__PURE__ */ new Map();
  function deliver(entry, chunk) {
    if (entry.subscribers.size === 0 || chunk.length === 0) return;
    const size = entry.frameSamples;
    let offset = 0;
    while (offset < chunk.length) {
      const take = Math.min(size - entry.pendingSamples, chunk.length - offset);
      entry.pending.push(chunk.subarray(offset, offset + take));
      entry.pendingSamples += take;
      offset += take;
      if (entry.pendingSamples < size) break;
      let frame;
      if (entry.pending.length === 1) {
        frame = entry.pending[0];
      } else {
        frame = new Float32Array(size);
        let o = 0;
        for (const part of entry.pending) {
          frame.set(part, o);
          o += part.length;
        }
      }
      entry.pending = [];
      entry.pendingSamples = 0;
      for (const sub of entry.subscribers) sub.onFrame(frame);
    }
  }
  function teardown(entry) {
    if (entry.timer) {
      clearInterval(entry.timer);
      entry.timer = null;
    }
    if (entry.processor) {
      entry.processor.onaudioprocess = null;
      try {
        entry.processor.disconnect();
      } catch {
      }
      entry.processor = null;
    }
    try {
      entry.sink?.disconnect();
    } catch {
    }
    entry.sink = null;
    try {
      entry.analyser?.disconnect();
    } catch {
    }
    entry.analyser = null;
    try {
      entry.stream?.getTracks?.().forEach((track) => track.stop());
    } catch {
    }
    entry.stream = null;
    try {
      void entry.context?.close?.();
    } catch {
    }
    entry.context = null;
    entry.buffer = null;
    entry.pending = [];
    entry.pendingSamples = 0;
    entry.subscribers.clear();
    devices.delete(entry.key);
  }
  async function openDevice(key, deviceId, options) {
    const g = audioGlobals();
    const mediaDevices = g.navigator?.mediaDevices;
    const getUserMedia = mediaDevices?.getUserMedia?.bind(mediaDevices);
    const Ctor = g.AudioContext || g.webkitAudioContext;
    if (!getUserMedia || !Ctor) return null;
    const intervalMs = Math.max(10, Math.round(1e3 / options.framesPerSecond));
    const entry = {
      key,
      deviceId,
      stream: null,
      context: null,
      processor: null,
      sink: null,
      timer: null,
      analyser: null,
      buffer: null,
      sampleRate: options.preferredSampleRate,
      frameSamples: options.frameSamples,
      subscribers: /* @__PURE__ */ new Set(),
      pending: [],
      pendingSamples: 0
    };
    try {
      entry.stream = await getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          ...deviceId ? { deviceId: { exact: deviceId } } : {}
        }
      });
      let context;
      try {
        context = new Ctor({ sampleRate: options.preferredSampleRate });
      } catch {
        context = new Ctor();
      }
      entry.context = context;
      entry.sampleRate = Math.round(context.sampleRate) || options.preferredSampleRate;
      const source = context.createMediaStreamSource(entry.stream);
      const createProcessor = context.createScriptProcessor?.bind(context);
      if (typeof createProcessor === "function") {
        const processor = createProcessor(1024, 1, 1);
        processor.onaudioprocess = (event) => {
          if (devices.get(key) !== entry) return;
          const channel = event.inputBuffer.getChannelData(0);
          deliver(entry, new Float32Array(channel));
        };
        source.connect(processor);
        const sink = context.createGain();
        sink.gain.value = 0;
        processor.connect(sink);
        sink.connect(context.destination);
        entry.processor = processor;
        entry.sink = sink;
        devices.set(key, entry);
        return entry;
      }
      const analyser = context.createAnalyser();
      analyser.fftSize = Math.max(256, 512);
      source.connect(analyser);
      entry.analyser = analyser;
      entry.buffer = new Float32Array(analyser.fftSize);
      entry.timer = setInterval(() => {
        if (devices.get(key) !== entry || !entry.analyser || !entry.buffer) return;
        entry.analyser.getFloatTimeDomainData(entry.buffer);
        deliver(entry, entry.buffer);
      }, intervalMs);
      devices.set(key, entry);
      return entry;
    } catch {
      teardown(entry);
      return null;
    }
  }
  return {
    async acquire(options) {
      const deviceId = options.deviceId ?? null;
      const key = deviceKey(deviceId);
      const preferredSampleRate = options.preferredSampleRate ?? DEFAULT_SAMPLE_RATE;
      const framesPerSecond = options.framesPerSecond ?? 30;
      const frameSamples = Math.max(1, options.frameSamples ?? DEFAULT_FRAME_SAMPLES);
      let entry = devices.get(key);
      if (!entry) {
        entry = await openDevice(key, deviceId, {
          preferredSampleRate,
          framesPerSecond,
          frameSamples
        });
      }
      if (!entry || !devices.has(key)) {
        return {
          sampleRate: preferredSampleRate,
          frameSamples,
          active: false,
          release() {
          }
        };
      }
      const subscriber = { onFrame: options.onFrame };
      entry.subscribers.add(subscriber);
      const device = entry;
      let released = false;
      return {
        get sampleRate() {
          return device.sampleRate;
        },
        get frameSamples() {
          return device.frameSamples;
        },
        get active() {
          return !released && devices.get(key) === device;
        },
        release() {
          if (released) return;
          released = true;
          device.subscribers.delete(subscriber);
          if (device.subscribers.size === 0) teardown(device);
        }
      };
    },
    sampleRate(deviceId) {
      return devices.get(deviceKey(deviceId))?.sampleRate ?? null;
    },
    get size() {
      return devices.size;
    },
    keys() {
      return [...devices.keys()];
    },
    stopAll() {
      for (const entry of [...devices.values()]) teardown(entry);
    }
  };
}

// src/vad/segmenter.ts
function createSegmenter(options) {
  let sampleRate = Math.max(8e3, Math.round(options.sampleRate) || 16e3);
  const silenceLevel = options.silenceLevel ?? 0.012;
  const silenceMs = options.silenceMs ?? 500;
  const minSpeechMs = options.minSpeechMs ?? 300;
  const maxSegmentMs = options.maxSegmentMs ?? 8e3;
  let chunks = [];
  let totalSamples = 0;
  let speechMs = 0;
  let trailingSilenceMs = 0;
  let sawSpeech = false;
  let index = 0;
  const frameMs = (samples) => samples / sampleRate * 1e3;
  function emit() {
    if (sawSpeech && speechMs >= minSpeechMs && totalSamples > 0) {
      const pcm = new Float32Array(totalSamples);
      let offset = 0;
      for (const chunk of chunks) {
        pcm.set(chunk, offset);
        offset += chunk.length;
      }
      options.onSegment({ pcm, speechMs, sampleRate, index: index++ });
    }
    chunks = [];
    totalSamples = 0;
    speechMs = 0;
    trailingSilenceMs = 0;
    sawSpeech = false;
  }
  return {
    get open() {
      return sawSpeech;
    },
    setSampleRate(next) {
      const rate = Math.max(8e3, Math.round(next) || 0);
      if (rate) sampleRate = rate;
    },
    push(frame, _at) {
      if (!frame.length) return;
      const rms = frameRms(frame);
      const ms = frameMs(frame.length);
      options.onFrame?.({ rms, sawSpeech, speechMs });
      if (rms > silenceLevel) {
        sawSpeech = true;
        speechMs += ms;
        trailingSilenceMs = 0;
        chunks.push(frame.slice());
        totalSamples += frame.length;
        if (speechMs >= maxSegmentMs) emit();
        return;
      }
      if (!sawSpeech) return;
      trailingSilenceMs += ms;
      chunks.push(frame.slice());
      totalSamples += frame.length;
      if (trailingSilenceMs >= silenceMs) emit();
    },
    flush() {
      if (!sawSpeech) return;
      emit();
    },
    reset() {
      chunks = [];
      totalSamples = 0;
      speechMs = 0;
      trailingSilenceMs = 0;
      sawSpeech = false;
    }
  };
}

// src/vad/pre-roll.ts
function createPreRollBuffer(options = {}) {
  let sampleRate = Math.max(8e3, Math.round(options.sampleRate ?? 16e3));
  let capacity = Math.max(0, Math.round(sampleRate * (options.ms ?? 800) / 1e3));
  let frames = [];
  let samples = 0;
  function trim() {
    while (samples > capacity && frames.length > 0) {
      const head = frames[0];
      const overflow = samples - capacity;
      if (head.length <= overflow) {
        frames.shift();
        samples -= head.length;
      } else {
        frames[0] = head.subarray(overflow);
        samples -= overflow;
      }
    }
  }
  function concat() {
    if (frames.length === 0 || samples === 0) return null;
    if (frames.length === 1) return frames[0];
    const out = new Float32Array(samples);
    let offset = 0;
    for (const frame of frames) {
      out.set(frame, offset);
      offset += frame.length;
    }
    return out;
  }
  return {
    push(frame) {
      if (!frame.length || capacity === 0) return;
      frames.push(frame.slice());
      samples += frame.length;
      trim();
    },
    drain() {
      const out = concat();
      frames = [];
      samples = 0;
      return out;
    },
    peek() {
      return concat();
    },
    get durationMs() {
      return sampleRate > 0 ? samples / sampleRate * 1e3 : 0;
    },
    clear() {
      frames = [];
      samples = 0;
    }
  };
}

// src/vad/silero.ts
function createSileroSegmenter(options) {
  const passthrough = createSegmenter({ ...options, onSegment: () => void 0 });
  let session = null;
  let active = false;
  const emitPcm = (pcm) => {
    if (!pcm.length) return;
    options.onSegment({
      pcm,
      // Silero does not report speech duration; approximate from length.
      speechMs: pcm.length / Math.max(8e3, options.sampleRate) * 1e3,
      sampleRate: Math.max(8e3, options.sampleRate),
      index: 0
    });
  };
  return {
    get open() {
      return active;
    },
    async start() {
      try {
        session = await options.createSession({
          onSpeechStart: () => {
            active = true;
          },
          onSpeechEnd: (pcm) => {
            active = false;
            emitPcm(pcm);
          },
          onError: () => {
            active = false;
          }
        });
        await session.start();
        return true;
      } catch {
        session = null;
        active = false;
        return false;
      }
    },
    dispose() {
      try {
        session?.stop();
      } catch {
      }
      session = null;
      active = false;
      passthrough.reset();
    },
    push() {
    },
    setSampleRate: passthrough.setSampleRate,
    flush: passthrough.flush,
    reset: passthrough.reset
  };
}

// src/batch/recorder.ts
function createAudioBatchRecorder(options = {}) {
  const sampleRate = Math.max(8e3, Math.round(options.sampleRate ?? 16e3));
  let chunks = [];
  let totalSamples = 0;
  let durationMs = 0;
  function concat() {
    if (chunks.length === 0 || totalSamples === 0) return null;
    const pcm = new Float32Array(totalSamples);
    let offset = 0;
    for (const chunk of chunks) {
      pcm.set(chunk.pcm, offset);
      offset += chunk.pcm.length;
    }
    return { pcm, sampleRate, durationMs, chunks: chunks.length };
  }
  return {
    append(chunk) {
      if (!chunk.pcm.length) return;
      chunks.push({ pcm: chunk.pcm.slice(), durationMs: chunk.durationMs });
      totalSamples += chunk.pcm.length;
      durationMs += chunk.durationMs;
      options.onProgress?.({ durationMs, chunks: chunks.length });
    },
    get durationMs() {
      return durationMs;
    },
    get chunks() {
      return chunks.length;
    },
    get hasAudio() {
      return totalSamples > 0;
    },
    snapshot() {
      return concat();
    },
    finish() {
      const out = concat();
      chunks = [];
      totalSamples = 0;
      durationMs = 0;
      return out;
    },
    reset() {
      chunks = [];
      totalSamples = 0;
      durationMs = 0;
    },
    toBlob(batch) {
      const target = batch ?? concat();
      if (!target || !target.pcm.length) return null;
      return encodeWavBlob(target.pcm, target.sampleRate);
    }
  };
}
function encodeWavBlob(pcm, sampleRate) {
  const bytesPerSample = 2;
  const dataSize = pcm.length * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeString = (offset2, value) => {
    for (let i = 0; i < value.length; i++) view.setUint8(offset2 + i, value.charCodeAt(i));
  };
  writeString(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * bytesPerSample, true);
  view.setUint16(32, bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, dataSize, true);
  let offset = 44;
  for (let i = 0; i < pcm.length; i++) {
    const sample = Math.max(-1, Math.min(1, pcm[i]));
    view.setInt16(offset, sample < 0 ? sample * 32768 : sample * 32767, true);
    offset += bytesPerSample;
  }
  return new Blob([buffer], { type: "audio/wav" });
}

// src/dictation/session.ts
function runDictation(options) {
  const maxMs = options.maxMs ?? 15e3;
  const silenceMs = options.silenceMs ?? 1200;
  const silenceLevel = options.silenceLevel ?? 0.02;
  const noSpeechMs = options.noSpeechMs ?? 6e3;
  const frameMs = options.frameMs ?? 40;
  const sampleRate = options.sampleRate ?? 16e3;
  const partialMs = options.onPartial ? options.partialMs ?? 900 : 0;
  let heardSpeech = false;
  let silenceAccumMs = 0;
  let elapsedMs = 0;
  let finished = false;
  let capture = null;
  let resolveDone = () => {
  };
  let partialTimer = null;
  let partialInFlight = false;
  const done = new Promise((resolve) => {
    resolveDone = resolve;
  });
  const setState = (next) => options.onStateChange?.(next);
  const stopPartial = () => {
    if (partialTimer) {
      clearInterval(partialTimer);
      partialTimer = null;
    }
  };
  const refreshPartial = async () => {
    if (finished || partialInFlight || !options.onPartial) return;
    partialInFlight = true;
    try {
      const pcm = capture?.pcmSnapshot?.() ?? null;
      if (pcm && options.transcribePcm) {
        const text2 = await options.transcribePcm(pcm, sampleRate);
        if (finished || !text2?.trim()) return;
        options.onPartial(text2.trim());
        return;
      }
      const snapshot = capture?.snapshot;
      if (!snapshot) return;
      const blob = await snapshot();
      if (finished || !blob || blob.size === 0) return;
      const text = await options.transcribe(blob);
      if (finished || !text?.trim()) return;
      options.onPartial(text.trim());
    } catch {
    } finally {
      partialInFlight = false;
    }
  };
  const transcribeNow = async (force) => {
    if (finished) return;
    stopPartial();
    if (!capture) {
      finished = true;
      setState("empty");
      resolveDone(null);
      return;
    }
    if (!force && !heardSpeech) {
      finished = true;
      capture.cancel();
      capture = null;
      setState("empty");
      resolveDone(null);
      return;
    }
    const handle = capture;
    capture = null;
    finished = true;
    setState("transcribing");
    try {
      const pcm = handle.pcmSnapshot?.() ?? null;
      const blob = await handle.stop();
      let text = null;
      if (options.transcribePcm && pcm && pcm.length) {
        text = await options.transcribePcm(pcm, sampleRate);
      } else if (blob && blob.size > 0) {
        text = await options.transcribe(blob);
      } else {
        setState("empty");
        resolveDone(null);
        return;
      }
      const trimmed = text?.trim() ? text.trim() : null;
      setState(trimmed ? "done" : "empty");
      resolveDone(trimmed);
    } catch {
      setState("error");
      resolveDone(null);
    }
  };
  const onLevel = (level) => {
    if (finished) return;
    elapsedMs += frameMs;
    if (level >= silenceLevel) {
      heardSpeech = true;
      silenceAccumMs = 0;
    } else if (heardSpeech) {
      silenceAccumMs += frameMs;
    }
    const endOfSpeech = heardSpeech && silenceAccumMs >= silenceMs;
    const tooLong = elapsedMs >= maxMs;
    const gaveUp = !heardSpeech && elapsedMs >= noSpeechMs;
    if (endOfSpeech || tooLong || gaveUp) void transcribeNow(heardSpeech);
  };
  void options.source.start(onLevel).then((handle) => {
    if (finished) {
      handle.cancel();
      return;
    }
    capture = handle;
    if (partialMs > 0 && (handle.snapshot || handle.pcmSnapshot)) {
      partialTimer = setInterval(() => void refreshPartial(), partialMs);
    }
  }).catch(() => {
    finished = true;
    setState("error");
    resolveDone(null);
  });
  setState("listening");
  return {
    done,
    finish() {
      void transcribeNow(true);
    },
    cancel() {
      if (finished) return;
      finished = true;
      stopPartial();
      capture?.cancel();
      capture = null;
      setState("cancelled");
      resolveDone(null);
    }
  };
}

// src/transcribe/types.ts
async function pickTranscriber(candidates, opts = {}) {
  if (candidates.length === 0) return null;
  for (const candidate of candidates) {
    if (!candidate.status) return candidate;
    try {
      const status = await candidate.status();
      if (status.ready) return candidate;
    } catch {
    }
  }
  void opts.phrases;
  return candidates[0] ?? null;
}

// src/transcribe/no-speech.ts
var TRANSCRIPT_FILLER_WORDS = /* @__PURE__ */ new Set([
  "ok",
  "okay",
  "k",
  "uh",
  "um",
  "hmm",
  "mm",
  "mmm",
  "ah",
  "eh",
  "oh",
  "yeah",
  "yep",
  "nope",
  "huh",
  "hm",
  "you",
  "bye",
  "the",
  "a",
  "i",
  "so",
  "and"
]);
var MIN_SPEECH_MS_FOR_SHORT_UTTERANCE = 220;
var MIN_SPEECH_MS_FOR_MULTI_TOKEN = 320;
function normWord(raw) {
  return (raw ?? "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}
function isFillerOnlyTranscript(raw) {
  const words = (raw ?? "").split(/\s+/).map(normWord).filter(Boolean);
  if (words.length === 0) return true;
  if (words.length > 4) return false;
  return words.every((w) => TRANSCRIPT_FILLER_WORDS.has(w));
}
function isRepetitionTranscript(raw) {
  const words = (raw ?? "").split(/\s+/).map(normWord).filter(Boolean);
  if (words.length < 3) return false;
  const [first] = words;
  if (!first || first.length > 4) return false;
  return words.every((w) => w === first);
}
function isPlausibleSpeechTranscript(raw, options = {}) {
  const text = (raw ?? "").trim();
  if (!text) return false;
  const words = text.split(/\s+/).map(normWord).filter(Boolean);
  if (words.length === 0) return false;
  if (words.length === 1 && words[0].length <= 1) return false;
  if (isFillerOnlyTranscript(text)) return false;
  if ((options.rejectRepetition ?? true) && isRepetitionTranscript(text)) return false;
  const speechMs = typeof options.speechMs === "number" ? options.speechMs : null;
  if (speechMs !== null) {
    const minMulti = speechMs < MIN_SPEECH_MS_FOR_MULTI_TOKEN && words.length > 2;
    if (minMulti) return false;
    const allowSingle = options.allowSingleWord ?? true;
    if (!allowSingle && words.length === 1) return false;
    if (words.length === 1 && speechMs < MIN_SPEECH_MS_FOR_SHORT_UTTERANCE) return false;
  }
  return true;
}

// src/capture/preview-source.ts
function createPreviewSource(options) {
  const sampleRate = Math.max(8e3, Math.round(options.sampleRate ?? 16e3));
  const frameSamples = Math.max(1, options.frameSamples ?? 512);
  const recordBatch = options.recordBatch !== false;
  const preRoll = createPreRollBuffer({ ms: options.preRollMs ?? 0, sampleRate });
  let batch = createAudioBatchRecorder({
    sampleRate,
    onProgress: options.onBatchProgress
  });
  let disposed = false;
  return {
    async start(onLevel) {
      const segmenter = recordBatch ? createSegmenter({
        sampleRate,
        onSegment: (segment) => {
          batch.append({ pcm: segment.pcm, durationMs: segment.pcm.length / (sampleRate / 1e3) });
        }
      }) : null;
      const prefix = options.prefix ?? preRoll.drain();
      const previewChunks = [];
      let previewSamples = 0;
      if (prefix && prefix.length) {
        previewChunks.push(prefix);
        previewSamples += prefix.length;
        if (recordBatch) {
          batch.append({ pcm: prefix, durationMs: prefix.length / (sampleRate / 1e3) });
        }
      }
      let currentLevel = prefix && prefix.length ? frameRms(prefix) * 3 : 0;
      let levelTimer = setInterval(
        () => onLevel(currentLevel),
        40
      );
      const handle = await options.graph.acquire({
        deviceId: options.deviceId ?? null,
        frameSamples,
        preferredSampleRate: sampleRate,
        onFrame: (frame) => {
          previewChunks.push(frame);
          previewSamples += frame.length;
          currentLevel = frameRms(frame) * 3;
          segmenter?.push(frame, Date.now());
        }
      });
      if (!handle.active) {
        currentLevel = 0;
      }
      const previewPcm = () => {
        if (previewSamples === 0) return new Float32Array(0);
        const pcm = new Float32Array(previewSamples);
        let offset = 0;
        for (const chunk of previewChunks) {
          pcm.set(chunk, offset);
          offset += chunk.length;
        }
        return pcm;
      };
      let stopped = false;
      const teardown = () => {
        if (levelTimer) {
          clearInterval(levelTimer);
          levelTimer = null;
        }
        handle.release();
      };
      return {
        stop: async () => {
          if (!stopped) {
            stopped = true;
            teardown();
          }
          segmenter?.flush();
          return encodeWavBlob(previewPcm(), sampleRate);
        },
        cancel: () => {
          stopped = true;
          teardown();
        },
        // The preview prefers raw PCM so a local engine skips the WAV round-trip.
        pcmSnapshot: () => {
          const pcm = previewPcm();
          return pcm.length ? pcm : null;
        },
        // A WAV blob of the audio so far, for a cloud/HTTP engine that only takes
        // a file (its live preview path). The local engine uses `pcmSnapshot`.
        snapshot: async () => {
          const pcm = previewPcm();
          return pcm.length ? encodeWavBlob(pcm, sampleRate) : null;
        }
      };
    },
    batch() {
      return batch.snapshot();
    },
    get batchDurationMs() {
      return batch.durationMs;
    },
    get batchChunks() {
      return batch.chunks;
    },
    get batchAvailable() {
      return batch.hasAudio;
    },
    finishBatch() {
      return batch.finish();
    },
    primePreRoll(frame) {
      if (disposed) return;
      preRoll.push(frame);
    },
    dispose() {
      disposed = true;
      preRoll.clear();
      batch.reset();
    }
  };
}
function hasAudio(blob) {
  return Boolean(blob && blob.size > 0);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  MIN_SPEECH_MS_FOR_MULTI_TOKEN,
  MIN_SPEECH_MS_FOR_SHORT_UTTERANCE,
  TRANSCRIPT_FILLER_WORDS,
  annotateTranscriptTokens,
  concatPcm,
  createAudioBatchRecorder,
  createMicStreamGraph,
  createPreRollBuffer,
  createPreviewSource,
  createSegmenter,
  createSileroSegmenter,
  encodeWavBlob,
  firstMatchingPhraseIndex,
  frameRms,
  hasAudio,
  isFillerOnlyTranscript,
  isPlausibleSpeechTranscript,
  isRepetitionTranscript,
  normalizePhraseText,
  pickTranscriber,
  runDictation,
  transcriptAddressesPhrase
});
