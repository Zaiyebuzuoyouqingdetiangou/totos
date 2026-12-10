import { readLocal, writeLocal, removeLocal } from "../shared/localStore.js?v=0.20.0";
import { getSettings, saveSettings } from "../settings.js?v=0.20.0";
const KEY = 'totos_assistant_v1';
const MAX_CARDS = 6;
const MAX_LOG = 60;
const MAX_ASKED = 60;
function blank() {
    return { at: 0, digest: null, mark: '', asked: [], log: [], quiz: null, plan: null, requests: 0 };
}
function readAll() {
    const all = readLocal(KEY, {});
    return all && typeof all === 'object' && !Array.isArray(all) ? all : {};
}
export function loadCard(cardKey) {
    const saved = readAll()[cardKey];
    const record = blank();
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
export function saveCard(cardKey, record) {
    if (!cardKey)
        return;
    record.at = Date.now();
    record.log = record.log.slice(-MAX_LOG);
    record.asked = record.asked.slice(-MAX_ASKED);
    const all = readAll();
    all[cardKey] = record;
    let keys = Object.keys(all).sort((a, b) => (all[b]?.at || 0) - (all[a]?.at || 0));
    for (const key of keys.slice(MAX_CARDS))
        delete all[key];
    keys = keys.slice(0, MAX_CARDS);
    while (!writeLocal(KEY, all) && keys.length > 1)
        delete all[keys.pop()];
}
export function clearCard(cardKey, record) {
    Object.assign(record, { log: [], quiz: null, plan: null, requests: 0 });
    saveCard(cardKey, record);
}
export function forgetAll() {
    removeLocal(KEY);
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
