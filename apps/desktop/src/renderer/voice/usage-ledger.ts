/**
 * Client-side speech (STT/TTS) usage ledger.
 *
 * The desktop app is the only place that knows *which* agent a speech call was
 * made for, so the usage track lives here rather than on the region. Every
 * transcription and every spoken reply records one entry:
 *
 *  - `kind`     — speech-to-text or text-to-speech
 *  - `location` — on this device (`local`) or the region inference workload
 *                 (`cloud`)
 *  - `agentId` / `agentName` — who the call was for (best effort; a settings
 *                 preview has no agent)
 *  - `durationMs` — wall-clock time spent in the model call (null for a live
 *                 streaming session, which has no single completion instant)
 *  - `costCents` / `anxFeeCredits` — what the region billed for a cloud call
 *                 (always 0 for a local call)
 *
 * The ledger is deliberately framework-free and dependency-injected so the
 * recording/persistence/aggregation policy is unit-testable without React,
 * Electron, or a region. The renderer singleton is created at module load and
 * persisted to `localStorage`, so the track survives a reload.
 *
 * SCOPE: this track covers desktop-side inference/models (cloud STT/TTS and
 * on-device speech). Local/unbilled usage is never reported to region/inference;
 * it stays in this client-side ledger. Agent LLM usage is region-side and is
 * deliberately not part of this track.
 */

export type VoiceUsageKind = 'stt' | 'tts';
export type VoiceUsageLocation = 'local' | 'cloud';
export type VoiceUsageStatus = 'ok' | 'error' | 'cancelled' | 'live';
/** Where the call came from, for the "by agent / by surface" breakdown. */
export type VoiceUsageSource = 'chat' | 'wake' | 'meeting' | 'notification' | 'settings' | 'unknown';

export type VoiceUsageEntry = {
  id: string;
  kind: VoiceUsageKind;
  location: VoiceUsageLocation;
  /** Model id/slug as requested (cloud) or the on-device model label (local). */
  modelId: string | null;
  /** Human label for the model (falls back to `modelId`). */
  modelLabel: string | null;
  /**
   * Subscription that paid for a cloud call (the workload's pinned payer). The
   * UI resolves its display name and currency from the region subscription list.
   */
  subscriptionId: string | null;
  agentId: string | null;
  agentName: string | null;
  conversationId: string | null;
  source: VoiceUsageSource;
  /** Epoch ms when the call started. */
  startedAt: number;
  /** Wall-clock time spent in the model call; null for a live stream. */
  durationMs: number | null;
  /** Audio playback length for a TTS call (null for STT / live streams). */
  playbackMs: number | null;
  /** Audio length for STT (from the captured PCM), when known. */
  audioMs: number | null;
  /** Input size: bytes for STT, characters for TTS. */
  inputBytes: number | null;
  inputChars: number | null;
  /** Region-billed cost in cents (0 for local calls). */
  costCents: number | null;
  /** ANX platform fee portion, in credits (0 for local calls). */
  anxFeeCredits: number | null;
  /**
   * Provider COGS, currency-neutral. BYOK moves no Nexus credits, so `costCents`
   * is 0 while this is the real cost the caller paid the provider. The currency
   * is `providerCostCurrency` (from the model use result) or the subscription
   * currency (default 1:1).
   */
  providerCost: number | null;
  /** Currency for `providerCost`; null means "use the subscription currency". */
  providerCostCurrency: string | null;
  status: VoiceUsageStatus;
  errorMessage: string | null;
};

/** The fields a caller supplies; the ledger assigns `id` and normalizes. */
export type VoiceUsageInput = Omit<
  VoiceUsageEntry,
  'id' | 'playbackMs' | 'providerCost' | 'providerCostCurrency'
> & {
  id?: string;
  playbackMs?: number | null;
  providerCost?: number | null;
  providerCostCurrency?: string | null;
};

export type VoiceUsageSummaryBucket = {
  total: number;
  local: number;
  cloud: number;
  /** Summed wall-clock duration of completed calls (live streams excluded). */
  localMs: number;
  cloudMs: number;
  /** Summed region-billed cost in cents. */
  costCents: number;
};

export type VoiceUsageSummary = {
  total: number;
  stt: VoiceUsageSummaryBucket;
  tts: VoiceUsageSummaryBucket;
};

