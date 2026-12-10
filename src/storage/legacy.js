import { sxT } from "../textTable.js?v=0.24.1";
export function oldLocal(key) {
    try {
        const raw = globalThis.localStorage?.getItem(key);
        return raw === null || raw === undefined ? null : JSON.parse(raw);
    }
    catch {
        return null;
    }
}
export function dropOldLocal(key) {
    try {
        globalThis.localStorage?.removeItem(key);
    }
    catch { }
}
export function once(fn) {
    let running = null;
    return () => {
        running ??= Promise.resolve().then(fn).catch(error => { console.warn(sxT("Zu1XCX8gnUQsoSYkTltb-2kCUZlXS2EEJ1t4mJXmwAYia4qU"), error); });
        return running;
    };
}
