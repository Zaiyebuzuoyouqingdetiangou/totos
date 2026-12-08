import { getSettings, saveSettings } from "../settings.js?v=0.14.0";
const MAX_BACKUPS = 3;
const MAX_CHARS = 60000;
export function addBackup({ id, name, description }) {
    if (!String(description || '').trim())
        return;
    const settings = getSettings();
    settings.backups = [{ id, name, description: String(description).slice(0, MAX_CHARS), at: Date.now() }, ...settings.backups.filter(item => item.id !== id)].slice(0, MAX_BACKUPS);
    saveSettings();
}
export function backupFor(id) {
    return getSettings().backups.find(item => item.id === id) || null;
}
export function dropBackup(id) {
    const settings = getSettings();
    settings.backups = settings.backups.filter(item => item.id !== id);
    saveSettings();
}
