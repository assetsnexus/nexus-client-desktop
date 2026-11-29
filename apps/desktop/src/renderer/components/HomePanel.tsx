import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ChatHome, createRegionCommandClient, renderChatMarkdown, CHAT_MARKDOWN_ROOT_CLASS, PromptForwardButton, type PromptForwardTarget } from '@nexus/chat-react';
import { CanvasViewer } from '@nexus/canvas-react';
import { CanvasCreateDialog, type CanvasCreateResultRef } from './CanvasCreateDialog.js';
import { homeCacheFromAdapter, listFrom, asRecord, firstStr, unwrapCommandResult, type HomeCache, type HomeIdentityRef } from '@nexus/chat-home';
import type { CommandClient } from '@nexus/chat-core';
import {
  bridge,
  hasBridgeMethod,
  type AuthState,
  type DesktopConnectionConfig,
} from '../bridge.js';
import { createDesktopChatCacheAdapter } from '../chat-cache-adapter.js';
import { createIpcFetch } from '../ipc-fetch.js';
// Load the chat stylesheet with this view as well as the shell entry: the Home
// tab renders `ChatHome` outside `NexusChatApp`, and a dev session that started
// before the shell entry imported it must still paint styled applets.
import '@nexus/chat-react/style.css';

/**
 * Desktop "Home" tab: the same `ChatHome` applets the chat's empty state shows,
 * rendered as a standalone shell view. The chat itself reuses the identical
 * component, so an applet or permission rule can never drift between the two.
 */
