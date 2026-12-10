import { sxT } from "../textTable.js?v=0.24.0";
import { summaryLine } from "../prompt/sections.js?v=0.24.0";
const cache = new Map();
const MAX_CACHE = 400;
const PREVIEW = 80;
const FIELDS = [[sxT("zQub44")], [sxT("JZ9S1w")], [sxT("nvfnGRTHCxcKuy"), sxT("lDu9P4"), sxT("ds3XP4")]];
const clean = raw => raw.replace(/^[\s#>*\-•·+]+/, '').replace(/\*\*|__/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').trim();
function looseSummary(text) {
    const found = [];
    for (const raw of text.split(new RegExp(sxT("Jrzs6J6SxqvCu882vPG"), ""))) {
        const line = clean(raw);
        const at = line.search(new RegExp(sxT("xcL_r9wDAS4"), ""));
        if (at <= 0)
            continue;
        const label = line.slice(0, at).replace(/\s/g, '');
        const value = line.slice(at + 1).trim();
        if (!value)
            continue;
        FIELDS.forEach((names, index) => { if (!found[index] && names.includes(label))
            found[index] = value; });
    }
    const parts = found.filter(Boolean).map(value => value.split(new RegExp(sxT("0BfnxLazN5bnE6XncQ3Z8hNg"), ""))[0].trim().slice(0, 16)).filter(Boolean);
    return parts.length >= 2 ? parts.join(' · ') : '';
}
const isHeading = (raw, line) => /^\s*#/.test(raw) || (line.length <= 12 && !new RegExp(sxT("lkjTKPZuCiAr_C3RRFZee40XwZ1V2QYm7dH_cxjVN7pSU1zFjkVH4KZnbZHlNOOVlIjyj4"), "").test(line.replace(new RegExp(sxT("Csi5w48CGBQsoh43pWbbACxIyQVQN5IhNYw_uo_ID18TP_x9w0nCmjd07b-66iXTMOZVRYU-TJEOvUMUwMtvSTQ3J8pIJH_wGBf"), ""), '')));
function preview(text) {
    const lines = String(text || '').split('\n').map(raw => ({ raw, line: clean(raw) })).filter(item => item.line);
    const body = lines.filter((item, index) => !(isHeading(item.raw, item.line) && index < lines.length - 1));
    let out = '';
    for (const { line } of body.length ? body : lines) {
        out = out ? `${out} ${line}` : line;
        if (out.length >= PREVIEW)
            break;
    }
    return out.length > PREVIEW ? `${out.slice(0, PREVIEW)}…` : out;
}
export function personaSummary(id, description) {
    const text = String(description || '');
    const hit = cache.get(id);
    if (hit && hit.text === text)
        return hit.line;
    const line = text.trim() ? (summaryLine(text) || looseSummary(text) || preview(text)) : '';
    if (cache.size >= MAX_CACHE)
        cache.clear();
    cache.set(id, { text, line });
    return line;
}
export const LONG_PERSONA = 3000;
export function isLongPersona(persona) {
    return String(persona?.description || '').trim().length > LONG_PERSONA;
}
