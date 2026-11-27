export type ClusterSummary = {
    id: string;
    name?: string;
    description?: string;
    roomId?: string;
    [key: string]: unknown;
};
export type ClusterListFilters = {
    query?: string;
    orgId?: string;
    limit?: number;
    [key: string]: unknown;
};
export type ClusterListProps = {
    listClusters: (filters: ClusterListFilters) => Promise<{
        items: ClusterSummary[];
    }>;
    onSelect?: (cluster: ClusterSummary) => void;
    selectedId?: string | null;
    initialFilters?: ClusterListFilters;
};
export declare function ClusterList({ listClusters, onSelect, selectedId, initialFilters, }: ClusterListProps): import("react").JSX.Element;
//# sourceMappingURL=ClusterList.d.ts.map