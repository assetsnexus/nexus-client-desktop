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
  CONFLICT_POLICIES: () => CONFLICT_POLICIES,
  DEFAULT_EXCLUDES: () => DEFAULT_EXCLUDES,
  MOUNT_LIFETIME_UNITS: () => MOUNT_LIFETIME_UNITS,
  SYNC_MODES: () => SYNC_MODES,
  StorageCommandError: () => StorageCommandError,
  addSyncBinding: () => addSyncBinding,
  base64ToBytes: () => base64ToBytes,
  buildMountPlan: () => buildMountPlan,
  bytesToBase64: () => bytesToBase64,
  computeExpiresAt: () => computeExpiresAt,
  createStorageClient: () => createStorageClient,
  decideConflict: () => decideConflict,
  defaultSessionPaths: () => defaultSessionPaths,
  describeCapabilities: () => describeCapabilities,
  driverForPlatform: () => driverForPlatform,
  emptySyncState: () => emptySyncState,
  envelopeFailed: () => envelopeFailed,
  findSyncBinding: () => findSyncBinding,
  isExcluded: () => isExcluded,
  isExpired: () => isExpired,
  isSafeMountRelPath: () => isSafeMountRelPath,
  joinRemotePath: () => joinRemotePath,
  makeJournalEntry: () => makeJournalEntry,
  mountExpiryMs: () => mountExpiryMs,
  normalizeMountExpiry: () => normalizeMountExpiry,
  normalizeMountPath: () => normalizeMountPath,
  normalizeMountSession: () => normalizeMountSession,
  normalizePersistedMountSession: () => normalizePersistedMountSession,
  normalizeRemotePath: () => normalizeRemotePath,
  normalizeSyncBinding: () => normalizeSyncBinding,
  orderJournal: () => orderJournal,
  parseFileRecord: () => parseFileRecord,
  parseRevisionRow: () => parseRevisionRow,
  planDeletions: () => planDeletions,
  pruneSyncState: () => pruneSyncState,
  reconcile: () => reconcile,
  recordSyncState: () => recordSyncState,
  removeSyncBinding: () => removeSyncBinding,
  resolveFolderIdByPath: () => resolveFolderIdByPath,
  sameContent: () => sameContent,
  sessionDriver: () => sessionDriver,
  syncedRevisionOf: () => syncedRevisionOf,
  toCollectionItemRef: () => toCollectionItemRef,
  toRemoteEntries: () => toRemoteEntries,
  unwrapEnvelope: () => unwrapEnvelope,
  updateSyncBinding: () => updateSyncBinding,
  validateMountSessions: () => validateMountSessions,
  validateSyncBindings: () => validateSyncBindings
});
module.exports = __toCommonJS(index_exports);

