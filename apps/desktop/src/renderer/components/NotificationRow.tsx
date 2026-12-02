/**
 * One notification row in the inbox list.
 *
 * Mirrors the home-screen notification applet (`@nexus/chat-react` ChatHome):
 * a compact row with a round avatar, a title line (priority badge + title), a
 * two-line body, tags, and a right-aligned meta column (originator + time +
 * mark-read). Action CTAs render below the row.
 */

import { useCallback, useState, type CSSProperties } from 'react';
import type {
  NotificationRow as NotificationRowData,
  NotificationVisibleAction,
} from '../../shared/notifications.js';
import { useI18n } from '../i18n/index.js';

const rowStyle = (unread: boolean): CSSProperties => ({
  position: 'relative',
  display: 'flex',
  gap: 8,
  alignItems: 'flex-start',
  padding: 8,
  borderRadius: 8,
  background: unread
    ? 'color-mix(in srgb, var(--nx-info, #4c8bf5) 8%, transparent)'
    : 'transparent',
});

const unreadDotStyle: CSSProperties = {
  position: 'absolute',
  left: 2,
  top: 16,
  width: 4,
  height: 4,
  borderRadius: '50%',
  background: 'var(--nx-info, #4c8bf5)',
};

const avatarStyle: CSSProperties = {
  width: 28,
  height: 28,
  borderRadius: '50%',
  flexShrink: 0,
  objectFit: 'cover',
  background: 'var(--nx-border, #2a333d)',
};

const avatarFallbackStyle: CSSProperties = {
  ...avatarStyle,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--nx-text, #e8eef4)',
  fontSize: 11,
  fontWeight: 600,
};

const copyStyle: CSSProperties = {
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};

const titleRowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  flexWrap: 'wrap',
};

const titleStyle: CSSProperties = {
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--nx-text, #e8eef4)',
};

const bodyStyle: CSSProperties = {
  margin: 0,
  fontSize: 12,
  color: 'var(--nx-text-secondary, #9aa7b5)',
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  wordBreak: 'break-word',
};

const tagsStyle: CSSProperties = { display: 'flex', gap: 4, flexWrap: 'wrap' };

const tagStyle: CSSProperties = {
  fontSize: 10,
  padding: '0 6px',
  borderRadius: 999,
  background: 'color-mix(in srgb, var(--nx-info, #4c8bf5) 12%, transparent)',
  color: 'var(--nx-text-muted, #6b7784)',
};

const metaStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: 2,
  fontSize: 11,
  color: 'var(--nx-text-muted, #6b7784)',
  whiteSpace: 'nowrap',
  flexShrink: 0,
};

