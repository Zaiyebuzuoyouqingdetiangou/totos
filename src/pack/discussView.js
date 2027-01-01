import { sxT } from "../textTable.js?v=0.85.0";
import { N as h, S as icon, e as errorText, Y as formatCount, a7 as revealNewest } from "./idle.js?v=0.85.0";
import { z as tapTwice } from "./ball.js?v=0.85.0";
import { Y as getJob, a2 as watchJob } from "./chat.js?v=0.85.0";
import { r as rabbitRow } from "./helper.js?v=0.85.0";
import { getDiscuss, askDiscuss, stopDiscuss, reviseWith, cannotDiscuss, threadFor, clearDiscuss, watchDiscuss } from "./discuss.js?v=0.85.0";
import "./boot.js?v=0.85.0";
import "./panel.js?v=0.85.0";
const MAX_TEXT = 2000;
const STARTERS = [sxT("7k5MDxn-kfpPXtpmbD3kXI"), sxT("jka_Nn2T8oKIjftOplJ4q4"), sxT("f8aIvMiA5cU4VtzyZVhdQ4")];
function renderDiscussRoom(api) {
    const body = h('div', { class: 'sx-body sx-as-body' });
    const quoteBox = h('div', { class: 'sx-dock-quote', hidden: true });
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("gradGZEdXSt8DdKN"), attrs: { 'aria-label': sxT("jf8gN69I1n26zDTXm57") } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    const tools = h('div', { class: 'sx-dock-tools' });
    const foot = h('footer', { class: 'sx-foot' }, quoteBox, h('div', { class: 'sx-as-compose' }, input, send));
    let quote = '';
    let live = null;
    let shown = '';
    let painted = -1;
    let frame = 0;
    let alive = true;
    const fitInput = () => { input.style.height = 'auto'; input.style.height = `${Math.min(120, input.scrollHeight + 2)}px`; };
    input.addEventListener('input', fitInput);
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (window.matchMedia?.('(pointer: coarse)').matches)
            return;
        event.preventDefault();
        submit();
    });
    function setQuote(text) {
        quote = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 1200);
        const drop = h('button', { type: 'button', class: 'sx-icon-btn', attrs: { 'aria-label': sxT("pwabfd89D-uplI") } }, icon('close', 16));
        drop.addEventListener('click', () => setQuote(''));
        quoteBox.replaceChildren(h('span', { text: (sxT("XOk") + String(quote) + sxT("Xqk")) }), drop);
        quoteBox.hidden = !quote;
    }
    function ask(text, cited = quote) {
        if (getDiscuss().status === 'thinking')
            return;
        askDiscuss(text, cited).catch(error => { body.append(rabbitRow(h('p', { class: 'sx-as-say sx-as-note', text: errorText(error) }))); });
        setQuote('');
    }
    function submit() {
        const text = input.value.trim();
        if (!text)
            return;
        input.value = '';
        fitInput();
        ask(text);
    }
    send.addEventListener('click', () => (getDiscuss().status === 'thinking' ? stopDiscuss() : submit()));
    function entryView(item, busy) {
        if (item.who === 'user') {
            return h('div', { class: 'sx-as-me' }, item.quote ? h('small', { class: 'sx-dock-cite', text: (sxT("XOk") + String(item.quote) + sxT("Xqk")) }) : null, item.text);
        }
        if (item.who === 'note') {
            const parts = [h('p', { class: 'sx-as-say sx-as-note', text: item.text })];
            if (item.retry) {
                const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: busy });
                again.addEventListener('click', () => ask(item.retry.text, item.retry.quote || ''));
                parts.push(again);
            }
            return rabbitRow(...parts);
        }
        const parts = [h('p', { class: 'sx-as-say', text: item.text })];
        if (item.revise) {
            const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("ocpOe8gplHA3mJVTRNdU0w3k9EUnEdySgdnAK4"), disabled: busy || getJob().status === 'running' });
            go.addEventListener('click', () => {
                reviseWith(item.revise).then(() => api.showStage()).catch(error => { go.after(h('p', { class: 'sx-as-say sx-as-note', text: errorText(error) })); });
            });
            parts.push(h('div', { class: 'sx-as-card' }, h('small', { text: sxT("_Ye6MA_5Qvy") }), h('p', { text: item.revise }), go));
        }
        return rabbitRow(...parts);
    }
    function paint() {
        frame = 0;
        if (!alive)
            return;
        const snap = getDiscuss();
        const job = getJob();
        const busy = snap.status === 'thinking';
        const problem = cannotDiscuss();
        const log = problem ? [] : threadFor(job.output);
        const key = [problem, busy, log.length, log[log.length - 1]?.id, job.status, job.output.length].join('|');
        if (key === shown) {
            if (live)
                live.textContent = (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 120;
        const rows = [];
        if (problem)
            rows.push(rabbitRow(h('p', { class: 'sx-as-say', text: problem })));
        else if (!log.length) {
            const chips = h('div', { class: 'sx-as-chips' }, STARTERS.map(text => {
                const chip = h('button', { type: 'button', class: 'sx-as-chip', text });
                chip.addEventListener('click', () => ask(text));
                return chip;
            }));
            rows.push(rabbitRow(h('p', { class: 'sx-as-say', text: sxT("TfGBLrY__7J4xDNiCqdRju7FFogwLjn_bLYNH1XPz-0jf4EvOga4YclDFhhxxyzIHVlK90gocavt5k5yI7DtLpBTBi8MSQWJOLtMz1fCptGIMuTfw5936xrrCbWAgSB1hhfYVJmtGeb8c2WRayUk8ZKkj_D0OYSzxwmAu7bJG0U") }), chips));
        }
        const entries = problem ? [] : log.map(item => entryView(item, busy));
        rows.push(...entries);
        const last = log[log.length - 1];
        const newest = log.length > painted && last && last.who !== 'user' ? entries[entries.length - 1] : null;
        painted = log.length;
        live = busy ? h('p', { class: 'sx-as-live', text: (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw")), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(rabbitRow(live));
        body.replaceChildren(...rows);
        revealNewest(body, newest, nearBottom || busy);
        send.dataset.stop = String(busy);
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : sxT("yHo5yI"));
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
        input.disabled = !!problem;
        const clear = h('button', { type: 'button', class: 'sx-as-link', text: sxT("7p-u9EiEDTf"), hidden: !log.length || busy });
        clear.addEventListener('click', () => {
            if (tapTwice(clear, sxT("5prpO0i-mkcg_WWZ")))
                clearDiscuss();
        });
        tools.hidden = !!problem;
        tools.replaceChildren(h('span', { text: (sxT("SZydKJTT1axGdDKobPh98C_g") + String(formatCount(job.output.length)) + sxT("v_cnTw")) }), clear);
    }
    const schedule = () => {
        if (!frame)
            frame = setTimeout(paint, 120);
    };
    const unwatch = watchDiscuss(schedule);
    const unwatchJob = watchJob(schedule);
    paint();
    const node = h('div', { class: 'sx-dock-room' }, tools, body, foot);
    return {
        node,
        setQuote,
        focus() {
            if (!input.disabled)
                input.focus();
        },
        dispose() { alive = false; unwatch(); unwatchJob(); clearTimeout(frame); },
    };
}
export { renderDiscussRoom };
