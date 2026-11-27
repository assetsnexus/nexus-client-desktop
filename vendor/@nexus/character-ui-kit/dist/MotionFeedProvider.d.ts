/**
 * Motion-feed provider: subscribes to a `CompanionHost`'s action feed and keeps a
 * bounded ring buffer that the debug panels render.
 *
 * @module motion-feed-provider
 */
import { type ReactNode } from 'react';
import { ACTION_FEED_MAX, type CharacterActionEvent } from '@nexus/character-kit';
export { ACTION_FEED_MAX };
export type MotionFeedApi = {
    host: MotionFeedHost | null;
    events: CharacterActionEvent[];
    clear: () => void;
};
/**
 * Minimal host the provider needs: anything exposing the action feed. Both the
 * flat `CompanionHost` and the single-avatar scene host satisfy this, so the
 * provider works on either stage. `onAction` is optional so a host-shaped
 * façade (e.g. the chat surface's `VoiceAvatarHost`) still fits.
 */
export type MotionFeedHost = {
    onAction?: (listener: (ev: unknown) => void) => () => void;
};
export declare function MotionFeedProvider({ host, children, }: {
    host: MotionFeedHost | null;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function useMotionFeed(): MotionFeedApi;
/** Host handle only — for panels that don't need the event buffer. */
export declare function useCharacterHost(): MotionFeedHost | null;
//# sourceMappingURL=MotionFeedProvider.d.ts.map