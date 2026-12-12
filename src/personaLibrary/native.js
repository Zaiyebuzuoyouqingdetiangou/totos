import { sxT } from "../textTable.js?v=0.36.0";
import { h } from "../shared/dom.js?v=0.36.0";
import { getContext } from "../host/context.js?v=0.36.0";
import { listPersonas } from "../host/personas.js?v=0.36.0";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.36.0";
import { nativeEnabled, viewBy, setViewBy, tagSizes, currentCardName, UNGROUPED, UNGROUPED_LABEL, UNTAGGED_LABEL } from "./groups.js?v=0.36.0";
import { hookFilter, unhookFilter, groupMap, cardMap, groupSizes, activeGroup, setActiveGroup, scopedCard } from "./nativeFilter.js?v=0.36.0";
import { createScopeSwitch } from "./nativeScope.js?v=0.36.0";
import { personaSummary } from "./summary.js?v=0.36.0";
import { startCurrentTop, stopCurrentTop, paintCurrent } from "./nativeCurrent.js?v=0.36.0";
import { createGroupPicker } from "./nativeGroups.js?v=0.36.0";
const ROW = ':scope > .avatar-container[data-avatar-id]';
let block = null;
let observer = null;
let picker = null;
let scopeSwitch = null;
let gridParked = false;
let bar = null;
let extras = [];
let grouped = false;
let typing = 0;
function caption(name, mine) {
    const text = name || (viewBy() === 'tag' ? UNTAGGED_LABEL : UNGROUPED_LABEL);
    return h('div', { class: `sx-native sx-native-cap${mine ? ' sx-native-cap-mine' : ''}`, attrs: { title: text } }, h('span', { text: mine ? (sxT("em5Iiwu2mdKb3PYq") + String(text)) : text }));
}
function parkGrid(scoped) {
    if (scoped && block.classList.contains('gridView')) {
        block.classList.remove('gridView');
        gridParked = true;
    }
    else if (!scoped && gridParked) {
        block.classList.add('gridView');
        gridParked = false;
    }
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
function paintPager() {
    const pager = document.getElementById('persona_pagination_container');
    if (!pager)
        return;
    const prev = pager.querySelector('.paginationjs-prev');
    const next = pager.querySelector('.paginationjs-next');
    pager.classList.toggle('sx-native-onepage', !!prev && !!next && prev.classList.contains('disabled') && next.classList.contains('disabled'));
}
function decorate() {
    if (!block)
        return;
    const personas = new Map(listPersonas().map(persona => [persona.id, persona]));
    const ids = [...personas.keys()];
    if (grouped && viewBy() === 'tag' && !tagSizes(ids).size) {
        setViewBy('card');
        setActiveGroup(null);
        refreshPersonaList();
        return;
    }
    const map = groupMap();
    const sizes = groupSizes(map);
    if (grouped && activeGroup() !== null && !sizes.has(activeGroup())) {
        setActiveGroup(null);
        refreshPersonaList();
        return;
    }
    for (const old of block.querySelectorAll('.sx-native-cap'))
        old.remove();
    for (const old of block.querySelectorAll('.sx-native-first'))
        old.classList.remove('sx-native-first');
    const rows = [...block.querySelectorAll(ROW)];
    const cards = cardMap();
    const here = grouped ? currentCardName() : '';
    const mineCount = here ? [...cards.values()].filter(name => name === here).length : 0;
    const scoped = grouped && scopedCard(cards) !== null;
    const searching = !!String(document.getElementById('persona_search_bar')?.value || '').trim();
    scopeSwitch?.paint({ mine: mineCount, total: personas.size, shown: mineCount > 0 && !searching });
    block.classList.toggle('sx-native-mine', scoped);
    bar?.classList.toggle('sx-native-mine', scoped);
    parkGrid(scoped);
    for (const row of rows) {
        const persona = personas.get(row.getAttribute('data-avatar-id'));
        setSummary(row, persona ? personaSummary(persona.id, persona.description) : '');
    }
    if (grouped) {
        picker.paint(sizes, personas.size, viewBy() === 'tag' ? new Set(cards.values()).size > 1 : tagSizes(ids).size > 0);
        if (scoped)
            picker.hide();
        const order = rows.map(row => map.get(row.getAttribute('data-avatar-id')) ?? UNGROUPED);
        const tidy = order.every((name, index) => index === 0 || name === order[index - 1] || !order.slice(0, index).includes(name));
        if (tidy && new Set(map.values()).size > 1 && activeGroup() === null && !scoped) {
            rows.forEach((row, index) => {
                if (index !== 0 && order[index] === order[index - 1])
                    return;
                row.classList.add('sx-native-first');
                row.append(caption(order[index], viewBy() !== 'tag' && !!here && order[index] === here));
            });
        }
    }
    paintPager();
    paintCurrent();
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
        paintCurrent();
    }, 600);
}
function listen(method) {
    const ctx = getContext();
    for (const name of ['PERSONA_UPDATED', 'PERSONA_CHANGED']) {
        const type = ctx?.eventTypes?.[name];
        if (type)
            try {
                ctx.eventSource?.[method]?.(type, decorate);
            }
            catch { }
    }
}
function mountControls() {
    picker = createGroupPicker();
    scopeSwitch = createScopeSwitch();
    const search = document.getElementById('persona_search_bar');
    const row = search?.parentElement;
    if (row && row !== block.parentElement && row.contains(document.getElementById('persona_sort_order'))) {
        bar = row;
        const gap = h('div', { class: 'sx-native-break', attrs: { 'aria-hidden': 'true' } });
        bar.classList.add('sx-native-bar');
        bar.append(gap, scopeSwitch.node, picker.button, picker.menu);
        extras = [gap];
    }
    else {
        const holder = h('div', { class: 'sx-native sx-native-groupbar' }, scopeSwitch.node, picker.button, picker.menu);
        block.before(holder);
        extras = [holder];
    }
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
    if (grouped)
        mountControls();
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
    picker?.remove();
    picker = null;
    scopeSwitch?.stop();
    scopeSwitch = null;
    parkGrid(false);
    for (const node of extras)
        node.remove();
    extras = [];
    bar?.classList.remove('sx-native-bar', 'sx-native-mine');
    bar = null;
    document.getElementById('persona_pagination_container')?.classList.remove('sx-native-onepage');
    for (const node of block.querySelectorAll('.sx-native-cap, .sx-native-summary'))
        node.remove();
    for (const node of block.querySelectorAll('.sx-native-first'))
        node.classList.remove('sx-native-first');
    block.classList.remove('sx-native-on', 'sx-native-mine');
    block = null;
    grouped = false;
    await refreshPersonaList();
}
