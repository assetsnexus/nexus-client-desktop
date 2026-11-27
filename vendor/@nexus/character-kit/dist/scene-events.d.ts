/**
 * Compact scene / peer-action log for group chats.
 * Bots do not share tool-call history; this is the cross-agent digest.
 */
export type SceneEventKind = 'action' | 'collision';
export interface CompactSceneEvent {
    at: number;
    kind: SceneEventKind;
    agent: string;
    op?: string;
    target?: string;
    label?: string;
    other?: string;
    distM?: number;
}
export declare const SCENE_ACTION_LIMIT = 12;
export declare const SCENE_COLLISION_LIMIT = 4;
export declare function isNoisySceneOp(op: string | undefined): boolean;
export declare class SceneEventLog {
    private events;
    private outbound;
    private latestFace;
    private lastCollisionAt;
    private cursors;
    private faceSent;
    private seq;
    clear(): void;
    recordAction(input: {
        agent?: string;
        op: string;
        label: string;
        target?: string;
        source?: string;
        at?: number;
    }): CompactSceneEvent | null;
    recordCollision(a: string, b: string, distM: number, at?: number): CompactSceneEvent | null;
    snapshot(): CompactSceneEvent[];
    latestFaces(): Record<string, string>;
    /**
     * Events not yet POSTed to the backend. Faces are latest-known, not unread.
     */
    consumeOutbound(): {
        events: CompactSceneEvent[];
        faces: Record<string, string>;
    };
    /**
     * Compact unread digest for one bot: peer actions + collisions involving them.
     * Independent per agent so a group of N bots each see the others' moves.
     */
    drainForAgent(agent: string, limit?: number): {
        events: CompactSceneEvent[];
        faces: Record<string, string>;
    };
    peekForAgent(agent: string, limit?: number): CompactSceneEvent[];
    private push;
}
export declare function formatSceneDigest(events: CompactSceneEvent[], faces?: Record<string, string>): string;
//# sourceMappingURL=scene-events.d.ts.map