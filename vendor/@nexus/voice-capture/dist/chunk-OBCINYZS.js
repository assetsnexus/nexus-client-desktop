import {
  createAudioBatchRecorder,
  encodeWavBlob
} from "./chunk-4CSBDM3A.js";
import {
  createPreRollBuffer,
  createSegmenter
} from "./chunk-KZNWXXXI.js";
import {
  frameRms
} from "./chunk-FPCQ7M67.js";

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

export {
  pickTranscriber,
  createPreviewSource,
  hasAudio
};
