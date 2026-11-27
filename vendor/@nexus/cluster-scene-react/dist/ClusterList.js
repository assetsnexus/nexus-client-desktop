import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from 'react';
export function ClusterList({ listClusters, onSelect, selectedId, initialFilters, }) {
    const [query, setQuery] = useState(initialFilters?.query ?? '');
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const reload = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await listClusters({ ...initialFilters, query: query.trim() || undefined });
            setItems(res.items ?? []);
        }
        catch (e) {
            setError(e instanceof Error ? e.message : String(e));
            setItems([]);
        }
        finally {
            setLoading(false);
        }
    }, [listClusters, initialFilters, query]);
    useEffect(() => {
        void reload();
    }, [reload]);
    return (_jsxs("div", { className: "nexus-cluster-list", style: { display: 'grid', gap: 8 }, children: [_jsx("input", { type: "search", placeholder: "Search clusters\u2026", value: query, onChange: (e) => setQuery(e.target.value), "aria-label": "Search clusters" }), loading ? _jsx("p", { children: "Loading\u2026" }) : null, error ? _jsx("p", { role: "alert", children: error }) : null, _jsx("ul", { style: { listStyle: 'none', margin: 0, padding: 0 }, children: items.map((c) => (_jsx("li", { children: _jsxs("button", { type: "button", onClick: () => onSelect?.(c), style: {
                            width: '100%',
                            textAlign: 'left',
                            padding: '8px 10px',
                            fontWeight: selectedId === c.id ? 600 : 400,
                        }, children: [c.name ?? c.id, c.description ? (_jsx("span", { style: { display: 'block', fontSize: 12, opacity: 0.75 }, children: c.description })) : null] }) }, c.id))) }), !loading && !items.length ? _jsx("p", { children: "No clusters found." }) : null] }));
}
//# sourceMappingURL=ClusterList.js.map