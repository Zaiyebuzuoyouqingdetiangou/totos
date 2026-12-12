import { sxT } from "../textTable.js?v=0.36.0";
import { STATUS_LINES, statusPages } from "../prompt/core/lib/statusBar.js?v=0.36.0";
export const MAX_ITEMS = 8;
const BAR = sxT("xclkrIQDAS4");
const ITEM_BAR = sxT("8jzmWn6SXBKhu6a2vPG");
const COLON = sxT("xcL_r9wDAS4");
const SP = sxT("8jvQ6h6S8KzIo8czOVG");
const VAL = sxT("NtJ2BJrqmsIP3i4u7Vqm_1awDIc224");
const NOTE = '[^\\r\\n"<]';
const LEAD = `${SP}(?:[-*•·]${SP})?(?:\\*\\*)?`;
const AFTER = `(?:\\*\\*)?${SP}${COLON}${SP}`;
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const labelsOf = key => {
    const line = STATUS_LINES.find(item => item.key === key);
    return [line.label, ...line.also].sort((a, b) => b.length - a.length).map(escape).join('|');
};
export function findSource(code, plan) {
    const tag = (sxT("M1-seYTLJGEqbmSukd-Skp1_mUX16rDW") + String(escape(code)) + "[ \\t]*>");
    const OPEN = (sxT("dwsmti8ev_H-TJlW3q3vhXldoIGCTxLq1k7QczgQ4lLgiUgrg3YEG06xfWg2SdwcB1YPboBZaXQ") + String(tag));
    const CLOSE = (sxT("j7F-ZqTHhvfzbw") + String(tag));
    const BLANK = '\\r?\\n[ \\t]*\\r?\\n';
    const T = `(?:(?!${CLOSE})[\\s\\S])`;
    const T2 = `(?:(?!${CLOSE}|${BLANK})[\\s\\S])`;
    const EOL = `(?=${SP}(?:\\r?\\n|${CLOSE}|$))`;
    const at = labels => `(?:${T}*?\\n)?${LEAD}(?:${labels})${AFTER}`;
    const field = (labels, name, note = false) => `(?=(?:${at(labels)}(?<${name}>${VAL}*?)${SP}${note ? `(?:${BAR}${SP}(?<${name}x>${NOTE}*?))?` : ''}${EOL})?)`;
    const gauge = (labels, name) => ("(?=(?:" + String(at(labels)) + sxT("aCc_irazOai-RIxW-a-PNY8QH1Ru2gd4jxJJNnAsko7Uk4") + String(name) + ">\\d{1,3})?" + String(VAL) + "*?" + String(SP) + "(?:" + String(BAR) + String(SP) + "(?<" + String(name) + "x>" + String(NOTE) + "*?))?" + String(EOL) + ")?)");
    const pageLine = (page, n) => {
        let segments = `(?<pg${n}s1>${VAL}*?)${SP}`;
        for (let m = 2; m <= page.parts.length; m++)
            segments += `(?:${BAR}${SP}(?<pg${n}s${m}>${VAL}*?)${SP})?`;
        return `(?=(?:${at(escape(page.name))}${segments}(?:${BAR}[^\\r\\n]*?)?${EOL})?)`;
    };
    const item = i => ("" + String(i ? ITEM_BAR : '') + String(SP) + "(?<m" + String(i) + ">\u25B6?)" + String(SP) + "(?<b" + String(i) + ">\u2713?)" + String(SP) + "(?:(?<t" + String(i) + sxT("dk0y3EcFyi3rWmuNTunkRXUZTa9_bkCRqXMY5EcBam2qAYYEqj_ySJ9AOrVbH0zUzKrgsUb89UI8cPa1XnDkII") + String(i) + sxT("HutyIABRz-_6gS53uoIFhR0FhrZLWR7uFsHCNQJMcM8yZoxORjXPyy") + String(SP) + "(?<d" + String(i) + ">\u2713?)" + String(SP) + "(?=" + String(ITEM_BAR) + "|" + String(EOL) + ")");
    let items = item(0);
    for (let i = 1; i < MAX_ITEMS; i++)
        items += `(?:${item(i)})?`;
    const hereAt = at(labelsOf('here'));
    const now = ("(?:(?=" + String(hereAt) + ")|(?=(?:" + String(at(labelsOf('plan'))) + "[^\\r\\n]*?\u25B6" + String(SP) + sxT("fvyf3wyG7L2qV0dbJAAFFAJuwUm6ykSU1XB9JKj49tuE_GpIG5Sd00fOb4otigwe") + String(SP) + "(?:" + String(ITEM_BAR) + "|" + String(EOL) + "))?))");
    const parts = [
        OPEN,
        ("(?=(?:" + String(at(labelsOf('when'))) + "(?<when>" + String(VAL) + "*?)" + String(SP) + "(?:" + String(BAR) + String(SP) + sxT("RJwnCqs6TXe5nvUguBXDju40uzKm39CCD_he4zMfBgxWTixoPe0jh2zu1Thizlg76FVFkTBpYu54W-5jCmCCEEy60kyLGLOOQxsfetBTiwtEstw9PQIiiI") + String(EOL) + ")?)"),
        field(labelsOf('here'), 'here'),
        now,
        `(?=(?:${at(labelsOf('plan'))}${items}[^\\r\\n]*?${EOL})?)`,
        field(labelsOf('promise'), 'promise'),
        field(labelsOf('wear'), 'wear', true),
        ...plan.items.slice(0, 2).map((one, index) => (one.kind === sxT("NYa8X4") ? gauge(escape(one.name), `u${index + 1}`) : field(escape(one.name), `u${index + 1}`, true))),
        field(labelsOf('body'), 'body'),
        field(labelsOf('hold'), 'hold'),
        field(labelsOf('eat'), 'eat'),
        field(labelsOf('stay'), 'stay'),
        field(labelsOf('go'), 'go', true),
        ...statusPages(plan).map((page, index) => pageLine(page, index + 2)),
        `(?:${T}*?${CLOSE}|${T2}*?(?=${BLANK}|$))(?:\\r?\\n?[ \\t]*\`\`\`)?`,
    ];
    return parts.join('');
}
export function findRegexString(code, plan) {
    let out = '';
    for (const char of findSource(code, plan))
        out += char === '/' && !out.endsWith('\\') ? '\\/' : char;
    return `/${out}/gi`;
}
export function findStatus(text, code, plan) {
    const regex = new RegExp(findSource(code, plan), 'i');
    return regex.exec(String(text || ''));
}
