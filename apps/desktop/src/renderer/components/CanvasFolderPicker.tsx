import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { createStorageClient, type StorageCommandSender } from '@nexus/storage-browser';

export type CanvasFolderPick = {
  /** Empty string means the workspace root. */
  folderId: string;
  name: string;
  /** Display path from the workspace root, e.g. `/nexus/org/canvas`. */
  path: string;
  /** The selected folder already looks like a canvas (manifest.json / name). */
  isCanvas: boolean;
  canvasName?: string;
  entry?: string;
};

type FolderRow = { id: string; name: string; parentFolderId?: string | null; depth: number; path: string };

function buildRows(
  folders: Array<{ id: string; name: string; parentFolderId?: string | null }>,
): { rows: FolderRow[]; byId: Map<string, FolderRow> } {
  const byId = new Map<string, FolderRow>();
  const pathOf = (id: string | null | undefined): { path: string; depth: number } => {
    const parts: string[] = [];
    let cur = id;
    let guard = 0;
    while (cur && guard < 128) {
      guard += 1;
      const row = byId.get(cur) ?? folders.find((f) => f.id === cur);
      if (!row) break;
      parts.unshift(row.name);
      cur = row.parentFolderId;
    }
    return { path: `/ ${parts.join('/')}`.replace('/ ', '/'), depth: parts.length };
  };
  for (const folder of folders) byId.set(folder.id, { ...folder, depth: 0, path: '' });
  const rows = folders.map((folder) => {
    const { path, depth } = pathOf(folder.id);
    const row: FolderRow = { ...folder, depth: Math.max(0, depth - 1), path };
    byId.set(folder.id, row);
    return row;
  });
  rows.sort((a, b) => a.path.localeCompare(b.path));
  return { rows, byId };
}

/**
 * Folder picker for canvases. Reuses the shared storage client (the same
 * `@nexus/storage-browser` rail the explorer uses) so shared/org folders obey
 * the server-side ACL, and detects a canvas folder (`manifest.json` or a
 * `.canvas.md` name) so the caller can offer "open existing" instead.
 */
