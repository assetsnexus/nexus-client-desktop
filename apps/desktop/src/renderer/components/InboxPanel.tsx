/**
 * Combined inbox: Notifications + Approvals in one shell tab.
 *
 * Both surfaces are the same "what needs my attention" rail, so they share a
 * single menu item with a segmented switch instead of two top-level tabs.
 * Each panel keeps its own toolbar and data flow; this wrapper only owns the
 * switch and the layout that lets the panels fill the remaining space.
 */

import { useState, type CSSProperties } from 'react';
import { useI18n } from '../i18n/index.js';
import { NotificationsPanel } from './NotificationsPanel.js';
import { ApprovalsPanel } from './ApprovalsPanel.js';

type InboxTab = 'notifications' | 'approvals';

const root: CSSProperties = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
};

const switchRow: CSSProperties = {
  display: 'flex',
  gap: 0,
  padding: '12px 20px 0',
  flexShrink: 0,
};

const segment = (active: boolean): CSSProperties => ({
  padding: '7px 14px',
  border: '1px solid var(--nx-border-strong, #3a4654)',
  background: active ? 'var(--nx-surface-raised, #243244)' : 'var(--nx-surface-raised, #1c2430)',
  color: 'var(--nx-text, #e8eef4)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: active ? 600 : 400,
});

const body: CSSProperties = {
  position: 'relative',
  flex: 1,
  minHeight: 0,
};

export function InboxPanel({
  onOpenConversation,
  onUnreadChange,
  onAttentionChange,
}: {
  onOpenConversation?: (conversationId?: string) => void;
  onUnreadChange?: (unread: number) => void;
  onAttentionChange?: (attention: number) => void;
}) {
  const { t } = useI18n();
  const [tab, setTab] = useState<InboxTab>('notifications');

  return (
    <div style={root}>
      <div style={switchRow} role="tablist" aria-label={t('shell.tab.notifications')}>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'notifications'}
          style={{ ...segment(tab === 'notifications'), borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}
          onClick={() => setTab('notifications')}
        >
          {t('shell.tab.notifications')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'approvals'}
          style={{ ...segment(tab === 'approvals'), borderLeft: 'none', borderTopRightRadius: 8, borderBottomRightRadius: 8 }}
          onClick={() => setTab('approvals')}
        >
          {t('shell.tab.approvals')}
        </button>
      </div>
      <div style={body}>
        {tab === 'notifications' ? (
          <NotificationsPanel
            onOpenConversation={onOpenConversation}
            onUnreadChange={onUnreadChange}
            onAttentionChange={onAttentionChange}
          />
        ) : (
          <ApprovalsPanel />
        )}
      </div>
    </div>
  );
}
