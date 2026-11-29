import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  canvasFileName,
  createCanvas,
  defaultCanvasPath,
  type CanvasCommandClient,
} from '@nexus/canvas';
import { createStorageClient } from '@nexus/storage-browser';
import { CanvasFolderPicker, type CanvasFolderPick } from './CanvasFolderPicker.js';

export type CanvasCreateResultRef = {
  fileId?: string;
  folderId?: string;
  workspaceId: string;
  name: string;
};

export type CanvasIdentityRef = {
  key: string;
  label: string;
  userId: string;
  orgId?: string;
};

type BucketOption = {
  id: string;
  name: string;
  identityKey: string;
  identityLabel: string;
  scope: 'private' | 'org';
  access: 'owned' | 'shared' | 'org';
  orgId?: string;
};

function tierForFolder(
  folder: CanvasFolderPick | null,
  bucket: BucketOption | null,
  visibility: 'org' | 'member',
): 'org' | 'user-known' {
  const segments = (folder?.path ?? '')
    .toLowerCase()
    .split('/')
    .filter(Boolean);
  const idx = segments.lastIndexOf('nexus');
  if (idx >= 0 && segments[idx + 1] === 'org') return 'org';
  if (idx >= 0 && segments[idx + 1] === 'org_members') return 'user-known';
  if (folder) return 'user-known';
  return bucket?.scope === 'org' && visibility === 'org' ? 'org' : 'user-known';
}

function accessLabel(access: BucketOption['access']): string {
  return access === 'owned' ? 'private' : access === 'shared' ? 'shared with me' : 'organisation';
}

/**
 * Create-canvas dialog. Loads every storage the signed-in identities can see
 * (own, org and shared-with-me) via the shared storage client, lets the user
 * pick an existing folder with the explorer-style picker, and detects a folder
 * that already is a canvas so it can be opened instead of duplicated.
 */
