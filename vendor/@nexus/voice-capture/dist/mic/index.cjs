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

// src/mic/index.ts
var mic_exports = {};
__export(mic_exports, {
  createMicStreamGraph: () => createMicStreamGraph,
  frameRms: () => frameRms
});
module.exports = __toCommonJS(mic_exports);

// src/shared/rms.ts
function frameRms(frame) {
  if (!frame.length) return 0;
  let sum = 0;
  for (let i = 0; i < frame.length; i++) sum += frame[i] * frame[i];
  return Math.sqrt(sum / frame.length);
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  createMicStreamGraph,
  frameRms
});
