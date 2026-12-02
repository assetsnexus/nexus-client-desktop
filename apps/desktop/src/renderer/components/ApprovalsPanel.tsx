/**
 * AI approvals tab.
 *
 * The desktop's review surface for agent permission requests:
 *
 *  - **Pending elevations** (`anx.ai-agents.elevations.list-pending`) — a
 *    command the agent needs approved before it can continue in a conversation.
 *    Approve lets the agent continue; Reject revokes the request.
 *  - **Permanent grants** (`anx.ai-agents.command-grants.list`) — not tied to a
 *    conversation, so they are shown distinctly (yellow) with a portal review
 *    link rather than an in-place decision.
 *
 * The in-place `Approve` on the elevation *notification* is a separate rail: the
 * Notifications tab renders the notification's callback action and invokes
 * `anx.notification.action.invoke`, which the region handles. This panel is the
 * full list/review surface behind that notification.
 */

import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { createRegionCommandClient } from '@nexus/chat-react';
import { bridge } from '../bridge.js';
import { createIpcFetch } from '../ipc-fetch.js';
import { useI18n } from '../i18n/index.js';
import {
  elevationHeadline,
  grantHeadline,
  isPermissionElevationRequiredResponse,
  normalizeCommandGrants,
  normalizePendingElevations,
  type CommandGrant,
  type PendingElevation,
} from '../../shared/approvals.js';

const wrap: CSSProperties = {
  position: 'absolute',
  inset: 0,
  overflowY: 'auto',
  padding: 20,
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};

const toolbar: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  flexWrap: 'wrap',
};

const button: CSSProperties = {
  padding: '7px 12px',
  borderRadius: 8,
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  cursor: 'pointer',
  fontSize: 13,
};

const sectionTitle: CSSProperties = { margin: 0, fontSize: 15 };

const muted: CSSProperties = { margin: 0, color: 'var(--nx-text-secondary, #9aa7b5)', fontSize: 13 };

const card: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: 14,
  borderRadius: 10,
  border: '1px solid var(--nx-border, #2a333d)',
  background: 'var(--nx-surface, #151b22)',
};

/** Permanent grants are yellow so they never read as a conversation request. */
const grantCard: CSSProperties = {
  ...card,
  border: '1px solid #8a6d1f',
  background: '#241f10',
};


const metaRow: CSSProperties = {
  display: 'flex',
  gap: 12,
  flexWrap: 'wrap',
  fontSize: 12,
  color: 'var(--nx-text-secondary, #9aa7b5)',
};

const actions: CSSProperties = { display: 'flex', gap: 8, flexWrap: 'wrap' };

const approveButton: CSSProperties = {
  ...button,
  border: '1px solid var(--nx-accent-border, #3f6cb0)',
  background: 'var(--nx-accent, #2f5c9e)',
  color: '#fff',
  fontWeight: 600,
};

const rejectButton: CSSProperties = {
  ...button,
  border: '1px solid #b4553f',
  color: 'var(--nx-error, #e0736b)',
};

const reviewLink: CSSProperties = {
  ...button,
  alignSelf: 'flex-start',
  border: '1px solid #8a6d1f',
  background: 'transparent',
  color: '#e0b84f',
};

/** The command envelope the shared renderer client returns. */
type CommandResult = {
  ok?: boolean;
  data?: unknown;
  responseCode?: number;
  responseObject?: unknown;
  message?: string;
};

const noticeStyle: CSSProperties = { margin: 0, color: '#e0a95f', fontSize: 13 };
const errorStyle: CSSProperties = { margin: 0, color: 'var(--nx-error, #e0736b)', fontSize: 13 };

function formatDate(value: string | null): string {
  if (!value) return '';
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return '';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(
    time,
  );
}

