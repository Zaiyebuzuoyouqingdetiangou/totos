import { sxT } from "../textTable.js?v=0.61.2";
import { r as requestHeaders, d as readUi, V as VERSION, w as writeUi } from "./boot.js?v=0.61.2";
import "./idle.js?v=0.61.2";
import { I as CACHE_KEY, S as SEEN_KEY, G as compareVersions } from "./panel.js?v=0.61.2";
import "./chat.js?v=0.61.2";
import "./ball.js?v=0.61.2";
const REUSE_MS = 6 * 60 * 60 * 1000;
function ownFolder(moduleUrl = new URL("../update/check.js", import.meta.url).href) {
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
const whereFrom = info => ({
    branch: String(info?.currentBranchName || info?.current_branch_name || '').trim().slice(0, 120),
    remote: String(info?.remoteUrl || info?.remote_url || '').trim().slice(0, 300),
});
const fromSaved = saved => ({ available: !!saved.available, checkedAt: Number(saved.at || 0), branch: String(saved.branch || ''), remote: String(saved.remote || '') });
async function checkUpdate({ force = false } = {}) {
    const saved = readUi('update', CACHE_KEY);
    if (!force && saved?.version === VERSION && Date.now() - Number(saved.at || 0) < REUSE_MS)
        return fromSaved(saved);
    const response = await ask('/api/extensions/version', await installed(), 30000, sxT("jnjqMGnwmfa"));
    if (!response.ok)
        throw new Error(response.status === 403 || response.status === 401 ? sxT("DpKMtC_KClaTa_AM023Om08G0N4dXRVCYW1-xAp1OgsuqhcfWhfdH6f89UMd0KghJ3-sH2xAdC8KCI") : sxT("0niATkRT9Zn_prKme50yCVwEf1UcolQxnwJy8Z07CuyXZp6tHD9vTS3W6PWyiQjHmKw"));
    const info = await response.json();
    const result = { available: info?.isUpToDate === false, checkedAt: Date.now(), ...whereFrom(info) };
    writeUi('update', { at: result.checkedAt, version: VERSION, available: result.available, branch: result.branch, remote: result.remote });
    return result;
}
function lastCheck() {
    const saved = readUi('update', CACHE_KEY);
    return saved?.version === VERSION ? fromSaved(saved) : null;
}
async function runUpdate() {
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
    const saved = readUi('update', CACHE_KEY);
    writeUi('update', { at: Date.now(), version: VERSION, available: false, branch: saved?.branch || '', remote: saved?.remote || '' });
    return updated;
}
function updatedFrom() {
    const seen = readUi('seen', SEEN_KEY);
    if (!seen) {
        writeUi('seen', VERSION);
        return '';
    }
    return compareVersions(VERSION, seen) > 0 ? String(seen) : '';
}
function markSeen() {
    writeUi('seen', VERSION);
}
export { ask, checkUpdate, compareVersions, installed, lastCheck, markSeen, ownFolder, runUpdate, updatedFrom };
