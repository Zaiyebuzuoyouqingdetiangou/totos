import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, P as icon, T as replace } from "./idle.js?v=0.67.0";
import { o as openSheet, A as skippedEntriesOf } from "./panel.js?v=0.67.0";
import { e as getSettings, d as saveSettings } from "./boot.js?v=0.67.0";
import "./chat.js?v=0.67.0";
import "./ball.js?v=0.67.0";
const MAX_SHOWN = 240;
function openEntryPicker(book, onDone) {
    openSheet(book.name, close => {
        const skipped = new Set(skippedEntriesOf(book.name).filter(uid => book.entries.some(entry => entry.uid === uid)));
        const state = { query: '', filter: 'all' };
        const search = h('input', { type: 'search', placeholder: sxT("TnPrMnq4h5w"), attrs: { 'aria-label': sxT("TnPrMnq4h5w") } });
        const filters = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
        const cloud = h('div', { class: 'sx-pick-cloud', attrs: { role: 'group', 'aria-label': sxT("CGqwt4") } });
        const more = h('p', { class: 'sx-note' });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
        const shown = () => {
            const query = state.query.trim().toLowerCase();
            return book.entries.filter(entry => {
                if (query && !entry.title.toLowerCase().includes(query))
                    return false;
                if (state.filter === 'off')
                    return skipped.has(entry.uid);
                if (state.filter === 'constant')
                    return entry.constant;
                return true;
            });
        };
        function chip(entry) {
            const on = !skipped.has(entry.uid);
            const node = h('button', { type: 'button', class: 'sx-lib-chip sx-pick', attrs: { 'aria-pressed': String(on) } }, on ? icon('check', 14) : null, h('span', { text: entry.title }));
            node.addEventListener('click', () => {
                if (skipped.has(entry.uid))
                    skipped.delete(entry.uid);
                else
                    skipped.add(entry.uid);
                node.replaceWith(chip(entry));
                paintCounts();
            });
            return node;
        }
        function paintCounts() {
            confirm.textContent = (sxT("RMBnF16a5BCfzw") + String(book.entries.length - skipped.size) + " / " + String(book.entries.length) + sxT("IhVnV3yH"));
            const options = [['all', sxT("uZJLyI"), book.entries.length], ['off', sxT("4zsdpEsW"), skipped.size], ['constant', sxT("0uA1QEsW"), book.entries.filter(entry => entry.constant).length]];
            replace(filters, options.filter(([key, , count]) => key === 'all' || count > 0 || state.filter === key).map(([key, label, count]) => h('button', {
                type: 'button', class: 'sx-lib-chip', text: `${label} ${count}`, attrs: { 'aria-pressed': String(state.filter === key) },
                on: { click: () => { state.filter = key; paint(); } },
            })));
        }
        function paint() {
            const list = shown();
            replace(cloud, list.length ? list.slice(0, MAX_SHOWN).map(chip) : h('p', { class: 'sx-note', text: sxT("gYVZVstD3AREULbQTmZZO4") }));
            more.textContent = list.length > MAX_SHOWN ? (sxT("uxNqVgla") + String(list.length - MAX_SHOWN) + sxT("Bnf3LsLgJtPgTMDCd02Uin5fUZdVJfnEftv")) : '';
            paintCounts();
        }
        const setAll = on => {
            for (const entry of shown()) {
                if (on)
                    skipped.delete(entry.uid);
                else
                    skipped.add(entry.uid);
            }
            paint();
        };
        const allOn = h('button', { type: 'button', class: 'sx-btn', text: sxT("vCoGG3cS5BCsuy"), on: { click: () => setAll(true) } });
        const allOff = h('button', { type: 'button', class: 'sx-btn', text: sxT("vCoGG3cSj5Ceiy"), on: { click: () => setAll(false) } });
        let timer = 0;
        search.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => { state.query = search.value; paint(); }, 140);
        });
        confirm.addEventListener('click', () => {
            const reference = getSettings().reference;
            if (!reference.skippedEntries || typeof reference.skippedEntries !== 'object')
                reference.skippedEntries = {};
            if (skipped.size)
                reference.skippedEntries[book.name] = [...skipped];
            else
                delete reference.skippedEntries[book.name];
            saveSettings();
            close();
            onDone();
        });
        paint();
        return [h('label', { class: 'sx-lib-search' }, icon('search', 18), search), filters, cloud, more, h('div', { class: 'sx-row-btns' }, allOn, allOff), confirm];
    });
}
export { openEntryPicker };
