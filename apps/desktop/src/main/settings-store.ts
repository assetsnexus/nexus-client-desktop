/**
 * Persisted connection settings.
 *
 * Stored as plain JSON in `userData` (no secrets here — tokens and device keys
 * live in the secure store). All three connection points are user-overridable.
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { app } from 'electron';
import { resolveConnectionConfig, type DesktopConnectionConfig } from '@nexus/node-core';
import { DEFAULT_NOTIFICATION_SETTINGS, normalizeCompanionDebugSettings, normalizeCompanionAvatarSettings, DEFAULT_COMPANION_AVATAR_SETTINGS, normalizeCompanionPlacementSettings, DEFAULT_COMPANION_PLACEMENT_SETTINGS, normalizeContactOverrides, normalizeVoiceModeSettings, DEFAULT_VOICE_MODE_SETTINGS, normalizeTrayBadgeSettings, normalizeAutostartCompanion, normalizeThemeSettings, type NotificationSettings, type CompanionDebugSettings, type CompanionAvatarSettings, type CompanionPlacementSettings, type ContactOverrides, type VoiceModeSettings, type TrayBadgeSettings, type AutostartCompanionSettings, type ThemeSettings } from '../shared/ipc.js';
import {
  DEFAULT_APP_DEFAULT_TTS,
  normalizeAppDefaultTts,
  type AppDefaultTtsSettings,
} from '../shared/tts.js';
import { DEFAULT_APP_LOCK_SETTINGS, normalizeAppLockSettings, type AppLockSettings } from '../shared/app-lock.js';
import {
  DEFAULT_AUDIO_SETTINGS,
  normalizeAudioSettings,
  type AudioSettings,
} from '../shared/audio.js';
import {
  DEFAULT_TRAY_APP_SETTINGS,
  normalizeTrayAppSettings,
  type TrayAppSettings,
} from '../shared/nexus-apps.js';

/**
 * Desktop UI preferences that are not secrets. `locale` is a BCP-47-ish tag
 * (`en`, `de`, …); the renderer validates it against the locales it ships and
 * falls back to the OS locale when it does not recognise the value.
 * `notifications` is validated here so a hand-edited settings file can never
 * produce an invalid card mode.
 */
export type UiSettings = {
  locale: string | null;
  /** UI colour theme. */
  theme: ThemeSettings;
  notifications: NotificationSettings;
  /** Last picked home country on the login screen (ISO 3166-1 alpha-2). */
  loginCountry: string | null;
  /** App PIN inactivity-lock preferences (the PIN itself lives in the secure store). */
  appLock: AppLockSettings;
  /** Tray "Nexus apps" visibility (allow/deny + custom entries). */
  trayApps: TrayAppSettings;
  /** What the tray icon badge counts; re-validated on every read. */
  trayBadge: TrayBadgeSettings;
  /** Companion 3D debug surfaces; re-validated on every read. */
  companionDebug: CompanionDebugSettings;
  /** Companion avatar behaviour (click nod); re-validated on every read. */
  companionAvatar: CompanionAvatarSettings;
  /** Companion spawn placement; re-validated on every read. */
  companionPlacement: CompanionPlacementSettings;
  /** Per-agent overrides (companion placement, open-on-message); re-validated on every read. */
  contactOverrides: ContactOverrides;
  /**
   * App-default reply voice (model + voice) for agents with no voice of their
   * own; re-validated on every read.
   */
  appDefaultTts: AppDefaultTtsSettings;
  /** Companion voice mode + interruption behaviour; re-validated on every read. */
  voiceModes: VoiceModeSettings;
  /** Audio device preferences; re-validated on every read. */
  audio: AudioSettings;
  /** Start the app at sign-in; applied by main on boot and on change. */
  autostart: boolean;
  /** Optional agent to open in a pinned companion on a sign-in launch. */
  autostartCompanion: AutostartCompanionSettings | null;
};

export { DEFAULT_NOTIFICATION_SETTINGS };

export type SettingsStore = {
  getConnectionConfig(): DesktopConnectionConfig;
  setConnectionConfig(patch: Partial<DesktopConnectionConfig>): DesktopConnectionConfig;
  getUiSettings(): UiSettings;
  setUiSettings(patch: Partial<UiSettings>): UiSettings;
};

