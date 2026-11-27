import { MathUtils } from 'three';
import { FACE_FADE_IN_MS, FACE_FADE_REST_MS } from './face-score.js';
import { FACE_PULSE_FADE_MS, FACE_PULSE_SETTLE_MS, createMoodFacePulse, stepMoodFacePulse, } from './face-pulse.js';
function tauFromMs(fadeMs) {
    return Math.max(0.04, fadeMs / 1000 / 3);
}
/**
 * Smooth emotion / custom blendshape weights. Never writes visemes or blink
 * (lip-sync and BlinkController own those every frame).
 */
export class FaceBlendController {
    restEmotion = 'neutral';
    restIntensity = 0.35;
    channels = new Map();
    holdTimer = null;
    kinds = new Map();
    binary = new Set();
    /** Non-emotion channels this blender drove (eased back to 0 on restore). */
    extras = new Set();
    sampler = null;
    /** Last applyRest / no active cue — idle pulse may run. */
    restLive = false;
    restAppliedName = null;
    /** Presence idle only; off during speech / tools. */
    pulseEnabled = false;
    pulse = createMoodFacePulse();
    bindSampler(fn) {
        this.sampler = fn;
    }
    syncMeta(infos) {
        this.kinds.clear();
        this.binary.clear();
        for (const info of infos) {
            this.kinds.set(info.name, info.kind);
            if (info.binary)
                this.binary.add(info.name);
        }
    }
    reset() {
        this.clearHold();
        this.channels.clear();
        this.extras.clear();
        this.restLive = false;
        this.restAppliedName = null;
        this.pulse = createMoodFacePulse();
    }
    setRest(emotion, intensity) {
        this.restEmotion = emotion;
        this.restIntensity = MathUtils.clamp(intensity, 0, 1);
        if (this.pulseEnabled)
            this.pulse = createMoodFacePulse();
    }
    /** Idle presence only. No-ops while a performance face cue owns the face. */
    setPulseEnabled(on) {
        if (this.pulseEnabled === on)
            return;
        this.pulseEnabled = on;
        if (on)
            this.pulse = createMoodFacePulse();
        else
            this.settlePulseToRest();
        console.info('[face-blend] rest pulse', on ? 'on' : 'off', {
            emotion: this.restEmotion,
            intensity: this.restIntensity,
        });
    }
    isRestLive() {
        return this.restLive;
    }
    getRest() {
        return { emotion: this.restEmotion, intensity: this.restIntensity };
    }
    clearHold() {
        if (this.holdTimer) {
            clearTimeout(this.holdTimer);
            this.holdTimer = null;
        }
    }
    /**
     * Drive listed emotion layers; other emotion channels ease to 0.
     * Custom extras in `layers` fade too. Viseme/blink names are ignored.
     */
    applyLayers(layers, resolvedByRequested, fadeMs = FACE_FADE_IN_MS) {
        this.clearHold();
        const tau = tauFromMs(Math.max(0, fadeMs));
        const next = new Map();
        for (const [name, kind] of this.kinds) {
            if (kind === 'emotion')
                next.set(name, 0);
        }
        for (const extra of this.extras) {
            if (!next.has(extra))
                next.set(extra, 0);
        }
        const nextExtras = new Set();
        for (const layer of layers) {
            const resolved = resolvedByRequested.get(layer.name) ?? layer.name;
            const kind = this.kinds.get(resolved);
            if (kind === 'viseme' || kind === 'blink')
                continue;
            next.set(resolved, MathUtils.clamp(layer.weight, 0, 1));
            if (kind !== 'emotion')
                nextExtras.add(resolved);
        }
        this.extras = nextExtras;
        this.restLive = false;
        this.commit(next, tau, fadeMs <= 0);
    }
    applyRest(resolvedRestName, fadeMs = FACE_FADE_REST_MS) {
        this.clearHold();
        const tau = tauFromMs(Math.max(0, fadeMs));
        const next = new Map();
        for (const [name, kind] of this.kinds) {
            if (kind === 'emotion')
                next.set(name, 0);
        }
        for (const extra of this.extras)
            next.set(extra, 0);
        this.extras.clear();
        this.restAppliedName = resolvedRestName;
        this.restLive = true;
        if (resolvedRestName)
            next.set(resolvedRestName, this.restIntensity);
        this.commit(next, tau, fadeMs <= 0);
    }
    /** Fade a single non-viseme channel (raw set_expression). */
    applyChannel(name, weight, fadeMs = FACE_FADE_IN_MS) {
        const kind = this.kinds.get(name);
        if (kind === 'viseme' || kind === 'blink')
            return;
        const tau = tauFromMs(Math.max(0, fadeMs));
        const ch = this.ensure(name, weight);
        ch.target = MathUtils.clamp(weight, 0, 1);
        ch.tau = tau;
        ch.binary = this.binary.has(name);
        if (kind !== 'emotion')
            this.extras.add(name);
        this.restLive = false;
        if (fadeMs <= 0)
            ch.current = ch.target;
    }
    scheduleRestore(delayMs, onFire) {
        this.clearHold();
        if (delayMs <= 0) {
            onFire();
            return;
        }
        this.holdTimer = setTimeout(() => {
            this.holdTimer = null;
            onFire();
        }, delayMs);
    }
    update(vrm, delta) {
        const mgr = vrm?.expressionManager;
        if (!mgr)
            return;
        const dt = Math.min(0.08, Math.max(0, delta));
        this.tickRestPulse(dt);
        if (this.channels.size === 0)
            return;
        for (const [name, ch] of this.channels) {
            if (this.kinds.get(name) === 'viseme' || this.kinds.get(name) === 'blink')
                continue;
            let cur = ch.current;
            if (ch.binary) {
                cur += (ch.target - cur) * (1 - Math.exp(-dt / ch.tau));
                ch.current = cur;
                mgr.setValue(name, cur >= 0.5 ? 1 : 0);
                continue;
            }
            cur += (ch.target - cur) * (1 - Math.exp(-dt / ch.tau));
            if (Math.abs(ch.target - cur) < 0.003)
                cur = ch.target;
            ch.current = cur;
            mgr.setValue(name, cur);
        }
    }
    dispose() {
        this.clearHold();
        this.channels.clear();
        this.extras.clear();
        this.restLive = false;
        this.pulseEnabled = false;
        this.sampler = null;
    }
    tickRestPulse(dt) {
        if (!this.pulseEnabled || !this.restLive || !this.restAppliedName)
            return;
        if (this.holdTimer)
            return;
        const target = stepMoodFacePulse(this.pulse, dt, this.restIntensity);
        const ch = this.ensure(this.restAppliedName, this.restIntensity);
        ch.target = target;
        ch.tau = tauFromMs(FACE_PULSE_FADE_MS);
        ch.binary = this.binary.has(this.restAppliedName);
    }
    settlePulseToRest() {
        if (!this.restLive || !this.restAppliedName)
            return;
        const ch = this.channels.get(this.restAppliedName);
        if (!ch)
            return;
        ch.target = this.restIntensity;
        ch.tau = tauFromMs(FACE_PULSE_SETTLE_MS);
    }
    commit(next, tau, snap) {
        for (const [name, target] of next) {
            const ch = this.ensure(name, target);
            ch.target = target;
            ch.tau = tau;
            ch.binary = this.binary.has(name);
            if (snap)
                ch.current = target;
        }
        for (const [name, ch] of this.channels) {
            if (next.has(name))
                continue;
            if (this.kinds.get(name) !== 'emotion')
                continue;
            ch.target = 0;
            ch.tau = tau;
            if (snap)
                ch.current = 0;
        }
    }
    ensure(name, seed) {
        let ch = this.channels.get(name);
        if (!ch) {
            const sampled = this.sampler?.(name);
            const current = sampled === undefined ? seed : sampled;
            ch = {
                current,
                target: seed,
                tau: tauFromMs(FACE_FADE_IN_MS),
                binary: this.binary.has(name),
            };
            this.channels.set(name, ch);
        }
        return ch;
    }
}
//# sourceMappingURL=face-blend.js.map