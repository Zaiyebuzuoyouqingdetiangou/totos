import { sxT } from "../textTable.js?v=0.58.3";
let watching = false;
export function watchNativeEdits() {
    if (watching)
        return;
    watching = true;
    document.addEventListener('focusin', event => {
        const target = event.target;
        if (!(target instanceof HTMLTextAreaElement))
            return;
        if (target.id === 'persona_description') {
            snapLater(async (host) => [await host.currentPersonaId()], sxT("74OSpsVMDkNN_TdwbqU"));
            return;
        }
        if (target.name !== 'content' || !target.closest('#world_popup_entries_list'))
            return;
        const book = String(document.querySelector('#world_editor_select option:checked')?.textContent || '').trim();
        if (!book)
            return;
        snapLater(async (host) => host.listPersonas().filter(persona => persona.lorebook === book).map(persona => persona.id), sxT("ScdBQL7d9A2fT-M8OyK93EFjATk"));
    }, true);
}
async function snapLater(ids, why) {
    try {
        const list = (await ids(await import("../host/personas.js?v=0.58.3"))).filter(Boolean);
        if (!list.length)
            return;
        const { snapPersonas } = await import("./store.js?v=0.58.3");
        await snapPersonas(list, why);
    }
    catch { }
}
