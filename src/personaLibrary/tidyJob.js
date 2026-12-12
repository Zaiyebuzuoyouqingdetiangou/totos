import { sxT } from "../textTable.js?v=0.38.0";
import { errorText } from "../shared/text.js?v=0.38.0";
import { trackTask } from "../generate/pill.js?v=0.38.0";
import { askTidy } from "./tidy.js?v=0.38.0";
const job = { status: 'idle', chars: 0, reply: null, error: '' };
const listeners = new Set();
export const getTidy = () => ({ ...job });
function emit() {
    for (const fn of listeners) {
        try {
            fn(getTidy());
        }
        catch { }
    }
}
export function watchTidy(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
export function startTidy(snapshot) {
    if (job.status === 'running')
        return;
    Object.assign(job, { status: 'running', chars: 0, reply: null, error: '' });
    emit();
    askTidy(snapshot, { onText: text => { job.chars = text.length; emit(); } })
        .then(reply => Object.assign(job, { status: 'done', reply }))
        .catch(error => Object.assign(job, { status: 'error', error: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")) }))
        .finally(emit);
}
export function takeTidy() {
    const { reply, error } = job;
    Object.assign(job, { status: 'idle', chars: 0, reply: null, error: '' });
    return { reply, error };
}
trackTask({
    key: 'tidy',
    texts: { busy: sxT("pKCqFRcUHFyNww"), ok: sxT("1YClSvjZOsEaIoWPD-mdBsgn"), bad: sxT("cJ12hqN7EtRX_7NM") },
    state: () => ({ busy: job.status === 'running', ok: job.status === 'done' ? true : job.status === 'error' ? false : undefined, count: job.chars }),
    watch: fn => { watchTidy(fn); },
    showing: () => !!document.querySelector('dialog[open] .sx-tidy-advice'),
});
