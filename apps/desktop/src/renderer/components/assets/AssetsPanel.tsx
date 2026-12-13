import { useCallback, useEffect, useMemo, useState } from 'react';
import { bridge, callBridge } from '../../bridge.js';
import type { AssetStatusSummary } from '@nexus/asset-control';
import { AssetStatusPill, type AssetStatusRowLike } from './AssetStatusPill.js';
import { immediateThumbnailSrc, type BlueprintLike } from './thumbnails.js';

type AssetRow = {
  id?: string;
  _id?: string;
  name?: string;
  blueprintId?: string;
  status?: string;
  registrationStatus?: string;
  hosting?: { mode?: string };
  primaryRegistryId?: string;
  lastHeartbeat?: number | string | null;
  runtime?: {
    activeSide?: string;
    edgeLastHeartbeatAt?: number | string | null;
    twinLastHeartbeatAt?: number | string | null;
  };
  runtimeState?: {
    activeSide?: string;
    edgeLastHeartbeatAt?: number | string | null;
    twinLastHeartbeatAt?: number | string | null;
  };
  selfDowntime?: { schedules?: Array<{ returnedAt?: string | null; shutdownAt?: string; latestWakeAt?: string; reason?: string }> };
};

type ListResult = {
  ok: boolean;
  responseCode: number;
  responseObject: unknown;
  message?: string;
};

type ViewMode = 'list' | 'cards';

const VIEW_KEY = 'anx.assets.view';
const EDGE_FRESH_MS = 3 * 60 * 1000;

function toMs(value: number | string | null | undefined): number | null {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string') {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : null;
  }
  return null;
}

function isEdgeOnline(row: AssetRow, summary: AssetStatusSummary | undefined): boolean {
  if (summary?.edge?.online != null) return summary.edge.online;
  const runtime = row.runtime || row.runtimeState;
  const at = toMs(runtime?.edgeLastHeartbeatAt ?? row.lastHeartbeat);
  return at != null && Date.now() - at <= EDGE_FRESH_MS;
}

/** blueprintId -> resolved thumbnail URL (or null when none). */
const thumbnailCache = new Map<string, string | null>();

async function resolveThumbnails(blueprintIds: string[]): Promise<Record<string, string | null>> {
  const out: Record<string, string | null> = {};
  const missing: string[] = [];
  for (const id of blueprintIds) {
    if (thumbnailCache.has(id)) out[id] = thumbnailCache.get(id) ?? null;
    else missing.push(id);
  }
  if (!missing.length) return out;

  const listRes = await callBridge<ListResult>(
    bridge,
    'sendCommand',
    { ok: false, responseCode: 0, responseObject: null },
    'anx.asset.blueprint.list',
    {},
  );
  const blueprints =
    ((listRes.responseObject as { blueprints?: BlueprintLike[] } | null)?.blueprints || []) as BlueprintLike[];
  const byId = new Map(blueprints.map((b) => [String(b._id || b.id || ''), b]));

  for (const id of missing) {
    const immediate = immediateThumbnailSrc(byId.get(id));
    if (immediate) {
      thumbnailCache.set(id, immediate);
      out[id] = immediate;
      continue;
    }
    const mediaRes = await callBridge<ListResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.asset.blueprint.media.get',
      { blueprintId: id, slot: 'thumbnail' },
    );
    const src =
      ((mediaRes.responseObject as { media?: { src?: string } | null } | null)?.media?.src as string | undefined) ||
      null;
    thumbnailCache.set(id, src);
    out[id] = src;
  }
  return out;
}

export type AssetsPanelProps = {
  onOpenDetail: (asset: { id: string; name: string }) => void;
};

