import { getJob } from "../generate/job.js?v=0.57.0";
const listeners = new Set();
const blank = () => ({
    step: 'source', source: '', who: null, greeting: null, scene: '', extra: '', personaId: '', change: 'adapt', adaptScene: false,
    card: '', last: '', startedAt: 0, quizSince: 0, used: '', usedSay: '', madeId: '', madeOf: '',
});
let state = blank();
export const getGuided = () => ({ ...state });
export function watchGuided(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    const snap = getGuided();
    for (const fn of listeners) {
        try {
            fn(snap);
        }
        catch { }
    }
}
export function setGuided(patch) {
    Object.assign(state, patch);
    emit();
}
export function resetGuided(patch = {}) {
    state = { ...blank(), ...patch };
    emit();
}
export function sceneGreeting(snap = state) {
    if (snap.last === 'opening')
        return snap.greeting;
    if (snap.last === 'adapt' && snap.scene)
        return snap.greeting;
    return null;
}
export const isOurs = (job = getJob()) => !!state.startedAt && job.startedAt === state.startedAt;
export function claimQuizJob(job = getJob()) {
    if (!state.quizSince || job.kind !== 'generate' || !job.startedAt || job.startedAt < state.quizSince)
        return false;
    Object.assign(state, { startedAt: job.startedAt, quizSince: 0, last: 'quiz' });
    return true;
}
export function viewOf(snap = state, job = getJob()) {
    if (snap.used)
        return 'used';
    if (snap.quizSince)
        return 'quiz';
    if (snap.startedAt && job.startedAt === snap.startedAt) {
        if (job.status === 'running')
            return 'writing';
        if (job.status === 'error')
            return 'failed';
        if (job.status === 'idle' || !String(job.output || '').trim())
            return snap.step;
        return 'done';
    }
    return snap.step;
}
export function stepNumber(view) {
    if (view === 'source')
        return 1;
    if (['say', 'opening', 'play', 'pick', 'change', 'quiz'].includes(view))
        return 2;
    return 3;
}
