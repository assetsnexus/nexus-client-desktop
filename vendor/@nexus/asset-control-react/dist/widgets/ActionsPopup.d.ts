import React from 'react';
import type { ControlCatalog } from '@nexus/asset-control';
export type ActionsPopupProps = {
    catalog: ControlCatalog | null;
    onInvoke: (actionId: string) => void;
    onClose: () => void;
};
export declare function ActionsPopup({ catalog, onInvoke, onClose }: ActionsPopupProps): React.ReactElement;
//# sourceMappingURL=ActionsPopup.d.ts.map