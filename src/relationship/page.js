import { sxT } from "../textTable.js?v=0.13.3";
import { h, iconButton, replace } from "../shared/dom.js?v=0.13.3";
import { getSettings, saveSettingsLater } from "../settings.js?v=0.13.3";
import { readCurrentReferences } from "../reference/currentCard.js?v=0.13.3";
import { openSheet } from "../panel/sheet.js?v=0.13.3";
import { ensureCardRow, saveRelations, addTarget, removeTarget } from "./store.js?v=0.13.3";
import { RELATIONS, MAX_TARGETS, UNSET } from "./options.js?v=0.13.3";
import { listCandidates } from "./people.js?v=0.13.3";
import { openPicker } from "./picker.js?v=0.13.3";
function targetCard(row, cardKey, repaint) {
    const select = h('select', { attrs: { 'aria-label': (sxT("gZBuaI") + String(row.name) + sxT("z-aIgyjg06y")) } }, RELATIONS.map(([value, label]) => h('option', { value, text: label })));
    select.value = row.relation;
    select.addEventListener('change', () => { row.relation = select.value; saveRelations(); repaint(); });
    const custom = h('input', { class: 'sx-field', value: row.custom || '', maxLength: 1000, placeholder: sxT("tirIt9rXaRCQqlw6iIwVCcXV_LhP0xZJ-HapxM_ywbTWdy"), attrs: { 'aria-label': (sxT("gZBuaI") + String(row.name) + sxT("afX-aNi-deNOKi0E")) } });
    custom.addEventListener('input', () => { row.custom = custom.value; saveSettingsLater(); });
    const notes = h('textarea', { class: 'sx-field', rows: 2, value: row.notes || '', maxLength: 2000, placeholder: sxT("5AdufYNZWCgG2hG4nQn-QiAzllzkdZrCshRtNO9pvoaSXTxC6z1LGXdN063-fZPs_V0rFy"), attrs: { 'aria-label': (sxT("gZBuaI") + String(row.name) + sxT("z-aIgZrQpAv")) } });
    notes.addEventListener('input', () => { row.notes = notes.value; saveSettingsLater(); });
    const tag = row.type === 'char' ? sxT("dKO_-dmWeXFFJI") : row.origin || sxT("lJCvdkbhy-Q");
    return h('section', { class: 'sx-card' }, h('div', { class: 'sx-ref sx-rel-head' }, h('span', { class: 'sx-ref-avatar', text: row.name.slice(0, 1), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-rel-name' }, h('b', { text: row.name }), h('span', { class: 'sx-chip', dataset: { kind: row.type === 'char' ? 'core' : '' }, text: tag })), row.type === 'char' ? null : iconButton('close', (sxT("LfxfYVla") + String(row.name)), () => { removeTarget(cardKey, row.name); repaint(); })), h('label', { class: 'sx-row sx-rel-row' }, h('span', { class: 'sx-row-label', text: sxT("8YJrYI") }), select), row.relation === 'custom' ? h('div', { class: 'sx-row sx-row-block' }, custom) : null, row.relation === 'stranger' || row.relation === UNSET ? null : h('div', { class: 'sx-row sx-row-block' }, notes));
}
export function renderRelationshipPage(api) {
    const settings = getSettings();
    const list = h('div', { class: 'sx-stack' });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const body = h('div', { class: 'sx-body' }, h('p', { class: 'sx-empty', text: sxT("lHHiZY_s15Bmj6i03ZHcb4") }));
    let alive = true;
    readCurrentReferences().then(info => {
        if (!alive)
            return;
        if (!info.available || !settings.reference.enabled) {
            replace(body, h('p', { class: 'sx-empty', text: info.available ? sxT("4fIahvScn6C7FJaP6K5vGev9PcyYT_FCEwxj-5LEbna") : info.reason }));
            return;
        }
        const bag = ensureCardRow(info.cardKey, info.charName);
        const candidates = listCandidates(info.sources, [info.charName]);
        const pick = h('button', { type: 'button', class: 'sx-btn', text: sxT("ERm_BSCACbDfSzz6j1w"), disabled: !candidates.length });
        pick.addEventListener('click', () => openPicker({ cardKey: info.cardKey, candidates, onDone: paint }));
        const manual = h('button', { type: 'button', class: 'sx-btn', text: sxT("G20h-n5pD-C0uy") });
        manual.addEventListener('click', () => openSheet(sxT("G20h-n5pD-C0uy"), close => {
            const name = h('input', { class: 'sx-field', maxLength: 40, placeholder: sxT("PHAnTw"), attrs: { 'aria-label': sxT("PHAnTw") } });
            const warn = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
            const add = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("fZlh4y") });
            add.addEventListener('click', () => {
                const problem = addTarget(info.cardKey, { name: name.value });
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
            replace(list, bag.rows.map(row => targetCard(row, info.cardKey, paint)));
            const full = bag.rows.length >= MAX_TARGETS;
            manual.disabled = full;
            note.textContent = full ? (sxT("pNRH3V6Owe4") + String(MAX_TARGETS) + sxT("ap8s61x31uOliFEwf-TleH6T870F_4")) : '';
        }
        paint();
        replace(body, list, note, h('div', { class: 'sx-row-btns' }, pick, manual), h('label', { class: 'sx-card sx-row' }, h('span', { class: 'sx-row-label', text: sxT("ygaEVoVGRqZ5QoQyiNa1HievG8pftVgf") }), h('span', { class: 'sx-switch' }, npcs, h('span'))));
    });
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.go('main'), 'sx-back'), h('h2', { text: sxT("cQkLuQe-6neOKi0E") }), iconButton('close', sxT("8YJxKy"), () => api.close())), body);
    return { node, dispose() { alive = false; } };
}
