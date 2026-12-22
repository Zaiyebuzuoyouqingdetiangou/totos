import { sxT } from "../textTable.js?v=0.55.0";
import { sendChat } from "../connection/send.js?v=0.55.0";
import { errorText } from "../shared/text.js?v=0.55.0";
import { trackTask } from "../generate/pill.js?v=0.55.0";
import { getSettings } from "../settings.js?v=0.55.0";
import { buildAvatarPromptRequest, parseAvatarPromptReply } from "../prompt/core/lib/avatarPrompt.js?v=0.55.0";
import { drawAvatar } from "./backends.js?v=0.55.0";
import { readRecord, saveRecord } from "./store.js?v=0.55.0";
const state = { status: 'idle', key: '', result: '', error: '' };
const listeners = new Set();
let controller = null;
function emit() {
    const snapshot = { ...state };
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
export function watchAvatar(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
export const avatarState = () => ({ ...state });
async function run(key, status, task) {
    if (state.status !== 'idle')
        throw new Error(state.status === 'drawing' ? sxT("FjqJ5VXxHFKZslw_fRx407T3KhaWYVLo") : sxT("xUsScvXCxkrCIAeRgFtJJ2LPSSOyHjw4pxGA04"));
    controller = new AbortController();
    Object.assign(state, { status, key, result: '', error: '' });
    emit();
    try {
        await task(controller.signal);
        state.result = 'ok';
    }
    catch (error) {
        state.result = controller.signal.aborted ? '' : 'bad';
        state.error = controller.signal.aborted ? '' : errorText(error);
    }
    finally {
        controller = null;
        state.status = 'idle';
        emit();
    }
}
export function stopAvatar() {
    controller?.abort();
}
export function writeAvatarPrompt({ key, output, name, personaId = '', target = 'user' }) {
    const format = getSettings().image.format;
    return run(key, 'writing', async (signal) => {
        const request = buildAvatarPromptRequest({ persona: { name, text: output }, format, target });
        const raw = await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal });
        const prompt = parseAvatarPromptReply(raw, format);
        const record = await readRecord(key);
        await saveRecord(key, { ...record, name: name || record.name, prompt, ...(personaId ? { personaId } : {}) });
    });
}
export function drawAvatarFor({ key, name, prompt, personaId = '' }) {
    const { backend, format } = getSettings().image;
    return run(key, 'drawing', async (signal) => {
        const url = await drawAvatar({ backend, prompt, format, signal });
        const record = await readRecord(key);
        const image = /^data:/i.test(url) ? { path: '', dataUrl: url } : { path: url, dataUrl: '' };
        await saveRecord(key, { ...record, name: name || record.name, image, chosen: false, ...(personaId ? { personaId } : {}) });
    });
}
trackTask({
    key: 'avatar',
    texts: { busy: sxT("QeKHdbJRBA4"), ok: sxT("VqYU-slZn_TNuy"), bad: sxT("VqYU-tZPIB9Cby") },
    state: () => ({ busy: state.status !== 'idle', ok: state.result ? state.result === 'ok' : undefined }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-av-body')?.offsetParent,
});
