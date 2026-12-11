import { sxT } from "../textTable.js?v=0.33.1";
import { h, icon, iconButton, replace } from "../shared/dom.js?v=0.33.1";
import { listPersonas, currentPersonaId, switchPersona } from "../host/personas.js?v=0.33.1";
import { personaAvatarUrl, refreshPersonaList } from "../host/personaAdmin.js?v=0.33.1";
import { currentCharacter } from "../host/characters.js?v=0.33.1";
import { buildGroups, buildTagGroups, readFacts, resolveGroup, tagsOf, viewBy, setViewBy, isCollapsed, toggleCollapsed, nativeEnabled, setNativeEnabled, UNGROUPED, UNGROUPED_LABEL, UNTAGGED_LABEL } from "./groups.js?v=0.33.1";
import { personaSummary, isLongPersona } from "./summary.js?v=0.33.1";
import { openRowMenu } from "./rowMenu.js?v=0.33.1";
import { errorText } from "../shared/text.js?v=0.33.1";
import { rabbitFace } from "../assistant/rabbit.js?v=0.33.1";
import { renderNav } from "../panel/nav.js?v=0.33.1";
const MODES = [['card', sxT("sGxc4w")], ['tag', sxT("ezSAmod-")]];
const FILTERS = {
    card: [['all', sxT("uZJLyI")], ['card', sxT("dKO_-dmWeXFFJI")], ['none', UNGROUPED_LABEL], ['blank', sxT("iJVXt4")]],
    tag: [['all', sxT("uZJLyI")], ['none', UNTAGGED_LABEL], ['blank', sxT("iJVXt4")]],
};
const TAGS_SHOWN = 2;
function avatar(persona) {
    const letter = h('span', { class: 'sx-lib-avatar', attrs: { 'aria-hidden': 'true' }, text: (persona.name || sxT("PF7")).trim().slice(0, 1) });
    const image = h('img', { class: 'sx-lib-avatar', alt: '', loading: 'lazy', decoding: 'async', width: 44, height: 44 });
    image.addEventListener('error', () => image.replaceWith(letter), { once: true });
    image.src = personaAvatarUrl(persona.id);
    return image;
}
export function renderLibraryPage(api) {
    const state = { query: '', filter: 'all', by: viewBy(), currentId: '', cardName: '', alive: true };
    const search = h('input', { type: 'search', placeholder: sxT("2rEU5q1EohEUXHyz-E-r8E0y55TnP4gJ"), attrs: { 'aria-label': sxT("Tnss3vOkVTf") } });
    const modes = h('div', { class: 'sx-seg sx-lib-seg', attrs: { role: 'group', 'aria-label': sxT("PpJ9n1JkJAQ") } });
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
    function extra(persona) {
        if (state.by === 'tag')
            return persona.card ? h('span', { class: 'sx-lib-of', text: persona.card }) : null;
        if (!persona.tags.length)
            return null;
        const more = persona.tags.length - TAGS_SHOWN;
        return h('span', { class: 'sx-lib-tags' }, persona.tags.slice(0, TAGS_SHOWN).map(tag => h('span', { class: 'sx-lib-tag', text: tag })), more > 0 ? h('span', { class: 'sx-lib-tag', text: `+${more}` }) : null);
    }
    function row(persona) {
        const inUse = persona.id === state.currentId;
        const open = h('button', { type: 'button', class: 'sx-lib-open', attrs: { 'aria-current': inUse ? 'true' : null } }, avatar(persona), h('span', { class: 'sx-lib-text' }, h('span', { class: 'sx-lib-name' }, h('b', { text: persona.name || sxT("WEHjZbW4") }), persona.title ? h('small', { text: persona.title }) : null, inUse ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: sxT("V-NI1PWi") }) : null, extra(persona)), h('span', { class: 'sx-lib-sub', text: persona.summary || sxT("vvooIXhvr6HUdI") })));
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
        const onDone = message => { if (state.alive) {
            say(message);
            paint();
        } };
        const more = iconButton('more', ("" + String(persona.name || sxT("WEHjZbW4")) + sxT("Mllh_-aTInPBGURWYaHNfAf4Pv8y1wNDc84l2sE-z6zG1i1rvTdTezfVbD2ZvJaTJ0u6ocet")), () => openRowMenu(persona, { inUse, api, onDone }));
        const long = isLongPersona(persona) ? h('button', {
            type: 'button', class: 'sx-lib-long', text: sxT("lYcqKy"), attrs: { 'aria-label': ("" + String(persona.name || sxT("WEHjZbW4")) + sxT("P6sES1d89rz4EyOyympo_I")) },
            on: { click: async () => { const { openSlimSheet } = await import("../personaTools/slimSheet.js?v=0.33.1"); if (state.alive)
                    openSlimSheet(persona, { api, onDone }); } },
        }) : null;
        return h('div', { class: 'sx-lib-row' }, open, long, more);
    }
    function nowCard(persona) {
        const name = persona.name || sxT("WEHjZbW4");
        const letter = h('span', { class: 'sx-lib-now-pic', attrs: { 'aria-hidden': 'true' }, text: name.trim().slice(0, 1) });
        const image = h('img', { class: 'sx-lib-now-pic', alt: '', decoding: 'async', width: 60, height: 90 });
        image.addEventListener('error', () => image.replaceWith(letter), { once: true });
        image.src = personaAvatarUrl(persona.id);
        const onDone = message => { if (state.alive) {
            say(message);
            paint();
        } };
        const card = (title, iconName, sub, load) => {
            const button = h('button', { type: 'button', class: 'sx-btn sx-help-card' }, icon(iconName, 20), h('span', { class: 'sx-help-text' }, h('b', { text: title }), h('small', { text: sub })));
            button.addEventListener('click', async () => {
                button.disabled = true;
                try {
                    await (await load())(persona, { api, onDone });
                }
                catch (error) {
                    say(errorText(error), 'error');
                }
                button.disabled = false;
            });
            return button;
        };
        return h('div', { class: 'sx-card sx-lib-now', attrs: { role: 'region', 'aria-label': sxT("7i-G8aSa6nn8DdKN") } }, h('div', { class: 'sx-lib-now-top' }, image, h('div', { class: 'sx-lib-now-text' }, h('small', { text: sxT("yFiIZgDR") }), h('span', { class: 'sx-lib-now-name' }, h('b', { text: name }), persona.title ? h('small', { text: persona.title }) : null), h('span', { class: 'sx-lib-sub', text: persona.summary || sxT("vvooIXhvr6HUdI") })), iconButton('more', (sxT("W24hdKculfU4qw") + String(name) + sxT("C5-NNxWyNxUeMPGLxF21crOhR8xSTFDADm7LCGJwfjKkzgy38dy")), () => openRowMenu(persona, { inUse: true, api, onDone }))), h('div', { class: 'sx-lib-help' }, card(sxT("tZpK4I"), 'portrait', sxT("ohl4u7i_UE24EjWA"), async () => (await import("../avatar/sheet.js?v=0.33.1")).openAvatarSheet), card(sxT("rU_tDbeU"), 'layout', sxT("XQqYAl6HTgB99B0Y6aiDqBx6"), async () => (await import("../statusBar/sheet.js?v=0.33.1")).openStatusSheet)));
    }
    function paint() {
        const facts = readFacts();
        const personas = listPersonas().map(persona => ({ ...persona, summary: personaSummary(persona.id, persona.description), card: resolveGroup(persona, facts), tags: tagsOf(persona.id) }));
        const groups = state.by === 'tag' ? buildTagGroups(personas, persona => persona.tags) : buildGroups(personas, facts);
        const count = test => personas.filter(test).length;
        const counts = {
            all: personas.length,
            card: state.cardName ? count(persona => persona.card === state.cardName) : 0,
            none: count(persona => (state.by === 'tag' ? !persona.tags.length : !persona.card)),
            blank: count(persona => !persona.description.trim()),
        };
        const filters = FILTERS[state.by];
        if (state.filter !== 'all' && !(filters.some(([key]) => key === state.filter) && counts[state.filter]))
            state.filter = 'all';
        replace(modes, MODES.map(([key, label]) => h('button', {
            type: 'button', text: label, attrs: { 'aria-pressed': String(state.by === key) },
            on: { click: () => { if (state.by === key)
                    return; state.by = key; state.filter = 'all'; setViewBy(key); paint(); refreshPersonaList(); } },
        })));
        replace(chips, filters.filter(([key]) => key === 'all' || counts[key] > 0).map(([key, label]) => h('button', {
            type: 'button', class: 'sx-lib-chip', text: `${label} ${counts[key]}`, attrs: { 'aria-pressed': String(state.filter === key) },
            on: { click: () => { state.filter = key; paint(); } },
        })));
        const query = state.query.trim().toLowerCase();
        const keep = (persona, group) => {
            if (state.filter === 'card' && persona.card !== state.cardName)
                return false;
            if (state.filter === 'none' && group.name !== UNGROUPED)
                return false;
            if (state.filter === 'blank' && persona.description.trim())
                return false;
            if (!query)
                return true;
            return [persona.name, persona.title, persona.summary, persona.card, ...persona.tags].some(text => String(text || '').toLowerCase().includes(query));
        };
        const cards = [];
        for (const group of groups) {
            const items = group.items.filter(persona => keep(persona, group));
            if (!items.length)
                continue;
            const open = !!query || state.filter !== 'all' || !isCollapsed(group.name, state.by);
            const head = h('button', { type: 'button', class: 'sx-lib-head', attrs: { 'aria-expanded': String(open) } }, h('span', { class: 'sx-group-title', text: group.label }), h('small', { text: String(items.length) }), icon(open ? 'down' : 'right', 16));
            head.addEventListener('click', () => { toggleCollapsed(group.name, state.by); paint(); });
            cards.push(h('section', { class: 'sx-card sx-lib-group' }, head, open ? items.map(row) : null));
        }
        if (!cards.length)
            cards.push(h('p', { class: 'sx-empty', text: personas.length ? sxT("gYVZVstD3AREUhpRLZAZO4") : sxT("9leMNkLCSQl106d_1MMFSdDl") }));
        const inUse = personas.find(persona => persona.id === state.currentId);
        replace(list, inUse ? nowCard(inUse) : null, cards);
    }
    let timer = 0;
    search.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => { state.query = search.value; paint(); }, 160);
    });
    const native = h('input', { type: 'checkbox', checked: nativeEnabled(), attrs: { 'aria-label': sxT("91jiNLAqAAKuEBfBjzzl0Oj44K9") } });
    native.addEventListener('change', async () => {
        setNativeEnabled(native.checked);
        const { startNative, stopNative } = await import("./native.js?v=0.33.1");
        await (native.checked ? startNative() : stopNative());
        if (state.alive)
            say(native.checked ? sxT("ReHVvC5wUfPrVTPpkibwhAoL_tQGBgLo") : sxT("ReHVvC5wUfPrVTPpxYhHIUSg8JBJPPLo"));
    });
    const nativeRow = h('label', { class: 'sx-card sx-row' }, h('span', { class: 'sx-row-label', text: sxT("91jiNLAqAAKuEBfBjzzl0Oj44K9") }), h('span', { class: 'sx-switch' }, native, h('span')));
    paint();
    const ready = Promise.all([currentPersonaId(), currentCharacter()]).then(([id, card]) => {
        if (!state.alive)
            return;
        state.currentId = id || '';
        state.cardName = String(card?.name || '').trim();
        paint();
    });
    const tidy = h('button', { type: 'button', class: 'sx-ai-btn' }, rabbitFace(22), sxT("si0LfynxJzw"));
    async function openTidy() {
        await ready.catch(() => { });
        const { openTidySheet } = await import("./tidySheet.js?v=0.33.1");
        if (!state.alive)
            return;
        openTidySheet({ currentId: state.currentId, onDone(message, undo) { if (state.alive) {
                say(message, 'ok', undo);
                paint();
            } } });
    }
    tidy.addEventListener('click', openTidy);
    api.openTidy = openTidy;
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, renderNav(api, 'library').nodes, h('div', { class: 'sx-lib-tools' }, h('div', { class: 'sx-lib-toprow' }, h('label', { class: 'sx-lib-search' }, icon('search', 18), search), tidy), modes, chips), h('div', { class: 'sx-body' }, note, list, nativeRow));
    return { node, dispose() { state.alive = false; clearTimeout(timer); if (api.openTidy === openTidy)
            delete api.openTidy; } };
}
