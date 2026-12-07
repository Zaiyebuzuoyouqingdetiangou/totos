import { sxT } from "../textTable.js?v=0.13.0";
import { currentPersona, writeCurrentDescription, createPersona, switchPersona, lockPersonaToChat } from "../host/personas.js?v=0.13.0";
import { chatKey } from "../host/greetings.js?v=0.13.0";
import { refreshWorldList } from "../host/worldInfo.js?v=0.13.0";
import { isPanelOpen, watchPanel } from "../panel/panel.js?v=0.13.0";
import { planWrite } from "./split.js?v=0.13.0";
import { writeSectionsToBook, freeBookName } from "./book.js?v=0.13.0";
import { addBackup, backupFor, dropBackup } from "./backup.js?v=0.13.0";
import { currentCharacter } from "../host/characters.js?v=0.13.0";
import { getSettings } from "../settings.js?v=0.13.0";
import { assignGroup } from "../personaLibrary/groups.js?v=0.13.0";
let listTimer = 0;
export function refreshWorldListLater(bookName) {
    const run = () => {
        clearTimeout(listTimer);
        listTimer = setTimeout(() => { refreshWorldList(bookName); }, 2500);
    };
    if (!isPanelOpen()) {
        run();
        return;
    }
    const stop = watchPanel(open => { if (!open) {
        stop();
        run();
    } });
}
export async function writePersona({ output, target, mode, switchTo, card = false, lockChat = '' }) {
    const plan = planWrite(output);
    const split = mode === 'split' && plan.core.length > 0 && plan.rest.length > 0;
    const description = split ? plan.coreText : plan.fullText;
    if (!description.trim())
        throw new Error(sxT("8vXbjyM985KpY--PX_fYOpz1qVf"));
    if (target === 'new') {
        const name = plan.name || sxT("76I2E_Fc");
        let book = '';
        if (split) {
            book = freeBookName(name);
            await writeSectionsToBook(book, plan.rest);
            refreshWorldListLater(book);
        }
        const cardName = card || getSettings().reference.enabled ? String((await currentCharacter())?.name || '').trim() : '';
        const id = await createPersona({ name, description, lorebook: book, onReady: newId => { if (cardName)
                assignGroup(newId, cardName); } });
        const switched = switchTo ? await switchPersona(id) : false;
        const locked = switched && lockChat && lockChat === chatKey() ? await lockPersonaToChat() : false;
        return (sxT("Itjyap25oNtCPjZK") + String(name) + sxT("Xqk") + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + String(switched ? sxT("zNKuNK9g777TsRjTjW9") : '') + String(locked ? sxT("1bvDkU5Il1VNv6wLGfOTRyt6RR4") : '') + sxT("4Kk"));
    }
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    let book = '';
    if (split) {
        book = persona.lorebook || freeBookName(persona.name || plan.name);
        await writeSectionsToBook(book, plan.rest);
        if (!persona.lorebook)
            refreshWorldListLater(book);
    }
    addBackup(persona);
    await writeCurrentDescription(description, { lorebook: book });
    return (sxT("1kKHSWrC15BmjhpRLZAjO4") + String(persona.name) + sxT("Xqk") + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + sxT("4Kk"));
}
export async function undoInfo() {
    const persona = await currentPersona();
    const backup = persona ? backupFor(persona.id) : null;
    return backup ? { persona, backup } : null;
}
export async function undoLastWrite() {
    const info = await undoInfo();
    if (!info)
        throw new Error(sxT("8vXbjyM985K7smX4X_dtxE60qVf"));
    await writeCurrentDescription(info.backup.description);
    dropBackup(info.persona.id);
    return (sxT("a_4TDjg9") + String(info.persona.name) + sxT("rS-4owdGImK5BQiFYUYrlEYycQBzLfjEftv"));
}