export type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export type VoiceUsageLedgerOptions = {
  storage?: StorageLike | null;
  /** Injected for tests. */
  now?: () => number;
  /** Hard cap on retained entries (oldest dropped first). */
  maxEntries?: number;
  /** Injected for tests; defaults to `crypto.randomUUID` / a counter. */
  makeId?: () => string;
};

export type VoiceUsageLedger = {
  subscribe(listener: () => void): () => void;
  /** Newest-first snapshot (stable identity until it changes). */
  getEntries(): VoiceUsageEntry[];
  record(input: VoiceUsageInput): VoiceUsageEntry;
  /** Patch one entry in place (e.g. add playback time after the audio ends). */
  patch(id: string, patch: Partial<VoiceUsageEntry>): VoiceUsageEntry | null;
  clear(): void;
};

export const VOICE_USAGE_STORAGE_KEY = 'anx-voice-usage-v1';
export const VOICE_USAGE_MAX_ENTRIES = 500;

function emptyBucket(): VoiceUsageSummaryBucket {
  return { total: 0, local: 0, cloud: 0, localMs: 0, cloudMs: 0, costCents: 0 };
}

/** Aggregate a list of entries into per-kind, per-location totals. */
export function summarizeVoiceUsage(entries: readonly VoiceUsageEntry[]): VoiceUsageSummary {
  const summary: VoiceUsageSummary = { total: 0, stt: emptyBucket(), tts: emptyBucket() };
  for (const entry of entries) {
    const bucket = entry.kind === 'tts' ? summary.tts : summary.stt;
    summary.total += 1;
    bucket.total += 1;
    if (entry.location === 'local') bucket.local += 1;
    else bucket.cloud += 1;
    if (entry.durationMs != null && entry.durationMs > 0) {
      if (entry.location === 'local') bucket.localMs += entry.durationMs;
      else bucket.cloudMs += entry.durationMs;
    }
    if (entry.costCents != null && entry.costCents > 0) {
      bucket.costCents += entry.costCents;
    }
  }
  return summary;
}

/** `1.2 s` / `340 ms` / `2 m 5 s` — compact, locale-neutral duration. */
export function formatDurationMs(ms: number | null | undefined): string {
  if (ms == null || !Number.isFinite(ms) || ms < 0) return '—';
  if (ms < 1000) return `${Math.round(ms)} ms`;
  const seconds = ms / 1000;
  if (seconds < 60) return `${seconds.toFixed(seconds < 10 ? 1 : 0)} s`;
  const minutes = Math.floor(seconds / 60);
  const rest = Math.round(seconds % 60);
  return `${minutes} m ${rest} s`;
}

/**
 * Format a provider COGS amount in USD. BYOK moves no Nexus credits, so this is
 * the real cost the caller paid the provider; sub-cent values keep four decimals.
 */
export function formatUsd(usd: number | null | undefined): string {
  if (usd == null || !Number.isFinite(usd)) return '—';
  const digits = usd !== 0 && Math.abs(usd) < 0.01 ? 4 : 2;
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(usd);
  } catch {
    return `$${usd.toFixed(digits)}`;
  }
}

/**
 * Format a region-billed amount in the subscription's currency. `minor` is in
 * minor units (cents); sub-cent values keep four decimals so a cheap call never
 * reads as free. Falls back to a bare amount when the currency is unknown.
 */
export function formatMoneyMinor(
  minor: number | null | undefined,
  currency: string | null | undefined,
  locale?: string,
): string {
  if (minor == null || !Number.isFinite(minor)) return '—';
  const amount = minor / 100;
  const cur = currency?.trim().toUpperCase() || null;
  // Four decimals: a speech call is often a fraction of a cent, and two
  // decimals would round it to a misleading 0.00.
  const digits = 4;
  if (cur) {
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: cur,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      }).format(amount);
    } catch {
      return `${amount.toFixed(digits)} ${cur}`;
    }
  }
  return amount.toFixed(digits);
}

function defaultStorage(): StorageLike | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

