import { sxT } from "../textTable.js?v=0.22.1";
import { h } from "../shared/dom.js?v=0.22.1";
import { openSheet } from "../panel/sheet.js?v=0.22.1";
import { errorText } from "../shared/text.js?v=0.22.1";
import { listCharacters, currentCardAvatar } from "../host/characters.js?v=0.22.1";
import { linkedCards, setLinkedCards } from "../host/personaLinks.js?v=0.22.1";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.22.1";
import { cardPicker } from "./cardPicker.js?v=0.22.1";
export function linkMessage(name, cards, { added, removed, taken }) {
    const label = avatar => (sxT("XOk") + String(cards.find(card => card.avatar === avatar)?.name || avatar) + sxT("Xqk"));
    const parts = [];
    if (added.length)
        parts.push((sxT("c1NTEEBi") + String(added.map(label).join(''))));
    if (removed.length)
        parts.push((sxT("XzWQpFBi") + String(removed.map(label).join(''))));
    const moved = [...new Set(taken.filter(item => item.from).map(item => ("" + String(label(item.card)) + sxT("6KRLW_790fk4qw") + String(item.from) + sxT("vBP_OYJwaEY4kFeIQHuC7y"))))];
    return parts.length ? (sxT("XOk") + String(name) + sxT("Xqk") + String(parts.join(sxT("X67"))) + sxT("4Kk") + String(moved.join(sxT("sF7"))) + String(moved.length ? sxT("4Kk") : '')) : '';
}
export function openLinkSheet(persona, { onDone }) {
    const name = persona.name || sxT("WEHjZbW4");
    openSheet((sxT("XOk") + String(name) + sxT("c54udbi1sYRpDMBo")), close => {
        const cards = listCharacters();
        if (!cards.length)
            return [h('p', { class: 'sx-note', text: sxT("91jiNof0lMjq7pcKLOxU37FZqVf") })];
        const picker = cardPicker({ cards, selected: linkedCards(persona.id), multiple: true, currentAvatar: currentCardAvatar() });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("1eM0Tw") });
        save.addEventListener('click', async () => {
            save.disabled = true;
            try {
                const result = await setLinkedCards(persona.id, picker.value);
                await refreshPersonaList();
                close();
                onDone(linkMessage(name, cards, result));
            }
            catch (error) {
                note.textContent = errorText(error);
                save.disabled = false;
            }
        });
        return [h('p', { class: 'sx-note', text: (sxT("LiLIzETTdIWoN-2aeUdCCOKF1CCdLU7J8Hchuz0319vvm4") + String(name) + sxT("PFuU8I")) }), picker.node, note, save];
    });
}
