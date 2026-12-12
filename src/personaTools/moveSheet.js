import { sxT } from "../textTable.js?v=0.39.0";
import { h } from "../shared/dom.js?v=0.39.0";
import { openSheet } from "../panel/sheet.js?v=0.39.0";
import { errorText } from "../shared/text.js?v=0.39.0";
import { toast } from "../host/context.js?v=0.39.0";
import { listCharacters, currentCardAvatar } from "../host/characters.js?v=0.39.0";
import { cardPicker } from "../personaLibrary/cardPicker.js?v=0.39.0";
const CHOICES = [
    ['keepName', sxT("PHAnTw"), [[true, sxT("1eMgty")], [false, sxT("koWXWog33fKZd4")]]],
    ['keepIdentity', sxT("ds3XP4"), [[false, sxT("koWXWog33fKdbI")], [true, sxT("1eMgty")]]],
    ['relations', sxT("8YJrYI"), [['card', sxT("Pp8aMqE3Y17")], ['none', sxT("Pe95Dy")]]],
];
export function openMoveSheet(persona, { api } = {}) {
    const name = persona.name || sxT("WEHjZbW4");
    openSheet((sxT("08L28I") + String(name) + sxT("sULQMap9OQ4")), close => {
        const cards = listCharacters();
        if (!String(persona.description || '').trim())
            return [h('p', { class: 'sx-note', text: sxT("mmWNtHzXgUmHEF0BSTKSoKeP1Cc6n9ZgJDLLJtuWL3CTm4") })];
        if (!cards.length)
            return [h('p', { class: 'sx-note', text: sxT("91jiNof0lMjq7pcKLOxU37FZqVf") })];
        const picked = Object.fromEntries(CHOICES.map(([key, , options]) => [key, options[0][0]]));
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const start = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("GutXkP0y"), disabled: true });
        const picker = cardPicker({ cards, currentAvatar: currentCardAvatar(), onChange: value => { start.disabled = !value.length; } });
        const rows = CHOICES.map(([key, label, options]) => {
            const chips = options.map(([value, text]) => {
                const chip = h('button', { type: 'button', class: 'sx-lib-chip', text, attrs: { 'aria-pressed': String(picked[key] === value) } });
                chip.addEventListener('click', () => {
                    picked[key] = value;
                    chips.forEach((other, index) => other.setAttribute('aria-pressed', String(options[index][0] === value)));
                });
                return chip;
            });
            return h('div', { class: 'sx-tool-opt' }, h('span', { text: label }), h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': label } }, chips));
        });
        const extra = h('textarea', { class: 'sx-field', rows: 2, maxLength: 600, placeholder: sxT("eKgcLCAupTJWUzHRGTA5FOnuMb_0zy"), attrs: { 'aria-label': sxT("vvx4MXPY9-Cja4") } });
        start.addEventListener('click', async () => {
            const card = cards.find(item => item.avatar === picker.value[0]);
            if (!card)
                return;
            note.textContent = '';
            start.disabled = true;
            start.textContent = sxT("LnCZ-CbKmHBXKVxR");
            try {
                const { startMove } = await import("./move.js?v=0.39.0");
                const { dropped } = await startMove({ persona, card, ...picked, extra: extra.value });
                close();
                if (dropped)
                    toast('info', (sxT("XOk") + String(card.name) + sxT("1tK8K-Pp2fusvhxAE4WTSozAtaf") + String(dropped) + sxT("afTRaCuzjYYGD3XK")));
                api?.showStage();
            }
            catch (error) {
                note.textContent = errorText(error);
                start.disabled = false;
                start.textContent = sxT("GutXkP0y");
            }
        });
        return [
            picker.node,
            h('span', { class: 'sx-label', text: sxT("KT5m8kxkA5CT8w") }), ...rows,
            extra,
            h('p', { class: 'sx-note', text: (sxT("WihqM-n4hn4") + String(name) + sxT("xiDri4-3i2gnFbuhQzDZWW9DWtsp9VCcj_GA04")) }),
            note, start,
        ];
    });
}
