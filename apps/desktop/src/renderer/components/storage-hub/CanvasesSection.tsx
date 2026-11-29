/**
 * Storage hub → Canvases.
 *
 * Lists the markdown documents and mini-apps living in the caller's storage
 * buckets. A canvas opens in its own window (the same `CanvasViewer` the Home
 * applet uses); creating one reuses the shared `CanvasCreateDialog` so the
 * bucket/path/visibility/template flow is identical everywhere.
 *
 * The list is read-only here — editing happens in the canvas window. The section
 * deliberately does not duplicate the Home applet's canvas list; it reads the
 * same `anx.workspace.list.all` rail and shapes the same rows.
 */

import { useCallback, useEffect, useState } from 'react';
import { bridge } from '../../bridge.js';
import { useI18n } from '../../i18n/index.js';
import {
  SectionCard,
  settingsButton,
  settingsGhostButton,
  settingsMuted,
  settingsRow,
  settingsTinyButton,
} from '../settings/settings-ui.js';
import {
  collectionBadge,
  collectionRowMeta,
  collectionRowName,
} from './collection-ui.js';
import {
  canvasKindLabel,
  loadCanvases,
  type CanvasListRow,
} from '../../storage/canvas-collections.js';
import { useRegionClient } from './use-region-client.js';
import { CanvasCreateDialog, type CanvasCreateResultRef } from '../CanvasCreateDialog.js';

export function CanvasesSection() {
  const { t } = useI18n();
  const { client, ready } = useRegionClient();
  const [rows, setRows] = useState<CanvasListRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  /** Bumped by Refresh to re-run the load. */
  const [reload, setReload] = useState(0);

  useEffect(() => {
    if (!client) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    void loadCanvases(client)
      .then((page) => {
        if (!cancelled) setRows(page.items);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'failed to load canvases');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [client, reload]);

  const openCanvas = useCallback((row: CanvasListRow) => {
    void bridge.canvasOpen({
      ...(row.fileId ? { fileId: row.fileId } : {}),
      ...(row.folderId ? { folderId: row.folderId } : {}),
      workspaceId: row.workspaceId,
      name: row.label,
    });
  }, []);

  const onCreated = useCallback((ref: CanvasCreateResultRef) => {
    setShowCreate(false);
    void bridge.canvasOpen({
      ...(ref.fileId ? { fileId: ref.fileId } : {}),
      ...(ref.folderId ? { folderId: ref.folderId } : {}),
      workspaceId: ref.workspaceId,
      name: ref.name,
    });
    setReload((n) => n + 1);
  }, []);

  return (
    <SectionCard title={t('storage.canvases.title')} help={t('storage.canvases.help')}>
      <div style={{ ...settingsRow, gap: 8 }}>
        <span style={settingsMuted}>
          {loading ? t('storage.canvases.loading') : t('storage.canvases.count', { count: rows.length })}
        </span>
        <span style={{ flex: 1 }} />
        <button type="button" style={settingsTinyButton} onClick={() => setReload((n) => n + 1)}>
          {t('storage.canvases.refresh')}
        </button>
        <button type="button" style={settingsButton} onClick={() => setShowCreate(true)}>
          {t('storage.canvases.create')}
        </button>
      </div>

      {!ready ? <p style={settingsMuted}>{t('storage.collections.loading')}</p> : null}
      {ready && !client ? <p style={settingsMuted}>{t('storage.collections.signedOut')}</p> : null}
      {error ? (
        <p style={{ ...settingsMuted, color: 'var(--nx-error, #f4a4a4)' }}>
          {t('storage.canvases.error', { error })}
        </p>
      ) : null}
      {!loading && !error && client && rows.length === 0 ? (
        <p style={settingsMuted}>{t('storage.canvases.empty')}</p>
      ) : null}

      {rows.length > 0 ? (
        <div>
          {rows.map((row) => (
            <div key={row.id}>
              <div style={settingsRow}>
                <strong style={collectionRowName}>{row.label}</strong>
                <span style={collectionBadge}>{canvasKindLabel(row.kind)}</span>
                <span style={{ flex: 1 }} />
                <button type="button" style={settingsGhostButton} onClick={() => openCanvas(row)}>
                  {t('storage.canvases.open')}
                </button>
              </div>
              <div style={collectionRowMeta}>
                <span>{row.workspaceName}</span>
                {row.updatedAt ? <span>{new Date(row.updatedAt).toLocaleDateString()}</span> : null}
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {showCreate && client ? (
        <CanvasCreateDialog
          identities={[]}
          sendAs={(_identityKey, command, payload) => client.send(command, payload)}
          fallbackCommand={{ send: (command, payload) => client.send(command, payload) }}
          theme="dark"
          onClose={() => setShowCreate(false)}
          onCreated={onCreated}
          onOpenExisting={(ref) => {
            setShowCreate(false);
            void bridge.canvasOpen({
              folderId: ref.folderId,
              workspaceId: ref.workspaceId,
              name: ref.name,
            });
          }}
        />
      ) : null}
    </SectionCard>
  );
}
