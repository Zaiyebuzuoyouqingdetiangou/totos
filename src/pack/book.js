import { sxT } from "../textTable.js?v=0.60.0";
import { b as bookTask, l as loadRawWorldBook, s as saveWorldBook, n as nextEntryUid, ab as bindCurrentLorebook, ad as refreshWorldList } from "./idle.js?v=0.60.0";
import { M as MARK, al as freeBookName, b8 as entryTemplate, aH as SECTION_FIELDS } from "./chat.js?v=0.60.0";
import "./boot.js?v=0.60.0";
const PREFIX = sxT("WUA-WK_Hhh9fzw");
const groupContent = (title, items) => (sxT("0hL8qFK3r5syGAc2Z0AtdclR0w-Dx6jB8cZQqbmb") + String(title) + sxT("4FumaI") + String(items.map(item => `- ${item}`).join('\n')));
const ownTitle = (entry, title) => typeof entry?.comment === 'string' && entry.comment.trim() === `${MARK}${title}`;
async function addGroup({ book, personaName, group }) {
    const target = book || freeBookName(personaName);
    const template = await entryTemplate();
    const title = `${PREFIX}${group.title}`;
    const done = await bookTask(async () => {
        const data = (await loadRawWorldBook(target)) || { entries: {} };
        const same = Object.values(data.entries).find(entry => ownTitle(entry, title));
        if (same) {
            const before = { content: String(same.content || ''), key: [...(same.key || [])] };
            const have = new Set(before.content.split('\n').map(line => line.replace(/^\s*[-*•]\s*/, '').trim()));
            const fresh = group.items.filter(item => !have.has(item));
            if (!fresh.length)
                throw new Error((sxT("XOk") + String(title) + sxT("q56f_cFwZMIBSlsrJyLpj1BPylikFBhfIbPXxSuQGiITm4")));
            same.content = `${before.content.replace(/\s+$/, '')}\n${fresh.map(item => `- ${item}`).join('\n')}`;
            same.key = [...new Set([...before.key, ...group.keys])];
            await saveWorldBook(target, data);
            return { uid: same.uid, content: same.content, before };
        }
        const ours = Object.values(data.entries).filter(entry => typeof entry?.comment === 'string' && entry.comment.startsWith(MARK));
        const uid = nextEntryUid(data);
        const content = groupContent(title, group.items);
        const order = ours.reduce((most, entry) => Math.max(most, (Number(entry.order) || 0) + 10), 100);
        data.entries[uid] = { uid, ...template, key: [...group.keys], comment: `${MARK}${title}`, content, constant: false, order, displayIndex: uid, ...SECTION_FIELDS };
        await saveWorldBook(target, data);
        return { uid, content, before: null };
    });
    if (!book) {
        await bindCurrentLorebook(target);
        await refreshWorldList(target);
    }
    return { book: target, title, undo: done };
}
function removeGroup(book, { uid, content, before }) {
    return bookTask(async () => {
        const data = await loadRawWorldBook(book);
        const entry = data?.entries?.[uid];
        if (!entry)
            return;
        if (String(entry.content || '') !== content)
            throw new Error(sxT("VYHxcMs1Vp1kFWWxMVXBxWyjKMEEc2KEZ2R0WaTV7Ix5F-xWXCyYcxpSKd3lKs6LbvuyRprKJYZxHru0F719P9fBKN9"));
        if (before)
            Object.assign(entry, { content: before.content, key: [...before.key] });
        else
            delete data.entries[uid];
        await saveWorldBook(book, data);
    });
}
export { PREFIX, addGroup, groupContent, removeGroup };
