import { sxT } from "../textTable.js?v=0.86.0";
import { g as getContext, r as requestHeaders } from "./boot.js?v=0.86.0";
const BACKENDS = Object.freeze([['baibai', sxT("hFGbkGDe")], ['chatu8', sxT("DEFwKZ0z")]]);
const backendName = key => (BACKENDS.find(([value]) => value === key) || BACKENDS[0])[1];
const CHATU8_MODES = new Set(['sd', 'novelai', 'comfyui', 'banana', 'runninghub']);
const PORTRAIT = { width: 832, height: 1216 };
const WAIT_MS = 15 * 60 * 1000;
const failure = (message, short = '') => Object.assign(new Error(message), { short });
function baibai() {
    const api = globalThis.STBaiBaiImage;
    if (!api)
        throw failure(sxT("tBlWU70rjfwsD6woSYsZqw8YUxmeqFjDTe9MJM3cefoRJbiifyw13Zlyv4GWECXCnG4qWn7qfZVBNnoU35ZafI"), sxT("oocDJAXvO_Yaoy"));
    if (api.apiVersion !== 1 || api.capabilities?.globalApi !== true || api.capabilities?.generate !== true || typeof api.generate !== 'function' || typeof api.getBackendStatus !== 'function') {
        throw failure(sxT("6Anjy99LFN_PfbFNedkHejmj5CVuHHLgx3puZdGnPWdOUVc6m9WdqaIeGMeWVjap2LJHioP0"));
    }
    return api;
}
function chatu8() {
    const ctx = getContext();
    const settings = ctx?.extensionSettings?.['st-chatu8'];
    if (!settings)
        throw failure(sxT("KY1fWjFFQkePUUvE88Lw3W68518uJp92O1czKeefDooAOm5ogeExMFtIef1HTvRP8faY5apvKsV_zD-7"), sxT("oocDJ7lz4fcIh4"));
    if (!(settings.scriptEnabled === true || settings.scriptEnabled === 'true'))
        throw failure(sxT("S8x159Pk2D1G_B6kwgCdhHQ0zIgyZN6IuMvfdC8027KLMw_B2yPfUy"));
    const mode = String(settings.mode || '').trim().toLowerCase();
    if (mode && !CHATU8_MODES.has(mode))
        throw failure((sxT("TcXmO2PgPqF1y3JGFoP9HipjSbWgzy") + String(mode) + sxT("viKpYOvvADJFzj2XhmG")));
    if (typeof ctx?.eventSource?.on !== 'function' || typeof ctx?.eventSource?.emit !== 'function')
        throw failure(sxT("pPmafaGgC81wquX_09wxe8Q_LJ5c6-mz8xtHEYgy0zBZLTkG"));
    return { mode: mode || sxT("2V9iDw") };
}
function backendStatus(backend) {
    try {
        if (backend === 'chatu8')
            return { ready: true, text: (sxT("wMlyTyCMpaS_EFTXJ8a") + String(chatu8().mode) + sxT("Tz7")) };
        const status = baibai().getBackendStatus();
        if (status?.configured !== true)
            return { ready: false, text: String(status?.reason || sxT("sj1fUpA894XiBKgyyZNL3MDGQ7UYrVLo")) };
        return { ready: true, text: (sxT("-i66hhSc4Y7UsjWA") + String([status.backend, status.model].filter(Boolean).length ? (sxT("T67") + String([status.backend, status.model].filter(Boolean).join(' · ')) + sxT("Tz7")) : '')) };
    }
    catch (error) {
        return { ready: false, text: error.message, short: error.short || '' };
    }
}
function sitePath(url) {
    try {
        const parsed = new URL(url, document.baseURI);
        if (parsed.origin === new URL(document.baseURI).origin)
            return `${parsed.pathname}${parsed.search}`;
    }
    catch { }
    return url;
}
async function toDataUrl(url) {
    const blob = await (await fetch(url)).blob();
    return await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
    });
}
async function storeImage(image, folder) {
    let data = String(image || '');
    if (/^blob:/i.test(data) || /^https?:/i.test(data)) {
        if (/^https?:/i.test(data) && sitePath(data) !== data)
            return sitePath(data);
        data = await toDataUrl(data);
    }
    const match = /^data:image\/([a-z0-9.+-]+);base64,(.+)$/i.exec(data);
    if (!match)
        return sitePath(data);
    const format = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
    const response = await fetch('/api/images/upload', { method: 'POST', headers: requestHeaders(), body: JSON.stringify({ image: match[2], format, ch_name: folder }) });
    if (!response.ok)
        throw failure((sxT("KIbyYd8m1ty2SrKaJ8a") + String(response.status) + sxT("sRWU8I")));
    const result = await response.json();
    if (!result?.path)
        throw failure(sxT("OBAMlc7HV7SJvwnHIJ1GNqJko06ovVk8Ci95agU3"));
    return String(result.path);
}
function waitChatu8(prompt, signal) {
    const events = getContext().eventSource;
    const id = `totos-avatar-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    return new Promise((resolve, reject) => {
        let done = false;
        const finish = (fn, value) => {
            if (done)
                return;
            done = true;
            clearTimeout(timer);
            try {
                (events.removeListener || events.off)?.call(events, 'generate-image-response', onResponse);
            }
            catch { }
            signal?.removeEventListener?.('abort', onAbort);
            fn(value);
        };
        const timer = setTimeout(() => finish(reject, failure(sxT("S8x159PkoIXwgk7i8WI9yEGp-1NXZirQJcVfjm1YSlMvIxo9eXYfUy"))), WAIT_MS);
        const onResponse = data => {
            if (!data || data.id !== id)
                return;
            if (data.cancelled)
                finish(reject, failure(sxT("H3Dnjec59wqiANkywYmWiKLF6emGBgLo")));
            else if (!data.success)
                finish(reject, failure((sxT("TN88oQekakXJkaNM") + String(data.error ? (sxT("sE7") + String(String(data.error))) : '') + sxT("4Kk"))));
            else if (data.isVideo || !data.imageData)
                finish(reject, failure(sxT("dUG71I-dtEZns7cGbCFywsjiqVf")));
            else
                finish(resolve, String(data.imageData));
        };
        const onAbort = () => finish(reject, failure(sxT("sRhU90AZlACBqw")));
        if (signal?.aborted) {
            onAbort();
            return;
        }
        signal?.addEventListener?.('abort', onAbort, { once: true });
        events.on('generate-image-response', onResponse);
        try {
            events.emit('generate-image-request', { id, prompt, ...PORTRAIT });
        }
        catch (error) {
            finish(reject, failure((sxT("m-HOdacCL_vJ_lJw3IpIgCEdT3Sjzy") + String(error?.message || error))));
        }
    });
}
const OLD_NAI = /(?:nai|safe)-diffusion-(?:[1-4]|furry)/i;
function chatu8Reads(mode) {
    if (mode === 'banana')
        return { tagsToo: false, chinese: true };
    const model = mode === 'novelai' ? String(getContext()?.extensionSettings?.['st-chatu8']?.novelaimode || '') : '';
    return { tagsToo: true, chinese: /nai-diffusion-5/i.test(model) };
}
const oneText = ({ tags, nl, tagsToo, chinese }) => (!tags || (!tagsToo && nl) ? nl || tags : chinese && nl ? `${tags}. ${nl}` : tags);
const plainNl = text => String(text || '').replace(new RegExp(sxT("0BfnI9wEAMn6KCZpibJK8hNg"), "g"), '').replace(new RegExp(sxT("xcLfr38DAS4"), "g"), sxT("X67")).replace(new RegExp(sxT("xcLFr3CDAS4"), "g"), sxT("X67"))
    .replace(new RegExp(sxT("r0O-A_1YxvvILyAZd02WAGO6_we31C400Sv"), "g"), '').replace(new RegExp(sxT("LpJVBC_BFp6iifVRwkEP_1kwS-W724"), "g"), '$1').replace(new RegExp(sxT("J3v9WfqSiKzfR-PzolG"), "g"), '').trim();
async function drawAvatar({ backend, prompt, format, signal, folder = sxT("OSjCgmn-Hc4") }) {
    const tagsOnly = format === 'nai45-tags';
    const tags = String(prompt?.tags || '').trim();
    const nl = tagsOnly && tags ? '' : plainNl(prompt?.nl);
    if (!tags && !nl)
        throw failure(sxT("kz2tsuQ6KVqi4q6shmG"));
    if (backend === 'chatu8') {
        const { mode } = chatu8();
        const image = await waitChatu8(oneText({ tags, nl, ...chatu8Reads(mode) }), signal);
        try {
            return await storeImage(image, folder);
        }
        catch {
            return image;
        }
    }
    const api = baibai();
    const status = api.getBackendStatus();
    if (status?.configured !== true)
        throw failure(String(status?.reason || sxT("sj1fUpA894XiBKgyyZNL3MDGQ7UYrVLo")));
    const both = status.supportsCharacters === true && !OLD_NAI.test(String(status.model || ''));
    const request = { prompt: tags || nl, nl: tags && both ? nl : '', save: true, character: sxT("wHEst4"), size: 'portrait' };
    const result = await api.generate(request, { signal });
    const path = typeof result?.path === 'string' && result.path ? sitePath(result.path) : '';
    const dataUrl = typeof result?.dataUrl === 'string' ? result.dataUrl : '';
    if (!path && !dataUrl)
        throw failure(sxT("XfFqS15ttEZns7cGbCFywsjiqVf"));
    return path || dataUrl;
}
export { BACKENDS as B, backendStatus as a, backendName as b, drawAvatar as d, storeImage as s };
