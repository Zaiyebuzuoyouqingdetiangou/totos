import { sxT } from "../textTable.js?v=0.29.1";
import { checkRabbit } from "../chatBall/start.js?v=0.29.1";
const ENTRY_ID = 'totos_wand_entry';
export const INFLIGHT_URL = '/user/files/totos-inflight.json';
const OLD_INFLIGHT_KEY = 'totos_inflight_v1';
let loading = null;
let label = null;
let unfinished = false;
let peeked = false;
let opened = false;
async function open(view) {
    try {
        checkRabbit();
    }
    catch { }
    loading ??= import("./boot.js?v=0.29.1");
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
function peekUnfinished() {
    if (peeked)
        return;
    peeked = true;
    try {
        unfinished = !!localStorage.getItem(OLD_INFLIGHT_KEY);
    }
    catch { }
    const show = () => { if (unfinished && label && !opened)
        label.textContent = sxT("QfZaxUbqnw5S_aFAy2duMJtqlj20zy"); };
    show();
    let headers = {};
    try {
        headers = globalThis.SillyTavern?.getContext?.()?.getRequestHeaders?.() || {};
    }
    catch { }
    fetch('/api/files/verify', { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ urls: [INFLIGHT_URL] }) })
        .then(response => (response.ok ? response.json() : {}))
        .then(found => (found?.[INFLIGHT_URL] === false ? '' : fetch(`${INFLIGHT_URL}?t=${Date.now()}`, { cache: 'no-store', credentials: 'same-origin' }).then(response => (response.ok ? response.text() : ''))))
        .then(text => {
        let record = null;
        try {
            record = JSON.parse(text);
        }
        catch { }
        if (typeof record?.output === 'string' && record.output.trim())
            unfinished = true;
        show();
    })
        .catch(() => { });
}
function buildWandEntry() {
    const entry = document.createElement('div');
    entry.id = ENTRY_ID;
    entry.className = 'list-group-item flex-container flexGap5';
    entry.setAttribute('role', 'button');
    entry.tabIndex = 0;
    const iconHolder = document.createElement('span');
    iconHolder.className = 'extensionsMenuExtensionButton';
    iconHolder.setAttribute('aria-hidden', 'true');
    iconHolder.innerHTML = '<svg viewBox="0 0 32 32" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 16C4 2 11 1 14 14M18 14C20 1 27 2 23 16M9 16c-7 11 3 15 9 14s13-8 5-14c-4-3-10-3-14 0Z"/><path d="M12 22h1m6 0h1m-6 4 2 1 2-1"/></svg>';
    label = document.createElement('span');
    label.textContent = sxT("wHEst4");
    entry.append(iconHolder, label);
    entry.addEventListener('click', () => {
        label.textContent = sxT("wHEst4");
        open(unfinished && !opened ? 'stage' : 'side');
        opened = true;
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
    const place = () => {
        const menu = document.getElementById('extensionsMenu');
        if (menu && !wand.isConnected)
            menu.append(wand);
        return !!menu;
    };
    let tries = 0;
    const retry = () => { if (!place() && (tries += 1) < 20)
        setTimeout(retry, 500); };
    retry();
    document.addEventListener('click', event => {
        if (!event.target?.closest?.('#extensionsMenuButton'))
            return;
        place();
        peekUnfinished();
    }, true);
}