export function CanvasCreateDialog({
  identities,
  sendAs,
  fallbackCommand,
  theme = 'dark',
  onClose,
  onCreated,
  onOpenExisting,
}: {
  identities: CanvasIdentityRef[];
  sendAs: (identityKey: string, command: string, payload?: Record<string, unknown>) => Promise<unknown>;
  /** Single-identity client used when `identities` is empty. */
  fallbackCommand?: CanvasCommandClient;
  theme?: 'dark' | 'light';
  onClose: () => void;
  onCreated: (ref: CanvasCreateResultRef) => void;
  onOpenExisting: (ref: { workspaceId: string; folderId: string; name: string }) => void;
}) {
  const [buckets, setBuckets] = useState<BucketOption[] | null>(null);
  const [bucketId, setBucketId] = useState('');
  const [name, setName] = useState('');
  const [template, setTemplate] = useState<'markdown' | 'html'>('markdown');
  const [visibility, setVisibility] = useState<'org' | 'member'>('org');
  const [folder, setFolder] = useState<CanvasFolderPick | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const identityList = useMemo<CanvasIdentityRef[]>(() => {
    if (identities.length) return identities;
    return [{ key: '', label: 'Default', userId: '' }];
  }, [identities]);

  const sendFor = useCallback(
    (identityKey: string) =>
      (command: string, payload?: Record<string, unknown>) => {
        if (!identityKey && fallbackCommand) return fallbackCommand.send(command, payload);
        return sendAs(identityKey, command, payload);
      },
    [fallbackCommand, sendAs],
  );

  useEffect(() => {
    let cancelled = false;
    setBuckets(null);
    setError(null);
    void Promise.all(
      identityList.map(async (identity) => {
        const client = createStorageClient(sendFor(identity.key));
        const workspaces = await client.listWorkspaces().catch(() => []);
        return workspaces.map<BucketOption>((ws) => ({
          id: ws.id,
          name: ws.name,
          identityKey: identity.key,
          identityLabel: identity.label,
          scope: ws.orgId ? 'org' : 'private',
          access:
            ws.orgId && identity.orgId && ws.orgId === identity.orgId
              ? 'org'
              : ws.ownerUserId && ws.ownerUserId === identity.userId
                ? 'owned'
                : 'shared',
          ...(ws.orgId ? { orgId: ws.orgId } : {}),
        }));
      }),
    )
      .then((groups) => {
        if (cancelled) return;
        const flat = groups.flat();
        setBuckets(flat);
        if (flat.length) setBucketId(flat[0].id);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, [identityList, sendFor]);

  const bucket = useMemo(
    () => (buckets ?? []).find((row) => row.id === bucketId) ?? null,
    [buckets, bucketId],
  );
  const groups = useMemo(() => {
    const map = new Map<string, BucketOption[]>();
    for (const row of buckets ?? []) {
      const key = row.identityLabel || 'Storage';
      map.set(key, [...(map.get(key) ?? []), row]);
    }
    return [...map.entries()];
  }, [buckets]);

  const previewPath = useMemo(() => {
    if (folder) return folder.folderId ? `${folder.path}/${canvasFileName(name.trim() || 'canvas')}` : `/${canvasFileName(name.trim() || 'canvas')}`;
    return defaultCanvasPath({
      bucketScope: bucket?.scope ?? 'private',
      visibility,
      name: name.trim() || 'canvas',
    });
  }, [folder, bucket, visibility, name]);

  const submit = useCallback(async () => {
    if (!bucket) return;
    if (!name.trim()) {
      setError('Give the canvas a name.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await createCanvas(
        { send: sendFor(bucket.identityKey) },
        {
          workspaceId: bucket.id,
          bucketScope: bucket.scope,
          visibility: bucket.scope === 'org' ? visibility : undefined,
          name: name.trim(),
          template,
          folderId: folder?.folderId || undefined,
          encryptionTier: tierForFolder(folder, bucket, visibility),
        },
      );
      onCreated({
        fileId: result.fileId,
        folderId: result.folderId,
        workspaceId: result.workspaceId,
        name: canvasFileName(name.trim()),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }, [bucket, sendFor, name, template, visibility, folder, onCreated]);

  const dark = theme !== 'light';
  const bg = dark ? '#12181e' : '#ffffff';
  const border = dark ? '#2a3642' : '#d7dee6';
  const text = dark ? '#e8eef6' : '#1f2933';
  const muted = dark ? '#93a1b0' : '#646f7c';
  const field: CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '6px 8px',
    borderRadius: 6,
    border: `1px solid ${border}`,
    background: dark ? '#0e1318' : '#f6f8fa',
    color: text,
    font: 'inherit',
    fontSize: 12,
  };
  const label: CSSProperties = { fontSize: 11, color: muted, marginBottom: 3, display: 'block' };
  const btn: CSSProperties = {
    font: 'inherit',
    fontSize: 12,
    padding: '5px 12px',
    borderRadius: 6,
    border: `1px solid ${border}`,
    background: 'transparent',
    color: text,
    cursor: 'pointer',
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.45)' }} role="dialog" aria-modal="true">
      <div style={{ width: 480, maxWidth: '94vw', maxHeight: '92vh', overflow: 'auto', background: bg, color: text, border: `1px solid ${border}`, borderRadius: 12, padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <strong style={{ fontSize: 14 }}>New canvas</strong>
          <span style={{ flex: 1 }} />
          <button type="button" style={btn} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div>
          <label style={label} htmlFor="canvas-bucket">
            Storage (all identities, incl. shared)
          </label>
          <select
            id="canvas-bucket"
            style={field}
            value={bucketId}
            onChange={(e) => {
              setBucketId(e.target.value);
              setFolder(null);
            }}
            disabled={!buckets?.length || busy}
          >
            {groups.map(([identityLabel, rows]) => (
              <optgroup key={identityLabel} label={identityLabel}>
                {rows.map((row) => (
                  <option key={`${row.identityKey}:${row.id}`} value={row.id}>
                    {row.name} · {accessLabel(row.access)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {buckets === null ? (
            <p style={{ margin: '4px 0 0', fontSize: 11, color: muted }}>Loading storages…</p>
          ) : !buckets.length ? (
            <p style={{ margin: '4px 0 0', fontSize: 11, color: muted }}>No accessible storage was found.</p>
          ) : null}
        </div>

        <div>
          <label style={label} htmlFor="canvas-name">
            Name
          </label>
          <input
            id="canvas-name"
            style={field}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. ops-board"
            disabled={busy}
          />
        </div>

        <div>
          <label style={label} htmlFor="canvas-template">
            Template
          </label>
          <select
            id="canvas-template"
            style={field}
            value={template}
            onChange={(e) => setTemplate(e.target.value === 'html' ? 'html' : 'markdown')}
            disabled={busy}
          >
            <option value="markdown">Markdown document</option>
            <option value="html">Mini-app (HTML + manifest)</option>
          </select>
        </div>

        {bucket?.scope === 'org' ? (
          <div>
            <label style={label} htmlFor="canvas-visibility">
              Visible to
            </label>
            <select
              id="canvas-visibility"
              style={field}
              value={visibility}
              onChange={(e) => setVisibility(e.target.value === 'member' ? 'member' : 'org')}
              disabled={busy}
            >
              <option value="org">Everyone with access to the folder (/nexus/org)</option>
              <option value="member">Only me (/nexus/org_members)</option>
            </select>
          </div>
        ) : null}

        <div>
          <label style={label}>Folder</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ flex: 1, fontSize: 12, color: folder ? text : muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {folder ? folder.path : 'Default location'}
            </span>
            <button type="button" style={btn} onClick={() => setPickerOpen(true)} disabled={busy || !bucket}>
              Choose folder…
            </button>
            {folder ? (
              <button type="button" style={btn} onClick={() => setFolder(null)} disabled={busy}>
                Clear
              </button>
            ) : null}
          </div>
          <p style={{ margin: '4px 0 0', fontSize: 11, color: muted }}>Will be created at {previewPath}</p>
        </div>

        {folder?.isCanvas ? (
          <div style={{ border: `1px solid ${border}`, borderRadius: 8, padding: '8px 10px', background: dark ? '#1a232c' : '#f6f8fa' }}>
            <p style={{ margin: 0, fontSize: 12 }}>
              This folder is already a canvas{folder.canvasName ? ` (“${folder.canvasName}”)` : ''}.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <button
                type="button"
                style={{ ...btn, borderColor: '#5aa9ff', color: '#5aa9ff' }}
                onClick={() => {
                  if (!bucket) return;
                  onOpenExisting({
                    workspaceId: bucket.id,
                    folderId: folder.folderId,
                    name: folder.canvasName ?? folder.name,
                  });
                }}
              >
                Open existing canvas
              </button>
              <span style={{ alignSelf: 'center', fontSize: 11, color: muted }}>or create a nested canvas below it</span>
            </div>
          </div>
        ) : null}

        {error ? <p style={{ margin: 0, fontSize: 12, color: '#ff7b72' }}>{error}</p> : null}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button type="button" style={btn} onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button
            type="button"
            style={{ ...btn, borderColor: '#5aa9ff', color: '#5aa9ff' }}
            onClick={() => void submit()}
            disabled={busy || !bucket || !name.trim()}
          >
            {busy ? 'Creating…' : 'Create canvas'}
          </button>
        </div>
      </div>

      {pickerOpen && bucket ? (
        <CanvasFolderPicker
          send={sendFor(bucket.identityKey)}
          workspaceId={bucket.id}
          workspaceName={bucket.name}
          initialFolderId={folder?.folderId || undefined}
          onClose={() => setPickerOpen(false)}
          onPick={(pick) => {
            setFolder(pick);
            setPickerOpen(false);
          }}
        />
      ) : null}
    </div>
  );
}
