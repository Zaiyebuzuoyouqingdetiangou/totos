import { sxT } from "../textTable.js?v=0.39.0";
import { sendChat } from "../connection/send.js?v=0.39.0";
import { trackTask } from "../generate/pill.js?v=0.39.0";
import { errorText } from "../shared/text.js?v=0.39.0";
import { readJson, writeJson, removeJson, report } from "../storage/files.js?v=0.39.0";
import { oldLocal, dropOldLocal } from "../storage/legacy.js?v=0.39.0";
const FILE = 'behavior';
const OLD_KEY = 'totos_behavior_v1';
const listeners = new Set();
let controller = null;
let restored = false;
const state = { status: 'idle', rules: [], entries: {}, error: '', chars: 0, profile: '' };
function emit() {
    const snapshot = { ...state };
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
async function restore() {
    const old = oldLocal(OLD_KEY);
    let saved = null;
    let readable = true;
    try {
        saved = await readJson(FILE);
    }
    catch (error) {
        report(error);
        readable = false;
    }
    if (old && readable && (saved || await writeJson(FILE, old)))
        dropOldLocal(OLD_KEY);
    saved ??= old;
    if (state.status === 'idle' && Array.isArray(saved?.rules) && saved.rules.length && saved.entries) {
        Object.assign(state, { status: 'done', rules: saved.rules, entries: saved.entries, profile: String(saved.profile || '') });
        emit();
    }
}
export function getBehavior() {
    if (!restored) {
        restored = true;
        restore();
    }
    return { ...state };
}
export function watchBehavior(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
export function isStale(profile) {
    return state.status === 'done' && state.profile.trim() !== String(profile || '').trim();
}
export async function startBehavior(profile) {
    if (state.status === 'running')
        throw new Error(sxT("j8uScjC4F9GCq87aunO69GBA3enwmHHxkT6VDQ-PPAmjiWkG"));
    const { buildBehavior } = await import("../prompt/behaviorRequest.js?v=0.39.0");
    const request = buildBehavior(String(profile || ''));
    const own = controller = new AbortController();
    const previous = state.status === 'done' ? { rules: state.rules, entries: state.entries, profile: state.profile } : null;
    Object.assign(state, { status: 'running', rules: [], entries: {}, error: '', chars: 0, profile: String(profile) });
    emit();
    const send = maxTokens => sendChat({
        system: request.system, user: request.user, maxTokens, signal: own.signal,
        onText(text) { state.chars = text.length; emit(); },
    });
    try {
        const book = request.parse(await send(request.maxTokens));
        Object.assign(state, { status: 'done', rules: book.rules, entries: book.entries });
        writeJson(FILE, { rules: state.rules, entries: state.entries, profile: state.profile });
    }
    catch (error) {
        const message = own.signal.aborted ? '' : errorText(error, sxT("8vqrkccbW9mlEqAPlRiBL4FXqVf"));
        if (previous)
            Object.assign(state, { status: 'done', ...previous, error: message });
        else {
            Object.assign(state, { status: message ? 'error' : 'idle', error: message });
            removeJson(FILE);
        }
    }
    finally {
        if (controller === own)
            controller = null;
        emit();
    }
}
export function stopBehavior() {
    controller?.abort();
}
trackTask({
    key: 'behavior',
    texts: { busy: sxT("6zfoB251rt4sz5NiETf"), ok: sxT("CbgQE8T7g2_c2Jj_0sr5BI"), bad: sxT("CbgQE8T7g2_c2ibXcsgnrI") },
    state: () => ({ busy: state.status === 'running', ok: state.error ? false : state.status === 'done' ? true : undefined, count: state.chars }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-bb-body')?.offsetParent,
});
