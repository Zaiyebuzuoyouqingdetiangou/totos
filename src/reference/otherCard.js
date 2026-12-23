import { sxT } from "../textTable.js?v=0.58.2";
import { characterByAvatar, characterFields, characterBookNames } from "../host/characters.js?v=0.58.2";
import { readWorldBook, isMachineEntry } from "../host/worldInfo.js?v=0.58.2";
import { getSettings } from "../settings.js?v=0.58.2";
import { skippedEntriesOf } from "./currentCard.js?v=0.58.2";
const BUDGET = 96000;
const MAX_ENTRIES = 1000;
const MAX_BOOKS = 5;
const sizeOf = entry => entry.title.length + entry.content.length + entry.keys.join('').length + 80;
export async function readCardReferences(avatar, { chat = false, budget = BUDGET, about = '' } = {}) {
    const character = await characterByAvatar(avatar);
    if (!character)
        return null;
    const fields = characterFields(character);
    const charName = fields.name || sxT("yLZvm4");
    const sources = [{ kind: 'character', name: charName, fileName: String(character.avatar || charName), entries: [], warnings: [], character: fields }];
    let room = budget - JSON.stringify(fields).length;
    let dropped = 0;
    const skippedBooks = getSettings().reference.skippedBooks || [];
    for (const { name } of await characterBookNames(character, { chat })) {
        if (skippedBooks.includes(name) || sources.length > MAX_BOOKS)
            continue;
        const skipped = new Set(skippedEntriesOf(name));
        const live = ((await readWorldBook(name)) || []).slice(0, MAX_ENTRIES)
            .filter(entry => entry.enabled && entry.content.trim() && !skipped.has(String(entry.uid)) && !isMachineEntry(entry.title));
        const kept = new Set();
        const rank = item => (about && (item.title.includes(about) || item.content.includes(about)) ? 0 : item.constant ? 1 : 2);
        for (const entry of [0, 1, 2].flatMap(level => live.filter(item => rank(item) === level))) {
            const size = sizeOf(entry);
            if (size > room) {
                dropped += 1;
                continue;
            }
            room -= size;
            kept.add(entry);
        }
        const entries = live.filter(entry => kept.has(entry)).map(entry => ({
            title: entry.title.slice(0, 500), content: entry.content, keys: entry.keys.slice(0, 100).map(key => key.slice(0, 500)), constant: entry.constant, enabled: true,
        }));
        if (entries.length)
            sources.push({ kind: 'worldbook', name, fileName: name, entries, warnings: [] });
    }
    return { charName, cardKey: String(character.avatar || charName), sources, dropped };
}
