import { CharacterController as CharacterControllerImpl } from './controller.js';
import { AnimationDirector } from './animation-director.js';
import { listPresenceMoods } from './presence-moods.js';
import { resolveCharacterToolName, } from './tools.js';
import { listLogicalGestureIds } from './gesture-variants.js';
import { defaultInlineCatalog, parseInlineTags, } from './inline-tags.js';
import { DEFAULT_GAZE_LIMITS } from './gaze.js';
import { applyEmbodimentToSteps, applyGestureAliasesToText, parseEmbodimentProfile, resolveEmbodimentFace, resolveEmbodimentMood, resolveEmbodimentRoutine, seedPresenceMoodOverrides, } from './embodiment-profile.js';
import { InteractionAck, } from './interaction-ack.js';
import { StandInMarker } from './stand-in.js';
import { fetchCachedArrayBuffer, preloadCharacterAssets } from './asset-cache.js';
import { mayAutoDownloadAvatarAsset } from './avatar-asset-gate.js';
import { emptyAvatarAssetLoadProgress, } from './load-progress.js';
import { coercePresenceMoodId } from './presence-moods.js';
/**
 * Framework-agnostic companion session: CharacterController + AnimationDirector
 * with the same boot sequence as the playground (VRM → gesture pack → idle → presence).
 * Use from Vue, React, or tests — do not clone playground UI into apps.
 */
