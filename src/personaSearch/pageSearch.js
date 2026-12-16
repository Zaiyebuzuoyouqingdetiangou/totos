import { sxT } from "../textTable.js?v=0.43.0";
import { h } from "../shared/dom.js?v=0.43.0";
import { listPersonas } from "../host/personas.js?v=0.43.0";
export function createPageSearch({ repaint, alive }) {
    let word = '';
    let found = new Map();
    let done = null;
    let card = null;
    let ticket = 0;
    async function run(personas, query) {
        const next = String(query || '').trim();
        const mine = ++ticket;
        if (next !== word)
            done = null;
        word = next;
        if (!next) {
            found = new Map();
            card = null;
            repaint();
            return;
        }
        const { searchPersonas, searchCard } = await import("./gather.js?v=0.43.0");
        const list = await searchPersonas(personas, next);
        const inCard = await searchCard(next).catch(() => null);
        if (mine !== ticket || !alive())
            return;
        found = new Map(list.map(item => [item.persona.id, item]));
        card = inCard;
        repaint();
    }
    function cardSummary() {
        if (!word || !card)
            return null;
        const look = h('button', { type: 'button', class: 'sx-btn sx-find-card', text: sxT("stTjtw") });
        const query = word;
        look.addEventListener('click', async () => {
            const { openCardRead } = await import("./cardRead.js?v=0.43.0");
            await openCardRead({ query, onClose: () => run(listPersonas(), query) });
        });
        return h('section', { class: 'sx-card sx-find-sum' }, h('span', null, (sxT("KP1LiKE3hn4") + String(card.character.name || sxT("WEHjZbW4")) + sxT("pl-5cLX3mEkfzw")), h('b', { text: String(card.count) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))), look);
    }
    return {
        run,
        has: id => !!word && found.has(id),
        line(id) {
            const item = word && found.get(id);
            if (!item)
                return null;
            return h('span', { class: 'sx-lib-sub sx-find-snip' }, item.first.before, h('mark', { class: 'sx-find-mark', text: item.first.hit }), item.first.after);
        },
        count: id => found.get(id)?.count || 0,
        summary(shown) {
            if (!word)
                return null;
            const ids = new Set(shown.map(persona => persona.id));
            const items = [...found.values()].filter(item => ids.has(item.persona.id));
            const cardLine = cardSummary();
            if (!items.length && !done)
                return cardLine;
            const total = items.reduce((sum, item) => sum + item.count, 0);
            const go = items.length ? h('button', { type: 'button', class: 'sx-btn sx-find-all', text: sxT("ceOvu8rw4vv") }) : null;
            go?.addEventListener('click', async () => {
                const { openReplaceSheet, doneLine } = await import("./replaceSheet.js?v=0.43.0");
                openReplaceSheet(items, word, {
                    onDone(result) {
                        const query = word;
                        done = doneLine(result, query, message => { done = h('p', { class: 'sx-note', attrs: { role: 'status' }, text: message }); run(listPersonas(), query); });
                        run(listPersonas(), query);
                    },
                });
            });
            return [h('section', { class: 'sx-card sx-find-sum' }, items.length ? h('span', null, sxT("7iFPaSnyMQZoKgYq"), h('b', { text: String(items.length) }), sxT("27fJGGl3JXQzqw"), h('b', { text: String(total) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))) : null, go, done), cardLine];
        },
        async open(id) {
            const { openSearchRead } = await import("./readSheet.js?v=0.43.0");
            const query = word;
            await openSearchRead(id, { query, onClose: () => run(listPersonas(), query) });
        },
    };
}
