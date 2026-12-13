import {
  deriveAssetSplitFaceFromInstance,
  deriveAssetStatusFromSummary,
  type AssetInstanceStatusLike,
  type AssetSplitFaceStatus,
  type AssetStatusSummary,
  type AssetStatusTone,
} from '@nexus/asset-control';

const TONE_COLOR: Record<AssetStatusTone, string> = {
  ok: '#28a745',
  warn: '#e6a700',
  error: '#dc3545',
  unknown: '#6b7280',
};

type RowLike = AssetInstanceStatusLike & {
  id?: string;
  _id?: string;
  name?: string;
  blueprintId?: string;
};

export type AssetStatusRowLike = RowLike;

function statusFromRow(row: RowLike): AssetSplitFaceStatus {
  return deriveAssetSplitFaceFromInstance(row);
}

function Dot({ tone }: { tone: AssetStatusTone }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: 7,
        height: 7,
        borderRadius: '50%',
        background: TONE_COLOR[tone],
        flex: '0 0 auto',
      }}
    />
  );
}

export type AssetStatusPillProps = {
  summary?: AssetStatusSummary | null;
  row?: RowLike | null;
  layout?: 'bar' | 'stacked';
};

/** Split-face status: left = registry, right = edge heartbeat (the important one). */
export function AssetStatusPill({ summary, row, layout = 'bar' }: AssetStatusPillProps) {
  const status = summary ? deriveAssetStatusFromSummary(summary) : statusFromRow(row || {});
  const title = `${status.registry.label} · ${status.edge.label}\n${status.registry.detail}\n${status.edge.detail}`;
  const face = (tone: AssetStatusTone, label: string, bold = false) => (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '4px 9px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        color: tone === 'ok' ? '#1f7a33' : tone === 'warn' ? '#8a6100' : tone === 'error' ? '#a71d2a' : '#4a5568',
        fontWeight: bold ? 600 : 400,
      }}
    >
      <Dot tone={tone} />
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</span>
    </span>
  );
  return (
    <div
      title={title}
      style={{
        display: layout === 'stacked' ? 'flex' : 'inline-flex',
        flexDirection: layout === 'stacked' ? 'column' : 'row',
        alignItems: 'stretch',
        maxWidth: '100%',
        flexShrink: 1,
        border: '1px solid var(--nx-border, #2a333d)',
        borderRadius: layout === 'stacked' ? 10 : 999,
        background: 'var(--nx-surface-raised, #1c2430)',
        overflow: 'hidden',
        fontSize: 11,
        lineHeight: 1.2,
        verticalAlign: 'middle',
      }}
    >
      {face(status.registry.tone, status.registry.label)}
      <span
        aria-hidden="true"
        style={{
          width: layout === 'stacked' ? 'auto' : 1,
          height: layout === 'stacked' ? 1 : 'auto',
          background: 'var(--nx-border, #2a333d)',
          flex: '0 0 auto',
        }}
      />
      {face(status.edge.tone, status.edge.label, true)}
    </div>
  );
}
