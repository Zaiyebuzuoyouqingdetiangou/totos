import { sxT } from "../textTable.js?v=0.37.0";
import { h } from "../shared/dom.js?v=0.37.0";
const CONTEXT = 16;
const high = code => code >= 0xd800 && code <= 0xdbff;
const low = code => code >= 0xdc00 && code <= 0xdfff;
export function splitChange(before, after) {
    const a = String(before ?? '');
    const b = String(after ?? '');
    const max = Math.min(a.length, b.length);
    let start = 0;
    while (start < max && a[start] === b[start])
        start += 1;
    if (start > 0 && high(a.charCodeAt(start - 1)))
        start -= 1;
    let end = 0;
    while (end < max - start && a[a.length - 1 - end] === b[b.length - 1 - end])
        end += 1;
    if (end > 0 && low(a.charCodeAt(a.length - end)))
        end -= 1;
    const parts = { head: a.slice(0, start), removed: a.slice(start, a.length - end), added: b.slice(start, b.length - end), tail: a.slice(a.length - end) };
    return toLineStart(parts);
}
function toLineStart(parts) {
    const key = parts.added ? (parts.removed ? '' : 'added') : 'removed';
    if (!key || !parts[key].includes('\n'))
        return parts;
    let { head, tail } = parts;
    let mid = parts[key];
    for (let step = 0; step < 2000; step += 1) {
        if (!head || head.endsWith('\n'))
            return { ...parts, head, tail, [key]: mid };
        const last = head.charCodeAt(head.length - 1);
        if (head[head.length - 1] !== mid[mid.length - 1] || high(last) || low(last))
            break;
        tail = mid[mid.length - 1] + tail;
        mid = head[head.length - 1] + mid.slice(0, -1);
        head = head.slice(0, -1);
    }
    return parts;
}
export function changeKind({ removed, added }) {
    if (!added.trim() && removed.trim())
        return 'remove';
    if (!removed.trim() && added.trim())
        return 'add';
    return 'change';
}
export function sectionName(section) {
    return String(section ?? '').replace(new RegExp(sxT("NCXwqgcOmu1Q345q"), "g"), '').trim();
}
const LABEL = { add: sxT("4u_QEZTP"), remove: sxT("zeCFWgpkjUf"), change: sxT("0zWQEjsz") };
export function changeView(edit, where = sxT("ei94Dw")) {
    const parts = splitChange(edit.before, edit.after);
    const kind = changeKind(parts);
    const section = sectionName(edit.section);
    const place = `${where}${section && !String(where).includes(section) ? (sxT("Ihm5dal9") + String(section) + sxT("7qk")) : ''}`;
    const lead = parts.head.length > CONTEXT ? `…${parts.head.slice(-CONTEXT)}` : parts.head;
    const rest = parts.tail.length > CONTEXT ? `${parts.tail.slice(0, CONTEXT)}…` : parts.tail;
    return [
        h('small', { class: 'sx-chat-where', text: `${LABEL[kind]} · ${place}${kind === 'remove' ? sxT("uM5HJBNl5StNK3f_") : ''}` }),
        h('p', { class: 'sx-chat-diff', dataset: { kind } }, lead ? h('span', { class: 'sx-chat-ctx', text: lead }) : null, parts.removed ? h('del', { class: 'sx-chat-old', text: parts.removed }) : null, parts.added ? h('ins', { class: 'sx-chat-add', text: parts.added }) : null, rest ? h('span', { class: 'sx-chat-ctx', text: rest }) : null),
    ];
}
