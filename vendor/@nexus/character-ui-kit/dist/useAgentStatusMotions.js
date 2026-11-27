import { useEffect, useRef } from 'react';
import { coalesceAgentStatusPhase, isLiveAgentState, motionsForState, pickStatusGesture, statusMood, statusMoodAfterMotion, } from './agent-status-gestures.js';
/** Min gap between status gesture plays (avoids storm when WS status flips). */
const STATUS_GESTURE_COOLDOWN_MS = 2800;
/**
 * While the agent is thinking/writing, pause idle presence and cycle the
 * configured gestures. Coalesces planning/reading/running into one phase so
 * high-churn tool-progress events do not restart the loop every tick.
 *
 * Ported from the reference `useAgentStatusMotions` hook.
 */
export function useAgentStatusMotions({ host, agentStatus, motions, enabled = true, focusedSlug, onMood, emotionMood, defaultMood, }) {
    const lastGestureRef = useRef(null);
    const lastMoodRef = useRef(null);
    const lastPlayAtRef = useRef(0);
    const pausedRef = useRef(false);
    const phaseRef = useRef(null);
    useEffect(() => {
        if (!enabled || !host || !agentStatus?.state)
            return;
        const slug = agentStatus.authorSlug;
        if (slug && focusedSlug && slug !== focusedSlug)
            return;
        const phase = coalesceAgentStatusPhase(agentStatus.state);
        const live = isLiveAgentState(phase);
        // §P6c — while idle/done, prefer the live emotion mood over `neutral`.
        const nextMood = live
            ? statusMood(phase)
            : statusMoodAfterMotion(phase, { emotionMood, defaultMood });
        if (lastMoodRef.current !== nextMood) {
            const applied = host.setMood ? host.setMood(nextMood, 'agent', 'status') : false;
            if (applied) {
                lastMoodRef.current = nextMood;
                onMood?.(nextMood);
            }
        }
        if (!live) {
            if (pausedRef.current) {
                host.resumePresence?.();
                pausedRef.current = false;
            }
            lastGestureRef.current = null;
            phaseRef.current = phase;
            return;
        }
        const cfg = motionsForState(phase, motions);
        if (!cfg.gestures.length)
            return;
        if (!host.playGesture)
            return;
        const phaseChanged = phaseRef.current !== phase;
        phaseRef.current = phase;
        host.pausePresence?.('agent_status');
        pausedRef.current = true;
        const playNext = (force) => {
            const now = Date.now();
            if (!force && now - lastPlayAtRef.current < STATUS_GESTURE_COOLDOWN_MS)
                return;
            const id = pickStatusGesture(cfg.gestures, lastGestureRef.current);
            if (!id)
                return;
            // Same clip still "playing" in the pool — skip rather than re-fire.
            if (!force && id === lastGestureRef.current && now - lastPlayAtRef.current < cfg.intervalMs) {
                return;
            }
            lastGestureRef.current = id;
            lastPlayAtRef.current = now;
            host.playGesture?.(id, false, 'agent', 'status');
        };
        // Only fire immediately when entering a new live phase (or first mount).
        if (phaseChanged)
            playNext(true);
        const timer = window.setInterval(() => playNext(false), Math.max(cfg.intervalMs, STATUS_GESTURE_COOLDOWN_MS));
        return () => {
            window.clearInterval(timer);
            // Keep presence paused across same-agent phase transitions; resume only
            // when leaving live work (handled above) or unmounting the host later.
        };
    }, [agentStatus?.authorSlug, agentStatus?.state, enabled, focusedSlug, host, motions, onMood, emotionMood, defaultMood]);
    useEffect(() => {
        return () => {
            if (pausedRef.current && host) {
                host.resumePresence?.();
                pausedRef.current = false;
            }
        };
    }, [host]);
}
//# sourceMappingURL=useAgentStatusMotions.js.map