export function HomePanel({
  auth,
  connection,
  onOpenAgent,
  onOpenView,
  onOpenFile,
  onNotificationsChanged,
  theme = 'dark',
}: {
  auth: Extract<AuthState, { status: 'signed_in' }>;
  connection: DesktopConnectionConfig | null;
  /** Open an app agent in the Chat tab. */
  onOpenAgent: (agentId: string) => void;
  /** Switch the shell view (home applet "Show all"). */
  onOpenView: (view: string) => void;
  /** Open a recent file in the Chat tab's file viewer. */
  onOpenFile: (file: {
    id: string;
    name: string;
    mimeType?: string | null;
    url?: string | null;
    downloadUrl?: string | null;
  }) => void;
  /** Refresh the shell notification badge after a mark-read. */
  onNotificationsChanged: () => void;
  /** Shell palette for the canvas viewer/dialog. */
  theme?: 'dark' | 'light';
}) {
  const apiBaseUrl = connection?.regionUrl ?? '';
  const portalUrl = connection?.portalUrl ?? null;
  const [client, setClient] = useState<CommandClient | null>(null);
  /** Canvas viewer target (markdown fileId or mini-app folderId). */
  const [canvasRef, setCanvasRef] = useState<{
    fileId?: string;
    folderId?: string;
    workspaceId?: string;
    name?: string;
    mimeType?: string;
  } | null>(null);
  const [showCreateCanvas, setShowCreateCanvas] = useState(false);
  /** Recent conversations + agents offered by the canvas "send to chat" picker. */
  const [promptTargets, setPromptTargets] = useState<PromptForwardTarget[]>([]);

  /** Open a canvas in its own window; fall back to the in-page modal. */
  const openCanvasTarget = useCallback(
    (ref: {
      fileId?: string;
      folderId?: string;
      workspaceId?: string;
      name?: string;
      mimeType?: string;
      orgId?: string;
    }) => {
      if (hasBridgeMethod(bridge, 'canvasOpen')) {
        void bridge.canvasOpen(ref).catch(() => setCanvasRef(ref));
        return;
      }
      setCanvasRef(ref);
    },
    [],
  );
  /** OS-notification rail state, mirrored into the home Notifications applet. */
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean | null>(null);
  /** Every identity the main process manages (private + org memberships). */
  const [sessions, setSessions] = useState<
    Array<{
      key: string;
      label: string;
      userId: string;
      orgId: string | null;
      role: string | null;
      deviceId: string | null;
      token: string;
      avatarUrl: string | null;
      orgLogo: string | null;
    }> | null
  >(null);

  const identity = useMemo(
    () => ({
      token: auth.token,
      userId: auth.identity.userId ?? null,
      orgId: auth.identity.orgId ?? null,
      role: auth.identity.role ?? null,
      deviceId: auth.identity.deviceId ?? null,
    }),
    [auth],
  );

  useEffect(() => {
    if (!apiBaseUrl) {
      setClient(null);
      return;
    }
    try {
      setClient(
        createRegionCommandClient({
          apiBaseUrl,
          identity,
          fetchFn: createIpcFetch(),
        }) as unknown as CommandClient,
      );
    } catch {
      setClient(null);
    }
  }, [apiBaseUrl, identity]);

  useEffect(() => {
    if (!hasBridgeMethod(bridge, 'identityChatSessions')) {
      setSessions([]);
      return;
    }
    let cancelled = false;
    void bridge
      .identityChatSessions()
      .then((rows) => {
        if (!cancelled) setSessions(rows);
      })
      .catch(() => {
        if (!cancelled) setSessions([]);
      });
    return () => {
      cancelled = true;
    };
  }, [auth.token]);

  useEffect(() => {
    void bridge
      .getUiSettings()
      .then((ui) => setNotificationsEnabled(ui.notifications.enabled))
      .catch(() => undefined);
  }, []);
  const toggleNotifications = useCallback((enabled: boolean) => {
    setNotificationsEnabled(enabled);
    void bridge
      .getUiSettings()
      .then((ui) =>
        bridge.setUiSettings({ notifications: { ...ui.notifications, enabled } }),
      )
      .then((ui) => setNotificationsEnabled(ui.notifications.enabled))
      .catch(() => undefined);
  }, []);
  const configureNotifications = useCallback(() => {
    void bridge.openSettings('notifications');
  }, []);

  const userId = auth.identity.userId ?? 'anon';
  const orgId = auth.identity.orgId ?? undefined;

  /** One command client per identity, so org applets read the right tenant. */
  const clients = useMemo(() => {
    const map = new Map<string, CommandClient>();
    if (!apiBaseUrl) return map;
    for (const row of sessions ?? []) {
      try {
        map.set(
          row.key,
          createRegionCommandClient({
            apiBaseUrl,
            identity: {
              token: row.token,
              userId: row.userId,
              orgId: row.orgId,
              role: row.role,
              deviceId: row.deviceId,
            },
            fetchFn: createIpcFetch(),
          }) as unknown as CommandClient,
        );
      } catch {
        /* skip an unusable session; the fallback client still serves the rest */
      }
    }
    return map;
  }, [apiBaseUrl, sessions]);

  const identities = useMemo<HomeIdentityRef[]>(() => {
    const rows = (sessions ?? []).map((row) => ({
      key: row.key,
      label: row.label,
      userId: row.userId,
      orgId: row.orgId ?? undefined,
      role: row.role ?? undefined,
      kind: (row.orgId ? 'org' : 'private') as 'org' | 'private',
      avatarUrl: row.orgLogo ?? row.avatarUrl ?? undefined,
    }));
    if (rows.length) return rows;
    return [
      {
        key: `${userId}:${orgId ?? 'personal'}`,
        label: orgId ? 'Organisation' : 'Private',
        userId,
        orgId,
        kind: orgId ? 'org' : 'private',
      },
    ];
  }, [sessions, userId, orgId]);

  const sendAs = useCallback(
    async (key: string, command: string, payload?: Record<string, unknown>) => {
      const hit = clients.get(key) ?? client;
      if (!hit) throw new Error('The region client is not connected');
      return hit.send(command, payload);
    },
    [clients, client],
  );

  // Recent conversations + agents for the canvas "send to chat" picker.
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      const seen = new Set<string>();
      const out: PromptForwardTarget[] = [];
      const push = (target: PromptForwardTarget) => {
        if (!target.id || seen.has(target.id)) return;
        seen.add(target.id);
        out.push(target);
      };
      for (const identity of identities) {
        try {
          const conv = unwrapCommandResult(
            await sendAs(identity.key, 'anx.communicate.conversations.list', { limit: 20 }),
          );
          for (const raw of listFrom(conv, 'conversations', 'items')) {
            const rec = asRecord(raw);
            const id = firstStr(rec.virtualEmployeeId, rec.agentId, rec.contactId);
            const label = firstStr(rec.agentName, rec.title, rec.name);
            if (!id || !label) continue;
            push({
              kind: 'conversation',
              id,
              label,
              subtitle: firstStr(rec.lastMessagePreview, rec.summary) ?? identity.label,
            });
          }
        } catch {
          // One identity failing must not empty the picker.
        }
        try {
          const data = unwrapCommandResult(
            await sendAs(identity.key, 'anx.ai-agents.virtual-employees.list', {}),
          );
          for (const raw of listFrom(data, 'employees', 'items', 'virtualEmployees', 'agents')) {
            const rec = asRecord(raw);
            const id = firstStr(rec.virtualEmployeeId, rec.employeeId, rec._id, rec.id);
            const label = firstStr(rec.name, rec.displayName, rec.title);
            if (!id || !label) continue;
            push({
              kind: 'agent',
              id,
              label,
              subtitle: identity.label,
              avatarUrl: firstStr(rec.profilePictureUrl, rec.avatarUrl),
            });
          }
        } catch {
          // Agents are optional; recent conversations still populate the list.
        }
      }
      if (!cancelled) setPromptTargets(out.slice(0, 12));
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [identities, sendAs]);

  const cache = useMemo<HomeCache>(
    () => homeCacheFromAdapter(createDesktopChatCacheAdapter()),
    [],
  );

  const openUrl = (url: string) => {
    if (/^https?:\/\//i.test(url)) void bridge.openExternal(url);
  };
  const openPortal = (path: string) => {
    if (!portalUrl) return;
    openUrl(`${portalUrl.replace(/\/+$/, '')}${path}`);
  };

  // Wait for the identity list so the first paint already fans out over every
  // membership (otherwise the cache scope would change mid-flight).
  const fill: CSSProperties = {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
    overflow: 'hidden',
  };
  if (!apiBaseUrl) {
    return (
      <div style={fill}>
        <p style={{ margin: 0, padding: 24, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          Connect to a region to see your home.
        </p>
      </div>
    );
  }
  if (!client || sessions === null) {
    return (
      <div style={fill}>
        <p style={{ margin: 0, padding: 24, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          Loading…
        </p>
      </div>
    );
  }

  return (
    <div style={fill}>
      <ChatHome
        client={client}
        identity={{ key: `${userId}:${orgId ?? 'personal'}`, userId, orgId }}
        identities={identities}
        sendAs={sendAs}
        cache={cache}
        publicFilesBaseUrl={apiBaseUrl}
        portalBaseUrl={portalUrl ?? undefined}
        notificationsEnabled={notificationsEnabled ?? undefined}
        onToggleNotifications={toggleNotifications}
        onConfigureNotifications={configureNotifications}
        onOpenAgent={onOpenAgent}
        onOpenUrl={openUrl}
        onOpenFile={onOpenFile}
        onOpenApps={() => openPortal('/user/integrations/app-gallery')}
        onOpenConversation={(_conversationId, agentId) => {
          if (agentId) onOpenAgent(agentId);
        }}
        onOpenWorkspace={() => onOpenView('storage')}
        onOpenCanvas={(ref) => {
          openCanvasTarget(ref);
        }}
        onCreateCanvas={() => setShowCreateCanvas(true)}
        onOpenWidget={(widgetId) => {
          if (widgetId === 'notifications') onOpenView('notifications');
        }}
        onActionPerformed={(widgetId) => {
          if (widgetId === 'notifications') onNotificationsChanged();
        }}
        onInstallApp={() => openPortal('/user/integrations/app-gallery')}
        onGrant={() => openPortal('/user/ai-employees/approvals')}
      />
      {canvasRef ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 55,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.45)',
            padding: 24,
          }}
          role="dialog"
          aria-modal="true"
        >
          <div style={{ width: 'min(1100px, 96vw)', height: 'min(760px, 90vh)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <CanvasViewer
              command={{ send: (name, payload) => client.send(name, payload) }}
              canvas={canvasRef}
              theme={theme}
              onClose={() => setCanvasRef(null)}
              renderMarkdown={(markdown) => (
                <div
                  className={CHAT_MARKDOWN_ROOT_CLASS}
                  dangerouslySetInnerHTML={{ __html: renderChatMarkdown(markdown) }}
                />
              )}
              renderEditAction={({ prompt }) => (
                <PromptForwardButton
                  prompt={prompt}
                  source="canvas"
                  targets={promptTargets}
                  onForwarded={() => {
                    setCanvasRef(null);
                    onOpenView('chat');
                  }}
                />
              )}
            />
          </div>
        </div>
      ) : null}
      {showCreateCanvas ? (
        <CanvasCreateDialog
          identities={identities.map((row) => ({
            key: row.key,
            label: row.label,
            userId: row.userId ?? '',
            ...(row.orgId ? { orgId: row.orgId } : {}),
          }))}
          sendAs={sendAs}
          fallbackCommand={{ send: (name, payload) => client.send(name, payload) }}
          theme={theme}
          onClose={() => setShowCreateCanvas(false)}
          onOpenExisting={(ref) => {
            setShowCreateCanvas(false);
            openCanvasTarget({ folderId: ref.folderId, workspaceId: ref.workspaceId, name: ref.name });
          }}
          onCreated={(ref: CanvasCreateResultRef) => {
            setShowCreateCanvas(false);
            openCanvasTarget({
              ...(ref.fileId ? { fileId: ref.fileId } : {}),
              ...(ref.folderId ? { folderId: ref.folderId } : {}),
              workspaceId: ref.workspaceId,
              name: ref.name,
            });
          }}
        />
      ) : null}
    </div>
  );
}
