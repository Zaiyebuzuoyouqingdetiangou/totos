import { sxT } from "../textTable.js?v=0.84.1";
import { g as currentCharacter, e as characterBookNames, v as updateJson, aa as readJson } from "./chat.js?v=0.84.1";
import { l as loadRawWorldBook, s as saveWorldBook, b as bookTask, p as plainLines } from "./idle.js?v=0.84.1";
import "./boot.js?v=0.84.1";
const FILE = 'lorebackups';
const KEEP = 5;
const GONE = sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCHBaTkG");
const clean = value => (Array.isArray(value?.list) ? value.list : []).filter(item => item && item.book && typeof item.content === 'string');
const isSame = source => item => item.book === source.book && String(item.uid) === String(source.uid);
async function put({ book, uid }, next) {
    const card = await currentCharacter();
    const mine = card && (await characterBookNames(card)).some(item => item.name === book);
    if (mine) {
        const { readCardPart, writeCardPart } = await import("./ball.js?v=0.84.1").then(n => n.c8);
        const target = { kind: 'wb', avatar: card.avatar, book, uid };
        await writeCardPart(target, await readCardPart(target), next);
        return;
    }
    const data = await loadRawWorldBook(book);
    if (!data?.entries?.[uid])
        throw new Error(GONE);
    data.entries[uid].content = next;
    await saveWorldBook(book, data);
}
function writeEntryBack(source, text) {
    return bookTask(async () => {
        const entry = (await loadRawWorldBook(source.book))?.entries?.[source.uid];
        if (!entry)
            throw new Error(GONE);
        const before = plainLines(entry.content);
        await updateJson(FILE, current => ({ list: [{ book: source.book, uid: source.uid, title: source.title, content: before, at: Date.now() }, ...clean(current).filter(item => !isSame(source)(item))].slice(0, KEEP) }));
        await put(source, text);
        return (sxT("2ISKtXaf4bmfXY2X8aG") + String(source.book) + sxT("HQmv1jg9") + String(source.title) + sxT("PFuU8I"));
    });
}
async function entryBackup(source) {
    if (source?.kind !== 'lore' || source.uid === null)
        return null;
    try {
        return clean(await readJson(FILE)).find(isSame(source)) || null;
    }
    catch {
        return null;
    }
}
function undoEntry(source) {
    return bookTask(async () => {
        const backup = await entryBackup(source);
        if (!backup)
            throw new Error(sxT("8vXbjyM985K7smX4X_dtxE60qVf"));
        await put(source, backup.content);
        await updateJson(FILE, current => { const list = clean(current).filter(item => !isSame(source)(item)); return list.length ? { list } : null; });
        return (sxT("ItjNbPT--n07D3ZK") + String(source.book) + sxT("HQmv1jg9") + String(source.title) + sxT("1t2_m1gRP_BrYFA7X_dpcgn1qVf"));
    });
}
export { entryBackup, undoEntry, writeEntryBack };
