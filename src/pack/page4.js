import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, R as formatCount } from "./idle.js?v=0.67.0";
import { bS as listHistory, bT as openHistory, K as loadOutput, bU as removeHistory, bV as clearHistory } from "./chat.js?v=0.67.0";
import { t as tapTwice } from "./helper.js?v=0.67.0";
import { af as renderNav } from "./panel.js?v=0.67.0";
import "./boot.js?v=0.67.0";
import "./ball.js?v=0.67.0";
function when(at) {
    const date = new Date(at);
    const pad = n => String(n).padStart(2, '0');
    return `${date.getMonth() + 1}/${date.getDate()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function renderHistoryPage(api) {
    const body = h('div', { class: 'sx-body' }, h('p', { class: 'sx-empty', text: sxT("lHHiZY_sIEgnpho9fsccb4") }));
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' } });
    let alive = true;
    let turn = 0;
    async function paint() {
        const mine = turn += 1;
        const items = await listHistory();
        if (!alive || mine !== turn)
            return;
        if (!items.length) {
            body.replaceChildren(h('p', { class: 'sx-empty', text: sxT("kz2tsuQ6TsJysKjThmG") }));
            return;
        }
        const list = h('div', { class: 'sx-card' }, items.map(item => {
            const many = new RegExp(sxT("gS2ofYuVKhY4cUNLZpD3rIGGYya"), "").test(item.name || '');
            const title = item.verse || (many ? item.name : item.symbol ? (sxT("wH_9Hw") + String(item.symbol.slice(0, 20))) : item.name || sxT("WEHjZbW4"));
            const open = h('button', { type: 'button', class: 'sx-history-open' }, h('b', { text: title }), h('small', { text: [many ? (item.symbol || '').slice(0, 20) : item.verse || item.symbol ? item.name : '', when(item.at), ("" + String(formatCount(Number(item.chars) || 0)) + sxT("v_cnTw")), item.charName].filter(Boolean).join(' · ') }));
            open.addEventListener('click', async () => {
                note.textContent = '';
                open.disabled = true;
                const output = await openHistory(item.id);
                open.disabled = false;
                if (!alive)
                    return;
                if (!output) {
                    note.textContent = sxT("9K8U6wWcovS6ec8VuZU-yJ1VZTslNIDsqEUBlgZXbna");
                    return;
                }
                if (!loadOutput(output, { symbol: item.symbol })) {
                    note.textContent = sxT("D6SxauvwrSA0ZG4zmRIpkI0yJjT6Y_IcPik6hgU3");
                    return;
                }
                api.showStage();
            });
            const remove = h('button', { type: 'button', class: 'sx-btn', text: sxT("vZliK4"), style: { margin: '0 8px', flex: 'none' } });
            remove.addEventListener('click', async () => {
                if (tapTwice(remove, sxT("5prpO0i-mkcTKMJl"))) {
                    remove.disabled = true;
                    await removeHistory(item.id);
                    paint();
                }
            });
            return h('div', { class: 'sx-history-item' }, open, remove);
        }));
        const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("6SSSxP0akGpoPyuu") });
        clear.addEventListener('click', async () => {
            if (tapTwice(clear, sxT("fQqY2mOX-CcUSlpbML9Op4"))) {
                clear.disabled = true;
                await clearHistory();
                paint();
            }
        });
        body.replaceChildren(note, list, clear);
    }
    paint();
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, renderNav(api, 'history').nodes, body);
    return { node, dispose() { alive = false; } };
}
export { renderHistoryPage };
