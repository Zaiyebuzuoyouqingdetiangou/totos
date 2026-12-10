import { sxT } from "../textTable.js?v=0.25.0";
import { h } from "../shared/dom.js?v=0.25.0";
import { getSettings, saveSettings, saveSettingsLater } from "../settings.js?v=0.25.0";
import { SPECIAL_WORLDS, SPECIAL_RULE_SOURCES, MAX_TRAIT_CHARS, MAX_RULES_CHARS } from "../prompt/core/lib/worldview.js?v=0.25.0";
const TRAIT_HINTS = { abo: sxT("AemA1meL5EpzjPtqppZ10LnjVSG3QkxT"), sentinel: sxT("AemQt7eLiur62ltqppZ10LnjVSG3QkxT"), beast: sxT("76Z6ItInGtNpTdxfQRi-cNr5EWf") };
export function specialState() {
    const settings = getSettings();
    const s = settings.special && typeof settings.special === 'object' ? settings.special : (settings.special = {});
    if (typeof s.on !== 'boolean')
        s.on = false;
    if (!SPECIAL_WORLDS[s.type])
        s.type = 'abo';
    if (!s.roles || typeof s.roles !== 'object')
        s.roles = {};
    if (!s.traits || typeof s.traits !== 'object')
        s.traits = {};
    if (!SPECIAL_RULE_SOURCES.some(([key]) => key === s.source))
        s.source = 'common';
    if (typeof s.rulesText !== 'string')
        s.rulesText = '';
    return s;
}
export function specialPayload(s = specialState()) {
    if (!s.on)
        return { specialWorld: 'off' };
    return {
        specialWorld: s.type,
        specialRole: s.roles[s.type] || 'random',
        specialTrait: String(s.traits[s.type] || '').trim(),
        specialRules: s.source,
        specialRulesText: s.source === 'own' ? s.rulesText.trim() : '',
    };
}
export function specialLabel(s = specialState()) {
    if (!s.on)
        return '';
    const spec = SPECIAL_WORLDS[s.type];
    const role = spec.roles.find(([key]) => key === s.roles[s.type] && key !== 'random');
    return [spec.label, role?.[1]].filter(Boolean).join(' · ');
}
function chips(options, current, label, pick) {
    return h('div', { class: 'sx-opt-chips', attrs: { role: 'radiogroup', 'aria-label': label } }, options.map(([value, text]) => h('button', {
        type: 'button', class: 'sx-opt-chip', text,
        attrs: { role: 'radio', 'aria-checked': value === current ? 'true' : 'false' },
        on: { click: () => pick(value) },
    })));
}
export function renderSpecialWorld({ hasCharacter, onChange }) {
    const s = specialState();
    const root = h('div', { class: 'sx-special' });
    function changed() { saveSettings(); paint(); onChange(); }
    function sourceOptions() {
        return SPECIAL_RULE_SOURCES.filter(([key]) => (key !== 'reference' || hasCharacter) && (key !== 'common' || s.type !== 'custom'));
    }
    function paint() {
        const toggle = h('input', { type: 'checkbox', checked: s.on, attrs: { 'aria-label': sxT("9x0pR2g33f1B-4") } });
        toggle.addEventListener('change', () => { s.on = toggle.checked; changed(); });
        const head = h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("9x0pR2g33f1B-4") }), h('span', { class: 'sx-switch' }, toggle, h('span')));
        if (!s.on) {
            root.replaceChildren(head);
            return;
        }
        const spec = SPECIAL_WORLDS[s.type];
        const sources = sourceOptions();
        if (!sources.some(([key]) => key === s.source))
            s.source = sources.some(([key]) => key === 'common') ? 'common' : 'own';
        const body = h('div', { class: 'sx-special-body' }, chips(Object.entries(SPECIAL_WORLDS).map(([key, item]) => [key, item.label]), s.type, sxT("9x0pR2g33f1B-4"), value => { s.type = value; changed(); }));
        if (spec.roles.length) {
            body.append(h('div', { class: 'sx-special-label', text: spec.roleLabel }), chips(spec.roles, s.roles[s.type] || 'random', spec.roleLabel, value => { s.roles[s.type] = value; changed(); }));
        }
        if (spec.traitLabel) {
            const trait = h('input', { type: 'text', class: 'sx-field', maxLength: MAX_TRAIT_CHARS, value: s.traits[s.type] || '', placeholder: TRAIT_HINTS[s.type] || '', attrs: { 'aria-label': spec.traitLabel } });
            trait.addEventListener('input', () => { s.traits[s.type] = trait.value; saveSettingsLater(); });
            body.append(h('div', { class: 'sx-special-label', text: spec.traitLabel }), trait);
        }
        body.append(h('div', { class: 'sx-special-label', text: sxT("ePk_fHe5u5Q") }), chips(sources, s.source, sxT("ePk_fHe5u5Q"), value => { s.source = value; changed(); }));
        if (s.source === 'own') {
            const rules = h('textarea', { class: 'sx-field', rows: 4, maxLength: MAX_RULES_CHARS, value: s.rulesText, placeholder: sxT("SH1mdyid6nnCPUWi"), attrs: { 'aria-label': sxT("wosWP-mmLDiWUsOsE27") } });
            rules.addEventListener('input', () => { s.rulesText = rules.value; saveSettingsLater(); });
            body.append(rules);
        }
        root.replaceChildren(head, body);
    }
    paint();
    return root;
}
