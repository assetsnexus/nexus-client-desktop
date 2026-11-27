/** Walk a parent chain (THREE bones or test stubs) until a name exists in `mapped`. */
export function nearestMappedAncestorName(node, mapped) {
    let current = node.parent;
    while (current && typeof current === 'object') {
        const rec = current;
        const name = typeof rec.name === 'string' ? rec.name : '';
        if (name && mapped.has(name))
            return name;
        current = rec.parent ?? null;
    }
    return null;
}
export function namedNodeDepth(node) {
    let depth = 0;
    let current = node.parent;
    while (current && typeof current === 'object') {
        depth += 1;
        current = current.parent ?? null;
    }
    return depth;
}
//# sourceMappingURL=clothes-graft-tree.js.map