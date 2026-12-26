import { sxT } from "../textTable.js?v=0.68.0";
import { w as worldBookNames, l as loadRawWorldBook, s as saveWorldBook, X as currentPersona, u as listPersonas, r as readPersona, a as writePersonaDescription, a2 as resolveGroup, a5 as readFacts, a9 as createPersona, aa as assignGroup, a1 as refreshPersonaList } from "./idle.js?v=0.68.0";
import { r as refreshWorldListLater } from "./write.js?v=0.68.0";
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
async function copyBook(book) {
    const data = await loadRawWorldBook(book);
    if (!data)
        throw new Error((sxT("4Y-GgqRkhn4") + String(book) + sxT("ceizbx8jbM9_UFZRZRyxgArX-32F_4")));
    const name = freeCopyName(book);
    await saveWorldBook(name, JSON.parse(JSON.stringify(data)));
    made.add(name);
    refreshWorldListLater(name);
    return name;
}
async function saveNewBook(book, data) {
    const taken = new Set([...worldBookNames(), ...made]);
    let name = book;
    for (let n = 2; taken.has(name); n += 1)
        name = ("" + String(book) + sxT("T67") + String(n) + sxT("Tz7"));
    await saveWorldBook(name, data);
    made.add(name);
    refreshWorldListLater(name);
    return name;
}
async function sharedWith(personaId, book) {
    if (!book)
        return [];
    const current = await currentPersona();
    return listPersonas()
        .map(persona => (persona.id === current?.id ? current : persona))
        .filter(persona => persona.id !== personaId && persona.lorebook === book)
        .map(persona => persona.name || sxT("WEHjZbW4"));
}
async function splitBook(personaId, book) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const name = await copyBook(book);
    await writePersonaDescription(personaId, persona.description, { lorebook: name });
    return name;
}
async function ownStatus(from, to, book) {
    try {
        const { recordOf, readLooks } = await import("./chat.js?v=0.68.0").then(n => n.df);
        const record = recordOf(from);
        const saved = record ? await readLooks(book) : null;
        if (!saved)
            return;
        const { installStatus, setStatusOn } = await import("./install.js?v=0.68.0");
        await installStatus({ personaId: to, plan: saved.plan, looks: saved.looks, look: record.look, tod: record.tod, store: record.store });
        if (!record.on)
            await setStatusOn(to, false);
    }
    catch (error) {
        console.warn(sxT("spVJc3-qBFh3maLwWvyw0nUNGZUsg0yEHB9PpI"), error);
    }
}
async function duplicatePersona(id) {
    const persona = await readPersona(id);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const book = persona.lorebook ? await copyBook(persona.lorebook) : '';
    const group = resolveGroup(persona, readFacts());
    const title = persona.title ? ("" + String(persona.title) + sxT("27d7Zq_HFufIaI")) : sxT("cYLozw");
    const newId = await createPersona({ name: persona.name, description: persona.description, title, lorebook: book, avatarFrom: id, place: persona.place, onReady: fresh => {
            if (group)
                assignGroup(fresh, group);
        } });
    if (book)
        await ownStatus(id, newId, book);
    const { linkOf, setLink } = await import("./chat.js?v=0.68.0").then(n => n.di);
    if (linkOf(id))
        await setLink(newId, linkOf(id));
    try {
        await refreshPersonaList(newId);
    }
    catch { }
    return { id: newId, name: persona.name, book };
}
export { splitBook as a, saveNewBook as b, duplicatePersona as d, sharedWith as s };
