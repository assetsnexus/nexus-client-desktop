import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { bridge, callBridge, hasBridgeMethod } from '../../bridge.js';
import { createAvatarResolver, deriveAssetBadge, type AssetBadge } from '@nexus/asset-control';
import { createDesktopAssetSession } from './desktop-session.js';
import { immediateThumbnailSrc, type BlueprintLike } from './thumbnails.js';

type Instance = {
  _id?: string;
  id?: string;
  name?: string;
  blueprintId?: string;
  status?: string;
  registrationStatus?: string;
  setupStatus?: string;
  hosting?: { mode?: string; registryId?: string };
  /** The entity field is `runtime`; `runtimeState` is kept for older payloads. */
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
  edgeAiStatus?: { version?: string; healthy?: boolean; [key: string]: unknown };
  ownerUserId?: string;
  ownerOrgId?: string;
  primaryRegistryId?: string;
};

type ContractSummary = {
  id: string;
  subtype?: string;
  status?: string;
  title?: string;
  startedAt?: string;
  endDate?: string;
};

type AssetAgent = {
  agentKey: string;
  name: string;
  audience?: string[];
  runtimeBinding?: string;
  status?: 'green' | 'blue' | 'gray';
};

type AgentRow = AssetAgent & {
  /** Virtual-employee id when the agent key matches one (for chat + avatar). */
  employeeId?: string;
  avatarUrl?: string | null;
};

type CommandResult = {
  ok: boolean;
  responseCode: number;
  responseObject: unknown;
  message?: string;
};

const BADGE_COLOR: Record<AssetBadge, string> = {
  green: '#28a745',
  blue: '#2d7dff',
  gray: '#6b7280',
};

const btnStyle: CSSProperties = {
  padding: '6px 10px',
  borderRadius: 8,
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  cursor: 'pointer',
  fontSize: 12,
};

const primaryBtnStyle: CSSProperties = {
  ...btnStyle,
  background: 'var(--nx-accent, #4c8bf5)',
  borderColor: 'var(--nx-accent, #4c8bf5)',
  color: '#fff',
};

function toMs(value: unknown): number | null {
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const ms = Date.parse(value);
    return Number.isFinite(ms) ? ms : null;
  }
  return null;
}

function badgeFor(instance: Instance | null): AssetBadge {
  if (!instance) return 'gray';
  return deriveAssetBadge({
    hostingMode: (instance.hosting?.mode as 'edge' | 'registry_hosted' | 'virtual' | undefined) ?? null,
    registrationStatus:
      (instance.registrationStatus as 'unregistered' | 'pending' | 'registered' | undefined) ?? null,
    status:
      (instance.status as 'pre-registered' | 'registered' | 'online' | 'offline' | 'error' | undefined) ??
      null,
    runtimeState: (instance.runtime || instance.runtimeState)
      ? {
          activeSide: ((instance.runtime || instance.runtimeState)!.activeSide as 'edge' | 'twin' | undefined) ?? null,
          edgeLastHeartbeatAt: toMs((instance.runtime || instance.runtimeState)!.edgeLastHeartbeatAt),
          twinLastHeartbeatAt: toMs((instance.runtime || instance.runtimeState)!.twinLastHeartbeatAt),
        }
      : null,
    blueprintPlansEdge: instance.hosting?.mode !== 'virtual',
    now: Date.now(),
  });
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

/** Fetch a cross-origin region image through the main process (session token + cert trust). */
function useAvatarSrc(src: string | null | undefined): string | null {
  const [resolved, setResolved] = useState<string | null>(null);
  useEffect(() => {
    if (!src) {
      setResolved(null);
      return;
    }
    if (/^(data:|blob:)/i.test(src)) {
      setResolved(src);
      return;
    }
    if (!hasBridgeMethod(bridge, 'fetchAsset')) {
      setResolved(src);
      return;
    }
    let cancelled = false;
    let objectUrl: string | null = null;
    void (async () => {
      try {
        const result = await (
          bridge as unknown as {
            fetchAsset: (url: string) => Promise<{
              ok: boolean;
              status: number;
              contentType: string;
              base64: string;
              error?: string;
            }>;
          }
        ).fetchAsset(src);
        if (cancelled) return;
        if (!result.ok) {
          setResolved(null);
          return;
        }
        const binary = atob(result.base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], { type: result.contentType || 'image/png' });
        objectUrl = URL.createObjectURL(blob);
        setResolved(objectUrl);
      } catch {
        if (!cancelled) setResolved(null);
      }
    })();
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);
  return resolved;
}

function Avatar({ name, src, size = 28 }: { name: string; src?: string | null; size?: number }) {
  const resolved = useAvatarSrc(src);
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        background: 'var(--nx-surface-raised, #1c2430)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: Math.round(size * 0.4),
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {resolved ? (
        <img src={resolved} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials(name)
      )}
    </span>
  );
}

