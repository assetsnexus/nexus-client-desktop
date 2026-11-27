/**
 * `@nexus/character-ui-kit` — reusable debug/config surfaces for a
 * `@nexus/character-kit` companion. Pure logic is framework-free; the React
 * panels are thin over it, so a host can use either layer.
 *
 * Import the stylesheet once in the host app:
 *   `import '@nexus/character-ui-kit/style.css'`
 *
 * @packageDocumentation
 */
export { agentKey, groupMotionFeedEvents, flattenMotionFeedRows, } from './motion-feed-rows.js';
export { DEFAULT_STATUS_MOTIONS, STATUS_MOTION_GESTURE_CHOICES, STATUS_MOTION_STATES, coalesceAgentStatusPhase, defaultMotionsForState, formatStatusChip, isLiveAgentState, motionsForState, parseStatusMotions, pickStatusGesture, serializeStatusMotions, statusEmoji, statusGesture, statusMood, } from './agent-status-gestures.js';
export { ROUTINE_NAMES, allConfiguredGestureIds, defaultRoutineConfig, moodGesturePool, parseGestureRoutineConfig, serializeGestureRoutineConfig, withStatusMotion, } from './gesture-routines.js';
export { ACTION_FEED_MAX, MotionFeedProvider, useCharacterHost, useMotionFeed, } from './MotionFeedProvider.js';
export { MotionFeedPanel } from './MotionFeedPanel.js';
export { GestureTestPanel } from './GestureTestPanel.js';
export { StatusMotionsConfig } from './StatusMotionsConfig.js';
export { useAgentStatusMotions, } from './useAgentStatusMotions.js';
//# sourceMappingURL=index.js.map