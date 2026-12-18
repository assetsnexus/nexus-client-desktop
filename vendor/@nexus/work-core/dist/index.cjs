"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  BOARD_STATUSES: () => BOARD_STATUSES,
  DEFAULT_STATUS_TRANSITIONS: () => DEFAULT_STATUS_TRANSITIONS,
  DRAFT_TRANSITIONS: () => DRAFT_TRANSITIONS,
  WORK_TASK_STATUSES: () => WORK_TASK_STATUSES,
  agentRoleLabel: () => agentRoleLabel,
  agentRoleTone: () => agentRoleTone,
  automationStatusLabel: () => automationStatusLabel,
  automationStatusTone: () => automationStatusTone,
  buildGanttRows: () => buildGanttRows,
  buildReviewQueue: () => buildReviewQueue,
  buildTrashView: () => buildTrashView,
  buildWorkRow: () => buildWorkRow,
  canDraftTransition: () => canDraftTransition,
  canManage: () => canManage,
  canPurge: () => canPurge,
  canRestore: () => canRestore,
  canSeeRow: () => canSeeRow,
  canSubmitDirectly: () => canSubmitDirectly,
  canTransition: () => canTransition,
  canWrite: () => canWrite,
  compareRank: () => compareRank,
  draftStatusLabel: () => draftStatusLabel,
  dropRow: () => dropRow,
  dropRowToPhase: () => dropRowToPhase,
  editorRefBadge: () => editorRefBadge,
  editorRefLabel: () => editorRefLabel,
  federationBadge: () => federationBadge,
  filterVisibleThreads: () => filterVisibleThreads,
  ganttToCsv: () => ganttToCsv,
  groupByPhase: () => groupByPhase,
  groupByStatus: () => groupByStatus,
  identityKind: () => identityKind,
  identityLabel: () => identityLabel,
  isAiGenerated: () => isAiGenerated,
  isAutomationPaused: () => isAutomationPaused,
  isDeleted: () => isDeleted,
  isDraftApplicable: () => isDraftApplicable,
  isDraftEditable: () => isDraftEditable,
  isDraftReviewable: () => isDraftReviewable,
  isFederatedShare: () => isFederatedShare,
  isPendingFederation: () => isPendingFederation,
  isTerminalStatus: () => isTerminalStatus,
  needsReview: () => needsReview,
  nextCeremony: () => nextCeremony,
  priorityLabel: () => priorityLabel,
  provenanceBadge: () => provenanceBadge,
  rankBetween: () => rankBetween,
  resolveAssignmentMode: () => resolveAssignmentMode,
  rightsLabel: () => rightsLabel,
  shareTargetLabel: () => shareTargetLabel,
  shareTargetOptions: () => shareTargetOptions,
  statusLabel: () => statusLabel,
  threadTargetLabel: () => threadTargetLabel,
  threadTargetOptions: () => threadTargetOptions,
  trashSummary: () => trashSummary,
  validateScrumConfig: () => validateScrumConfig
});
module.exports = __toCommonJS(index_exports);

// src/identity.ts
function identityKind(actor) {
  if (!actor.orgId) return "individual";
  return actor.isOrgAdmin === true ? "org_admin" : "org_member";
}
function canManage(actor) {
  return actor.isOrgAdmin === true || actor.isOwner === true;
}
function identityLabel(actor, orgName) {
  const kind = identityKind(actor);
  if (kind === "individual") return "Private";
  return orgName?.trim() || "Organisation";
}

// src/soft-delete.ts
function isDeleted(row) {
  return row.deletedAt != null;
}
function canRestore(row, actor) {
  if (!isDeleted(row)) return false;
  if (canManage(actor)) return true;
  return !!actor.userId && (row.createdByUserId === actor.userId || row.assignedUserId === actor.userId);
}
function canPurge(row, actor) {
  return isDeleted(row) && canManage(actor);
}
function trashSummary(rows, actor) {
  const deleted = rows.filter(isDeleted);
  return {
    total: deleted.length,
    restorable: deleted.filter((r) => canRestore(r, actor)).length,
    purgeable: deleted.filter((r) => canPurge(r, actor)).length
  };
}

