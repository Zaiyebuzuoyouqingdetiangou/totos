import { sxT } from "../textTable.js?v=0.58.0";
import { loadRawWorldBook, saveWorldBook, nextEntryUid, worldBookNames, bookTask } from "../host/worldInfo.js?v=0.58.0";
import { loadWorldInfoModule } from "../host/stModules.js?v=0.58.0";
export const MARK = sxT("qfljf8J4Cp4");
const FALLBACK_ENTRY = Object.freeze({
    key: [], keysecondary: [], comment: '', content: '', constant: false, vectorized: false, selective: true, selectiveLogic: 0,
    addMemo: true, order: 100, position: 0, disable: false, ignoreBudget: false, excludeRecursion: false, preventRecursion: false,
    probability: 100, useProbability: true, depth: 4, group: '', groupOverride: false, groupWeight: 100, role: 0,
});
export async function entryTemplate() {
    const module = await loadWorldInfoModule();
    const template = module?.newWorldInfoEntryTemplate;
    return JSON.parse(JSON.stringify(template && typeof template === 'object' ? template : FALLBACK_ENTRY));
}
const createdHere = new Set();
export function freeBookName(personaName, verse = '') {
    const base = (verse ? `${MARK}${verse}` : (sxT("UBby1_Ya") + String(personaName || sxT("ei94Dw")))).replace(/[\\/:*?"<>|]/g, '');
    const taken = new Set([...worldBookNames(), ...createdHere]);
    if (!taken.has(base))
        return base;
    for (let n = 2; n < 100; n += 1)
        if (!taken.has(`${base} ${n}`))
            return `${base} ${n}`;
    return `${base} ${Date.now()}`;
}
export function writeMarkedEntries(bookName, mark, items, { keepOthers = false, drop = null } = {}) {
    return bookTask(() => writeNow(bookName, mark, items, keepOthers, drop));
}
async function writeNow(bookName, mark, items, keepOthers, drop) {
    const data = (await loadRawWorldBook(bookName)) || { entries: {} };
    const template = await entryTemplate();
    const replacing = new Set(items.map(item => `${mark}${item.title}`));
    let order = 100;
    for (const [uid, entry] of Object.entries(data.entries)) {
        const comment = typeof entry?.comment === 'string' ? entry.comment : '';
        if (!comment.startsWith(mark))
            continue;
        if (!keepOthers || replacing.has(comment) || drop?.(comment.slice(mark.length)))
            delete data.entries[uid];
        else
            order = Math.max(order, (Number(entry.order) || 0) + 10);
    }
    for (const item of items) {
        const uid = nextEntryUid(data);
        data.entries[uid] = {
            uid,
            ...JSON.parse(JSON.stringify(template)),
            key: [...item.keys],
            comment: `${mark}${item.title}`,
            content: item.content,
            constant: false,
            selective: true,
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
export const SECTION_FIELDS = Object.freeze({ excludeRecursion: true, preventRecursion: true, selective: true });
const toItem = section => ({ title: section.title, keys: section.keys, content: (sxT("0hL8qFK3r5syGAc2Z0AtdclR0w-Dx6jB8cZQqbmb") + String(section.title) + sxT("4FumaI") + String(section.body)), fields: { ...SECTION_FIELDS } });
export function writeSectionsToBook(bookName, sections) {
    return writeMarkedEntries(bookName, MARK, sections.map(toItem));
}
async function ownEntries(bookName) {
    const data = bookName ? await loadRawWorldBook(bookName) : null;
    const list = Object.values(data?.entries || {}).filter(entry => typeof entry?.comment === 'string' && entry.comment.startsWith(MARK));
    return { data, list };
}
export async function addSectionsToBook(bookName, sections) {
    const had = new Set((await ownEntries(bookName)).list.map(entry => entry.comment));
    await writeMarkedEntries(bookName, MARK, sections.map(toItem), { keepOthers: true });
    return sections.map(section => section.title).filter(title => !had.has(`${MARK}${title}`));
}
export function setSectionBodies(bookName, sections) {
    return bookTask(async () => {
        const { data, list } = await ownEntries(bookName);
        const found = sections.map(section => [section, list.find(item => item.comment.slice(MARK.length).trim() === section.title)]);
        const lost = found.find(([, entry]) => !entry);
        if (lost)
            throw new Error((sxT("4Y-GgqRkhn4") + String(bookName) + sxT("c54vnKWX5SYoK3ZK") + String(lost[0].title) + sxT("dEKYnUkcu7TIqa3W39xslPmF7NEk4wAwpOEVDAH1KdzibokG")));
        for (const [section, entry] of found) {
            const head = String(entry.content || '').match(new RegExp(sxT("Dk0V35HFFS9bW1RjNuGwu2kZrG8pbSfRowMp5p-Bv91DAQMz6b5YSuaAhrVUH93vwRr1sEr8UvRucX81rnV5II"), ""))?.[0].trim() || (sxT("0hL8qFK3r5syGAc2Z0AtdclR0w-Dx6jB8cZQqbmb") + String(section.title) + sxT("7qk"));
            entry.content = `${head}\n${String(section.body || '').trim()}`;
        }
        if (found.length)
            await saveWorldBook(bookName, data);
    });
}
export function removeSections(bookName, titles) {
    return bookTask(async () => {
        const { data, list } = await ownEntries(bookName);
        const gone = list.filter(entry => titles.includes(entry.comment.slice(MARK.length)));
        if (!gone.length)
            return 0;
        for (const entry of gone)
            delete data.entries[entry.uid];
        await saveWorldBook(bookName, data);
        return gone.length;
    });
}
export function setSectionsEnabled(bookName, enabled, uids = null) {
    return bookTask(async () => {
        const { data, list } = await ownEntries(bookName);
        const only = uids ? new Set(uids.map(String)) : null;
        const changed = list.filter(entry => (!only || only.has(String(entry.uid))) && (entry.disable === true) === enabled);
        if (!changed.length)
            return [];
        for (const entry of changed)
            entry.disable = !enabled;
        await saveWorldBook(bookName, data);
        return changed.map(entry => entry.uid);
    });
}
