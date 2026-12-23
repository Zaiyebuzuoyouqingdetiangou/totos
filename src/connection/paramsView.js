import { sxT } from "../textTable.js?v=0.58.3";
import { h, icon } from "../shared/dom.js?v=0.58.3";
import { getSettings, saveSettings } from "../settings.js?v=0.58.3";
import { EFFORTS, EXCLUDABLE, COMMON_EXCLUDED, DEFAULT_PARAMS, readParams, readExtra, effortClash } from "./params.js?v=0.58.3";
export function renderParams() {
    const { connection } = getSettings();
    const params = connection.params = { ...DEFAULT_PARAMS, ...(connection.params || {}) };
    const note = text => h('p', { class: 'sx-note', text });
    const errorLine = () => h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'alert' } });
    const item = (label, control, help, error) => h('div', { class: 'sx-param' }, h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: label }), control), note(help), error);
    const say = (line, run) => { try {
        run();
        line.textContent = '';
    }
    catch (error) {
        line.textContent = error.message;
    } };
    const save = () => { saveSettings(); check(); };
    const effortError = errorLine();
    const effort = h('select', { attrs: { 'aria-label': sxT("-niWgaOnKAk") } }, EFFORTS.map(([value, text]) => h('option', { value, text })));
    effort.value = params.effort || '';
    effort.addEventListener('change', () => { params.effort = effort.value; save(); });
    const maxError = errorLine();
    const max = h('input', { class: 'sx-field sx-num', type: 'number', placeholder: '64000', value: params.maxOutput ? String(params.maxOutput) : '',
        attrs: { inputmode: 'numeric', min: '256', max: '131072', 'aria-label': sxT("rnNXfBDp0A7") } });
    max.addEventListener('change', () => { params.maxOutput = max.value.trim() ? Number(max.value) : 0; save(); });
    const tempError = errorLine();
    const temperature = h('input', { class: 'sx-field sx-num', type: 'number', placeholder: sxT("onY7N4"), value: String(params.temperature ?? ''),
        attrs: { inputmode: 'decimal', min: '0', max: '2', step: '0.1', 'aria-label': sxT("BG98X4") } });
    temperature.addEventListener('change', () => { params.temperature = temperature.value.trim(); save(); });
    const boxes = EXCLUDABLE.map(([key, label]) => {
        const box = h('input', { type: 'checkbox', checked: params.excluded.includes(key), attrs: { 'aria-label': (sxT("HAzJS3O7") + String(label)) } });
        box.dataset.param = key;
        box.addEventListener('change', () => saveExcluded());
        return h('div', { class: 'sx-check' }, h('label', null, box, h('span', { text: `${label} · ${key}` })));
    });
    const inputs = () => boxes.map(row => row.querySelector('input'));
    function saveExcluded() {
        params.excluded = inputs().filter(box => box.checked).map(box => box.dataset.param);
        saveSettings();
    }
    const pick = keys => { for (const box of inputs())
        box.checked = keys.includes(box.dataset.param); saveExcluded(); };
    const common = h('button', { type: 'button', class: 'sx-btn', text: sxT("ujXFurS5Dn9pyWFJ") });
    common.addEventListener('click', () => pick(COMMON_EXCLUDED));
    const none = h('button', { type: 'button', class: 'sx-btn', text: sxT("ntzQL2iX_kFyE1Jl") });
    none.addEventListener('click', () => pick([]));
    const extraError = errorLine();
    const extra = h('textarea', { class: 'sx-field', rows: 4, placeholder: sxT("49tgp6I4G5ZpVYDFmexLI6KAPviUi2UMjjNcYF9aKxEVMOBiyF9QUx_ObZBvZDBABxyo2iTeIM3BwI"),
        attrs: { autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', 'aria-label': sxT("a0v7dZK37fa") } });
    extra.value = params.extra || '';
    extra.addEventListener('input', () => check());
    extra.addEventListener('change', () => { params.extra = extra.value; save(); });
    const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("6SSSxTtVaHkIK2N9") });
    clear.addEventListener('click', () => { extra.value = ''; params.extra = ''; save(); });
    function check() {
        say(maxError, () => readParams({ maxOutput: params.maxOutput }));
        say(tempError, () => readParams({ temperature: params.temperature }));
        let typed = {};
        say(extraError, () => {
            typed = readExtra(extra.value);
            const clash = effortClash(effort.value, typed);
            if (clash)
                throw new Error(clash);
        });
        effortError.textContent = effortClash(effort.value, typed);
    }
    const more = h('details', { class: 'sx-group sx-param-more' }, h('summary', null, h('span', { class: 'sx-group-title', text: sxT("FAdocZ3QEhLRO_WOjvSmZtpkIFEz8smXe1tE1w") }), icon('right', 16)), h('div', { class: 'sx-param-body' }, note(sxT("uhPoDmCI0jDNK1qfpm-qyfgpEzUwmxJwZOJHcK72rn1QMIiD9TlfUy")), h('span', { class: 'sx-label', text: sxT("m-ZffsP9rZAzYFowHdLmZqOkIFU7dqyTiA77by") })), ...boxes, h('div', { class: 'sx-param-body' }, h('div', { class: 'sx-row-btns' }, common, none), h('span', { class: 'sx-label', text: sxT("q4fG6sP9rZAzY0XTES-hZs6kHWX0nJw97Kf7by") }), extra, extraError, note(sxT("W_1O86ui-ao3kzNhq4hrZl2KDq2QjS-mpI688UgknthRmAxGAzEy546C-S0qAahz9G6Nlmv9i9ce4_PIRgkGFIR_EPq7lpBDEMqEyCDQ")), h('div', { class: 'sx-row-btns' }, clear)));
    check();
    return [
        h('span', { class: 'sx-label', text: sxT("T8TmWZK37fa") }),
        h('div', { class: 'sx-card sx-params' }, item(sxT("-niWgaOnKAk"), effort, sxT("XyyCrSqzmiyws5IS0wFsNIZeb-zLs0yNLh2laiWzWf3-a7dTQxdsFL1a5C_SWI_WymcsVuMwNvzWLo3w3HYCOgEHqFmzB0PjWzf"), effortError), item(sxT("rnNXfBDp0A7"), max, sxT("VA2OZiiY62WuDOBNw_nzu14ZtHJ3sc1uLIRLgVskBquXCISsqIIguzd8rNtFEP9bgPOLb4hJqteyQmrEcy-afI"), maxError), item(sxT("BG98X4"), temperature, sxT("lcIWwoB-GEzv0WPwL8z-Qoe1jfkwaRBsrkUmQR9GLY7R-waw18VL5q1nJ8HDjdVbFe7-p4"), tempError), more),
    ];
}