// src/visibility.ts
function canSeeRow(row, actor) {
  if (row.ownerScope === "personal") {
    return !actor.orgId && !!actor.userId && row.userId === actor.userId;
  }
  if (row.orgId && actor.orgId && row.orgId === actor.orgId) {
    if (row.visibility === "self" || row.visibility === "as_task") {
      return !!actor.userId && (row.createdByUserId === actor.userId || row.assignedUserId === actor.userId);
    }
    return true;
  }
  return row.visibility === "shared_orgs" || row.visibility === "public";
}

// src/view-model.ts
var STATUS_LABELS = {
  open: "Open",
  in_progress: "In progress",
  blocked: "Blocked",
  done: "Done",
  cancelled: "Cancelled",
  active: "Active",
  archived: "Archived"
};
var PRIORITY_LABELS = {
  low: "Low",
  normal: "Normal",
  high: "High",
  urgent: "Urgent"
};
function statusLabel(status) {
  const key = String(status || "open").toLowerCase();
  return STATUS_LABELS[key] || key;
}
function priorityLabel(priority) {
  const key = String(priority || "normal").toLowerCase();
  return PRIORITY_LABELS[key] || key;
}
function buildWorkRow(row, actor, orgName) {
  return {
    id: row.id,
    label: row.title || row.name || row.id,
    status: row.status || "open",
    statusLabel: statusLabel(row.status),
    priority: row.priority || "normal",
    priorityLabel: priorityLabel(row.priority),
    identityBadge: identityLabel(actor, orgName),
    isDeleted: isDeleted(row),
    canRestore: canRestore(row, actor),
    canPurge: canPurge(row, actor)
  };
}
function buildTrashView(rows, actor, orgName) {
  const deleted = rows.filter(isDeleted);
  return {
    items: deleted.map((r) => buildWorkRow(r, actor, orgName)),
    summary: trashSummary(rows, actor)
  };
}

// src/status.ts
var WORK_TASK_STATUSES = [
  "open",
  "in_progress",
  "blocked",
  "done",
  "cancelled"
];
var DEFAULT_STATUS_TRANSITIONS = {
  open: ["in_progress", "blocked", "done", "cancelled"],
  in_progress: ["open", "blocked", "done", "cancelled"],
  blocked: ["open", "in_progress", "done", "cancelled"],
  done: ["open"],
  cancelled: ["open"]
};
function canTransition(from, to, transitions = DEFAULT_STATUS_TRANSITIONS) {
  if (from === to) return true;
  const allowed = transitions[from];
  return Array.isArray(allowed) && allowed.includes(to);
}
function isTerminalStatus(status) {
  return status === "done" || status === "cancelled";
}

// src/rank.ts
var DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz";
var MID = DIGITS[Math.floor(DIGITS.length / 2)];
function compareRank(a, b) {
  const ra = a || "";
  const rb = b || "";
  if (ra === rb) return 0;
  return ra < rb ? -1 : 1;
}
function rankBetween(prev, next) {
  const p = prev || "";
  const n = next || "";
  if (!p && !n) return MID;
  if (!p) {
    const idx = DIGITS.indexOf(n[0]);
    if (idx > 0) return DIGITS[Math.floor(idx / 2)];
    return n + "0";
  }
  if (!n) return p + MID;
  let i = 0;
  while (i < p.length && i < n.length && p[i] === n[i]) i++;
  const pIdx = i < p.length ? DIGITS.indexOf(p[i]) : -1;
  const nIdx = i < n.length ? DIGITS.indexOf(n[i]) : DIGITS.length;
  if (nIdx - pIdx > 1) {
    return p.slice(0, i) + DIGITS[Math.floor((pIdx + nIdx) / 2)];
  }
  return p + MID;
}

