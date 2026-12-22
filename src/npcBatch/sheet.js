import { sxT } from "../textTable.js?v=0.56.0";
import { h } from "../shared/dom.js?v=0.56.0";
import { openSheet } from "../panel/sheet.js?v=0.56.0";
import { bookRow } from "../charCard/bookRow.js?v=0.56.0";
import { saveNpcs, npcItems } from "./save.js?v=0.56.0";
import { errorText } from "../shared/text.js?v=0.56.0";
export function openNpcSheet(npcs, say) {
    openSheet(sxT("COHG82g33fKeuy"), close => {
        const names = npcItems(npcs).map(item => item.title);
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const people = h('div', { class: 'sx-chips', attrs: { role: 'list', 'aria-label': sxT("Um3JJZjdohE0kdWA") } });
        const had = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const row = bookRow({ onChange: paint });
        function paint() {
            note.textContent = '';
            const old = names.filter(name => row.known.has(name));
            people.replaceChildren(...names.map(name => h('span', { class: 'sx-chip', dataset: { kind: old.includes(name) ? 'core' : 'rest' }, text: name, attrs: { role: 'listitem' } })));
            had.textContent = old.length ? (sxT("eR94le-y8A0n2qjIOR6YG_E0cj8H-I") + String(old.map(name => (sxT("XOk") + String(name) + sxT("Xqk"))).join('')) + sxT("voZGETJdMvkIT4ORsPhZO4")) : '';
        }
        paint();
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: (sxT("Sp7hdlT--n07D3G_") + String(names.length) + sxT("IhDWEjyH")) });
        confirm.addEventListener('click', async () => {
            note.textContent = '';
            if (row.empty) {
                note.textContent = sxT("YrnLxUj7Ed3MMPtqTfVALjzsg9dsj-NyESdOD_zNO3pNQgkCd8v");
                return;
            }
            if (!row.book) {
                note.textContent = sxT("68XZNmOXfv--2aRiIVhZO4");
                row.open();
                return;
            }
            confirm.disabled = true;
            try {
                const message = await saveNpcs({ npcs, book: row.book });
                close();
                say(message, 'ok');
            }
            catch (error) {
                note.textContent = errorText(error, sxT("ooue-uw98uGBqw"));
                confirm.disabled = false;
            }
        });
        return [
            h('span', { class: 'sx-label', text: sxT("4RUcW2g33fKeuy") }), ...row.nodes,
            h('span', { class: 'sx-label', text: sxT("Um3JJZjdohE0kdWA") }), people, had,
            h('p', { class: 'sx-note', text: sxT("WazcUfNKdJglQkvF3Aje7rvfltoxAmtkdMq_copeVblwDWR3ZB9eebuR9oAGGwmPXgNH07U3TDGKCI") }),
            note, confirm,
        ];
    });
}
