export { CompanionCanvas, presenceToCompanionProps } from './CompanionCanvas.js';
export { SceneRoomCanvas } from './SceneRoomCanvas.js';
export { CompanionSceneCanvas, createCompanionSceneHost, COMPANION_SCENE_AVATAR_ID, } from './CompanionSceneCanvas.js';
export { AvatarLoadProgressBars } from './AvatarLoadProgressBars.js';
export { CachedAvatarImage } from './CachedAvatarImage.js';
export { ensureAvatarAssetCacheBridge } from './ensureAvatarAssetCacheBridge.js';
export { PhoneVrPanel } from './PhoneVrPanel.js';
export { AvatarStudio } from './AvatarStudio.js';
export { useLipSyncPlayback } from './useLipSyncPlayback.js';
export { emptyPresence } from './presence-types.js';
export { readLocalPresenceDraft, writeLocalPresenceDraft, readPresenceFromProfile, writePresenceIntoProfilePatch, } from './presencePersistence.js';
// Motion-feed / gesture-config debug surfaces live in `@nexus/character-ui-kit`;
// re-exported here as thin aliases so hosts already depending on
// `@nexus/character-react` get them without a new dependency. Those hosts must
// also `import '@nexus/character-ui-kit/style.css'` for the panel styling.
export { MotionFeedProvider, MotionFeedPanel, GestureTestPanel, StatusMotionsConfig, useMotionFeed, useCharacterHost, useAgentStatusMotions, groupMotionFeedEvents, flattenMotionFeedRows, parseStatusMotions, serializeStatusMotions, parseGestureRoutineConfig, serializeGestureRoutineConfig, allConfiguredGestureIds, DEFAULT_STATUS_MOTIONS, STATUS_MOTION_STATES, STATUS_MOTION_GESTURE_CHOICES, } from '@nexus/character-ui-kit';
//# sourceMappingURL=index.js.map