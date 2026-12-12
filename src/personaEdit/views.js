import { sxT } from "../textTable.js?v=0.37.0";
import { h, icon } from "../shared/dom.js?v=0.37.0";
import { formatCount } from "../shared/text.js?v=0.37.0";
import { partsOf, replaceBody } from "./parts.js?v=0.37.0";
const count = text => ("" + String(formatCount(String(text || '').length)) + sxT("v_cnTw"));
function topOf(textarea, offset) {
    const style = getComputedStyle(textarea);
    const mirror = h('div', { text: textarea.value.slice(0, offset) });
    Object.assign(mirror.style, { position: 'absolute', visibility: 'hidden', left: '-9999px', top: '0', boxSizing: 'border-box', width: `${textarea.clientWidth}px`,
        padding: style.padding, font: style.font, lineHeight: style.lineHeight, letterSpacing: style.letterSpacing, whiteSpace: 'pre-wrap', overflowWrap: 'break-word' });
    const mark = h('span', { text: '​' });
    mirror.append(mark);
    (textarea.closest('dialog') || document.body).append(mirror);
    const top = mark.offsetTop - (parseFloat(style.paddingTop) || 0);
    mirror.remove();
    return Math.max(0, top);
}
export function wholeView(draft, onEdit) {
    const text = h('textarea', { class: 'sx-field sx-pe-text', value: draft.description, spellcheck: false, attrs: { 'aria-label': sxT("HYfi8Hrb9WU") } });
    const size = h('span');
    const jumpHost = h('div', { class: 'sx-lib-chips', hidden: true, attrs: { role: 'group', 'aria-label': sxT("sU8X-Fl5D-uBFy") } });
    const jump = h('button', { type: 'button', class: 'sx-own-pick', attrs: { 'aria-expanded': 'false' } }, h('span', { text: sxT("sU8X-Fl5D-uBFy") }), icon('down', 18));
    const show = open => { jumpHost.hidden = !open; jump.setAttribute('aria-expanded', String(open)); };
    const titled = () => partsOf(text.value).filter(part => part.title);
    function paint() {
        size.textContent = count(text.value);
        jump.hidden = titled().length < 2;
        if (jump.hidden)
            show(false);
    }
    jump.addEventListener('click', () => {
        if (jumpHost.hidden) {
            jumpHost.replaceChildren(...titled().map(part => {
                const chip = h('button', { type: 'button', class: 'sx-lib-chip', text: part.title });
                chip.addEventListener('click', () => { show(false); text.scrollTop = topOf(text, part.from); });
                return chip;
            }));
        }
        show(jumpHost.hidden);
    });
    text.addEventListener('input', () => { draft.description = text.value; paint(); onEdit(); });
    paint();
    const moved = draft.moved.length ? h('span', { text: (sxT("O_SqVgla") + String(draft.moved.length) + sxT("NfCWSWrizyW5XqSfY6epjEni1wRURvaTWPMKeYhD7H4pRw")) }) : null;
    return [jump, jumpHost, text, h('div', { class: 'sx-pe-foot' }, size, moved)];
}
export function partsView(draft, onEdit) {
    const host = h('div', { class: 'sx-pe-parts' });
    function row(title, body, inBook, open) {
        const node = h('button', { type: 'button', class: 'sx-pe-row' }, h('span', { text: title || sxT("A8Zsk9120UORPmEResHyWy") }), inBook ? h('em', { text: sxT("F5A71XBi") }) : null, h('small', { text: count(body) }), icon('right', 18));
        node.addEventListener('click', open);
        return node;
    }
    function list() {
        const parts = partsOf(draft.description);
        const rows = [
            ...parts.map(part => row(part.title, part.body, false, () => {
                const base = draft.description;
                one(part.title || sxT("A8Zsk9120UORPmEResHyWy"), part.body, false, value => { draft.description = replaceBody(base, part, value); });
            })),
            ...draft.moved.map(section => row(section.title, section.body, true, () => one(section.title, section.body, true, value => { section.body = value.trim(); }))),
        ];
        host.replaceChildren(rows.length ? h('div', { class: 'sx-pe-list' }, rows) : h('p', { class: 'sx-note', text: sxT("o0mq1Rc-jQfp7qbDDVgFUHaWqNPGSaEv03eaxLINKoBJ0Se2QwPfUy") }));
    }
    function one(title, body, inBook, write) {
        const text = h('textarea', { class: 'sx-field sx-pe-text', value: body, spellcheck: false, attrs: { 'aria-label': title } });
        const size = h('span', { text: count(body) });
        const back = h('button', { type: 'button', class: 'sx-pe-back', attrs: { 'aria-label': (sxT("HC4CiUYWYdnvKZeLOk_eWXEP2Lsjzy") + String(title) + sxT("Tz7")) } }, icon('back', 18), h('span', { text: title }), inBook ? h('em', { text: sxT("F5A71XBi") }) : null);
        back.addEventListener('click', list);
        text.addEventListener('input', () => { write(text.value); size.textContent = count(text.value); onEdit(); });
        host.replaceChildren(back, text, h('div', { class: 'sx-pe-foot' }, size));
    }
    list();
    return [host];
}
