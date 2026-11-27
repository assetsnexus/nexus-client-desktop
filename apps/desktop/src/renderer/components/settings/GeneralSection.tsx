/**
 * Settings → General.
 *
 * The interface language for this desktop client, plus the start-at-sign-in
 * switch. The switch shows the effective OS registration (read from main), is
 * disabled when the OS has no supported mechanism, and offers a short manual
 * how-to for each platform.
 */

import { useCallback, useEffect, useState } from 'react';
import { LanguageSelector } from '../LanguageSelector.js';
import { useI18n } from '../../i18n/index.js';
import { bridge, type AutostartStatus } from '../../bridge.js';
import {
  CheckboxField,
  SectionCard,
  settingsGhostButton,
  settingsHint,
} from './settings-ui.js';

export function GeneralSection() {
  const { t } = useI18n();
  const [autostart, setAutostart] = useState<AutostartStatus | null>(null);
  const [busy, setBusy] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    // A renderer newer than the running preload must degrade, not crash.
    if (typeof bridge.getAutostartStatus !== 'function') {
      setAutostart({ supported: false, enabled: false, platform: 'unknown', reason: 'unavailable' });
      return;
    }
    void bridge
      .getAutostartStatus()
      .then(setAutostart)
      .catch(() => setAutostart(null));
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

  return (
    <>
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
      </SectionCard>
    </>
  );
}