// src/client.ts
var asRecord = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
function unwrapEnvelope(raw) {
  const r = asRecord(raw);
  const body = r.responseObject ?? r.data;
  return body && typeof body === "object" ? body : r;
}
function envelopeFailed(raw) {
  const r = asRecord(raw);
  if (r.ok === false) {
    return {
      failed: true,
      code: typeof r.code === "string" ? r.code : void 0,
      message: typeof r.message === "string" ? r.message : void 0
    };
  }
  const code = typeof r.responseCode === "number" ? r.responseCode : null;
  if (code != null && (code < 200 || code >= 300)) {
    const errors = Array.isArray(r.errorObjects) ? r.errorObjects : [];
    const first = asRecord(errors[0]);
    return {
      failed: true,
      code: typeof first.code === "string" ? first.code : String(code),
      message: typeof first.message === "string" ? first.message : void 0
    };
  }
  return { failed: false };
}
function parseFileRecord(raw) {
  const r = asRecord(raw);
  return {
    id: str(r._id ?? r.id ?? r.fileId) ?? "",
    name: str(r.originalName ?? r.name) ?? "file",
    mimeType: str(r.contentType ?? r.mimeType) ?? "application/octet-stream",
    sizeBytes: num(r.sizeBytes) ?? 0,
    status: str(r.status) ?? "unknown",
    workspaceId: str(r.workspaceId),
    folderId: str(r.folderId ?? r.folder_id),
    encryptionTier: str(r.encryptionTier) ?? "none",
    createdAt: str(r.createdAt),
    revisionNo: num(r.revisionNo ?? r.revision),
    raw: r
  };
}
function toCollectionItemRef(file) {
  return {
    id: file.id,
    kind: "file",
    source: "storage_bucket",
    fileId: file.id,
    label: file.name,
    mimeType: file.mimeType,
    revisionNo: file.revisionNo ?? void 0
  };
}
function createStorageClient(send) {
  async function listBucketFiles(input) {
    const payload = {};
    if (input.workspaceId) payload.workspaceId = input.workspaceId;
    if (input.folderId !== void 0) payload.folderId = input.folderId;
    if (input.cursor) payload.cursor = input.cursor;
    if (input.search) payload.search = input.search;
    if (input.status) payload.status = input.status;
    if (input.limit) payload.limit = input.limit;
    const raw = await send("anx.storage.bucket.list-files", payload);
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.list-files", fail);
    const body = unwrapEnvelope(raw);
    const items = Array.isArray(body.items) ? body.items.map(parseFileRecord) : [];
    return {
      items,
      total: num(body.total),
      nextCursor: str(body.nextCursor),
      encryptionSummary: asRecord(body.encryptionSummary)
    };
  }
  async function listWorkspaces() {
    const raw = await send("anx.storage.workspace.list", {});
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.workspace.list", fail);
    const body = unwrapEnvelope(raw);
    const rows = Array.isArray(body.items) ? body.items : Array.isArray(body.workspaces) ? body.workspaces : [];
    return rows.map((w) => {
      const r = asRecord(w);
      return {
        id: str(r._id ?? r.id) ?? "",
        name: str(r.name) ?? "Workspace",
        ownerUserId: str(r.ownerUserId),
        orgId: str(r.orgId),
        memberUserIds: Array.isArray(r.memberUserIds) ? r.memberUserIds.filter((x) => typeof x === "string") : [],
        raw: r
      };
    });
  }
  async function listContracts() {
    const raw = await send("anx.storage.contracts.list-mine", {});
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.contracts.list-mine", fail);
    const rows = unwrapEnvelope(raw).contracts;
    if (!Array.isArray(rows)) return [];
    return rows.map((c) => {
      const r = asRecord(c);
      return {
        id: str(r._id ?? r.id) ?? "",
        kind: r.kind === "org" ? "org" : "user",
        isFreeTier: r.isFreeTier === true,
        region: str(r.region) ?? "",
        raw: r
      };
    });
  }
  async function folderList(workspaceId, parentFolderId) {
    const payload = { workspaceId };
    if (parentFolderId !== void 0) payload.parentFolderId = parentFolderId;
    const raw = await send("anx.storage.workspace.folder.list", payload);
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.workspace.folder.list", fail);
    const items = unwrapEnvelope(raw).items;
    return Array.isArray(items) ? items.map((f) => {
      const r = asRecord(f);
      return {
        id: str(r._id ?? r.id) ?? "",
        name: str(r.name) ?? "",
        parentFolderId: str(r.parentFolderId)
      };
    }) : [];
  }
  async function folderTree(workspaceId) {
    return folderList(workspaceId, "*");
  }
  async function createFolder(input) {
    const payload = {
      workspaceId: input.workspaceId,
      name: input.name
    };
    if (input.parentFolderId != null) payload.parentFolderId = input.parentFolderId;
    const raw = await send("anx.storage.workspace.folder.create", payload);
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.workspace.folder.create", fail);
    const r = asRecord(unwrapEnvelope(raw).folder ?? unwrapEnvelope(raw));
    return {
      id: str(r._id ?? r.id) ?? "",
      name: str(r.name) ?? input.name,
      parentFolderId: str(r.parentFolderId)
    };
  }
  async function deleteFile(fileId) {
    const raw = await send("anx.storage.bucket.trash-file", { fileId });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.trash-file", fail);
    return unwrapEnvelope(raw);
  }
  async function downloadBytes(input) {
    const fetchFn = input.fetchFn ?? fetch;
    const { url } = await resolveDownloadUrl({
      fileId: input.fileId,
      regionBaseUrl: input.regionBaseUrl
    });
    const res = await fetchFn(url);
    if (!res.ok) throw new Error(`download failed (${res.status})`);
    return new Uint8Array(await res.arrayBuffer());
  }
  async function backendCapabilities(kind) {
    const raw = await send(
      "anx.storage.backend.capabilities",
      kind ? { kind } : {}
    );
    const body = unwrapEnvelope(raw);
    const capability = asRecord(body.capability ?? body);
    return {
      read: capability.read !== false,
      partialWrite: Boolean(capability.partialWrite),
      revert: Boolean(capability.revert),
      livePreview: Boolean(capability.livePreview),
      shareLinks: capability.shareLinks !== false,
      pageDwell: Boolean(capability.pageDwell),
      presignPut: Boolean(capability.presignPut),
      presignGet: Boolean(capability.presignGet)
    };
  }
  async function upload(input) {
    const init = input.init ?? await uploadInit(input);
    const fetchFn = input.fetchFn ?? fetch;
    const completeViaBase64 = () => send("anx.file.upload-complete", {
      fileId: init.fileId,
      base64Data: bytesToBase64(input.bytes)
    }).then((done) => {
      const fail = envelopeFailed(done);
      if (fail.failed) throw new StorageCommandError("anx.file.upload-complete", fail);
      return parseFileRecord(unwrapEnvelope(done).file ?? unwrapEnvelope(done));
    });
    if (!input.forceBase64 && init.presignPut && init.presignUrl) {
      try {
        const res = await fetchFn(init.presignUrl, {
          method: "PUT",
          headers: { "content-type": input.contentType },
          // RN's fetch typings and the DOM lib disagree on the body union;
          // `RequestInit['body']` is valid under both.
          body: input.bytes
        });
        if (!res.ok) {
          throw new Error(`presigned PUT failed (${res.status})`);
        }
        const done = await send("anx.file.upload-complete-presign", {
          fileId: init.fileId,
          sizeBytes: input.bytes.byteLength,
          contentType: input.contentType
        });
        const fail = envelopeFailed(done);
        if (fail.failed) throw new StorageCommandError("anx.file.upload-complete-presign", fail);
        return parseFileRecord(unwrapEnvelope(done).file ?? unwrapEnvelope(done));
      } catch (err) {
        const code = err && typeof err === "object" && "code" in err ? String(err.code || "") : "";
        if (code === "APP_ACCESS_FORBIDDEN" || code === "STORAGE_CAPABILITY_UNSUPPORTED") {
          return completeViaBase64();
        }
        throw err;
      }
    }
    return completeViaBase64();
  }
  async function uploadInit(input) {
    const payload = {
      originalName: input.name,
      contentType: input.contentType
    };
    if (input.workspaceId) payload.workspaceId = input.workspaceId;
    if (input.folderId != null) payload.folderId = input.folderId;
    if (input.sizeBytes != null) payload.sizeBytes = input.sizeBytes;
    if (input.module) payload.module = input.module;
    if (input.encryptionTier) payload.encryptionTier = input.encryptionTier;
    const raw = await send("anx.file.upload-init", payload);
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.file.upload-init", fail);
    const body = unwrapEnvelope(raw);
    return {
      fileId: str(body.fileId) ?? "",
      storageKey: str(body.storageKey),
      presignPut: body.presignPut === true,
      presignUrl: str(body.presignUrl ?? body.url),
      raw: body
    };
  }
  async function resolveDownloadUrl(input) {
    const raw = await send("anx.storage.presign.get", { fileId: input.fileId });
    const fail = envelopeFailed(raw);
    if (!fail.failed) {
      const url2 = str(unwrapEnvelope(raw).url);
      if (url2) return { url: url2, presigned: true };
    }
    if (fail.code === "STORAGE_CAPABILITY_UNSUPPORTED" || fail.failed) {
      const base = input.regionBaseUrl.replace(/\/+$/, "");
      return { url: `${base}/files/${encodeURIComponent(input.fileId)}`, presigned: false };
    }
    const url = str(unwrapEnvelope(raw).url);
    if (!url) throw new StorageCommandError("anx.storage.presign.get", fail);
    return { url, presigned: true };
  }
  async function listTrash(input) {
    return listBucketFiles({ ...input, status: "deleted" });
  }
  async function renameFile(fileId, newName) {
    const raw = await send("anx.storage.bucket.rename-file", { fileId, newName });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.rename-file", fail);
    return unwrapEnvelope(raw);
  }
  async function linkConversationItem(input) {
    const fileId = String(input.fileId || "").trim();
    if (!fileId || !input.conversationId && !input.workspaceId) return;
    const raw = await send("anx.workspace.items.add", {
      ...input.workspaceId ? { workspaceId: input.workspaceId } : {},
      ...input.conversationId ? { conversationId: input.conversationId } : {},
      fileId,
      source: input.source || "conversation_media",
      ...input.label ? { label: input.label } : {},
      ...input.mimeType ? { mimeType: input.mimeType } : {}
    });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.workspace.items.add", fail);
  }
  async function moveFile(input) {
    const raw = await send("anx.storage.bucket.move-file", {
      fileId: input.fileId,
      targetFolderId: input.targetFolderId ?? null
    });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.move-file", fail);
    return unwrapEnvelope(raw);
  }
  async function copyFile(input) {
    const raw = await send("anx.storage.bucket.copy-file", {
      fileId: input.fileId,
      targetFolderId: input.targetFolderId ?? null,
      ...input.name ? { newName: input.name } : {}
    });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.copy-file", fail);
    return unwrapEnvelope(raw);
  }
  async function trashFile(fileId) {
    const raw = await send("anx.storage.bucket.trash-file", { fileId });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.trash-file", fail);
    return unwrapEnvelope(raw);
  }
  async function restoreFile(fileId) {
    const raw = await send("anx.storage.bucket.restore-file", { fileId });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.bucket.restore-file", fail);
    return unwrapEnvelope(raw);
  }
  async function subscriptionContingent(subscriptionId) {
    const raw = await send("anx.storage.subscription.contingent", { subscriptionId });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.storage.subscription.contingent", fail);
    return unwrapEnvelope(raw);
  }
  function isRevisionCommandNotFound(fail) {
    return fail.code === "COMMAND_NOT_FOUND";
  }
  async function listRevisions(input) {
    const payload = { fileId: input.fileId };
    if (input.limit) payload.limit = input.limit;
    const raw = await send("anx.file.revision.list", payload);
    const fail = envelopeFailed(raw);
    if (fail.failed) {
      if (isRevisionCommandNotFound(fail)) {
        return {
          fileId: input.fileId,
          currentRevisionNo: null,
          sha256: null,
          items: [],
          unsupported: true
        };
      }
      throw new StorageCommandError("anx.file.revision.list", fail);
    }
    const body = unwrapEnvelope(raw);
    const items = Array.isArray(body.items) ? body.items.map(parseRevisionRow) : [];
    return {
      fileId: str(body.fileId) ?? input.fileId,
      currentRevisionNo: num(body.currentRevisionNo),
      sha256: str(body.sha256),
      items,
      unsupported: false
    };
  }
  async function readRevision(input) {
    const raw = await send("anx.file.revision.read", {
      fileId: input.fileId,
      revisionNo: input.revisionNo
    });
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.file.revision.read", fail);
    const body = unwrapEnvelope(raw);
    const base64 = str(body.base64Data) ?? "";
    return {
      bytes: base64ToBytes(base64),
      sizeBytes: num(body.sizeBytes) ?? 0,
      contentType: str(body.contentType) ?? "application/octet-stream"
    };
  }
  async function revertRevision(input) {
    const payload = {
      fileId: input.fileId,
      revisionNo: input.revisionNo
    };
    if (input.ifMatchRevision != null) payload.ifMatchRevision = input.ifMatchRevision;
    const raw = await send("anx.file.revision.revert", payload);
    const fail = envelopeFailed(raw);
    if (fail.failed) throw new StorageCommandError("anx.file.revision.revert", fail);
    const body = unwrapEnvelope(raw);
    return {
      revertedTo: num(body.revertedTo) ?? input.revisionNo,
      revisionNo: num(body.revisionNo) ?? 0,
      sha256: str(body.sha256)
    };
  }
  return {
    listBucketFiles,
    listWorkspaces,
    listContracts,
    folderList,
    folderTree,
    createFolder,
    backendCapabilities,
    uploadInit,
    upload,
    resolveDownloadUrl,
    downloadBytes,
    listTrash,
    renameFile,
    linkConversationItem,
    moveFile,
    copyFile,
    trashFile,
    deleteFile,
    restoreFile,
    subscriptionContingent,
    listRevisions,
    readRevision,
    revertRevision
  };
}
function parseRevisionRow(raw) {
  const r = asRecord(raw);
  return {
    revisionNo: num(r.revisionNo) ?? 0,
    parentRevisionNo: num(r.parentRevisionNo) ?? 0,
    sizeBytes: num(r.sizeBytes) ?? 0,
    sha256: str(r.sha256) ?? "",
    contentType: str(r.contentType) ?? "application/octet-stream",
    command: str(r.command) ?? "",
    reason: str(r.reason),
    createdBy: asRecord(r.createdBy),
    createdAt: str(r.createdAt)
  };
}
var StorageCommandError = class extends Error {
  constructor(command, fail) {
    super(`${command} failed${fail.code ? ` (${fail.code})` : ""}: ${fail.message ?? "unknown error"}`);
    this.name = "StorageCommandError";
    this.command = command;
    this.code = fail.code;
  }
};
var BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var BASE64_LOOKUP = (() => {
  const table = new Int16Array(256).fill(-1);
  for (let i = 0; i < BASE64_ALPHABET.length; i += 1) table[BASE64_ALPHABET.charCodeAt(i)] = i;
  return table;
})();
function bytesToBase64(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += BASE64_ALPHABET[b0 >> 2];
    out += BASE64_ALPHABET[(b0 & 3) << 4 | b1 >> 4];
    out += i + 1 < bytes.length ? BASE64_ALPHABET[(b1 & 15) << 2 | b2 >> 6] : "=";
    out += i + 2 < bytes.length ? BASE64_ALPHABET[b2 & 63] : "=";
  }
  return out;
}
function base64ToBytes(base64) {
  const clean = String(base64 ?? "").replace(/[\s=]/g, "");
  const len = clean.length;
  const out = new Uint8Array((len >> 2) * 3 + (len % 4 === 2 ? 1 : len % 4 === 3 ? 2 : 0));
  let outIdx = 0;
  let buffer = 0;
  let bits = 0;
  for (let i = 0; i < len; i += 1) {
    const value = BASE64_LOOKUP[clean.charCodeAt(i)];
    if (value < 0) continue;
    buffer = buffer << 6 | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[outIdx] = buffer >> bits & 255;
      outIdx += 1;
    }
  }
  return out;
}
function str(v) {
  return typeof v === "string" && v.trim() ? v : null;
}
function num(v) {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

// src/mount-plan.ts
function driverForPlatform(platform) {
  switch (platform) {
    case "linux":
    case "freebsd":
    case "openbsd":
      return "fuse";
    case "win32":
      return "winfsp";
    case "darwin":
      return "macfuse";
    default:
      return "nfs";
  }
}
function buildMountPlan(input) {
  const warnings = [];
  const seen = /* @__PURE__ */ new Set();
  const bindings = [];
  for (const raw of input.bindings) {
    if (!isAbsolutePath(raw.mountpoint)) {
      warnings.push(`mountpoint must be absolute: ${raw.mountpoint}`);
      continue;
    }
    if (seen.has(raw.mountpoint)) {
      warnings.push(`duplicate mountpoint: ${raw.mountpoint}`);
      continue;
    }
    let mode = raw.mode ?? "read-only";
    if (mode === "read-write" && raw.workspaceWritable === false) {
      warnings.push(`workspace ${raw.workspaceId} is not writable; downgraded to read-only`);
      mode = "read-only";
    }
    seen.add(raw.mountpoint);
    bindings.push({
      id: raw.id,
      workspaceId: raw.workspaceId,
      mountpoint: raw.mountpoint,
      mode,
      cacheDir: raw.cacheDir,
      journalPath: raw.journalPath
    });
  }
  return {
    driver: driverForPlatform(input.platform),
    bindings,
    volumeName: input.volumeName ?? "Nexus",
    warnings
  };
}
function isAbsolutePath(p) {
  if (!p) return false;
  return p.startsWith("/") || /^[A-Za-z]:[\\/]/.test(p) || p.startsWith("\\\\");
}
function isSafeMountRelPath(rel) {
  if (typeof rel !== "string" || !rel) return false;
  if (rel.includes("\0")) return false;
  const parts = rel.split(/[\\/]+/);
  return !parts.some((part) => part === ".." || part === ".");
}
function makeJournalEntry(entry, now = () => /* @__PURE__ */ new Date()) {
  return { ...entry, enqueuedAt: now().toISOString() };
}
function orderJournal(entries) {
  return [...entries].sort((a, b) => a.enqueuedAt.localeCompare(b.enqueuedAt));
}

// src/sync-model.ts
var SYNC_MODES = ["two-way", "download-only", "upload-only"];
var CONFLICT_POLICIES = [
  "newest-wins",
  "local-wins",
  "remote-wins",
  "keep-both"
];
var DEFAULT_EXCLUDES = [".DS_Store", "Thumbs.db", ".git", "node_modules"];
function normalizeSyncBinding(input, opts) {
  const warnings = [];
  const now = (opts.now ?? (() => /* @__PURE__ */ new Date()))().toISOString();
  const mode = SYNC_MODES.includes(input.mode) ? input.mode : input.mode ? (warnings.push(`unknown mode ${input.mode}; defaulted to two-way`), "two-way") : "two-way";
  const conflictPolicy = CONFLICT_POLICIES.includes(input.conflictPolicy) ? input.conflictPolicy : input.conflictPolicy ? (warnings.push(`unknown conflictPolicy ${input.conflictPolicy}; defaulted to newest-wins`), "newest-wins") : "newest-wins";
  let intervalSeconds = Number.isFinite(input.intervalSeconds) ? Math.floor(input.intervalSeconds) : 300;
  if (intervalSeconds < 0) {
    warnings.push("intervalSeconds was negative; clamped to 0 (manual only)");
    intervalSeconds = 0;
  }
  if (intervalSeconds > 0 && intervalSeconds < 15) {
    warnings.push("intervalSeconds below 15s clamped to 15s");
    intervalSeconds = 15;
  }
  const name = typeof input.name === "string" && input.name.trim() ? input.name.trim() : "Sync";
  const remoteFolderPath = typeof input.remoteFolderPath === "string" && input.remoteFolderPath.trim() ? normalizeRemotePath(input.remoteFolderPath) : input.remoteFolderId ? "/" : "/";
  return {
    binding: {
      id: opts.id,
      name,
      workspaceId: String(input.workspaceId ?? "").trim(),
      identityKey: typeof input.identityKey === "string" && input.identityKey.trim() ? input.identityKey.trim() : void 0,
      remoteFolderId: input.remoteFolderId ?? null,
      remoteFolderPath,
      localDir: String(input.localDir ?? "").trim(),
      mode,
      conflictPolicy,
      enabled: input.enabled !== false,
      intervalSeconds,
      exclude: dedupe([...input.exclude ?? []].map((e) => String(e).trim()).filter(Boolean)),
      createdAt: now,
      updatedAt: now
    },
    warnings
  };
}
function updateSyncBinding(binding, patch, now = () => /* @__PURE__ */ new Date()) {
  const merged = {
    name: patch.name ?? binding.name,
    workspaceId: patch.workspaceId ?? binding.workspaceId,
    identityKey: patch.identityKey ?? binding.identityKey,
    remoteFolderId: patch.remoteFolderId !== void 0 ? patch.remoteFolderId : binding.remoteFolderId,
    remoteFolderPath: patch.remoteFolderPath !== void 0 ? patch.remoteFolderPath : binding.remoteFolderPath,
    localDir: patch.localDir ?? binding.localDir,
    mode: patch.mode ?? binding.mode,
    conflictPolicy: patch.conflictPolicy ?? binding.conflictPolicy,
    enabled: patch.enabled ?? binding.enabled,
    intervalSeconds: patch.intervalSeconds ?? binding.intervalSeconds,
    exclude: patch.exclude ?? binding.exclude
  };
  const result = normalizeSyncBinding(merged, { id: binding.id, now });
  return { binding: { ...result.binding, createdAt: binding.createdAt }, warnings: result.warnings };
}
function validateSyncBindings(bindings) {
  const issues = [];
  const byName = /* @__PURE__ */ new Map();
  const byLocal = /* @__PURE__ */ new Map();
  const byRemote = /* @__PURE__ */ new Map();
  for (const b of bindings) {
    if (!b.name) issues.push({ bindingId: b.id, field: "name", message: "name is required" });
    if (!b.workspaceId) {
      issues.push({ bindingId: b.id, field: "workspaceId", message: "workspace is required" });
    }
    if (!b.localDir) {
      issues.push({ bindingId: b.id, field: "localDir", message: "local directory is required" });
    } else if (!isAbsolutePath2(b.localDir)) {
      issues.push({ bindingId: b.id, field: "localDir", message: "local directory must be absolute" });
    }
    const nameKey = b.name.toLowerCase();
    byName.set(nameKey, (byName.get(nameKey) ?? 0) + 1);
    const localKey = normalizeLocalKey(b.localDir);
    if (localKey) byLocal.set(localKey, (byLocal.get(localKey) ?? 0) + 1);
    if (b.mode !== "download-only") {
      const remoteKey = `${b.workspaceId}::${b.remoteFolderId ?? "root"}`;
      byRemote.set(remoteKey, (byRemote.get(remoteKey) ?? 0) + 1);
    }
  }
  for (const b of bindings) {
    if ((byName.get(b.name.toLowerCase()) ?? 0) > 1) {
      issues.push({ bindingId: b.id, field: "name", message: "another sync already uses this name" });
    }
    const localKey = normalizeLocalKey(b.localDir);
    if (localKey && (byLocal.get(localKey) ?? 0) > 1) {
      issues.push({
        bindingId: b.id,
        field: "localDir",
        message: "another sync already targets this local directory"
      });
    }
    if (b.mode === "download-only") continue;
    const remoteKey = `${b.workspaceId}::${b.remoteFolderId ?? "root"}`;
    if ((byRemote.get(remoteKey) ?? 0) > 1) {
      issues.push({
        bindingId: b.id,
        field: "remoteDir",
        message: "another writing sync already targets this bucket sub-directory"
      });
    }
  }
  return issues;
}
function addSyncBinding(bindings, input, opts) {
  const { binding, warnings } = normalizeSyncBinding(input, opts);
  const next = [...bindings, binding];
  return { bindings: next, binding, warnings, issues: validateSyncBindings(next) };
}
function removeSyncBinding(bindings, id) {
  return bindings.filter((b) => b.id !== id);
}
function findSyncBinding(bindings, id) {
  return bindings.find((b) => b.id === id) ?? null;
}
function normalizeRemotePath(path) {
  const trimmed = String(path ?? "").trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/\/+$/g, "");
  if (!trimmed || trimmed === "/") return "/";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}
