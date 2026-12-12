import { sxT } from "../textTable.js?v=0.37.0";
import { npcEntry } from "../prompt/core/lib/npcFormat.js?v=0.37.0";
import { writeMarkedEntries, SECTION_FIELDS } from "../personaWrite/book.js?v=0.37.0";
import { worldBookNames } from "../host/worldInfo.js?v=0.37.0";
import { CHAR_MARK, ownedBy, refreshBookPage } from "../charCard/bookSave.js?v=0.37.0";
export function npcItems(npcs) {
    const byName = new Map();
    for (const npc of npcs)
        if (npc?.name)
            byName.set(npc.name, npc);
    return [...byName].map(([name, npc]) => ({ title: name, keys: [name], content: npcEntry(npc), fields: { ...SECTION_FIELDS, constant: false } }));
}
export async function saveNpcs({ npcs, book }) {
    const bookName = String(book || '').trim();
    if (!bookName)
        throw new Error(sxT("68XZNmOXfv--2aRiIVhZO4"));
    if (!worldBookNames().includes(bookName))
        throw new Error((sxT("4Y-GgqRkhn4") + String(bookName) + sxT("xiDICc70kaUtwroIeuL9-eUDHWqH3CmcOw8A04")));
    const items = npcItems(npcs);
    if (!items.length)
        throw new Error(sxT("684vSapXPoLRVQqJlVhZO4"));
    const names = items.map(item => item.title);
    await writeMarkedEntries(bookName, CHAR_MARK, items, { keepOthers: true, drop: title => names.some(who => ownedBy(title, who)) });
    refreshBookPage(bookName);
    return (sxT("a_4TDVla") + String(names.length) + sxT("k_fA5AzXebdtufolB4vjY_Bl") + String(bookName) + sxT("PFu9Hw") + String(names.join(sxT("4qk"))) + sxT("4Kk"));
}
