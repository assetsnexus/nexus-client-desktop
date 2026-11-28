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
  DEFAULT_THEME_SETTINGS,
  type AutostartCompanionSettings,
  type AutostartStatus,
  type ThemeSettings,
  type TrayBadgeSettings,
  type WakeAgentRow,
} from '../../bridge.js';
import { announceTheme } from '../../theme/apply.js';
import {
  getThemeDefinitions,
  orderedThemeDefinitions,
} from '../../theme/tokens.js';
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
  const [theme, setTheme] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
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

  const patchTheme = useCallback(
    async (next: Partial<ThemeSettings>) => {
      const merged = { ...theme, ...next };
      setTheme(merged);
      // Apply immediately (no wait for the round-trip), then persist.
      announceTheme(merged);
      try {
        const saved = await bridge.setUiSettings({ theme: merged });
        setTheme(saved.theme);
      } catch {
        /* keep the applied theme; the next read reconciles */
      }
    },
    [theme],
  );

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

  const hours = Array.from({ length: 24 }, (_, i) => i);
  const formatHour = (h: number) => `${String(h).padStart(2, '0')}:00`;
  const manualThemes = orderedThemeDefinitions(theme.lightThemeId, theme.darkThemeId);

  return (
    <>
      <SectionCard
        title="Appearance"
        help="Auto switches by your local time of day. Choose which loaded theme fills the light and dark roles, or pick one manually."
      >
        <CheckboxField
          checked={theme.auto}
          onChange={(v) => void patchTheme({ auto: v })}
          label="Switch automatically by time of day (light by default)"
        />
        {theme.auto ? (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <label
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                fontSize: 12,
                color: 'var(--nx-text-secondary, #9aa7b5)',
              }}
            >
              <span>Light from (local time)</span>
              <select
                style={settingsInput}
                value={theme.lightStartHour}
                onChange={(e) => void patchTheme({ lightStartHour: Number(e.target.value) })}
              >
                {hours.map((h) => (
                  <option key={h} value={h}>
                    {formatHour(h)}
                  </option>
                ))}
              </select>
            </label>
            <label
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                fontSize: 12,
                color: 'var(--nx-text-secondary, #9aa7b5)',
              }}
            >
              <span>Light until (local time)</span>
              <select
                style={settingsInput}
                value={theme.lightEndHour}
                onChange={(e) => void patchTheme({ lightEndHour: Number(e.target.value) })}
              >
                {hours.map((h) => (
                  <option key={h} value={h}>
                    {formatHour(h)}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}

        <Field label="Light theme" hint="Used during the light period.">
          <select
            style={settingsInput}
            value={theme.lightThemeId}
            onChange={(e) => void patchTheme({ lightThemeId: e.target.value })}
          >
            {getThemeDefinitions().map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Dark theme" hint="Used during the dark period.">
          <select
            style={settingsInput}
            value={theme.darkThemeId}
            onChange={(e) => void patchTheme({ darkThemeId: e.target.value })}
          >
            {getThemeDefinitions().map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        </Field>

        {!theme.auto ? (
          <Field
            label="Theme"
            hint="Shown while automatic switching is off. Your configured dark and light themes come first."
          >
            <select
              style={settingsInput}
              value={theme.manualThemeId}
              onChange={(e) => void patchTheme({ manualThemeId: e.target.value })}
            >
              {manualThemes.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </Field>
        ) : null}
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
