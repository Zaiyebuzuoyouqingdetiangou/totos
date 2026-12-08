import { VERSION } from "../version.js?v=0.16.0";
const WAIT_MS = 4000;
let pending = null;
export function styleVersion() {
    try {
        return getComputedStyle(document.documentElement).getPropertyValue('--sx-style-version').replace(/["'\s]/g, '');
    }
    catch {
        return '';
    }
}
function ownSheets(fresh) {
    const target = new URL(fresh.href).pathname;
    return [...document.querySelectorAll('link[rel~="stylesheet"]')]
        .filter(link => link !== fresh && (() => { try {
        return new URL(link.href, location.href).pathname === target;
    }
    catch {
        return false;
    } })());
}
export function ensureStyle() {
    if (styleVersion() === VERSION)
        return Promise.resolve(true);
    if (pending)
        return pending;
    pending = new Promise(resolve => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.dataset.sxStyle = VERSION;
        link.href = new URL(`../../style.css?v=${VERSION}&fresh=${Date.now().toString(36)}`, import.meta.url).href;
        let done = false;
        const finish = ok => {
            if (done)
                return;
            done = true;
            clearTimeout(timer);
            if (ok)
                for (const old of ownSheets(link))
                    old.disabled = true;
            else {
                link.remove();
                pending = null;
            }
            resolve(ok && styleVersion() === VERSION);
        };
        const timer = setTimeout(() => finish(styleVersion() === VERSION), WAIT_MS);
        link.addEventListener('load', () => finish(true));
        link.addEventListener('error', () => finish(false));
        document.head.append(link);
    });
    return pending;
}
