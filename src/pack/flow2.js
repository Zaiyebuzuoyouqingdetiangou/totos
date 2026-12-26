import { sxT } from "../textTable.js?v=0.68.0";
import { u as watchJob, k as getJob, r as readGreetings, t as startJob, I as chatKey, s as switchGreeting } from "./chat.js?v=0.68.0";
import { aa as collectInput } from "./panel.js?v=0.68.0";
import { e as getSettings, d as saveDraft } from "./boot.js?v=0.68.0";
import "./idle.js?v=0.68.0";
import "./ball.js?v=0.68.0";
const SCENE = 'scene';
const listeners = new Set();
const state = { startedAt: 0, chat: '', index: null, used: '', seen: true, error: '', adaptFrom: '' };
function getOpening() {
    return { ...state };
}
function watchOpening(fn) {
    listeners.add(fn);
    const stop = watchJob(fn);
    return () => { listeners.delete(fn); stop(); };
}
function emit() {
    for (const fn of listeners) {
        try {
            fn(getJob());
        }
        catch { }
    }
}
function isOurs(job = getJob()) {
    return !!state.startedAt && job.startedAt === state.startedAt;
}
function openingMood(job = getJob()) {
    if (!isOurs(job))
        return 'rest';
    if (job.status === 'running')
        return 'think';
    return state.seen ? 'rest' : 'news';
}
function markSeen() {
    if (state.seen)
        return;
    state.seen = true;
    emit();
}
async function startOpening(index, genderMode) {
    const info = await readGreetings();
    const greeting = info?.list.find(item => item.index === index);
    if (!greeting)
        throw new Error(sxT("vGpbknV1fk_4_YOruPEcpm3obI5JSPEq3WxNJ9czdnPn0mbO9wgfUy"));
    if (getJob().status === 'running')
        throw new Error(sxT("LpE8P0n0TOreNrByJxmAJ3oX1CCjfCxh7Lc5Cxildm8Tm4"));
    const settings = getSettings();
    if (genderMode && settings.modes.genderMode !== genderMode) {
        settings.modes.genderMode = genderMode;
        saveDraft('modes');
    }
    const input = await collectInput({ forceReference: true, template: true });
    if (!input.charReferences.length)
        throw new Error(sxT("e9zt4Nbepeg9pudmnE6LXEFffsIwLsRqTtOXyiSm71u7q9TQU-MBsDY5"));
    Object.assign(input, { symbol: '', opening: { text: greeting.raw }, worldMode: 'reference', wealthMode: SCENE, healthMode: SCENE, nonHumanMode: SCENE, genderMode: settings.modes.genderMode });
    await startJob('generate', input);
    await started(index, info, '');
}
async function started(index, info, adaptFrom) {
    Object.assign(state, { startedAt: getJob().startedAt, chat: chatKey(), index, used: '', seen: false, error: '', adaptFrom });
    emit();
    if (info.fresh) {
        try {
            await switchGreeting(index);
        }
        catch { }
    }
}
async function startOpeningAdapt(index) {
    const info = await readGreetings();
    const greeting = info?.list.find(item => item.index === index);
    if (!greeting)
        throw new Error(sxT("vGpbknV1fk_4_YOruPEcpm3obI5JSPEq3WxNJ9czdnPn0mbO9wgfUy"));
    if (getJob().status === 'running')
        throw new Error(sxT("LpE8P0n0TOreNrByJxmAJ3oX1CCjfCxh7Lc5Cxildm8Tm4"));
    const { currentPersona } = await import("./idle.js?v=0.68.0").then(n => n.aR);
    const persona = await currentPersona();
    if (!persona?.id)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const { cardHere, belongsTo } = await import("./run.js?v=0.68.0");
    const card = cardHere();
    if (!card)
        throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
    const { startAdapt } = await import("./adapt.js?v=0.68.0");
    const { dropped } = await startAdapt({ persona, card, sameCard: belongsTo(persona, card), opening: { text: greeting.raw } });
    if (dropped)
        globalThis.toastr?.info?.((sxT("XOk") + String(card.name) + sxT("1tK8K-Pp2fusvhxAE4WTSozAtaf") + String(dropped) + sxT("afTRaCuzjYYGD3XK")), sxT("wHEst4"));
    await started(index, info, persona.name || sxT("Iga"));
}
async function useOpening() {
    const job = getJob();
    if (!isOurs(job) || job.status !== 'done')
        throw new Error(sxT("sDo7V9qeebf-Hri-1MMFSdDl"));
    const { writePersona } = await import("./write.js?v=0.68.0").then(n => n.f);
    const settings = getSettings();
    const message = await writePersona({ output: job.output, target: 'new', mode: settings.write.mode, switchTo: true, card: true, lockChat: state.chat });
    state.used = message;
    emit();
    return message;
}
async function useGreetingNow(index) {
    return switchGreeting(index);
}
function restartOpening() {
    Object.assign(state, { startedAt: 0, used: '', seen: true, error: '', adaptFrom: '' });
    emit();
}
async function openInPanel(index) {
    const { turnOpeningOn } = await import("./panel.js?v=0.68.0").then(n => n.aH);
    await turnOpeningOn(index);
    const { openPanel } = await import("./panel.js?v=0.68.0").then(n => n.aM);
    await openPanel('side', 'main');
}
async function openResult() {
    markSeen();
    const { openPanel } = await import("./panel.js?v=0.68.0").then(n => n.aM);
    await openPanel('stage', 'main');
}
export { getOpening, isOurs, markSeen, openInPanel, openResult, openingMood, restartOpening, startOpening, startOpeningAdapt, useGreetingNow, useOpening, watchOpening };
