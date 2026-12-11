import { sxT } from "../textTable.js?v=0.33.1";
import { getJob, startJob, watchJob } from "../generate/job.js?v=0.33.1";
import { collectInput } from "../generate/collectInput.js?v=0.33.1";
import { getSettings, saveSettings } from "../settings.js?v=0.33.1";
import { readGreetings, switchGreeting, chatKey } from "../host/greetings.js?v=0.33.1";
const SCENE = 'scene';
const listeners = new Set();
const state = { startedAt: 0, chat: '', index: null, used: '', seen: true, error: '' };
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
    Object.assign(state, { startedAt: getJob().startedAt, chat: chatKey(), index, used: '', seen: false, error: '' });
    emit();
    if (info.fresh) {
        try {
            await switchGreeting(index);
        }
        catch { }
    }
}
export async function useOpening() {
    const job = getJob();
    if (!isOurs(job) || job.status !== 'done')
        throw new Error(sxT("sDo7V9qeebf-Hri-1MMFSdDl"));
    const { writePersona } = await import("../personaWrite/write.js?v=0.33.1");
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
    Object.assign(state, { startedAt: 0, used: '', seen: true, error: '' });
    emit();
}
export async function openInPanel(index) {
    const { turnOpeningOn } = await import("./panelRow.js?v=0.33.1");
    await turnOpeningOn(index);
    const { openPanel } = await import("../panel/panel.js?v=0.33.1");
    await openPanel('side', 'main');
}
export async function openResult() {
    markSeen();
    const { openPanel } = await import("../panel/panel.js?v=0.33.1");
    await openPanel('stage', 'main');
}
