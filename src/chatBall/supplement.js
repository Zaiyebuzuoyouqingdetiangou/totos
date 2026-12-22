import { sxT } from "../textTable.js?v=0.54.0";
import { errorText } from "../shared/text.js?v=0.54.0";
import { sendWhole, cutSuffix } from "../connection/whole.js?v=0.54.0";
import { currentPersona } from "../host/personas.js?v=0.54.0";
import { readWorldBook } from "../host/worldInfo.js?v=0.54.0";
import { storyRange, markStory } from "./story.js?v=0.54.0";
import { splitChange } from "./changeView.js?v=0.54.0";
import { cardReference } from "./cardRef.js?v=0.54.0";
import { TOOLS } from "./toolList.js?v=0.54.0";
import { HELPERS } from "../personaLibrary/helperList.js?v=0.54.0";
const HERE = sxT("em5eus0EJJJV230A");
const BUTTONS = [
    { name: sxT("WzIMB_f6Kn19XZDceqG"), note: sxT("l33K1pGn4I55Q6lG0J8THlzjtaUaBf9n"), where: HERE },
    ...TOOLS.map(({ name, note }) => ({ name: (sxT("zyUiYykg87t4uLVzxlG") + String(name)), note, where: HERE })),
    ...HELPERS.map(({ title, sub }) => ({ name: title, note: sub, where: sxT("5_xJrhfet9zDljFsPcFt0mYoCzyE1ioAbkFZeVIEXLS4RE_BG1ed2R8eLw4IkYw4MLN_t_EP") })),
];
const listeners = new Set();
const logs = new Map();
const state = { status: 'idle', chars: 0, personaId: '', personaName: '' };
let controller = null;
let core = null;
export const loadCore = () => (core ??= import("../prompt/core/lib/assistantSupplement.js?v=0.54.0"));
export function getSupplement() {
    return { ...state, log: logs.get(state.personaId) || [] };
}
export function watchSupplement(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    for (const fn of listeners) {
        try {
            fn(getSupplement());
        }
        catch { }
    }
}
function logOf(id) {
    if (!logs.has(id))
        logs.set(id, []);
    return logs.get(id);
}
export const personaLog = id => logOf(id);
export function findItem(itemId) {
    return logOf(state.personaId).find(entry => entry.id === itemId);
}
export function runItems(run) {
    return run ? logOf(state.personaId).filter(item => item.run === run && (item.edit || item.keys || item.group)) : [];
}
export function pairItems(pair) {
    return pair ? logOf(state.personaId).filter(item => item.pair === pair && item.edit) : [];
}
export const notify = () => emit();
export async function refreshPersona() {
    const persona = await currentPersona();
    Object.assign(state, { personaId: persona?.id || '', personaName: persona?.name || '' });
    emit();
    return persona;
}
async function readParts(persona) {
    const parts = [];
    if (String(persona.description || '').trim())
        parts.push({ id: 'desc', title: sxT("HYfi8Hrb9WU"), text: persona.description });
    if (persona.lorebook) {
        const entries = (await readWorldBook(persona.lorebook)) || [];
        const usable = entries.filter(entry => entry.enabled && entry.content.trim());
        const ours = usable.filter(entry => entry.title.startsWith(sxT("qfljf8J4Cp4")));
        for (const entry of [...ours, ...usable.filter(entry => !ours.includes(entry))]) {
            parts.push({ id: `wb:${entry.uid}`, title: entry.title, text: entry.content, keys: entry.keys });
        }
    }
    return parts;
}
const said = item => (item.who === 'user' ? item.text : item.head ? '' : [item.text, item.conflict, item.choice, item.edit?.after, item.keys ? (sxT("379OJiFe2kg2E9I_") + String(item.keys.after.join(sxT("4qk")))) : '',
    item.group ? (sxT("LTSx-M53dEk4qw") + String(item.where) + sxT("PFu9Hw") + String(item.group.items.join(sxT("sF7")))) : ''].filter(Boolean).join('\n'));
