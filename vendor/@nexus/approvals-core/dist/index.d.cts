/**
 * Approvals contract — the three rails a Nexus client may decide on.
 *
 *  - **elevation** (`anx.ai-agents.elevations.*`): a conversation-scoped tool
 *    surface the agent asked to widen. Approve lets the agent continue; revoke
 *    cancels it.
 *  - **approval** (`anx.ai-agents.approvals.*`): an AI action request (contact
 *    reach, tool call, supervisor join, conversation access). The approver may
 *    need to prove acknowledge / password / 2FA before it counts.
 *  - **grant** (`anx.ai-agents.command-grants.*`): a permanent, not
 *    conversation-scoped grant. Revocable.
 *
 * The region enforces who may decide (owner/org admin, and for public SDK
 * consumers only requests issued by their own OAuth app or agent requests).
 * This package only shapes the calls and the verification decision.
 */
type ApprovalVerification = 'acknowledge' | 'knowledge' | '2fa';
type ElevationStatus = 'pending' | 'active' | 'revoked' | 'expired' | 'denied' | 'consumed' | (string & {});
interface PendingElevation {
    elevationId: string;
    conversationId: string;
    virtualEmployeeId: string;
    orgId: string | null;
    packs: string[];
    commandNames: string[];
    status: ElevationStatus;
    reason: string | null;
    createdAt: string | null;
    expiresAt: string | null;
}
type CommandGrantResourceRef = {
    type: string;
    id: string;
};
interface CommandGrant {
    grantId: string;
    virtualEmployeeId: string;
    orgId: string | null;
    pack: string | null;
    commandNames: string[];
    resourceRef: CommandGrantResourceRef | null;
    allowedChatModes: string[];
    createdAt: string | null;
    revoked: boolean;
}
type AiApprovalStatus = 'pending' | 'approved' | 'rejected' | 'cancelled' | 'expired';
type AiApprovalGateKind = 'first_contact' | 'new_conversation' | 'outbound_message' | 'tool_call' | 'supervisor_join' | 'conversation_access';
interface AiApprovalApprover {
    userId?: string;
    teamId?: string;
    status: 'pending' | 'approved' | 'rejected';
    verificationType: ApprovalVerification;
}
interface AiApproval {
    approvalId: string;
    orgId: string | null;
    virtualEmployeeId: string;
    conversationId: string;
    commandName: string;
    commandParameters: Record<string, unknown>;
    context: string;
    status: AiApprovalStatus;
    approvers: AiApprovalApprover[];
    requiredApprovals: number;
    approvedCount: number;
    approvalType: ApprovalVerification;
    gateKind: AiApprovalGateKind | null;
    contactKey: string | null;
    channel: string | null;
    preview: string | null;
    comment: string | null;
    createdAt: string | null;
    expiresAt: string | null;
    /** The caller's own approver row verification type, when they are an approver. */
    myVerificationType: ApprovalVerification | null;
    /** True when the caller has an approver row on this request. */
    canDecide: boolean;
}
interface ApprovalsSnapshot {
    elevations: PendingElevation[];
    approvals: AiApproval[];
    grants: CommandGrant[];
}
interface ApprovalVerificationInput {
    verificationType?: ApprovalVerification;
    password?: string;
    twoFactorCode?: string;
    twoFactorMethod?: string;
}
interface AuthMethod {
    id: string;
    label: string;
    kind: string | null;
}
/** The only thing a host has to provide: a way to call `anx.*` commands. */
interface ApprovalCommandClient {
    command<T = unknown>(name: string, payload?: unknown): Promise<T>;
}

/** Project one region elevation row; malformed rows resolve null. */
declare function normalizePendingElevation(raw: unknown): PendingElevation | null;
/** Normalize a `list-pending` response (array, or `{ items }`). */
declare function normalizePendingElevations(raw: unknown): PendingElevation[];
/** Project one region command-grant row; malformed rows resolve null. */
declare function normalizeCommandGrant(raw: unknown): CommandGrant | null;
/** Normalize a `command-grants.list` response (array, or `{ items }`). */
declare function normalizeCommandGrants(raw: unknown): CommandGrant[];
/**
 * Project one AI approval row. `userId` is the caller, used to find their own
 * approver row (which carries the verification type they must satisfy).
 */
