import { sxT } from "../textTable.js?v=0.14.0";
import { h, icon, revealNewest } from "../shared/dom.js?v=0.14.0";
import { formatCount, errorText } from "../shared/text.js?v=0.14.0";
import { rabbitFace } from "../assistant/rabbit.js?v=0.14.0";
import { changeView } from "./changeView.js?v=0.14.0";
import { getSupplement, watchSupplement, askSupplement, stopSupplement, refreshPersona, writeSupplement, undoSupplement, dropProposal } from "./supplement.js?v=0.14.0";
const MAX_TEXT = 1000;
const row = (...children) => h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
export function supplementRoom(body, foot) {
    body.className = 'sx-body sx-as-body';
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("s2FLJPHSs-67uy"), attrs: { 'aria-label': sxT("1H7HKcpXQWuCXmr_tliKBI") } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    foot.replaceChildren(h('div', { class: 'sx-as-compose' }, input, send));
    let shown = '';
    let live = null;
    let frame = 0;
    let painted = -1;
    const fit = () => { input.style.height = 'auto'; input.style.height = `${Math.min(110, input.scrollHeight + 2)}px`; };
    input.addEventListener('input', fit);
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (window.matchMedia?.('(pointer: coarse)').matches)
            return;
        event.preventDefault();
        submit();
    });
    const ask = text => askSupplement(text).catch(error => body.append(row(h('p', { class: 'sx-as-say sx-as-note', text: errorText(error) }))));
    function submit() {
        const text = input.value.trim();
        if (!text || getSupplement().status === 'thinking')
            return;
        input.value = '';
        fit();
        ask(text);
    }
    send.addEventListener('click', () => (getSupplement().status === 'thinking' ? stopSupplement() : submit()));
    function proposal(item) {
        const card = h('div', { class: 'sx-as-card' }, changeView(item.edit, item.where || sxT("ei94Dw")));
        if (item.status === 'proposed') {
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), disabled: !!item.busy });
            write.addEventListener('click', () => writeSupplement(item.id));
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("6tiBnkeEFUy") });
            again.addEventListener('click', () => { dropProposal(item.id); ask(sxT("6tiBnkeEFUy")); });
            card.append(h('div', { class: 'sx-btn-row' }, again, write));
        }
        else if (item.status === 'written') {
            const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
            undo.addEventListener('click', () => undoSupplement(item.id));
            card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), sxT("COHG8kxklACfzw"), undo));
        }
        else
            card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
        if (item.error)
            card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
        return card;
    }
    function entry(item, busy) {
        if (item.who === 'user')
            return h('div', { class: 'sx-as-me', text: item.text });
        if (item.who === 'note') {
            const parts = [h('p', { class: 'sx-as-say sx-as-note', text: item.text })];
            if (item.retry) {
                const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: busy });
                again.addEventListener('click', () => ask(item.retry));
                parts.push(again);
            }
            return row(...parts);
        }
        return row(item.text ? h('p', { class: 'sx-as-say', text: item.text }) : null, item.conflict ? h('p', { class: 'sx-as-say sx-chat-clash', text: item.conflict }) : null, item.edit ? proposal(item) : null);
    }
    function paint() {
        frame = 0;
        const snap = getSupplement();
        const busy = snap.status === 'thinking';
        const key = [snap.personaId, busy, snap.log.length, snap.log.map(item => `${item.status || ''}${item.busy ? '*' : ''}${item.error || ''}`).join(',')].join('|');
        if (key === shown) {
            if (live)
                live.textContent = (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        const rows = snap.personaId ? [] : [row(h('p', { class: 'sx-as-say', text: sxT("Nsrqz1WdiQV1W_P8B6NtpD9hOGI9tidGELYgcEEXHeZ6rYcfLncruWUtB2AGGL-qXUB50P5pGbfKCI") }))];
        if (snap.personaId && !snap.log.length)
            rows.push(row(h('p', { class: 'sx-as-say', text: (sxT("aFjOKjg9") + String(snap.personaName) + sxT("BfSt8PYhFGj1Sr19O6kW3LTy8gaqtZuIC_4RaDMFUdilVDlcT_6-TKBMwNRNoV4M3qi3FPaZ9eojIVA3ZLBB4ItE8263q9GdlREyPckkEa9")) })));
        const entries = snap.log.map(item => entry(item, busy));
        rows.push(...entries);
        live = busy ? h('p', { class: 'sx-as-live', text: (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw")), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(row(live));
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 80;
        const last = snap.log[snap.log.length - 1];
        const newest = snap.log.length > painted && last && last.who !== 'user' ? entries[entries.length - 1] : null;
        body.replaceChildren(...rows);
        revealNewest(body, newest, nearBottom || busy || painted < 0);
        painted = snap.log.length;
        send.dataset.stop = String(busy);
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : sxT("yHo5yI"));
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
        input.disabled = !snap.personaId;
    }
    const schedule = () => { if (!frame)
        frame = setTimeout(paint, 100); };
    const unwatch = watchSupplement(schedule);
    paint();
    refreshPersona().then(() => { if (!input.disabled && !window.matchMedia?.('(pointer: coarse)').matches)
        input.focus(); }).catch(() => { });
    return {
        dispose() {
            unwatch();
            clearTimeout(frame);
        },
    };
}