const sourceStyle: CSSProperties = {
  fontSize: 10,
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'var(--nx-text-secondary, #9aa7b5)',
  maxWidth: 160,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

const linkButtonStyle: CSSProperties = {
  border: 0,
  background: 'transparent',
  color: 'var(--nx-info, #4c8bf5)',
  fontSize: 11,
  cursor: 'pointer',
  padding: 0,
};

const priorityStyle = (color: string): CSSProperties => ({
  fontSize: 9,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  lineHeight: 1.6,
  padding: '0 6px',
  borderRadius: 999,
  border: `1px solid ${color}`,
  color,
});

const actionStyle: CSSProperties = {
  padding: '4px 9px',
  borderRadius: 7,
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  cursor: 'pointer',
  fontSize: 12,
};

const actionTint: Record<NotificationVisibleAction['style'], string> = {
  primary: 'var(--nx-info, #4c8bf5)',
  secondary: 'var(--nx-border-strong, #3a4654)',
  danger: 'var(--nx-error, #b4553f)',
  link: 'var(--nx-border, #2a333d)',
};

const PRIORITY_COLOR: Record<string, string> = {
  highest: 'var(--nx-error, #b91c1c)',
  high: 'var(--nx-warning, #b45309)',
  normal: 'var(--nx-text-muted, #6b7784)',
  low: 'var(--nx-text-muted, #6b7784)',
  lowest: 'var(--nx-text-muted, #6b7784)',
};

/** Shown until the originator name resolves (or when it cannot be resolved). */
const SOURCE_FALLBACK_LABEL: Record<string, string> = {
  app: 'App',
  asset: 'Asset',
  ai_employee: 'AI agent',
  org: 'Organization',
  system: 'Nexus',
  user: 'User',
};

function initials(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

/** Relative time in the active locale, falling back to a short date. */
export function formatRelativeTime(iso: string | null, locale: string, now = Date.now()): string {
  if (!iso) return '';
  const time = Date.parse(iso);
  if (!Number.isFinite(time)) return '';
  const deltaSec = Math.round((time - now) / 1000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const abs = Math.abs(deltaSec);
  if (abs < 60) return rtf.format(deltaSec, 'second');
  if (abs < 3600) return rtf.format(Math.round(deltaSec / 60), 'minute');
  if (abs < 86_400) return rtf.format(Math.round(deltaSec / 3600), 'hour');
  if (abs < 604_800) return rtf.format(Math.round(deltaSec / 86_400), 'day');
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(time);
}

export function NotificationRow({
  row,
  actions,
  canUnmark,
  busy,
  onOpen,
  onToggleRead,
  onAction,
}: {
  row: NotificationRowData;
  actions: NotificationVisibleAction[];
  /** Whether the undo window still allows flipping a read row to unread. */
  canUnmark: boolean;
  busy: boolean;
  onOpen: () => void;
  onToggleRead: () => void;
  onAction: (action: NotificationVisibleAction) => void;
}) {
  const { t, locale } = useI18n();
  const unread = !row.readAt;
  const [expanded, setExpanded] = useState(false);
  const sourceLabel = row.sourceLabel || SOURCE_FALLBACK_LABEL[row.sourceKind] || '';
  const badgeKey =
    row.priority === 'highest'
      ? 'notifications.priority.highest'
      : row.priority === 'high'
        ? 'notifications.priority.high'
        : null;

  const open = useCallback(() => {
    if (row.body && row.body.length > 220) setExpanded((v) => !v);
    onOpen();
  }, [row.body, onOpen]);

  return (
    <article style={rowStyle(unread)} aria-label={row.title}>
      {unread ? <span style={unreadDotStyle} aria-hidden /> : null}
      {row.avatarUrl ? (
        <img src={row.avatarUrl} alt="" style={avatarStyle} />
      ) : (
        <span style={avatarFallbackStyle} aria-hidden>
          {initials(sourceLabel || row.title)}
        </span>
      )}
      <div style={copyStyle}>
        <button
          type="button"
          onClick={open}
          style={{ all: 'unset', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 2 }}
        >
          <span style={titleRowStyle}>
            {badgeKey ? (
              <span style={priorityStyle(PRIORITY_COLOR[row.priority] ?? 'var(--nx-text-muted, #6b7784)')}>
                {t(badgeKey)}
              </span>
            ) : null}
            <strong style={titleStyle}>{row.title}</strong>
          </span>
          {row.body ? (
            <span style={{ ...bodyStyle, ...(expanded ? { WebkitLineClamp: 'unset' } : {}) }}>
              {row.body}
            </span>
          ) : null}
        </button>
        {row.tags.length ? (
          <span style={tagsStyle}>
            {row.tags.slice(0, 3).map((tag) => (
              <span key={tag} style={tagStyle}>
                {tag}
              </span>
            ))}
          </span>
        ) : null}
      </div>
      <div style={metaStyle}>
        {sourceLabel ? <span style={sourceStyle}>{sourceLabel}</span> : null}
        <span>{formatRelativeTime(row.createdAt, locale)}</span>
        <button
          type="button"
          disabled={busy || (!unread && !canUnmark)}
          style={linkButtonStyle}
          onClick={onToggleRead}
        >
          {unread ? t('notifications.markRead') : t('notifications.markUnread')}
        </button>
      </div>
      {actions.length ? (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginLeft: 36, marginTop: 4 }}>
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={busy}
              style={{ ...actionStyle, borderColor: actionTint[action.style] }}
              onClick={() => onAction(action)}
            >
              {action.label}
            </button>
          ))}
        </div>
      ) : null}
    </article>
  );
}
