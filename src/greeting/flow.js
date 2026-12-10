import { sxT } from "../textTable.js?v=0.27.0";
import { sendChat } from "../connection/send.js?v=0.27.0";
import { errorText } from "../shared/text.js?v=0.27.0";
import { getContext } from "../host/context.js?v=0.27.0";
import { currentPersona } from "../host/personas.js?v=0.27.0";
import { currentCardAvatar } from "../host/characters.js?v=0.27.0";
import { readGreetings, chatKey } from "../host/greetings.js?v=0.27.0";
import { addCardGreeting, removeCardGreeting } from "../host/cardGreetings.js?v=0.27.0";
import { greetingSlot, putGreetingInChat, countSavedGreeting, startNewChat } from "../host/chatGreeting.js?v=0.27.0";
import { readCardReferences } from "../reference/otherCard.js?v=0.27.0";
import { readWholePersona } from "../personaTools/whole.js?v=0.27.0";
const CARD_BUDGET = 40000;
export const MAX_SAMPLES = 3;
const listeners = new Set();
const state = { status: 'idle', chars: 0, text: '', error: '', revised: false, card: '', cardName: '', trope: '', samples: [], earlier: [], saved: null, used: null, seen: true };
let controller = null;
let last = null;
export function getGreeting() {
    return { ...state };
}
export function watchGreeting(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    for (const fn of listeners) {
        try {
            fn(getGreeting());
        }
        catch { }
    }
}
export function greetingMood() {
    return state.status === 'writing' ? 'think' : state.seen ? 'rest' : 'news';
}
export function markGreetingSeen() {
    if (state.seen)
        return;
    state.seen = true;
    emit();
}
export function defaultSamples(list, current) {
    const picks = list.some(item => item.index === current) ? [current] : [];
    for (const item of list)
        if (picks.length < MAX_SAMPLES && !picks.includes(item.index))
            picks.push(item.index);
    return picks.sort((a, b) => a - b);
}
export async function greetingSetup() {
    const info = await readGreetings();
    if (!info)
        return null;
    const persona = await currentPersona();
    return { avatar: info.avatar, charName: info.charName, personaName: persona?.name || String(getContext()?.name1 || ''), list: info.list.map(({ index, title }) => ({ index, title })), picks: defaultSamples(info.list, info.current) };
}
async function run(extra, { revised = false } = {}) {
    if (state.status === 'writing')
        return;
    last = () => run(extra, { revised });
    const had = state.text;
    Object.assign(state, { status: 'writing', chars: 0, error: '' });
    emit();
    const own = controller = new AbortController();
    try {
        const info = await readGreetings();
        if (!info || info.avatar !== state.card)
            throw new Error((sxT("MiYiZ7OoVzFEUw3R23ZjO4") + String(state.cardName) + sxT("ximvaB9VxG5Pkcoa3A9lFSmBSrUIHm44UX4A04")));
        const reference = await readCardReferences(info.avatar, { chat: true, budget: CARD_BUDGET });
        if (!reference)
            throw new Error(sxT("e9zt4Nbepeg9pudmnE6LXEFffsIwLsRqTtOXyiSm71u7q9TQU-MBsDY5"));
        const persona = await currentPersona();
        const whole = persona ? await readWholePersona(persona) : { text: '' };
        const core = await import("../prompt/core/lib/assistantGreeting.js?v=0.27.0");
        const request = core.buildGreetingRequest({
            references: reference.sources,
            persona: { name: persona?.name || '', text: whole.text },
            samples: state.samples.map(index => info.list.find(item => item.index === index)?.source).filter(Boolean),
            trope: state.trope, ...extra(),
        });
        const raw = await sendChat({
            system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal: own.signal,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        const text = core.finalizeGreeting(raw);
        if (had && !revised)
            state.earlier.push(had);
        Object.assign(state, { status: 'done', text, revised, saved: null, used: null, seen: false });
    }
    catch (error) {
        if (own.signal.aborted)
            Object.assign(state, { status: had ? 'done' : 'idle' });
        else
            Object.assign(state, { status: 'failed', error: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")) });
    }
    finally {
        if (controller === own)
            controller = null;
        state.chars = 0;
        emit();
    }
}
export async function writeGreeting({ trope = '', samples = [] } = {}) {
    if (state.status === 'writing')
        return;
    const info = await readGreetings();
    if (!info)
        throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
    Object.assign(state, { card: info.avatar, cardName: info.charName, trope: String(trope || '').trim(), samples: samples.slice(0, MAX_SAMPLES), text: '', earlier: [], saved: null, used: null });
    await run(() => ({}));
}
export function anotherGreeting() {
    return run(() => ({ avoid: [...state.earlier, state.text].filter(Boolean) }));
}
export function reviseGreeting(how) {
    const text = state.text;
    return run(() => ({ revise: { text, how: String(how || '').trim() } }), { revised: true });
}
export function editGreeting(next) {
    const text = String(next ?? '').trim();
    if (state.status !== 'done' || state.saved || state.used || !text || text === state.text)
        return false;
    Object.assign(state, { text, revised: true, seen: true });
    emit();
    return true;
}
export function retryGreeting() {
    return last ? last() : undefined;
}
export function stopGreeting() {
    controller?.abort();
}
export function resetGreeting() {
    if (state.status === 'writing')
        return;
    Object.assign(state, { status: 'idle', text: '', error: '', earlier: [], saved: null, used: null, seen: true });
    emit();
}
export function dismissGreetingError() {
    if (state.status !== 'failed')
        return;
    Object.assign(state, { status: state.text ? 'done' : 'idle', error: '' });
    emit();
}
export async function saveGreeting() {
    if (state.status !== 'done' || !state.text || state.saved)
        return;
    const text = state.text;
    const { index } = await addCardGreeting(state.card, text);
    const list = (await readGreetings().catch(() => null))?.list || [];
    const number = list.findIndex(item => item.index === index) + 1 || list.length || 1;
    if (state.text !== text)
        return;
    state.saved = { index, number, text };
    emit();
    if (state.used?.counted && await countSavedGreeting(state.used.chat, state.used.text))
        state.used.counted = false;
}
export async function undoSaveGreeting() {
    const saved = state.saved;
    if (!saved)
        return;
    if (!await removeCardGreeting(state.card, saved.text))
        throw new Error(sxT("SrknYaitDNPRWZxhf5XXp9fCbizJpqgCbMpSwRDbbsD9ZZHpJn6VXemi4dsScfCL1Sjpe11k9sfKCI"));
    if (state.saved !== saved)
        return;
    state.saved = null;
    emit();
    if (state.used && !state.used.counted && await countSavedGreeting(state.used.chat, state.used.text, true))
        state.used.counted = true;
}
export function usedHere() {
    return !!state.used && state.used.chat === chatKey();
}
export function useMode() {
    if (!state.card || currentCardAvatar() !== state.card)
        return 'none';
    const slot = greetingSlot();
    return slot === 'busy' ? 'new' : slot === 'none' ? 'none' : 'here';
}
export async function useGreeting() {
    if (state.status !== 'done' || !state.text)
        return;
    const mode = useMode();
    if (mode === 'none')
        throw new Error((sxT("MiYiZ7OoVzFEUw3R23ZjO4") + String(state.cardName) + sxT("ximvaB9VxG5Pkcoa3A9lFSmBSrUIHm44mq7A04")));
    const text = state.text;
    if (mode === 'new')
        await startNewChat();
    const { counted } = await putGreetingInChat(text, { savedIndex: state.saved?.index ?? null });
    if (state.text === text)
        state.used = { chat: chatKey(), text, counted };
    emit();
}
