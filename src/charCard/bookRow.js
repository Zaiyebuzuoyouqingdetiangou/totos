import { sxT } from "../textTable.js?v=0.39.0";
import { h, icon } from "../shared/dom.js?v=0.39.0";
import { listBooks, namesInBook } from "./bookSave.js?v=0.39.0";
import { bookPicker } from "./bookPicker.js?v=0.39.0";
export function bookRow({ onChange }) {
    let books = null;
    let book = '';
    let known = new Set();
    const name = h('b', { text: sxT("LnCZ-lT--n07DgxR") });
    const where = h('small', { hidden: true });
    const button = h('button', { type: 'button', class: 'sx-own-pick sx-book-pick', attrs: { 'aria-expanded': 'false', 'aria-label': sxT("4RUcW2g33fKeuy") } }, icon('book', 20), h('span', null, name, where), icon('down', 18));
    const host = h('div', { hidden: true });
    const show = open => { host.hidden = !open; button.setAttribute('aria-expanded', String(open)); };
    function paint() {
        const item = books?.find(entry => entry.name === book);
        name.textContent = item ? item.name : books?.length ? sxT("ujX4u7espNNdkxoA") : books ? sxT("9leMNkLCSQl106d_8MIcrQgn") : sxT("LnCZ-lT--n07DgxR");
        where.textContent = item?.where || '';
        where.hidden = !item?.where;
    }
    async function pick(value) {
        book = value;
        known = new Set();
        paint();
        onChange();
        const names = await namesInBook(value).catch(() => new Set());
        if (book !== value)
            return;
        known = names;
        onChange();
    }
    button.addEventListener('click', () => {
        if (!books?.length)
            return;
        if (!host.firstChild)
            host.append(bookPicker({ books, selected: book, onChange: value => { show(false); pick(value); } }).node);
        show(host.hidden);
    });
    listBooks().catch(() => []).then(list => {
        books = list;
        const mine = list.find(item => item.where);
        if (mine)
            pick(mine.name);
        else {
            paint();
            if (list.length)
                button.click();
        }
    });
    return {
        nodes: [button, host],
        get book() { return book; },
        get known() { return known; },
        get loaded() { return !!books; },
        get empty() { return !!books && !books.length; },
        open() { if (books?.length && host.hidden)
            button.click(); },
    };
}
