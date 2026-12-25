import { sxT } from "../textTable.js?v=0.65.1";
import { j as errorText } from "./chat.js?v=0.65.1";
import { j as chatNow, g as getContext } from "./boot.js?v=0.65.1";
import { P as currentPersona } from "./idle.js?v=0.65.1";
import { z as sendWhole, B as cutSuffix, D as cardReference } from "./ball.js?v=0.65.1";
const listeners = new Set();
const state = { busy: '', chars: 0, presses: 0, pressing: '', rounds: [], error: '', news: false, draft: '', done: 0 };
let controller = null;
let core = null;
const loadCore = () => (core ??= import("./assistantCheat.js?v=0.65.1"));
const getCheat = () => state;
function watchCheat(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function notify() {
    for (const fn of listeners) {
        try {
            fn(state);
        }
        catch { }
    }
}
const stopCheat = () => controller?.abort();
const cheatMood = () => (state.busy ? 'think' : state.news ? 'news' : 'rest');
function seenCheat() { state.news = false; }
const roundsHere = () => state.rounds.filter(round => round.chat === chatNow());
async function busy(kind, run) {
    if (state.busy)
        return false;
    const own = controller = new AbortController();
    Object.assign(state, { busy: kind, chars: 0, presses: 0, pressing: '', error: '' });
    notify();
    let why = '';
    const ctx = getContext();
    const moved = ctx?.eventTypes?.CHAT_CHANGED;
    let left = false;
    const leave = () => { left = true; own.abort(); };
    if (moved)
        ctx.eventSource?.on?.(moved, leave);
    const send = async (request, maxTokens = 4000) => {
        const reply = await sendWhole({ system: request.systemPrompt, user: request.userPrompt, maxTokens, signal: own.signal, helper: true, onText(text) { state.chars = text.length; notify(); } });
        why = reply.why;
        return reply.text;
    };
    try {
        await run(send, own.signal);
    }
    catch (error) {
        const said = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
        state.error = left ? '' : own.signal.aborted ? sxT("pNMkdOK68t4") : said + (said.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    }
    finally {
        if (moved)
            ctx.eventSource?.removeListener?.(moved, leave);
        if (controller === own)
            controller = null;
        Object.assign(state, { busy: '', chars: 0, pressing: '', news: true, done: state.done + 1 });
        notify();
    }
    return true;
}
async function around(words) {
    const persona = await currentPersona().catch(() => null);
    const card = await cardReference(words || String(persona?.description || '').slice(0, 2000)).catch(() => null);
    return { persona: persona ? { name: persona.name || '', text: persona.description || '' } : null, card };
}
export { around, busy, cheatMood, getCheat, loadCore, notify, roundsHere, seenCheat, state, stopCheat, watchCheat };
