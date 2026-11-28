/**
 * Settings → Speech usage.
 *
 * A read-only, client-side track of every STT/TTS call this desktop made: which
 * model, whether it ran on this device or in the region cloud, for which agent,
 * how long it took, and (for cloud calls) what the region billed and on which
 * subscription.
 *
 * The data comes from `voiceUsageLedger`, which is fed by the command-client
 * instrumentation (cloud) and the wake transcriber (on-device). Subscription
 * names/currencies and model display names are resolved from the region once and
 * cached (`usage-enrichment`), so the table never shows a raw UUID or a
 * meaningless "cr" amount. The track is local to this machine and never
 * uploaded; the region's own ledger remains the billing truth.
 */

import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { useI18n, type MessageKey } from '../../i18n/index.js';
import {
  formatDurationMs,
  formatMoneyMinor,
  formatUsd,
  summarizeVoiceUsage,
  voiceUsageLedger,
  type VoiceUsageEntry,
  type VoiceUsageKind,
  type VoiceUsageLocation,
  type VoiceUsageStatus,
} from '../../voice/usage-ledger.js';
import {
  loadVoiceUsageEnrichment,
  looksLikeUuid,
  type VoiceUsageEnrichment,
} from '../../voice/usage-enrichment.js';
import { bridge } from '../../bridge.js';
import { createDesktopCommandClient, type DesktopIdentity } from './desktopCommandClient.js';
import { absolutePortalUrl, subscriptionDetailPath } from '../../storage/portal-links.js';
import {
  SectionCard,
  settingsGhostButton,
  settingsHint,
  settingsInput,
  settingsRow,
} from './settings-ui.js';

const STATUS_LABEL: Record<VoiceUsageStatus, MessageKey> = {
  ok: 'settings.voiceUsage.status.ok',
  error: 'settings.voiceUsage.status.error',
  cancelled: 'settings.voiceUsage.status.cancelled',
  live: 'settings.voiceUsage.status.live',
};

const STATUS_COLOR: Record<VoiceUsageStatus, string> = {
  ok: 'var(--nx-success, #4ade80)',
  error: 'var(--nx-error, #f2a1a1)',
  cancelled: 'var(--nx-text-muted, #8b95a1)',
  live: 'var(--nx-warning, #fbbf24)',
};

const KIND_LABEL: Record<VoiceUsageKind, MessageKey> = {
  stt: 'settings.voiceUsage.kind.stt',
  tts: 'settings.voiceUsage.kind.tts',
};

const LOCATION_LABEL: Record<VoiceUsageLocation, MessageKey> = {
  local: 'settings.voiceUsage.location.local',
  cloud: 'settings.voiceUsage.location.cloud',
};

type KindFilter = 'all' | VoiceUsageKind;
type LocationFilter = 'all' | VoiceUsageLocation;

const EMPTY_ENRICHMENT: VoiceUsageEnrichment = { subscriptions: new Map(), models: new Map() };

const grid: CSSProperties = {
  display: 'grid',
  gridTemplateColumns:
    'minmax(130px, 1.1fr) minmax(80px, 0.7fr) minmax(160px, 1.5fr) minmax(120px, 1fr) minmax(120px, 1fr) minmax(80px, 0.7fr) minmax(80px, 0.7fr) minmax(90px, 0.8fr) minmax(80px, 0.7fr)',
  gap: 8,
  alignItems: 'center',
  minWidth: 980,
};

function badge(color: string): CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '1px 8px',
    borderRadius: 999,
    border: `1px solid ${color}`,
    color,
    fontSize: 11,
    fontWeight: 600,
    whiteSpace: 'nowrap',
  };
}

function formatWhen(ms: number, locale: string): string {
  try {
    return new Date(ms).toLocaleString(locale);
  } catch {
    return '—';
  }
}

function agentKey(entry: VoiceUsageEntry): string {
  return entry.agentId ?? '__none__';
}

function agentLabel(entry: VoiceUsageEntry, fallback: string): string {
  // Never surface a raw agent id in the UI; an unnamed call is simply "No agent".
  return entry.agentName || fallback;
}

