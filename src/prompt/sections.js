import { sxT } from "../textTable.js?v=0.8.5";
const HEADING = new RegExp(sxT("DkgQ35YFHN9iW2jjTBG5uVCZYYJ2JS9RN1WA5EVBz72TAQMzC3_rSuwAvjDuH9nvzR75sUJ8-cRfcX91stV2II"), "");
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
    if (!base)
        return '';
    for (const raw of base.body.split('\n')) {
        const line = raw.replace(/^\s*(?:[-*•]\s+)?/, '').replace(/\*\*/g, '').trim();
        const at = line.search(new RegExp(sxT("xcL_r9wDAS4"), ""));
        if (at > 0 && line.slice(0, at).trim() === label)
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
