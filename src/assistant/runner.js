import { sxT } from "../textTable.js?v=0.58.1";
import { isInside, applyInside, undoInside } from "./actions.js?v=0.58.1";
import { handsOff } from "./store.js?v=0.58.1";
import { getJob, startJob, watchJob } from "../generate/job.js?v=0.58.1";
import { freshInput, nextInput } from "../generate/collectInput.js?v=0.58.1";
import { errorText, formatCount } from "../shared/text.js?v=0.58.1";
import { getSettings } from "../settings.js?v=0.58.1";
import { isCharMode, isNpcMode } from "../charCard/target.js?v=0.58.1";
import { normalizeNpcCount } from "../prompt/core/lib/npcFormat.js?v=0.58.1";
import { isSolo } from "../npcBatch/count.js?v=0.58.1";
const MAX_SPENDS = 2;
export function askText(action) {
    if (action.do === 'generate') {
        const { modes } = getSettings();
        const what = isCharMode(modes) ? sxT("COHe8Kl3TXq_Fy") : isNpcMode(modes) ? (isSolo(modes) ? sxT("GwQGBU7mzKvdu8HzYgG") : (sxT("nQX2Exj--N2VRjw-nMMKWy") + String(normalizeNpcCount(modes.npcCount)) + sxT("IhDWEjyH"))) : sxT("T8TmWUOkVTf");
        return { label: (sxT("qzSXE1T1") + String(what) + sxT("voZi10wzHi1JR2b77HBZs4")), yes: sxT("XtNdv4") };
    }
    if (action.do === 'rewrite')
        return { label: (sxT("ocpOe8gpe96CIT8EMzSmZqRkIFUGgxHiNymlby") + String(action.how)), yes: sxT("Vg8g4y") };
    if (action.do === 'continue')
        return { label: sxT("-5I7o7oacJu7T3w7gdi4XeSWDALhLLeFUvU"), yes: sxT("qzZQ1f2r") };
    return { label: action.target === 'current' ? sxT("w0lwP6OI1tvSAeqTcQ9zfwU9ReJPxS9H5qcdcpTa1bc9w_jaX8sQvS3W4VIS8NLdDzf") : sxT("yA-3F4Wca_18ebUmHv_o4_cdqQAGvbKwtUBFCmYXSWk"), yes: sxT("WHhh4y") };
}
export async function startSpend(action) {
    const job = getJob();
    if (job.status === 'running')
        throw new Error(sxT("ucqfizd_8S7yrbw75_IMbwh16NkV8D0Fftv"));
    const base = String(job.output || '');
    if (action.do !== 'generate' && !base.trim())
        throw new Error(sxT("0qQnoeHwVJRZL90nQUS87D7n-iGJ3vmc3TUA04"));
    if (action.do === 'generate') {
        await startJob('generate', await freshInput());
        return;
    }
    await startJob(action.do, { ...(await nextInput(action.do, job)), ...(action.do === 'rewrite' ? { rewriteInstruction: action.how } : {}) });
}
function jobFinished() {
    return new Promise(resolve => {
        if (getJob().status !== 'running') {
            resolve(getJob());
            return;
        }
        const stop = watchJob(job => { if (job.status !== 'running') {
            stop();
            resolve(job);
        } });
    });
}
export function createRunner(host) {
    const fail = text => { host.push({ t: 'note', kind: 'error', text }); return false; };
    async function write(action) {
        const output = getJob().output;
        if (getJob().status === 'running' || !String(output || '').trim())
            return fail(sxT("eK0zbCxJw1d_DmFANWsuMijuLQ2F_4"));
        if (getJob().target === 'char')
            return fail(sxT("gsodi6oW37OOdpSBUDUh3bkGm1KupCB3vN3hIdqXwcbhj4M6nqcGbX_jAJm51oL34z6sC_JfAe9ffmTkSL44BOw3KN9"));
        if (getJob().target === 'npc')
            return fail(sxT("eW1e45zBEcxHMM4ejrAzAQ8uGgcCITmxbzfPzYkHj8YXf8go42yyWXWi3DSYA4"));
        try {
            const [{ writePersona }, { getSettings }] = await Promise.all([import("../personaWrite/write.js?v=0.58.1"), import("../settings.js?v=0.58.1")]);
            const message = await writePersona({ output, target: action.target, mode: action.mode, switchTo: getSettings().write.switchTo !== false });
            host.push({ t: 'done', label: message, undo: action.target === 'current' ? { kind: 'write' } : null });
            return true;
        }
        catch (error) {
            return fail(errorText(error, sxT("COnL-wZ251wBqw")));
        }
    }
    async function spend(action) {
        try {
            await startSpend(action);
        }
        catch (error) {
            return fail(errorText(error));
        }
        host.spent();
        host.changed();
        const end = await jobFinished();
        if (end.status === 'done') {
            const made = end.target === 'char' ? sxT("BftqhehSn_TNuy") : end.target === 'npc' ? sxT("63zk6iRSzKApNNuaS1w") : sxT("aILzJShSn_TNuy");
            host.push({ t: 'done', label: ("" + String(action.do === 'generate' ? made : action.do === 'rewrite' ? sxT("DDwEd4z-pBk") : sxT("xoR10ShSbdNNuy")) + sxT("T67") + String(formatCount(end.output.length)) + sxT("IhVck3yH")), stage: true });
            return true;
        }
        if (end.status === 'stopped' || end.status === 'idle')
            return fail(sxT("pNMkdOK68t4"));
        return fail(end.error || sxT("eJ0TodvcZ3tSsUAx6uWWMlaRLSCZsolwzw3tZOXGVveh9TkG"));
    }
    const execute = action => (action.do === 'write' ? write(action) : spend(action));
    async function run(actions, spends = 0) {
        for (let index = 0; index < actions.length; index += 1) {
            const action = actions[index];
            if (isInside(action)) {
                const done = applyInside(action, host.card());
                if (done)
                    host.push({ t: 'done', label: done.label, undo: done.undo });
                continue;
            }
            if (action.do !== 'write' && (spends += 1) > MAX_SPENDS) {
                fail(sxT("meT2KcdVqPw8Q_dm5RXLmPbqpfcuOKEF5GbACBDG2-q2UG2-FxiE70Y5"));
                return;
            }
            if (!handsOff()) {
                host.push({ t: 'ask', state: 'open', action, rest: actions.slice(index + 1), spends, ...askText(action) });
                return;
            }
            if (!(await execute(action)))
                return;
        }
    }
    async function answer(entry, yes) {
        if (entry.state !== 'open')
            return;
        entry.state = yes ? 'yes' : 'no';
        host.changed();
        if (yes && (await execute(entry.action)))
            await run(entry.rest || [], entry.spends || 0);
    }
    async function undo(entry) {
        if (!entry.undo || entry.undone)
            return;
        try {
            if (entry.undo.kind === 'write') {
                const { undoLastWrite } = await import("../personaWrite/write.js?v=0.58.1");
                await undoLastWrite();
            }
            else if (!undoInside(entry.undo))
                throw new Error(sxT("sTAC5Ghw6BU-4xH2RFzwwNK0qVf"));
            entry.undone = true;
            host.changed();
        }
        catch (error) {
            fail(errorText(error));
        }
    }
    return { run, answer, undo };
}
