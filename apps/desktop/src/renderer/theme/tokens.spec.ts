import { describe, expect, it } from 'vitest';
import {
  DARK_TOKENS,
  LIGHT_TOKENS,
  THEME_TOKENS,
  normalizeThemeMode,
  resolveThemeMode,
} from './tokens.js';

describe('desktop theme tokens', () => {
  it('defaults an unknown/absent mode to dark', () => {
    expect(normalizeThemeMode(undefined)).toBe('dark');
    expect(normalizeThemeMode('nope')).toBe('dark');
    expect(normalizeThemeMode('light')).toBe('light');
    expect(normalizeThemeMode('system')).toBe('system');
  });

  it('resolves system against the OS preference', () => {
    expect(resolveThemeMode('light', true)).toBe('light');
    expect(resolveThemeMode('dark', false)).toBe('dark');
    expect(resolveThemeMode('system', true)).toBe('dark');
    expect(resolveThemeMode('system', false)).toBe('light');
  });

  it('ships distinct light and dark palettes', () => {
    expect(THEME_TOKENS.dark).toBe(DARK_TOKENS);
    expect(THEME_TOKENS.light).toBe(LIGHT_TOKENS);
    expect(DARK_TOKENS.bg).not.toBe(LIGHT_TOKENS.bg);
    expect(DARK_TOKENS.text).not.toBe(LIGHT_TOKENS.text);
  });
});
