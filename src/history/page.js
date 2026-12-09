import { sxT } from "../textTable.js?v=0.19.0";
import { h, iconButton } from "../shared/dom.js?v=0.19.0";
import { listHistory, removeHistory, clearHistory } from "./store.js?v=0.19.0";
import { loadOutput } from "../generate/job.js?v=0.19.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.19.0";
function when(at) {
    const date = new Date(at);
    const pad = n => String(n).padStart(2, '0');
    return `${date.getMonth() + 1}/${date.getDate()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
export function renderHistoryPage(api) {
    const body = h('div', { class: 'sx-body' });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' } });
    function paint() {
        const items = listHistory();
        if (!items.length) {
            body.replaceChildren(h('p', { class: 'sx-empty', text: sxT("kz2tsuQ6TsJysKjThmG") }));
            return;
        }
        const list = h('div', { class: 'sx-card' }, items.map(item => {
            const open = h('button', { type: 'button', class: 'sx-history-open' }, h('b', { text: item.name || item.symbol || sxT("WEHjZbW4") }), h('small', { text: [when(item.at), item.symbol && (sxT("wH_9Hw") + String(item.symbol.slice(0, 20))), item.charName].filter(Boolean).join(' · ') }));
            open.addEventListener('click', () => {
                if (!loadOutput(item.output, { symbol: item.symbol })) {
                    note.textContent = sxT("D6SxauvwrSA0ZG4zmRIpkI0yJjT6Y_IcPik6hgU3");
                    return;
                }
                api.showStage();
            });
            const remove = h('button', { type: 'button', class: 'sx-btn', text: sxT("vZliK4"), style: { margin: '0 8px', flex: 'none' } });
            remove.addEventListener('click', () => { if (tapTwice(remove, sxT("5prpO0i-mkcTKMJl"))) {
                removeHistory(item.id);
                paint();
            } });
            return h('div', { class: 'sx-history-item' }, open, remove);
        }));
        const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("7p-u95R39Av") });
        clear.addEventListener('click', () => { if (tapTwice(clear, sxT("fQqY2mOX-CcUSlpbML9Op4"))) {
            clearHistory();
            paint();
        } });
        body.replaceChildren(note, list, clear);
    }
    paint();
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.go('main'), 'sx-back'), h('h2', { text: sxT("9NJLdfSEz5U") }), iconButton('close', sxT("8YJxKy"), () => api.close())), body);
    return { node, dispose() { } };
}
