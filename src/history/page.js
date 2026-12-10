import { sxT } from "../textTable.js?v=0.22.0";
import { h } from "../shared/dom.js?v=0.22.0";
import { listHistory, removeHistory, clearHistory } from "./store.js?v=0.22.0";
import { loadOutput } from "../generate/job.js?v=0.22.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.22.0";
import { formatCount } from "../shared/text.js?v=0.22.0";
import { verseOf } from "../personaWrite/verse.js?v=0.22.0";
import { renderNav } from "../panel/nav.js?v=0.22.0";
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
            const verse = verseOf(item.output);
            const title = verse || (item.symbol ? (sxT("wH_9Hw") + String(item.symbol.slice(0, 20))) : item.name || sxT("WEHjZbW4"));
            const open = h('button', { type: 'button', class: 'sx-history-open' }, h('b', { text: title }), h('small', { text: [verse || item.symbol ? item.name : '', when(item.at), ("" + String(formatCount(item.output.length)) + sxT("v_cnTw")), item.charName].filter(Boolean).join(' · ') }));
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
        const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("6SSSxP0akGpoPyuu") });
        clear.addEventListener('click', () => { if (tapTwice(clear, sxT("fQqY2mOX-CcUSlpbML9Op4"))) {
            clearHistory();
            paint();
        } });
        body.replaceChildren(note, list, clear);
    }
    paint();
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, renderNav(api, 'history').nodes, body);
    return { node, dispose() { } };
}
