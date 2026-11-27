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

export {
  runDictation
};
