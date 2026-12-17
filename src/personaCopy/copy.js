import { sxT } from "../textTable.js?v=0.48.0";
import { readPersona, createPersona, writePersonaDescription, listPersonas, currentPersona } from "../host/personas.js?v=0.48.0";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.48.0";
import { loadRawWorldBook, saveWorldBook, worldBookNames } from "../host/worldInfo.js?v=0.48.0";
import { refreshWorldListLater } from "../personaWrite/write.js?v=0.48.0";
import { readFacts, resolveGroup, assignGroup } from "../personaLibrary/groups.js?v=0.48.0";
const made = new Set();
function freeCopyName(book) {
    const taken = new Set([...worldBookNames(), ...made]);
    const base = ("" + String(book) + sxT("PIHYdjtOijU"));
    if (!taken.has(base))
        return base;
    for (let n = 2; n < 100; n += 1)
        if (!taken.has(("" + String(book) + sxT("PIHYdjtOwe4") + String(n) + sxT("Tz7"))))
            return ("" + String(book) + sxT("PIHYdjtOwe4") + String(n) + sxT("Tz7"));
    return ("" + String(book) + sxT("PIHYdjtOwe4") + String(Date.now()) + sxT("Tz7"));
}
export async function copyBook(book) {
    const data = await loadRawWorldBook(book);
    if (!data)
        throw new Error((sxT("4Y-GgqRkhn4") + String(book) + sxT("ceizbx8jbM9_UFZRZRyxgArX-32F_4")));
    const name = freeCopyName(book);
    await saveWorldBook(name, JSON.parse(JSON.stringify(data)));
    made.add(name);
    refreshWorldListLater(name);
    return name;
}
export async function sharedWith(personaId, book) {
    if (!book)
        return [];
    const current = await currentPersona();
    return listPersonas()
        .map(persona => (persona.id === current?.id ? current : persona))
        .filter(persona => persona.id !== personaId && persona.lorebook === book)
        .map(persona => persona.name || sxT("WEHjZbW4"));
}
export async function splitBook(personaId, book) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const name = await copyBook(book);
    await writePersonaDescription(personaId, persona.description, { lorebook: name });
    return name;
}
export async function duplicatePersona(id) {
    const persona = await readPersona(id);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const book = persona.lorebook ? await copyBook(persona.lorebook) : '';
    const group = resolveGroup(persona, readFacts());
    const title = persona.title ? ("" + String(persona.title) + sxT("27d7Zq_HFufIaI")) : sxT("cYLozw");
    const newId = await createPersona({ name: persona.name, description: persona.description, title, lorebook: book, avatarFrom: id, onReady: fresh => { if (group)
            assignGroup(fresh, group); } });
    try {
        await refreshPersonaList(newId);
    }
    catch { }
    return { id: newId, name: persona.name, book };
}
