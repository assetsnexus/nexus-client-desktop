// @vitest-environment jsdom
/**
 * Wake bottom bar — disabled state + config-error link.
 *
 * The bar used to disappear entirely when wake words were off, which made the
 * feature look absent. It must stay visible in a disabled state, and a
 * configuration error (e.g. "Choose a wake-word model first.") must link to the
 * wake settings instead of being a dead string.
 */
import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { state, openSettings } = vi.hoisted(() => ({
  state: {
    enabled: true,
    listening: true,
    activePhrases: ['Xeni'],
    level: 0.4,
    transcript: null as string | null,
    lastDetection: null as { phrase: string; agentId: string | null; at: number } | null,
    capturing: false,
    message: null as string | null,
  },
  openSettings: vi.fn(async () => true),
}));

vi.mock('../wake/director-host.js', () => ({
  useWakeState: () => state,
}));

vi.mock('../bridge.js', () => ({
  bridge: {
    openSettings,
    wakeSttStatus: async () => ({ ready: true, backend: 'faster_whisper' }),
  },
}));

vi.mock('./MicToggleBar.js', () => ({
  MicToggleBar: () => createElement('div', { 'data-testid': 'mic-toggle' }),
}));
vi.mock('./LiveTranscript.js', () => ({
  LiveTranscript: () => createElement('div', { 'data-testid': 'live-transcript' }),
}));

import { WakeBottomBar } from './WakeBottomBar.js';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

type Mounted = { container: HTMLElement; root: Root; unmount: () => void };
const mounted: Mounted[] = [];

function mount(): Mounted {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(createElement(WakeBottomBar));
  });
  const entry: Mounted = {
    container,
    root,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
  mounted.push(entry);
  return entry;
}

function reset() {
  state.enabled = true;
  state.listening = true;
  state.activePhrases = ['Xeni'];
  state.level = 0.4;
  state.transcript = null;
  state.lastDetection = null;
  state.capturing = false;
  state.message = null;
  openSettings.mockClear();
}

/** Flush the `wakeSttStatus` promise the bar reads on mount. */
async function flush() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

beforeEach(reset);
afterEach(() => {
  while (mounted.length) mounted.pop()!.unmount();
});

describe('WakeBottomBar', () => {
  it('stays visible in a disabled state when wake words are off', async () => {
    state.enabled = false;
    const { container } = mount();
    await flush();
    expect(container.textContent).toContain('Wake words are off');
    const bar = container.querySelector('[data-nexus-surface="wake-bar"]');
    expect(bar?.getAttribute('data-wake-enabled')).toBe('false');
    // No mic meter is mounted while disabled (it would open the microphone).
    expect(container.querySelector('[data-testid="mic-toggle"]')).toBeNull();
  });

  it('links the disabled state to the wake settings', async () => {
    state.enabled = false;
    const { container } = mount();
    await flush();
    const button = Array.from(container.querySelectorAll('button')).find((b) =>
      (b.textContent || '').includes('Open wake settings'),
    );
    expect(button).toBeTruthy();
    act(() => button!.click());
    expect(openSettings).toHaveBeenCalledWith('wake');
  });

  it('turns a config error into a settings link', async () => {
    state.message = 'Choose a wake-word model first.';
    const { container } = mount();
    await flush();
    const button = Array.from(container.querySelectorAll('button')).find((b) =>
      (b.textContent || '').includes('Choose a wake-word model first.'),
    );
    expect(button).toBeTruthy();
    act(() => button!.click());
    expect(openSettings).toHaveBeenCalledWith('wake');
  });

  it('does not link a transient runtime message (e.g. muted)', async () => {
    state.message = 'Microphone is muted.';
    const { container } = mount();
    await flush();
    const button = Array.from(container.querySelectorAll('button')).find((b) =>
      (b.textContent || '').includes('Microphone is muted.'),
    );
    expect(button).toBeFalsy();
    expect(container.textContent).toContain('Microphone is muted.');
  });
});
