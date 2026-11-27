export { c as concatPcm, f as frameRms } from './index-BjfkNRnR.cjs';
export { M as MicAcquireOptions, a as MicStreamGraph, b as MicStreamHandle, c as createMicStreamGraph } from './stream-graph-D6RHU_D2.cjs';
export { PreRollBuffer, PreRollOptions, Segment, Segmenter, SegmenterOptions, SileroAdapterOptions, SileroSegmenter, SileroSession, createPreRollBuffer, createSegmenter, createSileroSegmenter } from './vad/index.cjs';
export { AudioBatch, AudioBatchRecorder, AudioBatchRecorderOptions, VADChunk, createAudioBatchRecorder, encodeWavBlob } from './batch/index.cjs';
export { DictationCapture, DictationOptions, DictationSession, DictationState, UtteranceSource, runDictation } from './dictation/index.cjs';
export { PreviewSource, PreviewSourceOptions, TranscribeInput, Transcriber, createPreviewSource, hasAudio, pickTranscriber } from './capture/index.cjs';

/**
 * Wake-phrase text matching (shared, pure).
 *
 * A voice surface that transcribes gated speech on-device still has to decide
 * whether the transcript *addressed* an agent. Speech recognition is noisy, so
 * matching is deliberately forgiving about punctuation, case, extra whitespace
 * and filler words, while staying strict about *which* words matched: a phrase
 * only fires as a whole-word (or whole-word-sequence) hit, never as a substring
 * buried inside another word.
 *
 *   phrase "bob"   matches  "Bob, do this"        -> yes
 *                  matches  "bobcat spotted"      -> no  (substring, not a word)
 *                  matches  "page the bob team"   -> yes
 *   phrase "hey bob" matches"hey bob are you there"-> yes
 *
 * Pure and dependency-free so both the detector and unit tests share it.
 */
/**
 * Normalize transcript/phrase text for matching: lowercase, strip diacritics,
 * turn any non-alphanumeric run into a single space, and collapse whitespace.
 * Returns the normalized string plus its token list.
 */
declare function normalizePhraseText(raw: string): {
    text: string;
    tokens: string[];
};
/**
 * True when `phrase` occurs in `transcript` as a contiguous whole-word sequence.
 * The phrase may be multi-word ("hey bob"); a single-word phrase never matches
 * inside a longer word.
 */
declare function transcriptAddressesPhrase(transcript: string, phrase: string): boolean;
/**
 * Find which of several phrases a transcript addresses, best (longest phrase)
 * first so a two-word phrase wins over a single-word one that is a subset of it.
 * Returns the matching index, or -1.
 */
declare function firstMatchingPhraseIndex(transcript: string, phrases: readonly string[]): number;
/** One display token of a live transcript; `wake` is true inside a matched phrase. */
type TranscriptToken = {
    text: string;
    wake: boolean;
};
/**
 * Split a transcript into display words and flag those that fall inside any
 * matched phrase, so the UI can highlight the wake word in the live caption.
 *
 * The original word is preserved for display (casing/punctuation kept); matching
 * runs on normalized tokens so "Bob," still matches the phrase "bob" and a
 * multi-word phrase highlights every word it spans. Words that normalize to
 * nothing (pure punctuation) are dropped from the visible caption.
 */
declare function annotateTranscriptTokens(transcript: string, phrases: readonly string[]): TranscriptToken[];

/**
 * Transcript hygiene for gated speech (shared, pure).
 *
 * Whisper is famous for hallucinating on non-speech: fed silence, room tone or a
 * mic's self-noise, it confidently emits filler ("ok", "Ok"), single letters
 * ("Q", "F", "D"), repeated/looped tokens ("ok, ok, ok") and — when the decoder
 * is biased toward wake phrases — phantom names ("Vylaar.") that would then fire
 * a *wake word*. The engine-side no-speech gate (faster-whisper's
 * `no_speech_threshold`) is the first line of defence, but a wake path must not
 * depend on every engine getting that right: the local engine may be whisper.cpp
 * (which has no such threshold), a custom endpoint, or an older spawn.
 *
 * This module is the engine-agnostic second line: it rejects a transcript that
 * is *structurally* not speech — empty, a filler-only utterance, a single
 * character, or a degenerate token repetition — while leaving real short
 * utterances (which are long relative to the segment's speech time) untouched.
 * Pure and dependency-free so both the wake hub and unit tests share it.
 */
/**
 * Whisper's silence/noise filler vocabulary. These are the tokens the model
 * reaches for when there is nothing to transcribe; a transcript made up *only*
 * of them (optionally repeated) is treated as non-speech. Kept deliberately
 * small and English-agnostic where possible so a genuine one-word command is
 * never dropped.
 */
declare const TRANSCRIPT_FILLER_WORDS: ReadonlySet<string>;
/**
 * Minimum *speech* duration (ms) required to accept a short, plain utterance.
 * A clip with very little real speech but a few decoded words is almost always a
 * hallucination (the model invents words from noise). Requiring ~a word's worth
 * of speech keeps "hey" (a plausible wake) while dropping noise-driven filler.
 */
declare const MIN_SPEECH_MS_FOR_SHORT_UTTERANCE = 220;
/**
 * Below this speech duration (ms), a multi-token transcript is suspicious even
 * when the tokens are not in the filler set (noise can decode into arbitrary
 * short words). Combined with {@link MIN_SPEECH_MS_FOR_SHORT_UTTERANCE}.
 */
declare const MIN_SPEECH_MS_FOR_MULTI_TOKEN = 320;
type NoSpeechGateOptions = {
    /** Speech duration inside the segment, ms (excludes trailing silence). */
    speechMs?: number;
    /**
     * Allow single-word utterances. A wake phrase is often one word ("Xeni"), so
     * the wake hub leaves this on; callers that never expect a one-word utterance
     * may turn it off.
     */
    allowSingleWord?: boolean;
    /** Treat a repeated-token transcript (e.g. "ok ok ok") as non-speech (default true). */
    rejectRepetition?: boolean;
};
/**
 * True when a transcript is *only* silence filler: every non-empty word is in
 * {@link TRANSCRIPT_FILLER_WORDS} and the transcript is short. A longer sentence
 * that happens to contain "ok" is not filler.
 */
declare function isFillerOnlyTranscript(raw: string): boolean;
/**
 * True when a transcript is a degenerate repetition of one short token enough
 * times to be a loop hallucination ("ok ok ok", "the the the"). A short repeated
 * word is not speech; a normal sentence with a doubled word is left alone.
 */
declare function isRepetitionTranscript(raw: string): boolean;
/**
 * Deciding whether a transcript is real speech, or a silence/noise artefact the
 * caller should discard. Pure: all inputs are the transcript plus what the
 * segmenter already knows about the segment, so it is fully unit-testable.
 *
 * Returns `true` when the transcript should be **kept**.
 */
declare function isPlausibleSpeechTranscript(raw: string, options?: NoSpeechGateOptions): boolean;

export { MIN_SPEECH_MS_FOR_MULTI_TOKEN, MIN_SPEECH_MS_FOR_SHORT_UTTERANCE, type NoSpeechGateOptions, TRANSCRIPT_FILLER_WORDS, type TranscriptToken, annotateTranscriptTokens, firstMatchingPhraseIndex, isFillerOnlyTranscript, isPlausibleSpeechTranscript, isRepetitionTranscript, normalizePhraseText, transcriptAddressesPhrase };