export function entries(reply, proposal, extra = {}) {
    const now = Date.now();
    if (reply.edits.length <= 1)
        return [{ id: `x${now}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict, ...(reply.edit ? { ...proposal(reply.edit), ...extra } : {}) }];
    const run = extra.run || `r${now}`;
    return [{ id: `x${now}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict },
        ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, ...extra, run, ...proposal(edit) }))];
}
export const withCut = (reply, items) => Object.assign(items, { cut: !!reply?.cut });
export async function converse(persona, log, retry, maxTokens, make) {
    Object.assign(state, { status: 'thinking', chars: 0 });
    emit();
    const own = controller = new AbortController();
    let why = '';
    const because = text => (text.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    try {
        const parts = await readParts(persona);
        const { request, take } = await make(parts, await loadCore());
        const reply = await sendWhole({
            system: request.systemPrompt, user: request.userPrompt, maxTokens, signal: own.signal,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        const raw = reply.text;
        why = reply.why;
        const proposal = edit => ({ edit, where: parts.find(part => part.id === edit.part).title, book: persona.lorebook || '', personaId: persona.id, status: 'proposed' });
        const items = take(raw, proposal);
        log.push(...items);
        if (items.cut)
            log.push({ id: `n${Date.now()}`, who: 'note', text: (await import("../prompt/core/lib/assistantParse.js?v=0.54.0")).CUT_NOTE + cutSuffix(why), ...retry });
    }
    catch (error) {
        const said = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
        log.push({ id: `n${Date.now()}`, who: 'note', text: own.signal.aborted ? sxT("pNMkdOK68t4") : said + because(said), ...(own.signal.aborted ? {} : retry) });
    }
    finally {
        if (controller === own)
            controller = null;
        Object.assign(state, { status: 'idle', chars: 0 });
        emit();
    }
}
export async function askSupplement(text, { about = '' } = {}) {
    const words = String(text || '').trim();
    if (!words || state.status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const log = logOf(persona.id);
    const target = about ? log.find(item => item.id === about) : null;
    const siblings = item => !!target?.run && item !== target && item.run === target.run;
    const before = [...log.filter(item => item.who !== 'note' && item !== target && !(siblings(item) && item.edit)), ...(target ? [target] : [])].map(item => ({ who: item.who, text: said(item) }));
    for (const item of log)
        if (item.status === 'proposed' && !siblings(item))
            item.status = 'dropped';
    log.push({ id: `u${Date.now()}`, who: 'user', text: words });
    const card = await cardReference([words, ...before.slice(-4).map(item => item.text)].join('\n')).catch(() => null);
    await converse(persona, log, { retry: words }, 4000, (parts, core) => ({
        request: core.buildSupplementRequest({ parts, user: words, log: before, card, tools: BUTTONS }),
        take(raw, proposal) {
            const reply = core.parseSupplementReply(raw, parts.map(part => part.id));
            if (target?.run && reply.edit) {
                return withCut(reply, [{ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, ...proposal(reply.edit), run: target.run, ...(target.story ? { story: target.story } : {}) }]);
            }
            return withCut(reply, entries(reply, proposal));
        },
    }));
    return true;
}
export async function askStory() {
    if (state.status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const range = await storyRange();
    if (!range.count)
        throw new Error(sxT("oFBnxOvUGr9Ig2oLcTwjIT4c7HezINGXH47A04"));
    const log = logOf(persona.id);
    for (const item of log)
        if (item.status === 'proposed')
            item.status = 'dropped';
    log.push({ id: `u${Date.now()}`, who: 'user', text: sxT("WzIMB_f6Kn19XZDceqG") });
    const card = await cardReference(range.messages.slice(-20).map(item => item.text).join('\n')).catch(() => null);
    await converse(persona, log, { retryStory: true }, 3000, (parts, core) => ({
        request: core.buildSupplementRequest({ parts, user: '', story: { messages: range.messages }, card }),
        take(raw, proposal) {
            const reply = core.parseSupplementReply(raw, parts.map(part => part.id), { story: true });
            const now = Date.now();
            const story = { chat: range.chat, upTo: range.upTo, run: `s${now}`, more: range.rest > 0 && !reply.cut };
            if (!reply.edits.length && !reply.cut)
                markStory(story.chat, story.upTo);
            return withCut(reply, [{ id: `x${now}`, who: 'xiaowa', text: reply.say, ...(reply.edits.length ? {} : { story }) }, ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, story, run: story.run, ...proposal(edit) }))]);
        },
    }));
    return true;
}
export async function nextStory(story) {
    if (state.status === 'thinking')
        return false;
    await markStory(story.chat, story.upTo);
    return askStory();
}
export function stopSupplement() {
    controller?.abort();
}
export function proposalDraft(item) {
    return item?.edit ? splitChange(item.edit.before, item.edit.after).added : '';
}
export function editedChange(edit, added) {
    const parts = splitChange(edit.before, edit.after);
    const after = parts.head + String(added ?? '') + parts.tail;
    return after === edit.before ? null : { ...edit, after };
}
export function editProposal(itemId, added) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (item?.status !== 'proposed' || item.busy)
        return false;
    const next = editedChange(item.edit, added);
    if (!next)
        return false;
    Object.assign(item, { edit: next, edited: true, error: '' });
    emit();
    return true;
}
export function dropProposal(itemId) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (item?.status === 'proposed') {
        item.status = 'dropped';
        emit();
    }
}
