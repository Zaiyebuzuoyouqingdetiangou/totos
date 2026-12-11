import { readJson, writeJson, removeJson, report } from "../storage/files.js?v=0.33.0";
import { oldLocal, dropOldLocal } from "../storage/legacy.js?v=0.33.0";
export const INFLIGHT_FILE = 'inflight';
const OLD_KEY = 'totos_inflight_v1';
const usable = record => !!record && typeof record.output === 'string' && !!record.output.trim();
export function saveInflight(record) {
    writeJson(INFLIGHT_FILE, record);
}
export function clearInflight() {
    removeJson(INFLIGHT_FILE);
}
export async function takeInflight() {
    const old = oldLocal(OLD_KEY);
    let record = null;
    try {
        record = await readJson(INFLIGHT_FILE);
    }
    catch (error) {
        report(error);
    }
    if (record)
        removeJson(INFLIGHT_FILE);
    if (old)
        dropOldLocal(OLD_KEY);
    return usable(record) ? record : usable(old) ? old : null;
}
