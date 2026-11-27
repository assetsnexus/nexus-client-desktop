/**
 * Speech-usage instrumentation for the desktop command client.
 *
 * Every cloud STT/TTS call the app makes goes through a `CommandClient.send`:
 * the shared chat packages (composer dictation, auto-voice, meetings) and the
 * desktop's own wake/notification paths all use the same client. Wrapping that
 * one method is therefore the only place that sees *every* call without
 * duplicating tracking into each shared package.
 *
 * The wrapper correlates the create command with the workload poll so it can
 * report a real wall-clock duration and the region-billed cost, then records one
 * ledger entry. It never changes the command result or throws into the caller.
 *
 * Local (on-device) STT does not use the command client, so it is recorded by
 * {@link recordLocalStt} from the wake transcriber instead.
 */

import {
  recordVoiceUsage,
  voiceUsageLedger,
  type VoiceUsageEntry,
  type VoiceUsageKind,
  type VoiceUsageLedger,
  type VoiceUsageLocation,
  type VoiceUsageSource,
  type VoiceUsageStatus,
} from './usage-ledger.js';
import { getVoiceUsageContext } from './usage-context.js';

type SendResult = { ok?: boolean; message?: string; data?: unknown; responseObject?: unknown };
type SendFn = (
  command: string,
  payload?: Record<string, unknown>,
  opts?: { requestId?: string },
) => Promise<unknown>;

export type VoiceCommandClient = { send: SendFn };

type PendingCall = {
  kind: VoiceUsageKind;
  location: VoiceUsageLocation;
  modelId: string | null;
  modelLabel: string | null;
  subscriptionId: string | null;
  agentId: string | null;
  agentName: string | null;
  conversationId: string | null;
  source: VoiceUsageSource;
  startedAt: number;
  inputBytes: number | null;
  inputChars: number | null;
};

const TERMINAL_STATUSES = new Set([
  'completed',
  'complete',
  'succeeded',
  'success',
  'done',
  'failed',
  'error',
  'cancelled',
  'canceled',
]);

function unwrapData(result: unknown): Record<string, unknown> {
  if (!result || typeof result !== 'object') return {};
  const r = result as Record<string, unknown>;
  if (r.data && typeof r.data === 'object') return r.data as Record<string, unknown>;
  if (r.responseObject && typeof r.responseObject === 'object') {
    return r.responseObject as Record<string, unknown>;
  }
  if (r.response && typeof r.response === 'object') {
    const response = r.response as Record<string, unknown>;
    if (response.responseObject && typeof response.responseObject === 'object') {
      return response.responseObject as Record<string, unknown>;
    }
  }
  return r;
}

function failedMessage(result: unknown): string | null {
  if (!result || typeof result !== 'object') return null;
  const r = result as SendResult;
  if (r.ok === false) return r.message || 'Speech request failed';
  return null;
}

function asNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) {
    return Number(value);
  }
  return null;
}

function costFrom(data: Record<string, unknown>): {
  costCents: number | null;
  anxFeeCredits: number | null;
  providerCost: number | null;
  providerCostCurrency: string | null;
} {
  const billing =
    data.billing && typeof data.billing === 'object'
      ? (data.billing as Record<string, unknown>)
      : null;
  const costCents =
    asNumber(data.costCents) ?? asNumber(billing?.creditsCents) ?? null;
  const anxFeeCredits =
    asNumber(data.anxFeeCredits) ?? asNumber(billing?.platformFeeCredits) ?? null;
  // Currency-neutral provider COGS; `providerCostUsd` is the deprecated alias.
  const providerCost = asNumber(data.providerCost) ?? asNumber(data.providerCostUsd) ?? null;
  const providerCostCurrency =
    typeof data.providerCostCurrency === 'string' && data.providerCostCurrency.trim()
      ? data.providerCostCurrency.trim().toUpperCase()
      : null;
  return { costCents, anxFeeCredits, providerCost, providerCostCurrency };
}

function statusFrom(data: Record<string, unknown>): string {
  return String(data.status || '').toLowerCase();
}

/**
 * Prefer the workload's own created→updated span over the client wall clock: it
 * excludes the poll interval and reflects the actual model run. Falls back to
 * `null` when the timestamps are missing or unparseable.
 */
