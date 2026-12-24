import { A as h, K as autoGrow } from "./idle.js?v=0.59.0";
import { x as rabbitSurvey } from "./boot.js?v=0.59.0";
const progress = step => h('div', { class: 'sx-quiz-bar', attrs: { 'aria-hidden': 'true' } }, [1, 2, 3].map(at => h('i', { dataset: { on: String(at <= step) } })));
const ask = (text, ticks = 0) => h('div', { class: 'sx-quiz-ask' }, rabbitSurvey(ticks), h('p', { text, attrs: { role: 'status' } }));
function option(title, hint, onPick, pressed = false) {
    const node = h('button', { type: 'button', class: 'sx-quiz-option sx-gd-option', attrs: { 'aria-pressed': String(!!pressed) } }, h('b', { text: title }), hint ? h('span', { text: hint }) : null);
    node.addEventListener('click', onPick);
    return node;
}
const options = (...nodes) => h('div', { class: 'sx-quiz-options' }, nodes);
function switchRow(label, on, onChange) {
    const input = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': label } });
    input.checked = !!on;
    input.addEventListener('change', () => onChange(input.checked));
    return h('label', { class: 'sx-switch-row' }, h('span', { text: label }), h('span', { class: 'sx-switch' }, input, h('span')));
}
function button(text, onClick, primary = false) {
    const node = h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text });
    node.addEventListener('click', onClick);
    return node;
}
function link(text, onClick, extraClass = '') {
    const node = h('button', { type: 'button', class: `sx-as-link ${extraClass}`.trim(), text });
    node.addEventListener('click', onClick);
    return node;
}
const pair = (...nodes) => h('div', { class: 'sx-gd-pair' }, nodes);
function bigText({ value = '', placeholder = '', label, rows = 4, max = 4000, onInput }) {
    const area = h('textarea', { class: 'sx-field sx-gd-text', rows, maxLength: max, placeholder, attrs: { 'aria-label': label } });
    area.value = value;
    area.addEventListener('input', () => { autoGrow(area); onInput?.(area.value); });
    return area;
}
export { option as a, button as b, bigText as c, progress as d, ask as e, link as l, options as o, pair as p, switchRow as s };
