import { h, autoGrow } from "../shared/dom.js?v=0.31.0";
import { rabbitSurvey } from "../assistant/rabbit.js?v=0.31.0";
export const progress = step => h('div', { class: 'sx-quiz-bar', attrs: { 'aria-hidden': 'true' } }, [1, 2, 3].map(at => h('i', { dataset: { on: String(at <= step) } })));
export const ask = (text, ticks = 0) => h('div', { class: 'sx-quiz-ask' }, rabbitSurvey(ticks), h('p', { text, attrs: { role: 'status' } }));
export function option(title, hint, onPick, pressed = false) {
    const node = h('button', { type: 'button', class: 'sx-quiz-option sx-gd-option', attrs: { 'aria-pressed': String(!!pressed) } }, h('b', { text: title }), hint ? h('span', { text: hint }) : null);
    node.addEventListener('click', onPick);
    return node;
}
export const options = (...nodes) => h('div', { class: 'sx-quiz-options' }, nodes);
export function switchRow(label, on, onChange) {
    const input = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': label } });
    input.checked = !!on;
    input.addEventListener('change', () => onChange(input.checked));
    return h('label', { class: 'sx-switch-row' }, h('span', { text: label }), h('span', { class: 'sx-switch' }, input, h('span')));
}
export function button(text, onClick, primary = false) {
    const node = h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text });
    node.addEventListener('click', onClick);
    return node;
}
export function link(text, onClick, extraClass = '') {
    const node = h('button', { type: 'button', class: `sx-as-link ${extraClass}`.trim(), text });
    node.addEventListener('click', onClick);
    return node;
}
export const pair = (...nodes) => h('div', { class: 'sx-gd-pair' }, nodes);
export function bigText({ value = '', placeholder = '', label, rows = 4, max = 4000, onInput }) {
    const area = h('textarea', { class: 'sx-field sx-gd-text', rows, maxLength: max, placeholder, attrs: { 'aria-label': label } });
    area.value = value;
    area.addEventListener('input', () => { autoGrow(area); onInput?.(area.value); });
    return area;
}
