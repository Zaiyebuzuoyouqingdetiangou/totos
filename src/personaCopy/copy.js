import { sxT } from "../textTable.js?v=0.58.1";
import { readPersona, createPersona, writePersonaDescription, listPersonas, currentPersona } from "../host/personas.js?v=0.58.1";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.58.1";
import { loadRawWorldBook, saveWorldBook, worldBookNames } from "../host/worldInfo.js?v=0.58.1";
import { refreshWorldListLater } from "../personaWrite/write.js?v=0.58.1";
import { readFacts, resolveGroup, assignGroup } from "../personaLibrary/groups.js?v=0.58.1";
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
export async function saveNewBook(book, data) {
    const taken = new Set([...worldBookNames(), ...made]);
    let name = book;
    for (let n = 2; taken.has(name); n += 1)
        name = ("" + String(book) + sxT("T67") + String(n) + sxT("Tz7"));
    await saveWorldBook(name, data);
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
async function ownStatus(from, to, book) {
    try {
        const { recordOf, readLooks } = await import("../statusBar/store.js?v=0.58.1");
        const record = recordOf(from);
        const saved = record ? await readLooks(book) : null;
        if (!saved)
            return;
        const { installStatus, setStatusOn } = await import("../statusBar/install.js?v=0.58.1");
        await installStatus({ personaId: to, plan: saved.plan, looks: saved.looks, look: record.look, tod: record.tod, store: record.store });
        if (!record.on)
            await setStatusOn(to, false);
    }
    catch (error) {
        console.warn(sxT("spVJc3-qBFh3maLwWvyw0nUNGZUsg0yEHB9PpI"), error);
    }
}
export async function duplicatePersona(id) {
    const persona = await readPersona(id);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const book = persona.lorebook ? await copyBook(persona.lorebook) : '';
    const group = resolveGroup(persona, readFacts());
    const title = persona.title ? ("" + String(persona.title) + sxT("27d7Zq_HFufIaI")) : sxT("cYLozw");
    const newId = await createPersona({ name: persona.name, description: persona.description, title, lorebook: book, avatarFrom: id, place: persona.place, onReady: fresh => { if (group)
            assignGroup(fresh, group); } });
    if (book)
        await ownStatus(id, newId, book);
    const { linkOf, setLink } = await import("../playAs/link.js?v=0.58.1");
    if (linkOf(id))
        await setLink(newId, linkOf(id));
    try {
        await refreshPersonaList(newId);
    }
    catch { }
    return { id: newId, name: persona.name, book };
}