export class CompanionHost {
    controller;
    director;
    logger;
    disposed = false;
    loadedUrl = null;
    unsubLoco = null;
    unsubUser = null;
    interactionAck;
    standIn;
    lastUserLogAt = {};
    loadProgress = emptyAvatarAssetLoadProgress();
    loadProgressListeners = new Set();
    embodiment = null;
    embodimentFace = 'owner';
    seededMoodIds = [];
    gesturePackStatus = 'procedural';
    gesturePackStatusListeners = new Set();
    constructor(canvas, options = {}) {
        this.logger = options.logger ?? console;
        this.controller = new CharacterControllerImpl(canvas, {
            theme: options.theme,
            // `background` stays supported for hosts that pass an explicit hex.
            background: options.background ?? 0x12171c,
            orbitControls: options.orbitControls !== false,
            pointerLook: options.pointerLook !== false,
            bodyFollowCamera: options.bodyFollowCamera === true,
            maxPixelRatio: options.maxPixelRatio,
            embed: options.embed,
            agentId: options.agentId,
        });
        this.director = new AnimationDirector(this.controller, {
            presence: { enabled: true, mood: 'neutral' },
        });
        if (options.agentId)
            this.director.setAgentId(options.agentId);
        this.unsubLoco = this.controller.onLocomoting((moving) => {
            if (moving) {
                this.director.pausePresence('locomotion');
                this.logUserThrottled('walk', 'walk', 'start', 800);
            }
            else
                this.director.resumePresence();
        });
        this.unsubUser = this.bindUserFeed(canvas);
        this.standIn = new StandInMarker(0x7eb8ff);
        this.controller.attachHelper(this.standIn.root);
        this.controller.getRig().visible = false;
        this.interactionAck = new InteractionAck(canvas, (id, meta) => {
            this.playAckGesture(id, meta.reason, meta.timeScale);
        });
    }
    getPresence() {
        return this.director.getPresence();
    }
    /** Switch the stage background/grid/lights (dark ↔ light). */
    setTheme(value) {
        this.controller.setTheme(value);
    }
    getTheme() {
        return this.controller.getTheme();
    }
    /**
     * Subscribe to WebGL renderer status (`ok` | `lost` | `restored` | `failed`).
     * Optional and additive: hosts that ignore it keep today's behaviour. Returns
     * an unsubscribe function.
     */
    onRendererStatus(handler) {
        return this.controller.onRendererStatus(handler);
    }
    /** Current renderer status (`{ state: 'ok' }` when all is well). */
    getRendererStatus() {
        return this.controller.rendererStatus();
    }
    onAction(listener) {
        return this.director.onAction(listener);
    }
    getLoadProgress() {
        return { ...this.loadProgress };
    }
    onLoadProgress(listener) {
        this.loadProgressListeners.add(listener);
        listener(this.getLoadProgress());
        return () => {
            this.loadProgressListeners.delete(listener);
        };
    }
    setLoadProgress(partial) {
        this.loadProgress = { ...this.loadProgress, ...partial };
        const snapshot = this.getLoadProgress();
        for (const listener of this.loadProgressListeners) {
            try {
                listener(snapshot);
            }
            catch {
                /* ignore listener errors */
            }
        }
    }
    pushAction(op, label, source, detail) {
        this.director.pushAction(op, label, source, detail);
    }
    logUserThrottled(key, op, label, minMs) {
        const now = Date.now();
        if ((this.lastUserLogAt[key] ?? 0) + minMs > now)
            return;
        this.lastUserLogAt[key] = now;
        this.director.pushAction(op, label, 'user', key);
    }
    bindUserFeed(canvas) {
        const onPointerDown = (e) => {
            if (e.button === 0)
                this.logUserThrottled('click', 'camera', 'pointer', 400);
            else if (e.button === 2)
                this.logUserThrottled('orbit', 'camera', 'orbit', 400);
            else if (e.button === 1)
                this.logUserThrottled('pan', 'camera', 'pan', 400);
        };
        const onWheel = () => {
            this.logUserThrottled('zoom', 'camera', 'zoom', 350);
        };
        const onPointerMove = (e) => {
            if (e.buttons & 1 || e.buttons & 2) {
                this.logUserThrottled('orbit', 'camera', 'drag', 700);
            }
        };
        canvas.addEventListener('pointerdown', onPointerDown);
        canvas.addEventListener('wheel', onWheel, { passive: true });
        canvas.addEventListener('pointermove', onPointerMove, { passive: true });
        return () => {
            canvas.removeEventListener('pointerdown', onPointerDown);
            canvas.removeEventListener('wheel', onWheel);
            canvas.removeEventListener('pointermove', onPointerMove);
        };
    }
    /**
     * Load (or reload) avatar + gestures + clothes, then start ambient presence.
     */
    async load(opts) {
        if (this.disposed)
            throw new Error('CompanionHost disposed');
        this.interactionAck.setReady(false);
        this.standIn.setLoadFailed(false);
        this.standIn.setVisible(true);
        this.standIn.setLoadProgress(0);
        this.setLoadProgress({ model: 0, gestures: null });
        this.controller.getRig().visible = false;
        const mood = (opts.mood || 'neutral');
        this.controller.setPointerLookEnabled(opts.pointerLook !== false);
        this.controller.setBodyFollowCamera(opts.bodyFollowCamera === true);
        if (opts.gazeLimits) {
            this.controller.setGazeLimits({ ...DEFAULT_GAZE_LIMITS, ...opts.gazeLimits });
        }
        await this.controller.setClothes(toClothesSpec(opts.clothes));
        if (this.disposed)
            throw new Error('CompanionHost disposed');
        const vrmGate = mayAutoDownloadAvatarAsset({
            url: opts.vrmUrl,
            validationStatus: opts.validationStatus,
            previewUnverified: opts.previewUnverified,
        });
        if (!vrmGate.allow) {
            this.standIn.setLoadProgress(null);
            this.standIn.setLoadFailed(true);
            this.setLoadProgress({ model: null, gestures: null });
            this.logger.warn?.('[character-kit] CompanionHost blocked VRM download', {
                url: opts.vrmUrl,
                reason: vrmGate.reason,
                validationStatus: opts.validationStatus ?? null,
            });
            throw new Error(`Avatar asset blocked: ${vrmGate.reason}`);
        }
        try {
            await this.controller.loadVRM(opts.vrmUrl, (ratio) => {
                this.standIn.setLoadProgress(ratio);
                this.setLoadProgress({ model: ratio });
            }, {
                previewUnverified: opts.previewUnverified,
                validationStatus: opts.validationStatus,
            });
        }
        catch (err) {
            this.standIn.setLoadProgress(null);
            this.standIn.setLoadFailed(true);
            this.setLoadProgress({ model: null, gestures: null });
            throw err;
        }
        if (this.disposed)
            throw new Error('CompanionHost disposed');
        this.loadedUrl = opts.vrmUrl;
        this.controller.getRig().visible = true;
        this.standIn.setLoadProgress(null);
        this.standIn.setVisible(false);
        this.setLoadProgress({ model: null });
        this.controller.setSaccadesEnabled(true);
        this.controller.setIdlePulseEnabled(true);
        this.controller.setRestPulseEnabled(true);
        this.director.setController(this.controller);
        // `setMood` returns false for an unchanged mood, so seed the neutral default
        // through the same coercing path; an unknown inbound mood no longer sticks.
        this.getPresence().setMood(coercePresenceMoodId(mood) ?? 'neutral');
        // Start ambient presence immediately: without a VRMA pack this is what keeps
        // the rig off the bind pose (procedural micro/medium/long beats).
        this.director.scheduleThinking();
        this.interactionAck.setReady(true);
        if (!this.controller.isIdlePlaying()) {
            this.controller.setIdleLoop('idle', { crossFade: 0 });
        }
        this.logger.info?.('[character-kit] CompanionHost ready', {
            vrmUrl: opts.vrmUrl,
            mood,
        });
        if (opts.gestureManifestUrl) {
            const packUrl = opts.gestureManifestUrl;
            const previewUnverified = opts.previewUnverified === true;
            this.setGesturePackStatus('loading');
            this.setLoadProgress({ gestures: 0 });
            void (async () => {
                try {
                    const manifest = await fetchRewrittenManifest(packUrl, {
                        previewUnverified,
                        onSkip: (info) => {
                            this.logger.warn?.('[character-kit] CompanionHost skipped gesture asset', info);
                        },
                    });
                    if (this.disposed)
                        return;
                    const loaded = await this.controller.loadGesturePack(manifest, {
                        previewUnverified,
                        onProgress: (ratio) => this.setLoadProgress({ gestures: ratio }),
                    });
                    if (loaded.skipped.length) {
                        this.logger.warn?.('[character-kit] CompanionHost skipped gesture clips', {
                            skipped: loaded.skipped,
                        });
                    }
                    if (this.disposed)
                        return;
                    // A pack that loaded *some* clips is a success even if a few were
                    // skipped; only an all-skipped pack degrades to procedural.
                    this.setGesturePackStatus('loaded');
                    if (!this.controller.isIdlePlaying()) {
                        this.controller.setIdleLoop('idle', { crossFade: 0 });
                    }
                }
                catch (err) {
                    if (this.disposed)
                        return;
                    // Non-fatal: procedural fallbacks already carry the presence. Keep the
                    // avatar lively instead of leaving it frozen on the rest pose.
                    this.setGesturePackStatus('failed');
                    this.logger.warn?.('[character-kit] CompanionHost gesture pack failed', err);
                    if (!this.controller.isIdlePlaying()) {
                        this.controller.setIdleLoop('idle', { crossFade: 0 });
                    }
                    this.director.scheduleThinking();
                }
                finally {
                    if (!this.disposed)
                        this.setLoadProgress({ gestures: null });
                }
            })();
        }
        else {
            // No manifest at all: procedural clips + ambient presence are the whole
            // show. Log it so a "why is nothing waving" report is answered by the log.
            this.setGesturePackStatus('procedural');
            this.logger.info?.('[character-kit] no gesture manifest — using procedural fallbacks + ambient presence');
        }
    }
    /** How the current gesture catalogue was sourced (procedural vs manifest). */
    getGesturePackStatus() {
        return this.gesturePackStatus;
    }
    onGesturePackStatus(listener) {
        this.gesturePackStatusListeners.add(listener);
        listener(this.gesturePackStatus);
        return () => {
            this.gesturePackStatusListeners.delete(listener);
        };
    }
    /**
     * Execute one character tool call (character_* / locomotion / scene_*)
     * through the AnimationDirector: it dispatches to the controller, records the
     * action on the motion feed, applies generation cancellation, and awaits
     * locomotion arrival so the model gets the real result. This is the single
     * entry point the desktop client-tool pack uses, so the routing lives here
     * rather than being re-derived per host.
     */
    async runToolCall(name, args = {}) {
        return this.director.runToolCall(resolveCharacterToolName(String(name ?? '')), args);
    }
    /** Synchronous transform-only path (no timeline / action-feed entry). */
    applyToolCall(name, args = {}) {
        return this.controller.applyToolCall(resolveCharacterToolName(String(name ?? '')), args);
    }
    setGesturePackStatus(status) {
        if (this.gesturePackStatus === status)
            return;
        this.gesturePackStatus = status;
        for (const listener of this.gesturePackStatusListeners) {
            try {
                listener(status);
            }
            catch {
                /* ignore listener errors */
            }
        }
    }
    async setClothes(clothes) {
        await this.controller.setClothes(toClothesSpec(clothes));
    }
    setMood(mood, source = 'user', detail = 'config') {
        const coerced = coercePresenceMoodId(mood);
        if (!coerced) {
            this.logger.warn?.('[character-kit] unknown mood', mood);
            return false;
        }
        const ok = this.getPresence().setMood(coerced);
        if (ok)
            this.director.pushAction('mood', coerced, source, detail);
        return ok;
    }
    playGesture(id, loop = false, source = 'user', detail = 'config', timeScale, sceneTarget) {
        if (this.disposed || !this.loadedUrl) {
            this.logger.info?.('[character-kit] gesture skipped (not loaded)', { id, source, detail });
            return;
        }
        try {
            const result = this.controller.playGesture(id, loop, 0.25, timeScale, source, sceneTarget);
            if (result === 'skipped') {
                this.logger.info?.('[character-kit] gesture skipped', { id, source, detail });
                return;
            }
            this.director.pushAction('gesture', loop ? `${id} · loop` : id, source, detail, sceneTarget, {
                durationMs: this.controller.gesturePlaybackMs(id, { loop, timeScale }) ?? undefined,
                loop,
                timeScale,
            });
        }
        catch (err) {
            this.logger.warn?.('[character-kit] playGesture failed', id, err);
        }
    }
    setAgentId(agentId) {
        this.director.setAgentId(agentId);
    }
    /**
     * Reset the avatar to its idle rest pose: halt any clip that is still holding
     * weight (an interrupted gesture, a stuck sit rest) and restart idle. The
     * companion's "Reset pose" action and the auto-recovery guard both land here.
     */
    resetPose(reason = 'manual') {
        if (this.disposed)
            return;
        // Freeze ambient beats first so a presence tick does not immediately replay
        // the very gesture that was stuck.
        this.director.pausePresence('reset_pose');
        this.controller.resetToIdlePose(reason);
        this.director.resumePresence();
    }
    setInteractionAck(partial) {
        this.interactionAck.setOptions(partial);
    }
    getInteractionAck() {
        return this.interactionAck.getOptions();
    }
    /**
     * Convenience for the avatar setting: enable/disable the click nod and pick the
     * gesture. Pass `enabled: false` to silence click acks without losing the
     * configured gesture id.
     */
    setClickAck(opts) {
        this.setInteractionAck({
            clickEnabled: opts.enabled !== false,
            ...(opts.gesture ? { clickGesture: opts.gesture } : {}),
        });
        return this.getInteractionAck();
    }
    setInteractionAckActive(active) {
        this.interactionAck.setActive(active);
    }
    playAckGesture(id, reason, timeScale) {
        if (this.disposed || !this.loadedUrl)
            return;
        const gid = id.trim();
        if (!gid)
            return;
        try {
            const result = this.controller.playGesture(gid, false, 0.12, timeScale, 'user');
            if (result === 'skipped') {
                this.logger.info?.('[character-kit] interaction ack skipped', gid, reason);
                return;
            }
            this.director.pushAction('gesture', gid, 'user', reason, undefined, {
                durationMs: this.controller.gesturePlaybackMs(gid, { timeScale }) ?? undefined,
                timeScale,
            });
        }
        catch (err) {
            this.logger.warn?.('[character-kit] interaction ack failed', gid, err);
        }
    }
    /** Build catalog from the loaded VRM + gesture pack (falls back to defaults). */
    inlineTagCatalog() {
        const base = defaultInlineCatalog();
        try {
            const exprs = this.controller.listExpressions();
            const emotionNames = exprs.filter((e) => e.kind === 'emotion').map((e) => e.name);
            return {
                gestures: [
                    ...new Set([
                        ...this.controller.listGestures(),
                        ...listLogicalGestureIds(),
                        ...base.gestures,
                    ]),
                ],
                moods: listPresenceMoods().map((m) => m.id),
                emotions: emotionNames.length ? emotionNames : base.emotions,
                expressions: exprs.length ? exprs.map((e) => e.name) : base.expressions,
                clothes: ['none', 'default', ...this.controller.listClothes().map((c) => c.id)],
            };
        }
        catch {
            return base;
        }
    }
    /**
     * Parse compact `[walk:…]` / `[mood:…]` cues from assistant text and run them
     * on the AnimationDirector (same path as the playground chat performance).
     */
    async playInlineTags(text, opts = {}) {
        const enabled = opts.enabled !== false;
        const source = opts.source ?? 'tag';
        const parsed = parseInlineTags(text, this.inlineTagCatalog(), { enabled });
        if (!enabled)
            return parsed;
        const locomotionOps = new Set(['walk', 'approach', 'teleport', 'turn', 'jump', 'turn_to']);
        const withSpeech = opts.locomotionOnly
            ? parsed.withSpeech.filter((s) => locomotionOps.has(s.op))
            : parsed.withSpeech;
        const afterTts = opts.locomotionOnly ? [] : parsed.afterTts;
        if (!withSpeech.length && !afterTts.length) {
            return parsed;
        }
        const gen = this.director.beginSpeechBeat();
        try {
            if (withSpeech.length) {
                await this.director.runSequence(withSpeech, gen, source);
            }
            if (afterTts.length && this.director.isCurrent(gen)) {
                await this.director.runSequence(afterTts, gen, source);
            }
        }
        finally {
            this.director.endSpeechBeat(gen);
        }
        return parsed;
    }
    /** Fire a short face/gesture beat timed to TTS (does not await afterTts). */
    async playTimedSteps(steps, opts = {}) {
        if (!steps.length)
            return;
        const source = opts.source ?? 'tag';
        const gen = this.director.beginSpeechBeat();
        try {
            await this.director.runSequence(steps, gen, source);
        }
        finally {
            this.director.endSpeechBeat(gen);
        }
    }
    /**
     * Install (or clear) the agent embodiment profile (plan Part C1).
     *
     * Seeds idle mood overrides into PRESENCE_MOODS, applies the face mood and
     * remembers the viewer face so `playEmbodimentInlineTags` / routines stay
     * within the public/owner intensity caps. Returns the ids changed.
     */
    setEmbodiment(profile, opts = {}) {
        this.embodiment = parseEmbodimentProfile(profile ?? null);
        if (opts.face === 'public' || opts.face === 'owner')
            this.embodimentFace = opts.face;
        const moodOverrides = this.embodiment?.idle?.moodOverrides;
        const moods = moodOverrides ? seedPresenceMoodOverrides(moodOverrides) : [];
        this.seededMoodIds = moods;
        const mood = resolveEmbodimentMood(this.embodiment, this.embodimentFace);
        if (mood)
            this.setMood(mood, 'user', 'embodiment');
        return { moods, mood };
    }
    getEmbodiment() {
        return this.embodiment;
    }
    /** Switch the viewer face (public vs owner). Re-applies the face mood. */
    setEmbodimentFace(face) {
        this.embodimentFace = face;
        const mood = resolveEmbodimentMood(this.embodiment, face);
        if (mood)
            this.setMood(mood, 'user', 'embodiment');
    }
    getEmbodimentFace() {
        return this.embodimentFace;
    }
    /** Because PRESENCE_MOODS is a shared catalog, report what we seeded. */
    getSeededMoodIds() {
        return [...this.seededMoodIds];
    }
    /**
     * Play a named embodiment routine (greeting / farewell / onListen / onThink)
     * with face caps and Zen quiet mode applied.
     */
    async playEmbodimentRoutine(name, opts = {}) {
        const steps = resolveEmbodimentRoutine(this.embodiment, name);
        if (!steps.length)
            return false;
        const face = opts.face ?? this.embodimentFace;
        const resolved = resolveEmbodimentFace(this.embodiment, face);
        const speaking = this.embodiment?.speaking;
        const emotionScale = (speaking?.emotionIntensityScale ?? 1) * 1;
        const capped = applyEmbodimentToSteps(steps, {
            emotionScale,
            cap: resolved.cap,
            dropGestures: resolved.preferFaceOnly,
        });
        if (!capped.length)
            return false;
        await this.playTimedSteps(capped, { source: opts.source ?? 'routine' });
        return true;
    }
    /**
     * Chat-surface entry point: parse inline tags from assistant text AND apply
     * the embodiment face caps / Zen mode before playing. Falls back to
     * `playInlineTags` behaviour when no embodiment profile is installed.
     */
    async playEmbodimentInlineTags(text, opts = {}) {
        if (!this.embodiment)
            return this.playInlineTags(text, opts);
        const enabled = opts.enabled !== false;
        const source = opts.source ?? 'tag';
        const face = opts.face ?? this.embodimentFace;
        const resolved = resolveEmbodimentFace(this.embodiment, face);
        const speaking = this.embodiment.speaking;
        const locomotionOps = new Set(['walk', 'approach', 'teleport', 'turn', 'jump', 'turn_to']);
        const sourceText = applyGestureAliasesToText(text, this.embodiment.gestureAliases);
        const parsed = parseInlineTags(sourceText, this.inlineTagCatalog(), { enabled });
        if (!enabled)
            return parsed;
        const dropGestures = resolved.preferFaceOnly || resolved.gestureScale <= 0;
        const shape = (steps) => applyEmbodimentToSteps(opts.locomotionOnly ? steps.filter((s) => locomotionOps.has(String(s.op))) : steps, {
            emotionScale: speaking?.emotionIntensityScale ?? 1,
            cap: resolved.cap,
            dropGestures: dropGestures && !opts.locomotionOnly,
        });
        const withSpeech = shape(parsed.withSpeech);
        const afterTts = opts.locomotionOnly ? [] : shape(parsed.afterTts);
        if (!withSpeech.length && !afterTts.length)
            return parsed;
        const gen = this.director.beginSpeechBeat();
        try {
            if (withSpeech.length)
                await this.director.runSequence(withSpeech, gen, source);
            if (afterTts.length && this.director.isCurrent(gen)) {
                await this.director.runSequence(afterTts, gen, source);
            }
        }
        finally {
            this.director.endSpeechBeat(gen);
        }
        return parsed;
    }
    pausePresence(reason = 'agent_status') {
        this.director.pausePresence(reason);
    }
    resumePresence() {
        this.director.resumePresence();
    }
    setWalkTrailOptions(opts) {
        this.controller.setWalkTrailOptions(opts);
    }
    getWalkTrailOptions() {
        return this.controller.getWalkTrailOptions();
    }
    clearWalkTrail() {
        this.controller.clearWalkTrail();
    }
    setLocoNearbyRadius(meters) {
        this.controller.setLocoNearbyRadius(meters);
    }
    getLocoNearbyRadius() {
        return this.controller.getLocoNearbyRadius();
    }
    getPoseFeedback(nearbyRadiusM) {
        return this.controller.getPoseFeedback(nearbyRadiusM);
    }
    listGestures() {
        return this.controller.listGestures();
    }
    listLoadedGestures() {
        return this.controller.listLoadedGestures();
    }
    setMoveInput(input) {
        this.controller.setMoveInput(input);
    }
    setAnalogSpeed(speed) {
        this.controller.setAnalogSpeed(speed);
    }
    setPointerLookEnabled(on) {
        this.controller.setPointerLookEnabled(on);
    }
    /**
     * Push an explicit gaze NDC from an external cursor feed (e.g. Electron
     * `screen.getCursorScreenPoint` mapped through the window bounds). Pair with
     * {@link setExternalPointerEnabled} so in-window DOM moves stop overriding it.
     */
    setPointerNdc(x, y) {
        this.controller.setPointerNdc(x, y);
    }
    /**
     * Route gaze through the external cursor feed instead of DOM pointer events,
     * so the avatar keeps tracking while the cursor is off-window.
     */
    setExternalPointerEnabled(on) {
        this.controller.setExternalPointerEnabled(on);
    }
    setBodyFollowCamera(on) {
        this.controller.setBodyFollowCamera(on);
    }
    setGazeLimits(limits) {
        return this.controller.setGazeLimits({ ...DEFAULT_GAZE_LIMITS, ...limits });
    }
    /**
     * Apply a camera framing preset (face / bust / full-body / custom). Numbers
     * are derived by the host from `shared/companion-camera.ts`, so the library
     * stays free of any preset table. Pass `null` to restore the default framing.
     */
    setCameraPreset(pose) {
        this.controller.setCameraPreset(pose ?? null);
    }
    resize() {
        this.controller.resize();
    }
    getLoadedUrl() {
        return this.loadedUrl;
    }
    async ensureLipSync(audioContext) {
        return this.controller.ensureLipSync(audioContext);
    }
    /** Drive visemes from a TTS MediaStream (same AudioContext as playback). */
    async speakWithLipSync(mediaStream, audioContext) {
        if (this.disposed || !this.loadedUrl)
            return;
        await this.controller.speakWithLipSync(mediaStream, audioContext);
        this.logger.info?.('[character-kit] CompanionHost lip-sync attached');
    }
    stopLipSync() {
        this.controller.stopLipSync();
    }
    dispose() {
        if (this.disposed)
            return;
        this.disposed = true;
        this.standIn.dispose();
        this.interactionAck.dispose();
        this.unsubUser?.();
        this.unsubUser = null;
        this.unsubLoco?.();
        this.unsubLoco = null;
        this.director.dispose();
        this.controller.dispose();
    }
}
function toClothesSpec(clothes) {
    return {
        id: clothes?.id ?? 'default',
        ids: clothes?.ids,
        url: null,
        overlayPieces: clothes?.overlayPieces,
    };
}
/** Fetch manifest and rewrite `/assets/vrma/...` (or relative) URLs to sit beside the manifest. */
export async function fetchRewrittenManifest(manifestUrl, opts = {}) {
    const packGate = mayAutoDownloadAvatarAsset({
        url: manifestUrl,
        previewUnverified: opts.previewUnverified,
    });
    if (!packGate.allow) {
        opts.onSkip?.({ url: manifestUrl, reason: packGate.reason });
        return { gestures: [] };
    }
    const buf = await fetchCachedArrayBuffer(manifestUrl, {
        previewUnverified: opts.previewUnverified,
    });
    const data = JSON.parse(new TextDecoder().decode(buf));
    const base = manifestUrl.replace(/\/[^/]*$/, '');
    const rewritten = {
        ...data,
        gestures: (data.gestures || []).map((g) => {
            const raw = g.url || '';
            if (/^https?:\/\//i.test(raw))
                return g;
            const file = raw.replace(/^\/assets\/vrma\//, '').replace(/^\.\//, '');
            return { ...g, url: `${base}/${file}` };
        }),
    };
    const allowedUrls = [];
    const gestures = rewritten.gestures.filter((g) => {
        const gate = mayAutoDownloadAvatarAsset({
            url: g.url,
            validationStatus: g.validationStatus,
            previewUnverified: opts.previewUnverified,
        });
        if (!gate.allow) {
            opts.onSkip?.({ id: g.id, url: g.url, reason: gate.reason });
            return false;
        }
        if (g.url)
            allowedUrls.push(g.url);
        return true;
    });
    void preloadCharacterAssets(allowedUrls, { previewUnverified: opts.previewUnverified });
    return { ...rewritten, gestures };
}
