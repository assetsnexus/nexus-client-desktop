import React from 'react';
import { type CommandSender, type EdgeFetch, type SocketFactory } from '@nexus/asset-control';
import type { CertTrustAdapter } from './settings/SettingsWizard.js';
import './styles.css';
export type RemoteControlAppProps = {
    assetId: string;
    assetName?: string;
    /** Region command sender (desktop: bridge.sendCommand). */
    sendCommand: CommandSender;
    /** Edge HTTP fetch (defaults to browser fetch). */
    fetchJson?: EdgeFetch;
    /** Edge WebSocket factory (defaults to browser WebSocket). */
    openSocket?: SocketFactory;
    /** Explicit edge base URL (skips discovery). */
    edgeUrl?: string;
    layout?: 'auto' | 'mobile-landscape' | 'desktop';
    /** Desktop passes the bridge's cert-trust store; web/RN may omit it. */
    certTrust?: CertTrustAdapter;
    /** Open a route URL in a new window/browser so the user can accept its certificate. */
    onOpenUrl?: (url: string) => void;
    /** Force a light/dark palette; omit to inherit the host's `--nx-*` theme. */
    theme?: 'light' | 'dark';
    onExit?: () => void;
};
export declare function RemoteControlApp(props: RemoteControlAppProps): React.ReactElement;
//# sourceMappingURL=RemoteControlApp.d.ts.map