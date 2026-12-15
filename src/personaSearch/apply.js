import { writePersonaDescriptions, readPersona } from "../host/personas.js?v=0.42.0";
import { loadRawWorldBook, saveWorldBook, bookTask } from "../host/worldInfo.js?v=0.42.0";
import { freshKeys } from "../personaWrite/entryKeys.js?v=0.42.0";
import { speakerNames } from "../personaWrite/speakers.js?v=0.42.0";
import { replaceAll, replaceNth } from "./find.js?v=0.42.0";
async function currentText(part) {
    if (part.kind === 'desc')
        return String((await readPersona(part.personaId))?.description || '');
    const data = await loadRawWorldBook(part.book);
    return String(data?.entries?.[part.uid]?.content ?? '');
}
async function writeAll(changes) {
    const written = [];
    const skipped = [];
    const descs = new Map();
    for (const change of changes.filter(item => item.part.kind === 'desc')) {
        if (await currentText(change.part) !== change.before) {
            skipped.push(change);
            continue;
        }
        descs.set(change.part.personaId, change.after);
        written.push(change);
    }
    if (descs.size)
        await writePersonaDescriptions(descs);
    const byBook = new Map();
    for (const change of changes.filter(item => item.part.kind === 'wb')) {
        if (!byBook.has(change.part.book))
            byBook.set(change.part.book, []);
        byBook.get(change.part.book).push(change);
    }
    for (const [book, list] of byBook) {
        await bookTask(async () => {
            const data = await loadRawWorldBook(book);
            let touched = false;
            for (const change of list) {
                const entry = data?.entries?.[change.part.uid];
                if (!entry || String(entry.content ?? '') !== change.before) {
                    skipped.push(change);
                    continue;
                }
                const keys = freshKeys(entry, { before: change.before, after: change.after, skip: speakerNames() });
                if (keys)
                    entry.key = keys;
                entry.content = change.after;
                touched = true;
                written.push(change);
            }
            if (touched)
                await saveWorldBook(book, data);
        });
    }
    return { written, skipped };
}
export async function replaceParts(parts, query, to) {
    const changes = [];
    for (const part of parts) {
        const before = await currentText(part);
        const { text, count } = replaceAll(before, query, to);
        if (count)
            changes.push({ part, before, after: text, count });
    }
    const { written, skipped } = await writeAll(changes);
    return { count: written.reduce((sum, change) => sum + change.count, 0), undo: written.map(({ part, before, after }) => ({ part, before: after, after: before })), skipped: skipped.length };
}
export async function replaceOne(part, query, to, n) {
    const before = await currentText(part);
    const after = replaceNth(before, query, to, n);
    if (after === before)
        return { count: 0, undo: [] };
    const { written } = await writeAll([{ part, before, after }]);
    return { count: written.length, undo: written.map(change => ({ part, before: change.after, after: change.before })) };
}
export async function undoReplace(undo) {
    const { written, skipped } = await writeAll(undo);
    return { restored: written.length, skipped: skipped.length };
}