/** A readable model name, never a bare UUID. */
function modelLabelFor(entry: VoiceUsageEntry, enrichment: VoiceUsageEnrichment): string {
  if (entry.modelLabel && !looksLikeUuid(entry.modelLabel)) return entry.modelLabel;
  if (entry.modelId) {
    const fromCatalog = enrichment.models.get(entry.modelId);
    if (fromCatalog) return fromCatalog;
    if (!looksLikeUuid(entry.modelId)) return entry.modelId;
  }
  return '—';
}

function renderCostMap(
  map: Map<string, number>,
  locale: string,
): ReactNode {
  if (map.size === 0) return '—';
  return [...map.entries()]
    .map(([currency, minor]) => formatMoneyMinor(minor, currency || null, locale))
    .join(' · ');
}

export function VoiceUsageSection() {
  const { t, locale } = useI18n();
  const [entries, setEntries] = useState<VoiceUsageEntry[]>(() => voiceUsageLedger.getEntries());
  const [kind, setKind] = useState<KindFilter>('all');
  const [location, setLocation] = useState<LocationFilter>('all');
  const [agent, setAgent] = useState<string>('all');
  const [enrichment, setEnrichment] = useState<VoiceUsageEnrichment>(EMPTY_ENRICHMENT);
  const [portalUrl, setPortalUrl] = useState<string | null>(null);

  useEffect(() => {
    setEntries(voiceUsageLedger.getEntries());
    return voiceUsageLedger.subscribe(() => setEntries(voiceUsageLedger.getEntries()));
  }, []);

  // Resolve subscription names/currencies + model display names once. A failure
  // is non-fatal: the table falls back to "—" rather than a raw id.
  useEffect(() => {
    void (async () => {
      try {
        const [connection, auth] = await Promise.all([
          bridge.getConnectionConfig(),
          bridge.getAuthState(),
        ]);
        setPortalUrl(connection.portalUrl ?? null);
        if (auth.status !== 'signed_in') return;
        const identity: DesktopIdentity = {
          token: auth.token,
          userId: auth.identity.userId ?? null,
          orgId: auth.identity.orgId ?? null,
          role: auth.identity.role ?? null,
          deviceId: auth.identity.deviceId ?? null,
        };
        const client = createDesktopCommandClient({
          apiBaseUrl: connection.regionUrl,
          identity,
        });
        const result = await loadVoiceUsageEnrichment(client, {
          userId: auth.identity.userId ?? null,
          orgId: auth.identity.orgId ?? null,
        });
        setEnrichment(result);
      } catch {
        /* leave the raw values in place */
      }
    })();
  }, []);

  const agents = useMemo(() => {
    const seen = new Map<string, string>();
    for (const entry of entries) {
      const key = agentKey(entry);
      if (key === '__none__') continue;
      if (!seen.has(key)) seen.set(key, agentLabel(entry, t('settings.voiceUsage.unknownAgent')));
    }
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [entries, t]);

  const filtered = useMemo(
    () =>
      entries.filter((entry) => {
        if (kind !== 'all' && entry.kind !== kind) return false;
        if (location !== 'all' && entry.location !== location) return false;
        if (agent !== 'all' && agentKey(entry) !== agent) return false;
        return true;
      }),
    [entries, kind, location, agent],
  );

  const summary = useMemo(() => summarizeVoiceUsage(filtered), [filtered]);

  // Costs are per subscription currency, so a mixed set is shown per currency
  // rather than summed into one meaningless number.
  const costByKind = useMemo(() => {
    const stt = new Map<string, number>();
    const tts = new Map<string, number>();
    for (const entry of filtered) {
      if (entry.location === 'local' || !entry.costCents) continue;
      const currency = enrichment.subscriptions.get(entry.subscriptionId ?? '')?.currency ?? '';
      const map = entry.kind === 'tts' ? tts : stt;
      map.set(currency, (map.get(currency) ?? 0) + entry.costCents);
    }
    return { stt, tts };
  }, [filtered, enrichment]);

  // Provider COGS is separate from the billed credits: BYOK moves no Nexus
  // credits, so the billed amount is 0 while the provider cost is real.
  const providerCostByKind = useMemo(() => {
    let stt = 0;
    let tts = 0;
    for (const entry of filtered) {
      if (entry.location === 'local' || !entry.providerCost) continue;
      if (entry.kind === 'tts') tts += entry.providerCost;
      else stt += entry.providerCost;
    }
    return { stt, tts };
  }, [filtered]);

  const clear = () => {
    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      if (!window.confirm(t('settings.voiceUsage.clearConfirm'))) return;
    }
    voiceUsageLedger.clear();
  };

  const summaryCard = (
    title: string,
    bucket: typeof summary.stt,
    cost: ReactNode,
    providerCost: ReactNode,
  ) => (
    <div
      style={{
        flex: '1 1 220px',
        minWidth: 200,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        padding: 12,
        borderRadius: 10,
        border: '1px solid var(--nx-border, #2a333d)',
        background: '#111820',
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--nx-text, #e8eef4)' }}>{title}</div>
      <div style={{ fontSize: 12, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
        {t('settings.voiceUsage.summary.calls', { count: bucket.total })}
      </div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', fontSize: 12 }}>
        <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          {t('settings.voiceUsage.location.local')}:{' '}
          <strong style={{ color: 'var(--nx-text, #e8eef4)' }}>{bucket.local}</strong>
          {' · '}
          {formatDurationMs(bucket.localMs)}
        </span>
        <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          {t('settings.voiceUsage.location.cloud')}:{' '}
          <strong style={{ color: 'var(--nx-text, #e8eef4)' }}>{bucket.cloud}</strong>
          {' · '}
          {formatDurationMs(bucket.cloudMs)}
        </span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
        {t('settings.voiceUsage.summary.cost')}:{' '}
        <strong style={{ color: 'var(--nx-text, #e8eef4)' }}>{cost}</strong>
        {providerCost !== '—' ? (
          <span style={{ color: 'var(--nx-text-muted, #6b7784)' }}> · {providerCost} provider</span>
        ) : null}
      </div>
    </div>
  );

  return (
    <SectionCard title={t('settings.voiceUsage.title')} help={t('settings.voiceUsage.help')}>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {summaryCard(
          t('settings.voiceUsage.kind.stt'),
          summary.stt,
          renderCostMap(costByKind.stt, locale),
          providerCostByKind.stt > 0 ? formatUsd(providerCostByKind.stt) : '—',
        )}
        {summaryCard(
          t('settings.voiceUsage.kind.tts'),
          summary.tts,
          renderCostMap(costByKind.tts, locale),
          providerCostByKind.tts > 0 ? formatUsd(providerCostByKind.tts) : '—',
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          {t('settings.voiceUsage.filter.kind')}
          <select
            style={settingsInput}
            value={kind}
            onChange={(e) => setKind(e.target.value as KindFilter)}
          >
            <option value="all">{t('settings.voiceUsage.filter.all')}</option>
            <option value="stt">{t('settings.voiceUsage.kind.stt')}</option>
            <option value="tts">{t('settings.voiceUsage.kind.tts')}</option>
          </select>
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          {t('settings.voiceUsage.filter.location')}
          <select
            style={settingsInput}
            value={location}
            onChange={(e) => setLocation(e.target.value as LocationFilter)}
          >
            <option value="all">{t('settings.voiceUsage.filter.all')}</option>
            <option value="local">{t('settings.voiceUsage.location.local')}</option>
            <option value="cloud">{t('settings.voiceUsage.location.cloud')}</option>
          </select>
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          {t('settings.voiceUsage.filter.agent')}
          <select style={settingsInput} value={agent} onChange={(e) => setAgent(e.target.value)}>
            <option value="all">{t('settings.voiceUsage.filter.all')}</option>
            {agents.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          style={{ ...settingsGhostButton, alignSelf: 'flex-end' }}
          onClick={clear}
          disabled={entries.length === 0}
        >
          {t('settings.voiceUsage.clear')}
        </button>
      </div>

      {filtered.length === 0 ? (
        <p style={settingsHint}>{t('settings.voiceUsage.empty')}</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <div
            style={{
              ...settingsRow,
              ...grid,
              borderTop: 'none',
              color: 'var(--nx-text-muted, #6b7784)',
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: 0.4,
            }}
          >
            <span>{t('settings.voiceUsage.col.time')}</span>
            <span>{t('settings.voiceUsage.col.kind')}</span>
            <span>{t('settings.voiceUsage.col.model')}</span>
            <span>{t('settings.voiceUsage.col.agent')}</span>
            <span>{t('settings.voiceUsage.col.subscription')}</span>
            <span>{t('settings.voiceUsage.col.generation')}</span>
            <span>{t('settings.voiceUsage.col.playback')}</span>
            <span>{t('settings.voiceUsage.col.cost')}</span>
            <span>{t('settings.voiceUsage.col.status')}</span>
          </div>
          {filtered.slice(0, 200).map((entry) => {
            const subscription = entry.subscriptionId
              ? enrichment.subscriptions.get(entry.subscriptionId) ?? null
              : null;
            const subscriptionHref =
              subscription && portalUrl
                ? absolutePortalUrl(
                    portalUrl,
                    subscriptionDetailPath(subscription.id, subscription.surface),
                  )
                : null;
            return (
              <div key={entry.id} style={{ ...settingsRow, ...grid, fontSize: 12 }}>
                <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>{formatWhen(entry.startedAt, locale)}</span>
                <span>
                  <span style={badge('var(--nx-accent-border, #3f6cb0)')}>{t(KIND_LABEL[entry.kind])}</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                  <span
                    style={{
                      color: 'var(--nx-text, #e8eef4)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {modelLabelFor(entry, enrichment)}
                  </span>
                  <span style={badge(entry.location === 'local' ? 'var(--nx-success, #4ade80)' : 'var(--nx-text-muted, #8b95a1)')}>
                    {t(LOCATION_LABEL[entry.location])}
                  </span>
                </span>
                <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {agentLabel(entry, t('settings.voiceUsage.unknownAgent'))}
                </span>
                <span style={{ minWidth: 0 }}>
                  {subscription ? (
                    subscriptionHref ? (
                      <button
                        type="button"
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          color: '#7fb0e8',
                          cursor: 'pointer',
                          fontSize: 12,
                          textAlign: 'left',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                          maxWidth: '100%',
                        }}
                        title={subscription.name}
                        onClick={() => void bridge.openExternal(subscriptionHref)}
                      >
                        {subscription.name}
                      </button>
                    ) : (
                      <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>{subscription.name}</span>
                    )
                  ) : (
                    <span style={{ color: 'var(--nx-text-muted, #6b7784)' }}>—</span>
                  )}
                </span>
                <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>
                  {formatDurationMs(entry.durationMs)}
                  {entry.kind === 'stt' && entry.audioMs != null ? (
                    <span style={{ color: 'var(--nx-text-muted, #6b7784)' }}> · {formatDurationMs(entry.audioMs)} audio</span>
                  ) : null}
                </span>
                <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>
                  {entry.kind === 'tts' ? formatDurationMs(entry.playbackMs) : '—'}
                </span>
                <span style={{ color: 'var(--nx-text-secondary, #9aa7b5)' }}>
                  {entry.location === 'local'
                    ? '—'
                    : entry.costCents && entry.costCents > 0
                      ? formatMoneyMinor(entry.costCents, subscription?.currency ?? null, locale)
                      : entry.providerCost && entry.providerCost > 0
                        ? (
                          <span title="Upstream cost paid directly to the provider — not billed via Nexus.">
                            {formatMoneyMinor(
                              entry.providerCost * 100,
                              entry.providerCostCurrency ?? subscription?.currency ?? null,
                              locale,
                            )}
                          </span>
                        )
                        : entry.anxFeeCredits && entry.anxFeeCredits > 0
                          ? formatMoneyMinor(entry.anxFeeCredits, subscription?.currency ?? null, locale)
                          : '—'}
                </span>
                <span>
                  <span style={badge(STATUS_COLOR[entry.status])}>
                    {t(STATUS_LABEL[entry.status])}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      )}

      <p style={settingsHint}>{t('settings.voiceUsage.note')}</p>
    </SectionCard>
  );
}