function isExcluded(relPath, exclude) {
  if (!relPath) return false;
  const normalized = relPath.replace(/\\/g, "/");
  const segments = normalized.split("/").filter(Boolean);
  for (const raw of exclude) {
    const pattern = String(raw ?? "").trim().replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    if (!pattern) continue;
    if (pattern.includes("/")) {
      if (normalized === pattern || normalized.startsWith(`${pattern}/`)) return true;
    } else {
      if (segments.includes(pattern)) return true;
    }
  }
  return false;
}
function dedupe(values) {
  return [...new Set(values)];
}
function isAbsolutePath2(p) {
  if (!p) return false;
  return p.startsWith("/") || /^[A-Za-z]:[\\/]/.test(p) || p.startsWith("\\\\");
}
function normalizeLocalKey(p) {
  return String(p ?? "").trim().replace(/\\/g, "/").replace(/\/+$/g, "").toLowerCase();
}

// src/sync-engine.ts
var emptySummary = () => ({
  download: 0,
  upload: 0,
  "delete-local": 0,
  "delete-remote": 0,
  "mkdir-local": 0,
  "mkdir-remote": 0,
  conflict: 0,
  skip: 0
});
function reconcile(local, remote, opts) {
  const summary = emptySummary();
  const actions = [];
  const conflicts = [];
  const localMap = new Map(local.map((e) => [e.relPath, e]));
  const remoteMap = new Map(remote.map((e) => [e.relPath, e]));
  const allPaths = /* @__PURE__ */ new Set([...localMap.keys(), ...remoteMap.keys()]);
  const push = (action) => {
    actions.push(action);
    summary[action.kind] += 1;
    if (action.kind === "conflict") conflicts.push(action);
  };
  for (const relPath of [...allPaths].sort()) {
    const l = localMap.get(relPath);
    const r = remoteMap.get(relPath);
    if (l && !r) {
      if (l.kind === "dir") {
        if (opts.mode !== "download-only") push({ kind: "mkdir-remote", relPath, reason: "dir only local" });
        else push({ kind: "skip", relPath, reason: "download-only: local dir ignored" });
        continue;
      }
      if (opts.mode === "download-only") {
        push({ kind: "skip", relPath, reason: "download-only: local-only file ignored" });
      } else {
        push({ kind: "upload", relPath, reason: "file only local" });
      }
      continue;
    }
    if (!l && r) {
      if (r.kind === "dir") {
        if (opts.mode !== "upload-only") push({ kind: "mkdir-local", relPath, reason: "dir only remote" });
        else push({ kind: "skip", relPath, reason: "upload-only: remote dir ignored" });
        continue;
      }
      if (opts.mode === "upload-only") {
        push({ kind: "skip", relPath, reason: "upload-only: remote-only file ignored" });
      } else {
        push({ kind: "download", relPath, reason: "file only remote", fileId: r.fileId });
      }
      continue;
    }
    if (l && r && l.kind !== r.kind) {
      push({ kind: "conflict", relPath, reason: "kind mismatch (file vs dir)", resolution: conflictResolution(opts.conflictPolicy) });
      continue;
    }
    if (l && r && l.kind === "dir") {
      push({ kind: "skip", relPath, reason: "dir present both sides" });
      continue;
    }
    if (l && r) {
      if (sameContent(l, r)) {
        push({ kind: "skip", relPath, reason: "unchanged" });
        continue;
      }
      const decision = decideConflict(l, r, opts);
      if (decision.kind === "conflict") {
        push(decision);
        continue;
      }
      push(decision);
    }
  }
  return { actions, summary, conflicts };
}
function decideConflict(local, remote, opts) {
  const { mode, conflictPolicy } = opts;
  const relPath = local.relPath;
  if (mode === "download-only") {
    return { kind: "download", relPath, reason: "download-only: remote is source of truth", fileId: remote.fileId };
  }
  if (mode === "upload-only") {
    return { kind: "upload", relPath, reason: "upload-only: local is source of truth" };
  }
  const resolution = conflictResolution(conflictPolicy);
  if (conflictPolicy === "local-wins") {
    return { kind: "upload", relPath, reason: "local-wins policy", resolution: "local" };
  }
  if (conflictPolicy === "remote-wins") {
    return { kind: "download", relPath, reason: "remote-wins policy", resolution: "remote", fileId: remote.fileId };
  }
  if (conflictPolicy === "keep-both") {
    return { kind: "conflict", relPath, reason: "keep-both: will write both copies", resolution: "both" };
  }
  if (local.mtimeMs > remote.mtimeMs) {
    return { kind: "upload", relPath, reason: "newest-wins: local newer", resolution: "local" };
  }
  if (remote.mtimeMs > local.mtimeMs) {
    return { kind: "download", relPath, reason: "newest-wins: remote newer", resolution: "remote", fileId: remote.fileId };
  }
  return { kind: "conflict", relPath, reason: "newest-wins: same mtime, different content", resolution };
}
function conflictResolution(policy) {
  switch (policy) {
    case "local-wins":
      return "local";
    case "remote-wins":
      return "remote";
    case "keep-both":
      return "both";
    default:
      return "none";
  }
}
function sameContent(local, remote) {
  if (local.hash && remote.hash) return local.hash === remote.hash;
  if (local.size !== remote.size) return false;
  return Math.abs(local.mtimeMs - remote.mtimeMs) < 1e3;
}
function joinRemotePath(base, rel) {
  const b = base === "/" ? "" : base.replace(/\/+$/g, "");
  const r = String(rel ?? "").replace(/^\/+/g, "");
  return `${b}/${r}`.replace(/\/{2,}/g, "/");
}
function toRemoteEntries(rows, relBase = "") {
  return rows.map((row) => {
    const relPath = relBase ? `${relBase}/${row.name}` : row.name;
    const mtimeMs = row.createdAt ? Date.parse(row.createdAt) || 0 : 0;
    return {
      relPath,
      kind: "file",
      size: row.sizeBytes ?? 0,
      mtimeMs,
      hash: null,
      fileId: row.id,
      revision: row.revisionNo ?? null
    };
  });
}
function resolveFolderIdByPath(path, folders) {
  const segments = normalizeRemotePath(path).split("/").filter(Boolean);
  if (!segments.length) return { folderId: null };
  const childrenOf = (parentId) => folders.filter((f) => (f.parentFolderId ?? null) === (parentId ?? null));
  let parent = null;
  for (let i = 0; i < segments.length; i += 1) {
    const match = childrenOf(parent).find((f) => f.name === segments[i]);
    if (!match) return { missingAt: segments.slice(i) };
    parent = match.id;
  }
  return { folderId: parent };
}

