import { sxT } from "../textTable.js?v=0.50.0";
import { loadScriptModule } from "./stModules.js?v=0.50.0";
export function getContext() {
    try {
        return globalThis.SillyTavern?.getContext?.() || null;
    }
    catch {
        return null;
    }
}
export async function countTokens(text) {
    try {
        const count = await getContext()?.getTokenCountAsync?.(String(text || ''));
        return Number.isFinite(count) ? count : null;
    }
    catch {
        return null;
    }
}
export function saveHostSettings() {
    try {
        getContext()?.saveSettingsDebounced?.();
    }
    catch { }
}
export async function saveHostSettingsNow() {
    try {
        const script = await loadScriptModule();
        if (typeof script?.saveSettings === 'function')
            return (await script.saveSettings()) !== false;
    }
    catch { }
    saveHostSettings();
    return true;
}
export function requestHeaders() {
    const headers = getContext()?.getRequestHeaders?.();
    return headers && typeof headers === 'object' ? headers : { 'Content-Type': 'application/json' };
}
export function toast(kind, message, onClick) {
    try {
        globalThis.toastr?.[kind]?.(String(message), sxT("wHEst4"), onClick ? { onclick: onClick, timeOut: 8000 } : undefined);
    }
    catch { }
}
export function inGroupChat() {
    const ctx = getContext();
    return !!ctx?.groupId;
}
