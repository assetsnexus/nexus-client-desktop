import { afterEach, describe, expect, it } from 'vitest';
import {
  createVoiceCommandInstrumentation,
  type VoiceCommandClient,
} from './usage-instrument.js';
import { createVoiceUsageLedger } from './usage-ledger.js';
import { resetVoiceUsageContext, setVoiceUsageContext } from './usage-context.js';

type Handler = (command: string, payload?: Record<string, unknown>) => unknown;

function fakeClient(handler: Handler): VoiceCommandClient {
  return {
    send: async (command, payload) => handler(command, payload),
  };
}

function setup(handler: Handler) {
  let clock = 1_000;
  const ledger = createVoiceUsageLedger({ storage: null, now: () => clock });
  const instrumentation = createVoiceCommandInstrumentation({
    ledger,
    now: () => clock,
  });
  const client = instrumentation.instrument(fakeClient(handler));
  return {
    ledger,
    instrumentation,
    client,
    advance: (ms: number) => {
      clock += ms;
    },
  };
}

afterEach(() => resetVoiceUsageContext());

describe('voice command instrumentation', () => {
  it('correlates an STT create with its terminal poll (duration + cost + agent)', async () => {
    setVoiceUsageContext({
      agentId: 'agent-1',
      agentName: 'Rune',
      conversationId: 'conv-1',
      source: 'chat',
    });
    let terminal = false;
    const { ledger, client, advance } = setup((command) => {
      if (command === 'anx.inference.stt.create') {
        return { ok: true, data: { workloadId: 'w1', status: 'queued' } };
      }
      if (command === 'anx.inference.workloads.get') {
        return {
          ok: true,
          data: terminal
            ? { workloadId: 'w1', status: 'completed', costCents: 4, anxFeeCredits: 0.4 }
            : { workloadId: 'w1', status: 'running' },
        };
      }
      return { ok: true, data: {} };
    });
    await client.send('anx.inference.stt.create', {
      model: 'whisper-1',
      audio: { byteLength: 4096 },
    });
    advance(250);
    await client.send('anx.inference.workloads.get', { workloadId: 'w1' });
    // Not terminal yet: nothing recorded.
    expect(ledger.getEntries()).toHaveLength(0);

    terminal = true;
    advance(650);
    await client.send('anx.inference.workloads.get', { workloadId: 'w1' });
    const [entry] = ledger.getEntries();
    expect(entry).toMatchObject({
      kind: 'stt',
      location: 'cloud',
      modelId: 'whisper-1',
      agentId: 'agent-1',
      agentName: 'Rune',
      conversationId: 'conv-1',
      source: 'chat',
      durationMs: 900,
      inputBytes: 4096,
      costCents: 4,
      anxFeeCredits: 0.4,
      status: 'ok',
    });
  });

  it('prefers the workload timestamps over the client wall clock', async () => {
    const { ledger, client, advance } = setup((command) => {
      if (command === 'anx.inference.stt.create') {
        return { ok: true, data: { workloadId: 'w9' } };
      }
      return {
        ok: true,
        data: {
          workloadId: 'w9',
          status: 'completed',
          createdAt: '2026-01-01T00:00:00.000Z',
          updatedAt: '2026-01-01T00:00:01.500Z',
        },
      };
    });
    await client.send('anx.inference.stt.create', { model: 'whisper-1' });
    advance(5_000);
    await client.send('anx.inference.workloads.get', { workloadId: 'w9' });
    expect(ledger.getEntries()[0]?.durationMs).toBe(1_500);
  });

  it('records an immediate TTS result without a poll', async () => {
    const { ledger, client } = setup((command) => {
      if (command === 'anx.inference.tts.create') {
        return { ok: true, data: { workloadId: 'w2', dataBase64: 'AAAA' } };
      }
      return { ok: true, data: {} };
    });
    await client.send('anx.inference.tts.create', { model: 'fish-tts', text: 'hello' });
    const [entry] = ledger.getEntries();
    expect(entry).toMatchObject({
      kind: 'tts',
      location: 'cloud',
      modelId: 'fish-tts',
      inputChars: 5,
      status: 'ok',
    });
  });

  it('records a failed create as an error entry', async () => {
    const { ledger, client } = setup(() => ({ ok: false, message: 'no route' }));
    await client.send('anx.inference.stt.create', { model: 'whisper-1' });
    const [entry] = ledger.getEntries();
    expect(entry).toMatchObject({ kind: 'stt', status: 'error', errorMessage: 'no route' });
  });

  it('records a live STT session with no duration', async () => {
    const { ledger, client } = setup(() => ({
      ok: true,
      data: { modelId: 'whisper-live', token: 't', endpoints: ['wss://x'] },
    }));
    await client.send('anx.inference.stt.live-session.create', { modelId: 'whisper-live' });
    const [entry] = ledger.getEntries();
    expect(entry).toMatchObject({
      kind: 'stt',
      location: 'cloud',
      modelId: 'whisper-live',
      durationMs: null,
      status: 'live',
    });
  });

  it('marks a cancelled workload as cancelled', async () => {
    const { ledger, client } = setup((command) => {
      if (command === 'anx.inference.tts.create') {
        return { ok: true, data: { workloadId: 'w3' } };
      }
      return { ok: true, data: {} };
    });
    await client.send('anx.inference.tts.create', { model: 'fish-tts', text: 'hi' });
    await client.send('anx.inference.workloads.cancel', { workloadId: 'w3' });
    const [entry] = ledger.getEntries();
    expect(entry).toMatchObject({ kind: 'tts', status: 'cancelled' });
  });

  it('never throws into the caller when the response is malformed', async () => {
    const { ledger, client } = setup(() => null);
    await expect(client.send('anx.inference.stt.create', { model: 'x' })).resolves.toBeNull();
    // A null response has no workload id, so it is recorded as a completed call.
    expect(ledger.getEntries()).toHaveLength(1);
  });
});
