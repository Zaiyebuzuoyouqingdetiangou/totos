import { sxT } from "../textTable.js?v=0.58.0";
import { h } from "../shared/dom.js?v=0.58.0";
import { openSheet } from "../panel/sheet.js?v=0.58.0";
import { errorText } from "../shared/text.js?v=0.58.0";
import { personaAvatarUrl } from "../host/personas.js?v=0.58.0";
import { packParts, makePack, packFileName, savePack } from "./pack.js?v=0.58.0";
export function openPackSheet(persona) {
    const name = persona.name || sxT("WEHjZbW4");
    openSheet((sxT("UF_zS3g9") + String(name) + sxT("Xqk")), () => {
        const picks = { avatar: true, book: true, status: true };
        const list = h('div', { class: 'sx-card sx-pack-list' });
        const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("wQLZ4w"), disabled: true });
        const row = (key, title, sub = '') => {
            const input = h('input', { type: 'checkbox', checked: picks[key] });
            input.addEventListener('change', () => { picks[key] = input.checked; });
            return h('div', { class: 'sx-check' }, h('label', null, input, h('span', { text: title }), sub ? h('small', { text: sub }) : null));
        };
        const say = (text, kind = '') => { note.textContent = text; note.dataset.kind = kind; };
        packParts(persona.id).then(({ book, status }) => {
            list.replaceChildren(row('avatar', sxT("tZpK4I")), ...(book ? [row('book', (sxT("4Y-GgqRkhn4") + String(book.name) + sxT("Xqk")), ("" + String(book.count) + sxT("v_cczw")))] : []), ...(status ? [row('status', (sxT("GQu3Wlruhn4") + String(status) + sxT("Xqk")))] : []));
            go.disabled = false;
        }).catch(error => say(errorText(error), 'error'));
        go.addEventListener('click', async () => {
            go.disabled = true;
            say(sxT("AeYVWVF3OQ4"));
            try {
                const file = packFileName(name);
                const saved = await savePack(await makePack(persona.id, picks), file);
                say(saved ? (sxT("d29D-mY2lACL2I") + String(file) + sxT("91s4w36puZVuawDaoDUClqq5kJAZOS7N0hP9Zx2kuaasvQia1DNXlbPXzSiDn7nSUg1NT63qaDQ")) : sxT("ajSPpdHN7zOHzbWuoL47fRJj5GSAPVLo"), saved ? 'ok' : 'error');
            }
            catch (error) {
                say(errorText(error, sxT("m-n5LUMF-4nliWLbyWPACq6uKD2F_4")), 'error');
            }
            go.disabled = false;
        });
        return [
            h('div', { class: 'sx-pack-head' }, h('img', { class: 'sx-looks-pic', src: personaAvatarUrl(persona.id), alt: '', decoding: 'async' }), h('div', null, h('p', { class: 'sx-looks-say', text: sxT("OUjH8P0rtfsLHC8HZO-01sfp7Gz1qWtkzdZPoFZxbna") }), h('p', { class: 'sx-looks-say', text: sxT("q06bnmGggJXMNKHxk78xWmAR-ahc6-YOt1QfSvMRwBzH6WkG") }))),
            list, note, go,
        ];
    });
}
