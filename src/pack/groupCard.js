import { sxT } from "../textTable.js?v=0.67.2";
import { o as readWorldBook, N as isMachineEntry, L as h, O as icon } from "./idle.js?v=0.67.2";
import { e as getSettings, g as getContext, d as saveDraft } from "./boot.js?v=0.67.2";
import { a as currentGroup, i as characterByAvatar, c as characterBookNames, e as characterFields } from "./chat.js?v=0.67.2";
import { B as skippedEntriesOf, D as loadBooks, E as MAX_ENTRIES, F as toEntries, G as packBooks, H as MAX_SOURCES, o as openSheet, I as bookRow } from "./panel.js?v=0.67.2";
import "./ball.js?v=0.67.2";
const MOST_MEMBERS = 5;
const offList = groupId => { const map = getSettings().reference.skippedMembers; return Array.isArray(map?.[groupId]) ? map[groupId] : []; };
function bookInfo(book, skippedBooks) {
    const live = book.entries.filter(entry => entry.enabled);
    const skipped = new Set(skippedEntriesOf(book.name));
    return { name: book.name, origin: book.origin, raw: book.entries, skipped, count: live.length, used: !skippedBooks.includes(book.name),
        usedCount: live.filter(entry => !skipped.has(String(entry.uid))).length, entries: live.map(entry => ({ uid: String(entry.uid), title: entry.title, constant: entry.constant })) };
}
async function readGroupReferences(empty) {
    const group = currentGroup();
    if (!group)
        return empty(sxT("m-eQfMc-PqF1y-jknowyFhz-HQuF_4"));
    const reference = getSettings().reference;
    const skippedBooks = Array.isArray(reference.skippedBooks) ? reference.skippedBooks : [];
    const off = offList(group.id);
    const members = [];
    for (const avatar of group.members) {
        const character = await characterByAvatar(avatar);
        if (!character)
            continue;
        const wanted = !off.includes(avatar);
        const used = wanted && members.filter(member => member.used).length < MOST_MEMBERS;
        const names = await characterBookNames(character, { chat: false });
        members.push({ avatar, name: characterFields(character).name || sxT("mS2VdDdj6nGyPoqX"), character, used, over: wanted && !used, bookCount: names.length });
    }
    if (!members.length)
        return empty(sxT("81eOorIi2jqAj3pZSuPhSnT-2jODVw7WdgbAbVU3"));
    const sources = [];
    const books = [];
    for (const member of members.filter(item => item.used)) {
        sources.push({ kind: 'character', name: member.name, fileName: member.avatar, entries: [], warnings: [], character: characterFields(member.character) });
        for (const book of await loadBooks(member.character, { chat: false }))
            if (!books.some(item => item.name === book.name))
                books.push(bookInfo(book, skippedBooks));
    }
    const chatBook = String(getContext()?.chatMetadata?.world_info || '').trim();
    if (chatBook && !books.some(item => item.name === chatBook)) {
        const entries = (await readWorldBook(chatBook))?.filter(entry => !isMachineEntry(entry.title));
        if (entries)
            books.push(bookInfo({ name: chatBook, origin: sxT("CFvqYXG7MaRDzpikT1w"), entries: entries.slice(0, MAX_ENTRIES) }, skippedBooks));
    }
    const wanted = books.filter(book => book.used && book.usedCount).map(book => ({ name: book.name, entries: toEntries(book.raw, book.skipped) }));
    sources.push(...packBooks(wanted, MAX_SOURCES - sources.length, ("" + String(group.name) + sxT("9GB2n1tXqBk"))));
    return {
        available: true, reason: '', charName: group.name, cardKey: `group:${group.id}`, sources,
        books: books.map(({ raw, skipped, ...book }) => book),
        group: { id: group.id, name: group.name, used: members.filter(member => member.used).length, members: members.map(({ character, ...member }) => member) },
    };
}
function openMember(member, onChange) {
    openSheet(member.name, () => {
        const list = h('div', { class: 'sx-card' }, h('p', { class: 'sx-empty', text: sxT("6JSv-GLEOQ4") }));
        async function paint() {
            const character = await characterByAvatar(member.avatar);
            const reference = getSettings().reference;
            const skippedBooks = Array.isArray(reference.skippedBooks) ? reference.skippedBooks : [];
            const books = character ? (await loadBooks(character, { chat: false })).map(book => bookInfo(book, skippedBooks)) : [];
            list.replaceChildren(...(books.length ? books.map(book => bookRow(book, () => { onChange(); paint(); })) : [h('p', { class: 'sx-empty', text: sxT("sTAUZkh9tEZns75Gg6AT8mK0qVf") })]));
        }
        paint();
        return [list];
    });
}
function groupRows(info, paint) {
    const settings = getSettings();
    const { group } = info;
    const on = settings.reference.enabled;
    const toggle = h('input', { type: 'checkbox', checked: on, attrs: { 'aria-label': sxT("4hI0vnTTs9xDWRpQU4TqStm3") } });
    toggle.addEventListener('change', () => { settings.reference.enabled = toggle.checked; saveDraft('reference'); paint(); });
    const head = h('label', { class: 'sx-ref' }, h('span', { class: 'sx-ref-avatar', text: sxT("nb7"), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-ref-text' }, h('span', { text: sxT("4hI0vnTTs9xDWRpQU4TqStm3") }), h('small', { text: on ? ("" + String(group.name) + " \u00B7 " + String(group.members.length) + sxT("P6P8EcpX9rvTXPt_2PhJ64") + String(group.used) + sxT("v_uaP4")) : group.name })), h('span', { class: 'sx-switch' }, toggle, h('span')));
    if (!on)
        return [head];
    const full = group.used >= MOST_MEMBERS;
    const rows = group.members.map(member => {
        const box = h('input', { type: 'checkbox', checked: member.used, disabled: !member.used && full });
        box.addEventListener('change', () => {
            const map = settings.reference.skippedMembers && typeof settings.reference.skippedMembers === 'object' ? settings.reference.skippedMembers : {};
            const off = new Set(Array.isArray(map[group.id]) ? map[group.id] : []);
            if (box.checked)
                off.delete(member.avatar);
            else
                off.add(member.avatar);
            settings.reference.skippedMembers = { ...map, [group.id]: [...off] };
            saveDraft('reference');
            paint();
        });
        const more = h('button', { type: 'button', class: 'sx-check-more', disabled: !member.bookCount, attrs: { 'aria-label': ("" + String(member.name) + sxT("QeyM40IR9DbDzpikT1w")) } }, h('span', { text: member.bookCount ? (sxT("72LdvGh9nHtlcZSLg6AT8mK0taf") + String(member.bookCount) + sxT("v_uozw")) : sxT("C1xSB1oP") }), member.bookCount ? icon('right', 14) : null);
        more.addEventListener('click', () => openMember(member, paint));
        return h('div', { class: 'sx-check' }, h('label', null, box, h('span', { text: member.name })), more);
    });
    const note = group.members.some(member => member.over) || (full && group.members.length > MOST_MEMBERS)
        ? h('p', { class: 'sx-note sx-ref-note', text: (sxT("CGZRlLisSYaJPVYq") + String(MOST_MEMBERS) + sxT("BnFdClSrc11dB1e8XzVGlmgKCtWScY6Gftv")) }) : null;
    return [head, ...rows, note];
}
export { MOST_MEMBERS, groupRows, readGroupReferences };