// src/sync-state.ts
function emptySyncState(bindingId) {
  return { bindingId, entries: {} };
}
function syncedRevisionOf(state, relPath) {
  return state.entries[relPath]?.remoteRevision ?? null;
}
function recordSyncState(state, input) {
  const at = (input.now ?? (() => /* @__PURE__ */ new Date()))().toISOString();
  const next = { ...state.entries };
  const deleted = new Set(input.deleted);
  for (const relPath of deleted) delete next[relPath];
  const localMap = new Map(input.local.map((e) => [e.relPath, e]));
  const remoteMap = new Map(input.remote.map((e) => [e.relPath, e]));
  for (const [relPath, l] of localMap) {
    const r = remoteMap.get(relPath);
    if (l.kind !== "file") continue;
    if (!r) continue;
    next[relPath] = {
      relPath,
      hash: input.hashes?.[relPath] ?? r.hash ?? null,
      size: r.size ?? l.size,
      localMtimeMs: l.mtimeMs,
      remoteMtimeMs: r.mtimeMs,
      remoteRevision: r.revision ?? null,
      remoteFileId: r.fileId,
      syncedAt: at
    };
  }
  for (const [relPath, r] of remoteMap) {
    if (r.kind !== "file" || next[relPath]) continue;
    next[relPath] = {
      relPath,
      hash: r.hash ?? null,
      size: r.size,
      localMtimeMs: localMap.get(relPath)?.mtimeMs ?? 0,
      remoteMtimeMs: r.mtimeMs,
      remoteRevision: r.revision ?? null,
      remoteFileId: r.fileId,
      syncedAt: at
    };
  }
  return { bindingId: state.bindingId, entries: next };
}
function planDeletions(state, local, remote, opts) {
  const deleteLocal = [];
  const deleteRemote = [];
  const conflicts = [];
  const localMap = new Map(local.map((e) => [e.relPath, e]));
  const remoteMap = new Map(remote.map((e) => [e.relPath, e]));
  if (opts.mode !== "two-way") {
    return { deleteLocal, deleteRemote, conflicts };
  }
  for (const entry of Object.values(state.entries)) {
    const l = localMap.get(entry.relPath);
    const r = remoteMap.get(entry.relPath);
    if (l && r) continue;
    if (!l && !r) continue;
    if (!l && r) {
      const remoteChanged = entry.remoteRevision != null && r.revision != null && r.revision > entry.remoteRevision;
      if (remoteChanged) {
        conflicts.push({
          kind: "conflict",
          relPath: entry.relPath,
          reason: "deleted locally but remote changed since last sync",
          resolution: "none",
          fileId: r.fileId
        });
      } else {
        deleteRemote.push({
          kind: "delete-remote",
          relPath: entry.relPath,
          reason: "removed locally (previously synced)",
          fileId: r.fileId
        });
      }
      continue;
    }
    if (l && !r) {
      const localChanged = l.mtimeMs > entry.localMtimeMs;
      if (localChanged) {
        conflicts.push({
          kind: "conflict",
          relPath: entry.relPath,
          reason: "removed remotely but edited locally since last sync",
          resolution: "none"
        });
      } else {
        deleteLocal.push({
          kind: "delete-local",
          relPath: entry.relPath,
          reason: "removed remotely (previously synced)"
        });
      }
    }
  }
  return { deleteLocal, deleteRemote, conflicts };
}
function pruneSyncState(state, keep) {
  const keepSet = new Set(keep);
  const entries = {};
  for (const [k, v] of Object.entries(state.entries)) {
    if (keepSet.has(k)) entries[k] = v;
  }
  return { bindingId: state.bindingId, entries };
}

