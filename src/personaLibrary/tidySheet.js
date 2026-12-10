import { sxT } from "../textTable.js?v=0.27.0";
import { h } from "../shared/dom.js?v=0.27.0";
import { openSheet } from "../panel/sheet.js?v=0.27.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.27.0";
import { formatCount, errorText } from "../shared/text.js?v=0.27.0";
import { rabbitFace } from "../assistant/rabbit.js?v=0.27.0";
import { deletePersona, refreshPersonaList } from "../host/personaAdmin.js?v=0.27.0";
import { applyMany, forgetPersona, cleanTag, TAG_MAX } from "./groups.js?v=0.27.0";
import { tidySnapshot } from "./tidy.js?v=0.27.0";
import { getTidy, watchTidy, startTidy, takeTidy } from "./tidyJob.js?v=0.27.0";
const label = persona => `${persona.name || sxT("WEHjZbW4")}${persona.title ? ` · ${persona.title}` : ''}`;
export function openTidySheet({ currentId, onDone }) {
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
                    input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.isComposing)
                        input.blur(); });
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
