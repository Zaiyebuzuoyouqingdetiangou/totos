import { readLocal, writeLocal } from "../shared/localStore.js?v=0.13.4";
import { VERSION } from "../settings.js?v=0.13.4";
export function versionState() {
    const check = readLocal('totos_update_v1');
    let seen = readLocal('totos_seen_version_v1');
    if (!seen) {
        writeLocal('totos_seen_version_v1', VERSION);
        seen = VERSION;
    }
    return { available: check?.version === VERSION && !!check.available, updated: seen !== VERSION };
}
