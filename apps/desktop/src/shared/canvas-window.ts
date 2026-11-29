/**
 * Canvas window launch contract (main ↔ renderer).
 *
 * A canvas gets its own `BrowserWindow` (like a companion), so it can stay open
 * beside the chat while the agent edits it. The launch travels in the renderer
 * URL hash; only ids/names, never tokens or file content.
 */

export type CanvasLaunch = {
  fileId?: string;
  folderId?: string;
  workspaceId?: string;
  name?: string;
  orgId?: string;
};

/** Stable identity of one open canvas window (folder wins for mini-apps). */
export function canvasWindowKey(launch: CanvasLaunch): string {
  const folder = (launch.folderId ?? '').trim();
  if (folder) return `folder:${folder}`;
  const file = (launch.fileId ?? '').trim();
  return file ? `file:${file}` : '';
}

export function canvasWindowTitle(launch: CanvasLaunch): string {
  const name = (launch.name ?? '').trim();
  return name ? `${name} — Nexus Canvas` : 'Nexus Canvas';
}

export function buildCanvasHash(launch: CanvasLaunch): string {
  const params = new URLSearchParams();
  if (launch.fileId) params.set('fileId', launch.fileId);
  if (launch.folderId) params.set('folderId', launch.folderId);
  if (launch.workspaceId) params.set('workspaceId', launch.workspaceId);
  if (launch.name) params.set('name', launch.name);
  if (launch.orgId) params.set('orgId', launch.orgId);
  const query = params.toString();
  return `#canvas${query ? `?${query}` : ''}`;
}

export function parseCanvasHash(hash: string | null | undefined): CanvasLaunch | null {
  const raw = (hash ?? '').trim();
  if (!raw.startsWith('#canvas')) return null;
  // Only the exact `#canvas` route, not a future `#canvas-…` screen.
  if (raw.length > 7 && raw[7] !== '?') return null;
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : '';
  const params = new URLSearchParams(query);
  const fileId = params.get('fileId') ?? undefined;
  const folderId = params.get('folderId') ?? undefined;
  const workspaceId = params.get('workspaceId') ?? undefined;
  if (!fileId && !folderId) return null;
  return {
    ...(fileId ? { fileId } : {}),
    ...(folderId ? { folderId } : {}),
    ...(workspaceId ? { workspaceId } : {}),
    ...(params.get('name') ? { name: params.get('name')! } : {}),
    ...(params.get('orgId') ? { orgId: params.get('orgId')! } : {}),
  };
}
