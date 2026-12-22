import { sxT } from "../textTable.js?v=0.58.1";
import { getContext } from "./context.js?v=0.58.1";
import { loadWorldInfoModule } from "./stModules.js?v=0.58.1";
export function reloadBookPage(name) {
    try {
        getContext()?.reloadWorldInfoEditor?.(name, false);
    }
    catch { }
}
export function worldBookNames() {
    try {
        const names = getContext()?.getWorldInfoNames?.();
        return Array.isArray(names) ? names : [];
    }
    catch {
        return [];
    }
}
export const isMachineEntry = title => new RegExp(sxT("1yshrCj2epykT6VWUq9ehtFROjaILn-VQ-vnPQeIJ7LsijLVy1N4293MKW0MSdycyY-WqZ1turQ"), "").test(String(title || ''));
export async function readWorldBook(name) {
    const ctx = getContext();
    if (!name || typeof ctx?.loadWorldInfo !== 'function')
        return null;
    let data;
    try {
        data = await ctx.loadWorldInfo(name);
    }
    catch {
        return null;
    }
    const entries = data?.entries && typeof data.entries === 'object' ? Object.values(data.entries) : null;
    if (!entries)
        return null;
    return entries
        .filter(entry => entry && typeof entry === 'object')
        .sort((a, b) => (Number(a.displayIndex ?? a.uid) || 0) - (Number(b.displayIndex ?? b.uid) || 0))
        .map(entry => {
        const keys = Array.isArray(entry.key) ? entry.key.filter(key => typeof key === 'string' && key.trim()) : [];
        return {
            uid: entry.uid,
            title: String(entry.comment || keys[0] || (sxT("yzn01Vla") + String(entry.uid ?? ''))).trim(),
            content: typeof entry.content === 'string' ? entry.content : '',
            keys,
            constant: entry.constant === true,
            enabled: entry.disable !== true,
        };
    });
}
export async function loadRawWorldBook(name) {
    const ctx = getContext();
    if (!name || typeof ctx?.loadWorldInfo !== 'function')
        return null;
    const exists = worldBookNames().includes(name);
    let data = null;
    try {
        data = await ctx.loadWorldInfo(name);
    }
    catch {
        if (exists)
            throw new Error((sxT("4Y-GgqRkhn4") + String(name) + sxT("G7l_kAH-8n30GtMoZMHo-3mj5CDGHXLkwoVn24fkRoMeEs-39PCNeYDOG6CcytwNDLK0gTP0")));
        return null;
    }
    const ok = data && typeof data === 'object' && data.entries && typeof data.entries === 'object';
    if (!ok && exists)
        throw new Error((sxT("4Y-GgqRkhn4") + String(name) + sxT("G7l_kAH-8n30GtMoZMHo-3mj5CDGHXLkwoVn24fkRoMeEs-39PCNeYDOG6CcytwNDLK0gTP0")));
    return ok ? data : null;
}
let queue = Promise.resolve();
export function bookTask(task) {
    const run = queue.then(task, task);
    queue = run.catch(() => { });
    return run;
}
export async function saveWorldBook(name, data) {
    const ctx = getContext();
    if (typeof ctx?.saveWorldInfo !== 'function')
        throw new Error(sxT("LJMFB3dCnE_ZTjorZ4LixuFHU7DdehPB7L63JAu1dsUTm4"));
    await ctx.saveWorldInfo(name, data, true);
    reloadBookPage(name);
}
export async function refreshWorldList(name, { sure = true } = {}) {
    try {
        await listBook(name, sure);
    }
    catch { }
    try {
        getContext()?.reloadWorldInfoEditor?.(name, false);
    }
    catch { }
}
async function listBook(name, sure) {
    if (!name)
        return;
    const module = await loadWorldInfoModule();
    const names = module?.world_names;
    if (!Array.isArray(names))
        return;
    if (!names.includes(name)) {
        const data = await getContext()?.loadWorldInfo?.(name);
        if (!data || typeof data.entries !== 'object' || data.entries === null)
            return;
        if (!sure && !Object.keys(data.entries).length && Object.keys(data).every(key => key === 'entries'))
            return;
        names.push(name);
    }
    const index = String(names.indexOf(name));
    const has = select => [...select.options].some(option => option.textContent.trim() === name);
    const global = document.getElementById('world_info');
    if (global && !has(global)) {
        const option = new Option(name, index);
        option.selected = Array.isArray(module.selected_world_info) && module.selected_world_info.includes(name);
        global.append(option);
    }
    const editor = document.getElementById('world_editor_select');
    if (editor && !has(editor))
        editor.append(new Option(name, index));
}
export function nextEntryUid(data) {
    const used = Object.keys(data.entries).map(Number).filter(Number.isInteger);
    return used.length ? Math.max(...used) + 1 : 0;
}
