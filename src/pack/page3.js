import { sxT } from "../textTable.js?v=0.81.0";
import { L as h, u as listPersonas, au as UNTAGGED_LABEL, ap as UNGROUPED_LABEL, a3 as personaAvatarUrl, av as viewBy, ab as switchPersona, M as iconButton, aw as isLongPersona, O as icon, e as errorText, a5 as readFacts, ar as tagsOf, a2 as resolveGroup, a4 as personaSummary, ax as buildTagGroups, ay as UNGROUPED, az as sortRecent, aA as buildGroups, P as replace, aB as setViewBy, a1 as refreshPersonaList, aC as isCollapsed, aD as toggleCollapsed, aE as nativeEnabled, aF as setNativeEnabled, y as currentPersonaId, aG as currentCardName } from "./idle.js?v=0.81.0";
import { x as fillList, av as renderNav } from "./panel.js?v=0.81.0";
import { openRowMenu } from "./rowMenu.js?v=0.81.0";
import { P as rabbitFace } from "./boot.js?v=0.81.0";
import "./chat.js?v=0.81.0";
import "./ball.js?v=0.81.0";
import "./cardPicker.js?v=0.81.0";
import "./parts.js?v=0.81.0";
function createPageSearch({ repaint, alive }) {
    let word = '';
    let found = new Map();
    let done = null;
    let card = null;
    let ticket = 0;
    async function run(personas, query) {
        const next = String(query || '').trim();
        const mine = ++ticket;
        if (next !== word)
            done = null;
        word = next;
        if (!next) {
            found = new Map();
            card = null;
            repaint();
            return;
        }
        const { searchPersonas, searchCard } = await import("./gather.js?v=0.81.0");
        const list = await searchPersonas(personas, next);
        const inCard = await searchCard(next).catch(() => null);
        if (mine !== ticket || !alive())
            return;
        found = new Map(list.map(item => [item.persona.id, item]));
        card = inCard;
        repaint();
    }
    function cardSummary() {
        if (!word || !card)
            return null;
        const look = h('button', { type: 'button', class: 'sx-btn sx-find-card', text: sxT("stTjtw") });
        const query = word;
        look.addEventListener('click', async () => {
            const { openCardRead } = await import("./cardRead.js?v=0.81.0");
            await openCardRead({ query, onClose: () => run(listPersonas(), query) });
        });
        return h('section', { class: 'sx-card sx-find-sum' }, h('span', null, (sxT("KP1LiKE3hn4") + String(card.character.name || sxT("WEHjZbW4")) + sxT("pl-5cLX3mEkfzw")), h('b', { text: String(card.count) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))), look);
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
            const cardLine = cardSummary();
            if (!items.length && !done)
                return cardLine;
            const total = items.reduce((sum, item) => sum + item.count, 0);
            const go = items.length ? h('button', { type: 'button', class: 'sx-btn sx-find-all', text: sxT("ceOvu8rw4vv") }) : null;
            go?.addEventListener('click', async () => {
                const { openReplaceSheet, doneLine } = await import("./replaceSheet.js?v=0.81.0");
                openReplaceSheet(items, word, {
                    onDone(result) {
                        const query = word;
                        done = doneLine(result, query, message => { done = h('p', { class: 'sx-note', attrs: { role: 'status' }, text: message }); run(listPersonas(), query); });
                        run(listPersonas(), query);
                    },
                });
            });
            return [h('section', { class: 'sx-card sx-find-sum' }, items.length ? h('span', null, sxT("7iFPaSnyMQZoKgYq"), h('b', { text: String(items.length) }), sxT("27fJGGl3JXQzqw"), h('b', { text: String(total) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))) : null, go, done), cardLine];
        },
        async open(id) {
            const { openSearchRead } = await import("./readSheet.js?v=0.81.0");
            const query = word;
            await openSearchRead(id, { query, onClose: () => run(listPersonas(), query) });
        },
    };
}
const MODES = [['card', sxT("sGxc4w")], ['tag', sxT("ezSAmod-")], ['flat', sxT("HABBSpse")]];
const FILTERS = {
    card: [['all', sxT("uZJLyI")], ['card', sxT("dKO_-dmWeXFFJI")], ['none', UNGROUPED_LABEL], ['blank', sxT("iJVXt4")]],
    tag: [['all', sxT("uZJLyI")], ['none', UNTAGGED_LABEL], ['blank', sxT("iJVXt4")]],
    flat: [['all', sxT("uZJLyI")], ['blank', sxT("iJVXt4")]],
};
const GROUPS = 12;
const ROWS = 30;
const TAGS_SHOWN = 2;
function avatar(persona) {
    const letter = h('span', { class: 'sx-lib-avatar', attrs: { 'aria-hidden': 'true' }, text: (persona.name || sxT("PF7")).trim().slice(0, 1) });
    const image = h('img', { class: 'sx-lib-avatar', alt: '', loading: 'lazy', decoding: 'async', width: 44, height: 44 });
    image.addEventListener('error', () => image.replaceWith(letter), { once: true });
    image.src = personaAvatarUrl(persona.id);
    return image;
}
function renderLibraryPage(api) {
    const finder = createPageSearch({ repaint: () => paint(), alive: () => state.alive });
    const state = { query: '', filter: 'all', by: viewBy(), currentId: '', cardName: '', alive: true, picking: false, picked: new Set() };
    const search = h('input', { type: 'search', placeholder: sxT("2rEU5q1EohEUXHyz-E-r8E0y55TnP4gJ"), attrs: { 'aria-label': sxT("Tnss3vOkVTf") } });
    const modes = h('div', { class: 'sx-seg sx-lib-seg', attrs: { role: 'group', 'aria-label': sxT("PpJ9n1JkJAQ") } });
    const chips = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
    const list = h('div', { class: 'sx-stack' });
    const cards = h('div', { class: 'sx-contents' });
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
        if (state.by !== 'card')
            return persona.card ? h('span', { class: 'sx-lib-of', text: persona.card }) : null;
        if (!persona.tags.length)
            return null;
        const more = persona.tags.length - TAGS_SHOWN;
        return h('span', { class: 'sx-lib-tags' }, persona.tags.slice(0, TAGS_SHOWN).map(tag => h('span', { class: 'sx-lib-tag', text: tag })), more > 0 ? h('span', { class: 'sx-lib-tag', text: `+${more}` }) : null);
    }
    function row(persona) {
        const inUse = persona.id === state.currentId;
        if (state.picking)
            return pickRow(persona, inUse);
        const open = h('button', { type: 'button', class: 'sx-lib-open', attrs: { 'aria-current': inUse ? 'true' : null } }, avatar(persona), h('span', { class: 'sx-lib-text' }, h('span', { class: 'sx-lib-name' }, h('b', { text: persona.name || sxT("WEHjZbW4") }), persona.title ? h('small', { text: persona.title }) : null, inUse ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: sxT("V-NI1PWi") }) : null, finder.count(persona.id) ? h('span', { class: 'sx-chip', text: ("" + String(finder.count(persona.id)) + sxT("v_uSTy")) }) : null, extra(persona)), finder.line(persona.id) || h('span', { class: 'sx-lib-sub', text: persona.summary || sxT("vvooIXhvr6HUdI") })));
        open.addEventListener('click', async () => {
            if (finder.has(persona.id)) {
                finder.open(persona.id);
                return;
            }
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
        const onDone = message => {
            if (state.alive) {
                say(message);
                paint();
            }
        };
        const more = iconButton('more', ("" + String(persona.name || sxT("WEHjZbW4")) + sxT("Mllh_-aTInPBGURWYaHNfAf4Pv8y1wNDc84l2sE-z6zG1i1rvTdTezfVbD2ZvJaTJ0u6ocet")), () => openRowMenu(persona, { inUse, api, onDone }));
        const long = isLongPersona(persona) ? h('button', {
            type: 'button', class: 'sx-lib-long', text: sxT("lYcqKy"), attrs: { 'aria-label': ("" + String(persona.name || sxT("WEHjZbW4")) + sxT("P6sES1d89rz4EyOyympo_I")) },
            on: { click: async () => {
                    const { openSlimSheet } = await import("./slimSheet.js?v=0.81.0");
                    if (state.alive)
                        openSlimSheet(persona, { api, onDone });
                } },
        }) : null;
        return h('div', { class: 'sx-lib-row' }, open, long, more);
    }
    function pickRow(persona, inUse) {
        const on = state.picked.has(persona.id);
        const open = h('button', { type: 'button', class: 'sx-lib-open', disabled: inUse, attrs: { role: 'checkbox', 'aria-checked': String(on), 'aria-label': `${persona.name || sxT("WEHjZbW4")}${persona.title ? (sxT("T67") + String(persona.title) + sxT("Tz7")) : ''}${inUse ? sxT("t2SOmsKiFzgju43RsYMJtI") : ''}` } }, h('span', { class: 'sx-pick-box', attrs: { 'aria-hidden': 'true' } }, on ? icon('check', 16) : null), avatar(persona), h('span', { class: 'sx-lib-text' }, h('span', { class: 'sx-lib-name' }, h('b', { text: persona.name || sxT("WEHjZbW4") }), persona.title ? h('small', { text: persona.title }) : null, inUse ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: sxT("V-NI1PWi") }) : null), h('span', { class: 'sx-lib-sub', text: persona.summary || sxT("vvooIXhvr6HUdI") })));
        open.addEventListener('click', () => {
            if (on)
                state.picked.delete(persona.id);
            else
                state.picked.add(persona.id);
            paint();
        });
        return h('div', { class: 'sx-lib-row', dataset: { picked: String(on) } }, open);
    }
    function setPicking(on) {
        state.picking = on;
        state.picked.clear();
        tools.dataset.picking = String(on);
        paint();
    }
    function pickBar(personas) {
        const chosen = personas.filter(persona => state.picked.has(persona.id));
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), on: { click: () => setPicking(false) } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-danger', text: chosen.length ? (sxT("Iu5fYVla") + String(chosen.length) + sxT("v_uaP4")) : sxT("vZliK4"), disabled: !chosen.length });
        go.addEventListener('click', async () => {
            const { confirmBulkDelete } = await import("./bulkDelete.js?v=0.81.0");
            if (state.alive)
                confirmBulkDelete(chosen, { onDone(message) {
                        if (!state.alive)
                            return;
                        setPicking(false);
                        say(message);
                    } });
        });
        return h('div', { class: 'sx-pick-bar' }, h('span', { class: 'sx-pick-count' }, sxT("a_TqNlla"), h('b', { text: String(chosen.length) }), sxT("v_uaP4")), cancel, go);
    }
    function nowCard(persona) {
        const name = persona.name || sxT("WEHjZbW4");
        const letter = h('span', { class: 'sx-lib-now-pic', attrs: { 'aria-hidden': 'true' }, text: name.trim().slice(0, 1) });
        const image = h('img', { class: 'sx-lib-now-pic', alt: '', decoding: 'async', width: 60, height: 90 });
        image.addEventListener('error', () => image.replaceWith(letter), { once: true });
        image.src = personaAvatarUrl(persona.id);
        const onDone = message => {
            if (state.alive) {
                say(message);
                paint();
            }
        };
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
        return h('div', { class: 'sx-card sx-lib-now', attrs: { role: 'region', 'aria-label': sxT("7i-G8aSa6nn8DdKN") } }, h('div', { class: 'sx-lib-now-top' }, image, h('div', { class: 'sx-lib-now-text' }, h('small', { text: sxT("yFiIZgDR") }), h('span', { class: 'sx-lib-now-name' }, h('b', { text: name }), persona.title ? h('small', { text: persona.title }) : null), h('span', { class: 'sx-lib-sub', text: persona.summary || sxT("vvooIXhvr6HUdI") })), iconButton('more', (sxT("W24hdKculfU4qw") + String(name) + sxT("C5-NNxWyNxUeMPGLxF21crOhR8xSTFDADm7LCGJwfjKkzgy38dy")), () => openRowMenu(persona, { inUse: true, api, onDone }))), h('div', { class: 'sx-lib-help sx-help-three' }, card(sxT("tZpK4I"), 'portrait', sxT("ohl4u7i_UE24EjWA"), async () => (await import("./sheet9.js?v=0.81.0")).openAvatarSheet), card(sxT("rU_tDbeU"), 'layout', sxT("t2q68kUIAEyPxy"), async () => (await import("./sheet10.js?v=0.81.0")).openStatusSheet), card(sxT("muZnziu2"), 'music', sxT("MSo9n_W-Yff"), async () => (await import("./sheet11.js?v=0.81.0")).openSongSheet)));
    }
    function paint() {
        const facts = readFacts();
        const personas = listPersonas().map(persona => ({ ...persona, summary: personaSummary(persona.id, persona.description), card: resolveGroup(persona, facts), tags: tagsOf(persona.id) }));
        const groups = state.by === 'tag' ? buildTagGroups(personas, persona => persona.tags)
            : state.by === 'flat' ? [{ name: UNGROUPED, label: sxT("uZJLyI"), items: sortRecent(personas, facts) }] : buildGroups(personas, facts);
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
            on: { click: () => {
                    if (state.by === key)
                        return;
                    state.by = key;
                    state.filter = 'all';
                    setViewBy(key);
                    paint();
                    refreshPersonaList();
                } },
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
            if (!query || finder.has(persona.id))
                return true;
            return [persona.name, persona.title, persona.summary, persona.card, ...persona.tags].some(text => String(text || '').toLowerCase().includes(query));
        };
        const kept = groups.map(group => ({ group, items: group.items.filter(persona => keep(persona, group)) })).filter(({ items }) => items.length);
        const shown = kept.flatMap(({ items }) => items);
        const card = ({ group, items }) => {
            if (state.picking)
                return pickGroup(group, items);
            const section = h('section', { class: 'sx-card sx-lib-group' });
            if (state.by === 'flat') {
                fillList(section, items, row, { step: ROWS });
                return section;
            }
            const open = !!query || state.filter !== 'all' || !isCollapsed(group.name, state.by);
            const head = h('button', { type: 'button', class: 'sx-lib-head', attrs: { 'aria-expanded': String(open) } }, h('span', { class: 'sx-group-title', text: group.label }), h('small', { text: String(items.length) }), icon(open ? 'down' : 'right', 16));
            head.addEventListener('click', () => { toggleCollapsed(group.name, state.by); paint(); });
            fillList(section, open ? items : [], row, { step: ROWS, before: [head] });
            return section;
        };
        if (kept.length)
            fillList(cards, kept, card, { step: GROUPS });
        else
            cards.replaceChildren(h('p', { class: 'sx-empty', text: personas.length ? sxT("gYVZVstD3AREUhpRLZAZO4") : sxT("9leMNkLCSQl106d_1MMFSdDl") }));
        const inUse = personas.find(persona => persona.id === state.currentId);
        for (const id of state.picked)
            if (!personas.some(persona => persona.id === id))
                state.picked.delete(id);
        replace(list, inUse && !state.picking ? nowCard(inUse) : null, state.picking ? null : finder.summary(shown), state.by === 'flat' && shown.length > 1 ? h('p', { class: 'sx-lib-hint', text: sxT("BXxp_ePSmt19X5NiQTI") }) : null, cards);
        replace(bar, state.picking ? pickBar(personas) : null);
        nativeRow.hidden = state.picking;
    }
    function pickGroup(group, items) {
        const free = items.filter(persona => persona.id !== state.currentId);
        const all = free.length > 0 && free.every(persona => state.picked.has(persona.id));
        const toggle = h('button', { type: 'button', class: 'sx-as-link sx-pick-all', text: all ? sxT("2u2rEjK7") : state.by === 'flat' ? sxT("uZiVyI") : sxT("IqGScB89D-cQoy"), disabled: !free.length });
        toggle.addEventListener('click', () => {
            for (const persona of free)
                (all ? state.picked.delete(persona.id) : state.picked.add(persona.id));
            paint();
        });
        const section = h('section', { class: 'sx-card sx-lib-group' });
        fillList(section, items, row, { step: ROWS, before: [h('div', { class: 'sx-lib-head' }, h('span', { class: 'sx-group-title', text: group.label }), toggle, h('small', { text: String(items.length) }))] });
        return section;
    }
    let timer = 0;
    search.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => { state.query = search.value; paint(); finder.run(listPersonas(), search.value); }, 160);
    });
    const native = h('input', { type: 'checkbox', checked: nativeEnabled(), attrs: { 'aria-label': sxT("91jiNLAqAAKuEBfBjzzl0Oj44K9") } });
    native.addEventListener('change', async () => {
        setNativeEnabled(native.checked);
        const { startNative, stopNative } = await import("./idle.js?v=0.81.0").then(n => n.aU);
        await (native.checked ? startNative() : stopNative());
        if (state.alive)
            say(native.checked ? sxT("ReHVvC5wUfPrVTPpkibwhAoL_tQGBgLo") : sxT("ReHVvC5wUfPrVTPpxYhHIUSg8JBJPPLo"));
    });
    const nativeRow = h('label', { class: 'sx-card sx-row' }, h('span', { class: 'sx-row-label', text: sxT("91jiNLAqAAKuEBfBjzzl0Oj44K9") }), h('span', { class: 'sx-switch' }, native, h('span')));
    const bar = h('div', { class: 'sx-pick-wrap' });
    const multi = h('button', { type: 'button', class: 'sx-ai-btn sx-lib-multi', attrs: { 'aria-label': sxT("10tkBrrJFFmsXHwy3Na1Hljj5GZJ_bcy") } }, icon('check', 18), sxT("ThSVyI"));
    multi.addEventListener('click', () => setPicking(true));
    const tools = h('div', { class: 'sx-lib-tools' });
    const file = h('input', { type: 'file', accept: '.json,application/json,text/plain', hidden: true, attrs: { 'aria-label': sxT("uI8f6_cy5ynuKeEP2yiIFi0h8LtJRI") } });
    file.addEventListener('change', async () => {
        const picked = file.files?.[0];
        file.value = '';
        if (!picked)
            return;
        say('');
        try {
            await (await import("./importSheet.js?v=0.81.0")).openPackFile(picked, { onDone(message) {
                    if (state.alive) {
                        say(message);
                        paint();
                    }
                } });
        }
        catch (error) {
            if (state.alive)
                say(errorText(error), 'error');
        }
    });
    const unpack = h('button', { type: 'button', class: 'sx-as-link', text: sxT("ZZ1h4y"), attrs: { 'aria-label': sxT("AZq4kmte_j9q3EuNU4XnYj7f") }, on: { click: () => file.click() } });
    const ready = currentPersonaId().catch(() => '').then(id => {
        if (!state.alive)
            return;
        state.currentId = id || '';
        state.cardName = currentCardName();
        paint();
    });
    const tidy = h('button', { type: 'button', class: 'sx-ai-btn' }, rabbitFace(22), sxT("si0LfynxJzw"));
    async function openTidy() {
        await ready.catch(() => { });
        const { openTidySheet } = await import("./tidySheet.js?v=0.81.0");
        if (!state.alive)
            return;
        openTidySheet({ currentId: state.currentId, onDone(message, undo) {
                if (state.alive) {
                    say(message, 'ok', undo);
                    paint();
                }
            } });
    }
    tidy.addEventListener('click', openTidy);
    api.openTidy = openTidy;
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, renderNav(api, 'library').nodes, tools, h('div', { class: 'sx-body' }, note, list, nativeRow, bar));
    tools.append(h('div', { class: 'sx-lib-toprow' }, h('label', { class: 'sx-lib-search' }, icon('search', 18), search), multi, tidy), modes, h('div', { class: 'sx-lib-filter' }, chips, unpack, file));
    return { node, dispose() {
            state.alive = false;
            clearTimeout(timer);
            if (api.openTidy === openTidy)
                delete api.openTidy;
        } };
}
export { renderLibraryPage };
