import { sxT } from "../textTable.js?v=0.42.0";
import { h } from "../shared/dom.js?v=0.42.0";
import { listPersonas } from "../host/personas.js?v=0.42.0";
export function createPageSearch({ repaint, alive }) {
    let word = '';
    let found = new Map();
    let done = null;
    let ticket = 0;
    async function run(personas, query) {
        const next = String(query || '').trim();
        const mine = ++ticket;
        if (next !== word)
            done = null;
        word = next;
        if (!next) {
            found = new Map();
            repaint();
            return;
        }
        const { searchPersonas } = await import("./gather.js?v=0.42.0");
        const list = await searchPersonas(personas, next);
        if (mine !== ticket || !alive())
            return;
        found = new Map(list.map(item => [item.persona.id, item]));
        repaint();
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
            if (!items.length && !done)
                return null;
            const total = items.reduce((sum, item) => sum + item.count, 0);
            const go = items.length ? h('button', { type: 'button', class: 'sx-btn sx-find-all', text: sxT("ceOvu8rw4vv") }) : null;
            go?.addEventListener('click', async () => {
                const { openReplaceSheet, doneLine } = await import("./replaceSheet.js?v=0.42.0");
                openReplaceSheet(items, word, {
                    onDone(result) {
                        const query = word;
                        done = doneLine(result, query, message => { done = h('p', { class: 'sx-note', attrs: { role: 'status' }, text: message }); run(listPersonas(), query); });
                        run(listPersonas(), query);
                    },
                });
            });
            return h('section', { class: 'sx-card sx-find-sum' }, items.length ? h('span', null, sxT("7iFPaSnyMQZoKgYq"), h('b', { text: String(items.length) }), sxT("27fJGGl3JXQzqw"), h('b', { text: String(total) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))) : null, go, done);
        },
        async open(id) {
            const { openSearchRead } = await import("./readSheet.js?v=0.42.0");
            await openSearchRead(id, { query: word });
        },
    };
}
