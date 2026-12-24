import { sxT } from "../textTable.js?v=0.59.0";
import { k as readWorldBook, B as isMachineEntry } from "./idle.js?v=0.59.0";
import { c as countIn, s as snippet } from "./find.js?v=0.59.0";
import { a as currentCharacter, ap as cardParts } from "./chat.js?v=0.59.0";
import "./boot.js?v=0.59.0";
async function partsOf(persona, books = new Map(), seen = new Set()) {
    const parts = [];
    if (String(persona.description || '').trim())
        parts.push({ key: `desc:${persona.id}`, kind: 'desc', personaId: persona.id, title: sxT("HYfi8Hrb9WU"), text: String(persona.description) });
    const book = persona.lorebook;
    if (!book)
        return parts;
    if (!books.has(book))
        books.set(book, await readWorldBook(book) || []);
    for (const entry of books.get(book)) {
        const key = `wb:${book}:${entry.uid}`;
        if (!entry.content.trim() || isMachineEntry(entry.title) || seen.has(key))
            continue;
        seen.add(key);
        parts.push({ key, kind: 'wb', personaId: persona.id, book, uid: entry.uid, title: (sxT("JQSvwyT-mdKb3PYq") + String(entry.title.replace(new RegExp(sxT("8EPWWKbbJzHGFjI-3MMx64"), ""), ''))), text: entry.content });
    }
    return parts;
}
async function searchPersonas(personas, query) {
    const word = String(query || '').trim();
    if (!word)
        return [];
    const books = new Map();
    const seen = new Set();
    const found = [];
    for (const persona of personas) {
        const parts = (await partsOf(persona, books, seen)).map(part => ({ ...part, count: countIn(part.text, word) })).filter(part => part.count);
        if (!parts.length)
            continue;
        found.push({ persona, parts, count: parts.reduce((sum, part) => sum + part.count, 0), first: snippet(parts[0].text, word) });
    }
    return found;
}
async function searchCard(query) {
    const word = String(query || '').trim();
    const character = word ? await currentCharacter() : null;
    if (!character?.avatar)
        return null;
    const parts = await cardPartsOf(character);
    const hits = parts.map(part => ({ ...part, count: countIn(part.text, word) })).filter(part => part.count);
    return hits.length ? { character, parts: hits, count: hits.reduce((sum, part) => sum + part.count, 0) } : null;
}
async function cardPartsOf(character) {
    const parts = cardParts(character);
    const book = String(character?.data?.extensions?.world || '');
    if (!book)
        return parts;
    for (const entry of await readWorldBook(book) || []) {
        if (entry.content.trim() && !isMachineEntry(entry.title))
            parts.push({ key: `wb:${book}:${entry.uid}`, kind: 'wb', avatar: character.avatar, book, uid: entry.uid, title: (sxT("lQtD1btXmz0c2ow-aMMJ64") + String(entry.title || (sxT("Ap2uaI") + String(entry.uid) + sxT("v_cczw")))), text: entry.content });
    }
    return parts;
}
export { cardPartsOf, partsOf, searchCard, searchPersonas };
