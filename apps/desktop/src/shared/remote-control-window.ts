/**
 * Remote-control window launch contract (main ↔ renderer).
 *
 * On desktop the remote control opens in its own `BrowserWindow` (like a
 * companion/canvas), so it can go fullscreen and stay beside the main window.
 * The launch travels in the renderer URL hash; only ids/names, never tokens.
 */

export type RemoteControlLaunch = {
  assetId: string;
  assetName?: string;
};

export function remoteControlWindowKey(launch: RemoteControlLaunch): string {
  return `asset:${launch.assetId}`;
}

export function remoteControlWindowTitle(launch: RemoteControlLaunch): string {
  const name = (launch.assetName ?? '').trim();
  return name ? `${name} — Remote Control` : 'Remote Control';
}

export function buildRemoteControlHash(launch: RemoteControlLaunch): string {
  const params = new URLSearchParams();
  params.set('assetId', launch.assetId);
  if (launch.assetName) params.set('assetName', launch.assetName);
  return `#remote-control?${params.toString()}`;
}

export function parseRemoteControlHash(hash: string | null | undefined): RemoteControlLaunch | null {
  const raw = (hash ?? '').trim();
  if (!raw.startsWith('#remote-control')) return null;
  if (raw.length > 15 && raw[15] !== '?') return null;
  const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : '';
  const params = new URLSearchParams(query);
  const assetId = (params.get('assetId') ?? '').trim();
  if (!assetId) return null;
  return {
    assetId,
    ...(params.get('assetName') ? { assetName: params.get('assetName')! } : {}),
  };
}
