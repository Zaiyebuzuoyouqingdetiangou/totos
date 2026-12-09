import { sxT } from "../textTable.js?v=0.19.0";
import { getSettings, saveSettings } from "../settings.js?v=0.19.0";
import { listPersonas } from "../host/personas.js?v=0.19.0";
import { getContext } from "../host/context.js?v=0.19.0";
import { loadRawWorldBook, saveWorldBook, worldBookNames, bookTask } from "../host/worldInfo.js?v=0.19.0";
import { MARK, SECTION_FIELDS } from "./book.js?v=0.19.0";
import { OLD_TRIGGERS, sectionKeys, sameKeys } from "./keys.js?v=0.19.0";
const VERSION = 1;
let running = null;
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function bodyOf(content, title) {
    return String(content || '').replace(new RegExp((sxT("LGjZBDcuQb2i_urOdBSVbjBX47B12ByYLdHscLFVT7pCUVLo9QDZ57PncknRj3uQz-QPj4") + String(escapeRegex(title)) + sxT("mt2PfvuVDHNacUBLGJVor9wGB9f"))), '');
}
export function upgradeEntries(data) {
    let changed = 0;
    for (const entry of Object.values(data?.entries || {})) {
        const comment = typeof entry?.comment === 'string' ? entry.comment : '';
        if (!comment.startsWith(MARK))
            continue;
        const title = comment.slice(MARK.length);
        let touched = false;
        for (const [field, value] of Object.entries(SECTION_FIELDS)) {
            if (entry[field] !== value) {
                entry[field] = value;
                touched = true;
            }
        }
        if (sameKeys(entry.key, OLD_TRIGGERS[title] || [title])) {
            const keys = sectionKeys(title, bodyOf(entry.content, title));
            if (!sameKeys(keys, entry.key)) {
                entry.key = keys;
                touched = true;
            }
        }
        if (touched)
            changed += 1;
    }
    return changed;
}
export function upgradeBooksOnce() {
    const settings = getSettings();
    if ((Number(settings.bookUpgrade) || 0) >= VERSION)
        return Promise.resolve();
    if (running)
        return running;
    running = (async () => {
        const all = worldBookNames();
        const names = [...new Set([...listPersonas().map(persona => persona.lorebook), ...all.filter(name => name.startsWith(sxT("UBby1_Ya")))])]
            .filter(name => name && all.includes(name));
        let failed = false;
        for (const name of names) {
            try {
                await bookTask(async () => {
                    const data = await loadRawWorldBook(name);
                    if (!data || !upgradeEntries(data))
                        return;
                    await saveWorldBook(name, data);
                    try {
                        getContext()?.reloadWorldInfoEditor?.(name, false);
                    }
                    catch { }
                });
            }
            catch {
                failed = true;
            }
        }
        if (!failed) {
            settings.bookUpgrade = VERSION;
            saveSettings();
        }
    })().finally(() => { running = null; });
    return running;
}
