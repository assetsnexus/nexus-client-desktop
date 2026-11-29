import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createRegionCommandClient } from '@nexus/chat-react';
import { CanvasViewer, type CanvasViewerApi } from '@nexus/canvas-react';
import { bridge, type AuthState, type DesktopConnectionConfig } from '../bridge.js';
import { createIpcFetch } from '../ipc-fetch.js';
import { useDesktopTheme } from '../theme/use-desktop-theme.js';
import { canvasWindowKey, type CanvasLaunch } from '../../shared/canvas-window.js';
import type {
  SurfaceDescriptor,
  SurfaceRequestEnvelope,
  SurfaceToolSchema,
} from '../../shared/surface.js';
import { handleCanvasSurfaceRequest } from '../canvas/surface-tools.js';

/** Tools mirrored from the backend command rail (same names/schemas). */
const CANVAS_SURFACE_TOOLS: SurfaceToolSchema[] = [
  {
    name: 'anx.storage.file.apply-edits',
    description:
      'Apply edits to the open canvas. The change is shown live in the canvas window but is NOT persisted; surface_save persists it after the user confirms.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Target file (mini-app); omit for markdown' },
        edits: {
          type: 'array',
          description: '[{start,end,content}]',
          items: {
            type: 'object',
            properties: {
              start: { type: 'number' },
              end: { type: 'number' },
              content: { type: 'string' },
            },
            required: ['start', 'end', 'content'],
          },
        },
      },
      required: ['edits'],
    },
  },
  {
    name: 'anx.storage.file.read-text',
    description: 'Read the current live text of the open canvas (including unsaved edits).',
    parameters: {
      type: 'object',
      properties: { fileId: { type: 'string', description: 'Mini-app file to read; omit for markdown/entry' } },
      required: [],
    },
  },
  {
    name: 'canvas_errors_list',
    description:
      'List the errors collected by the open canvas (runtime errors, failed commands, HTTP failures, manifest problems).',
    parameters: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'canvas_manifest_get',
    description: 'Get the open canvas manifest (mini-app) or its kind (markdown).',
    parameters: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'canvas_file_read',
    description: 'Read the current live text of a canvas file (including unsaved edits).',
    parameters: {
      type: 'object',
      properties: { fileId: { type: 'string', description: 'Mini-app file to read; omit for markdown/entry' } },
      required: [],
    },
  },
  {
    name: 'canvas_file_write',
    description:
      'Replace the whole text of a canvas file live. The change is shown in the canvas window but is NOT persisted; surface_save persists it after the user confirms.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Mini-app file to write; omit for markdown/entry' },
        content: { type: 'string', description: 'Full replacement text' },
      },
      required: ['content'],
    },
  },
  {
    name: 'canvas_file_apply_edits',
    description:
      'Apply ranged edits to a canvas file live. The change is shown in the canvas window but is NOT persisted; surface_save persists it after the user confirms.',
    parameters: {
      type: 'object',
      properties: {
        fileId: { type: 'string', description: 'Mini-app file to edit; omit for markdown/entry' },
        edits: {
          type: 'array',
          description: '[{start,end,content}]',
          items: {
            type: 'object',
            properties: {
              start: { type: 'number' },
              end: { type: 'number' },
              content: { type: 'string' },
            },
            required: ['start', 'end', 'content'],
          },
        },
      },
      required: ['edits'],
    },
  },
  {
    name: 'canvas_reload',
    description: 'Reload the open canvas from storage. Discards unsaved edits.',
    parameters: { type: 'object', properties: {}, required: [] },
  },
];

/**
 * Standalone canvas window (one `BrowserWindow`, like a companion).
 *
 * It reuses the normal preload bridge to resolve the signed-in identity and the
 * active region, renders the shared `CanvasViewer`, and registers the open
 * canvas as a live surface so the main window's chat page tools can edit it.
 */
export function CanvasWindowView({ launch }: { launch: CanvasLaunch }) {
  const [auth, setAuth] = useState<AuthState>({ status: 'signed_out' } as AuthState);
  const [connection, setConnection] = useState<DesktopConnectionConfig | null>(null);
  const [viewerApi, setViewerApi] = useState<CanvasViewerApi | null>(null);
  const apiRef = useRef<CanvasViewerApi | null>(null);
  const desktopTheme = useDesktopTheme();
  const surfaceKey = `canvas:${canvasWindowKey(launch)}`;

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

  const handleReady = useCallback((api: CanvasViewerApi | null) => {
    apiRef.current = api;
    setViewerApi(api);
  }, []);

  // Register/unregister this canvas as a live surface for the chat page tools.
  useEffect(() => {
    if (!viewerApi) return;
    const descriptor: SurfaceDescriptor = {
      key: surfaceKey,
      kind: 'canvas',
      label: launch.name ? `${launch.name}` : 'Canvas',
      tools: CANVAS_SURFACE_TOOLS,
      context: {
        ...(launch.fileId ? { fileId: launch.fileId } : {}),
        ...(launch.folderId ? { folderId: launch.folderId } : {}),
        ...(launch.workspaceId ? { workspaceId: launch.workspaceId } : {}),
        surfaceKey,
      },
    };
    void bridge.surfaceRegister(descriptor).catch(() => undefined);
    return () => {
      void bridge.surfaceUnregister(surfaceKey).catch(() => undefined);
    };
  }, [viewerApi, surfaceKey, launch]);

  // Serve apply/save/discard/reload requests from the main window.
  useEffect(() => {
    return bridge.onSurfaceRequest(async (message: SurfaceRequestEnvelope) => {
      const result = await handleCanvasSurfaceRequest(apiRef.current, message);
      try {
        await bridge.surfaceResult(message.requestId, result);
      } catch {
        // Main may have closed the request already.
      }
    });
  }, []);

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
        onReady={handleReady}
        onClose={() => window.close()}
      />
    </div>
  );
}
