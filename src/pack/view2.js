import { sxT } from "../textTable.js?v=0.86.1";
import { e as errorText, N as h, S as icon, O as iconButton, V as growing, W as autoGrow } from "./idle.js?v=0.86.1";
import { bn as lineOf, bo as pieces, bp as visibleAt, bq as renderLines, Z as renderReading, br as plain, z as tapTwice } from "./ball.js?v=0.86.1";
import { l as polishIfOn, al as sendChat, Y as getJob, _ as loadOutput } from "./chat.js?v=0.86.1";
import { a as trackTask } from "./panel.js?v=0.86.1";
import { e as getSettings } from "./boot.js?v=0.86.1";
const LABEL = new RegExp(sxT("vgcVKvYbBnMQkf-LtZwJ2Amxec6D4z_zmT8rq1krgSdrjxYMyxZdP667kte1Y8chmE9Xiu_MAZtW2tqPIhDtT4hr6mVQfK-hm5aSshAC9W-7Xy9TLBqdspNGjo20_6rsAyQzTnOCB9iuY1HIS1ANKIXW50qL3AowoKQ9PA-2BBh-Izj3SUBX_DAj9DPdd8kXoPBzy4"), "");
const SHORT = 10;
const visible = raw => { const { from, to } = lineOf(raw); return pieces(raw.slice(from, to)).map(piece => piece.text).join(''); };
const short = text => (text.length > SHORT + 1 ? `${text.slice(0, SHORT)}…` : text);
function rowsOf(text) {
    let at = 0;
    return text.split('\n').map(raw => { const row = { raw, start: at, ...lineOf(raw) }; at += raw.length + 1; return row; });
}
function itemEnd(rows, n) {
    let end = n;
    for (let i = n + 1; i < rows.length; i += 1) {
        if (rows[i].kind === 'blank')
            continue;
        if (rows[i].kind !== 'text' || !rows[i].indented || rows[i - 1].kind !== 'blank')
            break;
        end = i;
    }
    return end;
}
function under(rows, n, stops) {
    let first = n + 1;
    let last = first;
    while (last < rows.length && !stops(rows[last]))
        last += 1;
    last -= 1;
    while (first <= last && rows[first].kind === 'blank')
        first += 1;
    while (last >= first && rows[last].kind === 'blank')
        last -= 1;
    return first <= last ? { first, last } : null;
}
const endOf = row => row.start + row.to;
function unitAt(text, n) {
    const rows = rowsOf(text);
    const row = rows[n];
    if (!row || row.kind === 'blank' || row.kind === 'rule')
        return null;
    if (row.kind === 'section' || row.kind === 'sub') {
        const range = under(rows, n, next => next.kind === 'section' || (row.kind === 'sub' && next.kind === 'sub' && next.level <= row.level));
        if (!range)
            return null;
        const from = rows[range.first].start;
        return { kind: row.kind, top: n, ...range, from, to: endOf(rows[range.last]), mark: from, core: from, label: '', name: row.title || visible(row.raw), word: sxT("uXNQEE6L") };
    }
    const last = row.kind === 'item' ? itemEnd(rows, n) : n;
    const body = row.raw.slice(row.from);
    const lead = body.match(LABEL)?.[0] || '';
    const label = body.slice(lead.length).trim() || last > n ? lead : '';
    const title = label.replace(/\*\*/g, '').trim();
    return {
        kind: row.kind, first: n, last, from: row.start, to: endOf(rows[last]), mark: row.start + row.from, core: row.start + row.from + label.length, label: title,
        name: title ? title.replace(new RegExp(sxT("JFPGOPkzyi23RVC-11M664"), ""), '') : (sxT("XOk") + String(short(visible(row.raw))) + sxT("Xqk")), word: row.kind === 'item' || title ? sxT("uXNQE1o1") : sxT("uXNQE_T5"),
    };
}
function ownerOf(rows, n) {
    if (rows[n].kind !== 'text' || !rows[n].indented)
        return n;
    for (let i = n - 1; i >= 0; i -= 1)
        if (rows[i].kind === 'item')
            return itemEnd(rows, i) >= n ? i : n;
    return n;
}
function pickAt(text, a, b, words) {
    const rows = rowsOf(text);
    const lineAt = at => rows.findIndex(row => at <= row.start + row.raw.length);
    const head = lineAt(a);
    const tail = lineAt(b);
    if (head < 0 || tail < 0)
        return null;
    const pick = { from: a, to: b, text: words };
    const titled = ['section', 'sub'].includes(rows[head].kind);
    const own = titled ? null : unitAt(text, ownerOf(rows, head));
    const name = (sxT("XOk") + String(short(words.replace(/\s+/g, ' '))) + sxT("Xqk"));
    if (own && tail <= own.last)
        return { ...own, core: a < own.core ? own.mark : own.core, label: a < own.core ? '' : own.label, name, word: sxT("1Vn7drOkzcf"), pick };
    if (titled && head === tail)
        return unitAt(text, head);
    const first = own ? own.first : head;
    const end = ['section', 'sub', 'blank'].includes(rows[tail].kind) ? null : unitAt(text, ownerOf(rows, tail));
    const last = end ? end.last : tail;
    return { kind: 'lines', first, last, from: rows[first].start, to: endOf(rows[last]), mark: rows[first].start, core: rows[first].start, label: '', name, word: sxT("uXtGSBT5"), pick };
}
const indentOf = unit => ' '.repeat(unit.mark - unit.from);
function draftOf(text, unit) {
    const body = text.slice(unit.core, unit.to);
    return unit.kind === 'item' ? body.replace(/\n[ \t]+/g, '\n') : body;
}
function pickIn(text, unit) {
    const at = where => draftOf(text, { ...unit, to: Math.min(unit.to, Math.max(unit.core, where)) }).length;
    return unit.pick ? [at(unit.pick.from), at(unit.pick.to)] : [at(unit.to), at(unit.to)];
}
function putDraft(text, unit, draft) {
    const lines = plainLines(draft);
    if (!lines.length)
        return cut(text, unit);
    if (unit.kind !== 'item')
        return text.slice(0, unit.core) + lines.join('\n') + text.slice(unit.to);
    const indent = indentOf(unit);
    let out = lines[0].trim();
    for (const line of lines.slice(1))
        if (line.trim())
            out += lineOf(line).kind === 'item' ? `\n${line.trim()}` : `\n\n${indent}${line.trim()}`;
    return text.slice(0, unit.core) + out + text.slice(unit.to);
}
function plainLines(draft) {
    const lines = String(draft ?? '').replace(/\r\n?/g, '\n').split('\n').map(line => line.trimEnd());
    while (lines.length && !lines[0].trim())
        lines.shift();
    while (lines.length && !lines[lines.length - 1].trim())
        lines.pop();
    return lines;
}
function cut(text, unit) {
    const head = text.slice(0, unit.from).replace(/\n$/, '');
    const tail = text.slice(unit.to);
    if (!head)
        return tail.replace(/^\n+/, '');
    return head + (head.endsWith('\n') && tail.startsWith('\n\n') ? tail.slice(1) : tail);
}
const putPart = (text, unit, part) => text.slice(0, unit.from) + part + text.slice(unit.to);
const partOf = (text, unit) => text.slice(unit.from, unit.to);
function compare(text, unit, part) {
    for (const at of [unit.core, unit.mark]) {
        const lead = text.slice(unit.from, at);
        if (part.startsWith(lead))
            return { label: at === unit.core ? unit.label : '', old: text.slice(at, unit.to), fresh: part.slice(lead.length) };
    }
    return { label: '', old: partOf(text, unit), fresh: part };
}
function unitFrom(target, text) {
    const node = target.closest?.('li[data-line]') || target.closest?.('[data-line]');
    return node ? unitAt(text, Number(node.dataset.line)) : null;
}
function countTo(node, at, offset) {
    const range = document.createRange();
    range.selectNodeContents(node);
    range.setEnd(at, offset);
    return range.toString().length;
}
function unitFromSelection(root, text) {
    const selection = document.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed)
        return null;
    const range = selection.getRangeAt(0);
    const words = selection.toString().trim();
    if (!words || !root.contains(range.startContainer) || !root.contains(range.endContainer))
        return null;
    const lines = text.split('\n');
    const starts = [];
    lines.reduce((at, line, n) => { starts[n] = at; return at + line.length + 1; }, 0);
    let a = -1;
    let b = -1;
    for (const node of root.querySelectorAll('[data-line]')) {
        if (!range.intersectsNode(node))
            continue;
        const n = Number(node.dataset.line);
        const spots = visibleAt(lines[n]);
        const size = spots.length - 1;
        const from = node.contains(range.startContainer) ? Math.min(size, countTo(node, range.startContainer, range.startOffset)) : 0;
        const to = node.contains(range.endContainer) ? Math.min(size, countTo(node, range.endContainer, range.endOffset)) : size;
        if (to <= from)
            continue;
        if (a < 0)
            a = starts[n] + spots[from];
        b = starts[n] + spots[to - 1] + 1;
    }
    return a < 0 || b <= a ? null : pickAt(text, a, b, words);
}
const job = { status: 'idle', text: '', unit: null, want: '', tried: [], out: '', error: '', chars: 0 };
const listeners = new Set();
let controller = null;
const getPart = () => ({ ...job });
function watchPart(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function set(next) {
    Object.assign(job, next);
    for (const fn of listeners) {
        try {
            fn(getPart());
        }
        catch { }
    }
}
async function settle(out, { text, unit, want, symbol, target }) {
    const [{ selfNameOf, settleSelfName }, { settleTargetSelf }, { splitLongParagraphs }] = await Promise.all([
        import("./selfName.js?v=0.86.1"), import("./charTarget.js?v=0.86.1"), import("./paragraphs.js?v=0.86.1"),
    ]);
    const part = partOf(text, unit);
    const previous = text.slice(0, unit.from);
    const name = selfNameOf(text);
    let done = name && part.includes(name) ? out : settleSelfName(out, { previous, continues: true, self: target === 'char' ? '{{char}}' : '{{user}}' });
    done = settleTargetSelf(done, target, { previous, continues: true });
    done = await polishIfOn('persona', done, { before: previous, input: { symbol, rewriteInstruction: want, kept: part.split('\n'), worldMode: getSettings().modes?.worldMode } });
    const title = previous.match(new RegExp(sxT("IEtyIABRu1TEgEGiP2It9bo6z3SjW9Qu1Le_NQbmDovyZolOgrXPyy"), ""))?.[0] || sxT("4Eu-8I");
    return splitLongParagraphs(`## ${title}\n${done}`).split('\n').slice(1).join('\n');
}
async function startPart({ text, unit, want, tried = [], symbol = '', target = 'user' }) {
    if (job.status === 'running')
        return;
    const own = controller = new AbortController();
    set({ status: 'running', text, unit, want, tried, out: '', error: '', chars: 0 });
    try {
        const { buildPartRequest, parsePartReply } = await import("./partRewrite.js?v=0.86.1");
        const part = partOf(text, unit);
        const request = buildPartRequest({ profile: text, part, want, pick: unit.pick?.text, tried });
        const raw = await sendChat({
            system: request.systemPrompt, user: request.userPrompt, signal: own.signal, helper: true,
            maxTokens: Math.min(16000, Math.max(3000, part.length * 3)),
            onText(soFar) { set({ chars: soFar.length }); },
        });
        const out = await settle(parsePartReply(raw, part), { text, unit, want, symbol, target });
        if (own.signal.aborted)
            set({ status: 'idle' });
        else
            set({ status: 'done', out });
    }
    catch (error) {
        set(own.signal.aborted ? { status: 'idle' } : { status: 'error', error: errorText(error, sxT("8vX3jccbW9mlEqAPlRiBL4FXqVf")) });
    }
    finally {
        if (controller === own)
            controller = null;
    }
}
function dropPart() {
    controller?.abort();
    if (job.status !== 'running')
        set({ status: 'idle', text: '', unit: null, out: '', error: '' });
}
trackTask({
    key: 'part',
    texts: { busy: sxT("zyUiYUvFYgipEFeXDq7"), ok: sxT("pKCqFIhBn_TNuy"), bad: sxT("vGV4kuu6gBtvZNbXVrVnrI") },
    state: () => ({ busy: job.status === 'running', ok: job.status === 'done' ? true : job.status === 'error' ? false : undefined }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-part-foot')?.offsetParent,
});
const TWICE = 400;
const NEAR = 24;
const button = (text, run, { primary = false, mark = '' } = {}) => h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, on: { click: run } }, mark ? icon(mark, 17) : null, text);
const block = text => (text.includes('\n') ? renderLines(text.split('\n').map(raw => ({ raw, at: '' })))
    : pieces(text).map(piece => (piece.bold ? h('b', { text: piece.text }) : piece.text)));
