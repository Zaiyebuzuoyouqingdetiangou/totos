import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, Q as iconButton, P as icon } from "./idle.js?v=0.67.0";
import { t as tapTwice } from "./helper.js?v=0.67.0";
import { e as getSettings, k as saveSettingsNow } from "./boot.js?v=0.67.0";
import { r as ruleOn, S as SECTIONS, G as GROUPS, a as STORY, l as loadEngine, b as listRules } from "./apply.js?v=0.67.0";
import "./panel.js?v=0.67.0";
import "./chat.js?v=0.67.0";
import "./ball.js?v=0.67.0";
function chosenRules() {
    const store = getSettings().flavor;
    if (!store.rules || typeof store.rules !== 'object' || Array.isArray(store.rules))
        store.rules = {};
    return store.rules;
}
function line(title, small, on, onChange) {
    const input = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': title } });
    input.checked = on;
    input.addEventListener('change', () => onChange(input.checked));
    return h('label', { class: 'sx-row sx-lock-row' }, h('span', { class: 'sx-row-label' }, h('b', { text: title }), small ? h('small', { text: small }) : null), h('span', { class: 'sx-switch' }, input, h('span')));
}
function renderFlavorPage(api) {
    const head = h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.back(), 'sx-back'), h('h2', { text: sxT("EkgzqI") }), h('span', { class: 'sx-head-gap' }), iconButton('close', sxT("8YJxKy"), () => api.close()));
    const store = getSettings().flavor;
    const list = h('section', { class: 'sx-set-group', attrs: { 'aria-label': sxT("O6zWZCSi") } }, h('p', { class: 'sx-set-sub', attrs: { role: 'status' }, text: sxT("L1I4QRXKmpnpN51FojG") }));
    const dim = () => list.toggleAttribute('inert', store.on === false);
    const master = h('div', { class: 'sx-card' }, line(sxT("LHenSiBv0rWD0jdSQ2_BSWQf"), sxT("Q-S8OzXnlkIKL-_dff3HMe4hHW47dP1xo4nE1w"), store.on !== false, on => { store.on = on; saveSettingsNow(); dim(); }));
    const body = h('div', { class: 'sx-body sx-set-body' }, master, list);
    const opened = new Set();
    dim();
    function paint(rows) {
        const reset = h('button', { type: 'button', class: 'sx-btn', text: sxT("6tLnfNiGKWf") });
        const moved = () => { reset.hidden = Object.keys(chosenRules()).length === 0; };
        reset.addEventListener('click', () => {
            if (!tapTwice(reset, sxT("fQqY2mOX-Cuhpy3DAiJ65y")))
                return;
            getSettings().flavor.rules = {};
            saveSettingsNow();
            paint(rows);
        });
        const group = ([id, title, words]) => {
            const mine = rows.filter(row => row.group === id);
            if (!mine.length)
                return null;
            const details = h('details', { class: 'sx-card sx-group', open: opened.has(id) }, h('summary', null, h('span', { class: 'sx-group-title', text: title }), h('span', { class: 'sx-group-meta', text: words }), icon('right', 16)), h('div', null, mine.map(row => line(row.title, row.example + row.note, ruleOn(row, chosenRules()), on => {
                const picked = chosenRules();
                if (on === row.on)
                    delete picked[row.id];
                else
                    picked[row.id] = on;
                saveSettingsNow();
                moved();
            }))));
            details.addEventListener('toggle', () => {
                if (details.open)
                    opened.add(id);
                else
                    opened.delete(id);
            });
            return details;
        };
        moved();
        list.replaceChildren(...SECTIONS.flatMap(([title, storyOnly]) => {
            const groups = GROUPS.filter(([id]) => (id === STORY) === storyOnly).map(group).filter(Boolean);
            return groups.length ? [h('h3', { class: 'sx-set-title', text: title }), ...groups] : [];
        }), h('div', { class: 'sx-row-btns' }, reset));
    }
    loadEngine().then(flavor => paint(listRules(flavor)))
        .catch(() => list.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' }, text: sxT("C0LYu0UE4agCsWXSu26QMw8x-aifZeZxAKpRpO86wBzDiWkG") })));
    return { node: h('div', { class: 'sx-page', style: { display: 'contents' } }, head, body), dispose() { } };
}
export { renderFlavorPage };
