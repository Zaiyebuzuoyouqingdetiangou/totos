import { sxT } from "../textTable.js?v=0.57.0";
import { readPersona, writePersonaDescription } from "../host/personas.js?v=0.57.0";
import { loadRawWorldBook, saveWorldBook, bookTask, worldBookNames } from "../host/worldInfo.js?v=0.57.0";
import { readJsonOr, updateJson } from "../storage/files.js?v=0.57.0";
import { shortHash } from "../shared/hash.js?v=0.57.0";
export const KEEP = 20;
const QUIET = 30 * 60 * 1000;
const fileOf = id => `persona-history-${shortHash(id)}`;
const lastAt = new Map();
const clone = value => JSON.parse(JSON.stringify(value ?? null));
async function capture(id) {
    const persona = await readPersona(id);
    if (!persona)
        return null;
    const book = String(persona.lorebook || '');
    let entries = null;
    if (book && worldBookNames().includes(book)) {
        try {
            entries = clone((await loadRawWorldBook(book))?.entries || {});
        }
        catch {
            entries = null;
        }
    }
    return { name: persona.name || '', description: String(persona.description || ''), book, entries };
}
const sameShape = (a, b) => !!a && !!b && a.description === b.description && a.book === b.book && JSON.stringify(a.entries) === JSON.stringify(b.entries);
export async function snapPersona(id, why, { force = false } = {}) {
    if (!id)
        return false;
    const now = Date.now();
    if (!force && now - (lastAt.get(id) || 0) < QUIET)
        return false;
    lastAt.set(id, now);
    try {
        const shape = await capture(id);
        if (!shape)
            return false;
        let saved = false;
        await updateJson(fileOf(id), current => {
            const list = Array.isArray(current?.list) ? current.list : [];
            if (!force && list[0] && now - list[0].at < QUIET)
                return undefined;
            if (sameShape(list[0], shape))
                return undefined;
            saved = true;
            return { id, list: [{ at: now, why: String(why || sxT("NGQL44")), ...shape }, ...list].slice(0, KEEP) };
        });
        return saved;
    }
    catch (error) {
        console.warn(sxT("M1fIUYAwr8EhbyySBYRZfQdvmeCAssc4"), error);
        return false;
    }
}
export async function snapPersonas(ids, why) {
    for (const id of new Set(ids))
        await snapPersona(id, why);
}
export async function listVersions(id) {
    const data = await readJsonOr(fileOf(id), null);
    return Array.isArray(data?.list) ? data.list : [];
}
export async function changedParts(id, version) {
    const now = await capture(id);
    if (!now)
        return 0;
    let count = now.description === version.description ? 0 : 1;
    if (now.book !== version.book)
        return count + 1;
    const a = now.entries || {};
    const b = version.entries || {};
    for (const uid of new Set([...Object.keys(a), ...Object.keys(b)]))
        if (JSON.stringify(a[uid]) !== JSON.stringify(b[uid]))
            count += 1;
    return count;
}
export async function restoreVersion(id, version) {
    await snapPersona(id, sxT("WWMFdFMB9ffIaI"), { force: true });
    let book = 'none';
    if (version.book && version.entries) {
        if (worldBookNames().includes(version.book)) {
            await bookTask(async () => {
                const data = await loadRawWorldBook(version.book);
                if (!data)
                    throw new Error((sxT("4Y-GgqRkhn4") + String(version.book) + sxT("Dw-wKY4FfFkuvrWuJDoGWsNoEScvrVLo")));
                data.entries = clone(version.entries);
                await saveWorldBook(version.book, data);
            });
            book = 'done';
        }
        else
            book = 'gone';
    }
    await writePersonaDescription(id, version.description, book === 'done' ? { lorebook: version.book } : {});
    return { book };
}
