import { sxT } from "../textTable.js?v=0.64.0";
import { N as h, a9 as personaAvatarUrl, ak as deletePersonas, j as forgetPersona, $ as refreshPersonaList } from "./idle.js?v=0.64.0";
import { o as openSheet } from "./panel.js?v=0.64.0";
import { j as errorText } from "./chat.js?v=0.64.0";
import "./boot.js?v=0.64.0";
import "./ball.js?v=0.64.0";
function line(persona) {
    const name = persona.name || sxT("WEHjZbW4");
    const letter = h('span', { class: 'sx-bulk-pic', attrs: { 'aria-hidden': 'true' }, text: name.trim().slice(0, 1) });
    const image = h('img', { class: 'sx-bulk-pic', alt: '', loading: 'lazy', decoding: 'async', width: 36, height: 36 });
    image.addEventListener('error', () => image.replaceWith(letter), { once: true });
    image.src = personaAvatarUrl(persona.id);
    return h('li', { class: 'sx-bulk-item' }, image, h('b', { text: name }), persona.title ? h('small', { text: persona.title }) : null);
}
function confirmBulkDelete(personas, { onDone }) {
    const count = personas.length;
    if (!count)
        return;
    openSheet((sxT("zec4cSupwe4") + String(count) + sxT("27fJGGl3JXQx2I")), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-danger', text: (sxT("Iu5fYVla") + String(count) + sxT("v_uaP4")) });
        cancel.addEventListener('click', close);
        go.addEventListener('click', async () => {
            go.disabled = true;
            cancel.disabled = true;
            note.textContent = '';
            try {
                const { done, failed } = await deletePersonas(personas.map(persona => persona.id), finished => { go.textContent = (sxT("6JSv-3p9we4") + String(finished) + "/" + String(count)); });
                for (const item of done)
                    forgetPersona(item.id);
                await refreshPersonaList();
                if (failed.length && !done.length)
                    throw new Error(sxT("ReHVvuHNizjHzbWuoLT70CDeCprZ5VLo"));
                close();
                onDone(failed.length ? (sxT("zeCFW-Rkwe4") + String(done.length) + sxT("IhDWEj9H") + String(failed.length) + sxT("BnFdCLLgap7zBbw7LCqrwqY1YlSScYKzftv")) : (sxT("zeCFW-Rkwe4") + String(done.length) + sxT("27fJGGl3JXQBqw")), done.map(item => item.id));
            }
            catch (error) {
                note.textContent = errorText(error);
                go.disabled = false;
                cancel.disabled = false;
                go.textContent = (sxT("Iu5fYVla") + String(count) + sxT("v_uaP4"));
            }
        });
        return [
            h('ul', { class: 'sx-bulk-list' }, personas.map(line)),
            h('p', { class: 'sx-note sx-confirm-note', text: sxT("7C0iVx5nQJoiutmaPZeP5s0UMooVJYPbWrAMCyaPo6o-dGc9tEpoJQU6QLG5Fky-em_FRBx1OqF0Tnu2uvDg_nxAUYl7JTxOnq5Qq-IeU_z9WZCjJKgPiKE31MQt2bmCMSZMcqLHKPxt7I") }),
            note,
            h('div', { class: 'sx-row-btns' }, cancel, go),
        ];
    });
}
export { confirmBulkDelete };
