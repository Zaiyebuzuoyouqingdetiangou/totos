import { sxT } from "../textTable.js?v=0.49.1";
import { h } from "../shared/dom.js?v=0.49.1";
import { openSheet } from "./sheet.js?v=0.49.1";
export function confirmFirst(title, note, onYes) {
    openSheet(title, close => {
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("cJU9Tw") });
        cancel.addEventListener('click', close);
        go.addEventListener('click', () => { close(); onYes(); });
        return [h('p', { class: 'sx-note sx-confirm-note', text: note }), h('div', { class: 'sx-row-btns' }, cancel, go)];
    });
}