function workloadDurationMs(data: Record<string, unknown>): number | null {
  const created = Date.parse(String(data.createdAt ?? ''));
  const updated = Date.parse(String(data.updatedAt ?? ''));
  if (Number.isFinite(created) && Number.isFinite(updated) && updated >= created) {
    return updated - created;
  }
  return null;
}

function hasImmediateAudio(data: Record<string, unknown>): boolean {
  if (typeof data.dataBase64 === 'string' && data.dataBase64) return true;
  if (typeof data.audioUrl === 'string' && data.audioUrl) return true;
  if (typeof data.resultServeUrl === 'string' && data.resultServeUrl) return true;
  const result =
    data.result && typeof data.result === 'object' ? (data.result as Record<string, unknown>) : null;
  const payload =
    data.resultPayload && typeof data.resultPayload === 'object'
      ? (data.resultPayload as Record<string, unknown>)
      : null;
  return Boolean(
    (typeof result?.dataBase64 === 'string' && result.dataBase64) ||
      (typeof result?.audioUrl === 'string' && result.audioUrl) ||
      (typeof payload?.dataBase64 === 'string' && payload.dataBase64) ||
      (typeof payload?.audioUrl === 'string' && payload.audioUrl),
  );
}

function hasImmediateText(data: Record<string, unknown>): boolean {
  if (typeof data.text === 'string' && data.text.trim()) return true;
  if (typeof data.resultText === 'string' && data.resultText.trim()) return true;
  const payload =
    data.resultPayload && typeof data.resultPayload === 'object'
      ? (data.resultPayload as Record<string, unknown>)
      : null;
  return Boolean(payload && typeof payload.text === 'string' && payload.text.trim());
}

function workloadIdFrom(data: Record<string, unknown>): string {
  return String(data.workloadId || data.id || data.jobId || '');
}

/** The payer pinned on the workload (first subscription id wins). */
function subscriptionIdFrom(data: Record<string, unknown>): string | null {
  if (typeof data.subscriptionId === 'string' && data.subscriptionId) return data.subscriptionId;
  const ids = Array.isArray(data.subscriptionIds) ? data.subscriptionIds : [];
  const first = ids.find((id): id is string => typeof id === 'string' && id.length > 0);
  return first ?? null;
}

/** A human model name from the workload view, ignoring a bare UUID. */
function modelNameFrom(data: Record<string, unknown>): string | null {
  const name = typeof data.modelName === 'string' ? data.modelName.trim() : '';
  if (!name) return null;
  // `modelName` falls back to the raw id when the catalog lookup misses; a UUID
  // is not a name, so let the caller keep the id in the model column instead.
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(name)) return null;
  return name;
}

/** The audio URL a TTS workload returned (inline data URL or serve URL). */
function audioUrlFrom(data: Record<string, unknown>): string | null {
  const result =
    data.result && typeof data.result === 'object'
      ? (data.result as Record<string, unknown>)
      : null;
  const payload =
    data.resultPayload && typeof data.resultPayload === 'object'
      ? (data.resultPayload as Record<string, unknown>)
      : null;
  const inlineB64 =
    (typeof payload?.dataBase64 === 'string' && payload.dataBase64) ||
    (typeof result?.dataBase64 === 'string' && result.dataBase64) ||
    (typeof data.dataBase64 === 'string' && data.dataBase64) ||
    null;
  const mime =
    (typeof payload?.mimeType === 'string' && payload.mimeType) ||
    (typeof result?.mimeType === 'string' && result.mimeType) ||
    (typeof data.resultMime === 'string' && data.resultMime) ||
    'audio/mpeg';
  if (inlineB64) return `data:${mime};base64,${inlineB64}`;
  if (typeof data.audioUrl === 'string' && data.audioUrl) return data.audioUrl;
  if (typeof data.resultServeUrl === 'string' && data.resultServeUrl) return data.resultServeUrl;
  if (result) {
    if (typeof result.audioUrl === 'string' && result.audioUrl) return result.audioUrl;
    if (typeof result.resultServeUrl === 'string' && result.resultServeUrl) {
      return result.resultServeUrl;
    }
  }
  if (payload) {
    if (typeof payload.audioUrl === 'string' && payload.audioUrl) return payload.audioUrl;
    if (typeof payload.resultServeUrl === 'string' && payload.resultServeUrl) {
      return payload.resultServeUrl;
    }
  }
  return null;
}

