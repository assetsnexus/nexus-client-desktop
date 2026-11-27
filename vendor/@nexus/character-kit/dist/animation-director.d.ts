import type { CharacterController } from './controller.js';
import { IdlePresenceDirector, type IdlePresenceOptions } from './idle-presence.js';
import type { ToolResult } from './types.js';
import { type SequenceStep } from './sequence.js';
import { type CharacterActionListener, type CharacterActionSource } from './action-feed.js';
export type { SequenceStep, SequenceOp } from './sequence.js';
export { resolveSequenceOp } from './sequence.js';
export interface DirectorOptions {
    /** @deprecated use presence — ambient IdlePresenceDirector */
    thinkingEnabled?: boolean;
    thinkingMinMs?: number;
    thinkingMaxMs?: number;
    presence?: IdlePresenceOptions;
}
/**
 * Queued character performance with soft-cancel for new TTS / new replies.
 * Ambient life is delegated to IdlePresenceDirector (not the LLM).
 */
export declare class AnimationDirector {
    private controller;
    private generation;
    private disposed;
    private readonly presence;
    private readonly actionListeners;
    private lastActionAt;
    private actionSeq;
    private groupSeq;
    private agentId?;
    private readonly tracked;
    constructor(controller: CharacterController | null, opts?: DirectorOptions);
    setController(controller: CharacterController | null): void;
    setAgentId(agentId?: string): void;
    getAgentId(): string | undefined;
    /** Subscribe to AI/tag/tool performance events (not ambient idle). */
    onAction(listener: CharacterActionListener): () => void;
    private nextGroup;
    private emit;
    private openAction;
    private toEvent;
    private clipDurationMs;
    private scheduleFinish;
    private patchAction;
    private finishAction;
    private cancelOpen;
    /** Push an arbitrary action into the live feed (UI, camera, presence, …). */
    pushAction(op: string, label: string, source: CharacterActionSource, detail?: string, target?: string, extra?: {
        durationMs?: number;
        loop?: boolean;
        timeScale?: number;
    }): void;
    /** Soft-cancel current timeline; bump generation so in-flight waits abort. */
    softCancel(reason?: string, opts?: {
        resetIdle?: boolean;
        stopLoco?: boolean;
    }): number;
    beginSpeechBeat(): number;
    endSpeechBeat(gen?: number): void;
    isCurrent(gen: number): boolean;
    runToolCall(name: string, args: Record<string, unknown>, gen?: number, source?: CharacterActionSource, groupId?: number): Promise<ToolResult>;
    runSequence(steps: SequenceStep[], gen?: number, source?: CharacterActionSource, groupId?: number): Promise<void>;
    applyToolCalls(toolCalls: Array<{
        id?: string;
        function?: {
            name?: string;
            arguments?: string;
        };
    }>, gen?: number): Promise<ToolResult[]>;
    /** Start ambient presence (replaces old scheduleThinking). */
    scheduleThinking(): void;
    stopThinking(): void;
    pausePresence(reason?: string): void;
    resumePresence(): void;
    /** Expose for playground debug (force long-idle clock reset). */
    getPresence(): IdlePresenceDirector;
    /** @returns true if wait completed without cancel */
    private wait;
    dispose(): void;
}
//# sourceMappingURL=animation-director.d.ts.map