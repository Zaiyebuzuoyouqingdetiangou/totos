import { sxT } from "../textTable.js?v=0.35.0";
import { h, icon } from "../shared/dom.js?v=0.35.0";
const FIRST = 12;
export function bookPicker({ books, selected = '', onChange }) {
    let chosen = selected;
    let query = '';
    let all = books.length <= FIRST;
    const search = h('input', { type: 'search', maxLength: 40, placeholder: sxT("VE5dEjW4"), attrs: { 'aria-label': sxT("VE5dEjW4") } });
    const list = h('div', { class: 'sx-lib-chips sx-card-picks', attrs: { role: 'group', 'aria-label': sxT("F5A71XBi") } });
    function paint() {
        const hit = query ? books.filter(book => book.name.toLowerCase().includes(query)) : books;
        const shown = all || query ? hit : hit.filter((book, index) => index < FIRST || book.name === chosen);
        const chips = shown.map(book => {
            const chip = h('button', { type: 'button', class: 'sx-lib-chip', attrs: { 'aria-pressed': String(book.name === chosen), title: book.name } }, book.name, book.where ? h('small', { text: book.where.startsWith(sxT("1VeBn1oDo59")) ? sxT("vCwJGgaHU_TQwy") : sxT("1Ve7FRE3pF8") }) : null);
            chip.addEventListener('click', () => { chosen = book.name; paint(); onChange(book.name); });
            return chip;
        });
        if (!shown.length)
            chips.push(h('p', { class: 'sx-note', text: sxT("6b6k1SXj9wqOsb9jSh4z36LyfHlQBgLo") }));
        if (shown.length < hit.length) {
            const more = h('button', { type: 'button', class: 'sx-lib-chip sx-card-more', text: (sxT("2uKINlla") + String(hit.length) + sxT("v_uozw")) });
            more.addEventListener('click', () => { all = true; paint(); });
            chips.push(more);
        }
        list.replaceChildren(...chips);
    }
    search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); paint(); });
    paint();
    return { node: h('div', { class: 'sx-card-picker' }, books.length > 8 ? h('label', { class: 'sx-lib-search' }, icon('search', 18), search) : null, list) };
}
