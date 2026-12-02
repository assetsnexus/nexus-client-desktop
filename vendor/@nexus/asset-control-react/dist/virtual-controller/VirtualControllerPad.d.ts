import React from 'react';
import type { ControlCatalog, ControlEvent } from '@nexus/asset-control';
export type VirtualControllerPadProps = {
    onEvents: (events: ControlEvent[]) => void;
    /** `xbox` = fixed Xbox layout; `auto` = controls generated from the blueprint. */
    mode?: 'xbox' | 'auto';
    catalog?: ControlCatalog | null;
    /** Auto mode fallback: invoke an action directly. */
    onInvoke?: (actionId: string, value?: number) => void;
    /** Live state from a real gamepad, for visualization. */
    externalState?: {
        axes: number[];
        buttons: boolean[];
    } | null;
    /** Show small action labels on the controls. */
    showLabels?: boolean;
};
export declare function VirtualControllerPad(props: VirtualControllerPadProps): React.ReactElement;
//# sourceMappingURL=VirtualControllerPad.d.ts.map