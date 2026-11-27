import { describe, expect, it } from 'vitest';
import {
  createVoiceUsageLedger,
  formatDurationMs,
  formatMoneyMinor,
  summarizeVoiceUsage,
  VOICE_USAGE_STORAGE_KEY,
  type StorageLike,
  type VoiceUsageEntry,
} from './usage-ledger.js';

function memoryStorage(): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    },
  };
}

function entry(over: Partial<VoiceUsageEntry> = {}): VoiceUsageEntry {
  return {
    id: 'entry-1',
    kind: 'stt',
    location: 'cloud',
    modelId: 'whisper-1',
    modelLabel: 'Whisper',
    subscriptionId: 'sub-1',
    agentId: 'agent-1',
    agentName: 'Rune',
    conversationId: 'conv-1',
    source: 'chat',
    startedAt: 1_000,
    durationMs: 500,
    playbackMs: null,
    audioMs: 3_000,
    inputBytes: 12_000,
    inputChars: null,
    costCents: 2,
    anxFeeCredits: 0.2,
    providerCost: null,
    providerCostCurrency: null,
    status: 'ok',
    errorMessage: null,
    ...over,
  };
}

describe('voice usage ledger', () => {
  it('records newest-first and notifies subscribers', () => {
    const ledger = createVoiceUsageLedger({ storage: null, now: () => 5_000 });
    let calls = 0;
    const unsubscribe = ledger.subscribe(() => {
      calls += 1;
    });
    ledger.record(entry({ startedAt: 1 }));
    ledger.record(entry({ startedAt: 2 }));
    expect(ledger.getEntries().map((e) => e.startedAt)).toEqual([2, 1]);
    expect(calls).toBe(2);
    unsubscribe();
  });

  it('persists and reloads from storage', () => {
    const storage = memoryStorage();
    const ledger = createVoiceUsageLedger({ storage, now: () => 5_000 });
    ledger.record(entry({ startedAt: 42 }));
    const reloaded = createVoiceUsageLedger({ storage, now: () => 5_000 });
    expect(reloaded.getEntries()).toHaveLength(1);
    expect(reloaded.getEntries()[0]?.startedAt).toBe(42);
  });

  it('migrates legacy providerCostUsd entries on load', () => {
    const storage = memoryStorage();
    storage.setItem(
      VOICE_USAGE_STORAGE_KEY,
      JSON.stringify([
        { id: 'legacy', kind: 'tts', location: 'cloud', startedAt: 1, providerCostUsd: 0.0042 },
      ]),
    );
    const ledger = createVoiceUsageLedger({ storage, now: () => 5_000 });
    const migrated = ledger.getEntries()[0];
    expect(migrated?.providerCost).toBe(0.0042);
    expect(migrated?.providerCostCurrency).toBe('USD');
  });

  it('bounds the retained entries', () => {
    const ledger = createVoiceUsageLedger({ storage: null, maxEntries: 3, now: () => 1 });
    for (let i = 0; i < 5; i += 1) ledger.record(entry({ startedAt: i }));
    expect(ledger.getEntries()).toHaveLength(3);
    expect(ledger.getEntries().map((e) => e.startedAt)).toEqual([4, 3, 2]);
  });

  it('patches an entry in place (playback time after the audio ends)', () => {
    const ledger = createVoiceUsageLedger({ storage: null, now: () => 1 });
    const created = ledger.record(entry({ kind: 'tts', playbackMs: null }));
    const patched = ledger.patch(created.id, { playbackMs: 2_400 });
    expect(patched?.playbackMs).toBe(2_400);
    expect(ledger.getEntries()[0]?.playbackMs).toBe(2_400);
    expect(ledger.patch('missing', { playbackMs: 1 })).toBeNull();
  });

  it('clears entries and storage', () => {
    const storage = memoryStorage();
    const ledger = createVoiceUsageLedger({ storage, now: () => 1 });
    ledger.record(entry());
    ledger.clear();
    expect(ledger.getEntries()).toEqual([]);
    expect(storage.data.size).toBe(0);
  });

  it('ignores malformed persisted rows', () => {
    const storage = memoryStorage();
    storage.setItem('anx-voice-usage-v1', JSON.stringify([{ nope: true }, entry()]));
    const ledger = createVoiceUsageLedger({ storage, now: () => 1 });
    expect(ledger.getEntries()).toHaveLength(1);
  });
});

describe('summarizeVoiceUsage', () => {
  it('splits by kind and location and sums duration/cost', () => {
    const entries: VoiceUsageEntry[] = [
      entry({ kind: 'stt', location: 'local', durationMs: 100, costCents: 0 }),
      entry({ kind: 'stt', location: 'cloud', durationMs: 200, costCents: 3 }),
      entry({ kind: 'tts', location: 'cloud', durationMs: 400, costCents: 5 }),
    ];
    const summary = summarizeVoiceUsage(entries);
    expect(summary.total).toBe(3);
    expect(summary.stt.total).toBe(2);
    expect(summary.stt.local).toBe(1);
    expect(summary.stt.cloud).toBe(1);
    expect(summary.stt.localMs).toBe(100);
    expect(summary.stt.cloudMs).toBe(200);
    expect(summary.stt.costCents).toBe(3);
    expect(summary.tts.total).toBe(1);
    expect(summary.tts.cloudMs).toBe(400);
    expect(summary.tts.costCents).toBe(5);
  });

  it('excludes live streams (null duration) from duration totals', () => {
    const summary = summarizeVoiceUsage([entry({ durationMs: null, status: 'live' })]);
    expect(summary.stt.cloud).toBe(1);
    expect(summary.stt.cloudMs).toBe(0);
  });
});

describe('formatting', () => {
  it('formats durations', () => {
    expect(formatDurationMs(null)).toBe('—');
    expect(formatDurationMs(340)).toBe('340 ms');
    expect(formatDurationMs(1_500)).toBe('1.5 s');
    expect(formatDurationMs(65_000)).toBe('1 m 5 s');
  });

  it('formats costs in the subscription currency with four decimals', () => {
    expect(formatMoneyMinor(null, 'EUR')).toBe('—');
    expect(formatMoneyMinor(0, 'EUR', 'en')).toBe('€0.0000');
    expect(formatMoneyMinor(0.4, 'EUR', 'en')).toBe('€0.0040');
    expect(formatMoneyMinor(4, 'EUR', 'en')).toBe('€0.0400');
    expect(formatMoneyMinor(340, 'USD', 'en')).toBe('$3.4000');
    // Unknown currency: a bare amount, never the old "cr" unit.
    expect(formatMoneyMinor(4, null, 'en')).toBe('0.0400');
  });
});
