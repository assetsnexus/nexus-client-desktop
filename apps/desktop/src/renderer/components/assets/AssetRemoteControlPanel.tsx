import { RemoteControlApp, type CertTrustAdapter, type TrustedCertRow } from '@nexus/asset-control-react';
import '@nexus/asset-control-react/style.css';
import type { CommandResult } from '@nexus/asset-control';
import { bridge, callBridge } from '../../bridge.js';

export type AssetRemoteControlPanelProps = {
  assetId: string;
  assetName: string;
  theme?: 'light' | 'dark';
  onBack: () => void;
};

export function AssetRemoteControlPanel({ assetId, assetName, theme, onBack }: AssetRemoteControlPanelProps) {
  const sendCommand = (command: string, payload?: Record<string, unknown>) =>
    callBridge<CommandResult>(
      bridge,
      'sendCommand',
      { ok: false, responseCode: 0, responseObject: null, message: 'Region command bridge unavailable' },
      command,
      payload,
    );

  const certTrust: CertTrustAdapter = {
    list: () => callBridge<TrustedCertRow[]>(bridge, 'certTrustList', []),
    revoke: async (host: string, fingerprint?: string) => {
      await callBridge<TrustedCertRow[]>(bridge, 'certTrustRevoke', [], host, fingerprint);
    },
  };

  return (
    <div style={{ height: '100%', overflow: 'hidden' }}>
      <RemoteControlApp
        assetId={assetId}
        assetName={assetName}
        sendCommand={sendCommand}
        certTrust={certTrust}
        theme={theme}
        layout="mobile-landscape"
        onOpenUrl={(url) => void bridge.openExternal(url)}
        onExit={onBack}
      />
    </div>
  );
}
