/**
 * AI permission-approval contract (shared between main, preload, and renderer).
 *
 * Mirrors the region's `anx.ai-agents.elevations.*` and
 * `anx.ai-agents.command-grants.*` surfaces:
 *
 *  - a **pending elevation** is a conversation-scoped request the elevation gate
 *    mints when an agent calls a command outside its default packs. It is
 *    approved (the agent may continue) or rejected/revoked.
 *  - a **command grant** is a permanent, not-conversation-scoped grant. It is
 *    shown distinctly (yellow) because it is not tied to one thread.
 *
 * Pure and Electron-free so the normalizers and the elevation-required detector
 * are unit-tested in isolation.
 */

export type ElevationStatus =
  | 'pending'
  | 'active'
  | 'revoked'
  | 'expired'
  | 'denied'
  | 'consumed'
  | (string & {});

export type PendingElevation = {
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
};

export type CommandGrantResourceRef = { type: string; id: string };

export type CommandGrant = {
  grantId: string;
  virtualEmployeeId: string;
  orgId: string | null;
  pack: string | null;
  commandNames: string[];
  resourceRef: CommandGrantResourceRef | null;
  allowedChatModes: string[];
  createdAt: string | null;
  revoked: boolean;
};

/** The elevation a denied agent command asked for. */
export type ElevationRequiredDetails = {
  elevationId: string | null;
  pack: string | null;
  commandNames: string[];
  reason: string | null;
};

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function str(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function stringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is string => typeof entry === 'string' && entry.trim().length > 0);
}

function isoOrNull(value: unknown): string | null {
  if (typeof value === 'string' && value.trim()) return value.trim();
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString();
  return null;
}

/** Project one region elevation row; malformed rows resolve null. */
export function normalizePendingElevation(raw: unknown): PendingElevation | null {
  const rec = record(raw);
  if (!rec) return null;
  const elevationId = str(rec.elevationId) ?? str(rec._id);
  if (!elevationId) return null;
  return {
    elevationId,
    conversationId: str(rec.conversationId) ?? '',
    virtualEmployeeId: str(rec.virtualEmployeeId) ?? '',
    orgId: str(rec.orgId),
    packs: stringList(rec.packs),
    commandNames: stringList(rec.commandNames),
    status: str(rec.status) ?? 'pending',
    reason: str(rec.reason),
    createdAt: isoOrNull(rec.createdAt),
    expiresAt: isoOrNull(rec.expiresAt),
  };
}

/**
 * Normalize a `list-pending` response. The region answers `{ items: [...] }`;
 * an already-unwrapped array is accepted too so the helper is reusable.
 */
export function normalizePendingElevations(raw: unknown): PendingElevation[] {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(record(raw)?.items)
      ? (record(raw)?.items as unknown[])
      : [];
  return list
    .map(normalizePendingElevation)
    .filter((row): row is PendingElevation => row !== null);
}

/** Project one region command-grant row; malformed rows resolve null. */
export function normalizeCommandGrant(raw: unknown): CommandGrant | null {
  const rec = record(raw);
  if (!rec) return null;
  const grantId = str(rec.grantId) ?? str(rec._id);
  if (!grantId) return null;
  const ref = record(rec.resourceRef);
  const refType = ref ? str(ref.type) : null;
  const refId = ref ? str(ref.id) : null;
  return {
    grantId,
    virtualEmployeeId: str(rec.virtualEmployeeId) ?? '',
    orgId: str(rec.orgId),
    pack: str(rec.pack),
    commandNames: stringList(rec.commandNames),
    resourceRef: refType && refId ? { type: refType, id: refId } : null,
    allowedChatModes: stringList(rec.allowedChatModes),
    createdAt: isoOrNull(rec.createdAt),
    revoked: rec.revoked === true,
  };
}

/** Normalize a `command-grants.list` response (array, or `{ items }`). */
export function normalizeCommandGrants(raw: unknown): CommandGrant[] {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(record(raw)?.items)
      ? (record(raw)?.items as unknown[])
      : [];
  return list
    .map(normalizeCommandGrant)
    .filter((row): row is CommandGrant => row !== null);
}

/** One-line headline for a pending elevation card. */
export function elevationHeadline(
  elevation: Pick<PendingElevation, 'commandNames' | 'packs'>,
): string {
  const command = elevation.commandNames[0];
  if (command) return command;
  const pack = elevation.packs[0];
  return pack ? `pack:${pack}` : 'Command approval';
}

/** One-line headline for a permanent grant row. */
export function grantHeadline(
  grant: Pick<CommandGrant, 'pack' | 'commandNames' | 'resourceRef'>,
): string {
  const parts: string[] = [];
  if (grant.pack) parts.push(grant.pack);
  if (grant.commandNames.length) parts.push(grant.commandNames.join(', '));
  if (grant.resourceRef) parts.push(`${grant.resourceRef.type}:${grant.resourceRef.id}`);
  return parts.join(' · ') || 'Permanent grant';
}

/**
 * True when a command response means "an elevation is required before this can
 * run". The region answers `403` with `errorObjects[0].code` set; a `202` is
 * accepted too because some rails answer accepted-pending. The client result
 * nests the raw envelope under `data` when `responseObject` is absent, so the
 * detector follows that hop.
 */
export function isPermissionElevationRequiredResponse(response: unknown): boolean {
  const rec = record(response);
  if (!rec) return false;
  if (rec.responseCode === 202) return true;
  if (str(rec.kind) === 'permission_elevation_required') return true;
  if (str(rec.code) === 'PERMISSION_ELEVATION_REQUIRED') return true;
  const errors = Array.isArray(rec.errorObjects) ? rec.errorObjects : [];
  for (const entry of errors) {
    if (str(record(entry)?.code) === 'PERMISSION_ELEVATION_REQUIRED') return true;
  }
  const data = record(rec.data);
  if (data && data !== rec) return isPermissionElevationRequiredResponse(data);
  return false;
}

/** The elevation a denied command asked for, when the response carries it. */
export function elevationRequiredDetails(response: unknown): ElevationRequiredDetails | null {
  const rec = record(response);
  if (!rec) return null;
  const errors = Array.isArray(rec.errorObjects) ? rec.errorObjects : [];
  for (const entry of errors) {
    const err = record(entry);
    if (!err || str(err.code) !== 'PERMISSION_ELEVATION_REQUIRED') continue;
    const details = record(err.details) ?? {};
    return {
      elevationId: str(details.elevationId),
      pack: str(details.pack),
      commandNames: stringList(details.commandNames),
      reason: str(details.reason),
    };
  }
  const data = record(rec.data);
  if (data && data !== rec) return elevationRequiredDetails(data);
  return null;
}
