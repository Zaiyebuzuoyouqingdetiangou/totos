import { sxT } from "../textTable.js?v=0.31.1";
import { h, icon } from "../shared/dom.js?v=0.31.1";
const PAGE = 10;
const SWIPE = 48;
export const greetingBody = item => (item.title ? item.text.split('\n').filter(line => line.trim()).slice(1).join('\n') : item.text).trim();
const body = greetingBody;
const oneLine = item => `${item.title ? `${item.title} · ` : ''}${body(item).replace(/\s+/g, ' ').slice(0, 80)}`;
function onSwipe(target, run) {
    let start = null;
    target.addEventListener('pointerdown', event => { if (event.pointerType !== 'mouse')
        start = { x: event.clientX, y: event.clientY }; });
    target.addEventListener('pointercancel', () => { start = null; });
    target.addEventListener('pointerup', event => {
        if (!start)
            return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        start = null;
        if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5)
            run(dx < 0 ? 1 : -1);
    });
}
export function greetingPicker({ list, index = null, current = null, onChange = () => { }, onMode = () => { } }) {
    let pos = Math.max(0, list.findIndex(item => item.index === index));
    let mode = 'read';
    let group = Math.floor(pos / PAGE);
    const node = h('div', { class: 'sx-op-pick' });
    const using = item => (item.index === current ? h('span', { class: 'sx-op-tag', text: sxT("yFiIZgDR") }) : null);
    function go(next) {
        pos = (next + list.length) % list.length;
        group = Math.floor(pos / PAGE);
        setMode('read');
        onChange(list[pos].index);
    }
    function setMode(next) {
        mode = next;
        paint();
        onMode(mode);
    }
    function readView() {
        const item = list[pos];
        const many = list.length > 1;
        const arrow = (name, label, step) => {
            const button = h('button', { type: 'button', class: 'sx-op-arrow', disabled: !many, attrs: { 'aria-label': label } }, icon(name, 18));
            button.addEventListener('click', () => go(pos + step));
            return button;
        };
        const text = h('p', { class: 'sx-op-text', text: body(item) || item.text });
        if (many)
            onSwipe(text, step => go(pos + step));
        return [
            h('div', { class: 'sx-op-nav' }, arrow('back', sxT("e5BQE1o1"), -1), h('div', { class: 'sx-op-count' }, h('small', { text: (sxT("Ap2uaI") + String(pos + 1) + sxT("27fCZq_He_Ifzw") + String(list.length) + sxT("v_cczw")) }, using(item)), item.title ? h('b', { text: item.title }) : null), arrow('right', sxT("e-BQE1o1"), 1)),
            text,
        ];
    }
    function listView() {
        const groups = Math.ceil(list.length / PAGE);
        const back = h('button', { type: 'button', class: 'sx-op-back' }, icon('back', 16), sxT("1h7r4w"));
        back.addEventListener('click', () => setMode('read'));
        const chips = groups > 1 ? h('div', { class: 'sx-op-groups' }, Array.from({ length: groups }, (_, at) => {
            const chip = h('button', { type: 'button', class: 'sx-op-chip', text: `${at * PAGE + 1}–${Math.min(list.length, (at + 1) * PAGE)}`, attrs: { 'aria-pressed': String(at === group) } });
            chip.addEventListener('click', () => { group = at; paint(); });
            return chip;
        })) : null;
        const rows = list.slice(group * PAGE, group * PAGE + PAGE).map((item, offset) => {
            const at = group * PAGE + offset;
            const row = h('button', { type: 'button', class: 'sx-op-row', attrs: { 'aria-current': at === pos ? 'true' : null } }, h('small', { text: (sxT("Ap2uaI") + String(at + 1) + sxT("v_cczw")) }, using(item)), h('span', { text: oneLine(item) }));
            row.addEventListener('click', () => go(at));
            return row;
        });
        const turn = (text, step) => {
            const button = h('button', { type: 'button', class: 'sx-btn', text, disabled: group + step < 0 || group + step >= groups });
            button.addEventListener('click', () => { group += step; paint(); });
            return button;
        };
        return [
            h('div', { class: 'sx-op-listhead' }, back, h('b', { text: sxT("ujX4u4usUHA8y2_V") }), h('small', { text: (sxT("8HiuaI") + String(list.length) + sxT("v_cczw")) })),
            chips,
            h('div', { class: 'sx-op-rows' }, rows),
            groups > 1 ? h('div', { class: 'sx-op-pager' }, turn(sxT("mLfxZPYp0_nFaI"), -1), turn(sxT("pRE2-jZv_H9Drw"), 1)) : null,
        ];
    }
    function paint() {
        node.dataset.mode = mode;
        node.replaceChildren(...(mode === 'read' ? readView() : listView()).filter(Boolean));
        const chip = node.querySelector('.sx-op-chip[aria-pressed="true"]');
        if (chip)
            chip.parentElement.scrollLeft = Math.max(0, chip.offsetLeft - chip.parentElement.offsetLeft - 24);
    }
    paint();
    return {
        node,
        index: () => list[pos].index,
        setCurrent(index) { current = index; paint(); },
        showList: () => { group = Math.floor(pos / PAGE); setMode('list'); },
        random() {
            if (list.length < 2)
                return;
            let next = pos;
            while (next === pos)
                next = Math.floor(Math.random() * list.length);
            go(next);
        },
    };
}
