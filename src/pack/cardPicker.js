import { sxT } from "../textTable.js?v=0.61.2";
import { N as h, R as icon } from "./idle.js?v=0.61.2";
const FIRST = 12;
function cardPicker({ cards, selected = [], multiple = false, currentAvatar = '', onChange, none = '' }) {
    let chosen = selected.filter(avatar => (none && avatar === '') || cards.some(card => card.avatar === avatar));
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
        const block = (avatar, label, sub) => {
            const chip = h('button', { type: 'button', class: 'sx-lib-chip', attrs: { 'aria-pressed': String(chosen.includes(avatar)) } }, label, sub ? h('small', { text: sub }) : null);
            chip.addEventListener('click', () => toggle(avatar));
            return chip;
        };
        const chips = shown.map(card => block(card.avatar, card.name, card.avatar === currentAvatar ? sxT("nGiv-eupw-U") : ''));
        if (none)
            chips.unshift(block('', none, ''));
        if (!shown.length)
            chips.push(h('p', { class: 'sx-note', text: cards.length ? sxT("8vXbjy19l1VNvJATVv8N87FZqVf") : sxT("91jiNof0lMjq7pcKLOxU37FZqVf") }));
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
export { cardPicker as c };