/**
 * Read the audio length of a TTS result without playing it. This is the
 * "playback" duration the user sees; generation time is measured separately.
 */
function measureAudioDurationMs(url: string): Promise<number | null> {
  return new Promise((resolve) => {
    if (typeof Audio === 'undefined') {
      resolve(null);
      return;
    }
    try {
      const audio = new Audio();
      let settled = false;
      const done = (value: number | null) => {
        if (settled) return;
        settled = true;
        try {
          audio.src = '';
        } catch {
          /* ignore */
        }
        resolve(value);
      };
      audio.addEventListener('loadedmetadata', () => {
        const seconds = audio.duration;
        done(Number.isFinite(seconds) ? Math.round(seconds * 1000) : null);
      });
      audio.addEventListener('error', () => done(null));
      audio.src = url;
      // A data URL that never fires metadata must not leak a pending promise.
      if (typeof setTimeout !== 'undefined') setTimeout(() => done(null), 5000);
    } catch {
      resolve(null);
    }
  });
}

export type VoiceCommandInstrumentationOptions = {
  ledger?: VoiceUsageLedger;
  now?: () => number;
};

export type VoiceCommandInstrumentation = {
  /** Wrap a client's `send` in place and return the same client. */
  instrument<T extends VoiceCommandClient>(client: T): T;
  /** Number of create calls still awaiting a terminal poll (tests/diagnostics). */
  pendingCount(): number;
};

/**
 * Build the instrumentation. Kept as a factory so the correlation policy is
 * unit-testable with an injected clock and ledger.
 */
