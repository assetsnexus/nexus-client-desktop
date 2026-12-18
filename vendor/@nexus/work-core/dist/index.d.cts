/**
 * Identity-aware work helpers.
 *
 * A work surface is used by three kinds of caller: an individual (personal
 * scope), an org member, and an org admin. The backend is the authority; these
 * helpers let the UI show the right affordances without guessing.
 */
type WorkIdentityKind = 'individual' | 'org_member' | 'org_admin';
interface WorkActor {
    userId?: string;
    orgId?: string;
    /** True when the caller holds an org-admin role (or owns the org). */
    isOrgAdmin?: boolean;
    /** True when the caller owns the personal scope. */
    isOwner?: boolean;
}
declare function identityKind(actor: WorkActor): WorkIdentityKind;
/** Admins and owners may manage (purge, share, assign) any row in scope. */
declare function canManage(actor: WorkActor): boolean;
/** A short label for the identity badge (never a raw id). */
declare function identityLabel(actor: WorkActor, orgName?: string): string;

/**
 * Soft delete / trash helpers.
 *
 * `anx.tasks.delete` soft-deletes; a row stays in the trash for a retention
 * window, then the retention cron hard-deletes it. These helpers decide what
 * the UI may offer for a trashed row.
 */

interface SoftDeletable {
    deletedAt?: Date | string | null;
    createdByUserId?: string;
    assignedUserId?: string;
}
declare function isDeleted(row: SoftDeletable): boolean;
/** Restore is allowed for an admin/owner, or the author/assignee. */
declare function canRestore(row: SoftDeletable, actor: WorkActor): boolean;
/** Hard delete is admin/owner only, and only for an already-trashed row. */
declare function canPurge(row: SoftDeletable, actor: WorkActor): boolean;
interface TrashSummary {
    total: number;
    restorable: number;
    purgeable: number;
}
declare function trashSummary(rows: SoftDeletable[], actor: WorkActor): TrashSummary;

/**
 * Visibility helpers (client-side preview only; the backend is the authority).
 *
 * Mirrors the server rule: a personal row is visible only to its owner; an org
 * row is visible to org members, except `self`/`as_task` rows which are limited
 * to the author and assignee. Shared/public rows are visible once the server
 * has resolved the share.
 */

type WorkVisibility = 'self' | 'as_task' | 'org_internal' | 'shared_orgs' | 'public';
interface VisibleRow {
    ownerScope?: 'personal' | 'org';
    userId?: string;
    orgId?: string;
    visibility?: WorkVisibility;
    createdByUserId?: string;
    assignedUserId?: string;
}
declare function canSeeRow(row: VisibleRow, actor: WorkActor): boolean;

/**
 * View-model helpers for the work UI.
 *
 * Pure shaping so the portal, the Nexus app and the desktop app render the same
 * rows and the same affordances. The backend is the authority; these helpers
 * only decide what to show.
 */

declare function statusLabel(status: string | undefined): string;
declare function priorityLabel(priority: string | undefined): string;
interface WorkRowLike extends SoftDeletable {
    id: string;
    title?: string;
    name?: string;
    status?: string;
    priority?: string;
}
interface WorkRow {
    id: string;
    label: string;
    status: string;
    statusLabel: string;
    priority: string;
    priorityLabel: string;
    identityBadge: string;
    isDeleted: boolean;
    canRestore: boolean;
    canPurge: boolean;
}
declare function buildWorkRow(row: WorkRowLike, actor: WorkActor, orgName?: string): WorkRow;
interface WorkTrashView {
    items: WorkRow[];
    summary: {
        total: number;
        restorable: number;
        purgeable: number;
    };
}
/** Trash view: only deleted rows, with the caller's restore/purge affordances. */
declare function buildTrashView(rows: WorkRowLike[], actor: WorkActor, orgName?: string): WorkTrashView;

/**
 * Task status transitions (client-side preview only; the backend is the
 * authority). Mirrors the default workflow a project uses when it has no custom
 * `statusSet`/`transitions`.
 */
type WorkTaskStatus = 'open' | 'in_progress' | 'blocked' | 'done' | 'cancelled';
declare const WORK_TASK_STATUSES: WorkTaskStatus[];
/**
 * Default allowed transitions. A project may override this with its own
 * `transitions` map; pass it as the third argument to `canTransition`.
 */
