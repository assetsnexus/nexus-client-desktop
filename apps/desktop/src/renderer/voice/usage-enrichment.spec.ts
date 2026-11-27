import { afterEach, describe, expect, it } from 'vitest';
import type { CommandClient } from '@nexus/chat-core';
import {
  loadVoiceUsageEnrichment,
  looksLikeUuid,
  resetVoiceUsageEnrichmentCache,
} from './usage-enrichment.js';

function fakeClient(): { client: CommandClient; calls: string[] } {
  const calls: string[] = [];
  const client = {
    async send(command: string, payload?: Record<string, unknown>) {
      calls.push(command);
      if (command === 'anx.subscription.list') {
        const org = payload?.subscriberType === 'ORG';
        return {
          ok: true,
          data: {
            subscriptions: org
              ? [
                  {
                    _id: 'sub-org',
                    offerTitle: 'Org AI Models',
                    billing: { currency: 'USD' },
                    subscriberType: 'ORG',
                  },
                ]
              : [
                  {
                    _id: 'sub-user',
                    displayName: 'ElevenLabs Voice',
                    billing: { currency: 'eur' },
                    subscriberType: 'USER',
                  },
                ],
          },
        };
      }
      if (command === 'anx.inference.stt.models.list') {
        return {
          ok: true,
          data: {
            models: [
              { id: 'model-uuid', displayName: 'Whisper Large v3', modality: 'stt' },
              { id: 'tts-uuid', displayName: 'Fish Speech', modality: 'tts' },
            ],
          },
        };
      }
      return { ok: true, data: {} };
    },
  } as unknown as CommandClient;
  return { client, calls };
}

afterEach(() => resetVoiceUsageEnrichmentCache());

describe('voice usage enrichment', () => {
  it('resolves subscription names/currencies and model display names', async () => {
    const { client } = fakeClient();
    const result = await loadVoiceUsageEnrichment(client, { userId: 'u1', orgId: 'o1' });
    expect(result.subscriptions.get('sub-user')).toMatchObject({
      name: 'ElevenLabs Voice',
      currency: 'EUR',
      surface: 'user',
    });
    expect(result.subscriptions.get('sub-org')).toMatchObject({
      name: 'Org AI Models',
      currency: 'USD',
      surface: 'org',
    });
    expect(result.models.get('model-uuid')).toBe('Whisper Large v3');
    expect(result.models.get('tts-uuid')).toBe('Fish Speech');
  });

  it('caches per identity and refetches on an identity switch', async () => {
    const { client, calls } = fakeClient();
    await loadVoiceUsageEnrichment(client, { userId: 'u1', orgId: null });
    const afterFirst = calls.length;
    await loadVoiceUsageEnrichment(client, { userId: 'u1', orgId: null });
    expect(calls.length).toBe(afterFirst);
    await loadVoiceUsageEnrichment(client, { userId: 'u2', orgId: null });
    expect(calls.length).toBeGreaterThan(afterFirst);
  });

  it('does not fetch org subscriptions without an org id', async () => {
    const { client, calls } = fakeClient();
    await loadVoiceUsageEnrichment(client, { userId: 'u1', orgId: null });
    // One USER list + one model list; no ORG list.
    expect(calls.filter((c) => c === 'anx.subscription.list')).toHaveLength(1);
  });

  it('detects bare UUIDs', () => {
    expect(looksLikeUuid('01a80e8e-ed92-4ff3-9260-60018ccfd769')).toBe(true);
    expect(looksLikeUuid('Whisper Large v3')).toBe(false);
    expect(looksLikeUuid(null)).toBe(false);
  });
});
