import { sxT } from "../textTable.js?v=0.51.0";
import { h, icon } from "../shared/dom.js?v=0.51.0";
import { listPersonas } from "../host/personas.js?v=0.51.0";
import { toast } from "../host/context.js?v=0.51.0";
const ROW = '.avatar-container[data-avatar-id]';
export function createPick(block, redraw) {
    let picking = false;
    const picked = new Set();
    const button = h('button', { type: 'button', class: 'sx-native sx-native-multi', attrs: { 'aria-pressed': 'false', 'aria-label': sxT("10tkBrrJFFmsXHwy3Na1Hljj5GZJ_bcy") } }, icon('check', 16), sxT("ThSVyI"));
    const bar = h('div', { class: 'sx-native sx-native-pickbar', hidden: true, attrs: { role: 'region', 'aria-label': sxT("ThSVyI") } });
    const rows = () => [...block.querySelectorAll(`:scope > ${ROW}`)];
    const free = row => !row.classList.contains('selected');
    function set(on) {
        picking = on;
        picked.clear();
        button.setAttribute('aria-pressed', String(on));
        block.classList.toggle('sx-native-picking', on);
        redraw();
    }
    function onClick(event) {
        if (!picking)
            return;
        const row = event.target.closest?.(ROW);
        if (!row || row.parentElement !== block)
            return;
        event.preventDefault();
        event.stopPropagation();
        if (!free(row))
            return;
        const id = row.getAttribute('data-avatar-id');
        if (picked.has(id))
            picked.delete(id);
        else
            picked.add(id);
        redraw();
    }
    block.addEventListener('click', onClick, true);
    button.addEventListener('click', () => set(!picking));
    async function remove() {
        const all = new Map(listPersonas().map(persona => [persona.id, persona]));
        const chosen = [...picked].map(id => all.get(id)).filter(Boolean);
        const { confirmBulkDelete } = await import("./bulkDelete.js?v=0.51.0");
        confirmBulkDelete(chosen, { onDone(message) { set(false); toast('success', message); } });
    }
    function paintBar() {
        bar.hidden = !picking;
        if (!picking) {
            bar.replaceChildren();
            return;
        }
        const page = rows().filter(free);
        const allOn = page.length > 0 && page.every(row => picked.has(row.getAttribute('data-avatar-id')));
        const all = h('button', { type: 'button', class: 'sx-native-pickall', text: allOn ? sxT("2u2rEjK7") : sxT("IqGScB89D-6pHw"), disabled: !page.length });
        all.addEventListener('click', () => { for (const row of page) {
            const id = row.getAttribute('data-avatar-id');
            if (allOn)
                picked.delete(id);
            else
                picked.add(id);
        } redraw(); });
        const cancel = h('button', { type: 'button', class: 'sx-native-pickbtn', text: sxT("KhwDAy"), on: { click: () => set(false) } });
        const go = h('button', { type: 'button', class: 'sx-native-pickbtn sx-native-pickgo', text: picked.size ? (sxT("Iu5fYVla") + String(picked.size) + sxT("v_uaP4")) : sxT("vZliK4"), disabled: !picked.size, on: { click: remove } });
        bar.replaceChildren(h('span', { class: 'sx-native-pickcount' }, sxT("a_TqNlla"), h('b', { text: String(picked.size) }), sxT("v_uaP4")), all, cancel, go);
    }
    return {
        button,
        bar,
        paintRow(row) {
            const id = row.getAttribute('data-avatar-id');
            let box = row.querySelector(':scope > .sx-native-pick');
            if (!picking) {
                box?.remove();
                delete row.dataset.sxPicked;
                return;
            }
            if (!box) {
                box = h('span', { class: 'sx-native sx-native-pick', attrs: { 'aria-hidden': 'true' } });
                row.append(box);
            }
            const on = picked.has(id) && free(row);
            row.dataset.sxPicked = String(on);
            row.setAttribute('aria-checked', String(on));
            box.dataset.off = String(!free(row));
            box.replaceChildren(on ? icon('check', 16) : '');
        },
        paintBar() {
            const alive = new Set(listPersonas().map(persona => persona.id));
            for (const id of picked)
                if (!alive.has(id))
                    picked.delete(id);
            paintBar();
        },
        stop() {
            block.removeEventListener('click', onClick, true);
            block.classList.remove('sx-native-picking');
            for (const row of block.querySelectorAll(`:scope > ${ROW}`)) {
                row.querySelector(':scope > .sx-native-pick')?.remove();
                delete row.dataset.sxPicked;
                row.removeAttribute('aria-checked');
            }
            button.remove();
            bar.remove();
        },
    };
}
