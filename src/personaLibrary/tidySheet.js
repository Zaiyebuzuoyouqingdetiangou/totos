import { sxT } from "../textTable.js?v=0.15.0";
import { h } from "../shared/dom.js?v=0.15.0";
import { openSheet } from "../panel/sheet.js?v=0.15.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.15.0";
import { formatCount, errorText } from "../shared/text.js?v=0.15.0";
import { rabbitFace } from "../assistant/rabbit.js?v=0.15.0";
import { deletePersona, refreshPersonaList } from "../host/personaAdmin.js?v=0.15.0";
import { assignMany, forgetPersona } from "./groups.js?v=0.15.0";
import { tidySnapshot, askTidy } from "./tidy.js?v=0.15.0";
const label = persona => `${persona.name || sxT("WEHjZbW4")}${persona.title ? ` · ${persona.title}` : ''}`;
export function openTidySheet({ currentId, onDone }) {
    const controller = new AbortController();
    let alive = true;
    openSheet(sxT("zyUiYDUv8VJ0XoTxy57"), close => {
        const snapshot = tidySnapshot();
        const byId = new Map(snapshot.personas.map(persona => [persona.id, persona]));
        const gone = new Set();
        let suggestions = null;
        let said = '';
        const lead = h('p', { class: 'sx-note' });
        const groupsHost = h('div', { class: 'sx-tool-stack' });
        const twinsHost = h('div', { class: 'sx-tool-stack' });
        const apply = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("koMe8Kl3VB-Qoy"), disabled: true });
        const chosen = () => (suggestions || []).map(group => ({ name: group.name.trim(), ids: group.members.filter(member => member.on && !gone.has(member.id)).map(member => member.id) })).filter(group => group.name && group.ids.length);
        function paintLead() {
            const moves = chosen().reduce((sum, group) => sum + group.ids.length, 0);
            const pairs = snapshot.twins.filter(pair => !gone.has(pair.a.id) && !gone.has(pair.b.id)).length;
            apply.disabled = !moves;
            if (!suggestions) {
                lead.textContent = '';
                return;
            }
            lead.textContent = moves || pairs
                ? (sxT("efGBEVla") + String(snapshot.personas.length) + sxT("27fJGGl3JXQL2I") + String([moves ? (sxT("ZNfN8e6Qwe4") + String(moves) + sxT("z-LBnVR9nFk")) : '', pairs ? (sxT("sGTuaI") + String(pairs) + sxT("af4ph8iy-NYWD0Ln")) : ''].filter(Boolean).join(sxT("X67"))) + sxT("4Kk")) : said || sxT("edRfi7TE6JPJtLN8f5VSJpz6EhdoO1bmftv");
        }
        function groupCard(group) {
            const count = h('small');
            const title = h('b', { text: group.name });
            const rename = h('button', { type: 'button', class: 'sx-as-link', text: sxT("NGN1qI") });
            const tag = h('span', { class: 'sx-tidy-tag', text: sxT("Gkt7X4") });
            const paint = () => {
                const on = group.members.filter(member => member.on && !gone.has(member.id)).length;
                const fresh = !snapshot.groups.includes(group.name.trim());
                tag.hidden = !fresh;
                count.textContent = fresh ? ("" + String(on) + sxT("v_uaP4")) : `+${on}`;
                paintLead();
            };
            rename.addEventListener('click', () => {
                const input = h('input', { value: group.name, maxLength: 30, attrs: { 'aria-label': sxT("jp01qI") } });
                const done = () => { group.name = input.value.trim() || group.name; title.textContent = group.name; input.replaceWith(title); rename.hidden = false; paint(); };
                input.addEventListener('blur', done, { once: true });
                input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.isComposing)
                    input.blur(); });
                title.replaceWith(input);
                rename.hidden = true;
                input.focus();
                input.select();
            });
            const chips = group.members.filter(member => byId.has(member.id) && !gone.has(member.id)).map(member => {
                const persona = byId.get(member.id);
                const chip = h('button', { type: 'button', class: 'sx-lib-chip', attrs: { 'aria-pressed': 'true' } }, persona.name || sxT("WEHjZbW4"), persona.title ? h('small', { text: persona.title }) : null);
                chip.addEventListener('click', () => { member.on = !member.on; chip.setAttribute('aria-pressed', String(member.on)); paint(); });
                return chip;
            });
            paint();
            return h('div', { class: 'sx-tidy-group' }, h('div', { class: 'sx-tidy-head' }, title, tag, count, rename), h('div', { class: 'sx-lib-chips' }, chips));
        }
        function paintGroups() {
            const cards = suggestions.filter(group => group.members.some(member => byId.has(member.id) && !gone.has(member.id))).map(groupCard);
            groupsHost.replaceChildren(...(cards.length ? [h('span', { class: 'sx-label', text: sxT("rhbSY4") }), ...cards] : []));
            paintLead();
        }
        async function think() {
            const live = h('span', { text: (sxT("yqyk0j59lfUfzw") + String(snapshot.personas.length) + sxT("27fJGGl3JXQerw")) });
            groupsHost.replaceChildren(h('div', { class: 'sx-tidy-wait', attrs: { role: 'status' } }, rabbitFace(), live));
            try {
                const reply = await askTidy(snapshot, { signal: controller.signal, onText: text => { live.textContent = (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(text.length)) + sxT("v_cnTw")); } });
                if (!alive)
                    return;
                suggestions = reply.groups.map(group => ({ name: group.name, members: group.members.map(id => ({ id, on: true })) }));
                said = reply.say;
                paintGroups();
            }
            catch (error) {
                if (!alive)
                    return;
                const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf") });
                again.addEventListener('click', think);
                groupsHost.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")) }), again);
            }
        }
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
                        if (suggestions)
                            paintGroups();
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
            const moves = chosen().flatMap(group => group.ids.map(id => ({ id, group: group.name })));
            if (!moves.length)
                return;
            const undo = assignMany(moves);
            await refreshPersonaList();
            close();
            onDone((sxT("a_4TDVla") + String(moves.length) + sxT("P6P8EcpXQWc5jl3DQahZO4")), async () => { undo(); await refreshPersonaList(); });
        });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("HABI1zBi") });
        cancel.addEventListener('click', close);
        paintTwins();
        if (snapshot.personas.length < 2)
            groupsHost.replaceChildren(h('p', { class: 'sx-note', text: sxT("hglAQjHSKfrcslk-fRo7HudYWeLG4PLo") }));
        else
            think();
        return [lead, groupsHost, twinsHost, h('div', { class: 'sx-row-btns' }, cancel, apply)];
    }, { onClose() { alive = false; controller.abort(); } });
}
function openCompare(pair) {
    const side = (persona, lines) => h('div', { class: 'sx-tidy-side' }, h('span', { class: 'sx-label', text: (sxT("o_SIZ3g9") + String(label(persona)) + sxT("PF62yy")) }), lines.length ? [lines.slice(0, 20).map(line => h('p', { text: line })), lines.length > 20 ? h('p', { class: 'sx-note', text: (sxT("vzbUJg6Owe4") + String(lines.length - 20) + sxT("v_c2DI")) }) : null] : h('p', { class: 'sx-note', text: sxT("gYVZVNR53CFEU8r_lsAZO4") }));
    openSheet(sxT("x_TIZH_4"), () => [h('p', { class: 'sx-note', text: pair.diff.summary }), side(pair.a, pair.diff.onlyA), side(pair.b, pair.diff.onlyB)]);
}
