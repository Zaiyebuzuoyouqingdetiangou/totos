import { sxT } from "../textTable.js?v=0.68.0";
import { L as h, O as icon, X as currentPersona, u as listPersonas, a5 as readFacts, a4 as personaSummary, ar as tagsOf, r as readPersona, e as errorText, o as readWorldBook, N as isMachineEntry, w as worldBookNames } from "./idle.js?v=0.68.0";
import { o as openSheet, W as readPersonaIn, x as fillList, X as readEntriesIn } from "./panel.js?v=0.68.0";
import { a as currentGroup, i as characterByAvatar, d as currentCharacter, c as characterBookNames } from "./chat.js?v=0.68.0";
import { personaRow } from "../guided/pickers.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./ball.js?v=0.68.0";
const USED = sxT("em5Iiwu2Dn0WkEiV");
const preview = text => text.replace(/^\s*#+\s*/gm, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);
function searchBox(placeholder, onInput) {
    const input = h('input', { type: 'search', placeholder, attrs: { 'aria-label': placeholder } });
    let timer = 0;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(onInput, 140); });
    return { node: h('label', { class: 'sx-lib-search' }, icon('search', 18), input), query: () => input.value.trim().toLowerCase() };
}
const empty = text => h('p', { class: 'sx-note', text });
async function cardBooks() {
    const group = currentGroup();
    const cards = group ? await Promise.all(group.members.map(characterByAvatar)) : [await currentCharacter()];
    const names = [];
    for (const card of cards.filter(Boolean))
        for (const { name } of await characterBookNames(card, { chat: !group }))
            if (!names.includes(name))
                names.push(name);
    return names;
}
function openReadSheet(onRead) {
    let alive = true;
    openSheet(sxT("ZlpB-lpkg_k"), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'alert' } });
        const page = h('div', { class: 'sx-rd-page' });
        const done = read => { close(); onRead(read); };
        async function personaTab() {
            const now = (await currentPersona())?.id || '';
            const all = listPersonas().filter(persona => String(persona.description || '').trim()).sort((a, b) => Number(b.id === now) - Number(a.id === now));
            if (!alive || tab !== 'persona')
                return;
            if (!all.length) {
                page.replaceChildren(empty(sxT("7IyB-DU0-j39-oB3AcGoGd8ha3TzIPCcj_GA04")));
                return;
            }
            const facts = readFacts();
            const list = h('div', { class: 'sx-gd-list sx-rd-list' });
            const words = persona => [persona.name, persona.title, personaSummary(persona.id, persona.description), ...tagsOf(persona.id)].join(' ').toLowerCase();
            const pick = async (persona, row) => {
                note.textContent = '';
                row.disabled = true;
                try {
                    done(await readPersonaIn(await readPersona(persona.id)));
                }
                catch (error) {
                    row.disabled = false;
                    note.textContent = errorText(error, sxT("m-HlfMc-2wEliWLbyWPACq6uKD2F_4"));
                }
            };
            const search = searchBox(sxT("VkUGpRpLvxnbHXej6a8ckcln"), paint);
            function paint() {
                const query = search.query();
                const shown = query ? all.filter(persona => words(persona).includes(query)) : all;
                fillList(list, shown, persona => personaRow(persona, { onPick: pick, facts, tag: persona.id === now ? sxT("yFiIZgDR") : '' }), { step: 40 });
                if (!shown.length)
                    list.append(empty(sxT("ooCSW2AASdfBqw")));
            }
            paint();
            page.replaceChildren(search.node, list);
        }
        let used = null;
        async function loreTab(book = '') {
            used ??= await cardBooks();
            const name = book || used[0] || '';
            if (!alive || tab !== 'lore')
                return;
            if (!name) {
                bookList();
                return;
            }
            const entries = (await readWorldBook(name))?.filter(entry => entry.content.trim() && !isMachineEntry(entry.title));
            if (!alive || tab !== 'lore')
                return;
            const swap = h('button', { type: 'button', class: 'sx-as-link', text: sxT("yESQEV01"), on: { click: () => bookList() } });
            const head = h('div', { class: 'sx-rd-book' }, h('b', { text: name }), h('span', { text: used.includes(name) ? USED : '' }), swap);
            if (!entries?.length) {
                page.replaceChildren(head, empty(entries ? sxT("0ON9wLU0-j39-oB3AcGoGeynskozINyDRKCA04") : sxT("sTAyj5Pp2fusvx5SCqJmOmEAqVf")));
                return;
            }
            const picked = new Set();
            const list = h('div', { class: 'sx-gd-list sx-rd-list' });
            const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
            const count = () => { go.textContent = picked.size ? (sxT("yEM1_Gk6P_KnSb2XxlG") + String(picked.size) + sxT("IhVnV3yH")) : sxT("LMJxzMT1"); go.disabled = !picked.size; };
            go.addEventListener('click', () => done(readEntriesIn(name, entries.filter(entry => picked.has(entry)))));
            const search = searchBox(sxT("-6gnVHdW"), paint);
            function paint() {
                const query = search.query();
                const shown = query ? entries.filter(entry => `${entry.title}\n${entry.content}`.toLowerCase().includes(query)) : entries;
                fillList(list, shown, entry => {
                    const box = h('input', { type: 'checkbox', checked: picked.has(entry) });
                    box.addEventListener('change', () => {
                        if (box.checked)
                            picked.add(entry);
                        else
                            picked.delete(entry);
                        count();
                    });
                    return h('label', { class: 'sx-check sx-rd-entry' }, box, h('span', { class: 'sx-gd-row-text' }, h('b', null, entry.title, entry.enabled ? null : h('em', { text: sxT("5uDI1qLM") })), h('small', { text: preview(entry.content) })));
                });
                if (!shown.length)
                    list.append(empty(sxT("ooCSW2AASdfBqw")));
            }
            paint();
            count();
            page.replaceChildren(head, search.node, list, go);
        }
        function bookList() {
            const names = worldBookNames();
            const all = [...used.filter(name => names.includes(name)), ...names.filter(name => !used.includes(name))];
            if (!all.length) {
                page.replaceChildren(empty(sxT("91jiNof0lMjq7pcKg6AT8mK0qVf")));
                return;
            }
            const list = h('div', { class: 'sx-gd-list sx-rd-list' });
            const search = searchBox(sxT("Tns2n1tXqBk"), paint);
            function paint() {
                const query = search.query();
                const shown = query ? all.filter(name => name.toLowerCase().includes(query)) : all;
                fillList(list, shown, name => h('button', { type: 'button', class: 'sx-gd-row', on: { click: () => run(() => loreTab(name)) } }, h('span', { class: 'sx-gd-row-text' }, h('b', { text: name }), used.includes(name) ? h('small', { text: USED }) : null), icon('right', 16)));
                if (!shown.length)
                    list.append(empty(sxT("ooCSW2AASdfBqw")));
            }
            paint();
            page.replaceChildren(search.node, list);
        }
        const run = task => {
            note.textContent = '';
            task().catch(error => {
                if (alive)
                    note.textContent = errorText(error, sxT("m-HlfMc-2wEliWLbyWPACq6uKD2F_4"));
            });
        };
        let tab = 'persona';
        const tabs = [['persona', sxT("OswWCvOkVTf"), personaTab], ['lore', sxT("F5A71XBi"), loreTab]].map(([key, text, open]) => {
            const button = h('button', { type: 'button', text });
            const show = () => {
                tab = key;
                for (const other of tabs)
                    other.button.setAttribute('aria-pressed', String(other.key === key));
                page.replaceChildren();
                run(() => open());
            };
            button.addEventListener('click', show);
            return { key, button, show };
        });
        tabs[0].show();
        return [h('div', { class: 'sx-seg' }, tabs.map(item => item.button)), page, note];
    }, { onClose() { alive = false; } });
}
export { openReadSheet };
