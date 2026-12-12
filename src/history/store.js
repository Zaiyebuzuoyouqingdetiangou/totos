import { sxT } from "../textTable.js?v=0.39.0";
import { fieldValue } from "../prompt/sections.js?v=0.39.0";
import { looksLikeNpcBatch, parseNpcs } from "../prompt/core/lib/npcFormat.js?v=0.39.0";
import { verseOf } from "../personaWrite/verse.js?v=0.39.0";
import { makeShelf } from "../storage/shelf.js?v=0.39.0";
import { report } from "../storage/files.js?v=0.39.0";
import { oldLocal, dropOldLocal, once } from "../storage/legacy.js?v=0.39.0";
const MAX_ITEMS = 12;
const OLD_KEY = 'totos_history_v1';
const shelf = makeShelf('history', MAX_ITEMS);
let count = null;
function sig(text) {
    let value = 2166136261;
    for (let i = 0; i < text.length; i += 1)
        value = Math.imul(value ^ text.charCodeAt(i), 16777619);
    return `${text.length}:${(value >>> 0).toString(36)}`;
}
function nameOf(output) {
    if (!looksLikeNpcBatch(output))
        return fieldValue(output, sxT("yYS1qI"));
    const people = parseNpcs(output);
    return ("NPC " + String(people.length) + sxT("IhDWEmUH") + String(people.map(npc => npc.name).filter(Boolean).join(sxT("4qk")))).slice(0, 80);
}
function metaOf(output, { symbol = '', charName = '', at }) {
    return { at: Number(at) || Date.now(), symbol: String(symbol || ''), charName: String(charName || ''), name: nameOf(output), verse: verseOf(output), chars: output.length, sig: sig(output) };
}
function oldItems() {
    const old = oldLocal(OLD_KEY);
    return Array.isArray(old) ? old.filter(entry => entry && typeof entry.output === 'string' && entry.output.trim()) : [];
}
const moveOld = once(async () => {
    const old = oldLocal(OLD_KEY);
    if (old === null)
        return;
    const items = oldItems();
    let ok = true;
    for (const item of items.reverse())
        ok = await shelf.put(String(item.id || `${item.at}-old`), item.output, metaOf(item.output, item)) && ok;
    if (!ok || (items.length && !(await shelf.list()).length))
        return;
    dropOldLocal(OLD_KEY);
});
export async function listHistory() {
    await moveOld();
    let items = [];
    try {
        items = (await shelf.list()).map(item => ({ ...item, id: item.key }));
    }
    catch (error) {
        report(error);
    }
    const left = oldItems().filter(item => !items.some(saved => saved.id === String(item.id)));
    if (left.length) {
        items = [...items, ...left.map(item => ({ ...metaOf(item.output, item), id: String(item.id) }))]
            .sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0)).slice(0, MAX_ITEMS);
    }
    count = items.length;
    return items;
}
export async function openHistory(id) {
    await moveOld();
    try {
        const output = await shelf.get(String(id));
        if (typeof output === 'string')
            return output;
    }
    catch (error) {
        report(error);
    }
    return oldItems().find(item => String(item.id) === String(id))?.output || '';
}
export async function addHistory({ output, symbol = '', charName = '' }) {
    const text = String(output || '');
    if (!text.trim())
        return false;
    await moveOld();
    let items = [];
    try {
        items = await shelf.list();
    }
    catch { }
    const same = items.find(item => item.sig === sig(text));
    const id = same?.key || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const ok = await shelf.put(id, text, metaOf(text, { symbol, charName, at: Date.now() }));
    if (ok)
        count = Math.min(MAX_ITEMS, items.length + (same ? 0 : 1));
    return ok;
}
export async function removeHistory(id) {
    await moveOld();
    return shelf.remove(String(id));
}
export async function clearHistory() {
    await moveOld();
    count = 0;
    return shelf.clear();
}
export const knownHistoryCount = () => count;
export const hasOldHistory = () => Array.isArray(oldLocal(OLD_KEY)) && oldLocal(OLD_KEY).length > 0;
