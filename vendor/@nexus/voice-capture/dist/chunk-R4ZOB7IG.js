import {
  createSegmenter
} from "./chunk-KZNWXXXI.js";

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

export {
  createSileroSegmenter
};
