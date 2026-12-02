import React from 'react';
import type { AssetSession, SessionSnapshot } from '@nexus/asset-control';
export type TrustedCertRow = {
    host: string;
    fingerprint: string;
    subject?: string;
    issuer?: string;
    validTo?: string | null;
};
/** Desktop passes the bridge's cert-trust store; web/RN may omit it. */
export type CertTrustAdapter = {
    list(): Promise<TrustedCertRow[]>;
    revoke(host: string, fingerprint?: string): Promise<void>;
};
export type SettingsWizardProps = {
    session: AssetSession;
    snapshot: SessionSnapshot;
    certTrust?: CertTrustAdapter;
    /** Open a route URL in a new window/browser so the user can accept its certificate. */
    onOpenUrl?: (url: string) => void;
    onClose: () => void;
};
export declare function SettingsWizard({ session, snapshot, certTrust, onOpenUrl, onClose }: SettingsWizardProps): React.ReactElement;
//# sourceMappingURL=SettingsWizard.d.ts.map