declare const DEFAULT_STATUS_TRANSITIONS: Record<WorkTaskStatus, WorkTaskStatus[]>;
declare function canTransition(from: WorkTaskStatus, to: WorkTaskStatus, transitions?: Record<string, string[]>): boolean;
/** Terminal statuses (a row is "closed" once it reaches one of these). */
declare function isTerminalStatus(status: WorkTaskStatus): boolean;

/**
 * Lexicographic rank ordering for board columns and manual task ordering.
 *
 * Ranks are opaque strings compared lexicographically. `rankBetween` produces a
 * string strictly between two neighbours so a card can be inserted without
 * renumbering the rest of the column.
 */
/** Compare two ranks lexicographically (empty sorts first). */
declare function compareRank(a?: string | null, b?: string | null): number;
/**
 * A rank strictly between `prev` and `next` (either may be empty). When the two
 * neighbours are adjacent at every position, `prev` is extended so the result
 * still sorts after it.
 */
declare function rankBetween(prev?: string | null, next?: string | null): string;

declare const BOARD_STATUSES: readonly ["open", "in_progress", "blocked", "done", "cancelled"];
interface BoardTaskLike {
    id: string;
    status?: string;
    rank?: string | null;
    createdAt?: Date | string;
}
/**
 * Group tasks into board columns by status, each column ordered by `rank` then
 * `createdAt`. A task with an unknown status falls into the first column.
 */
declare function groupByStatus<T extends BoardTaskLike>(tasks: T[], statuses?: readonly string[]): Record<string, T[]>;
interface BoardDropRow {
    taskId: string;
    status: string;
    rank: string;
    expectedRevision?: number;
}
/**
 * Build a bulk-update row for dropping `task` into `status` at `index` of the
 * target column (the column must already exclude the dragged task).
 */
declare function dropRow(task: {
    id: string;
    revision?: number;
}, status: string, index: number, columnTasks: Array<{
    rank?: string | null;
}>): BoardDropRow;
interface BoardPhaseLike {
    id: string;
    name: string;
    order?: string | null;
}
interface PhaseColumn<T> {
    id: string;
    name: string;
    tasks: T[];
}
/**
 * Group tasks into phase columns (ordered by phase `order`), each column ordered
 * by `rank` then `createdAt`. Tasks with no phase (or an unknown phase) go to
 * `unassigned`.
 */
declare function groupByPhase<T extends BoardTaskLike & {
    phaseId?: string | null;
}>(tasks: T[], phases: BoardPhaseLike[]): {
    phases: PhaseColumn<T>[];
    unassigned: T[];
};
interface PhaseDropRow {
    taskId: string;
    phaseId: string | null;
    rank: string;
    expectedRevision?: number;
}
/**
 * Build a bulk-update row for dropping `task` into `phaseId` at `index` of the
 * target phase column (the column must already exclude the dragged task).
 */
declare function dropRowToPhase(task: {
    id: string;
    revision?: number;
}, phaseId: string | null, index: number, columnTasks: Array<{
    rank?: string | null;
}>): PhaseDropRow;

/**
 * Gantt row computation (pure).
 *
 * Turns tasks + an optional baseline + milestones + phases + dependencies into
 * render-ready rows with planned / actual / baseline spans. The same rows drive
 * the chart and a generated report, so there is one computation and no drift.
 */
interface GanttTaskLike {
    id: string;
    title: string;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    createdAt?: Date | string | null;
    completedAt?: Date | string | null;
    updatedAt?: Date | string | null;
    status?: string;
    priority?: string;
    phaseId?: string | null;
    assignedUserId?: string;
    assignedAiEmployeeId?: string;
}
interface GanttBaselineLike {
    entries: Array<{
        taskId: string;
        startDate?: Date | string | null;
        dueDate?: Date | string | null;
    }>;
}
interface GanttMilestoneLike {
    id: string;
    name: string;
    dueDate?: Date | string | null;
}
interface GanttPhaseLike {
    id: string;
    name: string;
    order?: string | null;
}
interface GanttDependencyLike {
    from: string;
    to: string;
    kind: string;
}
interface GanttSpan {
    start: Date;
    end: Date;
}
interface GanttRow {
    id: string;
    title: string;
    phaseId: string | null;
    phaseName: string | null;
    planned: GanttSpan | null;
    actual: GanttSpan | null;
    baseline: GanttSpan | null;
    status?: string;
    priority?: string;
    assignee?: string;
    milestones: Array<{
        id: string;
        name: string;
        date: Date;
    }>;
    dependencies: Array<{
        from: string;
        to: string;
        kind: string;
    }>;
}
interface GanttModel {
    rows: GanttRow[];
    range: GanttSpan | null;
    phases: Array<{
        id: string;
        name: string;
    }>;
}
declare function buildGanttRows(tasks: GanttTaskLike[], opts?: {
    baseline?: GanttBaselineLike | null;
    milestones?: GanttMilestoneLike[];
    phases?: GanttPhaseLike[];
    dependencies?: GanttDependencyLike[];
}): GanttModel;
/**
 * Render a Gantt model as CSV (report generation). The same rows the chart
 * renders, so a report never drifts from the view.
 */
