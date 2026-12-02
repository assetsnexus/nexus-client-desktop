import {
  createAssetSession,
  createBrowserFetch,
  createBrowserSocket,
  type AssetSession,
  type CommandResult,
} from '@nexus/asset-control';
import { bridge, callBridge } from '../../bridge.js';

/** A desktop-backed asset session (region commands via the bridge, edge via fetch/WS). */
export function createDesktopAssetSession(assetId: string): AssetSession {
  return createAssetSession({
    assetId,
    sendCommand: (command, payload) =>
      callBridge<CommandResult>(
        bridge,
        'sendCommand',
        { ok: false, responseCode: 0, responseObject: null, message: 'Region command bridge unavailable' },
        command,
        payload,
      ),
    fetchJson: createBrowserFetch(),
    openSocket: createBrowserSocket,
  });
}
