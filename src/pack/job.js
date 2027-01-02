import { sxT } from "../textTable.js?v=0.88.0";
import { r as readPersona, e as errorText } from "./idle.js?v=0.88.0";
import { ac as personaParts, a8 as sendWhole } from "./ball.js?v=0.88.0";
import { a as trackTask } from "./panel.js?v=0.88.0";
import { a as avatarDataUrl } from "./avatarImage.js?v=0.88.0";
import "./boot.js?v=0.88.0";
import "./chat.js?v=0.88.0";
import "./helper.js?v=0.88.0";
const job = { status: 'idle', personaId: '', name: '', book: '', chars: 0, reply: null, titles: {}, error: '', left: 0, written: 0, skipped: 0, undo: null };
const listeners = new Set();
let controller = null;
const getLooks = () => ({ ...job });
function set(next) {
    Object.assign(job, next);
    for (const fn of listeners) {
        try {
            fn(getLooks());
        }
        catch { }
    }
}
function watchLooks(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
async function startLooks(personaId) {
    if (job.status === 'running')
        return;
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("o0mq1Rc-jQ-t2BiYKYPd4X-A7KTSDA3w0naAuDM7m9PsJo_XvxAfUy"));
    const own = controller = new AbortController();
    set({ status: 'running', personaId, name: persona.name || sxT("WEHjZbW4"), book: persona.lorebook || '', chars: 0, reply: null, titles: {}, error: '', left: 0, written: 0, skipped: 0, undo: null });
    try {
        const [parts, image, core] = await Promise.all([personaParts(persona), avatarDataUrl(personaId), import("./avatarLooks.js?v=0.88.0")]);
        const request = core.buildLooksRequest({ parts });
        const { text } = await sendWhole({
            system: request.systemPrompt, user: request.userPrompt, image, maxTokens: 6000, signal: own.signal,
            onText(soFar) { set({ chars: soFar.length }); },
        });
        set({ status: 'done', left: request.left || 0, reply: core.parseLooksReply(text, parts.map(part => part.id)), titles: Object.fromEntries(parts.map(part => [part.id, part.title])) });
    }
    catch (error) {
        set(own.signal.aborted ? { status: 'idle' } : { status: 'error', error: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")) });
    }
    finally {
        if (controller === own)
            controller = null;
    }
}
const stopLooks = () => controller?.abort();
const clearLooks = () => {
    if (job.status !== 'running')
        set({ status: 'idle', personaId: '', reply: null, error: '', written: 0, undo: null });
};
async function writeLooks(edits) {
    const { personaId } = job;
    let { book } = job;
    if (edits.some(edit => edit.part !== 'desc')) {
        const { checkShared } = await import("./sharedGuard.js?v=0.88.0");
        book = await checkShared(personaId, book);
        if (!book)
            return;
    }
    const [{ applyChanges, currentText }, { applySupplement }] = await Promise.all([import("./apply3.js?v=0.88.0"), import("./helper.js?v=0.88.0").then(n => n.q)]);
    const changes = [];
    let missed = 0;
    for (const id of new Set(edits.map(edit => edit.part))) {
        const part = id === 'desc' ? { kind: 'desc', personaId } : { kind: 'wb', personaId, book, uid: id.slice(3) };
        const before = await currentText(part);
        let after = before;
        for (const edit of edits.filter(item => item.part === id)) {
            const next = applySupplement(after, edit);
            if (next === null)
                missed += 1;
            else
                after = next;
        }
        if (after !== before)
            changes.push({ part, before, after });
    }
    if (!changes.length)
        throw new Error(sxT("Alu4n3-sISp6wlBjcVma1055aOTs6lqugm8baOJEMkUsythIJ4SVBeAva2YKBviZsjAzM6aRQDVJ2QkwxHf"));
    const { written, skipped } = await applyChanges(changes, sxT("rhPmhS0K2kgm16pz"));
    if (!written.length)
        throw new Error(sxT("kJRlfKdPRuZZRh2n7PKiGOOMt6MPk7BDnyei72of-7pHqVa-d8v"));
    set({ book, written: edits.length - missed, skipped: missed + skipped.length, undo: written.map(({ part, before, after }) => ({ part, before: after, after: before })) });
}
async function undoLooks() {
    if (!job.undo)
        return;
    const { applyChanges } = await import("./apply3.js?v=0.88.0");
    const { skipped } = await applyChanges(job.undo, sxT("0hafZozUeAaDj1jNUDrj_4"));
    if (skipped.length)
        throw new Error(sxT("gswQ-_dPGkvFhbdxajfP3uWJ1zdp09_LA8PrjleQPCFgF32DDBV38HlIArYMkXgVb4VsGfEzqN2km3u0gaDosf9kKN9"));
    set({ written: 0, skipped: 0, undo: null });
}
trackTask({
    key: 'looks',
    texts: { busy: sxT("cJ12h7SD_J-L1JDO"), ok: sxT("zyUiY_4z0mRaQqL6S1w"), bad: sxT("zyUiY_4zQme-NldRcOI") },
    state: () => ({ busy: job.status === 'running', ok: job.status === 'done' ? true : job.status === 'error' ? false : undefined, count: job.chars }),
    watch: fn => { watchLooks(fn); },
    showing: () => !!document.querySelector('dialog[open] .sx-looks'),
});
export { clearLooks, getLooks, startLooks, stopLooks, undoLooks, watchLooks, writeLooks };
