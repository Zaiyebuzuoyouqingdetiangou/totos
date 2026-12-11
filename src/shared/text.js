import { sxT } from "../textTable.js?v=0.29.2";
export function formatCount(n) {
    return Math.max(0, Math.round(Number(n) || 0)).toLocaleString('en-US');
}
export function errorText(error, fallback = sxT("B5VrtLPpW9mlEqAPlRiBL4FXqVf")) {
    let current = error;
    let text = '';
    for (let depth = 0; current && depth < 4; depth += 1) {
        const message = typeof current === 'string' ? current : current?.message;
        if (message && !/^API request failed$/i.test(String(message)))
            text = String(message);
        current = current?.cause;
    }
    return (text || fallback).slice(0, 600);
}
export async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    }
    catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
        (document.querySelector('dialog[open].sx-panel') || document.body).append(area);
        area.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        }
        catch {
            ok = false;
        }
        area.remove();
        return ok;
    }
}
