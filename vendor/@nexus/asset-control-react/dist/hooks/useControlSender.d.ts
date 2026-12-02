import type { AssetSession, ControlEvent } from '@nexus/asset-control';
/** Batch control events and flush them at ~20 Hz to avoid flooding the edge. */
export declare function useControlSender(session: AssetSession): (events: ControlEvent[]) => void;
//# sourceMappingURL=useControlSender.d.ts.map