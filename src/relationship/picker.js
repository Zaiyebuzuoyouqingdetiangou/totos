import { sxT } from "../textTable.js?v=0.35.0";
import { h, icon, replace } from "../shared/dom.js?v=0.35.0";
import { openSheet } from "../panel/sheet.js?v=0.35.0";
import { getRelations, saveRelations } from "./store.js?v=0.35.0";
import { MAX_TARGETS } from "./options.js?v=0.35.0";
export function openPicker({ cardKey, candidates, onDone }) {
    openSheet(sxT("ERm_BSCACbDfSzz6j1w"), close => {
        const bag = getRelations(cardKey);
        const listed = new Set(candidates.map(item => item.name));
        const chosen = new Set(bag.rows.filter(row => row.type === 'npc' && listed.has(row.name)).map(row => row.name));
        const others = bag.rows.filter(row => !(row.type === 'npc' && listed.has(row.name))).length;
        const likely = candidates.filter(item => item.likely);
        const books = [...new Set(candidates.map(item => item.book))];
        const state = { query: '', filter: likely.length ? 'likely' : 'all' };
        const search = h('input', { type: 'search', placeholder: sxT("-60rZwNA"), attrs: { 'aria-label': sxT("-60rZwNA") } });
        const filters = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
        const cloud = h('div', { class: 'sx-pick-cloud', attrs: { role: 'group', 'aria-label': sxT("5Ib50bg3dEZWwy") } });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
        function paintConfirm() {
            confirm.textContent = (sxT("PYRihLku_VK9DgYq") + String(chosen.size) + sxT("IhDWEjyH"));
        }
        function paint() {
            const options = [['likely', sxT("DiaunK67pF8"), likely.length], ['all', sxT("uZJLyI"), candidates.length], ...(books.length > 1 ? books.map(book => [`book:${book}`, book, candidates.filter(item => item.book === book).length]) : [])];
            replace(filters, options.filter(([key, , count]) => key === 'all' || count > 0).map(([key, label, count]) => h('button', {
                type: 'button', class: 'sx-lib-chip', text: `${label} ${count}`, attrs: { 'aria-pressed': String(state.filter === key) },
                on: { click: () => { state.filter = key; paint(); } },
            })));
            const query = state.query.trim().toLowerCase();
            const shown = candidates.filter(item => {
                if (query)
                    return item.name.toLowerCase().includes(query);
                if (state.filter === 'likely')
                    return item.likely || chosen.has(item.name);
                if (state.filter.startsWith('book:'))
                    return item.book === state.filter.slice(5);
                return true;
            });
            replace(cloud, shown.length ? shown.map(item => {
                const chip = h('button', { type: 'button', class: 'sx-lib-chip sx-pick', attrs: { 'aria-pressed': String(chosen.has(item.name)), title: item.book } }, chosen.has(item.name) ? icon('check', 14) : null, h('span', { text: item.name }));
                chip.addEventListener('click', () => {
                    note.textContent = '';
                    if (chosen.has(item.name))
                        chosen.delete(item.name);
                    else if (others + chosen.size >= MAX_TARGETS) {
                        note.textContent = (sxT("G6eokPla") + String(MAX_TARGETS) + sxT("27fJGfhyd1aBqw"));
                        return;
                    }
                    else
                        chosen.add(item.name);
                    const on = chosen.has(item.name);
                    chip.setAttribute('aria-pressed', String(on));
                    replace(chip, on ? icon('check', 14) : null, h('span', { text: item.name }));
                    paintConfirm();
                });
                return chip;
            }) : h('p', { class: 'sx-note', text: sxT("gYVZVstD3AREULbQTmZZO4") }));
            paintConfirm();
        }
        let timer = 0;
        search.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => { state.query = search.value; paint(); }, 140);
        });
        confirm.addEventListener('click', () => {
            const origin = new Map(candidates.map(item => [item.name, item.book]));
            bag.rows = bag.rows.filter(row => !(row.type === 'npc' && listed.has(row.name) && !chosen.has(row.name)));
            for (const name of chosen) {
                if (!bag.rows.some(row => row.name === name))
                    bag.rows.push({ type: 'npc', name, relation: 'acquaintance', custom: '', notes: '', origin: origin.get(name) || '' });
            }
            saveRelations();
            close();
            onDone();
        });
        paint();
        return [h('label', { class: 'sx-lib-search' }, icon('search', 18), search), filters, cloud, note, confirm];
    });
}
