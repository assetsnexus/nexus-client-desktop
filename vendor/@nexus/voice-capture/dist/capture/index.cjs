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

// src/capture/index.ts
var capture_exports = {};
__export(capture_exports, {
  createPreviewSource: () => createPreviewSource,
  hasAudio: () => hasAudio,
  pickTranscriber: () => pickTranscriber
});
module.exports = __toCommonJS(capture_exports);

// src/shared/rms.ts
function frameRms(frame) {
  if (!frame.length) return 0;
  let sum = 0;
  for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i];
  return Math.sqrt(sum / frame.length);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createPreviewSource,
  hasAudio,
  pickTranscriber
});
