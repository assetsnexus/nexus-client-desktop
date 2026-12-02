import React from 'react';
import type { ControlCatalog } from '@nexus/asset-control';
export type OperatorActionsProps = {
    catalog: ControlCatalog | null;
    onInvoke: (actionId: string) => void;
};
export declare function OperatorActions({ catalog, onInvoke }: OperatorActionsProps): React.ReactElement;
//# sourceMappingURL=OperatorActions.d.ts.map