declare function ganttToCsv(model: GanttModel): string;

/**
 * Project automation helpers: assignment mode, scrum config validation, the
 * next ceremony time and the pause flag. Pure; the backend is the authority.
 */
type WorkAssignmentMode = 'follow' | 'assignment' | 'assignee';
/** Normalise an assignment mode; anything unknown falls back to `assignment`. */
declare function resolveAssignmentMode(mode?: string | null): WorkAssignmentMode;
interface WorkAutomationLike {
    paused?: boolean;
}
/** True when the project's agent automations are paused. */
declare function isAutomationPaused(automation?: WorkAutomationLike | null): boolean;
interface WorkCeremonyLike {
    kind: 'daily' | 'weekly' | 'custom';
    hour?: number;
    dayOfWeek?: number;
    expression?: string;
}
interface WorkScrumConfigLike {
    ceremonies?: WorkCeremonyLike[];
    updateDeadlineHours?: number;
    agentSelfInvite?: boolean;
    meetingProvider?: string;
}
/** Returns a list of human-readable validation errors (empty = valid). */
declare function validateScrumConfig(config?: WorkScrumConfigLike | null): string[];
/**
 * The soonest daily/weekly ceremony after `now` (UTC). `custom` ceremonies are
 * skipped (their expression is evaluated server-side).
 */
declare function nextCeremony(config?: WorkScrumConfigLike | null, now?: Date): Date | null;
type WorkAutomationStatusTone = 'success' | 'warning' | 'neutral';
interface WorkAutomationStatusLike {
    status?: 'active' | 'paused' | 'archived' | null;
    paused?: boolean;
}
/** A human label for an agent automation's status. */
declare function automationStatusLabel(input?: WorkAutomationStatusLike | null): string;
/** A coarse tone for the automation status badge. */
declare function automationStatusTone(input?: WorkAutomationStatusLike | null): WorkAutomationStatusTone;

/**
 * Agent-role badge helpers.
 *
 * An agent assigned to a project/task has a role (a system template, a custom
 * role, or a mode). The UI shows a human label and a tone; never a raw id.
 */
type WorkAgentRoleTone = 'primary' | 'info' | 'warning' | 'neutral';
interface WorkAgentRoleLike {
    role?: string | null;
    templateId?: string | null;
    mode?: 'follow' | 'assignment' | 'assignee' | null;
    customRole?: {
        title?: string | null;
    } | null;
}
/** A human label for the agent's role (custom title wins, then role/template/mode). */
declare function agentRoleLabel(input: WorkAgentRoleLike | null | undefined): string;
/** A coarse tone the UI maps to a colour. */
declare function agentRoleTone(input: WorkAgentRoleLike | null | undefined): WorkAgentRoleTone;

/**
 * Draft (floating revision) state machine and review-queue shaping.
 *
 * A draft is a proposed change to a task/project/milestone/comment. It is
 * visible only to its author (and, for a headless agent, the user it acted on
 * behalf of) until a human submits it for review. The backend enforces the
 * transitions; these helpers let the UI show the right actions.
 */
