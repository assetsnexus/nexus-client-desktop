import type { ParticipantPresenceV1 } from './presence-types.js';
/** Local-only presence draft (e.g. avatar studio before save). */
export declare function readLocalPresenceDraft(scopeKey: string): ParticipantPresenceV1 | null;
export declare function writeLocalPresenceDraft(scopeKey: string, presence: ParticipantPresenceV1): void;
type ProfileLike = {
    avatar3dUrl?: string | null;
    presence?: ParticipantPresenceV1 | null;
    publicProfile?: {
        avatar3dUrl?: string | null;
        presence?: ParticipantPresenceV1 | null;
    };
};
/**
 * Read soft presence from user profile / membership publicProfile / agent record.
 * Portal can import these helpers instead of duplicating field paths.
 */
export declare function readPresenceFromProfile(source: ProfileLike | null | undefined): ParticipantPresenceV1;
/** Build a patch object for anx.profile / agent update commands (non-destructive merge). */
export declare function writePresenceIntoProfilePatch(presence: ParticipantPresenceV1, opts?: {
    agent?: boolean;
}): Record<string, unknown>;
export {};
//# sourceMappingURL=presencePersistence.d.ts.map