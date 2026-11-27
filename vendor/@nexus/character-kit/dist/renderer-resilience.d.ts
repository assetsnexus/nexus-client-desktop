/**
 * WebGL renderer resilience for multi-window / multi-avatar surfaces.
 *
 * When several companion windows (or several scene stages) are open at once the
 * GPU process serialises WebGL context creation. The browser can then refuse a
 * context outright (`webglcontextcreationerror`) — a synchronously thrown error
 * that used to blank the whole window — or hand out a context it later revokes
 * (`webglcontextlost`), which used to leave the stage frozen behind a permanent
 * "Loading 3D avatar…" while the render loop spammed errors.
 *
 * This module makes context acquisition *degrade* instead of failing:
 *  - the initial request retries through a chain of cheaper context flavours
 *    (antialias on → antialias off) so one more window can always come up;
 *  - the last attempt is never less safe than the first (same colour space and
 *    alpha semantics), only cheaper;
 *  - context loss is observable so a host can pause the render loop and show an
 *    honest notice instead of a frozen stage.
 *
 * TRUST: nothing here authenticates, dispatches commands, or touches 2FA. It is
 * purely a rendering concern.
 */
/** The subset of `THREE.WebGLRendererParameters` this module reasons about. */
export type RendererContextParams = {
    antialias: boolean;
    alpha: boolean;
    powerPreference?: 'default' | 'high-performance' | 'low-power';
    failIfMajorPerformanceCaveat?: boolean;
};
export type RendererFlavor = RendererContextParams & {
    /** Stable id for logs/tests, e.g. `aa-high-perf`. */
    id: string;
};
/**
 * Default retry chain. The first flavour is what the app has always requested
 * (friendly AA, default power preference). Each subsequent one is strictly
 * cheaper to allocate, so a busy GPU process can still grant it. `alpha` never
 * changes — flipping it would change compositing, not cost.
 */
export declare function defaultRendererFlavors(base?: Partial<RendererContextParams>): RendererFlavor[];
/** True when a canvas event means the GPU refused to create the context. */
export declare function isContextCreationErrorEvent(event: unknown): boolean;
/** True for either the WebGL1 or WebGL2 name of the context-loss event. */
export declare function isContextLostEvent(event: unknown): boolean;
/** True for either the WebGL1 or WebGL2 name of the context-restore event. */
export declare function isContextRestoredEvent(event: unknown): boolean;
/**
 * Human copy for a context-creation failure. The browser's `statusMessage` is
 * absent on some drivers; never render an empty string, and never expose the raw
 * driver blob — it can be huge and unhelpful.
 */
export declare function contextCreationFailureReason(event: unknown): string;
export type ContextState = 'ready' | 'lost' | 'unavailable';
export type ContextRecoveryHandle = {
    /** Attach listeners; safe to call once per renderer. */
    attach(): void;
    /** Remove listeners and drop the cached state. */
    dispose(): void;
    /** Current state, reflecting any loss/restore that already happened. */
    state(): ContextState;
    /** Subscribe to state changes (attach/detach of the listeners is separate). */
    onStateChange(listener: (state: ContextState, detail: {
        reason: string | null;
    }) => void): () => void;
    /** Test hook / manual drive: apply a raw DOM event. */
    handleEvent(event: unknown): void;
    /**
     * Public renderer status (`ok`/`lost`/`restored`/`failed`). Lazily wired to the
     * context-state stream, so a listener attached at any time gets the current
     * value and every subsequent transition. This is what hosts re-export as
     * `onRendererStatus`.
     */
    onStatus(handler: RendererStatusListener): () => void;
    /** Current renderer status. */
    status(): RendererStatus;
    /**
     * Force the `unavailable` state after acquisition failed without a
     * `webglcontextcreationerror` event (every flavour threw). Keeps the state
     * consistent with a `null` renderer.
     */
    markUnavailable(reason: string | null): void;
};
export type ContextRecoveryOptions = {
    /** Canvas whose context the renderer owns. */
    canvas: {
        addEventListener?: Function;
        removeEventListener?: Function;
    } | null;
    /**
     * Initial state. Pass `'unavailable'` when context creation already failed so
     * the host never renders into a context it does not have.
     */
    initial?: ContextState;
    onStateChange?: (state: ContextState, detail: {
        reason: string | null;
    }) => void;
    logger?: {
        warn?: Function;
    };
};
/**
 * Track WebGL context loss/restore for one canvas.
 *
 * A lost context is *recoverable*: the host should pause rendering (not throw)
 * and wait for `webglcontextrestored`. We call `preventDefault()` on the loss
 * event (required for the browser to attempt a restore) and then let Three.js's
 * own listener re-initialise GL state — we never add a competing restore path.
 */
