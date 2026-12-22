import { sxT } from "../textTable.js?v=0.58.1";
import { parseCss, stringifyCss, cleanStatusCss } from "../prompt/core/lib/statusBarClean.js?v=0.58.1";
import { MAX_ITEMS } from "./regex.js?v=0.58.1";
import { textureValue } from "./texture.js?v=0.58.1";
const SLOT_GROUPS = Object.freeze({
    [sxT("p8Nr44")]: 'when', [sxT("GpoLqw")]: 'now', [sxT("FJ99Tw")]: 'promise', [sxT("8e8")]: 'wear', [sxT("yMbwS9BP")]: 'wearx', [sxT("dsgFPw")]: 'body', [sxT("LQb2yy")]: 'hold',
    [sxT("VH8")]: 'eat', [sxT("x07")]: 'stay', [sxT("xi8")]: 'go', [sxT("Zxbxz-BN")]: 'gox', [sxT("ig_AaI")]: 'u1', [sxT("hDDbS8eEhv8")]: 'u1x', [sxT("ig_vaI")]: 'u2', [sxT("hDDLS8eEhv8")]: 'u2x',
});
export const prefixOf = code => `sx${String(code).toLowerCase()}`;
const WRAP_CSS = [
    '.P-sxbox{margin:.75em 0;max-width:100%;box-sizing:border-box;--tex1:none;--tex2:none;--tex3:none}',
    '.P-sxbox,.P-sxbox *{text-shadow:none}',
    '.P-sxbox *,.P-sxbox *::before,.P-sxbox *::after{box-sizing:border-box}',
    '.P-sxbox .P-sx{position:relative;display:block}',
    '.P-sxbox .P-sum{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px;min-height:30px}',
    '.P-sxbox .P-sum::-webkit-details-marker{display:none}',
    '.P-sxbox .P-sum::marker{content:""}',
    '.P-sxbox .P-strip{flex:1 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}',
    '.P-sxbox .P-arrow{flex:none;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;opacity:.6}',
    '.P-sxbox .P-arrow::before{content:"";width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg)}',
    '.P-sxbox .P-sx[open]>.P-sum{position:absolute;top:2px;right:2px;z-index:3;width:30px;min-height:30px;height:30px;padding:0;margin:0;justify-content:center;background:none;border:0}',
    '.P-sxbox .P-sx[open]>.P-sum .P-strip{display:none}',
    '.P-sxbox .P-sx[open] .P-arrow::before{transform:translateY(2px) rotate(-135deg)}',
    '.P-sxbox .P-tod{position:absolute;top:3px;right:34px;z-index:3;width:28px;height:28px;border-radius:50%;border:1px solid currentColor;opacity:.55;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.P-sxbox .P-tod::before{content:"";display:block;width:12px;height:12px;border-radius:50%;box-shadow:inset -4px -2px 0 0 currentColor}',
    '.P-sxbox .P-sx:not([data-night=""]) .P-tod::before{width:6px;height:6px;background:currentColor;box-shadow:0 -6px 0 -2px currentColor,0 6px 0 -2px currentColor,6px 0 0 -2px currentColor,-6px 0 0 -2px currentColor,4px 4px 0 -2px currentColor,-4px -4px 0 -2px currentColor,4px -4px 0 -2px currentColor,-4px 4px 0 -2px currentColor}',
    '.P-sxbox .P-dots{position:absolute;top:13px;right:70px;z-index:3;display:flex;gap:8px}',
    '.P-sxbox .P-dot{display:block;width:8px;height:8px;border-radius:50%;background:currentColor;opacity:.3;cursor:pointer}',
    '.P-sxbox .P-dot.P-on{opacity:.85}',
    '.P-sxbox .P-ava{display:block;width:100%;height:100%;max-width:96px;max-height:128px;object-fit:cover;border-radius:inherit}',
    '.P-sxbox .P-ava-none{min-height:24px;background:currentColor;opacity:.15}',
    '.P-sxbox .P-sx-ava{width:44px;height:44px;border-radius:50%;overflow:hidden;margin:0 0 8px}',
    '.P-sxbox .P-sx [data-v=""]{display:none!important}',
    '.P-sxbox .P-it[data-e=""]{display:none!important}',
    '.P-sxbox [data-sxpg]:not([data-sxpg="1"]):not([data-sxon]),.P-sxbox [data-sxin]:not([data-sxon]),.P-sxbox [data-sxoff]{display:none!important}',
    '.P-sxbox [data-sxto],.P-sxbox [data-sxopen],.P-sxbox [data-sxback]{cursor:pointer}',
    '.P-sxbox .P-sx-tabs{display:flex;gap:16px;margin-top:8px;font-size:12px}',
    '.P-sxbox .P-sx-tabs>*{opacity:.55}',
    '.P-sxbox .P-sx-tabs>[data-sxon]{opacity:1;font-weight:700}',
].join('');
function scopeSelector(selector, P) {
    let out = '';
    let quote = '';
    let bracket = 0;
    for (let i = 0; i < selector.length; i++) {
        const c = selector[i];
        if (quote) {
            out += c;
            if (c === quote)
                quote = '';
            continue;
        }
        if (c === '"' || c === "'") {
            quote = c;
            out += c;
            continue;
        }
        if (c === '[')
            bracket++;
        else if (c === ']')
            bracket = Math.max(0, bracket - 1);
        if (c === '.' && !bracket) {
            const name = selector.slice(i + 1).match(/^-?[_a-zA-Z -￿][\w -￿-]*/)?.[0];
            if (name) {
                out += `.${P}-${name}`;
                i += name.length;
                continue;
            }
        }
        out += c;
    }
    out = out.replace(/^\s*(?::root|html|body)\b\s*/i, '')
        .replace(/(^|[\s>+~])(?=\[data-tod\s*=)/g, `$1.${P}-sx`)
        .replace(new RegExp(sxT("4BNsPChv2g9ieC0HXpM-ojE0iy9r1saDBi4CYuz1HkUQmZXIvRPiKthocc11vnSB0otDBO_ADjaaiULVOecOTAZb4KUBnsP-"), "g"), ':not([data-night=""])')
        .replace(new RegExp(sxT("C0hvwrmC__Qno6rHODfGCVTDvvApuGRbiubuz1Y1Ex8XP_x98bnbmyRJCj-S6O0gjlWRUH9-ctE24_7XzMtSr2v3AkkLJnTwj_f"), "g"), '[data-night=""]');
    return out.startsWith(`.${P}-sxbox`) ? out : `.${P}-sxbox ${out}`.trim();
}
function splitSelectors(text) {
    const parts = [];
    let depth = 0;
    let quote = '';
    let from = 0;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (quote) {
            if (c === quote)
                quote = '';
            continue;
        }
        if (c === '"' || c === "'")
            quote = c;
        else if (c === '(' || c === '[')
            depth++;
        else if (c === ')' || c === ']')
            depth = Math.max(0, depth - 1);
        else if (c === ',' && !depth) {
            parts.push(text.slice(from, i));
            from = i + 1;
        }
    }
    parts.push(text.slice(from));
    return parts.map(part => part.trim()).filter(Boolean);
}
function scopeCss(css, P) {
    const nodes = parseCss(css);
    const frames = new Map();
    const collect = list => list.forEach(node => {
        if (node.at === 'keyframes')
            frames.set(node.prelude, `${P}-${node.prelude}`);
        else if (node.at)
            collect(node.children);
    });
    collect(nodes);
    const renameAnimation = value => value.replace(/[\w-]+/g, word => frames.get(word) || word);
    const walk = list => list.map(node => {
        if (node.at === 'keyframes')
            return { ...node, prelude: frames.get(node.prelude) || node.prelude };
        if (node.at)
            return { ...node, children: walk(node.children) };
        const selector = splitSelectors(node.selector).map(part => scopeSelector(part, P)).join(',');
        const decls = node.decls.map(([prop, value]) => [prop, /^(?:-webkit-)?animation(?:-name)?$/.test(prop) ? renameAnimation(value) : prop === 'content' ? textInContent(value) : /^--tex[1-3]$/.test(prop) ? textureValue(value) : value]);
        return { selector, decls };
    });
    return stringifyCss(walk(nodes));
}
const EMOJI_LIKE = /([\u00A9\u00AE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2702\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2733\u2734\u2744\u2747\u2763\u2764\u27A1\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299])(?![\uFE0E\uFE0F])/g;
const asText = text => text.replace(EMOJI_LIKE, '$1\uFE0E');
const textInHtml = html => html.replace(/(^|>)([^<]+)/g, (whole, lead, text) => lead + asText(text));
const textInContent = value => asText(value).replace(/\\([0-9a-fA-F]{2,6})\s?(?!\\0*FE0[EF])/g, (whole, hex) => {
    const char = String.fromCodePoint(parseInt(hex, 16));
    EMOJI_LIKE.lastIndex = 0;
    return EMOJI_LIKE.test(char) ? `\\${hex}\\FE0E ` : whole;
});
export const scopeHtml = (html, P) => textInHtml(String(html || ''))
    .replace(/\$/g, '&#36;')
    .replace(/\bclass="([^"]*)"/g, (_, names) => `class="${names.split(/\s+/).filter(Boolean).map(name => `${P}-${name}`).join(' ')}"`);
