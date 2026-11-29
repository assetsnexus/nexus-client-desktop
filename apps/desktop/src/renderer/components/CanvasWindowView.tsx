import { useEffect, useMemo, useState } from 'react';
import { createRegionCommandClient } from '@nexus/chat-react';
import { CanvasViewer } from '@nexus/canvas-react';
import { bridge, type AuthState, type DesktopConnectionConfig } from '../bridge.js';
import { createIpcFetch } from '../ipc-fetch.js';
import { useDesktopTheme } from '../theme/use-desktop-theme.js';
import type { CanvasLaunch } from '../../shared/canvas-window.js';

/**
 * Standalone canvas window (one `BrowserWindow`, like a companion).
 *
 * It reuses the normal preload bridge to resolve the signed-in identity and the
 * active region, then renders the shared `CanvasViewer`. Keeping the canvas in
 * its own window lets the agent edit it live while the chat stays in the main
 * window.
 */
export function CanvasWindowView({ launch }: { launch: CanvasLaunch }) {
  const [auth, setAuth] = useState<AuthState>({ status: 'signed_out' } as AuthState);
  const [connection, setConnection] = useState<DesktopConnectionConfig | null>(null);
  const desktopTheme = useDesktopTheme();

  useEffect(() => {
    let cancelled = false;
    void bridge.getConnectionConfig().then((next) => {
      if (!cancelled) setConnection(next);
    });
    void bridge.getAuthState().then((next) => {
      if (!cancelled) setAuth(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const apiBaseUrl = connection?.regionUrl ?? '';
  const client = useMemo(() => {
    if (!apiBaseUrl || auth.status !== 'signed_in') return null;
    try {
      return createRegionCommandClient({
        apiBaseUrl,
        identity: {
          token: auth.token,
          userId: auth.identity.userId ?? null,
          orgId: auth.identity.orgId ?? null,
          role: auth.identity.role ?? null,
          deviceId: auth.identity.deviceId ?? null,
        },
        fetchFn: createIpcFetch(),
      });
    } catch {
      return null;
    }
  }, [apiBaseUrl, auth]);

  const title = launch.name ? `${launch.name} — Nexus Canvas` : 'Nexus Canvas';
  useEffect(() => {
    document.title = title;
  }, [title]);

  const fill = { position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' } as const;

  if (!apiBaseUrl || auth.status !== 'signed_in' || !client) {
    return (
      <div style={fill}>
        <p style={{ margin: 0, padding: 24, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          {auth.status === 'signed_in' ? 'Connecting…' : 'Sign in from the main window to open canvases.'}
        </p>
      </div>
    );
  }

  return (
    <div style={{ ...fill, padding: 8 }}>
      <CanvasViewer
        command={{ send: (command, payload) => client.send(command, payload) }}
        canvas={launch}
        theme={desktopTheme.baseMode}
        onClose={() => window.close()}
      />
    </div>
  );
}