type WorkDraftStatus = 'draft' | 'review_pending' | 'approved' | 'applied' | 'discarded' | 'deprecated';
type WorkDraftTargetKind = 'task' | 'project' | 'milestone' | 'comment';
declare const DRAFT_TRANSITIONS: Record<WorkDraftStatus, WorkDraftStatus[]>;
declare function canDraftTransition(from: WorkDraftStatus, to: WorkDraftStatus): boolean;
/** A draft is editable while it is still a draft. */
declare function isDraftEditable(status: WorkDraftStatus): boolean;
/** A draft is reviewable while it is pending review. */
declare function isDraftReviewable(status: WorkDraftStatus): boolean;
/** A draft is applicable once approved. */
declare function isDraftApplicable(status: WorkDraftStatus): boolean;
declare function draftStatusLabel(status: WorkDraftStatus): string;
interface DraftLike {
    id: string;
    targetKind: WorkDraftTargetKind;
    targetId?: string;
    status: WorkDraftStatus;
    authorLabel?: string;
    updatedAt?: Date | string;
}
interface DraftReviewQueueItem {
    id: string;
    targetKind: WorkDraftTargetKind;
    targetId?: string;
    authorLabel: string;
    statusLabel: string;
    updatedAt?: Date | string;
}
/** Shape the reviewer's queue: only `review_pending` drafts, newest first. */
declare function buildReviewQueue(drafts: DraftLike[]): DraftReviewQueueItem[];

/**
 * Editor-ref formatting.
 *
 * An editor ref records who made a change: a human, an org member, an org
 * automation, a headless agent, an agent acting in a conversation, or a Nexus
 * app. The UI must always render a resolved label — never a raw id.
 */
type EditorActorKind = 'user' | 'org_member' | 'org_automation' | 'headless_agent' | 'agent' | 'app';
interface EditorRefLike {
    kind: EditorActorKind;
    /** Resolved label, never a raw id. */
    displayName?: string;
    /** Human the agent acted for. */
    onBehalfOfUserId?: string;
    /** Resolved label of the human the agent acted for, if known. */
    onBehalfOfLabel?: string;
    aiEmployeeId?: string;
    appClientId?: string;
}
/**
 * A human-readable label for an editor ref. Prefers the resolved
 * `displayName`; never falls back to an id.
 */
declare function editorRefLabel(ref: EditorRefLike | null | undefined): string;
interface EditorRefBadge {
    label: string;
    /** Coarse tone the UI maps to a colour. */
    tone: 'neutral' | 'agent' | 'automation' | 'app';
}
declare function editorRefBadge(ref: EditorRefLike | null | undefined): EditorRefBadge;

/**
 * Provenance badge helpers.
 *
 * `ContentProvenanceV2` records whether content was AI-generated, fully
 * autonomous, and whether a human reviewed it. The UI shows a badge so a reader
 * always knows the content's origin (EU AI Act Art. 50).
 */
type ContentReviewState = 'unreviewed' | 'reviewed' | 'flagged';
interface ProvenanceLike {
    aiGenerated: boolean;
    autonomous: boolean;
    reviewState: ContentReviewState;
}
interface ProvenanceBadge {
    label: string;
    tone: 'info' | 'warning' | 'success' | 'danger';
}
/** True when the content was produced by AI (badge required). */
declare function isAiGenerated(p: ProvenanceLike | null | undefined): boolean;
/** True when the content is AI-generated and has not been reviewed yet. */
declare function needsReview(p: ProvenanceLike | null | undefined): boolean;
/**
 * The provenance badge, or null for human-authored content (no badge). A
 * flagged row always wins over the autonomous/reviewed distinction.
 */
declare function provenanceBadge(p: ProvenanceLike | null | undefined): ProvenanceBadge | null;

/**
 * Agent-assignment helpers.
 *
 * When an agent is assigned to a task/project, the caller chooses a rights level
 * and where the agent is pinged. These helpers give the UI the labels and the
 * "visible to me" thread filter without guessing.
 */
type WorkAgentRights = 'read_only' | 'draft' | 'submit';
type WorkAgentThreadTarget = {
    kind: 'default';
} | {
    kind: 'latest_conversation_with_me';
} | {
    kind: 'conversation';
    conversationId: string;
};
declare function rightsLabel(rights: WorkAgentRights): string;
/** A `draft` or `submit` agent may write; `read_only` may not. */
declare function canWrite(rights: WorkAgentRights): boolean;
/** Only a `submit` agent may write without a human applying the change. */
declare function canSubmitDirectly(rights: WorkAgentRights): boolean;
interface ThreadTargetOption {
    value: string;
    label: string;
}
/** The thread-target choices shown in the assign dialog. */
declare function threadTargetOptions(): ThreadTargetOption[];
declare function threadTargetLabel(target: WorkAgentThreadTarget | null | undefined): string;
interface ThreadLike {
    id: string;
    title?: string;
}
/**
 * Filter the thread dropdown to threads the caller may see. An org member who is
 * not the agent admin only sees their own conversations with the agent.
 */
