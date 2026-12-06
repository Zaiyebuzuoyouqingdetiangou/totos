import { sxT } from "../textTable.js?v=0.7.0";
const ENTRY_ID = 'totos_wand_entry';
const HELPER_ID = 'totos_wand_helper';
const INFLIGHT_KEY = 'totos_inflight_v1';
let loading = null;
async function open(view) {
    loading ??= import("./boot.js?v=0.7.0");
    try {
        const { openFromEntry } = await loading;
        await openFromEntry(view);
    }
    catch (error) {
        loading = null;
        console.error(sxT("0e2zSq5qDZY4c5yqEAG-ug3NqOw"), error);
        try {
            globalThis.toastr?.error?.(sxT("DTY78bmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"), sxT("wHEst4"));
        }
        catch { }
    }
}
function hasUnfinished() {
    try {
        return !!localStorage.getItem(INFLIGHT_KEY);
    }
    catch {
        return false;
    }
}
function buildWandEntry(id = ENTRY_ID) {
    const helper = id === HELPER_ID;
    const entry = document.createElement('div');
    entry.id = id;
    entry.className = 'list-group-item flex-container flexGap5';
    entry.setAttribute('role', 'button');
    entry.tabIndex = 0;
    const iconHolder = document.createElement('span');
    iconHolder.className = 'extensionsMenuExtensionButton';
    iconHolder.setAttribute('aria-hidden', 'true');
    iconHolder.innerHTML = '<svg viewBox="0 0 32 32" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 16C4 2 11 1 14 14M18 14C20 1 27 2 23 16M9 16c-7 11 3 15 9 14s13-8 5-14c-4-3-10-3-14 0Z"/><path d="M12 22h1m6 0h1m-6 4 2 1 2-1"/></svg>';
    const label = document.createElement('span');
    label.textContent = helper ? sxT("iw-w4UFSGqz4u6LOl24") : hasUnfinished() ? sxT("QfZaxUbqnw5S_aFAy2duMJtqlj20zy") : sxT("wHEst4");
    entry.append(iconHolder, label);
    entry.addEventListener('click', () => {
        if (helper) {
            open('assistant');
            return;
        }
        label.textContent = sxT("wHEst4");
        open(hasUnfinished() ? 'stage' : 'side');
    });
    entry.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ')
            return;
        event.preventDefault();
        if (!event.repeat)
            entry.click();
    });
    return entry;
}
export function mountEntry() {
    const wand = buildWandEntry();
    const helper = buildWandEntry(HELPER_ID);
    const place = () => {
        const menu = document.getElementById('extensionsMenu');
        if (menu && !wand.isConnected)
            menu.append(wand);
        if (menu && !helper.isConnected)
            wand.after(helper);
        return !!menu;
    };
    let tries = 0;
    const retry = () => { if (!place() && (tries += 1) < 20)
        setTimeout(retry, 500); };
    retry();
    document.addEventListener('click', event => {
        if (event.target?.closest?.('#extensionsMenuButton'))
            place();
    }, true);
}
