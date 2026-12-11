import { sxT } from "../textTable.js?v=0.33.0";
import { errorText } from "../shared/text.js?v=0.33.0";
import { sendChat } from "../connection/send.js?v=0.33.0";
import { currentPersona, writeCurrentDescription } from "../host/personas.js?v=0.33.0";
import { readWorldBook, loadRawWorldBook, saveWorldBook, bookTask } from "../host/worldInfo.js?v=0.33.0";
import { freshKeys } from "../personaWrite/entryKeys.js?v=0.33.0";
import { speakerNames } from "../personaWrite/speakers.js?v=0.33.0";
import { storyRange, markStory } from "./story.js?v=0.33.0";
import { splitChange } from "./changeView.js?v=0.33.0";
const listeners = new Set();
const logs = new Map();
const state = { status: 'idle', chars: 0, personaId: '', personaName: '' };
let controller = null;
let core = null;
const loadCore = () => (core ??= import("../prompt/core/lib/assistantSupplement.js?v=0.33.0"));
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
            parts.push({ id: `wb:${entry.uid}`, title: entry.title, text: entry.content });
        }
    }
    return parts;
}
const said = item => (item.who === 'user' ? item.text : [item.text, item.conflict, item.edit?.after].filter(Boolean).join('\n'));
async function converse(persona, log, retry, maxTokens, make) {
    Object.assign(state, { status: 'thinking', chars: 0 });
    emit();
    const own = controller = new AbortController();
    try {
        const parts = await readParts(persona);
        const { request, take } = await make(parts, await loadCore());
        const raw = await sendChat({
            system: request.systemPrompt, user: request.userPrompt, maxTokens, signal: own.signal,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        const proposal = edit => ({ edit, where: parts.find(part => part.id === edit.part).title, book: persona.lorebook || '', personaId: persona.id, status: 'proposed' });
        log.push(...take(raw, proposal));
    }
    catch (error) {
        log.push({ id: `n${Date.now()}`, who: 'note', text: own.signal.aborted ? sxT("pNMkdOK68t4") : errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")), ...(own.signal.aborted ? {} : retry) });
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
    const siblings = item => !!target?.story && item !== target && item.story?.run === target.story.run;
    const before = [...log.filter(item => item.who !== 'note' && item !== target && !(siblings(item) && item.edit)), ...(target ? [target] : [])].map(item => ({ who: item.who, text: said(item) }));
    for (const item of log)
        if (item.status === 'proposed' && !siblings(item))
            item.status = 'dropped';
    log.push({ id: `u${Date.now()}`, who: 'user', text: words });
    await converse(persona, log, { retry: words }, 2000, (parts, core) => ({
        request: core.buildSupplementRequest({ parts, user: words, log: before }),
        take(raw, proposal) {
            const reply = core.parseSupplementReply(raw, parts.map(part => part.id));
            return [{ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict, ...(reply.edit ? { ...proposal(reply.edit), ...(target?.story ? { story: target.story } : {}) } : {}) }];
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
    await converse(persona, log, { retryStory: true }, 3000, (parts, core) => ({
        request: core.buildSupplementRequest({ parts, user: '', story: { messages: range.messages } }),
        take(raw, proposal) {
            const reply = core.parseSupplementReply(raw, parts.map(part => part.id), { story: true });
            const now = Date.now();
            const story = { chat: range.chat, upTo: range.total, run: `s${now}` };
            if (!reply.edits.length)
                markStory(story.chat, story.upTo);
            return [{ id: `x${now}`, who: 'xiaowa', text: reply.say }, ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, story, ...proposal(edit) }))];
        },
    }));
    return true;
}
export function stopSupplement() {
    controller?.abort();
}
async function readPart(item) {
    if (item.edit.part === 'desc')
        return { text: String((await currentPersona())?.description || '') };
    const data = await loadRawWorldBook(item.book);
    const entry = data?.entries?.[item.edit.part.slice(3)];
    if (!entry)
        throw new Error(sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCHBaTkG"));
    return { text: String(entry.content || ''), data, entry };
}
async function writePart(item, part, next) {
    if (item.edit.part === 'desc') {
        await writeCurrentDescription(next);
        return;
    }
    const keys = freshKeys(part.entry, { before: part.text, after: next, skip: speakerNames() });
    if (keys)
        part.entry.key = keys;
    part.entry.content = next;
    await saveWorldBook(item.book, part.data);
}
async function samePersona(item) {
    const persona = await currentPersona();
    if (persona?.id !== item.personaId)
        throw new Error(sxT("PwJVD29OPYSpWoe0b6Jj05T0YoaKf1sBZYp55ACB4DpGEy1GH9MPgOyKcqNGETxbDLyNJ2P0"));
}
async function guarded(item, run) {
    if (item.busy)
        return;
    item.busy = true;
    item.error = '';
    emit();
    try {
        await run();
    }
    catch (error) {
        item.error = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
    }
    item.busy = false;
    emit();
}
export async function writeSupplement(itemId) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (!item?.edit || item.status !== 'proposed')
        return;
    await guarded(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore();
        const { part, next } = await bookTask(async () => {
            const read = await readPart(item);
            const changed = applySupplement(read.text, item.edit);
            if (changed === null)
                throw new Error(sxT("mqHdabGFli0JfMWx2mY3WB9SAfaTPb7ykSuIRUOfwu5CV95P7z6YrvWQpZs2XvbR2uq-5-a_NqTddaTDoUGM5uus"));
            await writePart(item, read, changed);
            return { part: read, next: changed };
        });
        Object.assign(item, { status: 'written', undo: { before: part.text, after: next } });
        if (item.story)
            markStory(item.story.chat, item.story.upTo);
    });
}
export async function editWritten(itemId, added) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (!item?.undo || item.status !== 'written')
        return false;
    const parts = splitChange(item.edit.before, item.edit.after);
    const after = parts.head + String(added ?? '') + parts.tail;
    if (after === item.edit.after)
        return false;
    let done = false;
    await guarded(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore();
        const edit = { ...item.edit, after };
        const whole = await bookTask(async () => {
            const part = await readPart(item);
            if (part.text !== item.undo.after)
                throw new Error(sxT("-r53GWpdUhJfYIQQlYb20_mZG1b-aVhesbgevZzOzAfH9c93cZwp06tI6Oq84x3sNvDN5lRVCmGpqs-7"));
            const next = applySupplement(item.undo.before, edit);
            if (next === null)
                throw new Error(sxT("RCMXLMDwcGmlr6Sjd0KpIhZtLJ01biOXftv"));
            await writePart(item, part, next);
            return next;
        });
        Object.assign(item, { edit, edited: true, undo: { before: item.undo.before, after: whole } });
        done = true;
    });
    return done;
}
export async function undoSupplement(itemId) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (!item?.undo || item.status !== 'written')
        return;
    await guarded(item, async () => {
        await samePersona(item);
        await bookTask(async () => {
            const part = await readPart(item);
            if (part.text !== item.undo.after)
                throw new Error(sxT("-r53GWpdUhJfYIQQlYb20_mZG1b-aVhesbgevZzOEWjixtPw0QCp06tI6Oq84x3sNvDN5lRVCmGpqs-7"));
            await writePart(item, part, item.undo.before);
        });
        item.status = 'undone';
    });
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
