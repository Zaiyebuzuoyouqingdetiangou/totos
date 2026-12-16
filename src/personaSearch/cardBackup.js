import { sxT } from "../textTable.js?v=0.43.0";
import { characterByAvatar } from "../host/characters.js?v=0.43.0";
import { cardFields, writeCardParts } from "../host/cardText.js?v=0.43.0";
import { readWorldBook, loadRawWorldBook, saveWorldBook, bookTask } from "../host/worldInfo.js?v=0.43.0";
import { readJson, writeJson, removeJson } from "../storage/files.js?v=0.43.0";
function nameOf(avatar) {
    let hash = 0x811c9dc5;
    for (const char of String(avatar)) {
        hash ^= char.codePointAt(0);
        hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return `card-backup-${hash.toString(36)}`;
}
const known = new Map();
export async function hasBackup(avatar) {
    if (!avatar)
        return false;
    if (!known.has(avatar)) {
        try {
            known.set(avatar, (await readJson(nameOf(avatar)))?.avatar === avatar);
        }
        catch {
            return false;
        }
    }
    return known.get(avatar);
}
const worldOf = character => String(character?.data?.extensions?.world || '');
export async function ensureBackup(avatar) {
    if (await hasBackup(avatar))
        return;
    const character = await characterByAvatar(avatar);
    if (!character)
        throw new Error(sxT("o0mYVU12w3u1XMNXMH3CUmMMYIyvKPARux96esCJqDVsJo_XvxAfUy"));
    const book = worldOf(character);
    const entries = book ? Object.fromEntries((await readWorldBook(book) || []).map(entry => [entry.uid, entry.content])) : {};
    const ok = await writeJson(nameOf(avatar), { avatar, name: character.name || '', savedAt: new Date().toISOString(), fields: cardFields(character), world: book ? { name: book, entries } : null });
    if (!ok)
        throw new Error(sxT("Gi32KgF0vMpAfd7b7eYdZSIwkgK000Iz_U1N2_4fS5qteBtw6gLckXRrUjbMkbUi"));
    known.set(avatar, true);
}
export async function restoreBackup(avatar) {
    const backup = await readJson(nameOf(avatar));
    if (backup?.avatar !== avatar)
        throw new Error(sxT("8vTWmFc3l1V4QA5rX_dtxE60qVf"));
    const fields = backup.fields || {};
    const changes = [];
    for (const [field, value] of Object.entries(fields)) {
        if (field === 'alternate_greetings') {
            if (Array.isArray(value))
                value.forEach((text, index) => changes.push({ field, index, text: String(text ?? '') }));
        }
        else if (typeof value === 'string')
            changes.push({ field, text: value });
    }
    await writeCardParts(avatar, changes);
    let entries = 0;
    if (backup.world?.name) {
        await bookTask(async () => {
            const data = await loadRawWorldBook(backup.world.name);
            if (!data?.entries)
                return;
            for (const [uid, content] of Object.entries(backup.world.entries || {})) {
                const entry = data.entries[uid];
                if (entry && entry.content !== content) {
                    entry.content = content;
                    entries += 1;
                }
            }
            if (entries)
                await saveWorldBook(backup.world.name, data);
        });
    }
    return { entries };
}
export async function removeBackup(avatar) {
    await removeJson(nameOf(avatar));
    known.set(avatar, false);
}
