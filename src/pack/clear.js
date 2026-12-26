import { e as getSettings, aa as defaultOf, d as saveDraft } from "./boot.js?v=0.68.0";
import { k as getJob, bw as addHistory, bx as clearOutput, by as restoreJob, bz as keepLast } from "./chat.js?v=0.68.0";
import { Y as getGuided, L as templatePicked, Z as setOpening, N as pickTemplate, _ as resetGuided, $ as setGuided } from "./panel.js?v=0.68.0";
import "../textTable.js?v=0.68.0";
import "./idle.js?v=0.68.0";
import "./ball.js?v=0.68.0";
const HABITS = ['detailMode', 'outputLengthMode', 'customLength', 'adultBodyMode', 'nonHumanMode', 'analysisMode'];
const KEYS = ['modes', 'special', 'symbol', 'reviseDraft', 'npcSymbol', 'opening', 'play'];
const copy = value => (value === undefined ? undefined : JSON.parse(JSON.stringify(value)));
function put(settings, key, value) {
    if (!value || typeof value !== 'object') {
        settings[key] = value;
        return;
    }
    for (const name of Object.keys(settings[key]))
        delete settings[key][name];
    Object.assign(settings[key], copy(value));
}
function clearAll(cardKey) {
    if (getJob().status === 'running')
        return null;
    const settings = getSettings();
    const before = { settings: copy(Object.fromEntries(KEYS.map(key => [key, settings[key]]))), cardKey, relations: copy(settings.relationships[cardKey]), template: templatePicked(), guided: getGuided() };
    const { output, symbol, startedAt } = getJob();
    if (startedAt && output.trim())
        addHistory({ output, symbol });
    setOpening(false);
    const habits = Object.fromEntries(HABITS.map(key => [key, settings.modes[key]]));
    for (const key of KEYS)
        put(settings, key, defaultOf(key));
    Object.assign(settings.modes, habits);
    delete settings.relationships[cardKey];
    pickTemplate(null);
    resetGuided();
    before.job = clearOutput();
    saveDraft(...KEYS, 'relationships');
    return before;
}
function putBack(before) {
    const settings = getSettings();
    for (const key of KEYS)
        put(settings, key, before.settings[key]);
    if (before.relations)
        settings.relationships[before.cardKey] = copy(before.relations);
    pickTemplate(before.template);
    setGuided(before.guided);
    if (before.job?.output && restoreJob(before.job))
        keepLast(getJob());
    saveDraft(...KEYS, 'relationships');
}
export { clearAll, putBack };
