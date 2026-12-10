import { getSettings, saveSettings } from "../settings.js?v=0.23.0";
import { makeShelf } from "../storage/shelf.js?v=0.23.0";
import { report } from "../storage/files.js?v=0.23.0";
import { oldLocal, dropOldLocal, once } from "../storage/legacy.js?v=0.23.0";
const OLD_KEY = 'totos_assistant_v1';
const MAX_CARDS = 6;
const MAX_LOG = 60;
const MAX_ASKED = 60;
const shelf = makeShelf('assistant', MAX_CARDS);
export function blankCard() {
    return { at: 0, digest: null, mark: '', asked: [], log: [], quiz: null, plan: null, requests: 0 };
}
function normalize(saved) {
    const record = blankCard();
    if (!saved || typeof saved !== 'object')
        return record;
    Object.assign(record, saved);
    if (!Array.isArray(record.log))
        record.log = [];
    if (!Array.isArray(record.asked))
        record.asked = [];
    for (const item of record.log)
        if (item?.t === 'ask' && item.state === 'open')
            item.state = 'gone';
    return record;
}
const moveOld = once(async () => {
    const old = oldLocal(OLD_KEY);
    if (old === null)
        return;
    const cards = old && typeof old === 'object' && !Array.isArray(old) ? Object.entries(old).filter(([, record]) => record && typeof record === 'object') : [];
    let ok = true;
    if (cards.length) {
        const have = await shelf.list();
        for (const [key, record] of cards.sort((a, b) => (Number(a[1].at) || 0) - (Number(b[1].at) || 0))) {
            const saved = have.find(item => item.key === key);
            if (saved && (Number(saved.at) || 0) >= (Number(record.at) || 0))
                continue;
            ok = await shelf.put(key, record, { at: Number(record.at) || 1 }) && ok;
        }
        if (ok)
            await shelf.list();
    }
    if (ok)
        dropOldLocal(OLD_KEY);
});
export async function loadCard(cardKey) {
    await moveOld();
    let saved = null;
    try {
        saved = await shelf.get(cardKey);
    }
    catch (error) {
        report(error);
    }
    const old = oldLocal(OLD_KEY);
    return normalize(saved || (old && typeof old === 'object' ? old[cardKey] : null));
}
export async function saveCard(cardKey, record) {
    if (!cardKey)
        return false;
    record.at = Date.now();
    record.log = record.log.slice(-MAX_LOG);
    record.asked = record.asked.slice(-MAX_ASKED);
    await moveOld();
    return shelf.save(cardKey, record, { at: record.at });
}
export function clearCard(cardKey, record) {
    Object.assign(record, { log: [], quiz: null, plan: null, requests: 0 });
    return saveCard(cardKey, record);
}
export async function forgetAll() {
    await moveOld();
    return shelf.clear();
}
let counter = 0;
export function newId() {
    counter += 1;
    return `${Date.now().toString(36)}${counter.toString(36)}`;
}
export function handsOff() {
    return getSettings().assistant?.handsOff === true;
}
export function setHandsOff(on) {
    const settings = getSettings();
    settings.assistant = { ...(settings.assistant || {}), handsOff: !!on };
    saveSettings();
}