function StatusDot({ status }: { status: 'green' | 'blue' | 'gray' }) {
  return (
    <span
      title={status}
      style={{ width: 10, height: 10, borderRadius: '50%', background: BADGE_COLOR[status], flexShrink: 0 }}
    />
  );
}

function fmtTime(value: unknown): string {
  const ms = toMs(value);
  if (!ms) return '—';
  return new Date(ms).toLocaleString();
}

export type AssetDetailPanelProps = {
  assetId: string;
  assetName: string;
  onBack: () => void;
  onOpenRemoteControl: (asset: { id: string; name: string }) => void;
  onOpenAgent: (agentId: string) => void;
};

export function AssetDetailPanel({
  assetId,
  assetName,
  onBack,
  onOpenRemoteControl,
  onOpenAgent,
}: AssetDetailPanelProps) {
  const [instance, setInstance] = useState<Instance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState(assetName);
  const [editingName, setEditingName] = useState(false);
  const [savingName, setSavingName] = useState(false);
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [registryName, setRegistryName] = useState<string | null>(null);
  const [ownerName, setOwnerName] = useState<string | null>(null);
  const [contracts, setContracts] = useState<ContractSummary[]>([]);
  const [agents, setAgents] = useState<AgentRow[]>([]);
  const [callerRole, setCallerRole] = useState<string>('public');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [sessions, setSessions] = useState<Array<Record<string, unknown>>>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [historyAvatars, setHistoryAvatars] = useState<Record<string, string | null>>({});

  const session = useMemo(() => createDesktopAssetSession(assetId), [assetId]);
  const avatars = useMemo(
    () =>
      createAvatarResolver({
        sendCommand: (command, payload) =>
          callBridge<CommandResult>(
            bridge,
            'sendCommand',
            { ok: false, responseCode: 0, responseObject: null },
            command,
            payload,
          ),
      }),
    [],
  );
  const badge = badgeFor(instance);
  const runtime = instance?.runtime || instance?.runtimeState || null;

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const res = await callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.asset.instance.get',
      { id: assetId },
    );
    if (res.responseCode !== 200 || !res.responseObject) {
      setError(res.message || `Failed to load asset (${res.responseCode})`);
      setLoading(false);
      return;
    }
    const inst = res.responseObject as Instance;
    setInstance(inst);
    setName(inst.name || assetName);

    // Resolve the registry name and owner org name (raw ids are not user-facing).
    const registryId = inst.primaryRegistryId || inst.hosting?.registryId;
    if (registryId) {
      const regRes = await callBridge<CommandResult>(
        bridge,
        'sendCommand',
        { ok: false, responseCode: 0, responseObject: null },
        'anx.integrations.get',
        { id: registryId, integrationType: 'ASSETS_REGISTRY' },
      );
      const reg = (regRes.responseObject || null) as { name?: string } | null;
      setRegistryName(reg?.name || null);
    }
    if (inst.ownerOrgId) {
      const orgRes = await callBridge<CommandResult>(
        bridge,
        'sendCommand',
        { ok: false, responseCode: 0, responseObject: null },
        'anx.organization.list',
        { orgId: inst.ownerOrgId },
      );
      const orgs = (orgRes.responseObject as { orgs?: Array<{ name?: string }> } | null)?.orgs || [];
      setOwnerName(orgs[0]?.name || null);
    }

    // Thumbnail (immediate URL, else media.get).
    const bpRes = await callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.asset.blueprint.get',
      { id: inst.blueprintId },
    );
    const bp = (bpRes.responseObject || null) as BlueprintLike | null;
    const immediate = immediateThumbnailSrc(bp);
    if (immediate) {
      setThumbnail(immediate);
    } else if (inst.blueprintId) {
      const media = await callBridge<CommandResult>(
        bridge,
        'sendCommand',
        { ok: false, responseCode: 0, responseObject: null },
        'anx.asset.blueprint.media.get',
        { blueprintId: inst.blueprintId, slot: 'thumbnail' },
      );
      const src = (media.responseObject as { media?: { src?: string } | null } | null)?.media?.src || null;
      setThumbnail(src);
    }

    // Recent contracts.
    const contractsRes = await callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.asset.contract.list',
      { assetInstanceId: assetId, limit: 10 },
    );
    const items = (contractsRes.responseObject as { items?: ContractSummary[] } | null)?.items || [];
    setContracts(Array.isArray(items) ? items : []);

    // Asset agents (gated by the caller's relationship to the asset).
    const agentsRes = await callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.asset.instance.agents.list',
      { assetInstanceId: assetId },
    );
    const agentsBody = (agentsRes.responseObject || {}) as {
      callerRole?: string;
      agents?: AssetAgent[];
    };
    setCallerRole(agentsBody.callerRole || 'public');
    const assetAgents = Array.isArray(agentsBody.agents) ? agentsBody.agents : [];

    // Match agent keys to virtual employees (for the chat id + avatar).
    const veRes = await callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.ai-agents.virtual-employees.list',
      {},
    );
    const veList = Array.isArray(veRes.responseObject)
      ? (veRes.responseObject as Array<Record<string, unknown>>)
      : [];
    const byKey = new Map<string, Record<string, unknown>>();
    for (const ve of veList) {
      const key = String(ve.agentKey || '');
      if (key) byKey.set(key, ve);
    }
    const rows: AgentRow[] = await Promise.all(
      assetAgents.map(async (agent) => {
        const ve = byKey.get(agent.agentKey);
        const employeeId = ve ? String(ve.id || ve._id || '') : undefined;
        const avatarUrl = employeeId
          ? await avatars.agentAvatar(employeeId).catch(() => null)
          : null;
        return { ...agent, employeeId, avatarUrl };
      }),
    );
    setAgents(rows);

    setLoading(false);
  }, [assetId, assetName, avatars]);

  useEffect(() => {
    void load();
  }, [load]);

  const saveName = async () => {
    const next = name.trim();
    if (!next || next === instance?.name) {
      setEditingName(false);
      return;
    }
    setSavingName(true);
    const res = await callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null },
      'anx.asset.instance.update',
      { id: assetId, updates: { name: next } },
    );
    setSavingName(false);
    if (res.responseCode === 200) {
      setInstance((prev) => (prev ? { ...prev, name: next } : prev));
      setEditingName(false);
    } else {
      setError(res.message || `Rename failed (${res.responseCode})`);
    }
  };

  const openHistory = async () => {
    setHistoryOpen(true);
    setHistoryLoading(true);
    setHistoryError(null);
    try {
      if (!session.getSnapshot().sessionId) {
        await session.connect();
      }
      if (session.getSnapshot().phase === 'error') {
        setHistoryError(session.getSnapshot().error?.message || 'Asset node unreachable');
        setSessions([]);
      } else {
        const rows = await session.listSessions();
        setSessions(rows);
        const emails = [
          ...new Set(
            [...contracts, ...rows]
              .map((row) =>
                String((row as Record<string, unknown>).businessEmail || (row as Record<string, unknown>).email || ''),
              )
              .filter(Boolean),
          ),
        ];
        if (emails.length) {
          const resolved = await Promise.all(
            emails.map(async (email) => [email, await avatars.userAvatar(email).catch(() => null)] as const),
          );
          setHistoryAvatars(Object.fromEntries(resolved));
        }
      }
    } catch (e) {
      setHistoryError(e instanceof Error ? e.message : String(e));
    } finally {
      setHistoryLoading(false);
    }
  };

  if (loading) {
    return <div style={{ padding: 24, color: 'var(--nx-muted, #8b9bb0)' }}>Loading asset…</div>;
  }

  return (
    <div style={{ padding: 16, overflowY: 'auto', height: '100%' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <button type="button" style={btnStyle} onClick={onBack}>
          ← Back
        </button>
        <span style={{ flex: 1 }} />
        <button type="button" style={btnStyle} onClick={() => void load()}>
          Refresh
        </button>
      </header>

      {error ? <div style={{ color: '#f87171', marginBottom: 10 }}>{error}</div> : null}

      <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap' }}>
        <div
          style={{
            width: 160,
            aspectRatio: '16 / 9',
            borderRadius: 10,
            overflow: 'hidden',
            background: 'var(--nx-bg-deep, #0b0f14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {thumbnail ? (
            <img src={thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span style={{ fontSize: 28, opacity: 0.4 }}>▦</span>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <StatusDot status={badge} />
            {editingName ? (
              <input
                autoFocus
                value={name}
                onChange={(event) => setName(event.target.value)}
                onBlur={() => void saveName()}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') void saveName();
                  if (event.key === 'Escape') {
                    setName(instance?.name || assetName);
                    setEditingName(false);
                  }
                }}
                disabled={savingName}
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  padding: '2px 6px',
                  flex: 1,
                  background: 'var(--nx-bg-deep, #0b0f14)',
                  color: 'var(--nx-text, #e8eef4)',
                  border: '1px solid var(--nx-border-strong, #3a4654)',
                  borderRadius: 6,
                }}
              />
            ) : (
              <h2
                style={{ margin: 0, fontSize: 18, cursor: 'text' }}
                title="Click to rename"
                onClick={() => setEditingName(true)}
              >
                {name}
              </h2>
            )}
            {!editingName ? (
              <button type="button" style={btnStyle} onClick={() => setEditingName(true)} title="Rename">
                ✎
              </button>
            ) : null}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6, fontSize: 12 }}>
            <span className="badge">{instance?.status || 'unknown'}</span>
            <span className="badge">{instance?.registrationStatus || 'unregistered'}</span>
            <span className="badge">{instance?.hosting?.mode || 'edge'}</span>
            <span className="badge">{runtime?.activeSide || 'twin'}</span>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              style={primaryBtnStyle}
              onClick={() => onOpenRemoteControl({ id: assetId, name: name || assetName })}
            >
              Remote control
            </button>
            <button type="button" style={btnStyle} onClick={() => void openHistory()}>
              History
            </button>
          </div>
        </div>
      </div>

      <section style={{ marginBottom: 16 }}>
        <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--nx-muted, #8b9bb0)' }}>
          Quick info
        </h3>
        <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 8, margin: 0 }}>
          {[
            ['Blueprint', instance?.blueprintId || '—'],
            ['Registry', registryName || instance?.primaryRegistryId || instance?.hosting?.registryId || '—'],
            ['Owner', ownerName || instance?.ownerOrgId || instance?.ownerUserId || '—'],
            ['Setup', instance?.setupStatus || '—'],
            ['Edge heartbeat', fmtTime(runtime?.edgeLastHeartbeatAt)],
            ['Twin heartbeat', fmtTime(runtime?.twinLastHeartbeatAt)],
            ['Edge AI', instance?.edgeAiStatus?.healthy ? 'healthy' : instance?.edgeAiStatus?.version || '—'],
          ].map(([label, value]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <dt style={{ fontSize: 11, color: 'var(--nx-muted, #8b9bb0)' }}>{label}</dt>
              <dd style={{ margin: 0, fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis' }}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3 style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--nx-muted, #8b9bb0)' }}>
          Agents <span style={{ textTransform: 'none', fontWeight: 400 }}>({callerRole})</span>
        </h3>
        {agents.length ? (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {agents.map((agent) => (
              <li
                key={agent.agentKey}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--nx-border, #2a333d)',
                  background: 'var(--nx-surface, #151c25)',
                }}
              >
                <Avatar name={agent.name} src={agent.avatarUrl} />
                <StatusDot status={agent.status || 'gray'} />
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {agent.name}
                </span>
                <button
                  type="button"
                  style={btnStyle}
                  onClick={() => onOpenAgent(agent.employeeId || agent.agentKey)}
                >
                  Chat
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p style={{ color: 'var(--nx-muted, #8b9bb0)', fontSize: 12 }}>No agents visible to you for this asset.</p>
        )}
      </section>

      {historyOpen ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
          }}
          onClick={() => setHistoryOpen(false)}
        >
          <div
            style={{
              width: 640,
              maxWidth: 'calc(100% - 32px)',
              maxHeight: 'calc(100% - 64px)',
              overflowY: 'auto',
              background: 'var(--nx-surface, #151c25)',
              border: '1px solid var(--nx-border, #2a333d)',
              borderRadius: 12,
              padding: 16,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <header style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <strong>History</strong>
              <span style={{ flex: 1 }} />
              <button type="button" style={btnStyle} onClick={() => setHistoryOpen(false)}>
                Close
              </button>
            </header>

            <h4 style={{ fontSize: 12, textTransform: 'uppercase', color: 'var(--nx-muted, #8b9bb0)' }}>Recent contracts</h4>
            {contracts.length ? (
              <ul style={{ listStyle: 'none', margin: '0 0 16px', padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {contracts.map((contract) => (
                  <li
                    key={contract.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 10px',
                      borderRadius: 8,
                      border: '1px solid var(--nx-border, #2a333d)',
                    }}
                  >
                    <Avatar
                      name={contract.title || contract.subtype || 'Contract'}
                      src={historyAvatars[String((contract as Record<string, unknown>).businessEmail || '')] || null}
                    />
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {contract.title || contract.subtype || contract.id}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--nx-muted, #8b9bb0)' }}>{contract.status || ''}</span>
                    <span style={{ fontSize: 11, color: 'var(--nx-muted, #8b9bb0)' }}>{fmtTime(contract.startedAt)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: 'var(--nx-muted, #8b9bb0)', fontSize: 12 }}>No contracts.</p>
            )}

            <h4 style={{ fontSize: 12, textTransform: 'uppercase', color: 'var(--nx-muted, #8b9bb0)' }}>Live / control sessions</h4>
            {historyLoading ? (
              <p style={{ color: 'var(--nx-muted, #8b9bb0)', fontSize: 12 }}>Loading sessions…</p>
            ) : historyError ? (
              <p style={{ color: '#fbbf24', fontSize: 12 }}>{historyError}</p>
            ) : sessions.length ? (
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                {sessions.map((s, index) => {
                  const userId = String(s.user_id || s.userId || '');
                  const orgId = String(s.org_id || s.orgId || '');
                  const label = orgId || userId || 'session';
                  return (
                    <li
                      key={String(s.session_id || s.sessionId || index)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: '1px solid var(--nx-border, #2a333d)',
                      }}
                    >
                      <Avatar
                        name={label}
                        src={historyAvatars[String(s.businessEmail || s.email || '')] || null}
                      />
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {label}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--nx-muted, #8b9bb0)' }}>
                        {String(s.role || '')} {String(s.state || '')}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--nx-muted, #8b9bb0)' }}>
                        {fmtTime(s.last_activity || s.lastActivity)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p style={{ color: 'var(--nx-muted, #8b9bb0)', fontSize: 12 }}>No live sessions.</p>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