// src/mount-lifetime.ts
var MOUNT_LIFETIME_UNITS = ["minutes", "hours", "days", "weeks"];
var UNIT_MS = {
  minutes: 6e4,
  hours: 36e5,
  days: 864e5,
  weeks: 6048e5
};
function mountExpiryMs(expiry) {
  if (!expiry) return null;
  const { value, unit } = expiry;
  if (!Number.isFinite(value) || value <= 0) return null;
  if (!MOUNT_LIFETIME_UNITS.includes(unit)) return null;
  return Math.round(value) * UNIT_MS[unit];
}
function computeExpiresAt(expiry, startedAt) {
  const ms = mountExpiryMs(expiry);
  if (ms == null) return null;
  const start = startedAt instanceof Date ? startedAt : new Date(startedAt);
  if (Number.isNaN(start.getTime())) return null;
  return new Date(start.getTime() + ms).toISOString();
}
function isExpired(expiresAt, now) {
  if (!expiresAt) return false;
  const at = new Date(expiresAt);
  const ref = now instanceof Date ? now : new Date(now);
  if (Number.isNaN(at.getTime()) || Number.isNaN(ref.getTime())) return false;
  return ref.getTime() >= at.getTime();
}
function normalizeMountExpiry(raw) {
  if (!raw || typeof raw !== "object") return null;
  const value = Number(raw.value);
  const unit = raw.unit;
  if (!Number.isFinite(value) || value <= 0) return null;
  if (typeof unit !== "string" || !MOUNT_LIFETIME_UNITS.includes(unit)) {
    return null;
  }
  return { value: Math.round(value), unit };
}

