import { sxT } from "../textTable.js?v=0.35.0";
import { h, icon } from "../shared/dom.js?v=0.35.0";
import { parseNpcs, npcField } from "../prompt/core/lib/npcFormat.js?v=0.35.0";
export function renderNpcList(output, onChange) {
    const people = parseNpcs(output);
    const off = new Set();
    const ready = npc => npc.complete && !!npc.name;
    const chosen = () => people.filter((npc, index) => ready(npc) && !off.has(index));
    const cards = people.map((npc, index) => {
        const box = h('input', { type: 'checkbox', checked: ready(npc), disabled: !ready(npc), attrs: { 'aria-label': (sxT("oZ228I") + String(npc.name || sxT("Fp9EdPzWzcf")) + sxT("Xqk")) } });
        box.addEventListener('change', () => { if (box.checked)
            off.delete(index);
        else
            off.add(index); onChange(chosen().length); });
        const body = h('div', { class: 'sx-npc-body', hidden: true }, npc.fields.map(field => h('p', null, field.label ? h('b', { text: ("" + String(field.label) + sxT("sE7")) }) : null, field.text)));
        const open = h('button', { type: 'button', class: 'sx-npc-open', attrs: { 'aria-expanded': 'false' } }, h('span', { class: 'sx-npc-name' }, h('b', null, npc.name || sxT("Fp9EdPzWzcf"), npc.complete ? null : h('em', { text: sxT("4z7OSz0A") })), h('small', { text: npcField(npc, sxT("ZNY99JEpXC4")) })), icon('down', 18));
        const card = h('div', { class: 'sx-npc', dataset: { open: 'false' } }, h('div', { class: 'sx-npc-head' }, h('label', { class: 'sx-check sx-npc-check' }, box), open), body);
        const toggle = show => { body.hidden = !show; card.dataset.open = String(show); open.setAttribute('aria-expanded', String(show)); };
        open.addEventListener('click', () => toggle(body.hidden));
        return card;
    });
    onChange(chosen().length);
    const unfinished = people.some(npc => !npc.complete);
    if (!cards.length)
        return { node: h('pre', { class: 'sx-stream', text: output }), chosen, unfinished };
    return { node: h('div', { class: 'sx-npc-list' }, cards), chosen, unfinished };
}