declare function normalizeAiApproval(raw: unknown, userId?: string | null): AiApproval | null;
/** Normalize an `approvals.list` response (array, or `{ items }`). */
declare function normalizeAiApprovals(raw: unknown, userId?: string | null): AiApproval[];
/** Normalize `anx.security.auth.list-methods` (array, or `{ methods }`). */
declare function normalizeAuthMethods(raw: unknown): AuthMethod[];

/**
 * The verification the caller must satisfy to approve this request.
 *
 * The caller's own approver row wins (a policy may require a stronger proof for
 * one approver than the request default), then the request-level `approvalType`.
 */
declare function requiredVerification(approval: Pick<AiApproval, 'myVerificationType' | 'approvalType'>): ApprovalVerification;
/** True when approving needs a password or a 2FA code before the call. */
declare function needsProof(verification: ApprovalVerification): boolean;
/**
 * True when a verification input is complete enough to send. `acknowledge`
 * needs nothing; `knowledge` needs a password; `2fa` needs a code.
 */
declare function isVerificationComplete(verification: ApprovalVerification, input: {
    password?: string;
    twoFactorCode?: string;
} | null | undefined): boolean;

/** Region command names this client uses. Exported so a host can allowlist them. */
declare const APPROVAL_COMMANDS: {
    readonly ELEVATIONS_LIST_PENDING: "anx.ai-agents.elevations.list-pending";
    readonly ELEVATIONS_APPROVE: "anx.ai-agents.elevations.approve";
    readonly ELEVATIONS_REVOKE: "anx.ai-agents.elevations.revoke";
    readonly APPROVALS_LIST: "anx.ai-agents.approvals.list";
    readonly APPROVALS_APPROVE: "anx.ai-agents.approvals.approve";
    readonly APPROVALS_REJECT: "anx.ai-agents.approvals.reject";
    readonly GRANTS_LIST: "anx.ai-agents.command-grants.list";
    readonly GRANTS_REVOKE: "anx.ai-agents.command-grants.revoke";
    readonly AUTH_METHODS_LIST: "anx.security.auth.list-methods";
};
interface ListApprovalsInput {
    /** The caller's user id, used to find their own approver row. */
    userId?: string | null;
    /** Org scope for permanent grants. Grants are org-scoped; omit to skip them. */
    orgId?: string | null;
    /** Set false to skip the grants rail entirely. */
    includeGrants?: boolean;
    /** Max rows per rail (default 100). */
    limit?: number;
}
interface ApprovalsClient {
    /** Load pending elevations, AI approvals and (optionally) permanent grants. */
    list(input?: ListApprovalsInput): Promise<ApprovalsSnapshot>;
    approveElevation(elevationId: string): Promise<unknown>;
    revokeElevation(elevationId: string): Promise<unknown>;
    /** Approve an AI action request, passing the required proof when needed. */
    approveApproval(approvalId: string, verification?: ApprovalVerificationInput): Promise<unknown>;
    rejectApproval(approvalId: string, comment?: string): Promise<unknown>;
    revokeGrant(grantId: string): Promise<unknown>;
    /** The caller's available 2FA methods (reuses the security-auth rail). */
    listAuthMethods(): Promise<AuthMethod[]>;
}
declare function createApprovalsClient(input: {
    command: ApprovalCommandClient['command'];
    /** Default caller id; a per-call `userId` overrides it. */
    userId?: string | null;
}): ApprovalsClient;

export { APPROVAL_COMMANDS, type AiApproval, type AiApprovalApprover, type AiApprovalGateKind, type AiApprovalStatus, type ApprovalCommandClient, type ApprovalVerification, type ApprovalVerificationInput, type ApprovalsClient, type ApprovalsSnapshot, type AuthMethod, type CommandGrant, type CommandGrantResourceRef, type ElevationStatus, type ListApprovalsInput, type PendingElevation, createApprovalsClient, isVerificationComplete, needsProof, normalizeAiApproval, normalizeAiApprovals, normalizeAuthMethods, normalizeCommandGrant, normalizeCommandGrants, normalizePendingElevation, normalizePendingElevations, requiredVerification };
