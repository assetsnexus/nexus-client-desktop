import { describe, expect, it } from 'vitest';
import { DEFAULT_THEME_SETTINGS, normalizeThemeSettings } from './ipc.js';

describe('normalizeThemeSettings', () => {
  it('defaults to auto-by-time, light 06:00–20:00', () => {
    expect(normalizeThemeSettings(undefined)).toMatchObject({
      auto: true,
      lightStartHour: 6,
      lightEndHour: 20,
      manualThemeId: 'dark',
      lightThemeId: 'light',
      darkThemeId: 'dark',
    });
  });

  it('migrates a legacy theme string', () => {
    expect(normalizeThemeSettings('light')).toMatchObject({ auto: false, manualThemeId: 'light' });
    expect(normalizeThemeSettings('dark')).toMatchObject({ auto: false, manualThemeId: 'dark' });
    expect(normalizeThemeSettings('system')).toMatchObject({ auto: true });
  });

  it('clamps hours and keeps configured theme ids', () => {
    const settings = normalizeThemeSettings({
      auto: false,
      lightStartHour: -5,
      lightEndHour: 99,
      manualThemeId: 'midnight',
      lightThemeId: 'day',
      darkThemeId: 'midnight',
    });
    expect(settings.lightStartHour).toBe(0);
    expect(settings.lightEndHour).toBe(23);
    expect(settings.manualThemeId).toBe('midnight');
    expect(settings.lightThemeId).toBe('day');
    expect(settings.darkThemeId).toBe('midnight');
  });

  it('ignores blank ids and bad booleans', () => {
    const settings = normalizeThemeSettings({ auto: 'yes', manualThemeId: '   ' });
    expect(settings.auto).toBe(DEFAULT_THEME_SETTINGS.auto);
    expect(settings.manualThemeId).toBe(DEFAULT_THEME_SETTINGS.manualThemeId);
  });
});
