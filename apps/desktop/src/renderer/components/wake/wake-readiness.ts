/**
 * Wake-word readiness (pure).
 *
 * Kept free of React and the bridge so it can be unit-tested in a plain node
 * environment. The dashboard component renders this; the settings panel feeds it
 * the live snapshot.
 */

import type {
  GpuSttEngineStatus,
  LocalVoiceState,
  VoiceBinaryStatus,
  WakeSettings,
  WakeSttStatus,
} from '../../bridge.js';

export type WakeReadinessLevel = 'green' | 'yellow' | 'red' | 'off';

export type WakeReadinessStep = {
  label: string;
  done: boolean;
  /** Settings section that fixes this step (omitted when nothing to do). */
  section?: 'wake' | 'localAi' | 'voice';
  actionLabel?: string;
};

export type WakeReadiness = {
  level: WakeReadinessLevel;
  title: string;
  summary: string;
  steps: WakeReadinessStep[];
  /** True when the effective dictation engine is the cloud. */
  cloud: boolean;
  /** True when a local GPU engine is installed and usable. */
  localGpu: boolean;
};

/**
 * Compute the readiness summary.
 *
 * Conservative by design:
 *  - **green** only when a local GPU speech engine is installed and a wake word
 *    is configured (fast, private, offline);
 *  - **yellow** when it works but through the cloud (or a local CPU engine);
 *  - **red** when no wake word is configured;
 *  - **off** when the master switch is disabled.
 */
export function computeWakeReadiness(input: {
  settings: WakeSettings;
  voice: LocalVoiceState | null;
  sttStatus: WakeSttStatus | null;
  binary: VoiceBinaryStatus | null;
  gpuStt: GpuSttEngineStatus | null;
}): WakeReadiness {
  const models = input.voice?.models ?? [];
  const installedStt = models.filter((m) => m.kind === 'stt' && m.installState === 'installed');
  const installedWake = models.filter((m) => m.kind === 'wake' && m.installState === 'installed');
  const runnerInstalled = input.binary?.installed === true;
  const localGpu =
    (input.gpuStt?.state === 'installed' && input.gpuStt?.gpuUsable === true) ||
    input.sttStatus?.backend === 'faster_whisper';
  const wakeConfigured =
    input.settings.autoMapAgents || input.settings.bindings.some((b) => b.enabled);
  // The effective dictation engine: an explicit cloud choice, or a local choice
  // that cannot run (no model / no runner) falls back to cloud. The engine lives
  // on the local-voice settings, not the wake settings.
  const localUsable = installedStt.length > 0 && runnerInstalled;
  const cloud = input.voice?.settings.sttEngine === 'cloud' || !localUsable;

  const steps: WakeReadinessStep[] = [
    {
      label: 'Wake words are turned on',
      done: input.settings.enabled,
      section: 'wake',
      actionLabel: 'Turn on',
    },
    {
      label: 'A wake word is configured',
      done: wakeConfigured,
      section: 'wake',
      actionLabel: 'Add one',
    },
    {
      label: installedStt.length
        ? `Local speech model installed${installedStt[0]?.label ? ` — ${installedStt[0].label}` : ''}`
        : installedWake.length
          ? 'Fixed-phrase wake model installed'
          : 'Install a local speech model (any phrase) or a wake-word model',
      done: installedStt.length > 0 || installedWake.length > 0,
      section: 'localAi',
      actionLabel: 'Install',
    },
    {
      label: runnerInstalled
        ? 'Speech engine runner installed'
        : 'Install the speech engine runner (one click)',
      done: runnerInstalled,
      section: 'localAi',
      actionLabel: 'Install',
    },
    {
      label: localGpu
        ? 'GPU speech engine active (fastest, private)'
        : 'GPU speech engine (optional — CPU works but lags speech)',
      done: localGpu,
      section: 'localAi',
      actionLabel: 'Set up',
    },
  ];

  let level: WakeReadinessLevel;
  let title: string;
  let summary: string;
  if (!input.settings.enabled) {
    level = 'off';
    title = 'Off';
    summary = 'Wake words are disabled. Turn them on to listen for a phrase on this device.';
  } else if (!wakeConfigured) {
    level = 'red';
    title = 'Needs setup';
    summary = 'No wake word is configured yet, so nothing can be detected.';
  } else if (!cloud && localGpu) {
    level = 'green';
    title = 'Ready — local GPU';
    summary = 'Wake words run on this device with the GPU speech engine. Fast and private.';
  } else if (!cloud) {
    level = 'yellow';
    title = 'Ready — local CPU';
    summary =
      'Wake words run on this device, but the CPU engine lags speech. Install the GPU engine for near-realtime wakes.';
  } else {
    level = 'yellow';
    title = 'Ready — cloud';
    summary =
      'Wake words work through cloud speech recognition, which is auto-selected. Audio leaves the device for dictation; install a local model to keep it on-device.';
  }

  return { level, title, summary, steps, cloud, localGpu };
}