type PersistedSettings = Partial<DesktopConnectionConfig> & { ui?: Partial<UiSettings> };

export function createSettingsStore(filePath?: string): SettingsStore {
  const path = filePath ?? join(app.getPath('userData'), 'settings.json');

  const read = (): PersistedSettings => {
    if (!existsSync(path)) return {};
    try {
      const raw = JSON.parse(readFileSync(path, 'utf8')) as Record<string, unknown>;
      return raw && typeof raw === 'object' ? (raw as PersistedSettings) : {};
    } catch {
      return {};
    }
  };

  const write = (value: PersistedSettings): void => {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify(value, null, 2), 'utf8');
  };

  const readUi = (raw: PersistedSettings): UiSettings => {
    const ui = raw.ui ?? {};
    return {
      locale: typeof ui.locale === 'string' && ui.locale.trim() ? ui.locale.trim() : null,
      theme: normalizeThemeSettings(ui.theme),
      notifications: readNotificationSettings(ui.notifications),
      loginCountry:
        typeof ui.loginCountry === 'string' && /^[A-Za-z]{2}$/.test(ui.loginCountry.trim())
          ? ui.loginCountry.trim().toUpperCase()
          : null,
      appLock: normalizeAppLockSettings(ui.appLock ?? DEFAULT_APP_LOCK_SETTINGS),
      // Re-validated on every read so a hand-edited file cannot inject a
      // non-http(s) custom URL into the tray.
      trayApps: normalizeTrayAppSettings(ui.trayApps ?? DEFAULT_TRAY_APP_SETTINGS),
      trayBadge: normalizeTrayBadgeSettings(ui.trayBadge),
      companionDebug: normalizeCompanionDebugSettings(ui.companionDebug),
      companionAvatar: normalizeCompanionAvatarSettings(
        ui.companionAvatar ?? DEFAULT_COMPANION_AVATAR_SETTINGS,
      ),
      companionPlacement: normalizeCompanionPlacementSettings(
        ui.companionPlacement ?? DEFAULT_COMPANION_PLACEMENT_SETTINGS,
      ),
      contactOverrides: normalizeContactOverrides(ui.contactOverrides),
      appDefaultTts: normalizeAppDefaultTts(ui.appDefaultTts ?? DEFAULT_APP_DEFAULT_TTS),
      voiceModes: normalizeVoiceModeSettings(ui.voiceModes ?? DEFAULT_VOICE_MODE_SETTINGS),
      audio: normalizeAudioSettings(ui.audio ?? DEFAULT_AUDIO_SETTINGS),
      // On by default: a messenger-style app should be reachable after sign-in.
      autostart: typeof ui.autostart === 'boolean' ? ui.autostart : true,
      autostartCompanion: normalizeAutostartCompanion(ui.autostartCompanion),
    };
  };

  return {
    getConnectionConfig() {
      return resolveConnectionConfig(read());
    },
    setConnectionConfig(patch) {
      const merged = { ...read(), ...patch };
      write(merged);
      return resolveConnectionConfig(merged);
    },
    getUiSettings() {
      return readUi(read());
    },
    setUiSettings(patch) {
      const current = read();
      const merged: UiSettings = { ...readUi(current), ...patch };
      // Re-validate: the patch may come from a renderer with a bad value.
      const next = readUi({ ...current, ui: merged });
      write({ ...current, ui: next });
      return next;
    },
  };
}

/**
 * Coerce a persisted/patched notifications block to valid values, falling back
 * per-field to the defaults. Unknown keys are dropped so the file stays clean.
 */
export function readNotificationSettings(raw: unknown): NotificationSettings {
  const value = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const bool = (key: keyof NotificationSettings): boolean =>
    typeof value[key] === 'boolean'
      ? (value[key] as boolean)
      : (DEFAULT_NOTIFICATION_SETTINGS[key] as boolean);
  return {
    enabled: bool('enabled'),
    cardMode: value.cardMode === 'title_only' ? 'title_only' : 'full',
    showSender: bool('showSender'),
    showPreview: bool('showPreview'),
    sound: bool('sound'),
    suppressWhenLocked: bool('suppressWhenLocked'),
    openCompanionOnMessage: bool('openCompanionOnMessage'),
    speakMessages: bool('speakMessages'),
  };
}
