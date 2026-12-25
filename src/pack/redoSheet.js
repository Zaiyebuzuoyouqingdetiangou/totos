import { sxT } from "../textTable.js?v=0.60.0";
import { M as h } from "./idle.js?v=0.60.0";
import { o as openSheet, r as radioGroup } from "./panel.js?v=0.60.0";
import "./boot.js?v=0.60.0";
import "./chat.js?v=0.60.0";
import "./ball.js?v=0.60.0";
const WAYS = Object.freeze([
    { value: 'revise', title: sxT("yq1e8VcJmACja4"), sub: sxT("UBSIClGkYSoCnsejerO_-K46ynXEca9gLxim1w"), label: sxT("pJL6MtOWHM7"), placeholder: sxT("Ps2Y21AOS9lDzZOTvsqchMXzRS8OGlUxeKs76Tea2e1Vw5R3dQ7vTUejNaGFLVB2bbQ"), button: sxT("C8OEJ3OkLUa") },
    { value: 'page', title: sxT("4RM_cwxuD-6pHw"), sub: sxT("9uC5CA7HHpAPlDiR7wrMznT-gnzsVq4HuGF5ojjN"), label: sxT("s2d2Jc539-CZlw"), placeholder: sxT("tjxfVTOIZk2sRujktbErVZYQMX-qWrvSpo2MCeSf5kDUpVZk8pshs93UUjupxUN16VG"), button: sxT("t6GQ0u89D-6pHw") },
    { value: 'redraw', title: sxT("6tiBnmbXFUy"), sub: sxT("Uq8vaY5psr5Qg5NOeroTFu-KhmSp9589ioUFEy"), label: sxT("WDD2fA_5Qvy"), placeholder: sxT("LhEVJfvc8pv9upPD_mkRQ5fbMtp7Z2AvjwKFOw1snUM28pO0"), button: sxT("hTykVsSR") },
    { value: 'restart', title: sxT("tIaPFcQSiFKLJw"), sub: sxT("CoCC5e5pRkYDt3yc6IjXRpnzEWf"), label: sxT("WDD2fA_5Qvy"), placeholder: sxT("nCHJ6cWcCAz97RQBEOgihJQlqTlGVyBiAFS-i-lXcAQ"), button: sxT("hTykV4_7") },
]);
function openRedoSheet({ wish = '', canRevise = true, pages = [], page = 2, onPick }) {
    openSheet(sxT("hTykV4_7"), close => {
        const ways = WAYS.filter(item => (item.value !== 'revise' && item.value !== 'page') || (canRevise && (item.value !== 'page' || pages.length)));
        let way = ways[0];
        let chosen = pages[page - 2] ? page : 2;
        const segs = pages.map((name, index) => h('button', { type: 'button', text: name, attrs: { 'aria-pressed': String(index + 2 === chosen) } }));
        segs.forEach((button, index) => button.addEventListener('click', () => { chosen = index + 2; segs.forEach(other => other.setAttribute('aria-pressed', String(other === button))); }));
        const pick = h('div', { class: 'sx-st-redo-page' }, h('span', { class: 'sx-label', text: sxT("t6GQ06l5D-6pHw") }), h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("t6GQ06l5D-6pHw") } }, segs));
        const label = h('label', { class: 'sx-label', htmlFor: 'sx-st-redo-text' });
        const text = h('textarea', { class: 'sx-field', id: 'sx-st-redo-text', rows: 3, maxLength: 600, value: way.value === 'revise' ? '' : wish });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
        const paint = () => { label.textContent = way.label; text.placeholder = way.placeholder; go.textContent = way.button; note.textContent = ''; pick.hidden = way.value !== 'page'; };
        const group = radioGroup(sxT("pWFZG-QSiFKLJw"), ways.map(({ value, title, sub }) => ({ value, title, sub })), way.value, value => {
            way = ways.find(item => item.value === value);
            if (way.value === 'page') {
                if (text.value === wish)
                    text.value = '';
            }
            else if (way.value !== 'revise' && !text.value.trim())
                text.value = wish;
            paint();
        });
        text.addEventListener('input', () => { note.textContent = ''; });
        go.addEventListener('click', () => {
            const value = text.value.trim();
            if (way.value === 'revise' && !value) {
                note.textContent = sxT("C4NKtqIiYgiNYOJChmG");
                text.focus();
                return;
            }
            close();
            onPick(way.value, value, way.value === 'page' ? chosen : undefined);
        });
        paint();
        return [group.node, pages.length ? pick : null, label, text, note, go];
    });
}
export { openRedoSheet };
