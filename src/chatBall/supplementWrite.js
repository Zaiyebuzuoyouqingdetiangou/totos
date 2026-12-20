import { sxT } from "../textTable.js?v=0.52.0";
import { errorText } from "../shared/text.js?v=0.52.0";
import { currentPersona, writeCurrentDescription } from "../host/personas.js?v=0.52.0";
import { loadRawWorldBook, saveWorldBook, bookTask } from "../host/worldInfo.js?v=0.52.0";
import { freshKeys } from "../personaWrite/entryKeys.js?v=0.52.0";
import { speakerNames } from "../personaWrite/speakers.js?v=0.52.0";
import { markStory } from "./story.js?v=0.52.0";
import { splitChange } from "./changeView.js?v=0.52.0";
import { findItem, runItems, pairItems, notify, loadCore, personaLog } from "./supplement.js?v=0.52.0";
import { snapPersona } from "../personaHistory/store.js?v=0.52.0";
async function readPart(item) {
    if (item.edit.part === 'desc')
        return { text: String((await currentPersona())?.description || '') };
    const data = await loadRawWorldBook(item.book);
    const entry = data?.entries?.[item.edit.part.slice(3)];
    if (!entry)
        throw new Error(sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCHBaTkG"));
    return { text: String(entry.content || ''), data, entry };
}
async function writePart(item, part, next) {
    if (item.edit.part === 'desc') {
        await writeCurrentDescription(next);
        return;
    }
    const keys = freshKeys(part.entry, { before: part.text, after: next, skip: speakerNames() });
    if (keys)
        part.entry.key = keys;
    part.entry.content = next;
    await saveWorldBook(item.book, part.data);
}
async function samePersona(item) {
    const persona = await currentPersona();
    if (persona?.id !== item.personaId)
        throw new Error(sxT("PwJVD29OPYSpWoe0b6Jj05T0YoaKf1sBZYp55ACB4DpGEy1GH9MPgOyKcqNGETxbDLyNJ2P0"));
}
let order = 0;
function undoRecord(before, after) {
    let head = 0;
    const max = Math.min(before.length, after.length);
    while (head < max && before[head] === after[head])
        head += 1;
    let tail = 0;
    while (tail < max - head && before[before.length - 1 - tail] === after[after.length - 1 - tail])
        tail += 1;
    return { before, after, head, tail, at: ++order };
}
const PADS = [[24, 24], [12, 12], [6, 6], [16, 0], [0, 16], [6, 0], [0, 6], [0, 0]];
function revertIn(text, undo) {
    if (text === undo.after)
        return undo.before;
    const newEnd = undo.after.length - undo.tail;
    const oldEnd = undo.before.length - undo.tail;
    for (const [left, right] of PADS) {
        const start = Math.max(0, undo.head - left);
        const from = undo.after.slice(start, Math.min(undo.after.length, newEnd + right));
        const at = from ? text.indexOf(from) : -1;
        if (at < 0 || at !== text.lastIndexOf(from))
            continue;
        const to = undo.before.slice(start, Math.min(undo.before.length, oldEnd + right));
        return text.slice(0, at) + to + text.slice(at + from.length);
    }
    return null;
}
async function guarded(item, run) {
    if (item.busy)
        return;
    item.busy = true;
    item.error = '';
    notify();
    await snapPersona(item.personaId, item.why || sxT("si0LfKd_t57"));
    try {
        await run();
    }
    catch (error) {
        item.error = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
    }
    item.busy = false;
    notify();
}
export async function writeSupplement(itemId) {
    const item = findItem(itemId);
    if (!(item?.keys || item?.edit || item?.group) || item.status !== 'proposed')
        return true;
    if (!await ownBook(item))
        return false;
    if (item.keys) {
        await writeKeys(item);
        return true;
    }
    if (item.group) {
        await writeGroup(item);
        return true;
    }
    await guarded(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore();
        const { part, next } = await bookTask(async () => {
            const read = await readPart(item);
            const changed = applySupplement(read.text, item.edit);
            if (changed === null)
                throw new Error(sxT("mqHdabGFli0JfMWx2mY3WB9SAfaTPb7ykSuIRUOfwu5CV95P7z6YrvWQpZs2XvbR2uq-5-a_NqTddaTDoUGM5uus"));
            await writePart(item, read, changed);
            return { part: read, next: changed };
        });
        Object.assign(item, { status: 'written', undo: undoRecord(part.text, next) });
        if (item.story)
            markStory(item.story.chat, item.story.upTo);
        pairPicked(item, true);
    });
    return true;
}
async function ownBook(item) {
    const part = item.keys?.part || item.edit?.part || '';
    if (part === 'desc' || !item.book)
        return true;
    const { checkShared } = await import("../personaCopy/sharedGuard.js?v=0.52.0");
    const book = await checkShared(item.personaId, item.book);
    if (!book)
        return false;
    if (book !== item.book) {
        for (const other of personaLog(item.personaId))
            if (other.book === item.book && other.status === 'proposed')
                other.book = book;
        item.book = book;
        notify();
    }
    return true;
}
function pairPicked(item, picked) {
    if (!item.pair)
        return;
    for (const other of runPair(item)) {
        if (picked && other.status === 'proposed')
            Object.assign(other, { status: 'dropped', byPair: true });
        else if (!picked && other.byPair && other.status === 'dropped')
            Object.assign(other, { status: 'proposed', byPair: false });
    }
}
const runPair = item => pairItems(item.pair).filter(other => other !== item);
const sameKeys = (a, b) => JSON.stringify([...(a || [])]) === JSON.stringify([...(b || [])]);
async function swapKeys(item, from, to) {
    await samePersona(item);
    await bookTask(async () => {
        const data = await loadRawWorldBook(item.book);
        const entry = data?.entries?.[item.keys.part.slice(3)];
        if (!entry)
            throw new Error(sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCndJTkG"));
        if (!sameKeys(entry.key, from))
            throw new Error(sxT("78RGEij89rObp-o8-bxmeYX8LEhzBihoMWvTwoBEDkZdMzdv7h_qrrJNoDCCag_mmKw"));
        entry.key = [...to];
        await saveWorldBook(item.book, data);
    });
}
async function writeKeys(item) {
    await guarded(item, async () => {
        await swapKeys(item, item.keys.before, item.keys.after);
        Object.assign(item, { status: 'written', undo: { at: ++order } });
    });
}
async function writeGroup(item) {
    await guarded(item, async () => {
        await samePersona(item);
        const { addGroup } = await import("../wardrobeMore/book.js?v=0.52.0");
        const done = await addGroup({ book: item.book, personaName: item.personaName, group: item.group });
        if (done.book !== item.book)
            for (const other of personaLog(item.personaId))
                if (other.status === 'proposed' && other.book === item.book)
                    other.book = done.book;
        Object.assign(item, { book: done.book, where: done.title, status: 'written', undo: { at: ++order, ...done.undo } });
    });
}
export async function editWritten(itemId, added) {
    const item = findItem(itemId);
    if (!item?.undo || item.status !== 'written')
        return false;
    const parts = splitChange(item.edit.before, item.edit.after);
    const after = parts.head + String(added ?? '') + parts.tail;
    if (after === item.edit.after)
        return false;
    let done = false;
    await guarded(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore();
        const edit = { ...item.edit, after };
        const undo = await bookTask(async () => {
            const part = await readPart(item);
            const base = revertIn(part.text, item.undo);
            if (base === null)
                throw new Error(sxT("-r53GWpdUhJfYIQQlYb20_mZG1b-aVhesbgevZzOzAfH9c93cZwp06tI6Oq84x3sNvDN5lRVCmGpqs-7"));
            const next = applySupplement(base, edit);
            if (next === null)
                throw new Error(sxT("RCMXLMDwcGmlr6Sjd0KpIhZtLJ01biOXftv"));
            await writePart(item, part, next);
            return undoRecord(base, next);
        });
        Object.assign(item, { edit, edited: true, undo });
        done = true;
    });
    return done;
}
export async function undoSupplement(itemId) {
    const item = findItem(itemId);
    if (!item?.undo || item.status !== 'written')
        return;
    if (item.keys) {
        await guarded(item, async () => { await swapKeys(item, item.keys.after, item.keys.before); item.status = 'undone'; });
        return;
    }
    if (item.group) {
        await guarded(item, async () => {
            await samePersona(item);
            const { removeGroup } = await import("../wardrobeMore/book.js?v=0.52.0");
            await removeGroup(item.book, item.undo);
            item.status = 'undone';
        });
        return;
    }
    await guarded(item, async () => {
        await samePersona(item);
        await bookTask(async () => {
            const part = await readPart(item);
            const back = revertIn(part.text, item.undo);
            if (back === null)
                throw new Error(sxT("-r53GWpdUhJfYIQQlYb20_mZG1b-aVhesbgevZzOEWjixtPw0QCp06tI6Oq84x3sNvDN5lRVCmGpqs-7"));
            await writePart(item, part, back);
        });
        item.status = 'undone';
        pairPicked(item, false);
    });
}
export async function writeRun(run) {
    for (const item of runItems(run))
        if (item.status === 'proposed' && !await writeSupplement(item.id))
            return;
}
export async function undoRun(run) {
    const written = runItems(run).filter(item => item.status === 'written').sort((a, b) => b.undo.at - a.undo.at);
    for (const item of written)
        await undoSupplement(item.id);
}
