import { sxT } from "../textTable.js?v=0.50.0";
import { getJob, startJob, watchJob } from "../generate/job.js?v=0.50.0";
import { collectInput } from "../generate/collectInput.js?v=0.50.0";
import { getSettings, saveSettings } from "../settings.js?v=0.50.0";
import { readGreetings, switchGreeting, chatKey } from "../host/greetings.js?v=0.50.0";
const SCENE = 'scene';
const listeners = new Set();
const state = { startedAt: 0, chat: '', index: null, used: '', seen: true, error: '', adaptFrom: '' };
export function getOpening() {
    return { ...state };
}
export function watchOpening(fn) {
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
export function isOurs(job = getJob()) {
    return !!state.startedAt && job.startedAt === state.startedAt;
}
export function openingMood(job = getJob()) {
    if (!isOurs(job))
        return 'rest';
    if (job.status === 'running')
        return 'think';
    return state.seen ? 'rest' : 'news';
}
export function markSeen() {
    if (state.seen)
        return;
    state.seen = true;
    emit();
}
export async function startOpening(index, genderMode) {
    const info = await readGreetings();
    const greeting = info?.list.find(item => item.index === index);
    if (!greeting)
        throw new Error(sxT("vGpbknV1fk_4_YOruPEcpm3obI5JSPEq3WxNJ9czdnPn0mbO9wgfUy"));
    if (getJob().status === 'running')
        throw new Error(sxT("LpE8P0n0TOreNrByJxmAJ3oX1CCjfCxh7Lc5Cxildm8Tm4"));
    const settings = getSettings();
    if (genderMode && settings.modes.genderMode !== genderMode) {
        settings.modes.genderMode = genderMode;
        saveSettings();
    }
    const input = await collectInput({ forceReference: true });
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
export async function startOpeningAdapt(index) {
    const info = await readGreetings();
    const greeting = info?.list.find(item => item.index === index);
    if (!greeting)
        throw new Error(sxT("vGpbknV1fk_4_YOruPEcpm3obI5JSPEq3WxNJ9czdnPn0mbO9wgfUy"));
    if (getJob().status === 'running')
        throw new Error(sxT("LpE8P0n0TOreNrByJxmAJ3oX1CCjfCxh7Lc5Cxildm8Tm4"));
    const { currentPersona } = await import("../host/personas.js?v=0.50.0");
    const persona = await currentPersona();
    if (!persona?.id)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const { cardHere, belongsTo } = await import("../guided/run.js?v=0.50.0");
    const card = cardHere();
    if (!card)
        throw new Error(sxT("wnh1TI3oQwMJzSnH9U9KleTQSsrmzuA5yHJ_JA6BjEkTm4"));
    const { startAdapt } = await import("../personaTools/adapt.js?v=0.50.0");
    const { dropped } = await startAdapt({ persona, card, sameCard: belongsTo(persona, card), opening: { text: greeting.raw } });
    if (dropped)
        globalThis.toastr?.info?.((sxT("XOk") + String(card.name) + sxT("1tK8K-Pp2fusvhxAE4WTSozAtaf") + String(dropped) + sxT("afTRaCuzjYYGD3XK")), sxT("wHEst4"));
    await started(index, info, persona.name || sxT("Iga"));
}
export async function useOpening() {
    const job = getJob();
    if (!isOurs(job) || job.status !== 'done')
        throw new Error(sxT("sDo7V9qeebf-Hri-1MMFSdDl"));
    const { writePersona } = await import("../personaWrite/write.js?v=0.50.0");
    const settings = getSettings();
    const message = await writePersona({ output: job.output, target: 'new', mode: settings.write.mode, switchTo: true, card: true, lockChat: state.chat });
    state.used = message;
    emit();
    return message;
}
export async function useGreetingNow(index) {
    return switchGreeting(index);
}
export function restartOpening() {
    Object.assign(state, { startedAt: 0, used: '', seen: true, error: '', adaptFrom: '' });
    emit();
}
export async function openInPanel(index) {
    const { turnOpeningOn } = await import("./panelRow.js?v=0.50.0");
    await turnOpeningOn(index);
    const { openPanel } = await import("../panel/panel.js?v=0.50.0");
    await openPanel('side', 'main');
}
export async function openResult() {
    markSeen();
    const { openPanel } = await import("../panel/panel.js?v=0.50.0");
    await openPanel('stage', 'main');
}
