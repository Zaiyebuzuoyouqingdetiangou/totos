import { sxT } from "../textTable.js?v=0.87.0";
import { e as errorText } from "./idle.js?v=0.87.0";
import { ak as makeShelf, a9 as once, q as oldLocal, x as dropOldLocal, Y as getJob, cb as textKey, y as report } from "./chat.js?v=0.87.0";
import { a9 as cutSuffix, a8 as sendWhole } from "./ball.js?v=0.87.0";
import { h as readCard, l as loadCard, j as settingsForModel } from "./helper.js?v=0.87.0";
export { k as handsOff } from "./helper.js?v=0.87.0";
import "./boot.js?v=0.87.0";
import "./panel.js?v=0.87.0";
const OLD_KEY = 'totos_discuss_v1';
const MAX_THREADS = 8;
const MAX_LOG = 40;
const shelf = makeShelf('discuss', MAX_THREADS);
const listeners = new Set();
const state = { status: 'idle', chars: 0, key: '' };
const thread = { key: '', log: [], loaded: false, loading: null };
let controller = null;
const moveOld = once(async () => {
    const old = oldLocal(OLD_KEY);
    if (old === null)
        return;
    const threads = old && typeof old === 'object' && !Array.isArray(old) ? Object.entries(old).filter(([, entry]) => Array.isArray(entry?.log)) : [];
    let ok = true;
    if (threads.length) {
        const have = await shelf.list();
        for (const [key, entry] of threads.sort((a, b) => (Number(a[1].at) || 0) - (Number(b[1].at) || 0))) {
            if (have.some(item => item.key === key))
                continue;
            ok = await shelf.put(key, { log: entry.log.slice(-MAX_LOG) }, { at: Number(entry.at) || 1 }) && ok;
        }
        if (ok)
            await shelf.list();
    }
    if (ok)
        dropOldLocal(OLD_KEY);
});
async function fromBefore(key) {
    const job = getJob();
    if (key !== textKey(job.output))
        return [];
    for (const old of job.was) {
        const saved = await shelf.get(old);
        if (!saved?.log?.length)
            continue;
        saveThread(key, saved.log);
        shelf.remove(old);
        return saved.log;
    }
    return [];
}
function loadThread(key) {
    if (thread.key === key && (thread.loaded || thread.loading))
        return thread.loading || Promise.resolve(thread.log);
    Object.assign(thread, { key, log: [], loaded: false });
    const loading = (async () => {
        let log = [];
        try {
            await moveOld();
            const saved = await shelf.get(key);
            log = Array.isArray(saved?.log) ? saved.log : await fromBefore(key);
        }
        catch (error) {
            report(error);
        }
        if (thread.loading === loading)
            Object.assign(thread, { log, loaded: true, loading: null });
        emit();
        return thread.key === key ? thread.log : log;
    })();
    thread.loading = loading;
    return loading;
}
function saveThread(key, log) {
    return shelf.save(key, { log: log.slice(-MAX_LOG) }, { at: Date.now() });
}
function loadThreadFor(text) {
    return loadThread(textKey(text));
}
function threadFor(text) {
    const key = textKey(text);
    if (thread.key === key && thread.loaded)
        return thread.log;
    loadThread(key);
    return [];
}
function getDiscuss() {
    return { ...state };
}
function watchDiscuss(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    for (const fn of listeners) {
        try {
            fn(getDiscuss());
        }
        catch { }
    }
}
function cannotDiscuss() {
    const job = getJob();
    if (job.status === 'running')
        return sxT("GzlSFNuILpo7T3w7YUQfbOY1_Y-z-pJOftv");
    if (!String(job.output || '').trim())
        return sxT("Ed9DYXqZRJ6zNUm2ZRV0Ai7Eb-BSX_fVwSduu8dEWsQ3kQSk-FniRQ1LIvGFQuDISbTHTuE81CdC9gOoS9R7tpbKIq5qpe98Wzf");
    return '';
}
async function askDiscuss(text, quote = '') {
    const said = String(text || '').trim();
    if (!said || state.status === 'thinking')
        return false;
    const problem = cannotDiscuss();
    if (problem)
        throw new Error(problem);
    const profile = getJob().output;
    const key = textKey(profile);
    Object.assign(state, { status: 'thinking', chars: 0, key });
    const own = controller = new AbortController();
    const log = await loadThread(key);
    const before = log.map(item => ({ who: item.who, text: [item.quote ? (sxT("XOk") + String(item.quote) + sxT("Xqk")) : '', item.text, item.revise ? (sxT("70OXJH0oEZl1rssuzKHW8nz6QPGhleOXery") + String(item.revise) + sxT("Tz7")) : ''].filter(Boolean).join('\n') }));
    log.push({ id: `u${Date.now()}`, who: 'user', text: said, ...(quote ? { quote: String(quote).slice(0, 1200) } : {}) });
    saveThread(key, log);
    emit();
    let why = '';
    const because = text => (text.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    try {
        const card = await readCard();
        const digest = card.available ? (await loadCard(card.cardKey)).digest || null : null;
        const { buildDiscussRequest, parseDiscussReply } = await import("./assistantDiscuss.js?v=0.87.0");
        const request = buildDiscussRequest({ profile, settings: settingsForModel(), digest, log: before, user: said, quote });
        const whole = await sendWhole({
            system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal: own.signal, helper: true,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        why = whole.why;
        const reply = parseDiscussReply(whole.text);
        log.push({ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, ...(reply.revise ? { revise: reply.revise } : {}) });
        if (reply.cut)
            log.push({ id: `n${Date.now()}`, who: 'note', text: (await import("./ball.js?v=0.87.0").then(n => n.c7)).CUT_NOTE + cutSuffix(why), retry: { text: said, quote } });
    }
    catch (error) {
        if (own.signal.aborted)
            log.push({ id: `n${Date.now()}`, who: 'note', text: sxT("pNMkdOK68t4") });
        else {
            const text = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
            log.push({ id: `n${Date.now()}`, who: 'note', text: text + because(text), retry: { text: said, quote } });
        }
    }
    finally {
        if (controller === own)
            controller = null;
        const now = textKey(getJob().output);
        const follow = now !== key && getJob().was.includes(key);
        saveThread(follow ? now : key, log);
        if (follow) {
            shelf.remove(key);
            Object.assign(thread, { key: now, log, loaded: true, loading: null });
        }
        Object.assign(state, { status: 'idle', chars: 0 });
        emit();
    }
    return true;
}
function stopDiscuss() {
    controller?.abort();
}
async function clearDiscuss() {
    const key = textKey(getJob().output);
    if (thread.key === key)
        Object.assign(thread, { log: [], loaded: true, loading: null });
    emit();
    await moveOld();
    return shelf.remove(key);
}
async function reviseWith(how) {
    const { startSpend } = await import("./helper.js?v=0.87.0").then(n => n.u);
    await startSpend({ do: 'rewrite', how });
}
export { askDiscuss, cannotDiscuss, clearDiscuss, getDiscuss, loadThreadFor, textKey as profileKey, reviseWith, stopDiscuss, threadFor, watchDiscuss };
