/**
 * Settings → General.
 *
 * The interface language for this desktop client, the start-at-sign-in switch
 * (with the effective OS registration and a manual how-to), the tray-icon badge
 * sources, and the optional agent to open in a pinned companion on a sign-in
 * launch.
 */

import { useCallback, useEffect, useState } from 'react';
import { LanguageSelector } from '../LanguageSelector.js';
import { useI18n } from '../../i18n/index.js';
import {
  bridge,
  type AutostartCompanionSettings,
  type AutostartStatus,
  type TrayBadgeSettings,
  type UiThemeMode,
  type WakeAgentRow,
} from '../../bridge.js';
import { announceThemeMode } from '../../theme/apply.js';
import {
  CheckboxField,
  Field,
  SectionCard,
  settingsGhostButton,
  settingsHint,
  settingsInput,
} from './settings-ui.js';

export function GeneralSection() {
  const { t } = useI18n();
  const [autostart, setAutostart] = useState<AutostartStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [trayBadge, setTrayBadge] = useState<TrayBadgeSettings | null>(null);
  const [theme, setTheme] = useState<UiThemeMode>('dark');
  const [autostartCompanion, setAutostartCompanion] =
    useState<AutostartCompanionSettings | null>(null);
  const [agents, setAgents] = useState<WakeAgentRow[]>([]);

  useEffect(() => {
    // A renderer newer than the running preload must degrade, not crash.
    if (typeof bridge.getAutostartStatus !== 'function') {
      setAutostart({ supported: false, enabled: false, platform: 'unknown', reason: 'unavailable' });
    } else {
      void bridge
        .getAutostartStatus()
        .then(setAutostart)
        .catch(() => setAutostart(null));
    }
    void bridge
      .getUiSettings()
      .then((ui) => {
        setTrayBadge(ui.trayBadge);
        setAutostartCompanion(ui.autostartCompanion);
        setTheme(ui.theme);
      })
      .catch(() => undefined);
    void bridge.wakeListAgents().then(setAgents).catch(() => setAgents([]));
  }, []);

  const toggleAutostart = useCallback(async (next: boolean) => {
    if (typeof bridge.setAutostart !== 'function') return;
    setBusy(true);
    try {
      setAutostart(await bridge.setAutostart(next));
    } finally {
      setBusy(false);
    }
  }, []);

  const patchTrayBadge = useCallback(
    async (next: Partial<TrayBadgeSettings>) => {
      if (!trayBadge) return;
      const saved = await bridge.setUiSettings({ trayBadge: { ...trayBadge, ...next } });
      setTrayBadge(saved.trayBadge);
    },
    [trayBadge],
  );

  const selectTheme = useCallback(async (next: UiThemeMode) => {
    setTheme(next);
    // Apply immediately (no wait for the round-trip), then persist.
    announceThemeMode(next);
    try {
      const saved = await bridge.setUiSettings({ theme: next });
      setTheme(saved.theme);
    } catch {
      /* keep the applied theme; the next read reconciles */
    }
  }, []);

  const patchCompanion = useCallback(
    async (next: Partial<AutostartCompanionSettings>) => {
      if (!autostartCompanion) return;
      const saved = await bridge.setUiSettings({
        autostartCompanion: { ...autostartCompanion, ...next },
      });
      setAutostartCompanion(saved.autostartCompanion);
    },
    [autostartCompanion],
  );

  const selectCompanionAgent = useCallback(
    async (contactId: string) => {
      if (!contactId) {
        const saved = await bridge.setUiSettings({ autostartCompanion: null });
        setAutostartCompanion(saved.autostartCompanion);
        return;
      }
      const agent = agents.find((a) => a.contactId === contactId);
      const next: AutostartCompanionSettings = {
        contactId,
        virtualEmployeeId: agent?.virtualEmployeeId ?? null,
        agentId: agent?.agentId ?? null,
        title: agent?.name ?? null,
        avatarUrl: null,
        pingOnStart: autostartCompanion?.pingOnStart ?? false,
        forceTts: autostartCompanion?.forceTts ?? false,
      };
      const saved = await bridge.setUiSettings({ autostartCompanion: next });
      setAutostartCompanion(saved.autostartCompanion);
    },
    [agents, autostartCompanion],
  );

  return (
    <>
      <SectionCard
        title="Appearance"
        help="Light for bright rooms, dark for low light. System follows this computer's OS setting."
      >
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }} role="group" aria-label="Colour theme">
          {(['light', 'dark', 'system'] as UiThemeMode[]).map((mode) => {
            const active = theme === mode;
            const label = mode === 'light' ? 'Light' : mode === 'dark' ? 'Dark' : 'System';
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => void selectTheme(mode)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  cursor: 'pointer',
                  fontSize: 13,
                  fontWeight: 600,
                  border: active
                    ? '1px solid var(--nx-accent-border, #3f6cb0)'
                    : '1px solid var(--nx-border-strong, #3a4654)',
                  background: active
                    ? 'var(--nx-accent, #2f5c9e)'
                    : 'var(--nx-surface-raised, #1c2430)',
                  color: active ? 'var(--nx-on-accent, #fff)' : 'var(--nx-text, #e8eef4)',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard title={t('settings.language')} help={t('settings.language.help')}>
        <LanguageSelector variant="field" />
      </SectionCard>

      <SectionCard title={t('settings.autostart.title')} help={t('settings.autostart.help')}>
        <CheckboxField
          checked={autostart?.enabled ?? false}
          disabled={busy || !autostart?.supported}
          onChange={(v) => void toggleAutostart(v)}
          label={t('settings.autostart.enabled')}
        />
        {autostart && !autostart.supported ? (
          <p style={settingsHint}>{t('settings.autostart.unsupported')}</p>
        ) : null}
        <button
          type="button"
          style={settingsGhostButton}
          onClick={() => setShowInfo((open) => !open)}
        >
          {t('settings.autostart.info')}
        </button>
        {showInfo ? <p style={settingsHint}>{t('settings.autostart.infoBody')}</p> : null}
        <p style={settingsHint}>
          On a sign-in launch the app starts in the tray (no window in front). Pick an agent below
          to open its pinned companion instead.
        </p>

        <Field label="Open an agent in a companion on sign-in" hint="Optional. Leave empty to start in the tray.">
          <select
            style={settingsInput}
            value={autostartCompanion?.contactId ?? ''}
            disabled={busy}
            onChange={(e) => void selectCompanionAgent(e.target.value)}
          >
            <option value="">None — start in the tray</option>
            {agents.map((agent) => (
              <option key={agent.contactId} value={agent.contactId}>
                {agent.name}
              </option>
            ))}
          </select>
        </Field>

        {autostartCompanion ? (
          <>
            <CheckboxField
              checked={autostartCompanion.pingOnStart}
              disabled={busy}
              onChange={(v) => void patchCompanion({ pingOnStart: v })}
              label="Send a “Client PC just started” message to this agent on boot"
            />
            <p style={settingsHint}>
              Privacy: this sends a short message to the agent when the computer starts, so the
              companion visibly comes alive. It is stored in the conversation like any other message.
            </p>
            <CheckboxField
              checked={autostartCompanion.forceTts}
              disabled={busy || !autostartCompanion.pingOnStart}
              onChange={(v) => void patchCompanion({ forceTts: v })}
              label="Speak the agent’s reply (auto TTS) for the boot message"
            />
          </>
        ) : null}
      </SectionCard>

      <SectionCard
        title="Tray icon badge"
        help="Choose what the tray icon counts. The badge shows the sum of the selected sources."
      >
        <CheckboxField
          checked={trayBadge?.notifications ?? false}
          disabled={!trayBadge}
          onChange={(v) => void patchTrayBadge({ notifications: v })}
          label="Unread notifications"
        />
        <CheckboxField
          checked={trayBadge?.chat ?? false}
          disabled={!trayBadge}
          onChange={(v) => void patchTrayBadge({ chat: v })}
          label="Unread chat messages"
        />
        <CheckboxField
          checked={trayBadge?.approvals ?? false}
          disabled={!trayBadge}
          onChange={(v) => void patchTrayBadge({ approvals: v })}
          label="Pending approvals"
        />
      </SectionCard>
    </>
  );
}
