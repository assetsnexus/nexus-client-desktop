/**
 * Reusable approvals surface for Nexus clients.
 *
 * Renders the three rails the region exposes — pending AI action approvals,
 * conversation elevations, and permanent command grants — with in-place
 * decisions. When an approval needs a password or a 2FA code, the panel opens a
 * small prompt and passes the proof to the same `anx.ai-agents.approvals.approve`
 * command (the region verifies it; this package never invents a second rail).
 *
 * The region is the authority: a public SDK consumer only sees/decides the
 * requests it is allowed to (its own OAuth app / agent requests). The panel just
 * calls the commands and renders what comes back.
 */
import { type ApprovalsClient } from '@nexus/approvals-core';
export interface ApprovalsLabels {
    title: string;
    refresh: string;
    loading: string;
    error: string;
    empty: string;
    approvalsTitle: string;
    approvalsEmpty: string;
    elevationsTitle: string;
    elevationsEmpty: string;
    grantsTitle: string;
    grantsEmpty: string;
    approve: string;
    reject: string;
    revoke: string;
    reviewInPortal: string;
    cancel: string;
    confirm: string;
    passwordLabel: string;
    codeLabel: string;
    methodLabel: string;
    verificationTitle: string;
    verificationHint: string;
    rejectTitle: string;
    rejectHint: string;
    approved: string;
    rejected: string;
    revoked: string;
    actionFailed: string;
    requiredApprovals: (approved: number, required: number) => string;
}
export interface ApprovalsPanelProps {
    client: ApprovalsClient;
    userId?: string | null;
    orgId?: string | null;
    portalUrl?: string | null;
    /** Open a URL (portal review link). Defaults to `window.open`. */
    onOpenUrl?: (url: string) => void;
    labels?: Partial<ApprovalsLabels>;
    /** Called after a successful decision so a host can refresh a badge. */
    onChanged?: () => void;
}
export declare function ApprovalsPanel({ client, userId, orgId, portalUrl, onOpenUrl, labels, onChanged, }: ApprovalsPanelProps): import("react").JSX.Element;
export default ApprovalsPanel;
