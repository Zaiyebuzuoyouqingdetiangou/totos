import { sxT } from "../textTable.js?v=0.58.3";
import { getSettings, saveSettingsNow } from "../settings.js?v=0.58.3";
import { loadRawWorldBook } from "../host/worldInfo.js?v=0.58.3";
export const MARK = sxT("YusMkZKZNSKAEwbAS3XGO4");
export const RULE_TITLE = sxT("jDSg44");
export const LOOKS_TITLE = sxT("qhpUDy");
export const MVU_TITLES = Object.freeze([sxT("LXIhdZ-64dHXn4"), sxT("aCcziPUzb7ifuwVW9a-ONQfQFxIJ2Re4asLUdZL030_yiy")]);
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789';
export const SCRIPT_COUNT = 3;
export const LAYOUT = 3;
export const MOTION = 3;
export const RULE_VERSION = 2;
export const styleFile = code => `sxcss-${code}`;
export const isOldInstall = record => !!record?.code && (record.layout !== LAYOUT || record.scripts?.length !== SCRIPT_COUNT || record.rule !== RULE_VERSION || record.motion !== MOTION);
export const hasOldInstalls = () => Object.values(statusRecords()).some(isOldInstall);
export function statusRecords() {
    return getSettings().statusBars;
}
export function recordOf(personaId) {
    const record = statusRecords()[personaId];
    return record && typeof record === 'object' && record.code ? record : null;
}
export async function saveRecord(personaId, record) {
    statusRecords()[personaId] = record;
    await saveSettingsNow();
}
export async function dropRecord(personaId) {
    delete statusRecords()[personaId];
    await saveSettingsNow();
}
export function codeFor(personaId) {
    const had = recordOf(personaId)?.code;
    if (had)
        return had;
    const taken = new Set(Object.values(statusRecords()).map(record => record?.code));
    for (;;) {
        const code = Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
        if (!taken.has(code))
            return code;
    }
}
export async function readLooks(book) {
    if (!book)
        return null;
    try {
        const data = await loadRawWorldBook(book);
        const entry = Object.values(data?.entries || {}).find(item => item?.comment === `${MARK}${LOOKS_TITLE}`);
        const saved = entry ? JSON.parse(entry.content) : null;
        return saved?.plan && Array.isArray(saved.looks) ? saved : null;
    }
    catch {
        return null;
    }
}
