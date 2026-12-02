import React from 'react';
import { type AssetSession, type SessionSnapshot } from '@nexus/asset-control';
import { type CertTrustAdapter } from '../settings/SettingsWizard.js';
export type ControlScreenProps = {
    session: AssetSession;
    snapshot: SessionSnapshot;
    assetName?: string;
    layout?: 'auto' | 'mobile-landscape' | 'desktop';
    certTrust?: CertTrustAdapter;
    onOpenUrl?: (url: string) => void;
    onExit?: () => void;
};
export declare function ControlScreen({ session, snapshot, assetName, layout, certTrust, onOpenUrl, onExit }: ControlScreenProps): React.ReactElement;
//# sourceMappingURL=ControlScreen.d.ts.map