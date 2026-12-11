import { sxT } from "../textTable.js?v=0.33.0";
import { sendChat } from "../connection/send.js?v=0.33.0";
import { errorText } from "../shared/text.js?v=0.33.0";
import { readJson, writeJson, report } from "../storage/files.js?v=0.33.0";
import { oldLocal, dropOldLocal } from "../storage/legacy.js?v=0.33.0";
import { trackTask } from "../generate/pill.js?v=0.33.0";
const FILE = 'status';
const OLD_KEY = 'totos_status_v1';
const listeners = new Set();
const pageLast = new Map();
const controllers = new Set();
let restored = false;
const state = { status: 'idle', step: '', error: '', fault: '', page: null, source: null, wish: '', plan: null, looks: [], drawing: [], failed: [], last: [] };
const slots = (n, list, fallback) => Array.from({ length: n }, (_, i) => (Array.isArray(list) && list[i]) || fallback);
function emit() {
    const snapshot = { ...state, looks: [...state.looks], drawing: [...state.drawing], failed: [...state.failed] };
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function persist() {
    if (!state.plan)
        return;
    const { kind, id, name, shape } = state.source || {};
    writeJson(FILE, { source: { kind, id, name, shape: shape || null }, wish: state.wish, plan: state.plan, looks: state.looks, failed: state.failed, last: state.last });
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
    if (state.status === 'idle' && Array.isArray(saved?.plan?.looks) && Array.isArray(saved.looks)) {
        const n = saved.plan.looks.length;
        Object.assign(state, { status: 'done', source: saved.source || null, wish: String(saved.wish || ''), plan: saved.plan, looks: slots(n, saved.looks, null), drawing: slots(n, null, false), failed: slots(n, saved.failed, '').map(String), last: slots(n, saved.last, '').map(String) });
        emit();
    }
}
export function getStatus() {
    if (!restored) {
        restored = true;
        restore();
    }
    return { ...state, looks: [...state.looks], drawing: [...state.drawing], failed: [...state.failed] };
}
export function watchStatus(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
async function ask(request, onText) {
    const own = new AbortController();
    controllers.add(own);
    try {
        return await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal: own.signal, onText });
    }
    finally {
        controllers.delete(own);
    }
}
async function draw(i) {
    const core = await import("../prompt/core/lib/statusBarDraw.js?v=0.33.0");
    state.drawing[i] = true;
    state.failed[i] = '';
    state.fault = '';
    emit();
    try {
        const request = core.buildStatusDrawRequest({ plan: state.plan, look: i, persona: state.source, wish: state.wish, last: state.last[i] });
        state.looks[i] = core.parseStatusDraw(await ask(request), state.plan);
        state.last[i] = '';
    }
    catch (error) {
        if (error?.last)
            state.last[i] = error.last;
        state.failed[i] = error?.name === 'AbortError' ? sxT("gcKi5dFQl1VIvbA-N-sj8SJ1qVf") : errorText(error, sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo"));
    }
    finally {
        state.drawing[i] = false;
        persist();
        emit();
    }
}
const planPart = text => text.match(/<plan>([\s\S]*?)<\/plan>/i)?.[1];
export async function startStatus({ source, world = '', wish = '' }) {
    if (state.status === 'running')
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const [core, planCore] = await Promise.all([import("../prompt/core/lib/statusBarOnce.js?v=0.33.0"), import("../prompt/core/lib/statusBar.js?v=0.33.0")]);
    const pick = 1 + Math.floor(Math.random() * 3);
    const request = core.buildStatusRequest({ persona: source, world, wish, pick });
    Object.assign(state, { status: 'running', step: 'plan', error: '', fault: '', source, wish: String(wish || '').trim(), plan: null, looks: [], drawing: [], failed: [], last: [] });
    emit();
    const onText = text => {
        if (state.step !== 'plan')
            return;
        const part = planPart(text);
        if (!part)
            return;
        try {
            state.plan = planCore.parseStatusPlan(part, { pick });
            Object.assign(state, { step: 'draw', looks: [null], drawing: [true], failed: [''], last: [''] });
            emit();
        }
        catch { }
    };
    let raw = '';
    try {
        raw = await ask(request, onText);
    }
    catch (error) {
        const stopped = error?.name === 'AbortError' || state.status !== 'running';
        if (state.plan) {
            Object.assign(state, { status: 'done', step: '', drawing: [false], failed: [stopped ? sxT("gcKi5dFQl1VIvbA-N-sj8SJ1qVf") : errorText(error, sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo"))] });
        }
        else {
            Object.assign(state, { status: stopped ? 'idle' : 'error', step: '', error: stopped ? '' : errorText(error, sxT("8vTskAcbW9mlEqAPlRiBL4FXqVf")) });
        }
        persist();
        emit();
        return;
    }
    try {
        const reply = core.parseStatusReply(raw, { pick });
        Object.assign(state, { status: 'done', step: '', plan: reply.plan, looks: [reply.draw], drawing: [false], failed: [reply.error], last: [reply.last] });
    }
    catch (error) {
        Object.assign(state, { status: 'error', step: '', plan: null, looks: [], drawing: [], failed: [], last: [], error: errorText(error, sxT("8vTskAcbW9mlEqAPlRiBL4FXqVf")) });
    }
    persist();
    emit();
}
export async function reviseStatus({ source, world = '', change, look = 0 }) {
    if (state.status === 'running' || state.drawing.some(Boolean))
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const [core, planCore] = await Promise.all([import("../prompt/core/lib/statusBarRevise.js?v=0.33.0"), import("../prompt/core/lib/statusBar.js?v=0.33.0")]);
    const keep = planCore.statusKeep(state.plan);
    const pages = planCore.statusPages(state.plan);
    const request = core.buildStatusReviseRequest({ plan: state.plan, look, draw: state.looks[look], persona: source, world, change });
    const before = { plan: state.plan, looks: [...state.looks], failed: [...state.failed], last: [...state.last] };
    Object.assign(state, { status: 'running', step: 'revise', error: '', fault: '' });
    emit();
    try {
        const reply = core.parseStatusReviseReply(await ask(request), { keep, pages });
        if (!reply.draw)
            throw new Error((sxT("qYwQSWreszn8S1tNZghMWy") + String(reply.error)));
        Object.assign(state, { status: 'done', step: '', source: { ...source }, plan: reply.plan, looks: [reply.draw], drawing: [false], failed: [''], last: [''] });
        persist();
    }
    catch (error) {
        Object.assign(state, { status: 'done', step: '', ...before, drawing: before.looks.map(() => false), fault: error?.name === 'AbortError' ? '' : ("" + String(errorText(error, sxT("Fp06Mspa8t4"))) + sxT("nyqz79MelDskE-NihmG")) });
    }
    emit();
}
export async function redrawLook(i, wish) {
    if (!state.plan || state.drawing[i])
        return;
    if (typeof wish === 'string')
        state.wish = wish.trim();
    await draw(i);
}
export async function redrawPage({ page: n, wish = '', source, look = 0 }) {
    if (state.status === 'running' || state.drawing.some(Boolean))
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const page = state.plan?.pages?.[n - 2];
    const current = state.looks[look];
    if (!page || !current)
        throw new Error(sxT("0ONQiz8--j39-OsVDcN87D7nhmk2IZ9mw2UA04"));
    const core = await import("../prompt/core/lib/statusBarPage.js?v=0.33.0");
    Object.assign(state, { page: { n, name: page.name }, fault: '' });
    state.drawing[look] = true;
    emit();
    try {
        const request = core.buildStatusPageRequest({ plan: state.plan, look, page: n, css: current.css, persona: source, wish, last: pageLast.get(n) || '' });
        const part = core.parseStatusPage(await ask(request), state.plan, n);
        state.looks[look] = core.replaceStatusPage(state.looks[look], state.plan, n, part);
        pageLast.delete(n);
    }
    catch (error) {
        if (error?.last)
            pageLast.set(n, error.last);
        state.fault = error?.name === 'AbortError' ? '' : ("" + String(errorText(error, (sxT("XOk") + String(page.name) + sxT("1F-UAa3XOJY10OEQxyzX4_Dl")))) + sxT("nyqz79Me8GdkE-NihmG"));
    }
    finally {
        state.page = null;
        state.drawing[look] = false;
        persist();
        emit();
    }
}
export function stopStatus() {
    for (const own of controllers)
        own.abort();
    if (state.status === 'running' && state.step === 'plan')
        Object.assign(state, { status: 'idle', step: '' });
    emit();
}
trackTask({
    key: 'status',
    texts: { busy: sxT("lM92MXXXUdkVw4"), ok: sxT("KYYqb00t2J0c16oA"), bad: sxT("KYYqb00takXJkaNM") },
    state: () => ({
        busy: state.status === 'running' || state.drawing.some(Boolean),
        ok: state.status === 'error' || state.fault ? false : state.status === 'done' ? state.looks.some(Boolean) && !state.failed.some(Boolean) : undefined,
    }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-st-body')?.offsetParent,
});
