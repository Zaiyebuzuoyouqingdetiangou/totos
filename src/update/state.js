import { readUi, writeUi } from "../storage/uiState.js?v=0.58.2";
import { VERSION } from "../settings.js?v=0.58.2";
import { compareVersions } from "./versionCompare.js?v=0.58.2";
export const CACHE_KEY = 'totos_update_v1';
export const SEEN_KEY = 'totos_seen_version_v1';
export function pinnedAt() {
    const pinned = readUi('pinned');
    return pinned?.at === VERSION ? pinned : null;
}
export function versionState() {
    const check = readUi('update', CACHE_KEY);
    let seen = readUi('seen', SEEN_KEY);
    if (!seen) {
        writeUi('seen', VERSION);
        seen = VERSION;
    }
    return { available: check?.version === VERSION && !!check.available, updated: compareVersions(VERSION, seen) > 0 };
}
