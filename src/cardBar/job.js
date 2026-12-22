import { sxT } from "../textTable.js?v=0.58.1";
import { sendChat } from "../connection/send.js?v=0.58.1";
import { errorText } from "../shared/text.js?v=0.58.1";
import { readJson, writeJson, report } from "../storage/files.js?v=0.58.1";
import { trackTask } from "../generate/pill.js?v=0.58.1";
const FILE = 'cardbar';
const listeners = new Set();
let controller = null;
let restored = false;
const state = { status: 'idle', step: '', error: '', fault: '', last: '', source: null, wish: '', plan: null, draw: null };
function set(change) {
    Object.assign(state, change);
    for (const fn of listeners) {
        try {
            fn({ ...state });
        }
        catch { }
    }
}
const persist = () => { if (state.plan)
    writeJson(FILE, { source: state.source, wish: state.wish, plan: state.plan, draw: state.draw, fault: state.fault, last: state.last }); };
async function restore() {
    let saved = null;
    try {
        saved = await readJson(FILE);
    }
    catch (error) {
        report(error);
    }
    if (state.status === 'idle' && saved?.plan?.vars && saved.plan.looks?.[0])
        set({ status: 'done', source: saved.source || null, wish: String(saved.wish || ''), plan: saved.plan, draw: saved.draw || null, fault: String(saved.fault || ''), last: String(saved.last || '') });
}
export function getCardBar() {
    if (!restored) {
        restored = true;
        restore();
    }
    return { ...state };
}
export function watchCardBar(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
async function ask(request, onText) {
    controller = new AbortController();
    try {
        return await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal: controller.signal, onText });
    }
    finally {
        controller = null;
    }
}
const stopped = error => error?.name === 'AbortError';
const idle = () => { if (state.status === 'running')
    throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna")); };
export async function startCardBar({ source, wish = '' }) {
    idle();
    const core = await import("../prompt/core/lib/cardBarOnce.js?v=0.58.1");
    const planCore = await import("../prompt/core/lib/cardBar.js?v=0.58.1");
    const pick = 1 + Math.floor(Math.random() * 3);
    const request = core.buildCardBarRequest({ card: source.card, wish, pick });
    const before = { ...state };
    set({ status: 'running', step: 'plan', error: '', fault: '', last: '', source: { avatar: source.avatar, name: source.name }, wish: String(wish || '').trim(), plan: null, draw: null });
    const onText = text => {
        const part = state.step === 'plan' && text.match(/<plan>([\s\S]*?)<\/plan>/i)?.[1];
        if (!part)
            return;
        try {
            set({ plan: planCore.parseCardPlan(part, { pick }), step: 'draw' });
        }
        catch { }
    };
    try {
        const reply = core.parseCardBarReply(await ask(request, onText), { pick });
        set({ status: 'done', step: '', plan: reply.plan, draw: reply.draw, fault: reply.error, last: reply.last });
    }
    catch (error) {
        if (state.plan)
            set({ status: 'done', step: '', fault: stopped(error) ? sxT("Of-TCCImem2UzDBBBfWfUlXKPhFVGSJxftv") : errorText(error, sxT("8GCuKj3-AALEnMuldu6GrBDl")) });
        else if (stopped(error))
            set({ ...before, status: before.plan ? 'done' : 'idle', step: '' });
        else
            set({ status: 'error', step: '', error: errorText(error, sxT("8vTskAcbW9mlEqAPlRiBL4FXqVf")) });
    }
    persist();
}
export async function redrawCardBar({ source, wish }) {
    idle();
    const core = await import("../prompt/core/lib/cardBarDraw.js?v=0.58.1");
    const want = typeof wish === 'string' ? wish.trim() : state.wish;
    const request = core.buildCardDrawRequest({ plan: state.plan, card: source.card, wish: want, last: state.last });
    set({ status: 'running', step: 'draw', fault: '', wish: want });
    try {
        set({ status: 'done', step: '', draw: core.parseCardDraw(await ask(request), state.plan), last: '' });
    }
    catch (error) {
        const rest = state.draw ? sxT("nyqz79MelDskE-NihmG") : '';
        set({ status: 'done', step: '', fault: stopped(error) ? (state.draw ? '' : sxT("Of-TCCImem2UzDBBBfWfUlXKPhFVGSJxftv")) : `${errorText(error, sxT("8GCuKj3-AALEnMuldu6GrBDl"))}${rest}`, last: error?.last || state.last });
    }
    persist();
}
export async function reviseCardBar({ source, change }) {
    idle();
    const core = await import("../prompt/core/lib/cardBarRevise.js?v=0.58.1");
    const request = core.buildCardReviseRequest({ plan: state.plan, draw: state.draw, card: source.card, change });
    set({ status: 'running', step: 'revise', fault: '' });
    try {
        const reply = core.parseCardReviseReply(await ask(request), state.plan);
        if (!reply.draw)
            throw new Error((sxT("qYwQSWreszn8S1tNZghMWy") + String(reply.error)));
        set({ status: 'done', step: '', plan: reply.plan, draw: reply.draw, last: '' });
        persist();
        return true;
    }
    catch (error) {
        set({ status: 'done', step: '', fault: stopped(error) ? '' : ("" + String(errorText(error, sxT("Fp06Mspa8t4"))) + sxT("nyqz79MelDskE-NihmG")) });
        return false;
    }
}
export function adoptCardBar({ source, plan, draw }) {
    idle();
    set({ status: 'done', step: '', error: '', fault: '', last: '', source: { avatar: source.avatar, name: source.name }, wish: '', plan, draw });
    persist();
}
export function stopCardBar() {
    controller?.abort();
}
trackTask({
    key: 'cardbar',
    texts: { busy: sxT("LwTf4jmQrgz-7cNibIU"), ok: sxT("lQtD1ct5gC1DZ1Ei0sr5BI"), bad: sxT("lQtD1ct5gC1DZSbXV9VnrI") },
    state: () => ({ busy: state.status === 'running', ok: state.status === 'error' || state.fault ? false : state.status === 'done' ? !!state.draw : undefined }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-cb-body')?.offsetParent,
});
