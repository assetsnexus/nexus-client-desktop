/**
 * AI approvals tab — thin desktop host for the shared `@nexus/approvals-react`
 * surface.
 *
 * The reusable panel owns the list, the in-place decisions and the 2FA prompt;
 * this file only resolves the active identity/connection, adapts the region
 * command client to the SDK's `command()` transport, and passes the portal
 * origin for the "review in portal" link.
 */

import { useEffect, useState, type CSSProperties } from 'react';
import { createRegionCommandClient } from '@nexus/chat-react';
import { createApprovalsClient, type ApprovalsClient } from '@nexus/approvals-core';
import { ApprovalsPanel as ApprovalsSurface } from '@nexus/approvals-react';
import '@nexus/approvals-react/style.css';
import { bridge } from '../bridge.js';
import { createIpcFetch } from '../ipc-fetch.js';
import { useI18n } from '../i18n/index.js';

const wrap: CSSProperties = {
  position: 'absolute',
  inset: 0,
  overflowY: 'auto',
};

const muted: CSSProperties = { margin: 0, padding: 20, color: 'var(--nx-text-secondary, #9aa7b5)', fontSize: 13 };

type CommandResult = {
  ok?: boolean;
  data?: unknown;
  responseCode?: number;
  responseObject?: unknown;
  message?: string;
};

export function ApprovalsPanel() {
  const { t } = useI18n();
  const [client, setClient] = useState<ApprovalsClient | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [orgId, setOrgId] = useState<string | null>(null);
  const [portalUrl, setPortalUrl] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);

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
        const region = createRegionCommandClient({
          apiBaseUrl: connection.regionUrl,
          identity,
          fetchFn: createIpcFetch(),
        });
        const command = async <T,>(name: string, payload?: unknown): Promise<T> => {
          const res = (await region.send(name, payload as Record<string, unknown> | undefined)) as CommandResult;
          if (!res.ok) throw new Error(res.message || `Command failed: ${name}`);
          return (res.data ?? res.responseObject) as T;
        };
        setUserId(identity.userId);
        setOrgId(identity.orgId);
        setClient(createApprovalsClient({ command, userId: identity.userId }));
        setSignedIn(true);
      } catch {
        if (!cancelled) {
          setSignedIn(false);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div style={wrap}>
        <p style={muted}>{t('approvals.loading')}</p>
      </div>
    );
  }

  if (!signedIn || !client) {
    return (
      <div style={wrap}>
        <p style={muted}>{t('approvals.unavailable')}</p>
      </div>
    );
  }

  return (
    <div style={wrap}>
      <ApprovalsSurface
        client={client}
        userId={userId}
        orgId={orgId}
        portalUrl={portalUrl}
        onOpenUrl={(url) => void bridge.openExternal(url)}
        labels={{
          title: t('approvals.title'),
          refresh: t('approvals.refresh'),
          loading: t('approvals.loading'),
          error: t('approvals.error'),
          empty: t('approvals.empty'),
          approvalsTitle: t('approvals.pending.title'),
          approvalsEmpty: t('approvals.pending.empty'),
          elevationsTitle: t('approvals.pending.title'),
          elevationsEmpty: t('approvals.pending.empty'),
          grantsTitle: t('approvals.grants.title'),
          grantsEmpty: t('approvals.grants.empty'),
          approve: t('approvals.pending.approve'),
          reject: t('approvals.pending.reject'),
          revoke: t('approvals.pending.reject'),
          reviewInPortal: t('approvals.grants.review'),
          cancel: t('notifications.confirm.cancel'),
          confirm: t('notifications.confirm.ok'),
          passwordLabel: t('approvals.verify.password'),
          codeLabel: t('approvals.verify.code'),
          methodLabel: t('approvals.verify.method'),
          verificationTitle: t('approvals.verify.title'),
          verificationHint: t('approvals.verify.hint'),
          rejectTitle: t('approvals.reject.title'),
          rejectHint: t('approvals.reject.hint'),
          approved: t('approvals.approved'),
          rejected: t('approvals.rejected'),
          revoked: t('approvals.rejected'),
          actionFailed: t('approvals.actionFailed'),
          requiredApprovals: (approved, required) =>
            t('approvals.requiredApprovals')
              .replace('{approved}', String(approved))
              .replace('{required}', String(required)),
        }}
      />
    </div>
  );
}
