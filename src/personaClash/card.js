import { sxT } from "../textTable.js?v=0.56.0";
import { h } from "../shared/dom.js?v=0.56.0";
import { getSettings } from "../settings.js?v=0.56.0";
import { listPersonas } from "../host/personas.js?v=0.56.0";
import { openRewriteSheet } from "../result/actions.js?v=0.56.0";
import { findClashes, swapRequest } from "./clash.js?v=0.56.0";
const MAX_POINTS = 4;
let ignored = '';
const worth = job => getSettings().clash?.on !== false && job.status !== 'running' && job.target === 'user' && job.startedAt > 0
    && !job.task && !job.revising && !!String(job.output || '').trim() && ignored !== job.output;
function personLine({ name, sameName, points }) {
    const said = [...(sameName ? [sxT("PZB1qI")] : []), ...points.map(point => point.say)];
    const more = said.length > MAX_POINTS ? (sxT("10fb1X53e_Ifzw") + String(said.length) + sxT("v_uSTy")) : '';
    return h('li', null, h('b', { text: (sxT("XOk") + String(name) + sxT("Xqk")) }), `${said.slice(0, MAX_POINTS).join(sxT("X67"))}${more}`);
}
export function clashCard(job, onSwap) {
    if (!worth(job))
        return null;
    const found = findClashes(job.output, listPersonas());
    if (!found)
        return null;
    const node = h('section', { class: 'sx-clash', attrs: { 'aria-label': sxT("f8a4p9jesznX2he9ujK5BI") } });
    const ignore = h('button', { type: 'button', class: 'sx-btn', text: sxT("HAvnyFiA"), on: { click: () => { ignored = job.output; node.remove(); } } });
    const swap = h('button', {
        type: 'button', class: 'sx-btn', text: sxT("WWWSM_89BdIQh4"),
        on: { click: () => openRewriteSheet(onSwap, { value: swapRequest(found), rows: 8 }) },
    });
    node.append(h('p', { class: 'sx-clash-title', text: sxT("u-PvivggQXyZD-3v2yiIFi0husvnRI") }), h('ul', null, found.people.map(personLine), found.common.map(({ short, count }) => h('li', { text: ("" + String(short) + sxT("hXVqfcXbmEkfzw") + String(count) + sxT("v_uaP4")) }))), h('div', { class: 'sx-btn-row' }, ignore, swap));
    return node;
}
