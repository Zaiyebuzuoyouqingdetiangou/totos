import { sxT } from "../textTable.js?v=0.50.1";
import { renamePersona, setPersonaTitle, refreshPersonaList } from "../host/personaAdmin.js?v=0.50.1";
import { writePersonaDescription } from "../host/personas.js?v=0.50.1";
import { setSectionBodies } from "../personaWrite/book.js?v=0.50.1";
import { snapPersona } from "../personaHistory/store.js?v=0.50.1";
export function changesOf(before, draft) {
    const changes = [];
    if (draft.name.trim() !== before.name)
        changes.push('name');
    if (draft.title.trim() !== before.title)
        changes.push('title');
    if (draft.description !== before.description)
        changes.push('description');
    draft.moved.forEach((section, index) => { if (section.body !== before.moved[index]?.body)
        changes.push(`moved:${section.title}`); });
    return changes;
}
export async function saveEdits(persona, before, draft) {
    const changes = changesOf(before, draft);
    if (changes.includes('name') && !draft.name.trim())
        throw new Error(sxT("zw65Yd8mSnvi4peShmG"));
    const moved = draft.moved.filter((section, index) => section.body !== before.moved[index]?.body);
    const blank = moved.find(section => !section.body.trim());
    if (blank)
        throw new Error((sxT("XOk") + String(blank.title) + sxT("dEKYnUkcu74tYx5g5L7pZPywJQtiSeXJ8QzOSzl8XzIKx24G") + String(persona.lorebook) + sxT("1F-nQUz-S8bodZB_bTxi4dDl")));
    const step = async (label, work) => {
        try {
            await work();
        }
        catch (error) {
            throw new Error(("" + String(label) + sxT("FpgUfgOkurU") + String(error?.message || error)));
        }
    };
    if (changes.includes('description') || moved.length)
        await snapPersona(persona.id, sxT("4QGjJezpB-f"));
    if (changes.includes('description'))
        await step(sxT("VQOBVw"), () => writePersonaDescription(persona.id, draft.description));
    if (moved.length) {
        await step(sxT("Np__1WtXaXjEUiu5qL3ZEI"), () => setSectionBodies(persona.lorebook, moved));
    }
    if (changes.includes('title'))
        await step(sxT("rYpLAI"), () => setPersonaTitle(persona.id, draft.title));
    if (changes.includes('name'))
        await step(sxT("PHAnTw"), () => renamePersona(persona.id, draft.name));
    else if (changes.includes('title'))
        await refreshPersonaList(persona.id);
    return changes;
}
