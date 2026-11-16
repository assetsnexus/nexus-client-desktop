import { describe, expect, it } from 'vitest';
import { DICTIONARIES, EN_MESSAGES, SUPPORTED_LOCALES } from './locales.js';
import { APPROVALS_LOCALE_MESSAGES } from './locales-approvals.js';

/**
 * The approvals strings live in `locales-approvals.ts` and are merged into
 * `DICTIONARIES` at module load. These invariants fail loudly if a new locale is
 * added without approvals copy, or if a key drifts between the English source
 * and the per-locale blocks.
 */

const EN_APPROVALS_KEYS = Object.keys(APPROVALS_LOCALE_MESSAGES.en).sort();

describe('approvals locale messages', () => {
  it('provides an approvals block for every supported locale', () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(
        APPROVALS_LOCALE_MESSAGES[locale],
        `missing approvals block for ${locale}`,
      ).toBeDefined();
    }
  });

  it('every locale block matches the English key set exactly', () => {
    for (const locale of SUPPORTED_LOCALES) {
      expect(Object.keys(APPROVALS_LOCALE_MESSAGES[locale]).sort(), `${locale} key drift`).toEqual(
        EN_APPROVALS_KEYS,
      );
    }
  });

  it('surfaces the English keys in the source dictionary', () => {
    for (const key of EN_APPROVALS_KEYS) {
      expect(EN_MESSAGES).toHaveProperty(key);
    }
  });

  it('merges the keys into every runtime dictionary', () => {
    for (const locale of SUPPORTED_LOCALES) {
      for (const key of EN_APPROVALS_KEYS) {
        expect(DICTIONARIES[locale][key as keyof (typeof DICTIONARIES)[typeof locale]]).toBeTruthy();
      }
    }
  });
});
