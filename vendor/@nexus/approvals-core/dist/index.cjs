'use strict';

// src/normalize.ts
function record(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}
function str(value) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
function stringList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((entry) => typeof entry === "string" && entry.trim().length > 0);
}
function isoOrNull(value) {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString();
  return null;
}
function listOf(raw) {
  if (Array.isArray(raw)) return raw;
  const items = record(raw)?.items;
  return Array.isArray(items) ? items : [];
}
function verification(value) {
  return value === "acknowledge" || value === "knowledge" || value === "2fa" ? value : null;
}
function normalizePendingElevation(raw) {
  const rec = record(raw);
  if (!rec) return null;
  const elevationId = str(rec.elevationId) ?? str(rec._id);
  if (!elevationId) return null;
  return {
    elevationId,
    conversationId: str(rec.conversationId) ?? "",
    virtualEmployeeId: str(rec.virtualEmployeeId) ?? "",
    orgId: str(rec.orgId),
    packs: stringList(rec.packs),
    commandNames: stringList(rec.commandNames),
    status: str(rec.status) ?? "pending",
    reason: str(rec.reason),
    createdAt: isoOrNull(rec.createdAt),
    expiresAt: isoOrNull(rec.expiresAt)
  };
}
function normalizePendingElevations(raw) {
  return listOf(raw).map(normalizePendingElevation).filter((row) => row !== null);
}
function normalizeCommandGrant(raw) {
  const rec = record(raw);
  if (!rec) return null;
  const grantId = str(rec.grantId) ?? str(rec._id);
  if (!grantId) return null;
  const ref = record(rec.resourceRef);
  const refType = ref ? str(ref.type) : null;
  const refId = ref ? str(ref.id) : null;
  const resourceRef = refType && refId ? { type: refType, id: refId } : null;
  return {
    grantId,
    virtualEmployeeId: str(rec.virtualEmployeeId) ?? "",
    orgId: str(rec.orgId),
    pack: str(rec.pack),
    commandNames: stringList(rec.commandNames),
    resourceRef,
    allowedChatModes: stringList(rec.allowedChatModes),
    createdAt: isoOrNull(rec.createdAt),
    revoked: rec.revoked === true
  };
}
function normalizeCommandGrants(raw) {
  return listOf(raw).map(normalizeCommandGrant).filter((row) => row !== null);
}
function normalizeApprover(raw) {
  const rec = record(raw);
  if (!rec) return null;
  const status = str(rec.status);
  if (status !== "pending" && status !== "approved" && status !== "rejected") return null;
  return {
    userId: str(rec.userId) ?? void 0,
    teamId: str(rec.teamId) ?? void 0,
    status,
    verificationType: verification(rec.verificationType) ?? "acknowledge"
  };
}
var GATE_KINDS = [
  "first_contact",
  "new_conversation",
  "outbound_message",
  "tool_call",
  "supervisor_join",
  "conversation_access"
];
function gateKind(value) {
  return typeof value === "string" && GATE_KINDS.includes(value) ? value : null;
}
function normalizeAiApproval(raw, userId) {
  const rec = record(raw);
  if (!rec) return null;
  const approvalId = str(rec.approvalId) ?? str(rec._id);
  if (!approvalId) return null;
  const approvers = Array.isArray(rec.approvers) ? rec.approvers.map(normalizeApprover).filter((row) => row !== null) : [];
  const mine = userId ? approvers.find((row) => row.userId === userId) : void 0;
  const status = str(rec.status);
  const normalizedStatus = status === "approved" || status === "rejected" || status === "cancelled" || status === "expired" ? status : "pending";
  const params = record(rec.commandParameters);
  return {
    approvalId,
    orgId: str(rec.orgId),
    virtualEmployeeId: str(rec.virtualEmployeeId) ?? "",
    conversationId: str(rec.conversationId) ?? "",
    commandName: str(rec.commandName) ?? "AI action",
    commandParameters: params ?? {},
    context: str(rec.context) ?? "",
    status: normalizedStatus,
    approvers,
    requiredApprovals: Number.isFinite(rec.requiredApprovals) ? Number(rec.requiredApprovals) : 1,
    approvedCount: approvers.filter((row) => row.status === "approved").length,
    approvalType: verification(rec.approvalType) ?? "acknowledge",
    gateKind: gateKind(rec.gateKind),
    contactKey: str(rec.contactKey),
    channel: str(rec.channel),
    preview: str(rec.preview),
    comment: str(rec.comment),
    createdAt: isoOrNull(rec.createdAt),
    expiresAt: isoOrNull(rec.expiresAt),
    myVerificationType: mine?.verificationType ?? null,
    canDecide: Boolean(mine)
  };
}
function normalizeAiApprovals(raw, userId) {
  return listOf(raw).map((row) => normalizeAiApproval(row, userId)).filter((row) => row !== null);
}
function normalizeAuthMethods(raw) {
  const list = Array.isArray(raw) ? raw : Array.isArray(record(raw)?.methods) ? record(raw)?.methods : [];
  const out = [];
  for (const entry of list) {
    const rec = record(entry);
    if (!rec) continue;
    const id = str(rec.id) ?? str(rec.method) ?? str(rec.type);
    if (!id) continue;
    out.push({
      id,
      label: str(rec.label) ?? str(rec.name) ?? id,
      kind: str(rec.kind) ?? str(rec.type)
    });
  }
  return out;
}