// src/board.ts
var BOARD_STATUSES = ["open", "in_progress", "blocked", "done", "cancelled"];
function groupByStatus(tasks, statuses = BOARD_STATUSES) {
  const columns = {};
  for (const s of statuses) columns[s] = [];
  for (const t of tasks || []) {
    const s = statuses.includes(t.status || "") ? t.status : statuses[0];
    columns[s].push(t);
  }
  for (const s of statuses) {
    columns[s].sort((a, b) => {
      const ra = a.rank || "";
      const rb = b.rank || "";
      if (ra !== rb) return ra < rb ? -1 : 1;
      return String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
    });
  }
  return columns;
}
function dropRow(task, status, index, columnTasks) {
  const prev = index > 0 ? columnTasks[index - 1]?.rank : void 0;
  const next = columnTasks[index]?.rank;
  return {
    taskId: task.id,
    status,
    rank: rankBetween(prev, next),
    expectedRevision: task.revision
  };
}
function groupByPhase(tasks, phases) {
  const sorted = [...phases || []].sort((a, b) => {
    const oa = a.order || "";
    const ob = b.order || "";
    return oa < ob ? -1 : oa > ob ? 1 : 0;
  });
  const byPhase = /* @__PURE__ */ new Map();
  for (const p of sorted) byPhase.set(p.id, []);
  const unassigned = [];
  for (const t of tasks || []) {
    if (t.phaseId && byPhase.has(t.phaseId)) byPhase.get(t.phaseId).push(t);
    else unassigned.push(t);
  }
  const sortColumn = (list) => list.sort((a, b) => {
    const ra = a.rank || "";
    const rb = b.rank || "";
    if (ra !== rb) return ra < rb ? -1 : 1;
    return String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
  });
  for (const list of byPhase.values()) sortColumn(list);
  sortColumn(unassigned);
  return {
    phases: sorted.map((p) => ({ id: p.id, name: p.name, tasks: byPhase.get(p.id) || [] })),
    unassigned
  };
}
function dropRowToPhase(task, phaseId, index, columnTasks) {
  const prev = index > 0 ? columnTasks[index - 1]?.rank : void 0;
  const next = columnTasks[index]?.rank;
  return {
    taskId: task.id,
    phaseId,
    rank: rankBetween(prev, next),
    expectedRevision: task.revision
  };
}