export function ApprovalsPanel() {
  const { t } = useI18n();
  const [client, setClient] = useState<ReturnType<typeof createRegionCommandClient> | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [orgId, setOrgId] = useState<string | null>(null);
  const [portalUrl, setPortalUrl] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [elevations, setElevations] = useState<PendingElevation[]>([]);
  const [grants, setGrants] = useState<CommandGrant[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Build the region client from the active identity. The panel is mounted while
  // chat is not, so it talks to the region through the shared renderer client.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [connection, auth] = await Promise.all([
          bridge.getConnectionConfig(),
          bridge.getAuthState(),
        ]);
        if (cancelled) return;
        setPortalUrl(connection.portalUrl?.trim() || null);
        if (auth.status !== 'signed_in') {
          setSignedIn(false);
          setLoading(false);
          return;
        }
        const identity = {
          token: auth.token,
          userId: auth.identity.userId ?? null,
          orgId: auth.identity.orgId ?? null,
          role: auth.identity.role ?? null,
          deviceId: auth.identity.deviceId ?? null,
        };
        setSignedIn(true);
        setUserId(identity.userId);
        setOrgId(identity.orgId);
        setClient(
          createRegionCommandClient({
            apiBaseUrl: connection.regionUrl,
            identity,
            fetchFn: createIpcFetch(),
          }),
        );
      } catch {
        if (!cancelled) {
          setSignedIn(false);
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const load = useCallback(async () => {
    if (!client) return;
    setError(null);
    try {
      const pending = (await client.send('anx.ai-agents.elevations.list-pending', {
        limit: 100,
      })) as CommandResult;
      if (!pending.ok) {
        setElevations([]);
        setError(pending.message || t('approvals.error'));
      } else {
        setElevations(normalizePendingElevations(pending.data));
      }

      // Permanent grants are org-scoped. A personal identity has no org, and the
      // region's list has no owner fallback, so skip rather than ask for an
      // unscoped list.
      if (orgId) {
        const grantRes = (await client.send('anx.ai-agents.command-grants.list', {
          orgId,
        })) as CommandResult;
        setGrants(grantRes.ok ? normalizeCommandGrants(grantRes.data) : []);
      } else {
        setGrants([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('approvals.error'));
      setElevations([]);
      setGrants([]);
    } finally {
      setLoading(false);
    }
  }, [client, orgId, t]);

  useEffect(() => {
    if (!client) return;
    void load();
  }, [client, load]);

  const approve = useCallback(
    async (elevation: PendingElevation) => {
      if (!client) return;
      setBusyId(elevation.elevationId);
      setNotice(null);
      try {
        const res = (await client.send('anx.ai-agents.elevations.approve', {
          elevationId: elevation.elevationId,
          ...(userId ? { userId } : {}),
        })) as CommandResult;
        if (res.ok) {
          setNotice(t('approvals.approved'));
          await load();
        } else if (isPermissionElevationRequiredResponse(res)) {
          // The request is still pending (or a second approval is needed): keep
          // the list in sync instead of reporting a dead-end failure.
          setNotice(t('approvals.pending.stillPending'));
          await load();
        } else {
          setError(res.message || t('approvals.actionFailed'));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : t('approvals.actionFailed'));
      } finally {
        setBusyId(null);
      }
    },
    [client, userId, load, t],
  );

  const reject = useCallback(
    async (elevation: PendingElevation) => {
      if (!client) return;
      setBusyId(elevation.elevationId);
      setNotice(null);
      try {
        const res = (await client.send('anx.ai-agents.elevations.revoke', {
          elevationId: elevation.elevationId,
        })) as CommandResult;
        if (res.ok) {
          setNotice(t('approvals.rejected'));
          await load();
        } else {
          setError(res.message || t('approvals.actionFailed'));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : t('approvals.actionFailed'));
      } finally {
        setBusyId(null);
      }
    },
    [client, load, t],
  );

  const reviewGrants = useCallback(() => {
    if (!portalUrl) return;
    void bridge.openExternal(`${portalUrl.replace(/\/+$/, '')}/user/ai-employees/approvals`);
  }, [portalUrl]);

  const revokeGrant = useCallback(
    async (grant: CommandGrant) => {
      if (!client) return;
      setBusyId(grant.grantId);
      setNotice(null);
      try {
        const res = (await client.send('anx.ai-agents.command-grants.revoke', {
          grantId: grant.grantId,
        })) as CommandResult;
        if (res.ok) {
          setNotice(t('approvals.rejected'));
          await load();
        } else {
          setError(res.message || t('approvals.actionFailed'));
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : t('approvals.actionFailed'));
      } finally {
        setBusyId(null);
      }
    },
    [client, load, t],
  );

  // While the identity/connection resolves, show the loading state rather than
  // flashing the signed-out message.
  if (loading) {
    return (
      <div style={wrap}>
        <p style={muted}>{t('approvals.loading')}</p>
      </div>
    );
  }

  if (!signedIn) {
    return (
      <div style={wrap}>
        <p style={muted}>{t('approvals.unavailable')}</p>
      </div>
    );
  }

  const nothingPending = elevations.length === 0 && grants.length === 0;

  return (
    <div style={wrap}>
      <div style={toolbar}>
        <h2 style={{ margin: 0, fontSize: 16 }}>{t('approvals.title')}</h2>
        <span style={{ flex: 1 }} />
        <button type="button" style={button} onClick={() => void load()}>
          {t('approvals.refresh')}
        </button>
      </div>

      {error ? <p style={errorStyle}>{error}</p> : null}
      {notice ? <p style={noticeStyle}>{notice}</p> : null}

      {nothingPending ? (
        <p style={muted}>{t('approvals.empty')}</p>
      ) : (
        <>
          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={sectionTitle}>{t('approvals.pending.title')}</h3>
            {elevations.length === 0 ? (
              <p style={muted}>{t('approvals.pending.empty')}</p>
            ) : (
              elevations.map((elevation) => (
                <article key={elevation.elevationId} style={card}>
                  <strong style={{ fontSize: 14 }}>{elevationHeadline(elevation)}</strong>
                  <div style={metaRow}>
                    {elevation.virtualEmployeeId ? (
                      <span>
                        {t('approvals.pending.agent')}: {elevation.virtualEmployeeId}
                      </span>
                    ) : null}
                    {elevation.conversationId ? (
                      <span>
                        {t('approvals.pending.conversation')}: {elevation.conversationId}
                      </span>
                    ) : null}
                    {elevation.packs.length ? (
                      <span>
                        {t('approvals.pending.pack')}: {elevation.packs.join(', ')}
                      </span>
                    ) : null}
                    {elevation.commandNames.length > 1 ? (
                      <span>
                        {t('approvals.pending.commands')}: {elevation.commandNames.join(', ')}
                      </span>
                    ) : null}
                    {elevation.expiresAt ? (
                      <span>
                        {t('approvals.pending.expires')}: {formatDate(elevation.expiresAt)}
                      </span>
                    ) : null}
                  </div>
                  {elevation.reason ? (
                    <p style={muted}>
                      {t('approvals.pending.reason')}: {elevation.reason}
                    </p>
                  ) : null}
                  <div style={actions}>
                    <button
                      type="button"
                      style={approveButton}
                      disabled={busyId === elevation.elevationId}
                      onClick={() => void approve(elevation)}
                    >
                      {t('approvals.pending.approve')}
                    </button>
                    <button
                      type="button"
                      style={rejectButton}
                      disabled={busyId === elevation.elevationId}
                      onClick={() => void reject(elevation)}
                    >
                      {t('approvals.pending.reject')}
                    </button>
                  </div>
                </article>
              ))
            )}
          </section>

          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={sectionTitle}>{t('approvals.grants.title')}</h3>
            <p style={muted}>{t('approvals.grants.help')}</p>
            {grants.length === 0 ? (
              <p style={muted}>{t('approvals.grants.empty')}</p>
            ) : (
              grants.map((grant) => (
                <article key={grant.grantId} style={grantCard}>
                  <strong style={{ fontSize: 14, color: '#e0b84f' }}>{grantHeadline(grant)}</strong>
                  <div style={metaRow}>
                    {grant.virtualEmployeeId ? (
                      <span>
                        {t('approvals.pending.agent')}: {grant.virtualEmployeeId}
                      </span>
                    ) : null}
                    {grant.allowedChatModes.length ? (
                      <span>{grant.allowedChatModes.join(', ')}</span>
                    ) : null}
                    {grant.createdAt ? <span>{formatDate(grant.createdAt)}</span> : null}
                  </div>
                  {portalUrl ? (
                    <div style={actions}>
                      <button
                        type="button"
                        style={rejectButton}
                        disabled={busyId === grant.grantId}
                        onClick={() => void revokeGrant(grant)}
                      >
                        {t('approvals.pending.reject')}
                      </button>
                      <button type="button" style={reviewLink} onClick={reviewGrants}>
                        {t('approvals.grants.review')}
                      </button>
                    </div>
                  ) : (
                    <div style={actions}>
                      <button
                        type="button"
                        style={rejectButton}
                        disabled={busyId === grant.grantId}
                        onClick={() => void revokeGrant(grant)}
                      >
                        {t('approvals.pending.reject')}
                      </button>
                    </div>
                  )}
                </article>
              ))
            )}
          </section>
        </>
      )}
    </div>
  );
}
