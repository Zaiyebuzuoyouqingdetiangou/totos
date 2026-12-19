import { sxT } from "../textTable.js?v=0.51.2";
import { getSettings, saveSettings } from "../settings.js?v=0.51.2";
import { specialState, specialLabel } from "../panel/specialWorld.js?v=0.51.2";
import { getRelations, ensureCardRow, addTarget, saveRelations } from "../relationship/store.js?v=0.51.2";
import { RELATIONS } from "../relationship/options.js?v=0.51.2";
import { settingLabel, settingOptionLabel } from "../prompt/assistantRequest.js?v=0.51.2";
import { MAX_INPUT_CHARS } from "../prompt/limits.js?v=0.51.2";
import { TARGET_OPTIONS, symbolKey, notifyTarget, momaLabel } from "../charCard/target.js?v=0.51.2";
import { normalizeNpcCount } from "../prompt/core/lib/npcFormat.js?v=0.51.2";
const INSIDE = new Set(['symbol', 'modes', 'special', 'relation', 'target']);
const clone = value => JSON.parse(JSON.stringify(value));
const SIDE_TEXT = new Set(['customWorld', 'customGender', 'customLength']);
const nameOf = (key, modes) => (key === 'momaMode' ? momaLabel(modes) : settingLabel(key));
export function isInside(action) {
    return INSIDE.has(action?.do);
}
export function composeSymbol(action) {
    return [action.text, ...(action.notes || [])].join('\n').slice(0, MAX_INPUT_CHARS);
}
function applySymbol(action) {
    const settings = getSettings();
    const key = symbolKey(settings.modes);
    const before = String(settings[key] || '');
    const next = composeSymbol(action);
    if (next === before)
        return null;
    settings[key] = next;
    const extra = action.notes?.length ? (sxT("HaNdpVla") + String(action.notes.length) + sxT("z-lrMRd_t57")) : '';
    return { label: ("" + String(key === 'npcSymbol' ? sxT("svpO8vsBlyMiPqtwq1kF9pz0l70W_4") : sxT("IKzBFxBhW_7qqw")) + sxT("sE7") + String(action.text) + String(extra)), undo: { kind: 'symbol', key, value: before } };
}
function applyModes(action, card) {
    const { modes } = getSettings();
    const set = { ...action.set };
    if (set.worldMode === 'reference' && !card.available)
        delete set.worldMode;
    const health = set.healthMode || modes.healthMode;
    if (health !== 'tragic') {
        if (modes.traumaMode === 'on')
            set.traumaMode = 'off';
        else
            delete set.traumaMode;
    }
    const before = {};
    const said = [];
    for (const [key, value] of Object.entries(set)) {
        if (modes[key] === value)
            continue;
        before[key] = modes[key];
        modes[key] = value;
        if (!SIDE_TEXT.has(key))
            said.push(`${nameOf(key, modes)}→${key === 'outputLengthMode' && value === 'custom' ? (sxT("FJ0uaI") + String(set.customLength) + sxT("v_cnTw")) : settingOptionLabel(key, value)}`);
    }
    if (!Object.keys(before).length)
        return null;
    return { label: (sxT("moSjGG7IwBQL2I") + String(said.join(sxT("4qk")) || sxT("C1s4tVQH9DlXS6eXDq7"))), undo: { kind: 'modes', value: before } };
}
export const targetLabel = (to, count) => `${new Map(TARGET_OPTIONS).get(to) || to}${to === 'npc' ? (" \u00B7 " + String(normalizeNpcCount(count)) + sxT("v_uaP4")) : ''}`;
function applyTarget(action) {
    const { modes } = getSettings();
    const before = { targetMode: modes.targetMode || 'user', npcCount: modes.npcCount };
    const count = action.to === 'npc' && action.count ? action.count : modes.npcCount;
    if (before.targetMode === action.to && normalizeNpcCount(before.npcCount) === normalizeNpcCount(count))
        return null;
    modes.targetMode = action.to;
    modes.npcCount = count;
    return { label: (sxT("MSOE3V_SUQ7") + String(targetLabel(action.to, count))), undo: { kind: 'modes', value: before } };
}
function applySpecial(action, card) {
    const state = specialState();
    const before = clone(state);
    if (action.on === false) {
        if (!state.on)
            return null;
        state.on = false;
        return { label: sxT("xGqZDvtXp6p1ZqtReamZ5w"), undo: { kind: 'special', value: before } };
    }
    let source = action.rules;
    if (source === 'reference' && !card.available) {
        if (action.type === 'custom')
            return null;
        source = 'common';
    }
    state.on = true;
    state.type = action.type;
    if (action.role)
        state.roles[action.type] = action.role;
    if (action.trait || action.type !== 'custom')
        state.traits[action.type] = action.trait || '';
    state.source = source;
    if (action.rulesText)
        state.rulesText = action.rulesText;
    if (JSON.stringify(before) === JSON.stringify(state))
        return null;
    return { label: (sxT("TZtNllT--n9IPaI_") + String(specialLabel(state))), undo: { kind: 'special', value: before } };
}
function applyRelation(action, card) {
    if (!card.available)
        return null;
    const bag = ensureCardRow(card.cardKey, card.charName);
    let row = bag.rows.find(item => item.name === action.name);
    let before = row ? clone(row) : null;
    if (!row) {
        if (addTarget(card.cardKey, { name: action.name }))
            return null;
        row = getRelations(card.cardKey).rows.find(item => item.name === action.name);
        if (!row)
            return null;
    }
    Object.assign(row, { relation: action.relation, custom: action.custom || '', notes: action.notes || '' });
    if (before && JSON.stringify(before) === JSON.stringify(row))
        return null;
    saveRelations();
    const label = action.relation === 'custom' ? action.custom : new Map(RELATIONS).get(action.relation);
    return { label: (sxT("mdK1KaUH") + String(action.name) + " \u00B7 " + String(label)), undo: { kind: 'relation', cardKey: card.cardKey, name: row.name, value: before } };
}
export function applyInside(action, card) {
    let done = null;
    if (action.do === 'symbol')
        done = applySymbol(action);
    else if (action.do === 'modes')
        done = applyModes(action, card);
    else if (action.do === 'special')
        done = applySpecial(action, card);
    else if (action.do === 'relation')
        done = applyRelation(action, card);
    else if (action.do === 'target')
        done = applyTarget(action);
    if (done)
        saveSettings();
    if (done && action.do === 'target')
        notifyTarget();
    return done;
}
export function undoInside(undo) {
    const settings = getSettings();
    if (undo.kind === 'symbol')
        settings[undo.key || 'symbol'] = undo.value;
    else if (undo.kind === 'modes') {
        Object.assign(settings.modes, undo.value);
        if ('targetMode' in undo.value)
            notifyTarget();
    }
    else if (undo.kind === 'special')
        settings.special = clone(undo.value);
    else if (undo.kind === 'relation') {
        const bag = getRelations(undo.cardKey);
        const index = bag.rows.findIndex(row => row.name === undo.name);
        if (index < 0)
            return false;
        if (undo.value)
            bag.rows[index] = clone(undo.value);
        else if (bag.rows[index].type === 'char')
            Object.assign(bag.rows[index], { relation: 'unset', custom: '', notes: '' });
        else
            bag.rows.splice(index, 1);
    }
    else
        return false;
    saveSettings();
    return true;
}
export function planRows(actions) {
    const rows = [];
    let to = getSettings().modes.targetMode;
    for (const action of actions) {
        if (action.do === 'symbol') {
            rows.push([sxT("aP8"), action.text]);
            for (const note of action.notes || []) {
                const cut = note.match(new RegExp(sxT("3ICR9gQdNzDuoIvx_I89QYWEfrgVKIt6R9MkYx43o62K-TkPs_80OJfFJo9LBlPIEow"), ""));
                rows.push(cut ? [cut[1], cut[2]] : [sxT("605Z4y"), note]);
            }
        }
        else if (action.do === 'modes') {
            for (const [key, value] of Object.entries(action.set)) {
                if (key === 'customGender')
                    rows.push([sxT("zQub44"), value]);
                else if (!SIDE_TEXT.has(key))
                    rows.push([nameOf(key, { targetMode: to }), key === 'outputLengthMode' && value === 'custom' ? (sxT("FJ0uaI") + String(action.set.customLength) + sxT("v_cnTw")) : settingOptionLabel(key, value)]);
            }
        }
        else if (action.do === 'special') {
            rows.push([sxT("9x0pR2g33f1B-4"), action.on === false ? sxT("CgU") : specialLabel({ on: true, type: action.type, roles: { [action.type]: action.role } })]);
        }
        else if (action.do === 'relation') {
            const label = action.relation === 'custom' ? action.custom : new Map(RELATIONS).get(action.relation);
            rows.push([(sxT("XD4") + String(action.name)), [label, action.notes].filter(Boolean).join(' · ')]);
        }
        else if (action.do === 'target') {
            to = action.to;
            rows.push([sxT("BBKOKjO8"), targetLabel(action.to, action.count || getSettings().modes.npcCount)]);
        }
    }
    return rows;
}
