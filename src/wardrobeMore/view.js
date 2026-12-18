import { sxT } from "../textTable.js?v=0.50.0";
import { h, icon } from "../shared/dom.js?v=0.50.0";
import { writeSupplement, undoSupplement } from "../chatBall/supplementWrite.js?v=0.50.0";
const editing = new Set();
const lines = text => String(text || '').split('\n').map(line => line.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean);
export function groupCard(item, refresh) {
    const { group } = item;
    const where = h('small', { class: 'sx-chat-where', text: `${item.into ? sxT("fZb3Vw") : sxT("nn47dVpk4UC")} · ${item.where}` });
    const keys = h('p', { class: 'sx-as-meta sx-chat-keyline', text: (sxT("S1DkSjg9") + String(group.keys.join(sxT("4qk"))) + sxT("sUboMrRGiBk")) });
    if (editing.has(item.id) && item.status === 'proposed')
        return editor(item, where, keys, refresh);
    editing.delete(item.id);
    const card = h('div', { class: 'sx-as-card' }, where, h('div', { class: 'sx-chat-diff sx-chat-lines', dataset: { kind: 'add' } }, ...group.items.map(text => h('ins', { class: 'sx-chat-add', text }))), keys);
    if (item.status === 'proposed') {
        const own = h('button', { type: 'button', class: 'sx-btn', text: sxT("o1Kpps2K"), disabled: !!item.busy });
        own.addEventListener('click', () => { editing.add(item.id); refresh(); });
        const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), disabled: !!item.busy });
        write.addEventListener('click', () => writeSupplement(item.id));
        card.append(h('div', { class: 'sx-btn-row' }, own, write));
    }
    else if (item.status === 'written') {
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
        undo.addEventListener('click', () => undoSupplement(item.id));
        card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("MSO5Jfb3pBk") }), undo));
    }
    else
        card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
    if (item.error)
        card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
    return card;
}
function editor(item, where, keys, refresh) {
    const area = h('textarea', { class: 'sx-field sx-as-edit', value: item.group.items.join('\n'), rows: 4, attrs: { 'aria-label': sxT("0Oc6JAxh6u6hDKJIwkUiFoqkp9gMw4") } });
    const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("0zMjkzBi") });
    const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
    const fit = () => { area.style.height = 'auto'; area.style.height = `${Math.min(260, area.scrollHeight + 2)}px`; };
    const check = () => { save.disabled = !lines(area.value).length; };
    area.addEventListener('input', () => { fit(); check(); });
    save.addEventListener('click', () => {
        const next = lines(area.value);
        if (!next.length)
            return;
        item.group = { ...item.group, items: next };
        item.edited = true;
        editing.delete(item.id);
        refresh();
    });
    cancel.addEventListener('click', () => { editing.delete(item.id); refresh(); });
    check();
    requestAnimationFrame(() => { fit(); area.focus(); });
    return h('div', { class: 'sx-as-card' }, where, h('small', { class: 'sx-as-meta sx-chat-keyline', text: sxT("rHdxIlpkYWI") }), area, keys, h('div', { class: 'sx-btn-row' }, cancel, save));
}
