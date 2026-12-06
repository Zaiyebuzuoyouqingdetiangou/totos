import { summaryLine } from "../prompt/sections.js?v=0.7.2";
const cache = new Map();
const MAX_CACHE = 400;
function firstLine(text) {
    for (const raw of String(text || '').split('\n')) {
        const line = raw.replace(/^[#>\-*\s]+/, '').replace(/\*\*/g, '').trim();
        if (line)
            return line.slice(0, 48);
    }
    return '';
}
export function personaSummary(id, description) {
    const text = String(description || '');
    const hit = cache.get(id);
    if (hit && hit.text === text)
        return hit.line;
    const line = text.trim() ? (summaryLine(text) || firstLine(text)) : '';
    if (cache.size >= MAX_CACHE)
        cache.clear();
    cache.set(id, { text, line });
    return line;
}
