import { sxT } from "../textTable.js?v=0.84.0";
import { b as bookTask, l as loadRawWorldBook, s as saveWorldBook, n as nextEntryUid, ab as bindCurrentLorebook, $ as refreshWorldList } from "./idle.js?v=0.84.0";
import { bK as entryTemplate, M as MARK, bL as SECTION_FIELDS, ab as freeBookName } from "./chat.js?v=0.84.0";
import { ah as TITLE, ag as COMMENT } from "./ball.js?v=0.84.0";
import "./boot.js?v=0.84.0";
const PERSONA = Object.freeze({ comment: COMMENT, head: (sxT("0hL8qFK3r5syGAc2Z0AtdclR0w-Dx6jB8cZQqbmb") + String(TITLE) + sxT("7qk")) });
const bare = row => row.replace(/^\s*[-*•]\s*/, '').trim();
const clean = line => String(line || '').replace(/\s*\n+\s*/g, ' ').trim();
async function addTo(book, spot, line, keys) {
    const text = clean(line);
    if (!text)
        throw new Error(sxT("k6yGBkG6BPai4jSZhmG"));
    const template = await entryTemplate();
    const uid = await bookTask(async () => {
        const data = (await loadRawWorldBook(book)) || { entries: {} };
        const same = Object.values(data.entries).find(entry => typeof entry?.comment === 'string' && entry.comment.trim() === spot.comment);
        if (same) {
            const content = String(same.content || '');
            if (content.split('\n').some(row => bare(row) === text))
                throw new Error((sxT("XOk") + String(TITLE) + sxT("1tywQOleoC1ns7CJWEA-CiK0qVf")));
            same.content = `${content.replace(/\s+$/, '') || spot.head}\n- ${text}`;
            if (!(same.key || []).length)
                same.key = [...keys];
            await saveWorldBook(book, data);
            return same.uid;
        }
        const mine = Object.values(data.entries).filter(entry => typeof entry?.comment === 'string' && entry.comment.startsWith(MARK));
        const id = nextEntryUid(data);
        const order = mine.reduce((most, entry) => Math.max(most, (Number(entry.order) || 0) + 10), 100);
        data.entries[id] = { uid: id, ...template, key: [...keys], comment: spot.comment, content: `${spot.head}\n- ${text}`, constant: false, order, displayIndex: id, ...SECTION_FIELDS };
        await saveWorldBook(book, data);
        return id;
    });
    return { uid, line: text, head: spot.head };
}
async function addLine({ book, personaName, line, keys }) {
    const target = book || freeBookName(personaName);
    const undo = await addTo(target, PERSONA, line, keys);
    if (!book) {
        await bindCurrentLorebook(target);
        await refreshWorldList(target);
    }
    return { book: target, undo };
}
function removeLine(book, { uid, line, head }) {
    return bookTask(async () => {
        const data = await loadRawWorldBook(book);
        const entry = data?.entries?.[uid];
        if (!entry)
            return;
        const rows = String(entry.content || '').split('\n');
        const at = rows.findIndex(row => /^\s*[-*•]\s/.test(row) && bare(row) === line);
        if (at < 0)
            throw new Error(sxT("VYHxcMs1Vp1kFWWxMVXBxWyjKMEEc2KEZ2R0WaTV7Ix5F-xWXCyYcxpSKd3lKs6LbvuyRprKJYZxHru0F719P9fBKN9"));
        rows.splice(at, 1);
        if (rows.some(row => row.trim() && row.trim() !== head))
            entry.content = rows.join('\n');
        else
            delete data.entries[uid];
        await saveWorldBook(book, data);
    });
}
export { addLine, addTo, removeLine };
