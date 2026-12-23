import { getContext, saveHostSettings, saveHostSettingsNow } from "./host/context.js?v=0.58.2";
export const SETTINGS_KEY = 'totos';
export { VERSION } from "./version.js?v=0.58.2";
export const DEFAULT_MODES = Object.freeze({
    genderMode: 'female',
    customGender: '',
    healthMode: 'healthy',
    traumaMode: 'off',
    momaMode: 'off',
    villainessMode: 'off',
    worldMode: 'reference',
    customWorld: '',
    wealthMode: 'middle',
    detailMode: 'standard',
    outputLengthMode: 'medium',
    customLength: 3000,
    targetMode: 'user',
    charGreeting: true,
    npcCount: 5,
    npcOwn: false,
    adultBodyMode: 'aesthetic',
    nonHumanMode: 'off',
    analysisMode: 'on',
});
const DEFAULTS = Object.freeze({
    connection: { source: 'current', profileId: '', model: '', manualUrl: '', manualKey: '', manualModel: '', stream: true, antiAuditMode: 'tool_a',
        params: { effort: '', maxOutput: 0, temperature: '', excluded: [], extra: '' } },
    modes: DEFAULT_MODES,
    special: { on: false, type: 'abo', roles: {}, traits: {}, source: 'common', rulesText: '' },
    assistant: { handsOff: false },
    symbol: '',
    reviseDraft: '',
    npcSymbol: '',
    reference: { enabled: true, skippedBooks: [], skippedEntries: {} },
    relationships: {},
    write: { target: 'current', mode: 'split', switchTo: true },
    cardSave: { where: 'card', when: 'key' },
    bookUpgrade: 0,
    verses: {},
    library: { native: true, groups: {}, tags: {}, by: 'card', collapsed: [], collapsedTags: [] },
    chatRabbit: true,
    guided: { link: true, newChat: true },
    opening: { on: false, index: null, char: '', chatAt: null, saved: null },
    play: { on: false, char: '', who: null },
    playAs: {},
    theme: 'host',
    image: { backend: 'baibai', format: 'nai5-natural' },
    clash: { on: true },
    statusBars: {},
    ui: {},
});
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
const isPlain = value => !!value && typeof value === 'object' && !Array.isArray(value);
const fits = (value, base) => (isPlain(base) ? isPlain(value) : Array.isArray(base) ? Array.isArray(value) : true);
export function getSettings() {
    const store = getContext()?.extensionSettings;
    if (!store)
        return clone(DEFAULTS);
    if (!isPlain(store[SETTINGS_KEY]))
        store[SETTINGS_KEY] = {};
    const settings = store[SETTINGS_KEY];
    delete settings.chatBall;
    for (const [key, value] of Object.entries(DEFAULTS)) {
        if (settings[key] === undefined || settings[key] === null || !fits(settings[key], value))
            settings[key] = clone(value);
        else if (isPlain(value)) {
            for (const [inner, innerValue] of Object.entries(value)) {
                const now = settings[key][inner];
                if (now === undefined || (now !== null && !fits(now, innerValue)))
                    settings[key][inner] = clone(innerValue);
            }
        }
    }
    return settings;
}
export function saveSettings() {
    clearTimeout(laterTimer);
    laterTimer = 0;
    saveHostSettings();
}
let laterTimer = 0;
export function saveSettingsLater() {
    clearTimeout(laterTimer);
    laterTimer = setTimeout(saveSettings, 2500);
}
export function saveSettingsNow() {
    clearTimeout(laterTimer);
    laterTimer = 0;
    return saveHostSettingsNow();
}
export function flushSettings() {
    if (laterTimer)
        saveSettings();
}