// src/gantt.ts
function toDate(v) {
  if (v == null) return null;
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}
function span(start, end) {
  if (!start || !end) return null;
  return start.getTime() <= end.getTime() ? { start, end } : { start: end, end: start };
}
function buildGanttRows(tasks, opts) {
  const phaseById = /* @__PURE__ */ new Map();
  for (const p of opts?.phases || []) phaseById.set(p.id, p);
  const baselineByTask = /* @__PURE__ */ new Map();
  for (const e of opts?.baseline?.entries || []) baselineByTask.set(e.taskId, e);
  const depByTask = /* @__PURE__ */ new Map();
  const taskIds = new Set((tasks || []).map((t) => t.id));
  for (const d of opts?.dependencies || []) {
    if (!taskIds.has(d.from) || !taskIds.has(d.to)) continue;
    const list = depByTask.get(d.from) || [];
    list.push({ from: d.from, to: d.to, kind: d.kind });
    depByTask.set(d.from, list);
  }
  let min = null;
  let max = null;
  const bump = (d) => {
    if (!d) return;
    if (!min || d.getTime() < min.getTime()) min = d;
    if (!max || d.getTime() > max.getTime()) max = d;
  };
  const rows = (tasks || []).map((t) => {
    const planned = span(toDate(t.startDate), toDate(t.dueDate));
    const actual = span(toDate(t.createdAt), toDate(t.completedAt) ?? toDate(t.updatedAt));
    const base = baselineByTask.get(t.id);
    const baseline = base ? span(toDate(base.startDate), toDate(base.dueDate)) : null;
    const phase = t.phaseId ? phaseById.get(t.phaseId) : void 0;
    const milestones = (opts?.milestones || []).filter((m) => {
      const d = toDate(m.dueDate);
      return d && planned && d.getTime() >= planned.start.getTime() && d.getTime() <= planned.end.getTime();
    }).map((m) => ({ id: m.id, name: m.name, date: toDate(m.dueDate) }));
    for (const s of [planned, actual, baseline]) {
      if (s) {
        bump(s.start);
        bump(s.end);
      }
    }
    return {
      id: t.id,
      title: t.title,
      phaseId: t.phaseId ?? null,
      phaseName: phase ? phase.name : null,
      planned,
      actual,
      baseline,
      status: t.status,
      priority: t.priority,
      assignee: t.assignedAiEmployeeId || t.assignedUserId,
      milestones,
      dependencies: depByTask.get(t.id) || []
    };
  });
  const phases = [...opts?.phases || []].sort((a, b) => {
    const oa = a.order || "";
    const ob = b.order || "";
    return oa < ob ? -1 : oa > ob ? 1 : 0;
  }).map((p) => ({ id: p.id, name: p.name }));
  return { rows, range: min && max ? { start: min, end: max } : null, phases };
}
function isoDay(d) {
  return d ? d.toISOString().slice(0, 10) : "";
}
function csvCell(v) {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
function ganttToCsv(model) {
  const header = [
    "id",
    "title",
    "phase",
    "plannedStart",
    "plannedEnd",
    "actualStart",
    "actualEnd",
    "baselineStart",
    "baselineEnd",
    "status",
    "priority",
    "assignee"
  ];
  const rows = model.rows.map((r) => [
    r.id,
    r.title,
    r.phaseName || "",
    isoDay(r.planned?.start),
    isoDay(r.planned?.end),
    isoDay(r.actual?.start),
    isoDay(r.actual?.end),
    isoDay(r.baseline?.start),
    isoDay(r.baseline?.end),
    r.status || "",
    r.priority || "",
    r.assignee || ""
  ]);
  return [header, ...rows].map((row) => row.map((c) => csvCell(String(c))).join(",")).join("\n");
}

// src/automation.ts
function resolveAssignmentMode(mode) {
  return mode === "follow" || mode === "assignee" ? mode : "assignment";
}
function isAutomationPaused(automation) {
  return automation?.paused === true;
}
function validateScrumConfig(config) {
  const errors = [];
  for (const c of config?.ceremonies || []) {
    if (c.hour != null && (c.hour < 0 || c.hour > 23)) {
      errors.push("ceremony hour must be between 0 and 23");
    }
    if (c.kind === "weekly" && c.dayOfWeek != null && (c.dayOfWeek < 0 || c.dayOfWeek > 6)) {
      errors.push("ceremony dayOfWeek must be between 0 and 6");
    }
  }
  if (config?.updateDeadlineHours != null && config.updateDeadlineHours <= 0) {
    errors.push("updateDeadlineHours must be positive");
  }
  return errors;
}
function nextCeremony(config, now = /* @__PURE__ */ new Date()) {
  let best = null;
  for (const c of config?.ceremonies || []) {
    if (c.kind === "custom") continue;
    const hour = c.hour ?? 9;
    const candidate = new Date(now);
    candidate.setUTCMinutes(0, 0, 0);
    candidate.setUTCHours(hour);
    if (c.kind === "daily") {
      if (candidate.getTime() <= now.getTime()) candidate.setUTCDate(candidate.getUTCDate() + 1);
    } else {
      const targetDay = c.dayOfWeek ?? 1;
      let delta = (targetDay - candidate.getUTCDay() + 7) % 7;
      if (delta === 0 && candidate.getTime() <= now.getTime()) delta = 7;
      candidate.setUTCDate(candidate.getUTCDate() + delta);
    }
    if (!best || candidate.getTime() < best.getTime()) best = candidate;
  }
  return best;
}
function automationStatusLabel(input) {
  if (input?.status === "archived") return "Archived";
  if (input?.paused === true || input?.status === "paused") return "Paused";
  return "Active";
}
function automationStatusTone(input) {
  if (input?.status === "archived") return "neutral";
  if (input?.paused === true || input?.status === "paused") return "warning";
  return "success";
}

// src/role.ts
var ROLE_LABELS = {
  project_manager: "Project manager",
  scrum_master: "Scrum master",
  contributor: "Contributor",
  reviewer: "Reviewer",
  watcher: "Watcher",
  follow: "Follower",
  assignee: "Default assignee",
  assignment: "Assignment"
};
var ROLE_TONES = {
  project_manager: "primary",
  scrum_master: "info",
  reviewer: "warning",
  watcher: "neutral",
  contributor: "neutral"
};
function humanize(id) {
  return id.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim();
}
function agentRoleLabel(input) {
  if (!input) return "Assignment";
  const custom = input.customRole?.title?.trim();
  if (custom) return custom;
  const key = (input.role || input.templateId || input.mode || "assignment").trim();
  return ROLE_LABELS[key] || humanize(key);
}
function agentRoleTone(input) {
  const key = (input?.role || input?.templateId || input?.mode || "").trim();
  return ROLE_TONES[key] || "neutral";
}

// src/draft.ts
var DRAFT_TRANSITIONS = {
  draft: ["review_pending", "discarded"],
  review_pending: ["approved", "discarded"],
  approved: ["applied", "discarded"],
  applied: [],
  discarded: [],
  deprecated: []
};
function canDraftTransition(from, to) {
  if (from === to) return true;
  return (DRAFT_TRANSITIONS[from] || []).includes(to);
}
function isDraftEditable(status) {
  return status === "draft";
}
function isDraftReviewable(status) {
  return status === "review_pending";
}
function isDraftApplicable(status) {
  return status === "approved";
}
var DRAFT_STATUS_LABELS = {
  draft: "Draft",
  review_pending: "Awaiting review",
  approved: "Approved",
  applied: "Applied",
  discarded: "Discarded",
  deprecated: "Deprecated"
};
function draftStatusLabel(status) {
  return DRAFT_STATUS_LABELS[status] || status;
}
function buildReviewQueue(drafts) {
  return drafts.filter((d) => d.status === "review_pending").sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""))).map((d) => ({
    id: d.id,
    targetKind: d.targetKind,
    targetId: d.targetId,
    authorLabel: d.authorLabel || "Agent",
    statusLabel: draftStatusLabel(d.status),
    updatedAt: d.updatedAt
  }));
}

