import { getSettings, saveSettings } from "../settings.js?v=0.26.0";
import { readJson, updateJson, report } from "../storage/files.js?v=0.26.0";
import { once } from "../storage/legacy.js?v=0.26.0";
const NAME = 'backups';
const MAX_BACKUPS = 3;
const MAX_CHARS = 60000;
const clean = list => (Array.isArray(list) ? list.filter(item => item && typeof item.id === 'string') : []);
const newest = list => list.sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0)).slice(0, MAX_BACKUPS);
const leftover = () => clean(getSettings().backups);
const moveOld = once(async () => {
    const settings = getSettings();
    if (!Array.isArray(settings.backups))
        return;
    const old = leftover();
    if (old.length) {
        await updateJson(NAME, current => {
            const byId = new Map();
            for (const item of [...old, ...clean(current)]) {
                const before = byId.get(item.id);
                if (!before || (Number(item.at) || 0) >= (Number(before.at) || 0))
                    byId.set(item.id, item);
            }
            return newest([...byId.values()]);
        });
        if (!clean(await readJson(NAME)).length)
            return;
    }
    delete settings.backups;
    saveSettings();
});
async function list() {
    await moveOld();
    try {
        const saved = clean(await readJson(NAME));
        return saved.length ? saved : leftover();
    }
    catch (error) {
        report(error);
        return leftover();
    }
}
export async function addBackup({ id, name, description }, extra = {}) {
    if (!String(description || '').trim())
        return false;
    await moveOld();
    const entry = { id, name, description: String(description).slice(0, MAX_CHARS), at: Date.now(), ...extra };
    try {
        await updateJson(NAME, current => [entry, ...clean(current).filter(item => item.id !== id)].slice(0, MAX_BACKUPS));
        return true;
    }
    catch (error) {
        report(error);
        return false;
    }
}
export async function noteBackup(id, extra) {
    await moveOld();
    try {
        await updateJson(NAME, current => {
            const saved = clean(current);
            const backup = saved.find(item => item.id === id);
            if (!backup)
                return undefined;
            Object.assign(backup, extra);
            return saved;
        });
    }
    catch (error) {
        report(error);
    }
}
export async function backupFor(id) {
    return (await list()).find(item => item.id === id) || null;
}
export async function dropBackup(id) {
    await moveOld();
    try {
        await updateJson(NAME, current => {
            const saved = clean(current);
            const kept = saved.filter(item => item.id !== id);
            if (kept.length === saved.length)
                return undefined;
            return kept.length ? kept : null;
        });
    }
    catch (error) {
        report(error);
    }
}
