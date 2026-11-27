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

// src/batch/index.ts
var batch_exports = {};
__export(batch_exports, {
  createAudioBatchRecorder: () => createAudioBatchRecorder,
  encodeWavBlob: () => encodeWavBlob
});
module.exports = __toCommonJS(batch_exports);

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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createAudioBatchRecorder,
  encodeWavBlob
});
