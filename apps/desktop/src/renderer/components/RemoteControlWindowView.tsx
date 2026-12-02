import { useDesktopTheme } from '../theme/use-desktop-theme.js';
import { AssetRemoteControlPanel } from './assets/AssetRemoteControlPanel.js';
import type { RemoteControlLaunch } from '../../shared/remote-control-window.js';

/**
 * Full-window remote control (desktop). The window is created by main with a
 * `#remote-control?assetId=…` hash; this view applies the desktop theme and
 * mounts the shared remote-control UI at full height.
 */
export function RemoteControlWindowView({ launch }: { launch: RemoteControlLaunch }) {
  const theme = useDesktopTheme();
  return (
    <div style={{ height: '100vh', overflow: 'hidden' }}>
      <AssetRemoteControlPanel
        assetId={launch.assetId}
        assetName={launch.assetName || launch.assetId}
        theme={theme.baseMode}
        onBack={() => window.close()}
      />
    </div>
  );
}
