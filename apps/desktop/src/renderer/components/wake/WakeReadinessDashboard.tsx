/**
 * Wake-word readiness dashboard.
 *
 * A non-technical user should be able to glance at the top of the Wake words
 * settings page and see whether wake words will actually work, and — when they
 * will not — which single step is missing and where to fix it.
 *
 * The status computation is pure (`wake-readiness.ts`); this file only renders
 * it and wires the "fix" links to the settings navigation.
 */

import type { CSSProperties } from 'react';
import type {
  GpuSttEngineStatus,
  LocalVoiceState,
  VoiceBinaryStatus,
  WakeSettings,
  WakeSttStatus,
} from '../../bridge.js';
import { useSettingsNav } from '../settings/sections.js';
import { card, linkButton } from './parts.js';
import { computeWakeReadiness, type WakeReadinessLevel } from './wake-readiness.js';

const ACCENT: Record<WakeReadinessLevel, { border: string; bg: string; text: string; dot: string }> = {
  green: { border: '#2f7d5f', bg: 'var(--nx-success-bg, #0f1f18)', text: 'var(--nx-success, #8fe3c0)', dot: 'var(--nx-success, #4ade80)' },
  yellow: { border: '#6b5518', bg: 'var(--nx-warning-bg, #2a2312)', text: 'var(--nx-warning, #ffd479)', dot: 'var(--nx-warning, #fbbf24)' },
  red: { border: '#7a3b3b', bg: 'var(--nx-error-bg, #241314)', text: 'var(--nx-error, #f2a1a1)', dot: 'var(--nx-error, #f87171)' },
  off: { border: 'var(--nx-border, #2a333d)', bg: 'var(--nx-bg, #0f1419)', text: 'var(--nx-text-secondary, #9aa7b5)', dot: 'var(--nx-text-muted, #6b7784)' },
};

const pill = (color: string): CSSProperties => ({
  padding: '1px 9px',
  borderRadius: 999,
  border: `1px solid ${color}`,
  color,
  fontSize: 11,
  fontWeight: 600,
  whiteSpace: 'nowrap',
});

const hint: CSSProperties = { margin: 0, fontSize: 11, color: 'var(--nx-text-secondary, #9aa7b5)', lineHeight: 1.5 };

const stepRow: CSSProperties = {
  display: 'flex',
  alignItems: 'baseline',
  gap: 8,
  fontSize: 11,
  lineHeight: 1.5,
};

export function WakeReadinessDashboard({
  settings,
  voice,
  sttStatus,
  binary,
  gpuStt,
}: {
  settings: WakeSettings;
  voice: LocalVoiceState | null;
  sttStatus: WakeSttStatus | null;
  binary: VoiceBinaryStatus | null;
  gpuStt: GpuSttEngineStatus | null;
}) {
  const navigate = useSettingsNav();
  const readiness = computeWakeReadiness({ settings, voice, sttStatus, binary, gpuStt });
  const accent = ACCENT[readiness.level];

  return (
    <div
      style={{ ...card, borderColor: accent.border, background: accent.bg, gap: 8 }}
      data-nexus-wake-readiness={readiness.level}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ color: accent.dot, fontSize: 14 }} aria-hidden>
          ●
        </span>
        <strong style={{ fontSize: 12, color: 'var(--nx-text, #e8eef4)' }}>Wake word readiness</strong>
        <span style={{ flex: 1 }} />
        <span style={pill(accent.text)}>{readiness.title}</span>
      </div>
      <p style={{ ...hint, color: accent.text }}>{readiness.summary}</p>

      <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 3 }}>
        {readiness.steps.map((step) => (
          <li key={step.label} style={stepRow}>
            <span style={{ color: step.done ? 'var(--nx-success, #4ade80)' : accent.dot, flexShrink: 0 }}>
              {step.done ? '✓' : '•'}
            </span>
            <span style={{ color: step.done ? 'var(--nx-success, #8fe3c0)' : 'var(--nx-text-soft, #cbd5e1)', flex: 1 }}>{step.label}</span>
            {!step.done && step.section ? (
              <button
                type="button"
                style={linkButton}
                onClick={() => navigate(step.section!)}
                title="Open the settings section that fixes this"
              >
                {step.actionLabel ?? 'Fix'}
              </button>
            ) : null}
          </li>
        ))}
      </ul>

      <div
        style={{
          marginTop: 2,
          paddingTop: 8,
          borderTop: '1px solid var(--nx-border-soft, #222b34)',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}
      >
        <span style={{ fontSize: 11, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          <strong style={{ color: 'var(--nx-text-soft, #cbd5e1)' }}>Cloud fallback:</strong>{' '}
          {readiness.cloud
            ? 'cloud speech recognition is auto-selected — it works without local models, but audio leaves the device for dictation.'
            : 'a local engine is active; cloud is only used if you switch the engine or the local one is unavailable.'}
        </span>
        <span style={{ fontSize: 11, color: 'var(--nx-text-secondary, #9aa7b5)' }}>
          <strong style={{ color: 'var(--nx-text-soft, #cbd5e1)' }}>Live preview &amp; re-transcribe:</strong> while you
          speak, the on-device engine shows a live preview. If the transcript looks wrong, use{' '}
          <em>Re-transcribe</em> in the wake card to redo it with cloud STT — the audio is kept until
          you send.
        </span>
      </div>
    </div>
  );
}
