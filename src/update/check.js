import { sxT } from "../textTable.js?v=0.17.0";
import { requestHeaders } from "../host/context.js?v=0.17.0";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.17.0";
import { VERSION } from "../settings.js?v=0.17.0";
const CACHE_KEY = 'totos_update_v1';
const SEEN_KEY = 'totos_seen_version_v1';
const REUSE_MS = 6 * 60 * 60 * 1000;
export function ownFolder(moduleUrl = import.meta.url) {
    const match = new URL(moduleUrl).pathname.match(/\/third-party\/([^/]+)\/(?:src\/(?:[^/]+\/)*)?[^/]+\.js$/);
    const folder = match ? decodeURIComponent(match[1]) : '';
    if (!folder || /[\\/\u0000-\u001f]/.test(folder) || folder === '.' || folder === '..')
        throw new Error(sxT("vsm-H0JZI83pO1qepmZSBsWIks_VO2h80PZcEZLit_OUU0u110QdDbkgRm-tFf4-2NvAv2LfaDQ"));
    return folder;
}
async function ask(url, body, ms, label) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
        const init = body ? { method: 'POST', headers: { ...requestHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
        return await fetch(url, { ...init, cache: 'no-store', signal: controller.signal });
    }
    catch (error) {
        if (controller.signal.aborted)
            throw new Error(("" + String(label) + sxT("tXqAzgla") + String(Math.round(ms / 1000)) + sxT("N2EIUMOa-trVkcdCuirfVY6KEu1uO19xppW0yazjycXf25d-zo922LY5")));
        throw error;
    }
    finally {
        clearTimeout(timer);
    }
}
async function installed() {
    const folder = ownFolder();
    const response = await ask('/api/extensions/discover', null, 15000, sxT("WafLJw_XnZXjKMnt"));
    if (!response.ok)
        throw new Error(sxT("FHmU0R7WVtv5-3veJHkWYW5Pm4XkN4g0_Bp_gN8IVU81IICqsrNyhNe2NMdYA4"));
    const entries = await response.json();
    const matches = Array.isArray(entries) ? entries.filter(entry => entry?.name === `third-party/${folder}`) : [];
    const entry = matches.find(item => item.type === 'local') || matches.find(item => item.type === 'global');
    if (!entry)
        throw new Error(sxT("bR1uGfTGrXSUn6yXyr8gKGg-QWPk0fRxmJ2-IdZUJqyFykMnS50Bg0ujLYGiO55dEJC-p4"));
    return { extensionName: folder, global: entry.type === 'global' };
}
export async function checkUpdate({ force = false } = {}) {
    const saved = readLocal(CACHE_KEY);
    if (!force && saved?.version === VERSION && Date.now() - Number(saved.at || 0) < REUSE_MS)
        return { available: !!saved.available, checkedAt: saved.at };
    const response = await ask('/api/extensions/version', await installed(), 30000, sxT("jnjqMGnwmfa"));
    if (!response.ok)
        throw new Error(response.status === 403 || response.status === 401 ? sxT("DpKMtC_KClaTa_AM023Om08G0N4dXRVCYW1-xAp1OgsuqhcfWhfdH6f89UMd0KghJ3-sH2xAdC8KCI") : sxT("0niATkRT9Zn_prKme50yCVwEf1UcolQxnwJy8Z07CuyXZp6tHD9vTS3W6PWyiQjHmKw"));
    const info = await response.json();
    const result = { available: info?.isUpToDate === false, checkedAt: Date.now() };
    writeLocal(CACHE_KEY, { at: result.checkedAt, version: VERSION, available: result.available });
    return result;
}
export function lastCheck() {
    const saved = readLocal(CACHE_KEY);
    return saved?.version === VERSION ? { available: !!saved.available, checkedAt: Number(saved.at || 0) } : null;
}
export async function runUpdate() {
    const response = await ask('/api/extensions/update', await installed(), 180000, sxT("pk7Bzy"));
    if (!response.ok) {
        if (response.status === 401 || response.status === 403)
            throw new Error(sxT("yp4z-tr9_0rLRF_fSJxgAZiQjDEtEfh5jBvRs1_sfAj_P8eg3ykBN59GSrV7-eRkUrOYvtyDaDQ"));
        let detail = '';
        try {
            detail = (await response.text()).trim().slice(0, 200);
        }
        catch { }
        throw new Error((sxT("Lr80UiRRjoqXPsW4ZhOgoKKs8rOjHOVwCVI0J8NM6gvTm4") + String(detail ? (sxT("QrrsH_NlhhU5PmI_") + String(detail)) : sxT("buJuovyVT5reDkesUIP-pJVOtpGsPPlrwhquhgU3"))));
    }
    const result = await response.json();
    const updated = result?.isUpToDate === false;
    writeLocal(CACHE_KEY, { at: Date.now(), version: VERSION, available: false });
    return updated;
}
export function updatedFrom() {
    const seen = readLocal(SEEN_KEY);
    if (!seen) {
        writeLocal(SEEN_KEY, VERSION);
        return '';
    }
    return seen === VERSION ? '' : String(seen);
}
export function markSeen() {
    writeLocal(SEEN_KEY, VERSION);
}
export function compareVersions(a, b) {
    const parse = value => String(value || '').split('.').map(part => parseInt(part, 10) || 0);
    const [left, right] = [parse(a), parse(b)];
    for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
        const delta = (left[index] || 0) - (right[index] || 0);
        if (delta)
            return delta;
    }
    return 0;
}
