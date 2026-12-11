import { sxT } from "../textTable.js?v=0.33.0";
export const TARGET_LABEL = sxT("BBKOKjO8");
export const TARGET_OPTIONS = Object.freeze([['user', sxT("FdFLfWyzwIniTfBZg-uWABJ8")], ['char', sxT("GBFzfWIzwIniTIqwq-w2vdJ8")]]);
export const isCharMode = modes => modes?.targetMode === 'char';
export function targetInput(modes) {
    return isCharMode(modes) ? { target: 'char', greeting: modes.charGreeting !== false, opening: null } : {};
}
export function targetOfJob(job) {
    return job?.target === 'char' ? { target: 'char', greeting: !!job.greeting, opening: null } : { target: 'user', greeting: false };
}
