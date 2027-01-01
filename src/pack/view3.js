import { sxT } from "../textTable.js?v=0.81.0";
import { e as errorText, L as h, O as icon, V as formatCount, P as replace } from "./idle.js?v=0.81.0";
import { S as oldLocal, aA as readJson, W as report, ad as writeJson, V as dropOldLocal, a4 as sendChat, aw as removeJson } from "./chat.js?v=0.81.0";
import { ak as trackTask } from "./panel.js?v=0.81.0";
import { c as costNote } from "./cost.js?v=0.81.0";
import { T as rabbitSurvey } from "./boot.js?v=0.81.0";
import "./ball.js?v=0.81.0";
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
function getBehavior() {
    if (!restored) {
        restored = true;
        restore();
    }
    return { ...state };
}
function watchBehavior(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function isStale(profile) {
    return state.status === 'done' && state.profile.trim() !== String(profile || '').trim();
}
async function startBehavior(profile) {
    if (state.status === 'running')
        throw new Error(sxT("j8uScjC4F9GCq87aunO69GBA3enwmHHxkT6VDQ-PPAmjiWkG"));
    const { buildBehavior } = await import("./behaviorRequest.js?v=0.81.0");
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
function stopBehavior() {
    controller?.abort();
}
trackTask({
    key: 'behavior',
    texts: { busy: sxT("6zfoB251rt4sz5NiETf"), ok: sxT("CbgQE8T7g2_c2Jj_0sr5BI"), bad: sxT("CbgQE8T7g2_c2ibXcsgnrI") },
    state: () => ({ busy: state.status === 'running', ok: state.error ? false : state.status === 'done' ? true : undefined, count: state.chars }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-bb-body')?.offsetParent,
});
function ruleCard(rule, open) {
    return h('details', { class: 'sx-card sx-group sx-rule', open }, h('summary', null, h('span', { class: 'sx-group-title', text: rule.title }), icon('right', 16)), h('div', { class: 'sx-rule-body' }, h('div', { class: 'sx-chips' }, rule.keys.map(key => h('span', { class: 'sx-chip', text: key }))), h('p', { text: rule.behavior }), h('small', { text: rule.variation })));
}
const intro = hasProfile => h('div', { class: 'sx-empty sx-intro' }, rabbitSurvey(0, 64), h('b', { text: sxT("e9ERL0_sz0lRr1oA") }), h('p', { text: sxT("7AFdpp6nlAFLSlsILmL6uLcMEvDGfV0ARakAmA2-jNKaazZ6dDx32vO-pWBp1zGqqoySQdnVZzXEF1DhtdbGsEO1DmFLIw") }), hasProfile ? null : h('p', { text: sxT("Udo9C_yP7ivyN_0M02jPE2e-b8TPfWmcttg0bPU3") }));
function renderBehaviorTab({ getProfile }) {
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-bb-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let notice = { text: '', kind: '' };
    let shown = null;
    async function generate() {
        notice = { text: '', kind: '' };
        try {
            await startBehavior(getProfile());
        }
        catch (error) {
            notice = { text: errorText(error), kind: 'error' };
            paint(getBehavior());
        }
    }
    let paintedRunning = false;
    function paint(job) {
        const hasProfile = !!getProfile().trim();
        if (job.status === 'running') {
            status.textContent = (sxT("GQ4zp6qC74H3EcYJRW-Nvv_g") + String(formatCount(job.chars)) + sxT("v_cnTw"));
            status.dataset.kind = '';
            if (paintedRunning)
                return;
            paintedRunning = true;
        }
        else {
            paintedRunning = false;
        }
        if (job.status === 'running') {
        }
        else if (notice.text) {
            status.textContent = notice.text;
            status.dataset.kind = notice.kind;
        }
        else if (job.error) {
            status.textContent = job.status === 'done' ? ("" + String(job.error) + sxT("2Kwd5TdiSQbE9EWl6XWdY_J8")) : job.error;
            status.dataset.kind = 'error';
        }
        else if (job.status === 'done') {
            status.textContent = ("" + String(job.rules.length) + sxT("v_cczw") + String(isStale(getProfile()) ? sxT("f_NCIQDRm7pcrYnBtmUhEQQW7erxqlEwi2xAxnygIjmI-kdgQwreFw") : ''));
            status.dataset.kind = '';
        }
        else {
            status.textContent = '';
        }
        if (job.status === 'done') {
            if (shown !== job.rules) {
                shown = job.rules;
                replace(body, job.rules.map((rule, index) => ruleCard(rule, index === 0)));
                body.scrollTop = 0;
            }
        }
        else {
            shown = null;
            replace(body, job.status === 'running' ? h('p', { class: 'sx-empty', text: sxT("6JSv-d6gOQ4") }) : intro(hasProfile));
        }
        if (job.status === 'running') {
            const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
            stop.addEventListener('click', () => stopBehavior());
            replace(foot, h('div', { class: 'sx-row-btns' }, stop));
        }
        else if (job.status === 'done') {
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("DDwaMsrXCfQ"), disabled: !hasProfile });
            again.addEventListener('click', generate);
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("COnL-og33fKeuy") });
            write.addEventListener('click', async () => {
                write.disabled = true;
                try {
                    const { writeBehaviorBook } = await import("./write2.js?v=0.81.0");
                    notice = { text: await writeBehaviorBook(getBehavior().entries), kind: 'ok' };
                }
                catch (error) {
                    notice = { text: errorText(error, sxT("COnL-wZ251wBqw")), kind: 'error' };
                }
                paint(getBehavior());
            });
            replace(foot, h('div', { class: 'sx-row-btns' }, again, write));
        }
        else {
            const start = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("MSOI8PDjqBk"), disabled: !hasProfile });
            start.addEventListener('click', generate);
            replace(foot, h('div', { class: 'sx-row-btns' }, start), costNote());
        }
    }
    const unwatch = watchBehavior(job => {
        if (job.status === 'running')
            notice = { text: '', kind: '' };
        paint(job);
    });
    paint(getBehavior());
    return { status, body, foot, repaint: () => paint(getBehavior()), dispose: unwatch };
}
export { renderBehaviorTab };
