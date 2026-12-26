import { sxT } from "../textTable.js?v=0.68.0";
import { w as worldBookNames, L as h, e as errorText } from "./idle.js?v=0.68.0";
import { o as openSheet } from "./panel.js?v=0.68.0";
import { C as CHAR_MARK, o as ownedBy, r as refreshBookPage, b as bookRow } from "./bookRow.js?v=0.68.0";
import { bC as SECTION_FIELDS, bD as npcEntry, a8 as writeMarkedEntries } from "./chat.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./charTarget.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
import "./write.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
function npcItems(npcs) {
    const byName = new Map();
    for (const npc of npcs)
        if (npc?.name)
            byName.set(npc.name, npc);
    return [...byName].map(([name, npc]) => ({ title: name, keys: [name], content: npcEntry(npc), fields: { ...SECTION_FIELDS, constant: false } }));
}
async function saveNpcs({ npcs, book }) {
    const bookName = String(book || '').trim();
    if (!bookName)
        throw new Error(sxT("68XZNmOXfv--2aRiIVhZO4"));
    if (!worldBookNames().includes(bookName))
        throw new Error((sxT("4Y-GgqRkhn4") + String(bookName) + sxT("xiDICc70kaUtwroIeuL9-eUDHWqH3CmcOw8A04")));
    const items = npcItems(npcs);
    if (!items.length)
        throw new Error(sxT("684vSapXPoLRVQqJlVhZO4"));
    const names = items.map(item => item.title);
    await writeMarkedEntries(bookName, CHAR_MARK, items, { keepOthers: true, drop: title => names.some(who => ownedBy(title, who)) });
    refreshBookPage(bookName);
    return (sxT("a_4TDVla") + String(names.length) + sxT("k_fA5AzXebdtufolB4vjY_Bl") + String(bookName) + sxT("PFu9Hw") + String(names.join(sxT("4qk"))) + sxT("4Kk"));
}
function openNpcSheet(npcs, say) {
    openSheet(sxT("COHG82g33fKeuy"), close => {
        const names = npcItems(npcs).map(item => item.title);
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const people = h('div', { class: 'sx-chips', attrs: { role: 'list', 'aria-label': sxT("Um3JJZjdohE0kdWA") } });
        const had = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const row = bookRow({ onChange: paint });
        function paint() {
            note.textContent = '';
            const old = names.filter(name => row.known.has(name));
            people.replaceChildren(...names.map(name => h('span', { class: 'sx-chip', dataset: { kind: old.includes(name) ? 'core' : 'rest' }, text: name, attrs: { role: 'listitem' } })));
            had.textContent = old.length ? (sxT("eR94le-y8A0n2qjIOR6YG_E0cj8H-I") + String(old.map(name => (sxT("XOk") + String(name) + sxT("Xqk"))).join('')) + sxT("voZGETJdMvkIT4ORsPhZO4")) : '';
        }
        paint();
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: (sxT("Sp7hdlT--n07D3G_") + String(names.length) + sxT("IhDWEjyH")) });
        confirm.addEventListener('click', async () => {
            note.textContent = '';
            if (row.empty) {
                note.textContent = sxT("YrnLxUj7Ed3MMPtqTfVALjzsg9dsj-NyESdOD_zNO3pNQgkCd8v");
                return;
            }
            if (!row.book) {
                note.textContent = sxT("68XZNmOXfv--2aRiIVhZO4");
                row.open();
                return;
            }
            confirm.disabled = true;
            try {
                const message = await saveNpcs({ npcs, book: row.book });
                close();
                say(message, 'ok');
            }
            catch (error) {
                note.textContent = errorText(error, sxT("ooue-uw98uGBqw"));
                confirm.disabled = false;
            }
        });
        return [
            h('span', { class: 'sx-label', text: sxT("4RUcW2g33fKeuy") }), ...row.nodes,
            h('span', { class: 'sx-label', text: sxT("Um3JJZjdohE0kdWA") }), people, had,
            h('p', { class: 'sx-note', text: sxT("WazcUfNKdJglQkvF3Aje7rvfltoxAmtkdMq_copeVblwDWR3ZB9eebuR9oAGGwmPXgNH07U3TDGKCI") }),
            note, confirm,
        ];
    });
}
export { openNpcSheet };