export function CanvasFolderPicker({
  send,
  workspaceId,
  workspaceName,
  initialFolderId,
  onPick,
  onClose,
}: {
  send: StorageCommandSender;
  workspaceId: string;
  workspaceName?: string;
  initialFolderId?: string;
  onPick: (pick: CanvasFolderPick) => void;
  onClose: () => void;
}) {
  const client = useMemo(() => createStorageClient(send), [send]);
  const [folders, setFolders] = useState<FolderRow[] | null>(null);
  const [byId, setById] = useState<Map<string, FolderRow>>(new Map());
  const [selectedId, setSelectedId] = useState<string>(initialFolderId ?? '');
  const [pick, setPick] = useState<CanvasFolderPick | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void client
      .folderTree(workspaceId)
      .then((rows) => {
        if (cancelled) return;
        const built = buildRows(rows);
        setFolders(built.rows);
        setById(built.byId);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, [client, workspaceId]);

  // Detect a canvas in the selected folder (best-effort; never blocks the picker).
  useEffect(() => {
    let cancelled = false;
    const folder = selectedId ? byId.get(selectedId) : undefined;
    const base: CanvasFolderPick = {
      folderId: selectedId,
      name: folder?.name ?? workspaceName ?? 'Root',
      path: folder?.path ?? '/',
      isCanvas: false,
    };
    setPick(base);
    setDetecting(true);
    void client
      .listBucketFiles({ workspaceId, folderId: selectedId || null, limit: 200 })
      .then(async (page) => {
        if (cancelled) return;
        const manifest = page.items.find((file) => file.name.toLowerCase() === 'manifest.json');
        const nameLooksCanvas = /\.canvas\.md$/i.test(folder?.name ?? '');
        if (!manifest && !nameLooksCanvas) {
          setPick(base);
          return;
        }
        let canvasName = (folder?.name ?? '').replace(/\.canvas\.md$/i, '') || undefined;
        let entry: string | undefined;
        if (manifest) {
          try {
            const raw: any = await send('anx.storage.file.read-text', { fileId: manifest.id });
            const body = raw?.responseObject ?? raw?.data ?? raw;
            const content = typeof body?.content === 'string' ? body.content : '';
            if (content) {
              const parsed = JSON.parse(content);
              if (typeof parsed?.name === 'string') canvasName = parsed.name;
              if (typeof parsed?.entry === 'string') entry = parsed.entry;
            }
          } catch {
            // Keep the folder-name fallback.
          }
        }
        if (!cancelled) setPick({ ...base, isCanvas: true, canvasName, entry });
      })
      .catch(() => {
        if (!cancelled) setPick(base);
      })
      .finally(() => {
        if (!cancelled) setDetecting(false);
      });
    return () => {
      cancelled = true;
    };
  }, [byId, client, selectedId, send, workspaceId, workspaceName]);

  const confirm = useCallback(() => {
    if (pick) onPick(pick);
  }, [pick, onPick]);

  const bg = 'var(--nx-surface, #12181e)';
  const border = 'var(--nx-border-soft, #2a3642)';
  const text = 'var(--nx-text, #e8eef6)';
  const muted = 'var(--nx-text-muted, #93a1b0)';
  const rowStyle = (active: boolean): CSSProperties => ({
    display: 'block',
    width: '100%',
    textAlign: 'left',
    padding: '4px 8px',
    border: 0,
    background: active ? 'var(--nx-surface-active, #223040)' : 'transparent',
    color: text,
    font: 'inherit',
    fontSize: 12,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  });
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
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.5)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Choose a canvas folder"
    >
      <div style={{ width: 480, maxWidth: '94vw', height: '70vh', display: 'flex', flexDirection: 'column', background: bg, color: text, border: `1px solid ${border}`, borderRadius: 12, overflow: 'hidden' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '10px 12px', borderBottom: `1px solid ${border}` }}>
          <strong style={{ fontSize: 13 }}>Choose folder{workspaceName ? ` · ${workspaceName}` : ''}</strong>
          <span style={{ flex: 1 }} />
          <button type="button" onClick={onClose} aria-label="Close" style={{ background: 'transparent', border: 0, color: muted, cursor: 'pointer' }}>
            ✕
          </button>
        </div>
        <div style={{ flex: 1, minHeight: 0, overflow: 'auto', padding: '4px 0' }}>
          <button type="button" style={rowStyle(selectedId === '')} onClick={() => setSelectedId('')}>
            / (workspace root)
          </button>
          {folders === null ? (
            <p style={{ padding: '8px 12px', color: muted, fontSize: 12 }}>Loading folders…</p>
          ) : (
            folders.map((folder) => (
              <button
                key={folder.id}
                type="button"
                style={{ ...rowStyle(folder.id === selectedId), paddingLeft: 8 + folder.depth * 14 }}
                title={folder.path}
                onClick={() => setSelectedId(folder.id)}
              >
                📁 {folder.name}
              </button>
            ))
          )}
          {folders && folders.length === 0 ? (
            <p style={{ padding: '8px 12px', color: muted, fontSize: 12 }}>No folders in this workspace.</p>
          ) : null}
        </div>
        {error ? <p style={{ margin: 0, padding: '0 12px 8px', color: '#ff7b72', fontSize: 12 }}>{error}</p> : null}
        <div style={{ borderTop: `1px solid ${border}`, padding: '8px 12px' }}>
          <p style={{ margin: '0 0 6px', fontSize: 11, color: muted }}>
            {detecting ? 'Checking folder…' : pick ? `${pick.path}${pick.isCanvas ? ' · canvas folder' : ''}` : ''}
          </p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button type="button" style={btn} onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              style={{ ...btn, borderColor: '#5aa9ff', color: '#5aa9ff' }}
              onClick={confirm}
              disabled={!pick || detecting}
            >
              Use this folder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
