import { sxT } from "../textTable.js?v=0.36.0";
export const HEADING = new RegExp(sxT("w0mbzz81FuDHRjCJqbki7BI98dLXnkQVrhpnY4ATRZlAhdfqATHP8_aca2akApqQJ4exoStUaNY5dYKvrLcjA3NoZIweJash-98lVFPpA9_4E8Umpcwytx_FQ6qFvjZufMrKv-1w9wGIxYZAqrkwTsvDuRlfqCx4EfygHsb3U9AAZwf0c7guz_RXzupOkkO9LXN2U7UhTcql4nJ68-rqYq58p874EsX3BW4"), "");
export function splitSections(text) {
    const sections = [];
    let current = { title: '', lines: [] };
    for (const line of String(text || '').replace(/\r\n?/g, '\n').split('\n')) {
        const match = line.match(HEADING);
        if (match) {
            if (current.title || current.lines.join('').trim())
                sections.push(current);
            current = { title: match[1], lines: [] };
        }
        else {
            current.lines.push(line);
        }
    }
    if (current.title || current.lines.join('').trim())
        sections.push(current);
    return sections.map(section => ({ title: section.title, body: section.lines.join('\n').trim() }));
}
export function fieldValue(text, label) {
    const base = splitSections(text).find(section => section.title === sxT("ZNY99OjuNfI"));
    const want = label.replace(/\s/g, '');
    for (const raw of (base ? base.body : String(text || '')).split('\n')) {
        const line = raw.replace(/^\s*(?:[-*•+]\s+)?/, '').replace(/\*\*/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').trim();
        const at = line.search(new RegExp(sxT("xcL_r9wDAS4"), ""));
        if (at > 0 && line.slice(0, at).replace(/\s/g, '') === want)
            return line.slice(at + 1).trim();
    }
    return '';
}
export function summaryLine(text) {
    const pick = (...labels) => {
        for (const label of labels) {
            const value = fieldValue(text, label);
            if (value)
                return value;
        }
        return '';
    };
    const parts = [pick(sxT("zQub44")), pick(sxT("JZ9S1w")), pick(sxT("6zv2BUFSBqz4ulrX9Xw"), sxT("lDu9P4"), sxT("ds3XP4"))].filter(Boolean);
    return parts.map(part => part.split(new RegExp(sxT("0BfnxLazN5bnE6XncQ3Z8hNg"), ""))[0].trim().slice(0, 16)).filter(Boolean).join(' · ');
}
