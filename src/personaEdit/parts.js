import { HEADING } from "../prompt/sections.js?v=0.39.0";
export function partsOf(text) {
    const source = String(text ?? '');
    const parts = [];
    let at = 0;
    let open = { title: '', from: 0, bodyFrom: 0 };
    const close = end => {
        const body = source.slice(open.bodyFrom, end).trim();
        if (open.title || body)
            parts.push({ ...open, to: end, body });
    };
    for (const line of source.split('\n')) {
        const match = line.replace(/\r$/, '').match(HEADING);
        if (match) {
            close(at);
            open = { title: match[1], from: at, bodyFrom: Math.min(source.length, at + line.length + 1) };
        }
        at += line.length + 1;
    }
    close(source.length);
    return parts;
}
export function replaceBody(text, part, body) {
    const source = String(text ?? '');
    const head = source.slice(part.from, part.bodyFrom).trim();
    const middle = [head, String(body ?? '').trim()].filter(Boolean).join('\n');
    return [source.slice(0, part.from).replace(/\s+$/, ''), middle, source.slice(part.to).replace(/^\s+/, '')].filter(Boolean).join('\n\n');
}
