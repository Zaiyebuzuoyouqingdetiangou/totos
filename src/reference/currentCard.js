import { sxT } from "../textTable.js?v=0.58.3";
import { currentCharacter, characterFields, characterBookNames } from "../host/characters.js?v=0.58.3";
import { readWorldBook, isMachineEntry } from "../host/worldInfo.js?v=0.58.3";
import { getContext, inGroupChat } from "../host/context.js?v=0.58.3";
import { getSettings } from "../settings.js?v=0.58.3";
const MAX_ENTRIES = 1000;
const KEEP_MS = 20000;
let kept = null;
let keptTimer = 0;
let listening = false;
function forget() {
    kept = null;
    clearTimeout(keptTimer);
}
function watchBooks() {
    if (listening)
        return;
    listening = true;
    const ctx = getContext();
    const type = ctx?.eventTypes?.WORLDINFO_UPDATED;
    if (type)
        try {
            ctx.eventSource?.on?.(type, forget);
        }
        catch { }
}
async function loadBooks(character) {
    const names = await characterBookNames(character);
    const key = `${character.avatar}|${names.map(item => item.name).join('|')}`;
    if (kept?.key === key)
        return kept.books;
    const books = [];
    for (const { name, origin } of names) {
        const entries = (await readWorldBook(name))?.filter(entry => !isMachineEntry(entry.title));
        if (entries)
            books.push({ name, origin, entries: entries.slice(0, MAX_ENTRIES) });
    }
    watchBooks();
    forget();
    kept = { key, books };
    keptTimer = setTimeout(forget, KEEP_MS);
    return books;
}
function toEntries(entries, skipped) {
    return entries.filter(entry => !skipped.has(String(entry.uid))).map(entry => ({
        title: entry.title.slice(0, 500),
        content: entry.content,
        keys: entry.keys.slice(0, 100).map(key => key.slice(0, 500)),
        constant: entry.constant,
        enabled: entry.enabled,
    }));
}
export async function readCurrentReferences() {
    const empty = reason => ({ available: false, reason, charName: '', cardKey: '', books: [], sources: [] });
    if (inGroupChat())
        return empty(sxT("zpjR4s7y2D1G_BrtH3e0pm06xwPPDNDlpBMFst0ZI7tIGUDTdEXfUy"));
    const character = await currentCharacter();
    if (!character)
        return empty(sxT("sDo7V9qe8DRoeIqwq-w2vdDl"));
    const reference = getSettings().reference;
    const skippedBooks = Array.isArray(reference.skippedBooks) ? reference.skippedBooks : [];
    const fields = characterFields(character);
    const charName = fields.name || sxT("OiHndS257TQ");
    const sources = [{ kind: 'character', name: charName, fileName: String(character.avatar || charName), entries: [], warnings: [], character: fields }];
    const books = [];
    for (const book of await loadBooks(character)) {
        const live = book.entries.filter(entry => entry.enabled);
        const skipped = new Set(skippedEntriesOf(book.name));
        const used = !skippedBooks.includes(book.name);
        const usedCount = live.filter(entry => !skipped.has(String(entry.uid))).length;
        books.push({ name: book.name, origin: book.origin, count: live.length, usedCount, used, entries: live.map(entry => ({ uid: String(entry.uid), title: entry.title, constant: entry.constant })) });
        if (used && usedCount)
            sources.push({ kind: 'worldbook', name: book.name, fileName: book.name, entries: toEntries(book.entries, skipped), warnings: [] });
    }
    return { available: true, reason: '', charName, cardKey: String(character.avatar || charName), books, sources };
}
export async function readCurrentBooks() {
    if (inGroupChat())
        return { available: false, reason: sxT("AYzJrc2pVIXgdagsFG72yeOdxsmf9acNRhs0e7D5efi20B45IhT2Kuo8XQhlBbUi"), card: null, books: [] };
    const character = await currentCharacter();
    if (!character)
        return { available: false, reason: sxT("sDo7V9qe8DRoeIqwq-w2vdDl"), card: null, books: [] };
    const fields = characterFields(character);
    const name = fields.name || sxT("OiHndS257TQ");
    const text = [fields.description, fields.personality, fields.scenario].map(part => part.trim()).filter(Boolean).join('\n\n').replace(/\{\{char\}\}/gi, name);
    return { available: true, reason: '', card: { name, avatar: String(character.avatar || name), text }, books: (await loadBooks(character)).map(book => ({ name: book.name, entries: book.entries })) };
}
export function skippedEntriesOf(bookName) {
    const map = getSettings().reference.skippedEntries;
    const list = map && typeof map === 'object' ? map[bookName] : null;
    return Array.isArray(list) ? list.map(String) : [];
}