// src/verification.ts
function requiredVerification(approval) {
  return approval.myVerificationType || approval.approvalType || "acknowledge";
}
function needsProof(verification2) {
  return verification2 === "knowledge" || verification2 === "2fa";
}
function isVerificationComplete(verification2, input) {
  if (verification2 === "acknowledge") return true;
  if (verification2 === "knowledge") return Boolean(input?.password && input.password.trim());
  return Boolean(input?.twoFactorCode && input.twoFactorCode.trim());
}

// src/client.ts
var APPROVAL_COMMANDS = {
  ELEVATIONS_LIST_PENDING: "anx.ai-agents.elevations.list-pending",
  ELEVATIONS_APPROVE: "anx.ai-agents.elevations.approve",
  ELEVATIONS_REVOKE: "anx.ai-agents.elevations.revoke",
  APPROVALS_LIST: "anx.ai-agents.approvals.list",
  APPROVALS_APPROVE: "anx.ai-agents.approvals.approve",
  APPROVALS_REJECT: "anx.ai-agents.approvals.reject",
  GRANTS_LIST: "anx.ai-agents.command-grants.list",
  GRANTS_REVOKE: "anx.ai-agents.command-grants.revoke",
  AUTH_METHODS_LIST: "anx.security.auth.list-methods"
};
function createApprovalsClient(input) {
  const call = input.command;
  return {
    async list(options = {}) {
      const userId = options.userId ?? input.userId ?? null;
      const limit = options.limit ?? 100;
      const includeGrants = options.includeGrants !== false && Boolean(options.orgId);
      const [elevationsRaw, approvalsRaw, grantsRaw] = await Promise.all([
        call(APPROVAL_COMMANDS.ELEVATIONS_LIST_PENDING, { limit }),
        call(APPROVAL_COMMANDS.APPROVALS_LIST, { status: "pending" }),
        includeGrants ? call(APPROVAL_COMMANDS.GRANTS_LIST, { orgId: options.orgId }) : Promise.resolve([])
      ]);
      return {
        elevations: normalizePendingElevations(elevationsRaw),
        approvals: normalizeAiApprovals(approvalsRaw, userId),
        grants: normalizeCommandGrants(grantsRaw)
      };
    },
    async approveElevation(elevationId) {
      return call(APPROVAL_COMMANDS.ELEVATIONS_APPROVE, { elevationId });
    },
    async revokeElevation(elevationId) {
      return call(APPROVAL_COMMANDS.ELEVATIONS_REVOKE, { elevationId });
    },
    async approveApproval(approvalId, verification2) {
      return call(APPROVAL_COMMANDS.APPROVALS_APPROVE, {
        approvalId,
        ...verification2?.verificationType ? { verificationType: verification2.verificationType } : {},
        ...verification2?.password ? { password: verification2.password } : {},
        ...verification2?.twoFactorCode ? { twoFactorCode: verification2.twoFactorCode } : {},
        ...verification2?.twoFactorMethod ? { twoFactorMethod: verification2.twoFactorMethod } : {}
      });
    },
    async rejectApproval(approvalId, comment) {
      return call(APPROVAL_COMMANDS.APPROVALS_REJECT, {
        approvalId,
        ...comment && comment.trim() ? { comment: comment.trim() } : {}
      });
    },
    async revokeGrant(grantId) {
      return call(APPROVAL_COMMANDS.GRANTS_REVOKE, { grantId });
    },
    async listAuthMethods() {
      return normalizeAuthMethods(await call(APPROVAL_COMMANDS.AUTH_METHODS_LIST, {}));
    }
  };
}

exports.APPROVAL_COMMANDS = APPROVAL_COMMANDS;
exports.createApprovalsClient = createApprovalsClient;
exports.isVerificationComplete = isVerificationComplete;
exports.needsProof = needsProof;
exports.normalizeAiApproval = normalizeAiApproval;
exports.normalizeAiApprovals = normalizeAiApprovals;
exports.normalizeAuthMethods = normalizeAuthMethods;
exports.normalizeCommandGrant = normalizeCommandGrant;
exports.normalizeCommandGrants = normalizeCommandGrants;
exports.normalizePendingElevation = normalizePendingElevation;
exports.normalizePendingElevations = normalizePendingElevations;
exports.requiredVerification = requiredVerification;
