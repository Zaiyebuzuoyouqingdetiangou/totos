import { sxT } from "../textTable.js?v=0.67.0";
import { e as errorText } from "./idle.js?v=0.67.0";
import { y as cutSuffix, x as sendWhole } from "./ball.js?v=0.67.0";
import { U as makeShelf, V as once, o as oldLocal, d as dropOldLocal, b as report, I as getJob } from "./chat.js?v=0.67.0";
import { b as readCard, l as loadCard, s as settingsForModel } from "./helper.js?v=0.67.0";
export { h as handsOff } from "./helper.js?v=0.67.0";
import "./boot.js?v=0.67.0";
import "./panel.js?v=0.67.0";
const OLD_KEY = 'totos_discuss_v1';
const MAX_THREADS = 8;
const MAX_LOG = 40;
const shelf = makeShelf('discuss', MAX_THREADS);
const listeners = new Set();
const state = { status: 'idle', chars: 0, key: '' };
const thread = { key: '', log: [], loaded: false, loading: null };
let controller = null;
function profileKey(text) {
    const value = String(text || '');
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1)
        hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
    return `${value.length}:${(hash >>> 0).toString(36)}`;
}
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
function loadThread(key) {
    if (thread.key === key && (thread.loaded || thread.loading))
        return thread.loading || Promise.resolve(thread.log);
    Object.assign(thread, { key, log: [], loaded: false });
    const loading = (async () => {
        let log = [];
        try {
            await moveOld();
            const saved = await shelf.get(key);
            if (Array.isArray(saved?.log))
                log = saved.log;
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
    return loadThread(profileKey(text));
}
function threadFor(text) {
    const key = profileKey(text);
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
    const key = profileKey(profile);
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
        const { buildDiscussRequest, parseDiscussReply } = await import("./assistantDiscuss.js?v=0.67.0");
        const request = buildDiscussRequest({ profile, settings: settingsForModel(), digest, log: before, user: said, quote });
        const whole = await sendWhole({
            system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal: own.signal, helper: true,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        why = whole.why;
        const reply = parseDiscussReply(whole.text);
        log.push({ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, ...(reply.revise ? { revise: reply.revise } : {}) });
        if (reply.cut)
            log.push({ id: `n${Date.now()}`, who: 'note', text: (await import("./ball.js?v=0.67.0").then(n => n.K)).CUT_NOTE + cutSuffix(why), retry: { text: said, quote } });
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
        saveThread(key, log);
        Object.assign(state, { status: 'idle', chars: 0 });
        emit();
    }
    return true;
}
function stopDiscuss() {
    controller?.abort();
}
async function clearDiscuss() {
    const key = profileKey(getJob().output);
    if (thread.key === key)
        Object.assign(thread, { log: [], loaded: true, loading: null });
    emit();
    await moveOld();
    return shelf.remove(key);
}
async function reviseWith(how) {
    const { startSpend } = await import("./helper.js?v=0.67.0").then(n => n.m);
    await startSpend({ do: 'rewrite', how });
}
export { askDiscuss, cannotDiscuss, clearDiscuss, getDiscuss, loadThreadFor, profileKey, reviseWith, stopDiscuss, threadFor, watchDiscuss };
