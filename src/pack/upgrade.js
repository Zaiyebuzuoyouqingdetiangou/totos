import { sxT } from "../textTable.js?v=0.87.0";
import { e as getSettings, g as getContext, f as saveSettings } from "./boot.js?v=0.87.0";
import { w as worldBookNames, u as listPersonas, b as bookTask, l as loadRawWorldBook, s as saveWorldBook } from "./idle.js?v=0.87.0";
import { bQ as SECTION_FIELDS, M as MARK } from "./chat.js?v=0.87.0";
import { bJ as sectionOf, _ as freshKeys, $ as speakerNames } from "./ball.js?v=0.87.0";
const VERSION = 2;
let running = null;
function upgradeEntries(data, skip = []) {
    let changed = 0;
    for (const entry of Object.values(data?.entries || {})) {
        if (!sectionOf(entry))
            continue;
        let touched = false;
        for (const [field, value] of Object.entries(SECTION_FIELDS)) {
            if (entry[field] !== value) {
                entry[field] = value;
                touched = true;
            }
        }
        const keys = freshKeys(entry, { skip });
        if (keys) {
            entry.key = keys;
            touched = true;
        }
        if (touched)
            changed += 1;
    }
    return changed;
}
function upgradeBooksOnce() {
    const settings = getSettings();
    if ((Number(settings.bookUpgrade) || 0) >= VERSION)
        return Promise.resolve();
    if (running)
        return running;
    running = (async () => {
        const all = worldBookNames();
        const names = [...new Set([...listPersonas().map(persona => persona.lorebook), ...all.filter(name => name.startsWith(sxT("UBby1_Ya")) || name.startsWith(MARK))])]
            .filter(name => name && all.includes(name));
        const skip = speakerNames();
        let failed = false;
        for (const name of names) {
            try {
                await bookTask(async () => {
                    const data = await loadRawWorldBook(name);
                    if (!data || !upgradeEntries(data, skip))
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
export { upgradeBooksOnce, upgradeEntries };
