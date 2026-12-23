import { sxT } from "../textTable.js?v=0.58.2";
import { h } from "../shared/dom.js?v=0.58.2";
import { getSettings, saveSettings, DEFAULT_MODES } from "../settings.js?v=0.58.2";
import { readGreetings } from "../host/greetings.js?v=0.58.2";
import { greetingPicker } from "./picker.js?v=0.58.2";
import { pickerTools } from "./tools.js?v=0.58.2";
export const FOLLOW_FIELDS = Object.freeze(['wealthMode', 'healthMode', 'nonHumanMode']);
export function setOpening(on, { index = null, char = '', chatAt = null } = {}) {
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
                modes[key] = modeBefore(key);
        opening.saved = null;
    }
    opening.on = !!on;
    if (on)
        Object.assign(opening, { index, char, chatAt });
    saveSettings();
}
export function dropScene(input) {
    return input.opening ? input : { ...input, ...Object.fromEntries(FOLLOW_FIELDS.filter(key => input[key] === 'scene').map(key => [key, modeBefore(key)])) };
}
export const modeBefore = key => getSettings().opening.saved?.[key] || DEFAULT_MODES[key];
export async function turnOpeningOn(index) {
    const info = await readGreetings();
    const settings = getSettings();
    settings.reference.enabled = true;
    setOpening(true, { index, char: info?.avatar || '', chatAt: info?.current ?? null });
}
function chosenFrom(info, settings) {
    const opening = settings.opening;
    const mine = opening.char === info.avatar && (opening.chatAt ?? null) === (info.current ?? null)
        ? info.list.find(item => item.index === opening.index) : null;
    return mine || info.list.find(item => item.index === info.current) || info.list[0] || null;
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
        setOpening(toggle.checked, { index: chosen?.index ?? null, char: info.avatar, chatAt: info.current ?? null });
        onChange();
    });
    const head = h('label', { class: 'sx-op-switch' }, h('span', { class: 'sx-op-switch-text' }, h('span', { text: sxT("koI1fylUnUEqn4") }), h('small', { text: (sxT("0gQH1f1si35h2v3fxFu8V5f0d1m6jlbwx_lIJf4iSqAiZo5O2wPByy") + String(info.list.length) + sxT("v_cczw")) })), h('span', { class: 'sx-switch' }, toggle, h('span')));
    if (!settings.opening.on)
        return h('div', { class: 'sx-op-panel' }, head);
    const remember = index => setOpening(true, { index, char: info.avatar, chatAt: info.current ?? null });
    let tools = null;
    const picker = greetingPicker({ list: info.list, index: chosenFrom(info, settings)?.index, current: info.current,
        onChange: index => { remember(index); tools?.refresh(); } });
    tools = pickerTools(picker, info, remember);
    remember(picker.index());
    return h('div', { class: 'sx-op-panel' }, head, picker.node, tools.node, h('small', { class: 'sx-op-follow', text: sxT("iycseTaYtPZeNTNNFHsxskNlZxQ1fm_HV04qXqRLmVYKlX794U4Q5mCVQOOMgac_j2LwiDqP3rJ2tLrHRUNAgEGkukQQLIexvIiVQjsdwJ5Fe6pvC0Bu0TipiJz9hfCvG67dypKe9n292wiRumpo1UB4sTC-405CfplfK4") }));
}
