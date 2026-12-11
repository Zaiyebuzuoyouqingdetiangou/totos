import { sxT } from "../textTable.js?v=0.35.0";
import { h } from "../shared/dom.js?v=0.35.0";
import { openSheet } from "../panel/sheet.js?v=0.35.0";
import { getSettings, saveSettings } from "../settings.js?v=0.35.0";
import { planCard } from "./save.js?v=0.35.0";
import { cardForm } from "./cardForm.js?v=0.35.0";
import { bookForm } from "./bookForm.js?v=0.35.0";
const WHERE = Object.freeze([['card', sxT("LTZtfdmWeXFFJI"), sxT("ifNdZTcHXanIz5eoXT9")], ['book', sxT("GwY1_R9gPgODzpikT1w"), sxT("04P1_gwnCgx9XZ2XGuf")]]);
export function openCardSheet(output, say) {
    const settings = getSettings();
    const plan = planCard(output);
    openSheet(sxT("_uh5zXT1"), close => {
        const shared = { name: plan.name || '' };
        const host = h('div', { class: 'sx-save-form' });
        let where = settings.cardSave.where === 'book' ? 'book' : 'card';
        const done = message => { settings.cardSave.where = where; saveSettings(); close(); say(message, 'ok'); };
        const choices = WHERE.map(([value, title, hint]) => {
            const button = h('button', { type: 'button', class: 'sx-quiz-option' }, h('b', { text: title }), h('span', { text: hint }));
            button.addEventListener('click', () => { if (where !== value) {
                where = value;
                paint();
            } });
            return { value, button };
        });
        function paint() {
            for (const { value, button } of choices)
                button.setAttribute('aria-pressed', String(value === where));
            host.replaceChildren(...(where === 'book' ? bookForm : cardForm)({ output, plan, shared, settings, done }).filter(Boolean));
        }
        paint();
        return [
            h('span', { class: 'sx-label', text: sxT("_uikSZ_4") }),
            h('div', { class: 'sx-quiz-options', attrs: { role: 'group', 'aria-label': sxT("_uikSZ_4") } }, choices.map(item => item.button)),
            host,
        ];
    });
}