export declare function createContextRecovery(options: ContextRecoveryOptions): ContextRecoveryHandle;
export type ResilientRenderer<T> = {
    /** The renderer, or null when every flavour was refused. */
    renderer: T | null;
    /** The flavour that succeeded (null when none did). */
    flavor: RendererFlavor | null;
    /** Flavours attempted, in order, with their failure reason. */
    attempts: Array<{
        id: string;
        ok: boolean;
        reason: string | null;
    }>;
    /** Shared context-loss tracker for the canvas. */
    context: ContextRecoveryHandle;
};
export type CreateResilientRendererOptions<T> = {
    canvas: {
        addEventListener?: Function;
        removeEventListener?: Function;
    } | null;
    /** Construct one renderer for a flavour. Throw to signal refusal. */
    create: (params: RendererContextParams) => T;
    /** Release a half-constructed renderer before the next attempt. */
    dispose?: (renderer: T) => void;
    flavors?: RendererFlavor[];
    logger?: {
        warn?: Function;
    };
    /**
     * Called on every non-fatal degradation (a flavour was refused) so the host
     * can surface a one-line "running in compatibility mode" notice.
     */
    onDegrade?: (detail: {
        id: string;
        reason: string | null;
    }) => void;
};
/**
 * Acquire a WebGL renderer, retrying through cheaper flavours. Never throws:
 * a total failure yields `renderer: null` plus the attempt log, so the host can
 * show a fallback (profile image / notice) instead of crashing the window.
 */
export declare function createResilientRenderer<T>(options: CreateResilientRendererOptions<T>): ResilientRenderer<T>;
/**
 * A context that is `lost`/`unavailable` must not be rendered into: the draw
 * calls would throw every frame. Hosts call this in their animation loop.
 */
export declare function contextAllowsRender(state: ContextState): boolean;
/** True when the surface should show a compatibility/fallback notice. */
export declare function contextNeedsFallbackNotice(state: ContextState): boolean;
export type RendererStatusState = 'ok' | 'lost' | 'restored' | 'failed';
/**
 * Host-facing renderer status. `lost`/`failed` carry a human `message`; `ok` and
 * `restored` do not. This is the public shape both hosts expose via
 * `onRendererStatus`, so a window that is starving for GPU can explain itself
 * instead of showing a permanently blank canvas.
 */
export type RendererStatus = {
    state: RendererStatusState;
    message?: string;
};
export type RendererStatusListener = (status: RendererStatus) => void;
/**
 * Shared status emitter for both hosts. It owns the one piece of state a stateless
 * mapping cannot derive: whether a `ready` context is a *recovery* (`restored`)
 * or the initial good state (`ok`).
 */
export declare class RendererStatusSource {
    private status;
    private wasLost;
    private readonly handlers;
    get(): RendererStatus;
    /** Publish an explicit status (used for the initial creation result). */
    emit(next: RendererStatus): void;
    /**
     * Fold a raw context state into the public status. Returns the new status so
     * the caller can act on `lost` / `restored` without re-reading `get()`.
     */
    setContextState(state: ContextState, reason: string | null): RendererStatus;
    /** Subscribe and replay the current status so a late listener is never blind. */
    on(handler: RendererStatusListener): () => void;
    clear(): void;
}
/** One-line, user-safe notice for a non-ready context. */
export declare function contextFallbackNotice(state: ContextState, reason: string | null): string;
//# sourceMappingURL=renderer-resilience.d.ts.map