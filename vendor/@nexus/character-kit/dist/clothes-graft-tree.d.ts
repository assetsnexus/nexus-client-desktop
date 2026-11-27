/** Walk a parent chain (THREE bones or test stubs) until a name exists in `mapped`. */
export declare function nearestMappedAncestorName(node: {
    name: string;
    parent: unknown;
}, mapped: Set<string>): string | null;
export declare function namedNodeDepth(node: {
    parent: unknown;
}): number;
//# sourceMappingURL=clothes-graft-tree.d.ts.map