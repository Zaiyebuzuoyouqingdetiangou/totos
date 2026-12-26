import { sxT } from "../textTable.js?v=0.67.0";
import { r as readPersona, l as loadRawWorldBook, p as plainLines, ai as writePersonaDescriptions, b as bookTask, s as saveWorldBook } from "./idle.js?v=0.67.0";
import { q as freshKeys, o as speakerNames } from "./ball.js?v=0.67.0";
import { j as cardPartText, aA as snapPersonas, w as writeCardParts } from "./chat.js?v=0.67.0";
import { r as replaceAll, a as replaceNth } from "./find.js?v=0.67.0";
import "./boot.js?v=0.67.0";
async function currentText(part) {
    if (part.kind === 'card')
        return String(await cardPartText(part) ?? '');
    if (part.kind === 'desc')
        return String((await readPersona(part.personaId))?.description || '');
    const data = await loadRawWorldBook(part.book);
    return plainLines(data?.entries?.[part.uid]?.content);
}
const applyChanges = (changes, why) => writeAll(changes, why);
async function writeAll(changes, why = sxT("Tnss3Qrw4vv")) {
    await snapPersonas(changes.filter(item => item.part.kind !== 'card' && item.part.personaId).map(item => item.part.personaId), why);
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
    const byCard = new Map();
    for (const change of changes.filter(item => item.part.kind === 'card')) {
        if (!byCard.has(change.part.avatar))
            byCard.set(change.part.avatar, []);
        byCard.get(change.part.avatar).push(change);
    }
    for (const [avatar, list] of byCard) {
        const fresh = [];
        for (const change of list)
            (await currentText(change.part) === change.before ? fresh : skipped).push(change);
        if (!fresh.length)
            continue;
        const { ensureBackup } = await import("./chat.js?v=0.67.0").then(n => n.d1);
        await ensureBackup(avatar);
        await writeCardParts(avatar, fresh.map(change => ({ field: change.part.field, index: change.part.index, text: change.after })));
        written.push(...fresh);
    }
    const owners = [...new Set(changes.filter(item => item.part.kind === 'wb' && item.part.avatar).map(item => item.part.avatar))];
    if (owners.length) {
        const { ensureBackup } = await import("./chat.js?v=0.67.0").then(n => n.d1);
        for (const avatar of owners)
            await ensureBackup(avatar);
    }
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
                if (!entry || plainLines(entry.content) !== change.before) {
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
    const cards = new Set(written.map(change => change.part.avatar).filter(Boolean));
    if (cards.size)
        import("./chat.js?v=0.67.0").then(n => n.d3).then(({ touchCard }) => {
            for (const avatar of cards)
                touchCard(avatar);
        }).catch(() => { });
    return { written, skipped };
}
async function replaceParts(parts, query, to) {
    const changes = [];
    for (const part of parts) {
        const before = await currentText(part);
        const { text, count } = replaceAll(before, query, to);
        if (count)
            changes.push({ part, before, after: text, count });
    }
    const { written, skipped } = await writeAll(changes, (sxT("ETUO9CXzdzG4qw") + String(query) + sxT("Xqk")));
    return { count: written.reduce((sum, change) => sum + change.count, 0), undo: written.map(({ part, before, after }) => ({ part, before: after, after: before })), skipped: skipped.length };
}
async function replaceOne(part, query, to, n) {
    const before = await currentText(part);
    const after = replaceNth(before, query, to, n);
    if (after === before)
        return { count: 0, undo: [] };
    const { written } = await writeAll([{ part, before, after }], (sxT("ETUO9CXzdzG4qw") + String(query) + sxT("Xqk")));
    return { count: written.length, undo: written.map(change => ({ part, before: change.after, after: change.before })) };
}
async function undoReplace(undo) {
    const { written, skipped } = await writeAll(undo, sxT("fnrS-krw4vv"));
    return { restored: written.length, skipped: skipped.length };
}
export { applyChanges, currentText, replaceOne, replaceParts, undoReplace };
