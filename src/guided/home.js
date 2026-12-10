import { sxT } from "../textTable.js?v=0.23.0";
import { h } from "../shared/dom.js?v=0.23.0";
import { getSettings, saveSettings } from "../settings.js?v=0.23.0";
import { knownHistoryCount, hasOldHistory } from "../history/store.js?v=0.23.0";
import { resetGuided } from "./state.js?v=0.23.0";
import { currentCardAvatar } from "../host/characters.js?v=0.23.0";
const MODES = [['step', sxT("rH-qIRF6qUC")], ['full', sxT("o1KpprJ8")]];
export function homeMode() {
    const settings = getSettings();
    const mode = settings.guided.mode;
    if (mode === 'step' || mode === 'full')
        return mode;
    const used = (knownHistoryCount() || 0) > 0 || hasOldHistory() || !!String(settings.symbol || '').trim()
        || (Array.isArray(settings.backups) && settings.backups.length > 0) || Object.keys(settings.verses || {}).length > 0
        || Object.keys(settings.library?.groups || {}).length > 0;
    settings.guided.mode = used ? 'full' : 'step';
    saveSettings();
    return settings.guided.mode;
}
export function setHomeMode(mode) {
    const settings = getSettings();
    if (settings.guided.mode === mode)
        return;
    settings.guided.mode = mode;
    saveSettings();
}
export function modeSwitch(onChange) {
    const buttons = MODES.map(([key, label]) => {
        const button = h('button', { type: 'button', text: label });
        button.addEventListener('click', () => {
            if (homeMode() === key)
                return;
            setHomeMode(key);
            paint();
            onChange(key);
        });
        return { key, button };
    });
    const paint = () => { for (const { key, button } of buttons)
        button.setAttribute('aria-pressed', String(homeMode() === key)); };
    paint();
    return h('div', { class: 'sx-home-mode' }, h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("cFts6XPY9-C9w4") } }, buttons.map(item => item.button)));
}
export async function openGuidedFor(persona, { api } = {}) {
    setHomeMode('step');
    resetGuided({ step: 'change', source: 'existing', personaId: persona.id, change: 'adapt', card: currentCardAvatar() });
    await api?.go('main');
}
