import { sxT } from "../textTable.js?v=0.58.2";
import { createPersona, listPersonas } from "../host/personas.js?v=0.58.2";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.58.2";
import { saveNewBook } from "../personaCopy/copy.js?v=0.58.2";
import { errorText } from "../shared/text.js?v=0.58.2";
function blobOf(dataUrl) {
    const [, type, body] = dataUrl.match(/^data:(image\/(?:png|jpeg));base64,(.+)$/) || [];
    if (!body)
        return null;
    const bytes = Uint8Array.from(atob(body), char => char.charCodeAt(0));
    return new Blob([bytes], { type });
}
export async function unpackPersona(item) {
    const book = item.book ? await saveNewBook(item.book.name, item.book.data) : '';
    const title = item.title || (listPersonas().some(persona => persona.name === item.name) ? sxT("luhFSzsW") : '');
    const id = await createPersona({ name: item.name, description: item.description, title, lorebook: book, avatar: blobOf(item.avatar), place: item.place });
    let trouble = '';
    if (item.status) {
        try {
            const { installStatus } = await import("../statusBar/install.js?v=0.58.2");
            await installStatus({ personaId: id, ...item.status });
        }
        catch (error) {
            trouble = (sxT("MW7nruwoFg_3U6TX6ka") + String(errorText(error)));
        }
    }
    if (item.play)
        try {
            await (await import("../playAs/link.js?v=0.58.2")).setLink(id, item.play);
        }
        catch { }
    try {
        await refreshPersonaList(id);
    }
    catch { }
    return { id, name: item.name, trouble };
}
