import { sxT } from "../textTable.js?v=0.58.3";
import { h, icon, revealNewest } from "../shared/dom.js?v=0.58.3";
import { formatCount, errorText } from "../shared/text.js?v=0.58.3";
import { rabbitFace } from "../assistant/rabbit.js?v=0.58.3";
import { changeView } from "./changeView.js?v=0.58.3";
import { getSupplement, watchSupplement, askSupplement, askStory, nextStory, stopSupplement, refreshPersona, dropProposal, proposalDraft, editedChange, editProposal, runItems } from "./supplement.js?v=0.58.3";
import { writeSupplement, undoSupplement, editWritten, writeRun, undoRun } from "./supplementWrite.js?v=0.58.3";
import { storyRange } from "./story.js?v=0.58.3";
import { getContext } from "../host/context.js?v=0.58.3";
import { toolsRow, choiceLine, keysView } from "./toolsView.js?v=0.58.3";
import { groupCard } from "../wardrobeMore/view.js?v=0.58.3";
const MAX_TEXT = 1000;
const row = (...children) => h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
const CHAT_EVENTS = ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_DELETED'];
export function supplementRoom(body, foot) {
    body.className = 'sx-body sx-as-body';
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("s2FLJPHSs-67uy"), attrs: { 'aria-label': sxT("1H7HKcpXQWuCXmr_tliKBI") } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    const story = h('button', { type: 'button', class: 'sx-as-chip', text: sxT("WzIMB_f6Kn19XZDceqG"), disabled: true });
    const storyNote = h('small');
    const tools = toolsRow(error => failed(error), info => setAsk(info));
    const quick = h('div', { class: 'sx-as-quick' }, story, tools.chip, storyNote);
    const askRow = h('div', { class: 'sx-chat-askbar', hidden: true });
    foot.replaceChildren(tools.grid, quick, askRow, h('div', { class: 'sx-as-compose' }, input, send));
    let asking = null;
    function setAsk(info) {
        asking = info;
        askRow.hidden = !info;
        quick.hidden = !!info;
        input.placeholder = info ? info.ask.placeholder : sxT("s2FLJPHSs-67uy");
        input.setAttribute('aria-label', info ? ("" + String(info.name) + sxT("UHx4Mvxss-67uy")) : sxT("1H7HKcpXQWuCXmr_tliKBI"));
        if (!info) {
            askRow.replaceChildren();
            return;
        }
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("HAz1jzBi") });
        cancel.addEventListener('click', () => setAsk(null));
        askRow.replaceChildren(h('b', { text: info.name }), h('small', { text: info.ask.hint }), cancel);
        if (!input.disabled && !window.matchMedia?.('(pointer: coarse)').matches)
            input.focus();
    }
    let alive = true;
    let shown = '';
    let live = null;
    let frame = 0;
    let painted = -1;
    let editing = null;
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
    const failed = error => body.append(row(h('p', { class: 'sx-as-say sx-as-note', text: errorText(error) })));
    const ask = (text, options) => askSupplement(text, options).catch(failed);
    const record = () => askStory().catch(failed);
    story.addEventListener('click', record);
    async function paintStory() {
        let range = null;
        try {
            range = await storyRange();
        }
        catch { }
        if (!alive)
            return;
        const snap = getSupplement();
        story.disabled = !range?.count || !snap.personaId || snap.status === 'thinking';
        storyNote.textContent = !range?.total ? '' : !range.count ? sxT("mS1ta6i76nerKnuR") : range.rest ? (sxT("Ap2uaI") + String(range.from) + sxT("lE7") + String(range.to) + sxT("ki2EjUuVvhY4cpXTSwnL0ozAtaf") + String(range.rest) + sxT("v_cczw")) : (sxT("h5B9ygla") + String(range.from) + sxT("P6sxVPOcYz5OmTw-aMMJ64") + String(range.count) + sxT("v_cczw"));
    }
    function submit() {
        const text = input.value.trim();
        if (getSupplement().status === 'thinking')
            return;
        if (asking) {
            const { tool } = asking;
            input.value = '';
            fit();
            setAsk(null);
            tools.run(tool, text);
            return;
        }
        if (!text)
            return;
        input.value = '';
        fit();
        ask(text);
    }
    send.addEventListener('click', () => (getSupplement().status === 'thinking' ? stopSupplement() : submit()));
    function editor(item) {
        const written = item.status === 'written';
        const area = h('textarea', { class: 'sx-field sx-as-edit', value: editing.text, rows: 3, placeholder: sxT("F3RR2G-G4vr1eTkh5n2k-_28VnQgrVp6"), attrs: { 'aria-label': sxT("077Kij_7NDAWD3i8") } });
        const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuHwkgAm") : sxT("0zMjkzBi") });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), disabled: !!item.busy });
        const fitArea = () => { area.style.height = 'auto'; area.style.height = `${Math.min(220, area.scrollHeight + 2)}px`; };
        const check = () => { save.disabled = !!item.busy || (written ? area.value === proposalDraft(item) : !editedChange(item.edit, area.value)); };
        const close = () => { editing = null; shown = ''; paint(); };
        area.addEventListener('input', () => { editing.text = area.value; fitArea(); check(); });
        save.addEventListener('click', async () => {
            if (!written) {
                if (editProposal(item.id, area.value))
                    close();
                return;
            }
            if (await editWritten(item.id, area.value))
                close();
        });
        cancel.addEventListener('click', close);
        check();
        requestAnimationFrame(() => { fitArea(); area.focus(); });
        return h('div', { class: 'sx-as-card' }, changeView(item.edit, item.where || sxT("ei94Dw"))[0], area, item.error ? h('p', { class: 'sx-as-say sx-as-note', text: item.error }) : null, h('div', { class: 'sx-btn-row' }, cancel, save));
    }
    const editable = item => item.status === 'proposed' || item.status === 'written';
    function proposal(item) {
        if (item.keys)
            return keysCard(item);
        if (item.group)
            return groupCard(item, () => { shown = ''; paint(); });
        if (editing?.id === item.id && editable(item))
            return editor(item);
        const card = h('div', { class: 'sx-as-card' }, choiceLine(item), changeView(item.edit, item.where || sxT("ei94Dw")));
        if (item.status === 'proposed') {
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), disabled: !!item.busy });
            write.addEventListener('click', () => writeSupplement(item.id));
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("6tiBnkeEFUy") });
            again.addEventListener('click', () => { dropProposal(item.id); ask(sxT("6tiBnkeEFUy"), item.run ? { about: item.id } : undefined); });
            const own = h('button', { type: 'button', class: 'sx-btn', text: sxT("o1Kpps2K"), disabled: !!item.busy });
            own.addEventListener('click', () => { editing = { id: item.id, text: proposalDraft(item) }; shown = ''; paint(); });
            card.append(h('div', { class: 'sx-btn-row' }, again, own, write));
        }
        else if (item.status === 'written') {
            const own = h('button', { type: 'button', class: 'sx-as-link', text: sxT("o1Kpps2K"), disabled: !!item.busy });
            own.addEventListener('click', () => { item.error = ''; editing = { id: item.id, text: proposalDraft(item) }; shown = ''; paint(); });
            const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
            undo.addEventListener('click', () => undoSupplement(item.id));
            card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("MSO5Jfb3pBk") }), own, undo));
        }
        else
            card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
        if (item.error)
            card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
        return card;
    }
    function keysCard(item) {
        const card = h('div', { class: 'sx-as-card' }, keysView(item));
        if (item.status === 'proposed') {
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("6timWSup_uk"), disabled: !!item.busy });
            write.addEventListener('click', () => writeSupplement(item.id));
            card.append(h('div', { class: 'sx-btn-row' }, write));
        }
        else if (item.status === 'written') {
            const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
            undo.addEventListener('click', () => undoSupplement(item.id));
            card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("yEZjkzBi") }), undo));
        }
        else
            card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
        if (item.error)
            card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
        return card;
    }
    function runButtons(item) {
        const items = runItems(item.run);
        if (items.length < 2 || items[items.length - 1] !== item)
            return null;
        const working = items.some(one => one.busy);
        const waiting = items.filter(one => one.status === 'proposed');
        if (waiting.length) {
            const all = h('button', { type: 'button', class: 'sx-btn sx-btn-primary sx-chat-all', text: working ? sxT("WuGOSPAm") : (sxT("sn7Gn-_yNLzJKjG_") + String(waiting.length) + " " + String(item.group ? sxT("879") : sxT("qlC")) + sxT("Tz7")), disabled: working });
            all.addEventListener('click', () => writeRun(item.run));
            return all;
        }
        if (items.filter(one => one.status === 'written').length < 2)
            return null;
        const back = h('button', { type: 'button', class: 'sx-btn sx-chat-all', text: working ? sxT("AeQ4MiqIOQ4") : sxT("ceOvu6no-A8"), disabled: working });
        back.addEventListener('click', () => undoRun(item.run));
        return back;
    }
    function moreStory(item, busy) {
        const { log } = getSupplement();
        if (!item.story?.more || log[log.length - 1] !== item)
            return null;
        const wrote = !item.edit || runItems(item.run).some(one => one.status === 'written');
        const next = h('button', { type: 'button', class: 'sx-btn sx-chat-all', text: wrote ? sxT("xoR10Z5mjBVV-I") : sxT("sTznD_HpzMgfIX-j2_GBooOU5f4"), disabled: busy || !!item.busy });
        next.addEventListener('click', () => { next.disabled = true; nextStory(item.story).catch(failed); });
        return next;
    }
    function entry(item, busy) {
        if (item.who === 'user')
            return h('div', { class: 'sx-as-me', text: item.text });
        if (item.who === 'note') {
            const parts = [h('p', { class: 'sx-as-say sx-as-note', text: item.text })];
            if (item.retry || item.retryStory || item.retryTool) {
                const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: busy });
                again.addEventListener('click', () => (item.retryStory ? record() : item.retryTool ? tools.run(item.retryTool, item.retryAsk) : ask(item.retry)));
                parts.push(again);
            }
            return row(...parts);
        }
        const node = row(item.head ? h('p', { class: 'sx-chat-topic', text: item.head }) : null, item.text ? h('p', { class: 'sx-as-say', text: item.text }) : null, item.conflict ? h('p', { class: 'sx-as-say sx-chat-clash', text: item.conflict }) : null, item.edit || item.keys || item.group ? proposal(item) : null, item.run ? runButtons(item) : null, moreStory(item, busy));
        if (item.follow)
            node.classList.add('sx-as-follow');
        return node;
    }
    function paint() {
        frame = 0;
        const snap = getSupplement();
        const busy = snap.status === 'thinking';
        if (editing && !snap.log.some(item => item.id === editing.id && editable(item)))
            editing = null;
        const key = [snap.personaId, busy, snap.log.length, editing?.id || '', snap.log.map(item => `${item.status || ''}${item.busy ? '*' : ''}${item.error || ''}`).join(',')].join('|');
        if (key === shown) {
            if (live)
                live.textContent = (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        paintStory();
        const rows = snap.personaId ? [] : [row(h('p', { class: 'sx-as-say', text: sxT("Nsrqz1WdiQV1W_P8B6NtpD9hOGI9tidGELYgcEEXHeZ6rYcfLncruWUtB2AGGL-qXUB50P5pGbfKCI") }))];
        if (snap.personaId && !snap.log.length)
            rows.push(row(h('p', { class: 'sx-as-say', text: (sxT("aFjOKjg9") + String(snap.personaName) + sxT("rtrggK9-ip5_Jbs4Yw0IOJ1GpPR5O_E4GT6YvbL3TrGJ9FdPqacGy3zD6rzNz8y_VIA0n1qoiSMY4MNwNU0KnXlf606g4FelW3CCyEMsiPWfZEANd8RIOKjAW3-kFDjfIsHOVtlhSQa")) })));
        const entries = snap.log.map(item => entry(item, busy));
        rows.push(...entries);
        live = busy ? h('p', { class: 'sx-as-live', text: (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw")), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(row(live));
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 80;
        const last = snap.log[snap.log.length - 1];
        let lead = snap.log.length - 1;
        while (lead > 0 && snap.log[lead].follow)
            lead -= 1;
        const newest = snap.log.length > painted && last && last.who !== 'user' ? entries[lead] : null;
        body.replaceChildren(...rows);
        revealNewest(body, newest, nearBottom || busy || painted < 0);
        painted = snap.log.length;
        tools.paint(busy || !snap.personaId);
        send.dataset.stop = String(busy);
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : sxT("yHo5yI"));
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
        input.disabled = !snap.personaId;
    }
    const schedule = () => { if (!frame)
        frame = setTimeout(paint, 100); };
    const unwatch = watchSupplement(schedule);
    const ctx = getContext();
    const onChat = () => { paintStory(); };
    for (const name of CHAT_EVENTS) {
        const type = ctx?.eventTypes?.[name];
        if (type)
            try {
                ctx.eventSource?.on?.(type, onChat);
            }
            catch { }
    }
    paint();
    refreshPersona().then(() => { if (!input.disabled && !window.matchMedia?.('(pointer: coarse)').matches)
        input.focus(); }).catch(() => { });
    return {
        dispose() {
            alive = false;
            unwatch();
            clearTimeout(frame);
            for (const name of CHAT_EVENTS) {
                const type = ctx?.eventTypes?.[name];
                if (type)
                    try {
                        ctx.eventSource?.removeListener?.(type, onChat);
                    }
                    catch { }
            }
        },
    };
}
