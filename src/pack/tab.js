import { sxT } from "../textTable.js?v=0.84.0";
import { e as errorText, q as splitSections, r as readPersona, Q as currentPersona, t as fieldValue, N as h, ac as personaAvatarUrl, T as replace } from "./idle.js?v=0.84.0";
import { au as writeJson, q as oldLocal, aa as readJson, y as report, x as dropOldLocal, al as sendChat, b$ as rememberedVerse, a8 as cleanVerse, g as currentCharacter, c0 as tavernHelper, c1 as mvuRunning, c2 as findSource, c3 as statusKeep, c4 as statusPages, as as assembleLook, aF as recordOf, c5 as hasOldInstalls, Y as getJob } from "./chat.js?v=0.84.0";
import { a as trackTask } from "./panel.js?v=0.84.0";
import { af as sxNav } from "./boot.js?v=0.84.0";
import { z as tapTwice } from "./ball.js?v=0.84.0";
import { c as costNote } from "./cost.js?v=0.84.0";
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
function getStatus() {
    if (!restored) {
        restored = true;
        restore();
    }
    return { ...state, looks: [...state.looks], drawing: [...state.drawing], failed: [...state.failed] };
}
function watchStatus(fn) {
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
    const core = await import("./statusBarDraw.js?v=0.84.0");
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
async function startStatus({ source, world = '', wish = '' }) {
    if (state.status === 'running')
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const [core, planCore] = await Promise.all([import("./statusBarOnce.js?v=0.84.0"), import("./chat.js?v=0.84.0").then(n => n.dN)]);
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
async function reviseStatus({ source, world = '', change, look = 0 }) {
    if (state.status === 'running' || state.drawing.some(Boolean))
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const [core, planCore] = await Promise.all([import("./statusBarRevise.js?v=0.84.0"), import("./chat.js?v=0.84.0").then(n => n.dN)]);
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
async function redrawLook(i, wish) {
    if (!state.plan || state.drawing[i])
        return;
    if (typeof wish === 'string')
        state.wish = wish.trim();
    await draw(i);
}
async function redrawPage({ page: n, wish = '', source, look = 0 }) {
    if (state.status === 'running' || state.drawing.some(Boolean))
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
    const page = state.plan?.pages?.[n - 2];
    const current = state.looks[look];
    if (!page || !current)
        throw new Error(sxT("0ONQiz8--j39-OsVDcN87D7nhmk2IZ9mw2UA04"));
    const core = await import("./statusBarPage.js?v=0.84.0");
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
function stopStatus() {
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
const NAME_MAX = 60;
const HOW_MAX = 2000;
const cleanSymbol = symbol => {
    const text = String(symbol ?? '').trim();
    return !text || new RegExp(sxT("WMfee7zJ8QU0byRR1udMkDNoES6VTWhS"), "").test(text) ? '' : text.slice(0, NAME_MAX);
};
function analysisOf(output) {
    const section = splitSections(output).find(item => item.title === sxT("OSjCgpD5UfC"));
    return String(section?.body || '').trim().slice(0, HOW_MAX);
}
const SKIP = new Set([sxT("OSjCgpD5UfC"), sxT("VqYU-B5QkvXq-I")]);
function statusTextOf(output) {
    return splitSections(output).filter(item => !SKIP.has(item.title))
        .map(item => (item.title ? (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)) : item.body)).join('\n\n');
}
const shapeOfResult = (output, symbol) => ({ name: cleanSymbol(symbol), how: analysisOf(output) });
async function shapeOfPersona(personaId) {
    const verse = rememberedVerse(personaId);
    if (!verse)
        return { name: '', how: '' };
    try {
        const { listHistory, openHistory } = await import("./chat.js?v=0.84.0").then(n => n.dL);
        const found = (await listHistory()).find(item => item.verse && cleanVerse(item.verse) === verse);
        if (!found)
            return { name: '', how: '' };
        return { name: cleanSymbol(found.symbol), how: analysisOf(await openHistory(found.id)) };
    }
    catch {
        return { name: '', how: '' };
    }
}
function shapeToSend(typed, found) {
    const name = String(typed ?? '').trim().slice(0, NAME_MAX);
    const how = found && name === (found.name || '') ? found.how || '' : '';
    return name || how ? { name, how } : null;
}
async function worldText() {
    const card = await currentCharacter();
    return card ? [card.name, card.description, card.scenario].filter(Boolean).join('\n') : '';
}
async function personaSource(persona) {
    const { readWholePersona } = await import("./ball.js?v=0.84.0").then(n => n.c6);
    return { kind: 'persona', id: persona.id, name: persona.name || '', text: (await readWholePersona(persona)).text };
}
async function newSource({ chosen, text, typed, shape }) {
    let source;
    if (chosen || !text.trim()) {
        const persona = chosen ? await readPersona(chosen.id) : await currentPersona();
        if (!persona)
            throw new Error(chosen ? sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv") : sxT("zmrM6buafsIL1h4Ufs-sIJ-M79QuJp92O1czKdtYndtv3a4fxms50cxOM0O_vLplpIbJsozVDjhEYD-7"));
        source = await personaSource(persona);
    }
    else
        source = { kind: 'result', name: fieldValue(text, sxT("yYS1qI")), text: statusTextOf(text) };
    const sent = shapeToSend(typed, shape);
    return sent ? { ...source, shape: sent } : source;
}
async function sourceAgain(job, { text, typed, shape }) {
    const kept = job.source || {};
    let source;
    if (kept.kind === 'persona' && kept.id) {
        const persona = await readPersona(kept.id);
        if (!persona)
            throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
        source = await personaSource(persona);
    }
    else {
        if (!text.trim())
            throw new Error(sxT("Hhbvfxdsk-6RCQJGnfmEnxRsHBzQ2688iVwMs_tNXsawAPa-d8v"));
        source = { kind: 'result', name: fieldValue(text, sxT("yYS1qI")), text: statusTextOf(text) };
    }
    const sent = kept.shape || shapeToSend(typed, shape);
    return sent ? { ...source, shape: sent } : source;
}
const count = n => ['', sxT("4L4"), sxT("tL4"), sxT("Ts4"), sxT("DgI")][n] || String(n);
function statusLine(job, notice, stale) {
    const done = job.looks.filter(Boolean).length;
    if (job.page)
        return { text: (sxT("Aetnu7bXhn4") + String(job.page.name) + sxT("pl-e8153H27erw")), kind: '' };
    if (job.status === 'running') {
        const one = job.looks.length === 1 ? job.plan?.looks[0]?.name : '';
        return { text: job.step === 'revise' ? sxT("1YClSsribVf2dWJoU4qeqv0P") : job.step === 'plan' ? sxT("xUsScQ-I58jjLdevZBLbVzG8epP7MEfQe_IHW4") : one ? (sxT("Wue11rg9") + String(one) + sxT("PFu8CI")) : (sxT("BZTrty") + String(count(job.looks.length)) + sxT("XnQ1Skd774H3EcYJxyvdBv_g") + String(done) + " / " + String(job.looks.length)), kind: '' };
    }
    if (notice.text)
        return notice;
    if (job.fault)
        return { text: job.fault, kind: 'error' };
    if (job.status === 'error')
        return { text: job.error, kind: 'error' };
    if (!job.plan || stale)
        return { text: '', kind: '' };
    const drawing = job.drawing.findIndex(Boolean);
    if (drawing >= 0)
        return { text: (sxT("Wue11rg9") + String(job.plan.looks[drawing]?.name) + sxT("PFu8CI")), kind: '' };
    const failed = job.failed.map((text, i) => (text ? (sxT("XOk") + String(job.plan.looks[i]?.name) + sxT("sUarRabXCfQ")) : '')).filter(Boolean);
    return { text: failed.length ? ("" + String(failed.join(sxT("X67"))) + sxT("cMU-J8B-AVVJkbXK")) : job.looks.length === 1 ? (sxT("XOk") + String(job.plan.looks[0].name) + sxT("sULcg4z-pBk")) : ("" + String(count(job.looks.length)) + sxT("R_4e8M68rXt6bZfUUwZI9FJVAg1RtNFiCzh3lHMSlEQ")), kind: '' };
}
const WAYS = [['text', sxT("COGhd_PEj_X4n4")], ['mvu', sxT("AUTLzMARmdySKpjw")]];
function noteFor(way) {
    if (way !== 'mvu')
        return sxT("mdtWIQDRnLdA7tKzgPk-27lN74GxDVEw0xJbwp0ZKbjr0vnJ9yteFw");
    if (!tavernHelper())
        return sxT("vGpbknV1BtrgqRjQTaGkhG43rq4tmJnwD1WPLimiaatrdFsPFw9WaI");
    return mvuRunning() ? sxT("qn_ScKcuDnjPssAXBL4hVvtyW6ssWoEE6MAOvu-q0AS89BTt") : sxT("Qp7XjVwdo3_41qbDJP8T9wWForZcWgARMTLPLimiaatrdFsPFw9WaI");
}
function storeSeg({ value = 'text', onPick } = {}) {
    let way = value;
    const note = h('p', { class: 'sx-note', text: noteFor(way) });
    const buttons = WAYS.map(([key, label]) => h('button', { type: 'button', text: label, attrs: { 'aria-pressed': String(key === way) } }));
    buttons.forEach((button, i) => button.addEventListener('click', () => {
        if (WAYS[i][0] === way)
            return;
        way = WAYS[i][0];
        buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
        note.textContent = noteFor(way);
        onPick?.(way);
    }));
    return { value: () => way, node: h('div', { class: 'sx-st-store' }, h('span', { class: 'sx-label', text: sxT("7xiIZH_4") }), h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("7xiIZH_4") } }, buttons), note) };
}
function fill(replaceString, args) {
    const groups = args[args.length - 1];
    return replaceString.replace(/{{match}}/gi, '$0').replace(/\$(\d+)|\$<([^>]+)>/g, (_, num, name) => {
        const value = num ? args[Number(num)] : groups && typeof groups === 'object' ? groups[name] : '';
        return value || '';
    });
}
function applyStatus(text, { code, plan, replace }) {
    return String(text || '').replace(new RegExp(findSource(code, plan), 'gi'), (...args) => fill(replace, args));
}
const pieces = text => String(text || '').split(new RegExp(sxT("NtJyKHs_Fp6I36ZR8V4h2mfwW4c224"), "")).map(part => part.replace(new RegExp(sxT("YJJVBJB_Fn6R38UuJlqq_yV-V4c224"), ""), '').trim()).filter(Boolean);
function schedule(plan, night) {
    const first = String(plan.routine || '').split(new RegExp(sxT("NCXh2bVRHd2v345q"), ""))[0] || '';
    let items = first.replace(new RegExp(sxT("pYlIqet3PxZKGzP2ksBYdh1RVw-DxcFBLyrrqo4b"), ""), '').split(new RegExp(sxT("8jzmWn6SrWzfR-hzvPG"), "")).map(part => part.trim()).filter(part => /\d/.test(part)).slice(0, 6);
    if (items.length < 3)
        items = [sxT("X6PNdVkzHN1tR2w-9Hb1NI"), sxT("X6PYdVkzHN1tR2w-PD9Okw"), sxT("XzP4dVkzHN1tR2w-HLdaZw"), sxT("XzPNdVkzHN1tR2w-BDpAYy"), sxT("XEP4dVkzHN1tR2w-R752BI")];
    const now = night ? items.length - 1 : Math.min(items.length - 1, 2);
    return items.map((item, index) => (index < now ? `${item}✓` : index === now ? `▶${item}` : item)).join(sxT("l67"));
}
function doing(plan, night) {
    const now = schedule(plan, night).split(sxT("l67")).find(item => item.startsWith('▶')) || '';
    return now.replace(/^▶/, '').replace(/^\S*\d\S*\s*/, '').trim() || (night ? sxT("pFiXEEBi") : sxT("ep_4woDX_Nt0kF0A"));
}
function sampleBlock(plan, code, { night = false } = {}) {
    const keep = statusKeep(plan);
    const wear = pieces(plan.wardrobe)[0] || sxT("onS5xBNlal1WD-3A");
    const lines = [
        (sxT("RNlZJPyu0HIpygYq") + String(night ? sxT("T3vJ66rSQKzwu882Cov") : sxT("TbvC66rStKzbu882WqU"))),
        ...(Array.isArray(plan.keep) ? [(sxT("K6i1SmUH") + String(doing(plan, night)))] : []),
        ...(keep.includes(sxT("EGNjN4")) ? [(sxT("OzWXymUH") + String(schedule(plan, night)))] : []),
        ...(keep.includes(sxT("8e8")) ? [(sxT("Cs_9Hw") + String(wear) + String(night ? sxT("JNKNr0mmGaWfSNLVSwy") : ''))] : []),
        ...plan.items.slice(0, 2).map(item => ("" + String(item.name) + sxT("sE7") + String(item.start) + sxT("l67") + String(item.kind === sxT("NYa8X4") ? sxT("UR3_MnyZD-CPuy") : sxT("rHdMdK3PRCa")))),
        ...(night && keep.includes(sxT("VH8")) ? [sxT("pUf2WdfmIsdzThSRX_m")] : []),
        ...statusPages(plan).map(page => ("" + String(page.name) + sxT("sE7") + String(page.start || page.parts.join(sxT("l67"))))),
    ];
    return (sxT("N-ao0VELji4") + String(code) + ">\n" + String(lines.join('\n')) + sxT("uvXUz9gROtZMEBlq") + String(code) + ">");
}
function frameCss() {
    const room = document.querySelector('#chat .mes .mes_text')?.clientWidth || 0;
    return `:host{display:block}.msg{font:14px/1.6 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;padding:2px 0;margin:0 auto${room > 200 ? `;max-width:${Math.round(room)}px` : ''}}`;
}
const CODE = 'look';
function renderPreview({ plan, draw, look, night, avatar = '', page = 1, onPick, onTod, onPage }) {
    const host = h('div', { class: 'sx-st-preview' });
    const names = plan.looks.map(item => item.name);
    const replace = assembleLook(draw, { code: CODE, look, open: true, tod: night ? 'night' : 'day', names, avatar });
    const html = applyStatus(sampleBlock(plan, CODE, { night }), { code: CODE, plan, replace }).trim();
    const root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML = `<style>${frameCss()}</style><div class="msg">${html}</div>`;
    root.addEventListener('click', event => {
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest('[data-sxtod]')) {
            event.preventDefault();
            onTod?.();
            return;
        }
        const dot = target?.closest('[data-sxlook]');
        if (!dot) {
            if (sxNav(target))
                onPage?.(Number(root.querySelector('[data-sxto][data-sxon]')?.getAttribute('data-sxto')) || 1);
            return;
        }
        event.preventDefault();
        onPick?.(Number(dot.getAttribute('data-sxlook')));
    });
    const tab = page > 1 ? root.querySelector(`[data-sxto="${page}"]`) : null;
    if (tab)
        sxNav(tab);
    return host;
}
const TODS = [['story', sxT("k32214rGr_QjrGqJ7jmzkw")], ['day', sxT("rHFwgpFxNFQ")], ['night', sxT("rHFwgDt-NFQ")]];
function renderManage(personaId, { say, onChange, names = [] }) {
    const record = recordOf(personaId);
    if (!record)
        return null;
    const run = async (task, done) => {
        try {
            await task(await import("./install.js?v=0.84.0"));
            say(done, 'ok');
        }
        catch (error) {
            say(errorText(error), 'error');
        }
        onChange();
    };
    const on = h('input', { type: 'checkbox', checked: record.on !== false, attrs: { 'aria-label': sxT("t2q68ShShvfzbw") } });
    on.addEventListener('change', () => run(install => install.setStatusOn(personaId, on.checked), on.checked ? sxT("75_Quolpco07mLATRNFhRmcVdtTwnVfMi47A04") : sxT("XJnJF8uhzt0XkXQ0AQBB8YRJPulTuX_nSsWxz7WeWDRmT0ITd8v")));
    const tods = h('div', { class: 'sx-opt-chips', attrs: { role: 'radiogroup', 'aria-label': sxT("EGNWTy") } }, TODS.map(([key, label]) => h('button', {
        type: 'button', class: 'sx-opt-chip', text: label, attrs: { role: 'radio', 'aria-checked': String((record.tod || 'story') === key) },
        on: { click: () => run(install => install.setTod(personaId, key), (sxT("Xok-FwhB2Ff4qw") + String(label) + sxT("HQmBEjc9"))) },
    })));
    const where = storeSeg({ value: record.store === 'mvu' ? 'mvu' : 'text', onPick: way => run(install => install.setStatusStore(personaId, way), way === 'mvu' ? sxT("esxDcqn9oOLnbElWIR3shqcdOyHrcVZoLqT8ESDcHo8j_WEa1ejqZrv6Z0uEIOztTL-ZT3SwaDQ") : sxT("eG6LDo--CAUCX2jYig5UKmMmmf_s6hrwgoxIJHw-r9bIF4_BCygfUy")) });
    const remove = h('button', { type: 'button', class: 'sx-lib-del', text: sxT("s4rvk1YjAbVLTEdF8RQ") });
    remove.addEventListener('click', () => {
        if (!tapTwice(remove, sxT("FwNOqufmzgRfR-ecpq9")))
            return;
        run(install => install.removeStatus(personaId), sxT("MW7nruwozmPns32XhmG"));
    });
    return h('section', { class: 'sx-card sx-st-manage', attrs: { 'aria-label': sxT("1kyEK8sr3dtEUht6prMDP4") } }, h('div', { class: 'sx-st-installed' }, h('b', { text: (sxT("pNRR8bJRhn4") + String(record.name || sxT("1VeBnUOkVTf")) + sxT("PFumP4")) }), h('small', { text: (sxT("6JSv-3JXurU") + String(names[record.look] ? (sxT("XOk") + String(names[record.look]) + sxT("Xqk")) : (sxT("Ap2uaI") + String(record.look + 1) + sxT("v_61Ny")))) })), h('label', { class: 'sx-switch-row' }, h('span', { text: sxT("t2q68ShShvfzbw") }), h('span', { class: 'sx-switch' }, on, h('span'))), where.node, h('div', { class: 'sx-st-row' }, h('span', { class: 'sx-label', text: sxT("EGNWTy") }), tods), remove);
}
let upgraded = false;
function renderPersonaBar({ getProfile }) {
    if (!upgraded && hasOldInstalls()) {
        upgraded = true;
        import("./install.js?v=0.84.0").then(install => install.upgradeOldInstalls()).catch(error => console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error));
    }
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-st-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const wish = h('textarea', { class: 'sx-field', rows: 2, placeholder: sxT("wWiSyIye4J9qEmqsFu1nNIUpZ-Bq6-bEbQru1svONw3mLehh83wjgY5-Z2yuObaBfjIL6JdG"), attrs: { 'aria-label': sxT("WDD2fA_5Qvy") } });
    const shapeInput = h('input', { class: 'sx-field', maxLength: 60, placeholder: sxT("Shnyk3Z26XHVmkqJFSUFEI"), attrs: { 'aria-label': sxT("DBwv1yov") } });
    let shape = null;
    let shapeKey = null;
    let shapeTouched = false;
    shapeInput.addEventListener('input', () => { shapeTouched = true; });
    const where = storeSeg();
    let notice = { text: '', kind: '' };
    let picked = 0;
    let night = false;
    let page = 1;
    let chosen = null;
    let target = null;
    let alive = true;
    const say = (text, kind = '') => { notice = { text, kind }; paint(getStatus()); };
    async function findTarget(job) {
        const source = chosen || (job.source?.kind === 'persona' && !stale(job) ? job.source : null);
        const persona = source ? await readPersona(source.id) : await currentPersona();
        if (!alive)
            return;
        const next = persona ? { id: persona.id, name: persona.name || '' } : null;
        if (next?.id !== target?.id || next?.name !== target?.name) {
            target = next;
            paint(getStatus());
        }
    }
    async function findShape() {
        const text = getProfile();
        const key = chosen ? `p:${chosen.id}` : text.trim() ? `r:${fieldValue(text, sxT("yYS1qI"))}:${text.length}` : target ? `p:${target.id}` : '';
        if (key === shapeKey)
            return;
        shapeKey = key;
        const found = !key ? { name: '', how: '' } : key.startsWith('r:') ? shapeOfResult(text, getJob().symbol) : await shapeOfPersona(key.slice(2));
        if (!alive || key !== shapeKey)
            return;
        shape = found;
        if (!shapeTouched)
            shapeInput.value = found.name;
    }
    async function begin() {
        notice = { text: '', kind: '' };
        try {
            const source = await newSource({ chosen, text: getProfile(), typed: shapeInput.value, shape });
            picked = 0;
            page = 1;
            await startStatus({ source, world: await worldText(), wish: wish.value });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    const sourceNow = job => sourceAgain(job, { text: getProfile(), typed: shapeInput.value, shape });
    async function revise(change) {
        notice = { text: '', kind: '' };
        try {
            const job = getStatus();
            const source = await sourceNow(job);
            await reviseStatus({ source, world: await worldText(), change, look: Math.min(picked, (job.plan?.looks.length || 1) - 1) });
            const after = getStatus();
            if (!after.fault && after.plan !== job.plan) {
                picked = 0;
                say(sxT("LeToEYTsszH4kg3D8VhZO4"), 'ok');
            }
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    async function redrawOnePage(n, text) {
        notice = { text: '', kind: '' };
        try {
            const job = getStatus();
            const source = await sourceNow(job);
            page = n;
            await redrawPage({ page: n, wish: text, source, look: picked });
            if (!getStatus().fault)
                say((sxT("XOk") + String(job.plan.pages[n - 2].name) + sxT("1F-UAa3XOJNcJB0fTo5bY_Dl")), 'ok');
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    async function openRedo() {
        const { openRedoSheet } = await import("./redoSheet.js?v=0.84.0");
        if (!alive)
            return;
        const job = getStatus();
        openRedoSheet({
            wish: wish.value,
            canRevise: !!job.looks[picked],
            pages: (job.plan?.pages || []).map(one => one.name),
            page,
            onPick(way, text, which) {
                if (way === 'page') {
                    redrawOnePage(which, text);
                    return;
                }
                page = 1;
                if (way === 'revise') {
                    revise(text);
                    return;
                }
                wish.value = text;
                if (way === 'restart') {
                    begin();
                    return;
                }
                notice = { text: '', kind: '' };
                redrawLook(picked, text);
            },
        });
    }
    async function install() {
        const job = getStatus();
        if (!target) {
            say(sxT("iLdFs6z5EjOqAOr7xbtjhMA1QFYYWPBWLvAHc4NzQajetcJKmeW21fijwH9E6VNdmKw"), 'error');
            return;
        }
        try {
            const { installStatus } = await import("./install.js?v=0.84.0");
            say(await installStatus({ personaId: target.id, plan: job.plan, looks: job.looks, look: picked, store: recordOf(target.id) ? undefined : where.value() }), 'ok');
        }
        catch (error) {
            say(errorText(error, sxT("8v4JBBVpW9mlEqAPlRiBL4FXqVf")), 'error');
        }
    }
    function paintStatus(job) {
        const line = statusLine(job, notice, stale(job));
        status.textContent = line.text;
        status.dataset.kind = line.kind;
    }
    function lookTabs(job) {
        if (job.plan.looks.length === 1)
            return h('b', { class: 'sx-st-name', text: job.plan.looks[0].name });
        return h('div', { class: 'sx-seg sx-st-looks', attrs: { role: 'group', 'aria-label': sxT("qhpUDy") } }, job.plan.looks.map((look, i) => h('button', {
            type: 'button', attrs: { 'aria-pressed': String(i === picked) },
            on: { click: () => { picked = i; paint(getStatus()); } },
        }, look.name, job.drawing[i] ? h('i', { class: 'sx-st-wait', attrs: { 'aria-label': sxT("yFiIZ0SR") } }) : job.failed[i] ? h('i', { class: 'sx-st-bad', attrs: { 'aria-label': sxT("4zs117LD") } }) : null)));
    }
    function stage(job) {
        const draw = job.looks[picked];
        const look = job.plan.looks[picked];
        if (draw)
            return renderPreview({ plan: job.plan, draw, look: picked, night, page, onPage: n => { page = n; }, avatar: personaAvatarUrl(target?.id), onPick: i => { picked = i; paint(getStatus()); }, onTod: () => { night = !night; paint(getStatus()); } });
        return h('p', { class: 'sx-empty sx-st-empty', text: job.drawing[picked] ? (sxT("6JSv-9bXhn4") + String(look.name) + sxT("PFu8CI")) : job.failed[picked] || sxT("k6yGB28X1p1qruskhmG") });
    }
    function items(job) {
        return h('div', { class: 'sx-card sx-st-items' }, job.plan.items.map(item => h('div', { class: 'sx-st-item' }, h('b', { text: item.name }), h('span', { text: item.kind === sxT("NYa8X4") ? `${item.low} ↔ ${item.high}` : item.states.join(' / ') }), item.only ? h('small', { text: item.only }) : null)));
    }
    function stale(job) {
        if (job.status === 'running' || !job.plan)
            return false;
        if (chosen)
            return job.source?.kind !== 'persona' || job.source.id !== chosen.id;
        return job.source?.kind === 'result' && (job.source.name || '') !== fieldValue(getProfile(), sxT("yYS1qI"));
    }
    function paint(job) {
        if (!alive)
            return;
        paintStatus(job);
        const fresh = !job.plan || stale(job);
        const manage = target ? renderManage(target.id, { say, onChange: () => paint(getStatus()), names: job.plan?.looks.map(look => look.name) }) : null;
        const who = h('p', { class: 'sx-st-who' }, target ? (sxT("JXLIZ3g9") + String(target.name || sxT("WEHjZbW4")) + sxT("PFumP4")) : sxT("56f4QHI3L9PizDOsJ1w"));
        if (fresh) {
            replace(body, job.status === 'running'
                ? [h('p', { class: 'sx-empty', text: sxT("L1I4Qg7RnpWIzpNXojG") })]
                : [who, h('span', { class: 'sx-label', text: sxT("DBwv1yov") }), shapeInput, h('span', { class: 'sx-label', text: sxT("WDD2fA_5Qvy") }), wish, manage ? null : where.node, manage]);
        }
        else {
            const dayNight = h('div', { class: 'sx-seg sx-st-tod', attrs: { role: 'group', 'aria-label': sxT("UpXf0Dt-NFQ") } }, [[sxT("EGYDQ4"), false], [sxT("XZZDQ4"), true]].map(([label, value]) => h('button', {
                type: 'button', text: label, attrs: { 'aria-pressed': String(night === value) }, on: { click: () => { night = value; paint(getStatus()); } },
            })));
            const redraw = job.looks[picked] ? null : h('button', { type: 'button', class: 'sx-btn', text: job.plan.looks.length === 1 ? sxT("Vgirty") : sxT("t6GQ0u89D-cqx4"), disabled: job.drawing[picked] || job.status === 'running' });
            redraw?.addEventListener('click', () => { notice = { text: '', kind: '' }; redrawLook(picked, wish.value); });
            replace(body, [
                h('div', { class: 'sx-st-bar' }, lookTabs(job), dayNight),
                stage(job),
                h('div', { class: 'sx-st-under' }, who, redraw),
                h('span', { class: 'sx-label', text: sxT("hSKQ0V6OpF8") }), items(job),
                manage,
            ]);
        }
        if (job.status === 'running') {
            const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
            stop.addEventListener('click', () => stopStatus());
            replace(foot, h('div', { class: 'sx-row-btns' }, stop));
        }
        else if (!fresh) {
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("hTykV4_7") });
            again.addEventListener('click', openRedo);
            const put = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("mVj5JW2gpX9"), disabled: !job.looks[picked] });
            put.addEventListener('click', async () => { put.disabled = true; await install(); });
            replace(foot, h('div', { class: 'sx-row-btns' }, again, put));
        }
        else {
            const start = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("xNao0VELhCI"), disabled: !chosen && !getProfile().trim() && !target });
            start.addEventListener('click', begin);
            replace(foot, h('div', { class: 'sx-row-btns' }, start), costNote());
        }
        findTarget(job);
        findShape();
    }
    const unwatch = watchStatus(job => {
        if (job.status === 'running')
            notice = { text: '', kind: '' };
        paint(job);
    });
    paint(getStatus());
    return {
        status, body, foot,
        repaint: () => paint(getStatus()),
        setPersona(persona) {
            chosen = persona?.id ? { id: persona.id, name: persona.name || '' } : null;
            shapeKey = null;
            shapeTouched = false;
            shapeInput.value = '';
            notice = { text: chosen ? (sxT("2n028I") + String(chosen.name || sxT("WEHjZbW4")) + sxT("plFn-QgJDE9Xlw")) : '', kind: '' };
            paint(getStatus());
        },
        dispose() { alive = false; unwatch(); },
    };
}
let remembered = 'persona';
function renderStatusTab({ getProfile, onLeave }) {
    const persona = renderPersonaBar({ getProfile });
    let card = null;
    let alive = true;
    const panes = { persona: h('div', { style: { display: 'contents' } }, persona.status, persona.body, persona.foot), card: h('div', { style: { display: 'contents' }, hidden: true }) };
    const buttons = [['persona', sxT("qpCIgUOkVTf")], ['card', sxT("uXNGpMoP")]].map(([key, label]) => h('button', { type: 'button', text: label, on: { click: () => show(key) } }));
    const seg = h('div', { class: 'sx-st-for' }, h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("eZZqdM2KOtZMErDn") } }, buttons));
    async function show(key) {
        remembered = key;
        buttons.forEach((button, i) => button.setAttribute('aria-pressed', String((i === 1) === (key === 'card'))));
        panes.persona.hidden = key === 'card';
        panes.card.hidden = key !== 'card';
        if (key !== 'card') {
            persona.repaint();
            return;
        }
        if (!card) {
            const { renderCardBar } = await import("./view6.js?v=0.84.0").then(n => n.v);
            if (!alive || card)
                return;
            card = renderCardBar({ onLeave });
            panes.card.replaceChildren(card.status, card.body, card.foot);
        }
        card.repaint();
    }
    return {
        nodes: [seg, panes.persona, panes.card],
        repaint: () => show(remembered),
        show,
        setPersona(one) { show('persona'); persona.setPersona(one); },
        dispose() { alive = false; persona.dispose(); card?.dispose(); },
    };
}
const tab = Object.freeze(Object.defineProperty({
    __proto__: null,
    renderStatusTab
}, Symbol.toStringTag, { value: 'Module' }));
export { frameCss as f, tab as t };
