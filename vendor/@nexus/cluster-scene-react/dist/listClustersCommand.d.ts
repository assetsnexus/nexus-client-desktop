import type { ClusterListFilters, ClusterSummary } from './ClusterList.js';
export type ClusterListCommandClient = {
    send: (command: string, payload?: Record<string, unknown>) => Promise<unknown>;
};
/** Map `anx.cluster.list` (portal/region) into ClusterList items. Does not invent a new command. */
export declare function listClustersFromCommand(client: ClusterListCommandClient, filters?: ClusterListFilters): Promise<{
    items: ClusterSummary[];
}>;
//# sourceMappingURL=listClustersCommand.d.ts.map