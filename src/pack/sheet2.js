import { sxT } from "../textTable.js?v=0.84.0";
import { N as h, e as errorText, ac as personaAvatarUrl, Y as formatCount, a5 as refreshPersonaList, S as icon } from "./idle.js?v=0.84.0";
import { d as openSheet, ab as changeView, z as tapTwice } from "./ball.js?v=0.84.0";
import { getLooks, clearLooks, startLooks, stopLooks, undoLooks, writeLooks, watchLooks } from "./job.js?v=0.84.0";
import "./boot.js?v=0.84.0";
import "./chat.js?v=0.84.0";
import "./panel.js?v=0.84.0";
import "./avatarImage.js?v=0.84.0";
import "./helper.js?v=0.84.0";
function openLooksSheet(persona, { onDone } = {}) {
    const now = getLooks();
    if (now.personaId !== persona.id && now.status !== 'running')
        clearLooks();
    let unwatch = () => { };
    let changed = false;
    openSheet((sxT("Le4vZljGW-bjT2w-aMMJ64") + String(persona.name || sxT("WEHjZbW4"))), () => {
        const box = h('div', { class: 'sx-looks' });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const off = new Set();
        let shown = '';
        let live = null;
        const button = (text, onClick, primary = false) => h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text, on: { click: onClick } });
        const act = task => async (event) => {
            const target = event.currentTarget;
            target.disabled = true;
            note.textContent = '';
            try {
                await task();
            }
            catch (error) {
                note.textContent = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
            }
            shown = '';
            paint();
        };
        const look = act(async () => { off.clear(); await startLooks(persona.id); });
        const face = () => h('img', { class: 'sx-looks-pic', src: personaAvatarUrl(persona.id), alt: ("" + String(persona.name || '') + sxT("tCdUkte7")), decoding: 'async' });
        const intro = (...lines) => h('div', { class: 'sx-looks-head' }, face(), h('div', null, lines));
        const line = text => h('p', { class: 'sx-looks-say', text });
        function card(edit, index, titles) {
            const input = h('input', { type: 'checkbox', checked: !off.has(index), attrs: { 'aria-label': sxT("MSOEJgpkJ-9") } });
            input.addEventListener('change', () => {
                if (input.checked)
                    off.delete(index);
                else
                    off.add(index);
                shown = '';
                paint();
            });
            const [where, diff] = changeView(edit, titles[edit.part] || sxT("ei94Dw"));
            return h('div', { class: 'sx-looks-card' }, h('label', { class: 'sx-check' }, input, where), diff);
        }
        function paint() {
            const job = getLooks();
            const mine = job.personaId === persona.id;
            const status = mine ? job.status : job.status === 'running' ? 'other' : 'idle';
            if (status === 'running' && live?.isConnected) {
                live.textContent = (sxT("r8hp1swzNS1JR5J2csgJ64") + String(formatCount(job.chars)) + sxT("v_cnTw"));
                return;
            }
            const key = `${status}|${job.written}|${[...off].join()}|${job.error}`;
            if (key === shown)
                return;
            shown = key;
            live = null;
            if (status === 'other') {
                box.replaceChildren(line((sxT("cJ12hYpdDH-nkjZK") + String(job.name) + sxT("1tK8KFAdouYfItlRqU8XOmEAqVf"))));
            }
            else if (status === 'idle') {
                box.replaceChildren(intro(line(sxT("WFlJ18NiV6Z-qXfewhBfNyM7Mzx8sade3N9UHfsl-R56XNLN6oMeD8sBgTdO_6GnaVOCuOQBnGimTgjh8fhafI")), line(sxT("PaxQhbnzluQx1os1qCCNlrD87c96WxIJrfnHNBw9-Hj4N44Ncig3js4D3rI"))), button(sxT("v2xLQ_BrnnrIz5d0JQa"), look, true));
            }
            else if (status === 'running') {
                live = h('p', { class: 'sx-looks-say', text: sxT("WueX1gAm"), attrs: { role: 'status' } });
                box.replaceChildren(intro(live, line(sxT("XJnJF6RiqTMz-BKCJ6HC8TEPMUzTVz88H9Dhsi0bE3oXp1Qmd8v"))), button(sxT("xZujP4"), () => stopLooks()));
            }
            else if (status === 'error') {
                box.replaceChildren(intro(line(job.error)), button(sxT("xHGdKa3X7LriT0zh6XR2TdJ8"), look, true));
            }
            else if (job.reply.blocked) {
                box.replaceChildren(intro(line(job.reply.blocked)), button(sxT("xHGdKa3X7LriT0zh6XR2TdJ8"), look));
            }
            else if (job.written) {
                const undo = button(sxT("FkzIq4"), event => {
                    if (tapTwice(event.currentTarget, sxT("FwNOqufmzgRfRgSnf2y")))
                        act(async () => { await undoLooks(); await refreshPersonaList(); })(event);
                });
                box.replaceChildren(intro(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: (sxT("nQ4nzAEusdYjuXjN8VhJ64") + String(job.written) + sxT("IhDvkrc9")) })), job.skipped ? line((sxT("sGTuaI") + String(job.skipped) + sxT("EXFjU6xj1_nRqc5nRkpBhvUqlSyVtlLo"))) : null), undo);
            }
            else {
                const { edits, say } = job.reply;
                const chosen = edits.filter((_, index) => !off.has(index));
                const write = button((sxT("MSO5Jfb3i3U") + String(chosen.length) + sxT("IhDvkryH")), act(async () => { await writeLooks(chosen); changed = true; await refreshPersonaList(); }), true);
                write.disabled = !chosen.length;
                box.replaceChildren(intro(line(say), job.left ? line((sxT("0ONWiqgpDbmaHSSmfdl80aUDWQJD8Usd848Fe4") + String(job.left) + sxT("27FoWpZPmCkBqw"))) : null), ...edits.map((edit, index) => card(edit, index, job.titles)), edits.length ? write : button(sxT("xHGdKa3X7LriT0zh6XR2TdJ8"), look));
            }
        }
        paint();
        unwatch = watchLooks(() => paint());
        return [box, note];
    }, { onClose() {
            unwatch();
            if (changed)
                onDone?.((sxT("XOk") + String(persona.name || sxT("WEHjZbW4")) + sxT("ximvazyWgSXUFXeI9Ath-TvDte9_gnmNZ2UA04")));
        } });
}
export { openLooksSheet };
