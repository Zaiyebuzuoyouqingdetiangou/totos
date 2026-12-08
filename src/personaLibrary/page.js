import { sxT } from "../textTable.js?v=0.15.0";
import { h, icon, iconButton, replace } from "../shared/dom.js?v=0.15.0";
import { listPersonas, currentPersonaId, switchPersona } from "../host/personas.js?v=0.15.0";
import { personaAvatarUrl } from "../host/personaAdmin.js?v=0.15.0";
import { currentCharacter } from "../host/characters.js?v=0.15.0";
import { buildGroups, isCollapsed, toggleCollapsed, nativeEnabled, setNativeEnabled, UNGROUPED } from "./groups.js?v=0.15.0";
import { personaSummary } from "./summary.js?v=0.15.0";
import { openRowMenu } from "./rowMenu.js?v=0.15.0";
import { rabbitFace } from "../assistant/rabbit.js?v=0.15.0";
const FILTERS = [['all', sxT("uZJLyI")], ['card', sxT("dKO_-dmWeXFFJI")], ['none', sxT("WEeBSpse")], ['blank', sxT("iJVXt4")]];
function avatar(persona) {
    const letter = h('span', { class: 'sx-lib-avatar', attrs: { 'aria-hidden': 'true' }, text: (persona.name || sxT("PF7")).trim().slice(0, 1) });
    const image = h('img', { class: 'sx-lib-avatar', alt: '', loading: 'lazy', decoding: 'async', width: 44, height: 44 });
    image.addEventListener('error', () => image.replaceWith(letter), { once: true });
    image.src = personaAvatarUrl(persona.id);
    return image;
}
export function renderLibraryPage(api) {
    const state = { query: '', filter: 'all', currentId: '', cardName: '', alive: true };
    const search = h('input', { type: 'search', placeholder: sxT("VkUGpRpLvxnbHXej6a8ckcln"), attrs: { 'aria-label': sxT("Tnss3vOkVTf") } });
    const chips = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
    const list = h('div', { class: 'sx-stack' });
    const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
    function say(text, kind = 'ok', undo = null) {
        note.dataset.kind = kind;
        note.textContent = text || '';
        if (!text || !undo)
            return;
        const back = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") });
        back.addEventListener('click', async () => {
            back.disabled = true;
            await undo();
            if (state.alive) {
                say(sxT("pNI4MiqI8t4"));
                paint();
            }
        });
        note.append(back);
    }
    function row(persona, groupNames) {
        const inUse = persona.id === state.currentId;
        const open = h('button', { type: 'button', class: 'sx-lib-open', attrs: { 'aria-current': inUse ? 'true' : null } }, avatar(persona), h('span', { class: 'sx-lib-text' }, h('span', { class: 'sx-lib-name' }, h('b', { text: persona.name || sxT("WEHjZbW4") }), persona.title ? h('small', { text: persona.title }) : null, inUse ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: sxT("V-NI1PWi") }) : null), h('span', { class: 'sx-lib-sub', text: persona.summary || sxT("vvooIXhvr6HUdI") })));
        open.addEventListener('click', async () => {
            if (inUse)
                return;
            open.disabled = true;
            const ok = await switchPersona(persona.id);
            if (!state.alive)
                return;
            if (ok) {
                state.currentId = persona.id;
                say((sxT("pNWMdmp9hn4") + String(persona.name || sxT("WEHjZbW4")) + sxT("PFuU8I")));
            }
            else
                say(sxT("eSF6S4pcw2l5RGEnmOggdL2OOaZsRA9Y5iS5dyNDllGTm4"), 'error');
            paint();
        });
        const more = iconButton('more', ("" + String(persona.name || sxT("WEHjZbW4")) + sxT("dv2lkUOBJxaMd9Xiw42AmiUPEjpIUDkSKDsF2Ga_kScqeQxDIvkZ7x3zxrS8zQOj")), () => openRowMenu(persona, {
            groupNames, cardName: state.cardName, inUse, api,
            onDone(message) { if (state.alive) {
                say(message);
                paint();
            } },
        }));
        return h('div', { class: 'sx-lib-row' }, open, more);
    }
    function paint() {
        const personas = listPersonas().map(persona => ({ ...persona, summary: personaSummary(persona.id, persona.description) }));
        const groups = buildGroups(personas);
        const groupNames = groups.map(group => group.name).filter(Boolean);
        const size = name => groups.find(group => group.name === name)?.items.length || 0;
        const counts = { all: personas.length, card: state.cardName ? size(state.cardName) : 0, none: size(UNGROUPED), blank: personas.filter(p => !p.description.trim()).length };
        if (state.filter !== 'all' && !counts[state.filter])
            state.filter = 'all';
        replace(chips, FILTERS.filter(([key]) => key === 'all' || counts[key] > 0).map(([key, label]) => h('button', {
            type: 'button', class: 'sx-lib-chip', text: `${label} ${counts[key]}`, attrs: { 'aria-pressed': String(state.filter === key) },
            on: { click: () => { state.filter = key; paint(); } },
        })));
        const query = state.query.trim().toLowerCase();
        const keep = (persona, group) => {
            if (state.filter === 'card' && group.name !== state.cardName)
                return false;
            if (state.filter === 'none' && group.name !== UNGROUPED)
                return false;
            if (state.filter === 'blank' && persona.description.trim())
                return false;
            if (!query)
                return true;
            return [persona.name, persona.title, persona.summary, group.label].some(text => String(text || '').toLowerCase().includes(query));
        };
        const cards = [];
        for (const group of groups) {
            const items = group.items.filter(persona => keep(persona, group));
            if (!items.length)
                continue;
            const open = !!query || state.filter !== 'all' || !isCollapsed(group.name);
            const head = h('button', { type: 'button', class: 'sx-lib-head', attrs: { 'aria-expanded': String(open) } }, h('span', { class: 'sx-group-title', text: group.label }), h('small', { text: String(items.length) }), icon(open ? 'down' : 'right', 16));
            head.addEventListener('click', () => { toggleCollapsed(group.name); paint(); });
            cards.push(h('section', { class: 'sx-card sx-lib-group' }, head, open ? items.map(persona => row(persona, groupNames)) : null));
        }
        if (!cards.length)
            cards.push(h('p', { class: 'sx-empty', text: personas.length ? sxT("gYVZVstD3AREUhpRLZAZO4") : sxT("9leMNkLCSQl106d_1MMFSdDl") }));
        replace(list, cards);
    }
    let timer = 0;
    search.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => { state.query = search.value; paint(); }, 160);
    });
    const native = h('input', { type: 'checkbox', checked: nativeEnabled(), attrs: { 'aria-label': sxT("ReHVvC5wUfPrVTPpkiL4IvLfBHSw79Vh") } });
    native.addEventListener('change', async () => {
        setNativeEnabled(native.checked);
        const { startNative, stopNative } = await import("./native.js?v=0.15.0");
        await (native.checked ? startNative() : stopNative());
        if (state.alive)
            say(native.checked ? sxT("o4HTn9TE28DMmTjMOvSnhJgyAQd7bN6cftv") : sxT("ReHVvC5wUfPrVTPpxYhHIUSg8JBJPPLo"));
    });
    const nativeRow = h('label', { class: 'sx-card sx-row' }, h('span', { class: 'sx-row-label', text: sxT("ReHVvC5wUfPrVTPpkiL4IvLfBHSw79Vh") }), h('span', { class: 'sx-switch' }, native, h('span')));
    paint();
    Promise.all([currentPersonaId(), currentCharacter()]).then(([id, card]) => {
        if (!state.alive)
            return;
        state.currentId = id || '';
        state.cardName = String(card?.name || '').trim();
        paint();
    });
    const tidy = h('button', { type: 'button', class: 'sx-ai-btn' }, rabbitFace(22), sxT("si0LfynxJzw"));
    tidy.addEventListener('click', async () => {
        const { openTidySheet } = await import("./tidySheet.js?v=0.15.0");
        if (!state.alive)
            return;
        openTidySheet({ currentId: state.currentId, onDone(message, undo) { if (state.alive) {
                say(message, 'ok', undo);
                paint();
            } } });
    });
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.go('main'), 'sx-back'), h('h2', { text: sxT("qpCIgUOkVTf") }), tidy, iconButton('close', sxT("8YJxKy"), () => api.close())), h('div', { class: 'sx-lib-tools' }, h('label', { class: 'sx-lib-search' }, icon('search', 18), search), chips), h('div', { class: 'sx-body' }, note, list, nativeRow));
    return { node, dispose() { state.alive = false; clearTimeout(timer); } };
}
