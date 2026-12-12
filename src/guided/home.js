import { sxT } from "../textTable.js?v=0.39.0";
import { h } from "../shared/dom.js?v=0.39.0";
import { resetGuided, getGuided } from "./state.js?v=0.39.0";
import { getJob } from "../generate/job.js?v=0.39.0";
import { currentCardAvatar } from "../host/characters.js?v=0.39.0";
const MODES = [['step', sxT("rH-qIRF6qUC")], ['full', sxT("o1KpprJ8")]];
let mode = 'full';
export function homeMode() {
    return mode;
}
export function setHomeMode(next) {
    mode = next === 'step' ? 'step' : 'full';
}
export function resetHomeMode() {
    mode = getGuided().step === 'writing' && getJob().status === 'running' ? 'step' : 'full';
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
    await api?.ready?.();
    setHomeMode('step');
    resetGuided({ step: 'change', source: 'existing', personaId: persona.id, change: 'adapt', card: currentCardAvatar() });
    await api?.go('main');
}