function partEditor({ body, foot, say, openHelper }) {
    let mode = 'idle';
    let text = '';
    let unit = null;
    let own = null;
    let head = null;
    let wish = { at: '', want: '' };
    let tapped = { at: 0, x: 0, y: 0 };
    let timer = 0;
    let watchSize = null;
    const pane = body.closest('.sx-pane') || body;
    const read = () => body.querySelector(':scope > .sx-read');
    const key = () => `${unit.from}:${unit.to}:${text.length}`;
    function show(...nodes) {
        const next = h('footer', { class: 'sx-foot sx-part-foot' }, nodes);
        if (own)
            own.replaceWith(next);
        else
            foot.after(next);
        own = next;
        foot.hidden = true;
        next.addEventListener('pointerdown', event => {
            if (event.target.closest('.sx-btn'))
                event.preventDefault();
        });
    }
    const headOf = (lead, tail = '') => [lead, h('b', { text: unit.name }), ` ${unit.word}${tail}`];
    const headRow = (...said) => { head = h('span', null, said); return head; };
    function clearTint() {
        for (const node of body.querySelectorAll('[data-on]'))
            delete node.dataset.on;
    }
    const rows = (from = unit.first) => [...read().querySelectorAll('[data-line]')].filter(node => Number(node.dataset.line) >= from && Number(node.dataset.line) <= unit.last);
    function tint() {
        clearTint();
        const nodes = rows(unit.top);
        const lit = unit.kind === 'section' ? [nodes[0].closest('section')] : nodes;
        for (const node of lit)
            node.dataset.on = '';
        return nodes;
    }
    function swap(node) {
        clearTint();
        const [first, ...rest] = rows();
        const holder = first.matches('li') ? h('li', { class: 'sx-part-li', dataset: mode === 'look' ? { look: '' } : {} }, node) : node;
        first.replaceWith(holder);
        for (const other of rest)
            other.remove();
        for (const empty of read().querySelectorAll('ul, p'))
            if (!empty.childNodes.length)
                empty.remove();
        reveal(holder);
    }
    const redraw = () => read()?.replaceWith(renderReading(text));
    function reveal(node) {
        if (!node?.isConnected)
            return;
        const box = body.getBoundingClientRect();
        const at = node.getBoundingClientRect();
        if (at.bottom > box.bottom - 10)
            body.scrollTop += Math.min(at.bottom - box.bottom + 10, at.top - box.top - 10);
        else if (at.top < box.top)
            body.scrollTop -= box.top - at.top + 10;
    }
    function keepInView(node) {
        watchSize?.disconnect();
        watchSize = typeof ResizeObserver === 'function' ? new ResizeObserver(() => reveal(node)) : null;
        watchSize?.observe(body);
    }
    function picked() {
        if (mode === 'picked')
            head.replaceChildren(...headOf(sxT("PDLtn5Rkwe4")).map(part => (typeof part === 'string' ? document.createTextNode(part) : part)));
        else {
            show(h('div', { class: 'sx-part-head' }, headRow(headOf(sxT("PDLtn5Rkwe4"))), iconButton('close', sxT("HABqN6Bi"), leave)), h('div', { class: 'sx-part-three' }, button(sxT("o1Kpps2K"), edit, { mark: 'pencil' }), button(sxT("-VSHFaKfLUa"), () => ask(), { mark: 'spark' }), button(sxT("x2WPpLuB"), question, { mark: 'chat' })));
            own.style.pointerEvents = 'none';
            setTimeout(foot_ => {
                foot_.style.pointerEvents = '';
                if (mode === 'picked' && own === foot_)
                    reveal(rows()[0]);
            }, 320, own);
        }
        mode = 'picked';
        tint();
    }
    function question() {
        const quote = unit.pick?.text || rows().filter(node => !node.parentElement.closest('[data-line]')).map(node => node.textContent.trim()).join('\n');
        document.getSelection()?.removeAllRanges();
        leave();
        openHelper({ quote });
    }
    function typing(area, cancel) {
        area.addEventListener('input', () => growing(area));
        area.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !event.isComposing) {
                event.preventDefault();
                event.stopPropagation();
                cancel();
            }
        });
        return area;
    }
    function edit() {
        document.getSelection()?.removeAllRanges();
        const area = typing(h('textarea', { class: 'sx-field', rows: 1, value: draftOf(text, unit), attrs: { 'aria-label': sxT("YpqEJgpkjUf") } }), leave);
        const [from, to] = pickIn(text, unit);
        mode = 'edit';
        show(h('div', { class: 'sx-row-btns' }, button(sxT("KhwDAy"), leave), button(sxT("0zMjkzBi"), () => apply(putDraft(text, unit, area.value), area.value.trim() ? sxT("0zMjkzBi") : sxT("IuUqDFBi")), { primary: true })));
        swap(h('div', { class: 'sx-part-edit' }, unit.label ? h('b', { text: unit.label }) : null, area));
        autoGrow(area);
        keepInView(area.parentNode);
        area.focus();
        area.setSelectionRange(from, to);
    }
    function ask(error = '') {
        document.getSelection()?.removeAllRanges();
        const go = button(sxT("YpqEJgpkjUf"), () => send(), { primary: true });
        const area = typing(h('textarea', { class: 'sx-field', rows: 2, value: wish.at === key() ? wish.want : '', attrs: { 'aria-label': sxT("pJLeWxJkLUa"), placeholder: sxT("O82CoQ8cySCeFvZo_mkRQDQPVpEe_oEE0AcDphXQuAzlxpbG") } }), picked);
        const check = () => { wish = { at: key(), want: area.value }; go.disabled = !area.value.trim(); };
        area.addEventListener('input', check);
        check();
        mode = 'ask';
        show(h('div', { class: 'sx-part-head' }, headRow(headOf(sxT("wC4Uf4VKkEyfzw"))), iconButton('close', sxT("HABKVzBi"), leave)), area, error ? h('p', { class: 'sx-note', text: error, dataset: { kind: 'error' }, attrs: { role: 'alert' } }) : null, h('div', { class: 'sx-row-btns' }, button(sxT("KhwDAy"), picked), go));
        keepInView(tint()[0]);
        autoGrow(area);
        if (!error)
            area.focus();
    }
    function send(tried = []) {
        const { symbol, target } = getJob();
        startPart({ text, unit, want: wish.want, tried, symbol, target });
    }
    function wait() {
        mode = 'wait';
        show(h('div', { class: 'sx-part-head' }, headRow(headOf(sxT("pKCqFRcUkEyfzw"), '……'))), h('div', { class: 'sx-row-btns' }, button(sxT("xZujP4"), dropPart)));
        keepInView(tint()[0]);
    }
    function look(out, tried) {
        mode = 'look';
        const { label, old, fresh } = compare(text, unit, out);
        show(h('div', { class: 'sx-part-head' }, headRow(sxT("cvGu85xhmxP6DEZRO4COMrd8SmgMw4"))), h('div', { class: 'sx-part-three' }, button(sxT("Pe95Dy"), leave), button(sxT("6tiBnkeEFUy"), () => { redraw(); send([...tried, out]); }), button(sxT("WCROzg_i"), () => apply(putPart(text, unit, out), sxT("0zMjkzBi")), { primary: true })));
        const node = h('div', { class: 'sx-part-look' }, label ? h('b', { text: label }) : null, h('del', null, block(old)), h('ins', null, block(fresh)));
        swap(node);
        keepInView(node);
    }
    function apply(after, done) {
        const job = getJob();
        const before = job.output;
        const options = { status: job.status === 'running' ? 'done' : job.status, symbol: job.symbol, task: job.task, edited: true };
        if (plain(before) !== text) {
            leave();
            say(sxT("FjXD1bPm9z2UDrWuJDoGWsNoESul7lLo"), 'error');
            return;
        }
        leave();
        if (after === text || !loadOutput(after, options))
            return;
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") });
        undo.addEventListener('click', () => {
            if (getJob().output !== after) {
                say(sxT("iiygXw6JOT7ZNeTKtfopj1BPylJk9_A9RlWFc4TbLsUTm4"), 'error');
                return;
            }
            if (!tapTwice(undo, sxT("5prpO0i-mk6sUQ2l")))
                return;
            loadOutput(before, options);
            say(sxT("fnrS-5Rk8t4"), 'ok');
        });
        say(("" + String(done) + sxT("cM5HJsNkakqNK3XK")), 'ok', undo);
    }
    function leave({ gone = false } = {}) {
        const was = mode;
        mode = 'idle';
        watchSize?.disconnect();
        watchSize = null;
        own?.remove();
        own = null;
        foot.hidden = false;
        if (was === 'idle')
            return;
        if (['wait', 'look', 'ask'].includes(was))
            dropPart();
        if (gone)
            return;
        if (was === 'edit' || was === 'look')
            redraw();
        else
            clearTint();
    }
    function follow() {
        const part = getPart();
        if (part.status === 'idle') {
            if (mode === 'wait')
                ask();
            return;
        }
        if (!read() || part.text !== text) {
            if (part.status !== 'running')
                dropPart();
            return;
        }
        unit = part.unit;
        wish = { at: key(), want: part.want };
        if (part.status === 'running') {
            if (mode !== 'wait')
                wait();
        }
        else if (part.status === 'done')
            look(part.out, part.tried);
        else
            ask(part.error);
    }
    const free = () => mode === 'idle' || mode === 'picked';
    function onClick(event) {
        const root = read();
        if (!root || !free())
            return;
        const next = root.contains(event.target) ? unitFrom(event.target, text) : null;
        const again = mode === 'picked' && event.timeStamp - tapped.at < TWICE && Math.hypot(event.clientX - tapped.x, event.clientY - tapped.y) < NEAR;
        tapped = { at: event.timeStamp, x: event.clientX, y: event.clientY };
        if (again && (!next || (next.first === unit.first && next.kind === unit.kind))) {
            edit();
            return;
        }
        if (!body.contains(event.target) || event.target.closest('button, .sx-clash'))
            return;
        const selection = document.getSelection();
        if (selection && !selection.isCollapsed && root.contains(selection.anchorNode))
            return;
        if (next) {
            unit = next;
            picked();
        }
        else if (mode === 'picked')
            leave();
    }
    function onSelect() {
        clearTimeout(timer);
        timer = setTimeout(() => {
            const next = free() && read() ? unitFromSelection(read(), text) : null;
            if (next) {
                unit = next;
                picked();
            }
        }, 150);
    }
    pane.addEventListener('click', onClick);
    document.addEventListener('selectionchange', onSelect);
    const unwatch = watchPart(follow);
    return {
        arm() {
            leave({ gone: true });
            text = plain(getJob().output);
            follow();
        },
        leave,
        dispose() {
            clearTimeout(timer);
            watchSize?.disconnect();
            pane.removeEventListener('click', onClick);
            document.removeEventListener('selectionchange', onSelect);
            unwatch();
        },
    };
}
export { partEditor };
