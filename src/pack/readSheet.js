import { sxT } from "../textTable.js?v=0.63.0";
import { N as h, R as icon, r as readPersona } from "./idle.js?v=0.63.0";
import { o as openSheet, y as renderReading } from "./panel.js?v=0.63.0";
import { j as errorText } from "./chat.js?v=0.63.0";
import { partsOf } from "./gather.js?v=0.63.0";
import { h as hitsIn } from "./find.js?v=0.63.0";
import { replaceOne, replaceParts } from "./apply3.js?v=0.63.0";
import { doneLine } from "./replaceSheet.js?v=0.63.0";
import "./boot.js?v=0.63.0";
import "./ball.js?v=0.63.0";
import "./helper.js?v=0.63.0";
function renderPart(part, word, marks) {
    let nth = 0;
    const lines = part.text.split('\n').map(line => {
        const row = h('div', { class: 'sx-find-line', dataset: { head: String(/^\s*#{1,6}\s/.test(line) || new RegExp(sxT("pYlgqGE3YCPh9zc2KLBHWCVRy4diccKBv-pbqb9b"), "").test(line)) } });
        let last = 0;
        for (const at of word ? hitsIn(line, word) : []) {
            row.append(line.slice(last, at));
            const mark = h('mark', { class: 'sx-find-mark', text: line.slice(at, at + word.length) });
            marks.push({ mark, part, nth: nth++ });
            row.append(mark);
            last = at + word.length;
        }
        row.append(line.slice(last) || (last ? '' : ' '));
        return row;
    });
    return h('section', { class: 'sx-find-part' }, h('h4', { text: part.title }), lines);
}
function openFindSheet({ title, query = '', load, pretty = null, top = null, tail = null, onClose, onChanged }) {
    openSheet(title, () => {
        const find = h('input', { class: 'sx-field', type: 'search', value: query, attrs: { placeholder: sxT("QhaHzY3XtdtPXvW_8aSdYy"), 'aria-label': sxT("QhaHzY3XtdtPXvW_8aSdYy") } });
        const where = h('span', { class: 'sx-find-where', attrs: { 'aria-live': 'polite' } });
        const up = h('button', { type: 'button', class: 'sx-btn sx-find-nav', attrs: { 'aria-label': sxT("e5BQEjsz") } }, icon('up', 18));
        const down = h('button', { type: 'button', class: 'sx-btn sx-find-nav', attrs: { 'aria-label': sxT("e-BQEjsz") } }, icon('down', 18));
        const to = h('input', { class: 'sx-field', type: 'text', attrs: { placeholder: sxT("yES8DVAm"), 'aria-label': sxT("C8odv4") } });
        const one = h('button', { type: 'button', class: 'sx-btn', text: sxT("6tJEJgpkJ-9") });
        const all = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
        const swap = h('div', { class: 'sx-find-swap' }, to, one, all);
        const status = h('div', { class: 'sx-find-status' });
        const body = h('div', { class: 'sx-find-body' });
        let parts = [];
        let marks = [];
        let at = 0;
        let timer = 0;
        function focus(index, scroll = true) {
            if (!marks.length)
                return;
            at = (index + marks.length) % marks.length;
            marks.forEach((item, i) => item.mark.classList.toggle('sx-find-now', i === at));
            where.textContent = `${at + 1}/${marks.length}`;
            if (scroll)
                marks[at].mark.scrollIntoView({ block: 'center' });
        }
        function paint() {
            const word = find.value.trim();
            marks = [];
            const plain = !word ? pretty?.() : null;
            if (plain) {
                body.replaceChildren(plain);
                where.textContent = '';
            }
            else if (!word) {
                body.replaceChildren(...(parts.length ? parts.map(part => renderPart(part, '', marks)) : [h('p', { class: 'sx-note', text: sxT("kz2tsuQ6M9tUzSb7hmG") })]));
                where.textContent = '';
            }
            else {
                const shown = parts.filter(part => hitsIn(part.text, word).length);
                body.replaceChildren(...(shown.length ? shown.map(part => renderPart(part, word, marks)) : [h('p', { class: 'sx-note', text: (sxT("FpgiWmp9hn4") + String(word) + sxT("PFuU8I")) })]));
                where.textContent = marks.length ? '' : '0/0';
            }
            swap.hidden = !marks.length;
            up.disabled = down.disabled = marks.length < 2;
            all.textContent = (sxT("2u1eD3mH") + String(marks.length) + sxT("Tz7"));
            if (marks.length)
                focus(Math.min(at, marks.length - 1), false);
        }
        async function reload() {
            parts = await load();
            paint();
        }
        const say = node => status.replaceChildren(node);
        async function run(task) {
            one.disabled = all.disabled = true;
            try {
                const word = find.value.trim();
                const result = await task(word);
                if (result.count)
                    onChanged?.();
                await reload();
                status.replaceChildren(doneLine({ ...result, to: to.value, skipped: result.skipped || 0 }, word, async (message) => { await reload(); status.replaceChildren(h('p', { class: 'sx-note', attrs: { role: 'status' }, text: message })); }));
            }
            catch (error) {
                status.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' }, text: errorText(error) }));
            }
            one.disabled = all.disabled = false;
        }
        up.addEventListener('click', () => focus(at - 1));
        down.addEventListener('click', () => focus(at + 1));
        one.addEventListener('click', () => {
            const item = marks[at];
            if (item)
                run(word => replaceOne(item.part, word, to.value, item.nth));
        });
        all.addEventListener('click', () => run(word => replaceParts(parts, word, to.value)));
        find.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => { at = 0; status.replaceChildren(); paint(); }, 200); });
        find.addEventListener('keydown', event => {
            if (event.key === 'Enter') {
                event.preventDefault();
                focus(at + (event.shiftKey ? -1 : 1));
            }
        });
        reload().then(() => {
            if (marks.length)
                focus(0);
        });
        return [h('div', { class: 'sx-find-top' }, ...(top ? top(reload, say) : []), h('div', { class: 'sx-find-bar' }, find, where, up, down, tail ? tail(reload) : null), swap, status), body];
    }, { onClose });
}
async function openSearchRead(id, { query = '', onClose } = {}) {
    let persona = await readPersona(id);
    if (!persona)
        return;
    openFindSheet({
        title: persona.name || sxT("ei94Dw"),
        query,
        onClose,
        async load() { persona = await readPersona(id) || persona; return partsOf(persona); },
        pretty: () => (persona.description?.trim() ? renderReading(persona.description) : h('p', { class: 'sx-note', text: sxT("sTAD53VpBX9kUX5S7fKq66egqVf") })),
        tail(reload) {
            const button = h('button', { type: 'button', class: 'sx-btn sx-find-hist', text: sxT("9NJLdMJ7xfC") });
            button.addEventListener('click', async () => {
                const { openHistory } = await import("./sheet9.js?v=0.63.0");
                openHistory(persona, { onRestored: () => { reload(); onClose?.(); } });
            });
            return button;
        },
    });
}
export { openFindSheet, openSearchRead };