function defaultMakeId(): string {
  try {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    /* fall through */
  }
  return `vu_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

function isEntry(value: unknown): value is VoiceUsageEntry {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    (v.kind === 'stt' || v.kind === 'tts') &&
    (v.location === 'local' || v.location === 'cloud') &&
    typeof v.startedAt === 'number'
  );
}

/** Old entries stored `providerCostUsd`; map it to the currency-neutral field. */
function migrateEntry(entry: VoiceUsageEntry): VoiceUsageEntry {
  const legacy = entry as VoiceUsageEntry & { providerCostUsd?: number | null };
  if (entry.providerCost == null && legacy.providerCostUsd != null) {
    return {
      ...entry,
      providerCost: legacy.providerCostUsd,
      providerCostCurrency: entry.providerCostCurrency ?? 'USD',
    };
  }
  return entry;
}

function normalizeEntry(input: VoiceUsageInput, id: string, nowMs: number): VoiceUsageEntry {
  return {
    id,
    kind: input.kind,
    location: input.location,
    modelId: input.modelId ?? null,
    modelLabel: input.modelLabel ?? input.modelId ?? null,
    subscriptionId: input.subscriptionId ?? null,
    agentId: input.agentId ?? null,
    agentName: input.agentName ?? null,
    conversationId: input.conversationId ?? null,
    source: input.source ?? 'unknown',
    startedAt: Number.isFinite(input.startedAt) ? input.startedAt : nowMs,
    durationMs: input.durationMs ?? null,
    playbackMs: input.playbackMs ?? null,
    audioMs: input.audioMs ?? null,
    inputBytes: input.inputBytes ?? null,
    inputChars: input.inputChars ?? null,
    costCents: input.costCents ?? null,
    anxFeeCredits: input.anxFeeCredits ?? null,
    providerCost: input.providerCost ?? null,
    providerCostCurrency: input.providerCostCurrency ?? null,
    status: input.status ?? 'ok',
    errorMessage: input.errorMessage ?? null,
  };
}

export function createVoiceUsageLedger(options: VoiceUsageLedgerOptions = {}): VoiceUsageLedger {
  const storage = options.storage === undefined ? defaultStorage() : options.storage;
  const now = options.now ?? (() => Date.now());
  const maxEntries = Math.max(1, options.maxEntries ?? VOICE_USAGE_MAX_ENTRIES);
  const makeId = options.makeId ?? defaultMakeId;
  const listeners = new Set<() => void>();

  let entries: VoiceUsageEntry[] = load();

  function load(): VoiceUsageEntry[] {
    if (!storage) return [];
    try {
      const raw = storage.getItem(VOICE_USAGE_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isEntry).map(migrateEntry).slice(0, maxEntries);
    } catch {
      return [];
    }
  }

  function persist(): void {
    if (!storage) return;
    try {
      storage.setItem(VOICE_USAGE_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      /* quota / private mode — the in-memory track still works */
    }
  }

  function emit(): void {
    for (const listener of listeners) {
      try {
        listener();
      } catch {
        /* a broken listener must not break the ledger */
      }
    }
  }

  // The main window and every companion share one origin (and therefore one
  // localStorage), but a record written by a companion does not notify this
  // window's subscribers. Mirror changes over a BroadcastChannel so an open
  // settings pane updates live; the receiver only reloads, never re-broadcasts.
  let channel: BroadcastChannel | null = null;
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel('anx-voice-usage');
      channel.onmessage = () => {
        entries = load();
        emit();
      };
      // Node's BroadcastChannel keeps the event loop alive; the renderer does not
      // care, but a test process must still exit.
      (channel as { unref?: () => void }).unref?.();
    } catch {
      channel = null;
    }
  }

  function broadcast(): void {
    try {
      channel?.postMessage('changed');
    } catch {
      /* channel closed */
    }
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getEntries() {
      return entries;
    },
    record(input) {
      const entry = normalizeEntry(input, input.id ?? makeId(), now());
      // Newest first, bounded so a long-running install cannot grow unbounded.
      entries = [entry, ...entries].slice(0, maxEntries);
      persist();
      emit();
      broadcast();
      return entry;
    },
    patch(id, patch) {
      const index = entries.findIndex((entry) => entry.id === id);
      if (index < 0) return null;
      const next: VoiceUsageEntry = { ...entries[index]!, ...patch, id };
      entries = [...entries.slice(0, index), next, ...entries.slice(index + 1)];
      persist();
      emit();
      broadcast();
      return next;
    },
    clear() {
      entries = [];
      if (storage) {
        try {
          storage.removeItem(VOICE_USAGE_STORAGE_KEY);
        } catch {
          /* ignore */
        }
      }
      emit();
      broadcast();
    },
  };
}

/** Process-wide ledger used by the renderer. */
export const voiceUsageLedger = createVoiceUsageLedger();

/** Convenience: record one entry on the singleton ledger. */
export function recordVoiceUsage(input: VoiceUsageInput): VoiceUsageEntry {
  return voiceUsageLedger.record(input);
}