// src/editor-ref.ts
var KIND_LABELS = {
  user: "Member",
  org_member: "Member",
  org_automation: "Automation",
  headless_agent: "Agent",
  agent: "Agent",
  app: "App"
};
function editorRefLabel(ref) {
  if (!ref) return "Unknown";
  const base = ref.displayName?.trim() || KIND_LABELS[ref.kind] || "Unknown";
  if ((ref.kind === "agent" || ref.kind === "headless_agent") && ref.onBehalfOfLabel) {
    return `${base} (on behalf of ${ref.onBehalfOfLabel})`;
  }
  return base;
}
function editorRefBadge(ref) {
  const label = editorRefLabel(ref);
  if (!ref) return { label, tone: "neutral" };
  if (ref.kind === "agent" || ref.kind === "headless_agent") return { label, tone: "agent" };
  if (ref.kind === "org_automation") return { label, tone: "automation" };
  if (ref.kind === "app") return { label, tone: "app" };
  return { label, tone: "neutral" };
}

// src/provenance.ts
function isAiGenerated(p) {
  return !!p?.aiGenerated;
}
function needsReview(p) {
  return !!p?.aiGenerated && p.reviewState === "unreviewed";
}
function provenanceBadge(p) {
  if (!p?.aiGenerated) return null;
  if (p.reviewState === "flagged") return { label: "AI \xB7 flagged", tone: "danger" };
  if (p.reviewState === "reviewed") return { label: "AI \xB7 reviewed", tone: "success" };
  if (p.autonomous) return { label: "AI \xB7 autonomous", tone: "warning" };
  return { label: "AI-assisted", tone: "info" };
}

