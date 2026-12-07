import { sxT } from "../textTable.js?v=0.13.2";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.13.2";
import { errorText } from "../shared/text.js?v=0.13.2";
import { sendChat } from "../connection/send.js?v=0.13.2";
import { getJob } from "../generate/job.js?v=0.13.2";
import { readCard, settingsForModel } from "./context.js?v=0.13.2";
import { loadCard, handsOff } from "./store.js?v=0.13.2";
const KEY = 'totos_discuss_v1';
const MAX_THREADS = 8;
const MAX_LOG = 40;
const listeners = new Set();
const state = { status: 'idle', chars: 0, key: '' };
let controller = null;
export function profileKey(text) {
    const value = String(text || '');
    let hash = 2166136261;
    for (let i = 0; i < value.length; i += 1)
        hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
    return `${value.length}:${(hash >>> 0).toString(36)}`;
}
function loadAll() {
    const all = readLocal(KEY);
    return all && typeof all === 'object' && !Array.isArray(all) ? all : {};
}
function saveThread(key, log) {
    const all = loadAll();
    all[key] = { log: log.slice(-MAX_LOG), at: Date.now() };
    const keys = Object.keys(all).sort((a, b) => (all[b].at || 0) - (all[a].at || 0));
    for (const old of keys.slice(MAX_THREADS))
        delete all[old];
    writeLocal(KEY, all);
}
export function threadFor(text) {
    const entry = loadAll()[profileKey(text)];
    return Array.isArray(entry?.log) ? entry.log : [];
}
export function getDiscuss() {
    return { ...state };
}
export function watchDiscuss(fn) {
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
export function cannotDiscuss() {
    const job = getJob();
    if (job.status === 'running')
        return sxT("GzlSFNuILpo7T3w7YUQfbOY1_Y-z-pJOftv");
    if (!String(job.output || '').trim())
        return sxT("Ed9DYXqZRJ6zNUm2ZRV0Ai7Eb-BSX_fVwSduu8dEWsQ3kQSk-FniRQ1LIvGFQuDISbTHTuE81CdC9gOoS9R7tpbKIq5qpe98Wzf");
    return '';
}
export async function askDiscuss(text, quote = '') {
    const said = String(text || '').trim();
    if (!said || state.status === 'thinking')
        return false;
    const problem = cannotDiscuss();
    if (problem)
        throw new Error(problem);
    const profile = getJob().output;
    const key = profileKey(profile);
    const log = threadFor(profile);
    const before = log.map(item => ({ who: item.who, text: item.quote ? (sxT("XOk") + String(item.quote) + sxT("PFumaI") + String(item.text)) : item.text }));
    log.push({ id: `u${Date.now()}`, who: 'user', text: said, ...(quote ? { quote: String(quote).slice(0, 1200) } : {}) });
    saveThread(key, log);
    Object.assign(state, { status: 'thinking', chars: 0, key });
    emit();
    const own = controller = new AbortController();
    try {
        const card = await readCard();
        const digest = card.available ? loadCard(card.cardKey).digest || null : null;
        const { buildDiscussRequest, parseDiscussReply } = await import("../prompt/core/lib/assistantDiscuss.js?v=0.13.2");
        const request = buildDiscussRequest({ profile, settings: settingsForModel(), digest, log: before, user: said, quote });
        const raw = await sendChat({
            system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal: own.signal,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        const reply = parseDiscussReply(raw);
        log.push({ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, ...(reply.revise ? { revise: reply.revise } : {}) });
    }
    catch (error) {
        if (own.signal.aborted)
            log.push({ id: `n${Date.now()}`, who: 'note', text: sxT("pNMkdOK68t4") });
        else
            log.push({ id: `n${Date.now()}`, who: 'note', text: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")), retry: { text: said, quote } });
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
export function stopDiscuss() {
    controller?.abort();
}
export function clearDiscuss() {
    const profile = getJob().output;
    const all = loadAll();
    delete all[profileKey(profile)];
    writeLocal(KEY, all);
    emit();
}
export async function reviseWith(how) {
    const { startSpend } = await import("./runner.js?v=0.13.2");
    await startSpend({ do: 'rewrite', how });
}
export { handsOff };