export function AssetsPanel({ onOpenDetail }: AssetsPanelProps) {
  const [rows, setRows] = useState<AssetRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [thumbnails, setThumbnails] = useState<Record<string, string | null>>({});
  const [statusById, setStatusById] = useState<Record<string, AssetStatusSummary>>({});
  const [view, setView] = useState<ViewMode>(() => {
    try {
      return localStorage.getItem(VIEW_KEY) === 'cards' ? 'cards' : 'list';
    } catch {
      return 'list';
    }
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await callBridge<ListResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null, message: 'Region command bridge unavailable' },
      'anx.asset.instance.list',
      // One request; the region fans out over the caller's private identity and
      // every active org membership, then merges the `instances` arrays.
      { identityScope: 'all' },
    );
    const body = (res.responseObject || {}) as { instances?: AssetRow[] };
    if (res.responseCode !== 200) {
      setError(res.message || `Failed to load assets (${res.responseCode})`);
      setRows([]);
    } else {
      const list = Array.isArray(body.instances) ? body.instances : [];
      setRows(list);
      const ids = [...new Set(list.map((r) => String(r.id || r._id || '')).filter(Boolean))];
      if (ids.length) {
        const next: Record<string, AssetStatusSummary> = {};
        try {
          const statusRes = await callBridge<ListResult>(
            bridge,
            'sendCommand',
            { ok: false, responseCode: 0, responseObject: null },
            'anx.asset.instance.status-summary',
            { assetInstanceIds: ids },
          );
          const statusRows =
            statusRes.responseCode === 200
              ? ((statusRes.responseObject as { instances?: AssetStatusSummary[] } | null)?.instances || [])
              : [];
          for (const row of statusRows) {
            if (row?.assetInstanceId) next[row.assetInstanceId] = row;
          }
        } catch {
          /* fall back to the instance row */
        }
        setStatusById(next);
      } else {
        setStatusById({});
      }
      const blueprintIds = [...new Set(list.map((r) => String(r.blueprintId || '')).filter(Boolean))];
      if (blueprintIds.length) {
        void resolveThumbnails(blueprintIds)
          .then((map) => setThumbnails((prev) => ({ ...prev, ...map })))
          .catch(() => undefined);
      }
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const setViewMode = (next: ViewMode) => {
    setView(next);
    try {
      localStorage.setItem(VIEW_KEY, next);
    } catch {
      /* ignore */
    }
  };

  // Online edges first, then stale/off, name as the tie-break.
  const sorted = useMemo(() => {
    return [...rows].sort((a, b) => {
      const aId = String(a.id || a._id || '');
      const bId = String(b.id || b._id || '');
      const rank = Number(isEdgeOnline(b, statusById[bId])) - Number(isEdgeOnline(a, statusById[aId]));
      if (rank !== 0) return rank;
      return String(a.name || a.id || '').localeCompare(String(b.name || b.id || ''));
    });
  }, [rows, statusById]);

  const open = (row: AssetRow) => {
    const id = String(row.id || row._id || '');
    onOpenDetail({ id, name: row.name || id });
  };

  const thumbFor = (row: AssetRow): string | null => {
    const id = String(row.blueprintId || '');
    return id ? thumbnails[id] ?? null : null;
  };

  return (
    <div style={{ padding: 16, overflowY: 'auto', height: '100%' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ margin: 0, fontSize: 16 }}>My Assets</h2>
          <span style={{ fontSize: 11, color: 'var(--nx-muted, #8b9bb0)' }}>
            Private and org identities
          </span>
        </div>
        <span style={{ flex: 1 }} />
        <div style={{ display: 'inline-flex', border: '1px solid var(--nx-border, #2a333d)', borderRadius: 8, overflow: 'hidden' }}>
          {(['list', 'cards'] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              style={{
                border: 'none',
                padding: '6px 10px',
                fontSize: 12,
                cursor: 'pointer',
                background: view === mode ? 'var(--nx-accent, #4c8bf5)' : 'var(--nx-surface-raised, #1c2430)',
                color: view === mode ? '#fff' : 'inherit',
              }}
            >
              {mode === 'list' ? 'List' : 'Cards'}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => void load()} disabled={loading}>
          Refresh
        </button>
      </header>

      {error ? <div style={{ color: '#f87171', marginBottom: 8 }}>{error}</div> : null}
      {loading ? (
        <div style={{ color: 'var(--nx-muted, #8b9bb0)' }}>Loading…</div>
      ) : sorted.length === 0 ? (
        <div style={{ color: 'var(--nx-muted, #8b9bb0)' }}>No assets yet.</div>
      ) : view === 'cards' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: 12,
          }}
        >
          {sorted.map((row) => {
            const id = String(row.id || row._id || '');
            const thumb = thumbFor(row);
            return (
              <button
                key={id}
                type="button"
                onClick={() => open(row)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  textAlign: 'left',
                  padding: 0,
                  borderRadius: 12,
                  border: '1px solid var(--nx-border, #2a333d)',
                  background: 'var(--nx-surface, #151c25)',
                  color: 'inherit',
                  cursor: 'pointer',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    aspectRatio: '16 / 9',
                    background: 'var(--nx-bg-deep, #0b0f14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span style={{ fontSize: 28, opacity: 0.4 }}>▦</span>
                  )}
                </div>
                <div style={{ padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {row.name || id}
                  </span>
                </div>
                <div style={{ padding: '0 10px 8px' }}>
                  <AssetStatusPill summary={statusById[id]} row={row as unknown as AssetStatusRowLike} layout="stacked" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {sorted.map((row) => {
            const id = String(row.id || row._id || '');
            const thumb = thumbFor(row);
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => open(row)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 10px',
                    borderRadius: 8,
                    border: '1px solid var(--nx-border, #2a333d)',
                    background: 'var(--nx-surface, #151c25)',
                    color: 'inherit',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      overflow: 'hidden',
                      background: 'var(--nx-bg-deep, #0b0f14)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {thumb ? (
                      <img
                        src={thumb}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <span style={{ fontSize: 16, opacity: 0.4 }}>▦</span>
                    )}
                  </span>
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {row.name || id}
                  </span>
                  <AssetStatusPill summary={statusById[id]} row={row as unknown as AssetStatusRowLike} layout="bar" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
