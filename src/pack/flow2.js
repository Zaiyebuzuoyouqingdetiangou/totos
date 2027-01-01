import { sxT } from "../textTable.js?v=0.84.1";
import { U as characterByAvatar, O as readGreetings, cY as sendText, cZ as halfNote, l as polishIfOn, c_ as cutNote, z as chatKey, E as currentCardAvatar } from "./chat.js?v=0.84.1";
import { p as plainLines, Q as currentPersona, e as errorText } from "./idle.js?v=0.84.1";
import { r as requestHeaders, g as getContext } from "./boot.js?v=0.84.1";
import { countSavedGreeting, greetingSlot, startNewChat, putGreetingInChat } from "./chatGreeting.js?v=0.84.1";
import { aG as readCardReferences, Q as readWholePersona } from "./ball.js?v=0.84.1";
const listOf = character => (Array.isArray(character?.data?.alternate_greetings) ? character.data.alternate_greetings.map(plainLines) : []);
const whole = character => !!character && !character.shallow && !!character.data && typeof character.data === 'object';
async function saveList(avatar, next) {
    const response = await fetch('/api/characters/merge-attributes', {
        method: 'POST', headers: requestHeaders(), body: JSON.stringify({ avatar, data: { alternate_greetings: next } }),
    });
    if (!response.ok)
        throw new Error(sxT("Lhkm7MOaApOyB7_6r4jUjHqKfsIpLnnA4i2hVQhNzMlZ5feezo922LY5"));
    const ctx = getContext();
    const character = Array.isArray(ctx?.characters) ? ctx.characters.find(item => item?.avatar === avatar) : null;
    if (!whole(character))
        return;
    character.data.alternate_greetings = next;
    if (typeof character.json_data === 'string' && character.json_data) {
        try {
            const json = JSON.parse(character.json_data);
            if (!json.data || typeof json.data !== 'object')
                json.data = {};
            json.data.alternate_greetings = next;
            character.json_data = JSON.stringify(json);
            const field = document.getElementById('character_json_data');
            if (field && ctx.characters[ctx.characterId] === character)
                field.value = character.json_data;
        }
        catch { }
    }
}
async function cardOf(avatar) {
    const character = await characterByAvatar(avatar);
    if (!character)
        throw new Error(sxT("o0mYVU12w3u1XMNXMH3CUmMMYIyvKPARux96esCJqDVsJo_XvxAfUy"));
    if (!whole(character))
        throw new Error(sxT("rkqnGS84QmmsrTxB6uRiM2kCjHJZD2s2056fyvVT1c2TWWkG"));
    return character;
}
async function addCardGreeting(avatar, text) {
    const greeting = String(text || '').trim();
    if (!greeting)
        throw new Error(sxT("8vXbjyM9852ktqHIWUNmwb6uqVf"));
    const character = await cardOf(avatar);
    const next = [...listOf(character), greeting];
    await saveList(avatar, next);
    return { index: next.length };
}
async function removeCardGreeting(avatar, text) {
    const character = await cardOf(avatar);
    const list = listOf(character);
    if (!list.length || list[list.length - 1] !== plainLines(text).trim())
        return false;
    await saveList(avatar, list.slice(0, -1));
    return true;
}
const CARD_BUDGET = 40000;
const MAX_SAMPLES = 3;
const listeners = new Set();
const state = { status: 'idle', chars: 0, text: '', error: '', revised: false, card: '', cardName: '', trope: '', samples: [], earlier: [], saved: null, used: null, cut: '', seen: true };
let controller = null;
let last = null;
function getGreeting() {
    return { ...state };
}
function watchGreeting(fn) {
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
function greetingMood() {
    return state.status === 'writing' ? 'think' : state.seen ? 'rest' : 'news';
}
function markGreetingSeen() {
    if (state.seen)
        return;
    state.seen = true;
    emit();
}
function defaultSamples(list, current) {
    const picks = list.some(item => item.index === current) ? [current] : [];
    for (const item of list)
        if (picks.length < MAX_SAMPLES && !picks.includes(item.index))
            picks.push(item.index);
    return picks.sort((a, b) => a - b);
}
async function greetingSetup() {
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
        const core = await import("./assistantGreeting.js?v=0.84.1");
        const request = core.buildGreetingRequest({
            references: reference.sources,
            persona: { name: persona?.name || '', text: whole.text },
            samples: state.samples.map(index => info.list.find(item => item.index === index)?.source).filter(Boolean),
            trope: state.trope, ...extra(),
        });
        const base = { user: request.userPrompt, maxTokens: request.maxOutputTokens, finalize: core.finalizeGreeting };
        const reply = await sendText({
            ...base, system: request.systemPrompt, signal: own.signal, place: 'system',
            next: half => ({ ...base, system: request.systemPrompt + halfNote(half) }),
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        if (own.signal.aborted)
            throw new DOMException(sxT("xZCkP4"), 'AbortError');
        const text = await polishIfOn('story', core.finalizeGreeting(reply.text));
        if (had && !revised)
            state.earlier.push(had);
        Object.assign(state, { status: 'done', text, revised, saved: null, used: null, seen: false, cut: reply.cut ? (sxT("GwQ8t_fmlaXzPr2XhmG") + String(cutNote(reply)) + sxT("s7w0bzRQekva2iLY0-8Y9jynvckPceG4u-bB1wFw9_6dPzCWslRW_tzw3rI")) : '' });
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
async function writeGreeting({ trope = '', samples = [] } = {}) {
    if (state.status === 'writing')
        return;
    const info = await readGreetings();
    if (!info)
        throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
    Object.assign(state, { card: info.avatar, cardName: info.charName, trope: String(trope || '').trim(), samples: samples.slice(0, MAX_SAMPLES), text: '', earlier: [], saved: null, used: null, cut: '' });
    await run(() => ({}));
}
function anotherGreeting() {
    return run(() => ({ avoid: [...state.earlier, state.text].filter(Boolean) }));
}
function reviseGreeting(how) {
    const text = state.text;
    return run(() => ({ revise: { text, how: String(how || '').trim() } }), { revised: true });
}
function editGreeting(next) {
    const text = String(next ?? '').trim();
    if (state.status !== 'done' || state.saved || state.used || !text || text === state.text)
        return false;
    Object.assign(state, { text, revised: true, seen: true, cut: '' });
    emit();
    return true;
}
function retryGreeting() {
    return last ? last() : undefined;
}
function stopGreeting() {
    controller?.abort();
}
function resetGreeting() {
    if (state.status === 'writing')
        return;
    Object.assign(state, { status: 'idle', text: '', error: '', earlier: [], saved: null, used: null, cut: '', seen: true });
    emit();
}
function dismissGreetingError() {
    if (state.status !== 'failed')
        return;
    Object.assign(state, { status: state.text ? 'done' : 'idle', error: '' });
    emit();
}
async function saveGreeting() {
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
async function undoSaveGreeting() {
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
function usedHere() {
    return !!state.used && state.used.chat === chatKey();
}
function useMode() {
    if (!state.card || currentCardAvatar() !== state.card)
        return 'none';
    const slot = greetingSlot();
    return slot === 'busy' ? 'new' : slot === 'none' ? 'none' : 'here';
}
async function useGreeting() {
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
export { MAX_SAMPLES, anotherGreeting, defaultSamples, dismissGreetingError, editGreeting, getGreeting, greetingMood, greetingSetup, markGreetingSeen, resetGreeting, retryGreeting, reviseGreeting, saveGreeting, stopGreeting, undoSaveGreeting, useGreeting, useMode, usedHere, watchGreeting, writeGreeting };
