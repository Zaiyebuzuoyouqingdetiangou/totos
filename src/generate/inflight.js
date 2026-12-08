import { readLocal, writeLocal, removeLocal } from "../shared/localStore.js?v=0.15.0";
const KEY = 'totos_inflight_v1';
export function saveInflight(record) {
    writeLocal(KEY, record);
}
export function clearInflight() {
    removeLocal(KEY);
}
export function takeInflight() {
    const record = readLocal(KEY);
    removeLocal(KEY);
    return record && typeof record.output === 'string' && record.output.trim() ? record : null;
}
