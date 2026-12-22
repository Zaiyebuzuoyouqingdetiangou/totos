import { sxT } from "../textTable.js?v=0.58.1";
import { h } from "../shared/dom.js?v=0.58.1";
import { tavernHelper, mvuRunning } from "../host/tavernHelper.js?v=0.58.1";
const WAYS = [['text', sxT("COGhd_PEj_X4n4")], ['mvu', sxT("AUTLzMARmdySKpjw")]];
function noteFor(way) {
    if (way !== 'mvu')
        return sxT("mdtWIQDRnLdA7tKzgPk-27lN74GxDVEw0xJbwp0ZKbjr0vnJ9yteFw");
    if (!tavernHelper())
        return sxT("vGpbknV1BtrgqRjQTaGkhG43rq4tmJnwD1WPLimiaatrdFsPFw9WaI");
    return mvuRunning() ? sxT("qn_ScKcuDnjPssAXBL4hVvtyW6ssWoEE6MAOvu-q0AS89BTt") : sxT("Qp7XjVwdo3_41qbDJP8T9wWForZcWgARMTLPLimiaatrdFsPFw9WaI");
}
export function storeSeg({ value = 'text', onPick } = {}) {
    let way = value;
    const note = h('p', { class: 'sx-note', text: noteFor(way) });
    const buttons = WAYS.map(([key, label]) => h('button', { type: 'button', text: label, attrs: { 'aria-pressed': String(key === way) } }));
    buttons.forEach((button, i) => button.addEventListener('click', () => {
        if (WAYS[i][0] === way)
            return;
        way = WAYS[i][0];
        buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        note.textContent = noteFor(way);
        onPick?.(way);
    }));
    return { value: () => way, node: h('div', { class: 'sx-st-store' }, h('span', { class: 'sx-label', text: sxT("7xiIZH_4") }), h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("7xiIZH_4") } }, buttons), note) };
}
