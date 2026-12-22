import { sxT } from "../textTable.js?v=0.58.0";
import { h, icon, replace } from "../shared/dom.js?v=0.58.0";
import { openSheet } from "../panel/sheet.js?v=0.58.0";
import { readCurrentBooks } from "../reference/currentCard.js?v=0.58.0";
import { cleanName, looksLikePerson } from "../relationship/people.js?v=0.58.0";
export async function loreCandidates(keep = () => true) {
    const info = await readCurrentBooks();
    if (!info.available)
        return { available: false, reason: info.reason, list: [] };
    const list = info.card?.text ? [{ name: info.card.name, book: '', uid: '', card: info.card.avatar, likely: true }] : [];
    for (const book of info.books) {
        const seen = new Set();
        for (const entry of book.entries) {
            const name = cleanName(entry.title);
            if (entry.enabled === false || !name || seen.has(name) || !String(entry.content || '').trim() || !keep(entry.content))
                continue;
            seen.add(name);
            list.push({ name, book: book.name, uid: String(entry.uid), likely: looksLikePerson(entry) });
        }
    }
    if (!list.length)
        return { available: false, reason: sxT("hDB26SUT6ni37vPHhj3Veu9_7m4ds8YdJOdCB-MMKz-Fx2kG"), list };
    return { available: true, reason: '', list };
}
export async function loreText({ book, uid, card = '' }) {
    const info = await readCurrentBooks();
    if (card) {
        if (info.card?.avatar === card && info.card.text)
            return info.card.text;
        throw new Error(info.available ? sxT("1HMkIbNVYM3s3gJGv_aI-Rblpu6Q2688ZLfw7AszPpqev1vGd8v") : info.reason);
    }
    const entry = info.books.find(item => item.name === book)?.entries.find(item => String(item.uid) === String(uid));
    const text = String(entry?.content || '').trim();
    if (!text)
        throw new Error(info.available ? (sxT("4Y-GgqRkhn4") + String(book) + sxT("1tywQJgbW51wYaCJWEA-CiK0qVf")) : info.reason);
    return text;
}
export function pickLorePerson({ list, current = null, onPick }) {
    openSheet(sxT("ERjttWcHqgqIz5TXj1w"), close => {
        const likely = list.filter(item => item.likely);
        const books = [...new Set(list.map(item => item.book))];
        const state = { query: '', filter: likely.length ? 'likely' : 'all' };
        const search = h('input', { type: 'search', placeholder: sxT("-60rZwNA"), attrs: { 'aria-label': sxT("-60rZwNA") } });
        const filters = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
        const cloud = h('div', { class: 'sx-pick-cloud', attrs: { role: 'group', 'aria-label': sxT("6SJGuAn4DBk") } });
        const isCurrent = item => current && item.book === current.book && item.uid === String(current.uid) && (item.card || '') === (current.card || '');
        function paint() {
            const options = [['likely', sxT("DiaunK67pF8"), likely.length], ['all', sxT("uZJLyI"), list.length], ...(books.filter(Boolean).length > 1 ? books.filter(Boolean).map(book => [`book:${book}`, book, list.filter(item => item.book === book).length]) : [])];
            replace(filters, options.filter(([key, , count]) => key === 'all' || count > 0).map(([key, label, count]) => h('button', {
                type: 'button', class: 'sx-lib-chip', text: `${label} ${count}`, attrs: { 'aria-pressed': String(state.filter === key) },
                on: { click: () => { state.filter = key; paint(); } },
            })));
            const query = state.query.trim().toLowerCase();
            const shown = list.filter(item => {
                if (query)
                    return item.name.toLowerCase().includes(query);
                if (state.filter === 'likely')
                    return item.likely || isCurrent(item);
                if (state.filter.startsWith('book:'))
                    return item.book === state.filter.slice(5);
                return true;
            });
            replace(cloud, shown.length ? shown.map(item => h('button', {
                type: 'button', class: 'sx-lib-chip sx-pick', attrs: { 'aria-pressed': String(!!isCurrent(item)), title: item.card ? sxT("C1xSB1oP") : item.book },
                on: { click: () => { close(); onPick(item); } },
            }, isCurrent(item) ? icon('check', 14) : null, h('span', { text: item.name }), item.card ? h('small', { class: 'sx-pick-tag', text: sxT("C1xSB1oP") }) : null)) : h('p', { class: 'sx-note', text: sxT("gYVZVstD3AREULbQTmZZO4") }));
        }
        let timer = 0;
        search.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => { state.query = search.value; paint(); }, 140);
        });
        paint();
        return [h('label', { class: 'sx-lib-search' }, icon('search', 18), search), filters, cloud, h('p', { class: 'sx-note', text: sxT("IovGBU7mt9EnSiuahmG") })];
    });
}
