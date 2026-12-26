import { sxT } from "../textTable.js?v=0.68.0";
import { L as h, a1 as refreshPersonaList, e as errorText } from "./idle.js?v=0.68.0";
import { o as openSheet } from "./panel.js?v=0.68.0";
import { Q as listCharacters, b as currentCardAvatar } from "./chat.js?v=0.68.0";
import { linkedCards, setLinkedCards } from "./personaLinks.js?v=0.68.0";
import { c as cardPicker } from "./cardPicker.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./ball.js?v=0.68.0";
function linkMessage(name, cards, { added, removed, taken }) {
    const label = avatar => (sxT("XOk") + String(cards.find(card => card.avatar === avatar)?.name || avatar) + sxT("Xqk"));
    const parts = [];
    if (added.length)
        parts.push((sxT("c1NTEEBi") + String(added.map(label).join(''))));
    if (removed.length)
        parts.push((sxT("XzWQpFBi") + String(removed.map(label).join(''))));
    const moved = [...new Set(taken.filter(item => item.from).map(item => ("" + String(label(item.card)) + sxT("6KRLW_790fk4qw") + String(item.from) + sxT("vBP_OYJwaEY4kFeIQHuC7y"))))];
    return parts.length ? (sxT("XOk") + String(name) + sxT("Xqk") + String(parts.join(sxT("X67"))) + sxT("4Kk") + String(moved.join(sxT("sF7"))) + String(moved.length ? sxT("4Kk") : '')) : '';
}
function openLinkSheet(persona, { onDone }) {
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
export { linkMessage, openLinkSheet };
