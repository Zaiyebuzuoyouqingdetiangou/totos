import { sxT } from "../textTable.js?v=0.43.0";
import { h } from "../shared/dom.js?v=0.43.0";
import { listPersonas } from "../host/personas.js?v=0.43.0";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.43.0";
export function createNativeSearch(block, { cardScope, mount }) {
    const input = document.getElementById('persona_search_bar');
    const bar = h('div', { class: 'sx-native sx-native-find', hidden: true, attrs: { role: 'region', 'aria-label': sxT("6JkMMYNgcfw") } });
    mount(bar);
    let word = '';
    let found = new Map();
    let done = null;
    let card = null;
    let timer = 0;
    let ticket = 0;
    function rows() { return [...block.querySelectorAll(':scope > .avatar-container[data-avatar-id]')]; }
    function paintRow(row) {
        const line = row.querySelector(':scope .sx-native-summary');
        const item = word && found.get(row.getAttribute('data-avatar-id'));
        if (!line)
            return;
        if (!item) {
            if (line.dataset.sxFind) {
                delete line.dataset.sxFind;
                line.textContent = line.dataset.sxPlain || '';
            }
            return;
        }
        if (!line.dataset.sxFind)
            line.dataset.sxPlain = line.textContent;
        line.dataset.sxFind = 'true';
        line.replaceChildren(item.first.before, h('mark', { class: 'sx-native sx-native-mark', text: item.first.hit }), item.first.after, h('b', { class: 'sx-native sx-native-findn', text: (" " + String(item.count) + sxT("v_uSTy")) }));
    }
    function paintBar() {
        const items = [...found.values()];
        bar.hidden = !word || (!items.length && !done && !card);
        if (bar.hidden) {
            bar.replaceChildren();
            return;
        }
        const total = items.reduce((sum, item) => sum + item.count, 0);
        const go = items.length ? h('button', { type: 'button', class: 'sx-native-pickbtn', text: sxT("ceOvu8rw4vv") }) : null;
        go?.addEventListener('click', async () => {
            const query = word;
            const { openReplaceSheet, doneLine } = await import("./replaceSheet.js?v=0.43.0");
            openReplaceSheet(items, query, {
                only: cardScope(),
                async onDone(result) {
                    done = doneLine(result, query, async (message) => { done = h('span', { class: 'sx-native-findmsg', attrs: { role: 'status' }, text: message }); await refreshPersonaList(); run(); });
                    await refreshPersonaList();
                    run();
                },
            });
        });
        bar.replaceChildren(...[
            items.length ? h('span', { class: 'sx-native-findsum' }, sxT("7iFPaSnyMQZoKgYq"), h('b', { text: String(items.length) }), sxT("27fJGGl3JXQzqw"), h('b', { text: String(total) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))) : null,
            go, done, cardLine()
        ].filter(Boolean));
    }
    function cardLine() {
        if (!card)
            return null;
        const query = word;
        const look = h('button', { type: 'button', class: 'sx-native-pickbtn', text: sxT("stTjtw") });
        look.addEventListener('click', async () => {
            const { openCardRead } = await import("./cardRead.js?v=0.43.0");
            await openCardRead({ query, onClose: run });
        });
        return h('span', { class: 'sx-native-findcard' }, h('span', null, (sxT("KP1LiKE3hn4") + String(card.character.name || sxT("WEHjZbW4")) + sxT("pl-5cLX3mEkfzw")), h('b', { text: String(card.count) }), (sxT("IhDvkrg9") + String(query) + sxT("Xqk"))), look);
    }
    async function run() {
        const next = String(input?.value || '').trim();
        const mine = ++ticket;
        if (next !== word)
            done = null;
        word = next;
        if (!next) {
            found = new Map();
            card = null;
        }
        else {
            const { searchPersonas, searchCard } = await import("./gather.js?v=0.43.0");
            const list = await searchPersonas(listPersonas(), next);
            const inCard = await searchCard(next).catch(() => null);
            if (mine !== ticket)
                return;
            found = new Map(list.map(item => [item.persona.id, item]));
            card = inCard;
        }
        for (const row of rows())
            paintRow(row);
        paintBar();
    }
    const onInput = () => { clearTimeout(timer); timer = setTimeout(run, 300); };
    input?.addEventListener('input', onInput);
    if (input?.value.trim())
        run();
    return {
        paintRow,
        stop() {
            clearTimeout(timer);
            ticket += 1;
            input?.removeEventListener('input', onInput);
            for (const row of rows()) {
                word = '';
                paintRow(row);
            }
            bar.remove();
        },
    };
}
