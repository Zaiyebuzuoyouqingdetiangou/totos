import { sxT } from "../textTable.js?v=0.67.2";
import { L as h, P as replace, O as icon, M as iconButton, e as errorText } from "./idle.js?v=0.67.2";
import { d as saveDraft, e as getSettings } from "./boot.js?v=0.67.2";
import { o as openSheet, g as getRelations, u as fillList, ah as MAX_TARGETS, h as saveRelations, R as RELATIONS, ai as removeTarget, aj as UNSET, f as addTarget, ak as cardNow, e as ensureCardRow, j as readCurrentReferences, al as ensureMemberRows } from "./panel.js?v=0.67.2";
import { b_ as listCandidates } from "./chat.js?v=0.67.2";
import "./ball.js?v=0.67.2";
function openPicker({ cardKey, candidates, onDone }) {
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
            if (!shown.length)
                replace(cloud, h('p', { class: 'sx-note', text: sxT("gYVZVstD3AREULbQTmZZO4") }));
            else
                fillList(cloud, shown, item => {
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
                });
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
function targetCard(row, cardKey, repaint) {
    const select = h('select', { attrs: { 'aria-label': (sxT("gZBuaI") + String(row.name) + sxT("z-aIgyjg06y")) } }, RELATIONS.map(([value, label]) => h('option', { value, text: label })));
    select.value = row.relation;
    select.addEventListener('change', () => { row.relation = select.value; saveRelations(); repaint(); });
    const custom = h('input', { class: 'sx-field', value: row.custom || '', maxLength: 1000, placeholder: sxT("tirIt9rXaRCQqlw6iIwVCcXV_LhP0xZJ-HapxM_ywbTWdy"), attrs: { 'aria-label': (sxT("gZBuaI") + String(row.name) + sxT("afX-aNi-deNOKi0E")) } });
    custom.addEventListener('input', () => { row.custom = custom.value; saveDraft('relationships'); });
    const notes = h('textarea', { class: 'sx-field', rows: 2, value: row.notes || '', maxLength: 2000, placeholder: sxT("5AdufYNZWCgG2hG4nQn-QiAzllzkdZrCshRtNO9pvoaSXTxC6z1LGXdN063-fZPs_V0rFy"), attrs: { 'aria-label': (sxT("gZBuaI") + String(row.name) + sxT("z-aIgZrQpAv")) } });
    notes.addEventListener('input', () => { row.notes = notes.value; saveDraft('relationships'); });
    const tag = row.type === 'char' ? (String(cardKey).startsWith('group:') ? sxT("xXx5ch-6TXq_Fy") : sxT("dKO_-dmWeXFFJI")) : row.origin || sxT("lJCvdkbhy-Q");
    return h('section', { class: 'sx-card' }, h('div', { class: 'sx-ref sx-rel-head' }, h('span', { class: 'sx-ref-avatar', text: row.name.slice(0, 1), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-rel-name' }, h('b', { text: row.name }), h('span', { class: 'sx-chip', dataset: { kind: row.type === 'char' ? 'core' : '' }, text: tag })), row.type === 'char' ? null : iconButton('close', (sxT("LfxfYVla") + String(row.name)), () => { removeTarget(cardKey, row.name); repaint(); })), h('label', { class: 'sx-row sx-rel-row' }, h('span', { class: 'sx-row-label', text: sxT("8YJrYI") }), select), row.relation === 'custom' ? h('div', { class: 'sx-row sx-row-block' }, custom) : null, row.relation === 'stranger' || row.relation === UNSET ? null : h('div', { class: 'sx-row sx-row-block' }, notes));
}
function renderRelationshipPage(api) {
    const settings = getSettings();
    const body = h('div', { class: 'sx-body' }, h('p', { class: 'sx-empty', text: sxT("lHHiZY_s15Bmj6i03ZHcb4") }));
    let alive = true;
    function show(cardKey, bag) {
        const list = h('div', { class: 'sx-stack' });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const pick = h('button', { type: 'button', class: 'sx-btn', text: sxT("L1I4QRXK4bmfXY2XojG"), disabled: true });
        const manual = h('button', { type: 'button', class: 'sx-btn', text: sxT("G20h-n5pD-C0uy") });
        manual.addEventListener('click', () => openSheet(sxT("G20h-n5pD-C0uy"), close => {
            const name = h('input', { class: 'sx-field', maxLength: 40, placeholder: sxT("PHAnTw"), attrs: { 'aria-label': sxT("PHAnTw") } });
            const warn = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
            const add = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("fZlh4y") });
            add.addEventListener('click', () => {
                const problem = addTarget(cardKey, { name: name.value });
                if (problem) {
                    warn.textContent = problem;
                    return;
                }
                close();
                paint();
            });
            setTimeout(() => name.focus(), 50);
            return [name, warn, add];
        }));
        const npcs = h('input', { type: 'checkbox', checked: !!bag.includeNpcs, attrs: { 'aria-label': sxT("ygaEVoVGRqZ5QoQyiNa1HievG8pftVgf") } });
        npcs.addEventListener('change', () => { bag.includeNpcs = npcs.checked; saveRelations(); });
        function paint() {
            if (!alive)
                return;
            replace(list, bag.rows.map(row => targetCard(row, cardKey, paint)));
            const full = bag.rows.length >= MAX_TARGETS;
            manual.disabled = full;
            note.textContent = full ? (sxT("pNRH3V6Owe4") + String(MAX_TARGETS) + sxT("ap8s61x31uOliFEwf-TleH6T870F_4")) : '';
        }
        paint();
        replace(body, list, note, h('div', { class: 'sx-row-btns' }, pick, manual), h('label', { class: 'sx-card sx-row' }, h('span', { class: 'sx-row-label', text: sxT("ygaEVoVGRqZ5QoQyiNa1HievG8pftVgf") }), h('span', { class: 'sx-switch' }, npcs, h('span'))));
        return candidates => {
            pick.textContent = sxT("ERm_BSCACbDfSzz6j1w");
            pick.disabled = !candidates.length;
            pick.addEventListener('click', () => openPicker({ cardKey, candidates, onDone: paint }));
        };
    }
    const now = cardNow();
    const early = now && !now.group && settings.reference.enabled ? show(now.cardKey, ensureCardRow(now.cardKey, now.charName)) : null;
    readCurrentReferences().then(info => {
        if (!alive)
            return;
        if (!info.available || !settings.reference.enabled) {
            replace(body, h('p', { class: 'sx-empty', text: info.available ? sxT("4fIahvScn6C7FJaP6K5vGev9PcyYT_FCEwxj-5LEbna") : info.reason }));
            return;
        }
        const members = info.group ? info.group.members.filter(member => member.used).map(member => member.name) : null;
        const ready = early && info.cardKey === now.cardKey ? early
            : show(info.cardKey, members ? ensureMemberRows(info.cardKey, members) : ensureCardRow(info.cardKey, info.charName));
        ready(listCandidates(info.sources, members || [info.charName]));
    }).catch(error => {
        if (!alive)
            return;
        if (early)
            early([]);
        else
            replace(body, h('p', { class: 'sx-empty', text: errorText(error) }));
    });
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.back(), 'sx-back'), h('h2', { text: sxT("cQkLuQe-6neOKi0E") }), iconButton('close', sxT("8YJxKy"), () => api.close())), body);
    return { node, dispose() { alive = false; } };
}
export { renderRelationshipPage };
