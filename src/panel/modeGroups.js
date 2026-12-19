import { sxT } from "../textTable.js?v=0.51.1";
import { h, icon } from "../shared/dom.js?v=0.51.1";
import { getSettings, saveSettings, saveSettingsLater } from "../settings.js?v=0.51.1";
import { MODE_FIELDS, fieldLabel, optionText, worldModeFor, cleanLength, lengthText, genderText, CUSTOM_LENGTH, CUSTOM_GENDER_MAX, CUSTOM_GENDER_HINT } from "./modeOptions.js?v=0.51.1";
import { renderSpecialWorld, specialLabel } from "./specialWorld.js?v=0.51.1";
import { FOLLOW_FIELDS } from "../opening/panelRow.js?v=0.51.1";
import { TARGET_LABEL, TARGET_OPTIONS, isCharMode, isNpcMode, notifyTarget } from "../charCard/target.js?v=0.51.1";
import { NPC_COUNTS, normalizeNpcCount } from "../prompt/core/lib/npcFormat.js?v=0.51.1";
function selectRow(field, modes, onChange, { disabledValues = [], shown = modes[field] } = {}) {
    const spec = MODE_FIELDS[field];
    const label = fieldLabel(field, modes);
    const scene = getSettings().opening.on && FOLLOW_FIELDS.includes(field) ? [['scene', sxT("0LB9F9ORPE8")]] : [];
    const select = h('select', { attrs: { 'aria-label': label } }, [...scene, ...spec.options].map(([value, label]) => h('option', { value, text: label, disabled: disabledValues.includes(value) })));
    select.value = shown;
    select.addEventListener('change', () => { modes[field] = select.value; saveSettings(); onChange(); });
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: label }), select);
}
function targetRow(modes, onChange) {
    const select = h('select', { attrs: { 'aria-label': TARGET_LABEL } }, TARGET_OPTIONS.map(([value, label]) => h('option', { value, text: label })));
    select.value = isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user';
    select.addEventListener('change', () => { modes.targetMode = select.value; saveSettings(); onChange(); notifyTarget('main'); });
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: TARGET_LABEL }), select);
}
function countRow(modes, onChange) {
    const buttons = NPC_COUNTS.map(count => h('button', { type: 'button', text: String(count), attrs: { 'aria-pressed': String(normalizeNpcCount(modes.npcCount) === count) } }));
    buttons.forEach((button, index) => button.addEventListener('click', () => { modes.npcCount = NPC_COUNTS[index]; saveSettings(); onChange(); notifyTarget('main'); }));
    return h('div', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("UZiaP4") }), h('div', { class: 'sx-seg sx-seg-small', attrs: { role: 'group', 'aria-label': sxT("UZiaP4") } }, buttons));
}
function switchRow(label, checked, onToggle) {
    const input = h('input', { type: 'checkbox', checked, attrs: { 'aria-label': label } });
    input.addEventListener('change', () => onToggle(input.checked));
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: label }), h('span', { class: 'sx-switch' }, input, h('span')));
}
function group(title, open, body) {
    const meta = h('span', { class: 'sx-group-meta' });
    const details = h('details', { class: 'sx-card sx-group', open }, h('summary', null, h('span', { class: 'sx-group-title', text: title }), meta, icon('right', 16)), body);
    return { details, meta };
}
export function renderModeGroups({ hasCharacter, onTarget }) {
    const settings = getSettings();
    const modes = settings.modes;
    const world = () => worldModeFor(settings, hasCharacter);
    const personaBody = h('div');
    const outputBody = h('div');
    const persona = group(sxT("HYfi8fTE_Af"), true, personaBody);
    const output = group(sxT("RlnudYRQkTQ"), false, outputBody);
    const customWorld = h('textarea', {
        class: 'sx-field', rows: 3, value: modes.customWorld || '', maxLength: 12000,
        placeholder: sxT("XfJn1nvoY6HbKckwL8VbPPpq_2JITcgu4sBzeAuO9fKEOp_thIAyrF6n4fmhkskTMD8cW_kPaaIj5qtGsfHafI"),
        attrs: { 'aria-label': sxT("C1s4tVMjC9tDzpikH5v") },
    });
    customWorld.addEventListener('input', () => { modes.customWorld = customWorld.value; saveSettingsLater(); });
    const customGender = h('textarea', {
        class: 'sx-field', rows: 2, value: modes.customGender || '', maxLength: CUSTOM_GENDER_MAX,
        placeholder: CUSTOM_GENDER_HINT, attrs: { 'aria-label': sxT("BitGJAbd3ZVrEP0x") },
    });
    customGender.addEventListener('input', () => { modes.customGender = customGender.value; saveSettingsLater(); paintMeta(); });
    const customLength = h('input', {
        type: 'number', class: 'sx-field sx-num', value: String(cleanLength(modes.customLength)),
        attrs: { inputmode: 'numeric', min: String(CUSTOM_LENGTH.min), max: String(CUSTOM_LENGTH.max), step: '500', 'aria-label': sxT("1KNb9Wl22_bhhI") },
    });
    customLength.addEventListener('change', () => { modes.customLength = cleanLength(customLength.value); customLength.value = String(modes.customLength); saveSettings(); paintOutputMeta(); });
    const worldRows = () => [
        selectRow('worldMode', modes, paint, { disabledValues: hasCharacter ? [] : ['reference'], shown: world() }),
        ...(world() === 'custom' ? [h('div', { class: 'sx-row sx-row-block' }, customWorld)] : []),
    ];
    const retarget = () => { paint(); onTarget?.(); };
    function paint() {
        output.details.hidden = isNpcMode(modes);
        if (isNpcMode(modes)) {
            personaBody.replaceChildren(targetRow(modes, retarget), countRow(modes, paint), ...worldRows());
            paintMeta();
            return;
        }
        personaBody.replaceChildren(targetRow(modes, retarget), ...(isCharMode(modes) ? [switchRow(sxT("Om3zEzjCgBN8k4OyVD_74I"), modes.charGreeting !== false, on => { modes.charGreeting = on; saveSettings(); })] : []), selectRow('genderMode', modes, paint), ...(modes.genderMode === 'custom' ? [h('div', { class: 'sx-row sx-row-block' }, customGender)] : []), renderSpecialWorld({ hasCharacter, onChange: paintMeta }), selectRow('healthMode', modes, paint), ...(modes.healthMode === 'tragic'
            ? [switchRow(sxT("ivwQ6dD_IDRZ3LKW7w09MFt3LQyj9y"), modes.traumaMode === 'on', on => { modes.traumaMode = on ? 'on' : 'off'; saveSettings(); })]
            : []), ...worldRows(), selectRow('wealthMode', modes, paint), selectRow('villainessMode', modes, paint), switchRow(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), modes.momaMode === 'on', on => { modes.momaMode = on ? 'on' : 'off'; saveSettings(); }));
        if (modes.healthMode !== 'tragic')
            modes.traumaMode = 'off';
        outputBody.replaceChildren(selectRow('detailMode', modes, paint), selectRow('outputLengthMode', modes, paint), ...(modes.outputLengthMode === 'custom' ? [h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("1KNb9Wl22_bhhI") }), customLength)] : []), selectRow('adultBodyMode', modes, paint), selectRow('nonHumanMode', modes, paint), selectRow('analysisMode', modes, paint));
        paintMeta();
        paintOutputMeta();
    }
    function paintOutputMeta() {
        output.meta.textContent = [optionText('detailMode', modes.detailMode), lengthText(modes), optionText('adultBodyMode', modes.adultBodyMode)].join(' · ');
    }
    function paintMeta() {
        persona.meta.textContent = isNpcMode(modes) ? (sxT("nQXodyGz1N2SR2w-aMMJ64") + String(normalizeNpcCount(modes.npcCount)) + sxT("v_uaP4")) : [isCharMode(modes) ? sxT("SpPIzIlR0d2X3TXq") : '', genderText(modes), specialLabel()].filter(Boolean).join(' · ');
    }
    paint();
    return { nodes: [persona.details, output.details] };
}