declare function filterVisibleThreads<T extends ThreadLike>(threads: T[], visibleConversationIds: string[] | null | undefined): T[];

/**
 * Share-target helpers.
 *
 * A share grants a target (org/user/team/agent/asset-agent) access to one work
 * object. When `target.regionId` is set the target lives on another region
 * (federation) and the share stays pending until that region accepts it.
 */
type WorkShareTargetKind = 'org' | 'user' | 'team' | 'agent' | 'asset_agent';
interface ShareTargetLike {
    kind: WorkShareTargetKind;
    /** Region that owns the target. Absent = this region. */
    regionId?: string;
    orgId?: string;
    userId?: string;
    teamId?: string;
    aiEmployeeId?: string;
    assetId?: string;
    assetAgentKey?: string;
}
interface ShareLike {
    target?: ShareTargetLike;
    acceptedAt?: Date | string | null;
}
/** True when the share targets an identity on another region (federation). */
declare function isFederatedShare(share: ShareLike | null | undefined): boolean;
/** True when a federated share has not yet been accepted by the target region. */
declare function isPendingFederation(share: ShareLike | null | undefined): boolean;
/**
 * Short, human label for a share target. Never renders a raw uuid: an
 * org/user/team/agent target shows its id only as a last resort, and a federated
 * target names the region.
 */
declare function shareTargetLabel(share: ShareLike | null | undefined): string;
/** Badge text for a share, or null when it is a plain local share. */
declare function federationBadge(share: ShareLike | null | undefined): string | null;
interface ShareTargetOption {
    value: WorkShareTargetKind;
    label: string;
}
/** The target kinds offered in the share dialog. */
declare function shareTargetOptions(): ShareTargetOption[];

export { BOARD_STATUSES, type BoardDropRow, type BoardPhaseLike, type BoardTaskLike, type ContentReviewState, DEFAULT_STATUS_TRANSITIONS, DRAFT_TRANSITIONS, type DraftLike, type DraftReviewQueueItem, type EditorActorKind, type EditorRefBadge, type EditorRefLike, type GanttBaselineLike, type GanttDependencyLike, type GanttMilestoneLike, type GanttModel, type GanttPhaseLike, type GanttRow, type GanttSpan, type GanttTaskLike, type PhaseColumn, type PhaseDropRow, type ProvenanceBadge, type ProvenanceLike, type ShareLike, type ShareTargetLike, type ShareTargetOption, type SoftDeletable, type ThreadLike, type ThreadTargetOption, type TrashSummary, type VisibleRow, WORK_TASK_STATUSES, type WorkActor, type WorkAgentRights, type WorkAgentRoleLike, type WorkAgentRoleTone, type WorkAgentThreadTarget, type WorkAssignmentMode, type WorkAutomationLike, type WorkAutomationStatusLike, type WorkAutomationStatusTone, type WorkCeremonyLike, type WorkDraftStatus, type WorkDraftTargetKind, type WorkIdentityKind, type WorkRow, type WorkRowLike, type WorkScrumConfigLike, type WorkShareTargetKind, type WorkTaskStatus, type WorkTrashView, type WorkVisibility, agentRoleLabel, agentRoleTone, automationStatusLabel, automationStatusTone, buildGanttRows, buildReviewQueue, buildTrashView, buildWorkRow, canDraftTransition, canManage, canPurge, canRestore, canSeeRow, canSubmitDirectly, canTransition, canWrite, compareRank, draftStatusLabel, dropRow, dropRowToPhase, editorRefBadge, editorRefLabel, federationBadge, filterVisibleThreads, ganttToCsv, groupByPhase, groupByStatus, identityKind, identityLabel, isAiGenerated, isAutomationPaused, isDeleted, isDraftApplicable, isDraftEditable, isDraftReviewable, isFederatedShare, isPendingFederation, isTerminalStatus, needsReview, nextCeremony, priorityLabel, provenanceBadge, rankBetween, resolveAssignmentMode, rightsLabel, shareTargetLabel, shareTargetOptions, statusLabel, threadTargetLabel, threadTargetOptions, trashSummary, validateScrumConfig };
