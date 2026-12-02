import React from 'react';
import type { AssetSession, SessionSnapshot } from '@nexus/asset-control';
export type ConnectWizardProps = {
    session: AssetSession;
    snapshot: SessionSnapshot;
    assetName?: string;
    /** Open a route URL in a new window/browser so the user can accept its certificate. */
    onOpenUrl?: (url: string) => void;
    onExit?: () => void;
};
export declare function ConnectWizard({ session, snapshot, assetName, onOpenUrl, onExit }: ConnectWizardProps): React.ReactElement;
//# sourceMappingURL=ConnectWizard.d.ts.map