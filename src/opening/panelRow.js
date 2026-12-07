import { sxT } from "../textTable.js?v=0.13.1";
import { h, icon } from "../shared/dom.js?v=0.13.1";
import { getSettings, saveSettings, DEFAULT_MODES } from "../settings.js?v=0.13.1";
import { readGreetings } from "../host/greetings.js?v=0.13.1";
import { greetingPicker, greetingBody } from "./picker.js?v=0.13.1";
export const FOLLOW_FIELDS = Object.freeze(['wealthMode', 'healthMode', 'nonHumanMode']);
export function setOpening(on, { index = null, char = '' } = {}) {
    const settings = getSettings();
    const opening = settings.opening;
    const modes = settings.modes;
    if (on && !opening.on) {
        opening.saved = Object.fromEntries(FOLLOW_FIELDS.map(key => [key, modes[key]]));
        for (const key of FOLLOW_FIELDS)
            modes[key] = 'scene';
    }
    if (!on && opening.on) {
        for (const key of FOLLOW_FIELDS)
            if (modes[key] === 'scene')
                modes[key] = opening.saved?.[key] || DEFAULT_MODES[key];
        opening.saved = null;
    }
    opening.on = !!on;
    if (on)
        Object.assign(opening, { index, char });
    saveSettings();
}
export async function turnOpeningOn(index) {
    const info = await readGreetings();
    const settings = getSettings();
    settings.reference.enabled = true;
    setOpening(true, { index, char: info?.avatar || '' });
}
function chosenFrom(info, settings) {
    const saved = settings.opening.char === info.avatar ? info.list.find(item => item.index === settings.opening.index) : null;
    return saved || info.list.find(item => item.index === info.current) || info.list[0] || null;
}
export async function panelOpening() {
    const settings = getSettings();
    if (!settings.opening.on)
        return null;
    const info = await readGreetings();
    const chosen = info ? chosenFrom(info, settings) : null;
    return chosen ? { text: chosen.raw } : null;
}
export async function renderOpeningRow(onChange) {
    const settings = getSettings();
    const info = await readGreetings();
    if (!info?.list.length)
        return null;
    const toggle = h('input', { type: 'checkbox', checked: settings.opening.on, attrs: { 'aria-label': sxT("koI1fylUnUEqn4") } });
    toggle.addEventListener('change', () => {
        const chosen = chosenFrom(info, settings);
        setOpening(toggle.checked, { index: chosen?.index ?? null, char: info.avatar });
        onChange();
    });
    const head = h('label', { class: 'sx-op-switch' }, h('span', { class: 'sx-op-switch-text' }, h('span', { text: sxT("koI1fylUnUEqn4") }), h('small', { text: (sxT("0gQH1f1si35h2v3fxFu8V5f0d1m6jlbwx_lIJf4iSqAiZo5O2wPByy") + String(info.list.length) + sxT("v_cczw")) })), h('span', { class: 'sx-switch' }, toggle, h('span')));
    if (!settings.opening.on)
        return h('div', { class: 'sx-op-panel' }, head);
    const chosen = chosenFrom(info, settings);
    const pos = info.list.indexOf(chosen);
    const card = h('button', { type: 'button', class: 'sx-op-chosen', attrs: { 'aria-label': sxT("7NA4u4usUHA8y2_V") } }, h('small', { text: (sxT("Ap2uaI") + String(pos + 1) + sxT("27fCZq_He_Ifzw") + String(info.list.length) + sxT("v_cczw")) }, chosen.index === info.current ? h('span', { class: 'sx-op-tag', text: sxT("yFiIZgDR") }) : null, h('span', { class: 'sx-op-change' }, sxT("yESQE1o1"), icon('right', 14))), chosen.title ? h('b', { text: chosen.title }) : null, h('span', { class: 'sx-op-preview', text: (greetingBody(chosen) || chosen.text).replace(/\s+/g, ' ').slice(0, 120) }));
    card.addEventListener('click', async () => {
        const { openSheet } = await import("../panel/sheet.js?v=0.13.1");
        let picked = chosen.index;
        openSheet(sxT("ujX4u4usUHA8y2_V"), close => {
            const picker = greetingPicker({ list: info.list, index: chosen.index, current: info.current, onChange: index => { picked = index; } });
            const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("WCROzMo1") });
            use.addEventListener('click', () => { setOpening(true, { index: picked, char: info.avatar }); close(); onChange(); });
            const dice = h('button', { type: 'button', class: 'sx-btn', disabled: info.list.length < 2 }, icon('dice', 18), sxT("0Lvhngpk4UC"));
            dice.addEventListener('click', () => picker.random());
            return [picker.node, h('div', { class: 'sx-op-sheet-foot' }, h('button', { type: 'button', class: 'sx-btn', text: sxT("5JPHXw"), on: { click: () => picker.showList() } }), dice, use)];
        });
    });
    return h('div', { class: 'sx-op-panel' }, head, card, h('small', { class: 'sx-op-follow', text: sxT("nywg1QM6zWcjjqnrNVVJzoRCbc9eqWefs7EUCAL4BRYaypN1xvI7d3KqQxWGalW1JW76w_rGwp-bv96ELClafI") }));
}
