/**
 * Wake readiness dashboard — pure computation.
 *
 * The status must be conservative: green only for a local GPU engine + a
 * configured wake word, yellow for cloud / local CPU, red when nothing is
 * configured, off when the master switch is disabled.
 */
import { describe, expect, it } from 'vitest';
import type {
  GpuSttEngineStatus,
  LocalVoiceState,
  VoiceBinaryStatus,
  WakeSettings,
  WakeSttStatus,
} from '../../bridge.js';
import { computeWakeReadiness } from './wake-readiness.js';

function settings(over: Partial<WakeSettings> = {}): WakeSettings {
  return {
    enabled: true,
    bindings: [],
    autoMapAgents: false,
    autoMapMode: 'blocklist',
    autoMapIds: [],
    autoMapModelId: null,
    agentAliases: {},
    submitPhrases: [],
    activationMode: 'dictate',
    captureMode: 'batch',
    companionOnWake: false,
    reviewBeforeSend: true,
    activationTimeoutSeconds: 30,
    unsentPolicy: 'keep',
    ...over,
  } as WakeSettings;
}

function voice(over: { sttEngine?: 'cloud' | 'local'; sttInstalled?: boolean } = {}): LocalVoiceState {
  return {
    settings: { sttEngine: over.sttEngine ?? 'cloud' },
    models: over.sttInstalled
      ? [{ id: 'stt-1', kind: 'stt', label: 'Whisper Base', installState: 'installed' }]
      : [],
  } as unknown as LocalVoiceState;
}

const runner = (installed: boolean): VoiceBinaryStatus => ({ installed }) as VoiceBinaryStatus;
const gpu = (usable: boolean): GpuSttEngineStatus =>
  ({ state: usable ? 'installed' : 'missing', gpuUsable: usable }) as GpuSttEngineStatus;

describe('computeWakeReadiness', () => {
  it('is off when wake words are disabled', () => {
    const r = computeWakeReadiness({
      settings: settings({ enabled: false }),
      voice: voice(),
      sttStatus: null,
      binary: runner(true),
      gpuStt: gpu(true),
    });
    expect(r.level).toBe('off');
  });

  it('is red when no wake word is configured', () => {
    const r = computeWakeReadiness({
      settings: settings({ bindings: [] }),
      voice: voice({ sttInstalled: true }),
      sttStatus: null,
      binary: runner(true),
      gpuStt: gpu(true),
    });
    expect(r.level).toBe('red');
  });

  it('is green for a local GPU engine with a configured wake word', () => {
    const r = computeWakeReadiness({
      settings: settings({ bindings: [{ id: 'b', enabled: true } as never] }),
      voice: voice({ sttEngine: 'local', sttInstalled: true }),
      sttStatus: { backend: 'faster_whisper', ready: true } as WakeSttStatus,
      binary: runner(true),
      gpuStt: gpu(true),
    });
    expect(r.level).toBe('green');
    expect(r.localGpu).toBe(true);
    expect(r.cloud).toBe(false);
  });

  it('is yellow for cloud even with a wake word configured', () => {
    const r = computeWakeReadiness({
      settings: settings({ bindings: [{ id: 'b', enabled: true } as never] }),
      voice: voice({ sttEngine: 'cloud' }),
      sttStatus: null,
      binary: runner(false),
      gpuStt: null,
    });
    expect(r.level).toBe('yellow');
    expect(r.cloud).toBe(true);
  });

  it('is yellow for a local CPU engine (works but lags speech)', () => {
    const r = computeWakeReadiness({
      settings: settings({ bindings: [{ id: 'b', enabled: true } as never] }),
      voice: voice({ sttEngine: 'local', sttInstalled: true }),
      sttStatus: { backend: 'whisper_cpp', ready: true } as WakeSttStatus,
      binary: runner(true),
      gpuStt: gpu(false),
    });
    expect(r.level).toBe('yellow');
    expect(r.localGpu).toBe(false);
  });

  it('falls back to cloud when local is selected but no model is installed', () => {
    const r = computeWakeReadiness({
      settings: settings({ bindings: [{ id: 'b', enabled: true } as never] }),
      voice: voice({ sttEngine: 'local', sttInstalled: false }),
      sttStatus: null,
      binary: runner(false),
      gpuStt: null,
    });
    expect(r.cloud).toBe(true);
    expect(r.level).toBe('yellow');
  });

  it('marks the missing steps with a settings section to fix them', () => {
    const r = computeWakeReadiness({
      settings: settings({ bindings: [] }),
      voice: voice(),
      sttStatus: null,
      binary: runner(false),
      gpuStt: null,
    });
    const unmet = r.steps.filter((s) => !s.done);
    expect(unmet.length).toBeGreaterThan(0);
    expect(unmet.every((s) => Boolean(s.section))).toBe(true);
  });
});
