import { sxT } from "../textTable.js?v=0.29.1";
import { MARK } from "./book.js?v=0.29.1";
import { sectionKeys, sameKeys } from "./keys.js?v=0.29.1";
import { OLD_TRIGGERS, keysOf0181 } from "./oldKeys.js?v=0.29.1";
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function sectionOf(entry) {
    const comment = typeof entry?.comment === 'string' ? entry.comment : '';
    return comment.startsWith(MARK) ? comment.slice(MARK.length) : '';
}
export function bodyOf(content, title) {
    return String(content || '').replace(new RegExp((sxT("LGjZBDcuQb2i_urOdBSVbjBX47B12ByYLdHscLFVT7pCUVLo9QDZ57PncknRj3uQz-QPj4") + String(escapeRegex(title)) + sxT("mt2PfvuVDHNacUBLGJVor9wGB9f"))), '');
}
export function keysUntouched(title, keys, body, skip = []) {
    return sameKeys(keys, OLD_TRIGGERS[title] || [title])
        || sameKeys(keys, keysOf0181(title, body))
        || sameKeys(keys, sectionKeys(title, body, { skip }))
        || sameKeys(keys, sectionKeys(title, body));
}
export function freshKeys(entry, { before = entry?.content, after = entry?.content, skip = [] } = {}) {
    const title = sectionOf(entry);
    if (!title || !keysUntouched(title, entry.key, bodyOf(before, title), skip))
        return null;
    const keys = sectionKeys(title, bodyOf(after, title), { skip });
    return sameKeys(keys, entry.key) ? null : keys;
}
