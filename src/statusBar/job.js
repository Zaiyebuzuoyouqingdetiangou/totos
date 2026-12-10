import { sxT } from "../textTable.js?v=0.21.0";
import { sendChat } from "../connection/send.js?v=0.21.0";
import { errorText } from "../shared/text.js?v=0.21.0";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.21.0";
const KEY = 'totos_status_v1';
const listeners = new Set();
const controllers = new Set();
let restored = false;
const state = { status: 'idle', step: '', error: '', source: null, wish: '', plan: null, looks: [null, null, null], drawing: [false, false, false], failed: ['', '', ''] };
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
    const { kind, id, name } = state.source || {};
    writeLocal(KEY, { source: { kind, id, name }, wish: state.wish, plan: state.plan, looks: state.looks, failed: state.failed });
}
export function getStatus() {
    if (!restored) {
        restored = true;
        const saved = readLocal(KEY);
        if (state.status === 'idle' && saved?.plan && Array.isArray(saved.looks)) {
            Object.assign(state, { status: 'done', source: saved.source || null, wish: String(saved.wish || ''), plan: saved.plan, looks: [0, 1, 2].map(i => saved.looks[i] || null), failed: [0, 1, 2].map(i => String(saved.failed?.[i] || '')) });
        }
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
    const core = await import("../prompt/core/lib/statusBarDraw.js?v=0.21.0");
    state.drawing[i] = true;
    state.failed[i] = '';
    emit();
    try {
        const request = core.buildStatusDrawRequest({ plan: state.plan, look: i, persona: state.source, wish: state.wish });
        for (let tries = 1;; tries++) {
            try {
                state.looks[i] = core.parseStatusDraw(await ask(request), state.plan);
                break;
            }
            catch (error) {
                if (tries >= 2 || error?.name === 'AbortError')
                    throw error;
            }
        }
    }
    catch (error) {
        state.failed[i] = error?.name === 'AbortError' ? sxT("gcKi5dFQl1VIvbA-N-sj8SJ1qVf") : errorText(error, sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo"));
    }
    finally {
        state.drawing[i] = false;
        persist();
        emit();
    }
}
export async function startStatus({ source, world = '', wish = '' }) {
    if (state.status === 'running')
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const core = await import("../prompt/core/lib/statusBar.js?v=0.21.0");
    const request = core.buildStatusPlanRequest({ persona: source, world, wish });
    Object.assign(state, { status: 'running', step: 'plan', error: '', source, wish: String(wish || '').trim(), plan: null, looks: [null, null, null], drawing: [false, false, false], failed: ['', '', ''] });
    emit();
    try {
        state.plan = core.parseStatusPlan(await ask(request));
    }
    catch (error) {
        const stopped = error?.name === 'AbortError' || state.status !== 'running';
        Object.assign(state, { status: stopped ? 'idle' : 'error', step: '', error: stopped ? '' : errorText(error, sxT("zdq7CisImeEPTmWJd0KlROY1YlSScYKzftv")) });
        emit();
        return;
    }
    state.step = 'draw';
    persist();
    emit();
    await Promise.all([0, 1, 2].map(draw));
    Object.assign(state, { status: 'done', step: '' });
    persist();
    emit();
}
export async function redrawLook(i, wish) {
    if (!state.plan || state.drawing[i])
        return;
    if (typeof wish === 'string')
        state.wish = wish.trim();
    await draw(i);
}
export function stopStatus() {
    for (const own of controllers)
        own.abort();
    if (state.status === 'running' && state.step === 'plan')
        Object.assign(state, { status: 'idle', step: '' });
    emit();
}
