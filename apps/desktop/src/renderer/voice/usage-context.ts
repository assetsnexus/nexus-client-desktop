/**
 * "Who is this speech call for?" context for the usage ledger.
 *
 * The region command stream carries no agent id on `stt.create` / `tts.create`,
 * and the shared chat packages issue those commands without a desktop-side
 * callback. The desktop therefore keeps a small module-level context that the
 * surfaces which *do* know the agent (the focused chat panel, a wake target, a
 * meeting, the notification speaker) set before the call. The command
 * instrumentation reads it at send time.
 *
 * This is intentionally best-effort: if two agents speak at once the context is
 * whichever surface set it last. A usage track is diagnostic, not billing, so a
 * mis-attributed row is preferable to no attribution at all — and the region's
 * own ledger remains the billing truth.
 */

import type { VoiceUsageSource } from './usage-ledger.js';

export type VoiceUsageContext = {
  agentId: string | null;
  agentName: string | null;
  conversationId: string | null;
  source: VoiceUsageSource;
};

const EMPTY: VoiceUsageContext = {
  agentId: null,
  agentName: null,
  conversationId: null,
  source: 'unknown',
};

let current: VoiceUsageContext = { ...EMPTY };

/** Read the current attribution context (never null). */
export function getVoiceUsageContext(): VoiceUsageContext {
  return current;
}

/**
 * Replace the context. Pass `null` fields to clear a value; omit a field to keep
 * the previous one. `source` defaults to `unknown` only when the whole context is
 * reset.
 */
export function setVoiceUsageContext(patch: Partial<VoiceUsageContext>): void {
  current = { ...current, ...patch };
}

/** Reset to the empty context (identity switch / sign-out). */
export function resetVoiceUsageContext(): void {
  current = { ...EMPTY };
}

/**
 * Run `fn` with a temporary context, restoring the previous one afterwards. Used
 * around a single speak/dictate call so a background notification cannot leak its
 * agent onto the focused chat's next call.
 */
export async function withVoiceUsageContext<T>(
  patch: Partial<VoiceUsageContext>,
  fn: () => Promise<T> | T,
): Promise<T> {
  const previous = current;
  current = { ...current, ...patch };
  try {
    return await fn();
  } finally {
    current = previous;
  }
}
