import { sxT } from "../textTable.js?v=0.58.0";
export const TARGET_LABEL = sxT("BBKOKjO8");
export const TARGET_OPTIONS = Object.freeze([['user', sxT("FdFLfWyzwIniTfBZg-uWABJ8")], ['char', sxT("GBFzfWIzwIniTIqwq-w2vdJ8")], ['npc', sxT("MS2vfNoVM9VIvh5EEfOdOyq0XYw")]]);
export const isCharMode = modes => modes?.targetMode === 'char';
export const isNpcMode = modes => modes?.targetMode === 'npc';
export const momaLabel = modes => (isCharMode(modes) ? sxT("EY4rfWGzL4G1EiXJbPJ2T_Xk") : sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"));
const npcInput = count => ({ target: 'npc', count, greeting: false, opening: null, relationshipContext: {} });
export function targetInput(modes) {
    if (isNpcMode(modes))
        return npcInput(modes.npcCount);
    return isCharMode(modes) ? { target: 'char', greeting: modes.charGreeting !== false, opening: null } : {};
}
export const symbolKey = modes => (isNpcMode(modes) ? 'npcSymbol' : 'symbol');
const listeners = new Set();
export function watchTarget(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
export function notifyTarget(from = '') {
    for (const fn of [...listeners]) {
        try {
            fn(from);
        }
        catch { }
    }
}
export function targetOfJob(job) {
    if (job?.target === 'npc')
        return npcInput(job.count);
    return job?.target === 'char' ? { target: 'char', greeting: !!job.greeting, opening: null } : { target: 'user', greeting: false };
}