export function createVoiceCommandInstrumentation(
  options: VoiceCommandInstrumentationOptions = {},
): VoiceCommandInstrumentation {
  const ledger = options.ledger;
  const now = options.now ?? (() => Date.now());
  const pending = new Map<string, PendingCall>();

  const record = (entry: Parameters<typeof recordVoiceUsage>[0]): VoiceUsageEntry => {
    if (ledger) return ledger.record(entry);
    return recordVoiceUsage(entry);
  };

  const patchEntry = (id: string, patch: Partial<VoiceUsageEntry>): void => {
    try {
      if (ledger) ledger.patch(id, patch);
      else voiceUsageLedger.patch(id, patch);
    } catch {
      /* best-effort */
    }
  };

  /**
   * A completed workload's billing row can settle a tick after the poll returns
   * `completed`, which is why a fresh call often reads `costCents: 0`. Re-read
   * the workload once or twice to pick up the settled amount. This is a
   * client-side read only — nothing is reported back to region/inference.
   */
  function refetchSettledBilling(
    send: SendFn,
    workloadId: string,
    entry: VoiceUsageEntry,
    attempt = 0,
  ): void {
    if (entry.location !== 'cloud') return;
    // BYOK moves no Nexus credits (`costCents` stays 0) but the provider COGS is
    // real and settles a tick later, so treat either figure as "settled".
    const settled =
      (entry.costCents != null && entry.costCents > 0) ||
      (entry.providerCost != null && entry.providerCost > 0);
    if (settled) return;
    if (typeof setTimeout === 'undefined' || attempt >= 2) return;
    const delay = attempt === 0 ? 1500 : 4000;
    const timer = setTimeout(() => {
      void (async () => {
        try {
          const result = await send('anx.inference.workloads.get', { workloadId });
          const data = unwrapData(result);
          const cost = costFrom(data);
          const hasCost =
            (cost.costCents != null && cost.costCents > 0) ||
            (cost.providerCost != null && cost.providerCost > 0);
          if (hasCost) {
            patchEntry(entry.id, {
              costCents: cost.costCents,
              anxFeeCredits: cost.anxFeeCredits,
              providerCost: cost.providerCost,
              providerCostCurrency: cost.providerCostCurrency,
              subscriptionId: subscriptionIdFrom(data) ?? entry.subscriptionId,
            });
          } else {
            refetchSettledBilling(send, workloadId, entry, attempt + 1);
          }
        } catch {
          /* best-effort */
        }
      })();
    }, delay);
    // A test process must not be kept alive by a pending billing re-read.
    (timer as { unref?: () => void }).unref?.();
  }

  /** Measure a TTS result's audio length and patch the entry's playback time. */
  function trackPlayback(entry: VoiceUsageEntry, data: Record<string, unknown>): void {
    if (entry.kind !== 'tts') return;
    const url = audioUrlFrom(data);
    if (!url) return;
    void measureAudioDurationMs(url).then((ms) => {
      if (ms != null && ms > 0) patchEntry(entry.id, { playbackMs: ms });
    });
  }

  function contextFields(): Pick<
    PendingCall,
    'agentId' | 'agentName' | 'conversationId' | 'source'
  > {
    const ctx = getVoiceUsageContext();
    return {
      agentId: ctx.agentId,
      agentName: ctx.agentName,
      conversationId: ctx.conversationId,
      source: ctx.source,
    };
  }

  function finalize(
    workloadId: string,
    patch: {
      status: VoiceUsageStatus;
      costCents?: number | null;
      anxFeeCredits?: number | null;
      providerCost?: number | null;
      providerCostCurrency?: string | null;
      errorMessage?: string | null;
      durationMs?: number | null;
      modelId?: string | null;
      modelLabel?: string | null;
      subscriptionId?: string | null;
    },
  ): VoiceUsageEntry | null {
    const call = pending.get(workloadId);
    if (!call) return null;
    pending.delete(workloadId);
    return record({
      kind: call.kind,
      location: call.location,
      modelId: patch.modelId ?? call.modelId,
      modelLabel: patch.modelLabel ?? call.modelLabel,
      subscriptionId: patch.subscriptionId ?? call.subscriptionId,
      agentId: call.agentId,
      agentName: call.agentName,
      conversationId: call.conversationId,
      source: call.source,
      startedAt: call.startedAt,
      durationMs: patch.durationMs ?? Math.max(0, now() - call.startedAt),
      audioMs: null,
      inputBytes: call.inputBytes,
      inputChars: call.inputChars,
      costCents: patch.costCents ?? 0,
      anxFeeCredits: patch.anxFeeCredits ?? 0,
      providerCost: patch.providerCost ?? 0,
      providerCostCurrency: patch.providerCostCurrency ?? null,
      status: patch.status,
      errorMessage: patch.errorMessage ?? null,
    });
  }

  function beginCreate(
    kind: VoiceUsageKind,
    payload: Record<string, unknown> | undefined,
    data: Record<string, unknown>,
    startedAt: number,
  ): void {
    const modelId =
      (typeof data.model === 'string' && data.model) ||
      (typeof payload?.model === 'string' && payload.model) ||
      (typeof payload?.modelId === 'string' && payload.modelId) ||
      null;
    const call: PendingCall = {
      kind,
      location: 'cloud',
      modelId,
      modelLabel: modelNameFrom(data) ?? modelId,
      subscriptionId: subscriptionIdFrom(data),
      ...contextFields(),
      startedAt,
      inputBytes:
        kind === 'stt'
          ? asNumber((payload?.audio as Record<string, unknown> | undefined)?.byteLength)
          : null,
      inputChars:
        kind === 'tts' && typeof payload?.text === 'string' ? payload.text.length : null,
    };
    const workloadId = workloadIdFrom(data);
    if (!workloadId) {
      // No workload to poll: either an immediate result or a malformed response.
      const entry = record({
        ...call,
        durationMs: Math.max(0, now() - startedAt),
        audioMs: null,
        costCents: 0,
        anxFeeCredits: 0,
        status: 'ok',
        errorMessage: null,
      });
      trackPlayback(entry, data);
      return;
    }
    // An immediate result (rare for STT, possible for TTS) needs no poll.
    if ((kind === 'stt' && hasImmediateText(data)) || (kind === 'tts' && hasImmediateAudio(data))) {
      const cost = costFrom(data);
      const entry = record({
        ...call,
        durationMs: Math.max(0, now() - startedAt),
        audioMs: null,
        costCents: cost.costCents ?? 0,
        anxFeeCredits: cost.anxFeeCredits ?? 0,
        providerCost: cost.providerCost ?? 0,
        providerCostCurrency: cost.providerCostCurrency,
        status: 'ok',
        errorMessage: null,
      });
      trackPlayback(entry, data);
      return;
    }
    // Bound the pending map: a workload that never reaches a terminal poll (e.g.
    // the caller aborted) must not accumulate forever.
    if (pending.size >= 100) {
      const oldest = pending.keys().next().value;
      if (oldest) pending.delete(oldest);
    }
    pending.set(workloadId, call);
  }

  function instrument<T extends VoiceCommandClient>(client: T): T {
    const original = client.send.bind(client);
    const wrapped: SendFn = async (command, payload, opts) => {
      const startedAt = now();
      let result: unknown;
      try {
        result = await original(command, payload, opts);
      } catch (err) {
        if (command === 'anx.inference.stt.create' || command === 'anx.inference.tts.create') {
          const kind: VoiceUsageKind = command.includes('.stt.') ? 'stt' : 'tts';
          const modelId =
            (typeof payload?.model === 'string' && payload.model) ||
            (typeof payload?.modelId === 'string' && payload.modelId) ||
            null;
          record({
            kind,
            location: 'cloud',
            modelId,
            modelLabel: modelId,
            subscriptionId: null,
            ...contextFields(),
            startedAt,
            durationMs: Math.max(0, now() - startedAt),
            audioMs: null,
            inputBytes:
              kind === 'stt'
                ? asNumber((payload?.audio as Record<string, unknown> | undefined)?.byteLength)
                : null,
            inputChars:
              kind === 'tts' && typeof payload?.text === 'string' ? payload.text.length : null,
            costCents: 0,
            anxFeeCredits: 0,
            status: 'error',
            errorMessage: err instanceof Error ? err.message : 'Speech request failed',
          });
        }
        throw err;
      }

      try {
        if (command === 'anx.inference.stt.create') {
          const failure = failedMessage(result);
          if (failure) {
            const modelId =
              (typeof payload?.model === 'string' && payload.model) ||
              (typeof payload?.modelId === 'string' && payload.modelId) ||
              null;
            record({
              kind: 'stt',
              location: 'cloud',
              modelId,
              modelLabel: modelId,
              subscriptionId: null,
              ...contextFields(),
              startedAt,
              durationMs: Math.max(0, now() - startedAt),
              audioMs: null,
              inputBytes: asNumber(
                (payload?.audio as Record<string, unknown> | undefined)?.byteLength,
              ),
              inputChars: null,
              costCents: 0,
              anxFeeCredits: 0,
              status: 'error',
              errorMessage: failure,
            });
          } else {
            beginCreate('stt', payload, unwrapData(result), startedAt);
          }
        } else if (command === 'anx.inference.tts.create') {
          const failure = failedMessage(result);
          if (failure) {
            const modelId =
              (typeof payload?.model === 'string' && payload.model) ||
              (typeof payload?.modelId === 'string' && payload.modelId) ||
              null;
            record({
              kind: 'tts',
              location: 'cloud',
              modelId,
              modelLabel: modelId,
              subscriptionId: null,
              ...contextFields(),
              startedAt,
              durationMs: Math.max(0, now() - startedAt),
              audioMs: null,
              inputBytes: null,
              inputChars: typeof payload?.text === 'string' ? payload.text.length : null,
              costCents: 0,
              anxFeeCredits: 0,
              status: 'error',
              errorMessage: failure,
            });
          } else {
            beginCreate('tts', payload, unwrapData(result), startedAt);
          }
        } else if (command === 'anx.inference.stt.live-session.create') {
          // A live stream has no single completion instant, so record the session
          // start with no duration rather than inventing one.
          const data = unwrapData(result);
          const modelId =
            (typeof data.modelId === 'string' && data.modelId) ||
            (typeof payload?.modelId === 'string' && payload.modelId) ||
            null;
          const failure = failedMessage(result);
          record({
            kind: 'stt',
            location: 'cloud',
            modelId,
            modelLabel: modelNameFrom(data) ?? modelId,
            subscriptionId: subscriptionIdFrom(data),
            ...contextFields(),
            startedAt,
            durationMs: failure ? Math.max(0, now() - startedAt) : null,
            audioMs: null,
            inputBytes: null,
            inputChars: null,
            costCents: 0,
            anxFeeCredits: 0,
            status: failure ? 'error' : 'live',
            errorMessage: failure,
          });
        } else if (command === 'anx.inference.workloads.get') {
          const data = unwrapData(result);
          const workloadId =
            (typeof payload?.workloadId === 'string' && payload.workloadId) ||
            workloadIdFrom(data);
          if (workloadId && pending.has(workloadId)) {
            const failure = failedMessage(result);
            if (failure) {
              // The poll itself failed (e.g. WORKLOAD_NOT_FOUND): close the entry
              // instead of leaving it pending forever.
              finalize(workloadId, { status: 'error', errorMessage: failure });
            } else {
              const status = statusFrom(data);
              if (TERMINAL_STATUSES.has(status)) {
                const cost = costFrom(data);
                const failed = status === 'failed' || status === 'error';
                const cancelled = status === 'cancelled' || status === 'canceled';
                const entry = finalize(workloadId, {
                  status: failed ? 'error' : cancelled ? 'cancelled' : 'ok',
                  costCents: cost.costCents,
                  anxFeeCredits: cost.anxFeeCredits,
                  providerCost: cost.providerCost,
                  providerCostCurrency: cost.providerCostCurrency,
                  durationMs: workloadDurationMs(data),
                  modelId:
                    typeof data.resolvedModel === 'string' && data.resolvedModel
                      ? data.resolvedModel
                      : undefined,
                  modelLabel: modelNameFrom(data) ?? undefined,
                  subscriptionId: subscriptionIdFrom(data),
                  errorMessage: failed
                    ? String(
                        (data.errorMessage as string | undefined) ||
                          (data.resultPayload as { error?: string } | null)?.error ||
                          'Speech request failed',
                      )
                    : null,
                });
                if (entry) {
                  trackPlayback(entry, data);
                  // Billing can settle a tick after `completed`; re-read once or
                  // twice so the cost is not stuck at 0.
                  refetchSettledBilling(original, workloadId, entry);
                }
              }
            }
          }
        } else if (command === 'anx.inference.workloads.cancel') {
          const workloadId =
            (typeof payload?.workloadId === 'string' && payload.workloadId) || '';
          if (workloadId && pending.has(workloadId)) {
            finalize(workloadId, { status: 'cancelled' });
          }
        }
      } catch {
        // Instrumentation must never break the call it observes.
      }

      return result;
    };
    (client as VoiceCommandClient).send = wrapped;
    return client;
  }

  return {
    instrument,
    pendingCount: () => pending.size,
  };
}

