import { sxT } from "../textTable.js?v=0.15.0";
import { h, icon } from "../shared/dom.js?v=0.15.0";
const FIRST = 12;
export function cardPicker({ cards, selected = [], multiple = false, currentAvatar = '', onChange }) {
    let chosen = selected.filter(avatar => cards.some(card => card.avatar === avatar));
    let query = '';
    let all = cards.length <= FIRST;
    const search = h('input', { type: 'search', maxLength: 40, placeholder: sxT("VE5nS3W4"), attrs: { 'aria-label': sxT("VE5nS3W4") } });
    const list = h('div', { class: 'sx-lib-chips sx-card-picks', attrs: { role: 'group', 'aria-label': sxT("C1xSB1oP") } });
    function toggle(avatar) {
        if (multiple)
            chosen = chosen.includes(avatar) ? chosen.filter(item => item !== avatar) : [...chosen, avatar];
        else
            chosen = [avatar];
        paint();
        onChange?.([...chosen]);
    }
    function paint() {
        const hit = query ? cards.filter(card => card.name.toLowerCase().includes(query)) : cards;
        const shown = all || query ? hit : hit.filter((card, index) => index < FIRST || chosen.includes(card.avatar));
        const chips = shown.map(card => {
            const chip = h('button', { type: 'button', class: 'sx-lib-chip', attrs: { 'aria-pressed': String(chosen.includes(card.avatar)) } }, card.name, card.avatar === currentAvatar ? h('small', { text: sxT("nGiv-eupw-U") }) : null);
            chip.addEventListener('click', () => toggle(card.avatar));
            return chip;
        });
        if (!shown.length)
            chips.push(h('p', { class: 'sx-note', text: sxT("8vXbjy19l1VNvJATVv8N87FZqVf") }));
        if (shown.length < hit.length) {
            const more = h('button', { type: 'button', class: 'sx-lib-chip sx-card-more', text: (sxT("2uKINlla") + String(hit.length) + sxT("v_uuXw")) });
            more.addEventListener('click', () => { all = true; paint(); });
            chips.push(more);
        }
        list.replaceChildren(...chips);
    }
    search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); paint(); });
    paint();
    return {
        node: h('div', { class: 'sx-card-picker' }, cards.length > 8 ? h('label', { class: 'sx-lib-search' }, icon('search', 18), search) : null, list),
        get value() { return [...chosen]; },
    };
}
