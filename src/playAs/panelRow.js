import { sxT } from "../textTable.js?v=0.57.0";
import { h } from "../shared/dom.js?v=0.57.0";
import { getSettings, saveSettings, saveSettingsLater } from "../settings.js?v=0.57.0";
import { currentCardAvatar } from "../host/characters.js?v=0.57.0";
import { isCharMode, isNpcMode } from "../charCard/target.js?v=0.57.0";
import { whoPicker } from "./pick.js?v=0.57.0";
import { playFields } from "./source.js?v=0.57.0";
export const playOn = (settings = getSettings()) => settings.play.on && settings.reference.enabled && !isCharMode(settings.modes) && !isNpcMode(settings.modes);
const whoHere = settings => (settings.play.char && settings.play.char === currentCardAvatar() ? settings.play.who : null);
export const panelPlay = () => playFields(whoHere(getSettings()));
export function renderPlayRow(onChange) {
    const settings = getSettings();
    const toggle = h('input', { type: 'checkbox', checked: settings.play.on, attrs: { 'aria-label': sxT("5TOo-5vSlf_Duy") } });
    toggle.addEventListener('change', () => { settings.play.on = toggle.checked; saveSettings(); onChange(); });
    const head = h('label', { class: 'sx-op-switch' }, h('span', { class: 'sx-op-switch-text' }, h('span', { text: sxT("5TOo-5vSlf_Duy") }), h('small', { text: sxT("acSuiB5T4JItwYBxQzDaGIvDst7rTimuX48JKy") })), h('span', { class: 'sx-switch' }, toggle, h('span')));
    if (!settings.play.on)
        return h('div', { class: 'sx-op-panel' }, head);
    return h('div', { class: 'sx-op-panel' }, head, whoPicker({ who: whoHere(settings), onChange(who) { Object.assign(settings.play, { char: currentCardAvatar(), who }); saveSettingsLater(); } }), h('small', { class: 'sx-op-follow', text: sxT("mU4INm2FmhwuSe4lLga9GEkLQkDySgPM9HaJ9lDEmMGAcSoMr5Hz9Yy2XgcDAecaJH_Ri7Os8Nrn0fNMNbreninxn5mnUMnRlysRUAT2Djs2beJelF4gLI") }));
}
