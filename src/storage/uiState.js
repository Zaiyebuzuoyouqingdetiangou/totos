const KEY = 'totos';
const fresh = new Set();
function bag() {
    try {
        const store = globalThis.SillyTavern?.getContext?.()?.extensionSettings;
        if (!store)
            return null;
        if (!store[KEY] || typeof store[KEY] !== 'object')
            store[KEY] = {};
        const settings = store[KEY];
        if (!settings.ui || typeof settings.ui !== 'object' || Array.isArray(settings.ui))
            settings.ui = {};
        return settings.ui;
    }
    catch {
        return null;
    }
}
function save() {
    try {
        globalThis.SillyTavern?.getContext?.()?.saveSettingsDebounced?.();
    }
    catch { }
}
function dropOld(oldKey) {
    try {
        globalThis.localStorage?.removeItem(oldKey);
    }
    catch { }
}
export function readUi(name, oldKey = '') {
    const ui = bag();
    if (ui && ui[name] !== undefined) {
        if (oldKey && !fresh.has(name))
            dropOld(oldKey);
        return ui[name];
    }
    if (!oldKey)
        return undefined;
    let value;
    try {
        const raw = globalThis.localStorage?.getItem(oldKey);
        if (raw === null || raw === undefined)
            return undefined;
        value = JSON.parse(raw);
    }
    catch {
        return undefined;
    }
    if (ui) {
        ui[name] = value;
        fresh.add(name);
        save();
    }
    return value;
}
export function writeUi(name, value) {
    const ui = bag();
    if (!ui)
        return;
    ui[name] = value;
    save();
}
