import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  canvasFileName,
  createCanvas,
  defaultCanvasPath,
  listCanvasBuckets,
  type CanvasBucket,
  type CanvasCommandClient,
} from '@nexus/canvas';

export type CanvasCreateResultRef = {
  fileId?: string;
  folderId?: string;
  workspaceId: string;
  name: string;
};

/**
 * Create-canvas dialog (markdown or HTML mini-app) for the Workspaces applet.
 * The path preview / base default comes from `defaultCanvasPath`, so the same
 * `/nexus/*` layout rules apply to desktop, mobile and portal.
 */
export function CanvasCreateDialog({
  command,
  theme = 'dark',
  onClose,
  onCreated,
}: {
  command: CanvasCommandClient;
  theme?: 'dark' | 'light';
  onClose: () => void;
  onCreated: (ref: CanvasCreateResultRef) => void;
}) {
  const [buckets, setBuckets] = useState<CanvasBucket[] | null>(null);
  const [bucketId, setBucketId] = useState('');
  const [name, setName] = useState('');
  const [template, setTemplate] = useState<'markdown' | 'html'>('markdown');
  const [visibility, setVisibility] = useState<'org' | 'member'>('org');
  const [basePath, setBasePath] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void listCanvasBuckets(command)
      .then((rows) => {
        if (cancelled) return;
        setBuckets(rows);
        if (rows.length) setBucketId(rows[0].id);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      cancelled = true;
    };
  }, [command]);

  const bucket = useMemo(
    () => (buckets ?? []).find((row) => row.id === bucketId) ?? null,
    [buckets, bucketId],
  );
  const scope = bucket?.scope ?? 'private';

  const previewPath = useMemo(() => {
    const slug = name.trim() || 'canvas';
    return defaultCanvasPath({
      bucketScope: scope,
      visibility,
      name: slug,
      basePath: basePath.trim() || null,
    });
  }, [scope, visibility, name, basePath]);

  const submit = useCallback(async () => {
    if (!bucket) return;
    if (!name.trim()) {
      setError('Give the canvas a name.');
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await createCanvas(command, {
        workspaceId: bucket.id,
        bucketScope: bucket.scope,
        visibility: bucket.scope === 'org' ? visibility : undefined,
        name: name.trim(),
        template,
        basePath: basePath.trim() || undefined,
      });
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
  }, [bucket, command, name, template, visibility, basePath, onCreated]);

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
      <div style={{ width: 440, maxWidth: '94vw', background: bg, color: text, border: `1px solid ${border}`, borderRadius: 12, padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <strong style={{ fontSize: 14 }}>New canvas</strong>
          <span style={{ flex: 1 }} />
          <button type="button" style={btn} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div>
          <label style={label} htmlFor="canvas-bucket">
            Bucket
          </label>
          <select
            id="canvas-bucket"
            style={field}
            value={bucketId}
            onChange={(e) => setBucketId(e.target.value)}
            disabled={!buckets?.length || busy}
          >
            {(buckets ?? []).map((row) => (
              <option key={row.id} value={row.id}>
                {row.name} ({row.scope})
              </option>
            ))}
          </select>
          {buckets && !buckets.length ? (
            <p style={{ margin: '4px 0 0', fontSize: 11, color: muted }}>No storage bucket is available yet.</p>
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

        {scope === 'org' ? (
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
              <option value="org">Everyone in the organisation (/nexus/org)</option>
              <option value="member">Only me (/nexus/org_members)</option>
            </select>
          </div>
        ) : null}

        <div>
          <label style={label} htmlFor="canvas-base">
            Folder (optional)
          </label>
          <input
            id="canvas-base"
            style={field}
            value={basePath}
            onChange={(e) => setBasePath(e.target.value)}
            placeholder="/nexus/canvas"
            disabled={busy}
          />
          <p style={{ margin: '4px 0 0', fontSize: 11, color: muted }}>Will be created at {previewPath}</p>
        </div>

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
    </div>
  );
}
