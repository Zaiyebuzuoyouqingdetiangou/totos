import { sxT } from "../textTable.js?v=0.11.0";
import { loadRawWorldBook, saveWorldBook, nextEntryUid, worldBookNames } from "../host/worldInfo.js?v=0.11.0";
import { loadWorldInfoModule } from "../host/stModules.js?v=0.11.0";
const MARK = sxT("qfljf8J4Cp4");
const FALLBACK_ENTRY = Object.freeze({
    key: [], keysecondary: [], comment: '', content: '', constant: false, vectorized: false, selective: true, selectiveLogic: 0,
    addMemo: true, order: 100, position: 0, disable: false, ignoreBudget: false, excludeRecursion: false, preventRecursion: false,
    probability: 100, useProbability: true, depth: 4, group: '', groupOverride: false, groupWeight: 100, role: 0,
});
async function entryTemplate() {
    const module = await loadWorldInfoModule();
    const template = module?.newWorldInfoEntryTemplate;
    return JSON.parse(JSON.stringify(template && typeof template === 'object' ? template : FALLBACK_ENTRY));
}
const createdHere = new Set();
export function freeBookName(personaName) {
    const base = (sxT("UBby1_Ya") + String(personaName || sxT("ei94Dw"))).replace(/[\\/:*?"<>|]/g, '');
    const taken = new Set([...worldBookNames(), ...createdHere]);
    if (!taken.has(base))
        return base;
    for (let n = 2; n < 100; n += 1)
        if (!taken.has(`${base} ${n}`))
            return `${base} ${n}`;
    return `${base} ${Date.now()}`;
}
export async function writeMarkedEntries(bookName, mark, items) {
    const data = (await loadRawWorldBook(bookName)) || { entries: {} };
    const template = await entryTemplate();
    for (const [uid, entry] of Object.entries(data.entries)) {
        if (typeof entry?.comment === 'string' && entry.comment.startsWith(mark))
            delete data.entries[uid];
    }
    let order = 100;
    for (const item of items) {
        const uid = nextEntryUid(data);
        data.entries[uid] = {
            uid,
            ...JSON.parse(JSON.stringify(template)),
            key: [...item.keys],
            comment: `${mark}${item.title}`,
            content: item.content,
            constant: false,
            selective: false,
            order,
            displayIndex: uid,
            ...(item.fields || {}),
        };
        order += 10;
    }
    await saveWorldBook(bookName, data);
    createdHere.add(bookName);
    return items.length;
}
export function writeSectionsToBook(bookName, sections) {
    return writeMarkedEntries(bookName, MARK, sections.map(section => ({ title: section.title, keys: section.keys, content: (sxT("0hL8qFK3r5syGAc2Z0AtdclR0w-Dx6jB8cZQqbmb") + String(section.title) + sxT("4FumaI") + String(section.body)) })));
}
