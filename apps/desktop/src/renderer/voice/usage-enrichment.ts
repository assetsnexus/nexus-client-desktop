/**
 * Enrichment for the speech-usage track: subscription names + currencies and
 * human model names.
 *
 * The workload view carries a subscription id and (on the terminal poll) a model
 * display name, but a live-session create or an early poll may only carry raw
 * ids. This module resolves both from the region once and caches the result, so
 * the settings table can render "ElevenLabs · Voice" and "€0.04" instead of a
 * UUID and "0 cr".
 *
 * Both lookups are read-only and best-effort: a failure leaves the raw value in
 * place rather than blanking the table.
 */

import { listAudioModels, type CommandClient } from '@nexus/chat-core';

export type SubscriptionSurface = 'user' | 'org';

export type SubscriptionInfo = {
  id: string;
  name: string;
  /** ISO currency from the subscription's billing block (e.g. `EUR`). */
  currency: string | null;
  surface: SubscriptionSurface;
};

export type VoiceUsageEnrichment = {
  subscriptions: Map<string, SubscriptionInfo>;
  /** Audio model id → display name. */
  models: Map<string, string>;
};

export type EnrichmentIdentity = {
  userId: string | null;
  orgId: string | null;
};

const CACHE_TTL_MS = 5 * 60 * 1000;

let cache: { key: string; at: number; value: VoiceUsageEnrichment } | null = null;

function cacheKey(identity: EnrichmentIdentity): string {
  return `${identity.userId ?? ''}|${identity.orgId ?? ''}`;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}

function subscriptionRows(result: unknown): Array<Record<string, unknown>> {
  const data = asRecord(result);
  const body = asRecord(data.data ?? data.responseObject ?? data);
  const rows = body.subscriptions ?? body.items ?? body.rows;
  return Array.isArray(rows) ? rows.map(asRecord) : [];
}

function toSubscriptionInfo(
  row: Record<string, unknown>,
  surface: SubscriptionSurface,
): SubscriptionInfo | null {
  const id = String(row._id ?? row.id ?? row.subscriptionId ?? '').trim();
  if (!id) return null;
  const billing = asRecord(row.billing);
  const currency =
    typeof billing.currency === 'string' && billing.currency.trim()
      ? billing.currency.trim().toUpperCase()
      : null;
  const name =
    (typeof row.displayName === 'string' && row.displayName.trim()) ||
    (typeof row.offerTitle === 'string' && row.offerTitle.trim()) ||
    (typeof row.name === 'string' && row.name.trim()) ||
    (typeof row.subscriptionType === 'string' && row.subscriptionType.trim()) ||
    'Subscription';
  return { id, name, currency, surface };
}

async function fetchSubscriptions(
  client: CommandClient,
  subscriberType: 'USER' | 'ORG',
  surface: SubscriptionSurface,
): Promise<SubscriptionInfo[]> {
  try {
    const result = await client.send('anx.subscription.list', { subscriberType });
    return subscriptionRows(result)
      .map((row) => toSubscriptionInfo(row, surface))
      .filter((row): row is SubscriptionInfo => Boolean(row));
  } catch {
    return [];
  }
}

async function fetchModelNames(client: CommandClient): Promise<Map<string, string>> {
  const names = new Map<string, string>();
  try {
    const models = await listAudioModels(client, 'both');
    for (const model of models) {
      if (model.id && model.displayName) names.set(model.id, model.displayName);
    }
  } catch {
    /* leave the raw id in place */
  }
  return names;
}

/**
 * Load (or reuse a recent) subscription + model-name catalog. Pass the same
 * identity the command client was built for so a user/org switch invalidates the
 * cache.
 */
export async function loadVoiceUsageEnrichment(
  client: CommandClient,
  identity: EnrichmentIdentity,
  options: { force?: boolean; now?: () => number } = {},
): Promise<VoiceUsageEnrichment> {
  const now = options.now ?? (() => Date.now());
  const key = cacheKey(identity);
  if (!options.force && cache && cache.key === key && now() - cache.at < CACHE_TTL_MS) {
    return cache.value;
  }

  const [userSubs, orgSubs, models] = await Promise.all([
    fetchSubscriptions(client, 'USER', 'user'),
    identity.orgId ? fetchSubscriptions(client, 'ORG', 'org') : Promise.resolve([]),
    fetchModelNames(client),
  ]);

  const subscriptions = new Map<string, SubscriptionInfo>();
  for (const sub of [...userSubs, ...orgSubs]) {
    if (!subscriptions.has(sub.id)) subscriptions.set(sub.id, sub);
  }
  const value: VoiceUsageEnrichment = { subscriptions, models };
  cache = { key, at: now(), value };
  return value;
}

/** Drop the cache (identity switch / sign-out). */
export function resetVoiceUsageEnrichmentCache(): void {
  cache = null;
}

/** True when a string looks like a bare UUID rather than a readable name. */
export function looksLikeUuid(value: string | null | undefined): boolean {
  return Boolean(
    value &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value.trim()),
  );
}
