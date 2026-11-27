import { jsx as _jsx } from "react/jsx-runtime";
/**
 * Motion-feed provider: subscribes to a `CompanionHost`'s action feed and keeps a
 * bounded ring buffer that the debug panels render.
 *
 * @module motion-feed-provider
 */
import { createContext, useContext, useEffect, useMemo, useState, } from 'react';
import { ACTION_FEED_MAX } from '@nexus/character-kit';
export { ACTION_FEED_MAX };
const MotionFeedContext = createContext(null);
export function MotionFeedProvider({ host, children, }) {
    const [events, setEvents] = useState([]);
    useEffect(() => {
        setEvents([]);
        if (!host?.onAction)
            return;
        const unsubscribe = host.onAction((event) => {
            setEvents((prev) => [event, ...prev].slice(0, ACTION_FEED_MAX));
        });
        return unsubscribe;
    }, [host]);
    // `host` is stable for a given mount, so recreating the API only on host /
    // events change is fine and keeps consumers from re-rendering spuriously.
    const api = useMemo(() => ({ host, events, clear: () => setEvents([]) }), [host, events]);
    return _jsx(MotionFeedContext.Provider, { value: api, children: children });
}
export function useMotionFeed() {
    const ctx = useContext(MotionFeedContext);
    if (!ctx)
        throw new Error('useMotionFeed must be used inside <MotionFeedProvider>');
    return ctx;
}
/** Host handle only — for panels that don't need the event buffer. */
export function useCharacterHost() {
    return useContext(MotionFeedContext)?.host ?? null;
}
//# sourceMappingURL=MotionFeedProvider.js.map