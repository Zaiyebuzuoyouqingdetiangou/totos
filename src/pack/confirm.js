import { sxT } from "../textTable.js?v=0.61.0";
import { N as h } from "./idle.js?v=0.61.0";
import { o as openSheet } from "./panel.js?v=0.61.0";
function confirmFirst(title, note, onYes) {
    openSheet(title, close => {
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("cJU9Tw") });
        cancel.addEventListener('click', close);
        go.addEventListener('click', () => { close(); onYes(); });
        return [h('p', { class: 'sx-note sx-confirm-note', text: note }), h('div', { class: 'sx-row-btns' }, cancel, go)];
    });
}
export { confirmFirst as c };
