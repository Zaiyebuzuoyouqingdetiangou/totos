import { sxT } from "../textTable.js?v=0.68.0";
import { L as h, e as errorText } from "./idle.js?v=0.68.0";
import { o as openSheet } from "./panel.js?v=0.68.0";
import { s as sharedWith, a as splitBook } from "./copy.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./write.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
const together = new Set();
async function checkShared(personaId, book) {
    if (!book || together.has(`${personaId}|${book}`))
        return book;
    const others = await sharedWith(personaId, book);
    if (!others.length)
        return book;
    return new Promise(resolve => {
        let answer = null;
        openSheet(sxT("XhO61jVGqAG6slU1Bnm1HljjG8SsQj5l"), close => {
            const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
            const names = others.slice(0, 3).map(name => (sxT("XOk") + String(name) + sxT("Xqk"))).join(sxT("4qk")) + (others.length > 3 ? (sxT("IhVqygla") + String(others.length) + sxT("v_uaP4")) : '');
            const split = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("snlUALzXW9xfcMoNYTjxYUA4") });
            const same = h('button', { type: 'button', class: 'sx-btn', text: sxT("LeXrmEjC3rAp2lBWAL-yWy") });
            const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), on: { click: close } });
            same.addEventListener('click', () => { together.add(`${personaId}|${book}`); answer = book; close(); });
            split.addEventListener('click', async () => {
                split.disabled = same.disabled = cancel.disabled = true;
                split.textContent = sxT("AetTdWJFOQ4");
                try {
                    answer = await splitBook(personaId, book);
                    close();
                }
                catch (error) {
                    note.textContent = errorText(error);
                    split.disabled = same.disabled = cancel.disabled = false;
                    split.textContent = sxT("snlUALzXW9xfcMoNYTjxYUA4");
                }
            });
            return [
                h('p', { class: 'sx-note sx-confirm-note', text: (sxT("4Y-GgqRkhn4") + String(book) + sxT("sUbUJeEQQFC") + String(names) + sxT("Ikw83vf6aSMIVF3aPsJrmPk9DZ1mt-nM1IClAaQyEjXwGdY0nWP3U5rgKtpZ4LgCDrOug0ohLFKBAWEpNhJMuZtGN9BXV7HQqc0YqnAYFidUaHc4r_TVyqOWhsVAMOXE-vzPs4")) }),
                note, h('div', { class: 'sx-shared-btns' }, split, same, cancel),
            ];
        }, { onClose: () => resolve(answer) });
    });
}
export { checkShared };
