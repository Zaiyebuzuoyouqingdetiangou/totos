import { sxT } from "../textTable.js?v=0.68.0";
import { aP as readTrouble, L as h, U as copyText } from "./idle.js?v=0.68.0";
import { o as openSheet } from "./panel.js?v=0.68.0";
import { c as loadScriptModule, g as getContext, V as VERSION } from "./boot.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./ball.js?v=0.68.0";
const TOP = 6;
const MOST = 500000;
const pad = value => String(value).padStart(2, '0');
const clock = at => { const time = new Date(at); return `${pad(time.getHours())}:${pad(time.getMinutes())}`; };
function deviceOf(agent = navigator.userAgent, touch = navigator.maxTouchPoints || 0) {
    const system = /iPhone|iPod/.test(agent) ? 'iPhone' : /iPad/.test(agent) || (/Macintosh/.test(agent) && touch > 1) ? 'iPad' : /Android/.test(agent) ? sxT("0H1F4w") : /Windows/.test(agent) ? 'Windows' : /Macintosh/.test(agent) ? 'Mac' : /Linux/.test(agent) ? 'Linux' : '';
    const browser = /; wv\)/.test(agent) ? sxT("czsTd1wz-NyjrGqJF7uvZ4") : /Edg(?:e|A|iOS)?\//.test(agent) ? 'Edge' : /Firefox|FxiOS/.test(agent) ? 'Firefox' : /Chrome|CriOS/.test(agent) ? 'Chrome' : /Safari\//.test(agent) && /Version\//.test(agent) ? 'Safari' : sxT("czsTd1wz-NyjrGqJF7uvZ4");
    const kind = ['iPhone', sxT("0H1F4w")].includes(system) ? sxT("LQL7zw") : system === 'iPad' ? sxT("8Ygqzw") : sxT("tnN-my");
    return { kind, system, browser };
}
function sizeOf(value) {
    let left = MOST;
    const count = (item, depth) => {
        if (typeof item === 'string') {
            const step = Math.max(1, Math.floor(item.length / 64));
            let seen = 0;
            let wide = 0;
            for (let i = 0; i < item.length; i += step) {
                seen += 1;
                if (item.charCodeAt(i) > 0x7f)
                    wide += 1;
            }
            return item.length * (1 + (seen ? (2 * wide) / seen : 0)) + 3;
        }
        if (!item || typeof item !== 'object')
            return 5;
        left -= 1;
        if (left < 0 || depth > 100)
            return 0;
        const plain = typeof item.toJSON === 'function' ? item.toJSON() : item;
        if (plain !== item)
            return count(plain, depth + 1);
        let total = 2;
        if (Array.isArray(item))
            for (const one of item)
                total += count(one, depth + 1) + 1;
        else
            for (const key of Object.keys(item))
                total += key.length + 4 + count(item[key], depth + 1);
        return total;
    };
    return count(value, 0);
}
const safeSize = value => {
    try {
        return sizeOf(value);
    }
    catch {
        return 0;
    }
};
const mb = bytes => `${(bytes / 1048576).toFixed(1)} MB`;
async function versionOfHost() {
    const shown = String((await loadScriptModule())?.displayVersion || '').split(' ').slice(0, 2).join(' ');
    return shown.replace(/^SillyTavern/, sxT("wl8k2y")).replace(/^TauriTavern/, 'TT') || sxT("wl8k2y");
}
function settingsLine(ctx) {
    const parts = [[sxT("ei94Dw"), ctx.powerUserSettings], [sxT("3VU4Dw"), ctx.chatCompletionSettings], ...Object.entries(ctx.extensionSettings || {})].map(([name, value]) => [name, safeSize(value)]);
    const total = parts.reduce((sum, [, size]) => sum + size, 0);
    const big = parts.filter(([, size]) => size > 0.3 * 1048576).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return (sxT("ePZN3-3x3Bk") + String(total < 0.05 * 1048576 ? sxT("1eabks9z44nUEuAJbP8u8iDg") : (sxT("FJ0uaI") + String(mb(total)))) + String(big.length ? (sxT("PIeXfAn4urU") + String(big.map(([name, size]) => `${name} ${mb(size)}`).join(sxT("4qk"))) + sxT("Tz7")) : ''));
}
function topFreezes(freezes) {
    const byName = new Map();
    for (const { ms, what } of freezes) {
        const item = byName.get(what) || { what, ms: 0, count: 0 };
        item.ms = Math.max(item.ms, ms);
        item.count += 1;
        byName.set(what, item);
    }
    return [...byName.values()].sort((a, b) => b.ms - a.ms).slice(0, TOP);
}
async function buildReport() {
    const ctx = getContext() || {};
    const { freezes, errors } = readTrouble();
    const { kind, system, browser } = deviceOf();
    const personas = Object.keys(ctx.powerUserSettings?.personas || {}).length;
    const top = topFreezes(freezes);
    return [
        (sxT("UBby1Vla") + String(VERSION) + " \u00B7 " + String(await versionOfHost())),
        [`${kind} ${window.innerWidth}×${window.innerHeight}`, system, browser].filter(Boolean).join(' · '),
        ("" + String(settingsLine(ctx)) + sxT("srBc6CFSKJGo_ZduxlG") + String(ctx.characters?.length || 0) + sxT("P6PopswzNS1JRZpRLZAJ64") + String(personas) + sxT("v_uaP4")),
        '',
        sxT("Dh3Gmqb6njbo9nulU4T1vBxn"),
        ...(top.length ? top.map(({ ms, what, count }) => ("\u00B7 " + String((ms / 1000).toFixed(2)) + sxT("27-R3O_H1n9fzw") + String(what) + String(count > 1 ? (sxT("T67") + String(count) + sxT("IhjLZjyH")) : ''))) : [sxT("6BfrfnsT9LJh9GStk29LYD-O")]),
        '',
        (sxT("xogm8Z-6y2y72I") + String(errors.length) + sxT("IhDWEjyH")),
        ...(errors.length ? errors.slice(-12).reverse().map(({ text, at }) => `· ${clock(at)} ${text}`) : [sxT("GcL7S6EiiUC")]),
    ].join('\n');
}
async function openTroubleSheet() {
    const text = await buildReport();
    openSheet(sxT("LwqlZLCdfgrpZsnsBTa"), () => {
        const copy = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("PHSQ44") });
        copy.addEventListener('click', async () => { copy.textContent = await copyText(text) ? sxT("sS2odyz-pBk") : sxT("kcsrcpl36ZxtY3blHCWuG9--te3uHocw0Xy7B4"); });
        return [h('pre', { class: 'sx-report', text }), copy];
    });
}
export { openTroubleSheet };