const fillSlots = html => html.replace(/\[\[([^\]]{1,8})\]\]/g, (whole, slot) => {
    if (slot === sxT("GpoLqw"))
        return '$<here>$<now>';
    const page = slot.match(new RegExp(sxT("bvcbUT7zu9hqua-W-7dCNrEMSxIg2gi4nxJrNdhsE279k4"), ""));
    return page ? `$<pg${page[1]}s${page[2]}>` : SLOT_GROUPS[slot] ? `$<${SLOT_GROUPS[slot]}>` : '';
});
const attr = text => String(text || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function scheduleItem(item, i) {
    const marked = item.replace(/^<([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/, (_, tag, attrs, self) => `<${tag}${attrs} data-now="$<m${i}>" data-done="$<b${i}>$<d${i}>" data-e="$<n${i}>"${self}>`);
    return marked.replace(new RegExp(sxT("gi2PfYdVVhQLs0GXjpVxrg8GL7f"), "g"), `$<t${i}>`).replace(new RegExp(sxT("gi2PfYdVVhtHvuCBjpVxrg8GL7f"), "g"), `$<n${i}>`);
}
export function assembleLook(draw, { code, look = 0, open = true, tod = 'story', names = [], style = true, avatar = '' }) {
    const P = prefixOf(code);
    const css = lookCss(draw, P);
    const item = scopeHtml(draw.item, P);
    const items = Array.from({ length: MAX_ITEMS }, (_, i) => scheduleItem(item, i)).join('');
    const face = avatar ? `<img class="${P}-ava" src="${attr(String(avatar).replace(/\$/g, '%24'))}" alt="">` : `<i class="${P}-ava ${P}-ava-none"></i>`;
    const full = fillSlots(scopeHtml(draw.full, P).replace(new RegExp(sxT("gi2PfYdVVhQrsnlfjpVxrg8GL7f"), "g"), () => items).replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), () => face));
    const strip = fillSlots(scopeHtml(draw.strip, P));
    const night = tod === 'day' ? '' : tod === 'night' ? sxT("PlC") : '$<night>';
    const dots = names.length < 2 ? '' : names.map((_, k) => `<i class="${P}-dot${k === look ? ` ${P}-on` : ''}" data-sxlook="${k}" title="${attr(names[k] ? (sxT("yES8Djg9") + String(names[k]) + sxT("Xqk")) : '')}"></i>`).join('');
    return wrapLook({ P, code, css: style ? css : '', night, open, strip, full, dots });
}
export function wrapLook({ P, attr: codeAttr = 'data-sxcode', code, css = '', night, open, strip, full, dots = '' }) {
    return `\n\n<div class="${P}-sxbox" ${codeAttr}="${attr(code)}">${css ? `<style>${css}</style>` : ''}`
        + `<details class="${P}-sx" data-night="${night}"${open ? ' open' : ''}><summary class="${P}-sum"><span class="${P}-strip">${strip}</span><span class="${P}-arrow"></span></summary>`
        + ("<div class=\"" + String(P) + "-sx-full\">" + String(full) + "<span class=\"" + String(P) + "-dots\">" + String(dots) + "</span><i class=\"" + String(P) + sxT("LlNW2HKdoODHw2H6DCJDhoU8ZbbxQW6ae3q6uiZJjRlqht3su74Xned0mLQNyI0nK3BetxU9nMwas2fndO8YF-9QZI1VqooMqJ71haPtA6Xq_sMqOqOprKHV7UmQ9i3TFmiI9q49K5guzMOuoVkf3SeyggoUxr2omfV9E4"));
}
export const lookCss = (draw, P) => WRAP_CSS.replace(/\.P-/g, `.${P}-`) + scopeCss(cleanStatusCss(String(draw.css || '').replace(/\$/g, '')), P);
export const pageCss = (draw, code) => cssForPage(lookCss(draw, prefixOf(code)), code);
export function cssForPage(css, code) {
    const P = prefixOf(code);
    const walk = list => list.map(node => {
        if (node.at === 'keyframes')
            return node;
        if (node.at)
            return { ...node, children: walk(node.children) };
        const selector = splitSelectors(node.selector).map(part => `.mes_text ${part.split(`.${P}-`).join(`.custom-${P}-`)}`).join(',');
        return { ...node, selector };
    });
    return stringifyCss(walk(parseCss(css)));
}
