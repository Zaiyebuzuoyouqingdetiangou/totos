import { sxT } from "../textTable.js?v=0.66.0";
import { ap as readFacts, x as listPersonas, at as personaSummary, au as tagsOf, aq as resolveGroup, aI as tagSizes, e as errorText, P as h, aK as TAG_MAX, aL as cleanTag, V as formatCount, aN as deletePersona, z as forgetPersona, a3 as refreshPersonaList, aQ as applyMany } from "./idle.js?v=0.66.0";
import { ab as trackTask, o as openSheet } from "./panel.js?v=0.66.0";
import { t as tapTwice } from "./helper.js?v=0.66.0";
import { u as rabbitFace } from "./boot.js?v=0.66.0";
import { l as listCharacters, W as sendChat } from "./chat.js?v=0.66.0";
import { f as findTwins } from "./twins.js?v=0.66.0";
import "./ball.js?v=0.66.0";
function tidySnapshot() {
    const facts = readFacts();
    const personas = listPersonas().map(persona => ({
        ...persona,
        card: resolveGroup(persona, facts),
        tags: tagsOf(persona.id),
        summary: personaSummary(persona.id, persona.description),
        links: persona.connections.filter(link => link?.type === 'character').map(link => facts.cardNames.get(link.id)).filter(Boolean),
    }));
    return {
        personas,
        cards: [...new Set(listCharacters().map(card => card.name))],
        tags: [...tagSizes(personas.map(persona => persona.id)).keys()],
        twins: findTwins(personas),
    };
}
async function askTidy(snapshot, { signal, onText } = {}) {
    const { buildTidyRequest, parseTidyReply, TIDY_LIMITS } = await import("./assistantTidy.js?v=0.66.0");
    const request = buildTidyRequest({
        personas: snapshot.personas.map(({ id, name, title, card, tags, links, summary }) => ({ id, name, title, card, tags, links, summary })),
        cards: snapshot.cards, tags: snapshot.tags,
    });
    const raw = await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal, onText });
    const reply = parseTidyReply(raw, Object.fromEntries(snapshot.personas.map(persona => [persona.id, { card: persona.card, tags: persona.tags }])), { cards: snapshot.cards, tags: snapshot.tags });
    const short = name => String(name).replace(/\s+/g, ' ').trim().slice(0, TIDY_LIMITS.card);
    const full = new Map(snapshot.cards.map(name => [short(name), name]));
    return { ...reply, cards: reply.cards.map(card => ({ ...card, name: full.get(card.name) || card.name })) };
}
const job = { status: 'idle', chars: 0, reply: null, error: '' };
const listeners = new Set();
const getTidy = () => ({ ...job });
function emit() {
    for (const fn of listeners) {
        try {
            fn(getTidy());
        }
        catch { }
    }
}
function watchTidy(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function startTidy(snapshot) {
    if (job.status === 'running')
        return;
    Object.assign(job, { status: 'running', chars: 0, reply: null, error: '' });
    emit();
    askTidy(snapshot, { onText: text => { job.chars = text.length; emit(); } })
        .then(reply => Object.assign(job, { status: 'done', reply }))
        .catch(error => Object.assign(job, { status: 'error', error: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")) }))
        .finally(emit);
}
function takeTidy() {
    const { reply, error } = job;
    Object.assign(job, { status: 'idle', chars: 0, reply: null, error: '' });
    return { reply, error };
}
trackTask({
    key: 'tidy',
    texts: { busy: sxT("pKCqFRcUHFyNww"), ok: sxT("1YClSvjZOsEaIoWPD-mdBsgn"), bad: sxT("cJ12hqN7EtRX_7NM") },
    state: () => ({ busy: job.status === 'running', ok: job.status === 'done' ? true : job.status === 'error' ? false : undefined, count: job.chars }),
    watch: fn => { watchTidy(fn); },
    showing: () => !!document.querySelector('dialog[open] .sx-tidy-advice'),
});
const label = persona => `${persona.name || sxT("WEHjZbW4")}${persona.title ? ` · ${persona.title}` : ''}`;
function openTidySheet({ currentId, onDone }) {
    let alive = true;
    let unwatch = () => { };
    openSheet(sxT("zyUiYDUv8VJ0XoTxy57"), close => {
        const snapshot = tidySnapshot();
        const byId = new Map(snapshot.personas.map(persona => [persona.id, persona]));
        const gone = new Set();
        let advice = null;
        let said = '';
        const lead = h('p', { class: 'sx-note' });
        const adviceHost = h('div', { class: 'sx-tool-stack sx-tidy-advice' });
        const twinsHost = h('div', { class: 'sx-tool-stack' });
        const apply = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("koMe8Kl3HFyNww"), disabled: true });
        const live = member => member.on && byId.has(member.id) && !gone.has(member.id);
        const picked = groups => (groups || []).flatMap(group => (group.name.trim() ? group.members.filter(live).map(member => ({ id: member.id, name: group.name.trim() })) : []));
        const chosen = () => ({ cards: picked(advice?.cards).map(item => ({ id: item.id, group: item.name })), tags: picked(advice?.tags).map(item => ({ id: item.id, tag: item.name })) });
        function paintLead() {
            const { cards, tags } = chosen();
            const tagged = new Set(tags.map(item => item.id)).size;
            const pairs = snapshot.twins.filter(pair => !gone.has(pair.a.id) && !gone.has(pair.b.id)).length;
            apply.disabled = !cards.length && !tags.length;
            if (!advice) {
                lead.textContent = '';
                return;
            }
            const parts = [cards.length ? (sxT("L_v0vgla") + String(cards.length) + sxT("27fJG0VmSdFFJI")) : '', tagged ? (sxT("2n0uaI") + String(tagged) + sxT("27fJGIf0V6r2xI")) : '', pairs ? (sxT("sGTuaI") + String(pairs) + sxT("af4ph8iy-NYWD0Ln")) : ''].filter(Boolean);
            lead.textContent = parts.length ? (sxT("efGBEVla") + String(snapshot.personas.length) + sxT("27fJGGl3JXQL2I") + String(parts.join(sxT("X67"))) + sxT("4Kk")) : said || sxT("J7RJ5pQnc_6qzr7ApQNrPvSyjHastgLo");
        }
        function groupCard(group, kind) {
            const count = h('small');
            const title = h('b', { text: group.name });
            const paint = () => {
                const on = group.members.filter(live).length;
                count.textContent = kind === 'tag' && group.isNew ? ("" + String(on) + sxT("v_uaP4")) : `+${on}`;
                paintLead();
            };
            const head = h('div', { class: 'sx-tidy-head' }, title, group.isNew ? h('span', { class: 'sx-tidy-tag', text: sxT("76WAmod-") }) : null, count);
            if (group.isNew) {
                const rename = h('button', { type: 'button', class: 'sx-as-link', text: sxT("NGN1qI") });
                rename.addEventListener('click', () => {
                    const input = h('input', { value: group.name, maxLength: TAG_MAX, attrs: { 'aria-label': sxT("nFlDy3W4") } });
                    const done = () => { group.name = cleanTag(input.value) || group.name; title.textContent = group.name; input.replaceWith(title); rename.hidden = false; paint(); };
                    input.addEventListener('blur', done, { once: true });
                    input.addEventListener('keydown', event => {
                        if (event.key === 'Enter' && !event.isComposing)
                            input.blur();
                    });
                    title.replaceWith(input);
                    rename.hidden = true;
                    input.focus();
                    input.select();
                });
                head.append(rename);
            }
            const chips = group.members.filter(member => byId.has(member.id) && !gone.has(member.id)).map(member => {
                const persona = byId.get(member.id);
                const chip = h('button', { type: 'button', class: 'sx-lib-chip', attrs: { 'aria-pressed': String(member.on) } }, persona.name || sxT("WEHjZbW4"), persona.title ? h('small', { text: persona.title }) : null);
                chip.addEventListener('click', () => { member.on = !member.on; chip.setAttribute('aria-pressed', String(member.on)); paint(); });
                return chip;
            });
            paint();
            return h('div', { class: 'sx-tidy-group', dataset: { kind } }, head, h('div', { class: 'sx-lib-chips' }, chips));
        }
        function paintAdvice() {
            const column = (title, groups, kind) => {
                const cards = groups.filter(group => group.members.some(member => byId.has(member.id) && !gone.has(member.id))).map(group => groupCard(group, kind));
                return cards.length ? [h('span', { class: 'sx-label', text: title }), ...cards] : [];
            };
            adviceHost.replaceChildren(...column(sxT("U_NkS1oP"), advice.cards, 'card'), ...column(sxT("3xTAmod-"), advice.tags, 'tag'));
            paintLead();
        }
        let waitText = null;
        function follow(job) {
            if (!alive)
                return;
            if (job.status === 'running') {
                const text = job.chars ? (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(job.chars)) + sxT("v_cnTw")) : (sxT("yqyk0j59lfUfzw") + String(snapshot.personas.length) + sxT("27fJGGl3JXQerw"));
                if (waitText?.isConnected) {
                    waitText.textContent = text;
                    return;
                }
                waitText = h('span', { text });
                adviceHost.replaceChildren(h('div', { class: 'sx-tidy-wait', attrs: { role: 'status' } }, rabbitFace(), waitText));
                return;
            }
            if (job.status !== 'done' && job.status !== 'error')
                return;
            const { reply, error } = takeTidy();
            if (reply) {
                const members = group => ({ ...group, members: group.members.map(id => ({ id, on: true })) });
                advice = { cards: reply.cards.map(members), tags: reply.tags.map(members) };
                said = reply.say;
                paintAdvice();
                return;
            }
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf") });
            again.addEventListener('click', think);
            adviceHost.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: error || sxT("8GCjm7l2KkPcn46o6XR2TdDl") }), again);
        }
        function think() { startTidy(snapshot); }
        function twinCard(pair) {
            const victim = pair.b.id === currentId ? pair.a : pair.b;
            const card = h('div', { class: 'sx-tidy-pair' }, h('b', { text: `${label(pair.a)}  ⟷  ${label(pair.b)}` }), h('p', { text: pair.diff.summary }));
            const compare = h('button', { type: 'button', class: 'sx-btn', text: sxT("ZSpyIMpqi6C") });
            compare.addEventListener('click', () => openCompare(pair));
            const remove = h('button', { type: 'button', class: 'sx-btn', text: (sxT("IuUqD3g9") + String(victim.title || victim.name || sxT("WEHjZbW4")) + sxT("Xqk")), disabled: victim.id === currentId });
            const note = h('p', { class: 'sx-note', dataset: { kind: 'error' } });
            remove.addEventListener('click', async () => {
                if (!tapTwice(remove, sxT("xHeCy93X7LruTdejvxR1vkfK")))
                    return;
                remove.disabled = true;
                try {
                    await deletePersona(victim.id);
                    forgetPersona(victim.id);
                    gone.add(victim.id);
                    await refreshPersonaList();
                    onDone((sxT("pNW7dKeIhn4") + String(label(victim)) + sxT("PFuU8I")));
                    if (alive) {
                        paintTwins();
                        if (advice)
                            paintAdvice();
                    }
                }
                catch (error) {
                    note.textContent = errorText(error);
                    remove.disabled = false;
                }
            });
            card.append(h('div', { class: 'sx-row-btns' }, compare, remove), note);
            return card;
        }
        function paintTwins() {
            const pairs = snapshot.twins.filter(pair => !gone.has(pair.a.id) && !gone.has(pair.b.id));
            twinsHost.replaceChildren(...(pairs.length ? [h('span', { class: 'sx-label', text: sxT("EexenVpkbCI") }), ...pairs.map(twinCard)] : []));
            paintLead();
        }
        apply.addEventListener('click', async () => {
            const moves = chosen();
            const touched = new Set([...moves.cards, ...moves.tags].map(item => item.id)).size;
            if (!touched)
                return;
            const undo = applyMany(moves);
            await refreshPersonaList();
            close();
            onDone((sxT("sRJPWxgcn_4fzw") + String(touched) + sxT("27fJGGl3JXQBqw")), async () => { undo(); await refreshPersonaList(); });
        });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("HABI1zBi") });
        cancel.addEventListener('click', close);
        paintTwins();
        const now = getTidy();
        if (snapshot.personas.length < 2 && now.status === 'idle')
            adviceHost.replaceChildren(h('p', { class: 'sx-note', text: sxT("hglAQjHSKfrcslk-fRo7HudYWeLG4PLo") }));
        else {
            unwatch = watchTidy(follow);
            if (now.status === 'idle')
                think();
            else
                follow(now);
        }
        return [lead, adviceHost, twinsHost, h('div', { class: 'sx-row-btns' }, cancel, apply)];
    }, { onClose() { alive = false; unwatch(); } });
}
function openCompare(pair) {
    const side = (persona, lines) => h('div', { class: 'sx-tidy-side' }, h('span', { class: 'sx-label', text: (sxT("o_SIZ3g9") + String(label(persona)) + sxT("PF62yy")) }), lines.length ? [lines.slice(0, 20).map(line => h('p', { text: line })), lines.length > 20 ? h('p', { class: 'sx-note', text: (sxT("vzbUJg6Owe4") + String(lines.length - 20) + sxT("v_c2DI")) }) : null] : h('p', { class: 'sx-note', text: sxT("gYVZVNR53CFEU8r_lsAZO4") }));
    openSheet(sxT("x_TIZH_4"), () => [h('p', { class: 'sx-note', text: pair.diff.summary }), side(pair.a, pair.diff.onlyA), side(pair.b, pair.diff.onlyB)]);
}
export { openTidySheet };
