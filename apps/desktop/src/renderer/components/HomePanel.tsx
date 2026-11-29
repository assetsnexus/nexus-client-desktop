import { useEffect, useMemo, useState } from 'react';
import { ChatHome, createRegionCommandClient } from '@nexus/chat-react';
import { homeCacheFromAdapter, type HomeCache } from '@nexus/chat-home';
import type { CommandClient } from '@nexus/chat-core';
import { bridge, type AuthState, type DesktopConnectionConfig } from '../bridge.js';
import { createDesktopChatCacheAdapter } from '../chat-cache-adapter.js';
import { createIpcFetch } from '../ipc-fetch.js';

/**
 * Desktop "Home" tab: the same `ChatHome` widgets the chat's empty state shows,
 * rendered as a standalone shell view. The chat itself reuses the identical
 * component, so a widget or permission rule can never drift between the two.
 */
export function HomePanel({
  auth,
  connection,
  onOpenAgent,
  onOpenView,
  onOpenFile,
  onNotificationsChanged,
}: {
  auth: Extract<AuthState, { status: 'signed_in' }>;
  connection: DesktopConnectionConfig | null;
  /** Open an app agent in the Chat tab. */
  onOpenAgent: (agentId: string) => void;
  /** Switch the shell view (home widget "Show all"). */
  onOpenView: (view: string) => void;
  /** Refresh the shell notification badge after a mark-read. */
  onNotificationsChanged: () => void;
  /** Open a recent file in the Chat tab's file viewer. */
  onOpenFile: (file: {
    id: string;
    name: string;
    mimeType?: string | null;
    url?: string | null;
    downloadUrl?: string | null;
  }) => void;
}) {
  const apiBaseUrl = connection?.regionUrl ?? '';
  const portalUrl = connection?.portalUrl ?? null;
  const [client, setClient] = useState<CommandClient | null>(null);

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

  const cache = useMemo<HomeCache>(
    () => homeCacheFromAdapter(createDesktopChatCacheAdapter()),
    [],
  );

  const userId = auth.identity.userId ?? 'anon';
  const orgId = auth.identity.orgId ?? undefined;

  const openUrl = (url: string) => {
    if (/^https?:\/\//i.test(url)) void bridge.openExternal(url);
  };
  const openPortal = (path: string) => {
    if (!portalUrl) return;
    openUrl(`${portalUrl.replace(/\/+$/, '')}${path}`);
  };

  if (!client) return null;

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
      <ChatHome
        client={client}
        identity={{ key: `${userId}:${orgId ?? 'personal'}`, userId, orgId }}
        cache={cache}
        publicFilesBaseUrl={apiBaseUrl}
        onOpenAgent={onOpenAgent}
        onOpenUrl={openUrl}
        onOpenFile={onOpenFile}
        onOpenWidget={(widgetId) => {
          if (widgetId === 'notifications') onOpenView('notifications');
        }}
        onActionPerformed={(widgetId) => {
          if (widgetId === 'notifications') onNotificationsChanged();
        }}
        onInstallApp={() => openPortal('/user/integrations/app-gallery')}
        onGrant={() => openPortal('/user/ai-employees/approvals')}
      />
    </div>
  );
}
