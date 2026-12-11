import { sxT } from "../textTable.js?v=0.29.1";
import { h, icon } from "../shared/dom.js?v=0.29.1";
import { getSettings, saveSettings, saveSettingsLater } from "../settings.js?v=0.29.1";
import { MODE_FIELDS, fieldLabel, optionText, worldModeFor } from "./modeOptions.js?v=0.29.1";
import { renderSpecialWorld, specialLabel } from "./specialWorld.js?v=0.29.1";
import { FOLLOW_FIELDS } from "../opening/panelRow.js?v=0.29.1";
function selectRow(field, modes, onChange, { disabledValues = [], shown = modes[field] } = {}) {
    const spec = MODE_FIELDS[field];
    const label = fieldLabel(field, modes);
    const scene = getSettings().opening.on && FOLLOW_FIELDS.includes(field) ? [['scene', sxT("0LB9F9ORPE8")]] : [];
    const select = h('select', { attrs: { 'aria-label': label } }, [...scene, ...spec.options].map(([value, label]) => h('option', { value, text: label, disabled: disabledValues.includes(value) })));
    select.value = shown;
    select.addEventListener('change', () => { modes[field] = select.value; saveSettings(); onChange(); });
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: label }), select);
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
export function renderModeGroups({ hasCharacter }) {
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
    function paint() {
        personaBody.replaceChildren(selectRow('genderMode', modes, paint), renderSpecialWorld({ hasCharacter, onChange: paintMeta }), selectRow('healthMode', modes, paint), ...(modes.healthMode === 'tragic'
            ? [switchRow(sxT("ivwQ6dD_IDRZ3LKW7w09MFt3LQyj9y"), modes.traumaMode === 'on', on => { modes.traumaMode = on ? 'on' : 'off'; saveSettings(); })]
            : []), selectRow('worldMode', modes, paint, { disabledValues: hasCharacter ? [] : ['reference'], shown: world() }), ...(world() === 'custom' ? [h('div', { class: 'sx-row sx-row-block' }, customWorld)] : []), selectRow('wealthMode', modes, paint), selectRow('villainessMode', modes, paint), switchRow(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), modes.momaMode === 'on', on => { modes.momaMode = on ? 'on' : 'off'; saveSettings(); }));
        if (modes.healthMode !== 'tragic')
            modes.traumaMode = 'off';
        outputBody.replaceChildren(selectRow('detailMode', modes, paint), selectRow('outputLengthMode', modes, paint), selectRow('adultBodyMode', modes, paint), selectRow('nonHumanMode', modes, paint), selectRow('analysisMode', modes, paint));
        paintMeta();
        output.meta.textContent = [optionText('detailMode', modes.detailMode), optionText('outputLengthMode', modes.outputLengthMode) + sxT("K3a"), optionText('adultBodyMode', modes.adultBodyMode)].join(' · ');
    }
    function paintMeta() {
        const gender = modes.genderMode && modes.genderMode !== 'female' ? optionText('genderMode', modes.genderMode) : '';
        persona.meta.textContent = [gender, specialLabel()].filter(Boolean).join(' · ');
    }
    paint();
    return { nodes: [persona.details, output.details] };
}
