import { parseClothesMaterialName, uniqueClothesItems } from './clothes-parse.js';
/** Collect clothing ids from a glTF JSON document (VRM materials / mesh names). */
export function listClothesFromGltfJson(json) {
    const names = [];
    for (const mat of json.materials ?? []) {
        if (mat.name)
            names.push(mat.name);
    }
    for (const mesh of json.meshes ?? []) {
        if (mesh.name)
            names.push(mesh.name);
    }
    for (const node of json.nodes ?? []) {
        if (node.name)
            names.push(node.name);
    }
    const items = [];
    for (const name of names) {
        const item = parseClothesMaterialName(name);
        if (item)
            items.push(item);
    }
    return uniqueClothesItems(items);
}
/** Parse the JSON chunk of a GLB / VRM buffer. */
export function readGlbJson(data) {
    const bytes = new Uint8Array(data);
    if (bytes.length < 20)
        return null;
    const magic = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
    if (magic !== 'glTF')
        return null;
    const view = new DataView(data);
    let offset = 12;
    while (offset + 8 <= bytes.length) {
        const length = view.getUint32(offset, true);
        const ctype = String.fromCharCode(bytes[offset + 4], bytes[offset + 5], bytes[offset + 6], bytes[offset + 7]);
        offset += 8;
        if (ctype.replace(/\0/g, '') === 'JSON') {
            const jsonBytes = bytes.subarray(offset, offset + length);
            try {
                return JSON.parse(new TextDecoder().decode(jsonBytes));
            }
            catch {
                return null;
            }
        }
        offset += length;
    }
    return null;
}
export function listClothesFromVrmBuffer(data) {
    const json = readGlbJson(data);
    if (!json)
        return [];
    return listClothesFromGltfJson(json);
}
//# sourceMappingURL=clothes-glb.js.map