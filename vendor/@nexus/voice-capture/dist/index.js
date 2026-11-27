import {
  createPreviewSource,
  hasAudio,
  pickTranscriber
} from "./chunk-OBCINYZS.js";
import {
  createAudioBatchRecorder,
  encodeWavBlob
} from "./chunk-4CSBDM3A.js";
import {
  runDictation
} from "./chunk-OCWU5BR4.js";
import {
  createMicStreamGraph
} from "./chunk-TAXOUVLZ.js";
import {
  createSileroSegmenter
} from "./chunk-R4ZOB7IG.js";
import {
  createPreRollBuffer,
  createSegmenter
} from "./chunk-KZNWXXXI.js";
import {
  concatPcm,
  frameRms
} from "./chunk-FPCQ7M67.js";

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
export {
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
};
