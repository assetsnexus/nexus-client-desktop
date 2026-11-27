import type { CharacterController } from './controller.js';
import { type PresenceMoodDef, type PresenceMoodId } from './presence-moods.js';
export type PresenceTier = 'micro' | 'medium' | 'long';
export interface IdlePresenceOptions {
    enabled?: boolean;
    /** Override base long-idle threshold (default 10 min). Mood scales this. */
    longIdleMs?: number;
    microMinMs?: number;
    microMaxMs?: number;
    mediumMinMs?: number;
    mediumMaxMs?: number;
    /** Starting ambient mood */
    mood?: PresenceMoodId | string;
    /** Fired when an ambient routine gesture starts. */
    onBeat?: (info: {
        tier: string;
        gesture: string;
        mood: string;
    }) => void;
}
/**
 * Client-only ambient life for secondary-display companions.
 * Gesture pools / tempo / face follow the active mood (LLM can set/list).
 */
export declare class IdlePresenceDirector {
    private controller;
    private timer;
    private kickTimer;
    private silentSince;
    private lastGesture;
    private longRestActive;
    private paused;
    private disposed;
    private readonly enabled;
    private readonly baseLongMs;
    private readonly tierBases;
    private mood;
    private onBeat;
    constructor(controller: CharacterController | null, opts?: IdlePresenceOptions);
    setController(controller: CharacterController | null): void;
    getMood(): PresenceMoodDef;
    listMoods(): PresenceMoodDef[];
    /**
     * Switch ambient mood. Applies face immediately; regenerates routine pools.
     * Returns false if unknown id.
     */
    setMood(id: string, opts?: {
        applyFace?: boolean;
    }): boolean;
    applyMoodFace(): void;
    /** Standing rest loop + energy (timeScale) + idle breath pulse. */
    applyMoodBody(): void;
    /** Sit rest loop + seat cube. Playground debug / long-idle tier. */
    enterLongRest(): void;
    /** Describe routines for tool results / prompts. */
    describeMoodState(): {
        mood: string;
        description: string;
        faceEmotion: string;
        idleTimeScale: number;
        routines: {
            micro: string[];
            medium: string[];
            long: string[];
            sitFidgets: string[];
            longIdleMs: number;
        };
    };
    pause(reason?: string): void;
    resume(): void;
    resetClock(reason?: string): void;
    start(): void;
    stop(): void;
    dispose(): void;
    private scaledTiers;
    private scheduleNext;
    private tickPresence;
    private tickSitFidget;
    private kickMoodFidgetSoon;
    private pickGesture;
    private clearTimer;
    private clearKickTimer;
}
//# sourceMappingURL=idle-presence.d.ts.map