// src/mount-session.ts
function describeCapabilities(caps) {
  if (caps.helperPresent) return { delivery: "kernel", warnings: [] };
  return {
    delivery: "mirror",
    warnings: [
      `native ${caps.driver} helper not found${caps.helperPath ? ` (expected ${caps.helperPath})` : ""}; using the mirror daemon`
    ]
  };
}
function defaultSessionPaths(mountpoint, baseDir) {
  const slug = mountpoint.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 120) || "mount";
  const cacheDir = `${baseDir.replace(/[\\/]+$/, "")}/cache/${slug}`;
  return { cacheDir, journalPath: `${cacheDir}.journal.jsonl` };
}
function normalizeMountSession(input, opts) {
  const warnings = [];
  const now = (opts.now ?? (() => /* @__PURE__ */ new Date()))().toISOString();
  const { delivery: fallback, warnings: capWarnings } = describeCapabilities(opts.caps);
  warnings.push(...capWarnings);
  const mountpoint = String(input.mountpoint ?? "").trim();
  if (!isAbsolutePath3(mountpoint)) warnings.push(`mountpoint must be absolute: ${mountpoint}`);
  if (!isSafeMountRelPath(mountpoint)) warnings.push(`mountpoint has unsafe path segments`);
  const mode = input.mode === "read-write" ? "read-write" : "read-only";
  const delivery = input.delivery ?? fallback;
  const paths = defaultSessionPaths(mountpoint, opts.baseDir);
  return {
    session: {
      id: opts.id,
      workspaceId: String(input.workspaceId ?? "").trim(),
      identityKey: typeof input.identityKey === "string" && input.identityKey.trim() ? input.identityKey.trim() : void 0,
      remoteFolderId: input.remoteFolderId ?? null,
      remoteFolderPath: normalizeMountPath(input.remoteFolderPath ?? "/"),
      mountpoint,
      mode,
      delivery,
      state: "stopped",
      cacheDir: paths.cacheDir,
      journalPath: paths.journalPath,
      volumeName: input.volumeName ?? "Nexus",
      expiresAfter: normalizeMountExpiry(input.expiresAfter),
      expiresAt: null,
      persistAcrossRestarts: input.persistAcrossRestarts === true,
      createdAt: now,
      updatedAt: now,
      error: null
    },
    warnings
  };
}
function normalizePersistedMountSession(raw) {
  return {
    ...raw,
    expiresAfter: normalizeMountExpiry(raw.expiresAfter),
    expiresAt: typeof raw.expiresAt === "string" ? raw.expiresAt : null,
    persistAcrossRestarts: raw.persistAcrossRestarts === true
  };
}
function normalizeMountPath(path) {
  const trimmed = String(path ?? "").trim().replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/\/+$/g, "");
  if (!trimmed || trimmed === "/") return "/";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}