const defaultInstrumentation = createVoiceCommandInstrumentation();

/** Wrap a command client's `send` with the process-wide usage track. */
export function instrumentVoiceCommandClient<T extends VoiceCommandClient>(client: T): T {
  return defaultInstrumentation.instrument(client);
}

/**
 * Record one on-device STT call. The wake transcriber calls this directly
 * because local transcription never touches the command client.
 */
export function recordLocalStt(input: {
  modelId: string | null;
  modelLabel: string | null;
  startedAt: number;
  durationMs: number;
  audioMs: number | null;
  inputBytes: number | null;
  status: 'ok' | 'error';
  errorMessage?: string | null;
}): VoiceUsageEntry {
  const ctx = getVoiceUsageContext();
  return recordVoiceUsage({
    kind: 'stt',
    location: 'local',
    modelId: input.modelId,
    modelLabel: input.modelLabel,
    subscriptionId: null,
    agentId: ctx.agentId,
    agentName: ctx.agentName,
    conversationId: ctx.conversationId,
    source: ctx.source,
    startedAt: input.startedAt,
    durationMs: Math.max(0, input.durationMs),
    audioMs: input.audioMs,
    inputBytes: input.inputBytes,
    inputChars: null,
    costCents: 0,
    anxFeeCredits: 0,
    status: input.status,
    errorMessage: input.errorMessage ?? null,
  });
}
