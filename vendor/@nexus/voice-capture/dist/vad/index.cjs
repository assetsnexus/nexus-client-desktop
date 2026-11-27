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

// src/vad/index.ts
var vad_exports = {};
__export(vad_exports, {
  createPreRollBuffer: () => createPreRollBuffer,
  createSegmenter: () => createSegmenter,
  createSileroSegmenter: () => createSileroSegmenter
});
module.exports = __toCommonJS(vad_exports);

// src/shared/rms.ts
function frameRms(frame) {
  if (!frame.length) return 0;
  let sum = 0;
  for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i];
  return Math.sqrt(sum / frame.length);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createPreRollBuffer,
  createSegmenter,
  createSileroSegmenter
});