function validateMountSessions(sessions) {
  const issues = [];
  const byMount = /* @__PURE__ */ new Map();
  for (const s of sessions) {
    const key = s.mountpoint.replace(/[\\/]+$/g, "").toLowerCase();
    byMount.set(key, (byMount.get(key) ?? 0) + 1);
  }
  for (const s of sessions) {
    if (!s.mountpoint || !isAbsolutePath3(s.mountpoint)) {
      issues.push({ id: s.id, message: "mountpoint must be absolute" });
    }
    const key = s.mountpoint.replace(/[\\/]+$/g, "").toLowerCase();
    if ((byMount.get(key) ?? 0) > 1) {
      issues.push({ id: s.id, message: "another mount already uses this mountpoint" });
    }
  }
  return issues;
}
function sessionDriver(platform) {
  return driverForPlatform(platform);
}
function isAbsolutePath3(p) {
  if (!p) return false;
  return p.startsWith("/") || /^[A-Za-z]:[\\/]/.test(p) || p.startsWith("\\\\");
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  CONFLICT_POLICIES,
  DEFAULT_EXCLUDES,
  MOUNT_LIFETIME_UNITS,
  SYNC_MODES,
  StorageCommandError,
  addSyncBinding,
  base64ToBytes,
  buildMountPlan,
  bytesToBase64,
  computeExpiresAt,
  createStorageClient,
  decideConflict,
  defaultSessionPaths,
  describeCapabilities,
  driverForPlatform,
  emptySyncState,
  envelopeFailed,
  findSyncBinding,
  isExcluded,
  isExpired,
  isSafeMountRelPath,
  joinRemotePath,
  makeJournalEntry,
  mountExpiryMs,
  normalizeMountExpiry,
  normalizeMountPath,
  normalizeMountSession,
  normalizePersistedMountSession,
  normalizeRemotePath,
  normalizeSyncBinding,
  orderJournal,
  parseFileRecord,
  parseRevisionRow,
  planDeletions,
  pruneSyncState,
  reconcile,
  recordSyncState,
  removeSyncBinding,
  resolveFolderIdByPath,
  sameContent,
  sessionDriver,
  syncedRevisionOf,
  toCollectionItemRef,
  toRemoteEntries,
  unwrapEnvelope,
  updateSyncBinding,
  validateMountSessions,
  validateSyncBindings
});
