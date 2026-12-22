import { sxT } from "../textTable.js?v=0.58.1";
import { sendChat } from "../connection/send.js?v=0.58.1";
import { errorText } from "../shared/text.js?v=0.58.1";
import { saveInflight, clearInflight } from "./inflight.js?v=0.58.1";
import { addHistory } from "../history/store.js?v=0.58.1";
import { looksLikeNpcBatch, parseNpcs } from "../prompt/core/lib/npcFormat.js?v=0.58.1";
const listeners = new Set();
let controller = null;
let lastSaved = 0;
let starting = false;
const state = { status: 'idle', kind: '', text: '', output: '', error: '', symbol: '', startedAt: 0, revising: false, carry: null, task: null, target: 'user', greeting: false, count: 0 };
const CARRY_KEYS = ['genderMode', 'customGender', 'worldMode', 'wealthMode', 'healthMode', 'nonHumanMode'];
export function looksLikeChar(text) {
    const content = String(text || '');
    const chars = content.split('{{char}}').length - 1;
    return chars > 0 && chars > content.split('{{user}}').length - 1;
}
export function getJob() {
    return { ...state };
}
export function watchJob(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    const snapshot = getJob();
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function joinOutput(kind, base, text) {
    if (kind !== 'continue')
        return text;
    const head = String(base).trimEnd();
    return text.trim() ? (head ? `${head}\n\n${text.trim()}` : text.trim()) : String(base);
}
export function loadOutput(output, { status = 'done', symbol = '', revise = false, task = null, edited = false } = {}) {
    if (state.status === 'running')
        return false;
    const npc = !revise && !task && looksLikeNpcBatch(output);
    const char = !npc && !revise && !task && looksLikeChar(output);
    const same = edited ? { startedAt: state.startedAt, carry: state.carry, revising: state.revising }
        : { startedAt: 0, carry: null, revising: !!revise, target: npc ? 'npc' : char ? 'char' : 'user', greeting: char && String(output).includes(sxT("_Pf1fylUnUU6qw")), count: npc ? parseNpcs(output).length : 0 };
    Object.assign(state, { status, kind: '', text: '', output: String(output || ''), error: '', symbol, task, ...same });
    emit();
    return true;
}
export function stopRevising() {
    if (!state.revising)
        return;
    state.revising = false;
    emit();
}
export async function startJob(kind, input, { task, scene } = {}) {
    if (state.status === 'running' || starting)
        throw new Error(sxT("D6SxauvwrSA0ZG4zmRIpkI0yJjT6Y_IcPik6hgU3"));
    starting = true;
    let request;
    try {
        const { buildRequest } = await import("../prompt/request.js?v=0.58.1");
        request = buildRequest(kind, input);
    }
    finally {
        starting = false;
    }
    const base = kind === 'generate' ? '' : String(input.previousOutput || '');
    controller = new AbortController();
    if (kind === 'generate') {
        state.revising = false;
        state.carry = input.opening || input.playAs ? { ...(input.opening ? { opening: input.opening } : {}), ...(input.playAs ? { playAs: input.playAs } : {}), symbol: String(input.symbol || ''), ...Object.fromEntries(CARRY_KEYS.map(key => [key, input[key]])) } : null;
        state.task = null;
        state.target = ['char', 'npc'].includes(input.target) ? input.target : 'user';
        state.greeting = state.target === 'char' && input.greeting === true;
        state.count = state.target === 'npc' ? Number(input.count) || 0 : 0;
    }
    if (task !== undefined) {
        state.task = task;
        state.revising = false;
        state.carry = null;
        state.target = 'user';
        state.greeting = false;
        state.count = 0;
    }
    if (scene !== undefined && kind !== 'generate')
        keepScene(scene, input);
    Object.assign(state, { status: 'running', kind, text: '', output: kind === 'continue' ? base : '', error: '', symbol: String(input.symbol || ''), startedAt: Date.now() });
    lastSaved = 0;
    emit();
    run(kind, base, request, controller, task !== undefined);
}
function keepScene(scene, input) {
    if (state.task) {
        const { opening, ...rest } = state.task;
        state.task = scene ? { ...rest, opening: { text: scene.text } } : rest;
    }
    else if (scene) {
        state.carry = { symbol: String(input.symbol || ''), ...Object.fromEntries(CARRY_KEYS.map(key => [key, input[key]])), ...(state.carry || {}), opening: { text: scene.text } };
    }
    else {
        const { opening, ...rest } = state.carry || {};
        state.carry = rest.playAs ? rest : null;
    }
}
async function run(kind, base, request, own, fresh) {
    let raw = '';
    const send = maxTokens => sendChat({
        system: request.system,
        user: request.user,
        maxTokens,
        signal: own.signal,
        onText(text) {
            raw = text;
            state.text = text;
            state.output = joinOutput(kind, base, text);
            const now = Date.now();
            if (now - lastSaved > 3000) {
                lastSaved = now;
                saveInflight({ kind, symbol: state.symbol, output: state.output, at: now });
            }
            emit();
        },
    });
    try {
        raw = await send(request.maxTokens);
        const clean = request.finalize(raw);
        if (!clean.trim())
            throw new Error(sxT("ZaciA2wWUcOufnY8FKJJPDfl-bkryyqqFUe5pHLb71Fdq2CdzpDEve3ZlaBg-s8rd8O3aKp0MP194Y67bZEh6hPdO7AKOa5Bzl7fjI"));
        finish('done', kind, base, clean);
    }
    catch (error) {
        const stopped = own.signal.aborted;
        let partial = '';
        try {
            partial = raw.trim() ? request.finalize(raw) : '';
        }
        catch {
            partial = raw;
        }
        if (partial.trim()) {
            finish(stopped ? 'stopped' : 'interrupted', kind, base, partial, stopped ? '' : errorText(error));
        }
        else {
            clearInflight();
            Object.assign(state, { status: stopped ? 'idle' : 'error', text: '', output: kind === 'generate' || fresh ? '' : base, error: stopped ? '' : errorText(error, sxT("E1kMMIZ251wBqw")) });
            if (fresh)
                state.task = null;
            emit();
        }
    }
    finally {
        if (controller === own)
            controller = null;
    }
}
function finish(status, kind, base, text, error = '') {
    clearInflight();
    Object.assign(state, { status, text, output: joinOutput(kind, base, text), error });
    addHistory({ output: state.output, symbol: state.symbol });
    emit();
}
export function stopJob() {
    controller?.abort();
}