// src/assignment.ts
var RIGHTS_LABELS = {
  read_only: "Read only",
  draft: "Draft only (needs approval)",
  submit: "Can submit directly"
};
function rightsLabel(rights) {
  return RIGHTS_LABELS[rights] || rights;
}
function canWrite(rights) {
  return rights === "draft" || rights === "submit";
}
function canSubmitDirectly(rights) {
  return rights === "submit";
}
function threadTargetOptions() {
  return [
    { value: "default", label: "Default notification channel" },
    { value: "latest_conversation_with_me", label: "Latest conversation with me" }
  ];
}
function threadTargetLabel(target) {
  if (!target || target.kind === "default") return "Default notification channel";
  if (target.kind === "latest_conversation_with_me") return "Latest conversation with me";
  return "Specific conversation";
}
function filterVisibleThreads(threads, visibleConversationIds) {
  if (!visibleConversationIds) return threads;
  const allowed = new Set(visibleConversationIds);
  return threads.filter((t) => allowed.has(t.id));
}

// src/share.ts
function isFederatedShare(share) {
  return Boolean(share?.target?.regionId);
}
function isPendingFederation(share) {
  return isFederatedShare(share) && !share?.acceptedAt;
}
function shareTargetLabel(share) {
  const t = share?.target || {};
  const kind = t.kind || "target";
  const id = t.orgId || t.userId || t.teamId || t.aiEmployeeId || t.assetId || t.assetAgentKey || "";
  const base = id ? `${kind} ${id}` : kind;
  return isFederatedShare(share) ? `${base} \xB7 region ${t.regionId}` : base;
}
function federationBadge(share) {
  if (!isFederatedShare(share)) return null;
  return isPendingFederation(share) ? "Federated \xB7 pending" : "Federated";
}
function shareTargetOptions() {
  return [
    { value: "org", label: "Organisation" },
    { value: "user", label: "User" },
    { value: "team", label: "Team" },
    { value: "agent", label: "Agent" },
    { value: "asset_agent", label: "Asset agent" }
  ];
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  BOARD_STATUSES,
  DEFAULT_STATUS_TRANSITIONS,
  DRAFT_TRANSITIONS,
  WORK_TASK_STATUSES,
  agentRoleLabel,
  agentRoleTone,
  automationStatusLabel,
  automationStatusTone,
  buildGanttRows,
  buildReviewQueue,
  buildTrashView,
  buildWorkRow,
  canDraftTransition,
  canManage,
  canPurge,
  canRestore,
  canSeeRow,
  canSubmitDirectly,
  canTransition,
  canWrite,
  compareRank,
  draftStatusLabel,
  dropRow,
  dropRowToPhase,
  editorRefBadge,
  editorRefLabel,
  federationBadge,
  filterVisibleThreads,
  ganttToCsv,
  groupByPhase,
  groupByStatus,
  identityKind,
  identityLabel,
  isAiGenerated,
  isAutomationPaused,
  isDeleted,
  isDraftApplicable,
  isDraftEditable,
  isDraftReviewable,
  isFederatedShare,
  isPendingFederation,
  isTerminalStatus,
  needsReview,
  nextCeremony,
  priorityLabel,
  provenanceBadge,
  rankBetween,
  resolveAssignmentMode,
  rightsLabel,
  shareTargetLabel,
  shareTargetOptions,
  statusLabel,
  threadTargetLabel,
  threadTargetOptions,
  trashSummary,
  validateScrumConfig
});
