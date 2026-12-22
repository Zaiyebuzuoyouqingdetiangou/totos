import { sxT } from "../textTable.js?v=0.58.0";
import { h } from "../shared/dom.js?v=0.58.0";
import { renderPersonaBar } from "./view.js?v=0.58.0";
let remembered = 'persona';
export function renderStatusTab({ getProfile, onLeave }) {
    const persona = renderPersonaBar({ getProfile });
    let card = null;
    let alive = true;
    const panes = { persona: h('div', { style: { display: 'contents' } }, persona.status, persona.body, persona.foot), card: h('div', { style: { display: 'contents' }, hidden: true }) };
    const buttons = [['persona', sxT("qpCIgUOkVTf")], ['card', sxT("uXNGpMoP")]].map(([key, label]) => h('button', { type: 'button', text: label, on: { click: () => show(key) } }));
    const seg = h('div', { class: 'sx-st-for' }, h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("eZZqdM2KOtZMErDn") } }, buttons));
    async function show(key) {
        remembered = key;
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String((i === 1) === (key === 'card'))));
        panes.persona.hidden = key === 'card';
        panes.card.hidden = key !== 'card';
        if (key !== 'card') {
            persona.repaint();
            return;
        }
        if (!card) {
            const { renderCardBar } = await import("../cardBar/view.js?v=0.58.0");
            if (!alive || card)
                return;
            card = renderCardBar({ onLeave });
            panes.card.replaceChildren(card.status, card.body, card.foot);
        }
        card.repaint();
    }
    return {
        nodes: [seg, panes.persona, panes.card],
        repaint: () => show(remembered),
        show,
        setPersona(one) { show('persona'); persona.setPersona(one); },
        dispose() { alive = false; persona.dispose(); card?.dispose(); },
    };
}
