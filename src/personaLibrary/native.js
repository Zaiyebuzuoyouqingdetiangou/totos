import { sxT } from "../textTable.js?v=0.13.2";
import { h, icon } from "../shared/dom.js?v=0.13.2";
import { getContext } from "../host/context.js?v=0.13.2";
import { listPersonas } from "../host/personas.js?v=0.13.2";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.13.2";
import { nativeEnabled, toggleCollapsed, isCollapsed, compareGroups, UNGROUPED, UNGROUPED_LABEL } from "./groups.js?v=0.13.2";
import { hookFilter, unhookFilter, groupMap, activeGroup, setActiveGroup, searching } from "./nativeFilter.js?v=0.13.2";
import { personaSummary } from "./summary.js?v=0.13.2";
import { startCurrentTop, stopCurrentTop } from "./nativeCurrent.js?v=0.13.2";
const ROW = ':scope > .avatar-container[data-avatar-id]';
let block = null;
let observer = null;
let chips = null;
let grouped = false;
let typing = 0;
function chip(label, count, value) {
    const node = h('button', { type: 'button', class: 'sx-native-chip', text: `${label} ${count}`, attrs: { 'aria-pressed': String(activeGroup() === value) } });
    node.addEventListener('click', () => { setActiveGroup(value); refreshPersonaList(); });
    return node;
}
function paintChips(sizes, total) {
    if (!chips?.isConnected) {
        chips = h('div', { class: 'sx-native sx-native-chips', attrs: { role: 'group', 'aria-label': sxT("HYfi8gR9nFk") } });
        block.before(chips);
    }
    const names = [...sizes.keys()].sort(compareGroups);
    chips.hidden = names.length < 2;
    chips.replaceChildren(chip(sxT("uZJLyI"), total, null), ...names.map(name => chip(name || UNGROUPED_LABEL, sizes.get(name), name)));
}
function header(name, count, open) {
    const node = h('button', { type: 'button', class: 'sx-native sx-native-head', attrs: { 'aria-expanded': String(open) } }, icon(open ? 'down' : 'right', 16), h('span', { text: name || UNGROUPED_LABEL }), h('small', { text: String(count) }));
    node.addEventListener('click', event => { event.stopPropagation(); toggleCollapsed(name); refreshPersonaList(); });
    return node;
}
function setSummary(row, text) {
    const holder = row.querySelector('.character_select_container') || row;
    let line = holder.querySelector(':scope > .sx-native-summary');
    if (!line) {
        line = h('div', { class: 'sx-native-summary' });
        const description = holder.querySelector(':scope > .ch_description');
        if (description)
            description.after(line);
        else
            holder.append(line);
    }
    line.textContent = text || block.getAttribute('no_desc_text') || '';
    line.classList.toggle('text_muted', !text);
}
function decorate() {
    if (!block)
        return;
    const personas = new Map(listPersonas().map(persona => [persona.id, persona]));
    const map = groupMap();
    const sizes = new Map();
    for (const name of map.values())
        sizes.set(name, (sizes.get(name) || 0) + 1);
    if (grouped && activeGroup() !== null && !sizes.has(activeGroup())) {
        setActiveGroup(null);
        refreshPersonaList();
        return;
    }
    for (const old of block.querySelectorAll(':scope > .sx-native-head'))
        old.remove();
    const rows = [...block.querySelectorAll(ROW)];
    for (const row of rows) {
        row.classList.remove('sx-native-folded');
        const persona = personas.get(row.getAttribute('data-avatar-id'));
        setSummary(row, persona ? personaSummary(persona.id, persona.description) : '');
    }
    if (grouped) {
        paintChips(sizes, personas.size);
        const order = rows.map(row => map.get(row.getAttribute('data-avatar-id')) ?? UNGROUPED);
        const tidy = order.every((name, index) => index === 0 || name === order[index - 1] || !order.slice(0, index).includes(name));
        const single = activeGroup() !== null;
        if (tidy && sizes.size > 1) {
            rows.forEach((row, index) => {
                if (index > 0 && order[index] === order[index - 1])
                    return;
                const folded = !single && !searching() && isCollapsed(order[index]);
                row.before(header(order[index], sizes.get(order[index]) || 0, !folded));
                if (folded)
                    row.classList.add('sx-native-folded');
            });
        }
    }
    observer?.takeRecords();
}
function onDescriptionInput() {
    clearTimeout(typing);
    typing = setTimeout(() => {
        const row = block?.querySelector(':scope > .avatar-container.selected[data-avatar-id]');
        const field = document.getElementById('persona_description');
        if (row && field) {
            setSummary(row, personaSummary(row.getAttribute('data-avatar-id'), field.value));
            observer?.takeRecords();
        }
    }, 600);
}
function listen(method) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.PERSONA_UPDATED;
    if (type)
        try {
            ctx.eventSource?.[method]?.(type, decorate);
        }
        catch { }
}
export async function startNative() {
    if (block || !nativeEnabled())
        return;
    const target = document.getElementById('user_avatar_block');
    if (!target)
        return;
    block = target;
    grouped = await hookFilter();
    block.classList.add('sx-native-on');
    observer = new MutationObserver(decorate);
    observer.observe(block, { childList: true });
    document.getElementById('persona_description')?.addEventListener('input', onDescriptionInput);
    listen('on');
    startCurrentTop();
    if (!await refreshPersonaList())
        decorate();
}
export async function stopNative() {
    if (!block)
        return;
    observer?.disconnect();
    observer = null;
    clearTimeout(typing);
    document.getElementById('persona_description')?.removeEventListener('input', onDescriptionInput);
    listen('removeListener');
    unhookFilter();
    stopCurrentTop();
    chips?.remove();
    chips = null;
    for (const node of block.querySelectorAll('.sx-native-head, .sx-native-summary'))
        node.remove();
    for (const row of block.querySelectorAll('.sx-native-folded'))
        row.classList.remove('sx-native-folded');
    block.classList.remove('sx-native-on');
    block = null;
    grouped = false;
    await refreshPersonaList();
}
