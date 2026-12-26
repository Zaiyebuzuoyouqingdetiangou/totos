import { sxT } from "../textTable.js?v=0.66.0";
import { aH as bare, aI as fitsText } from "./chat.js?v=0.66.0";
import { g as getContext } from "./boot.js?v=0.66.0";
import { state, notify } from "./job.js?v=0.66.0";
const DICE = new RegExp(sxT("Z6RUEoAP2E5eUmOaJ0cLzXOhQn2aXsSwgHXTIsnS-vaclu05TvQ6cmS8e_OC-Buyt7i5c4eit1nfAjU_PRtrHq4dTMqu9L57pGnge8lfg3osY4KooRSdMZToQ05y0KX8FIxSgFj4DF8MymmNdZQqB6hJt8MlXouis9UEUjwwzLAJwkmv_R0dQzjO_ahcETydXk4V1Hgeo1-RkKUyT9IVH1bRBIH4-c1abkybnWsvHMa1kajYm00lIndh38k2l6niSpNUjfo7ykgzu7pxgzftEJiApfCLq-t2npEye2MkCPgSbOUWJjuI-SjClAIbe1OXU6BoakNUqOmf8l-OXOQ"), "i");
const COMMIT = new RegExp(sxT("_RxZlyTKRWEZGIlhTG7gsmuefsEQwQ_VVstu9FxnYDN8yuabIYy7yXnSA9wiC2M0iulUlhfQFQINigoOCdGbrhCkxJLY4vkjzg6W34HMdhGTShB2NNdHFbMju6Mm6SHQCwRuZzIg-sSETcTwgmhCmV0w9TUM1zuvr3eHLt7Zh3uCU0V8ncCFueMeGgrJegHcxwkMeN0AivLk8iXw3Pj_GFNPeMlS5OTrkTn72r2Pq5rkDOKs338F3B_IK3YhlsykUB1ERc2BbufG5axceA762IdcC4MxRYQtjPzAdP4LawCLPTL8uPamBz8kD2UgNiFjoIIkQnH5oeSQeaDtQC2u40K7qwMCrMtYySaK-1V809EcWzX193EQRXmyNKBTETuw8LfO1JztBuAg7YKOqbZUo1z49YyqP_oxnKqpQu18CzZ2NlpscmHXPrsS"), "i");
const ASKS_AI = new RegExp(sxT("vNEA3avGbL1SfLTbO8heFzFuzxtKGu3Xe1At04q4epuE_GtI5cS1UsGOXwoCiFJE"), "i");
const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'SVG', 'svg', 'HEAD', 'IFRAME']);
const MOST_BUTTONS = 40;
const squeeze = text => String(text || '').replace(/\s+/g, ' ').trim();
const viewOf = node => node.ownerDocument?.defaultView || globalThis;
function shown(node) {
    try {
        const style = viewOf(node).getComputedStyle(node);
        return style.display !== 'none' && style.visibility !== 'hidden';
    }
    catch {
        return true;
    }
}
const labelOf = node => (squeeze(node.textContent) || squeeze(node.getAttribute?.('title')) || squeeze(node.getAttribute?.('aria-label')) || squeeze(node.value)).slice(0, 24);
function isDice(node) {
    const label = `${squeeze(node.textContent)} ${node.getAttribute?.('title') || ''} ${node.getAttribute?.('aria-label') || ''} ${node.value || ''}`;
    if (label.length > 80)
        return false;
    const face = /🎲|🎰/.test(label);
    if (!face && ASKS_AI.test(label))
        return false;
    if (COMMIT.test(label) && !face)
        return false;
    return DICE.test(`${label} ${node.id || ''} ${typeof node.className === 'string' ? node.className : ''}`);
}
const isCommit = node => COMMIT.test(labelOf(node)) && !/🎲|🎰/.test(labelOf(node));
const PRESSABLE = 'button, [role="button"], input[type="button"], input[type="submit"], a, [onclick]';
function clickable(node) {
    if (node.matches?.(PRESSABLE))
        return true;
    try {
        return viewOf(node).getComputedStyle(node).cursor === 'pointer' && !(node.parentElement && viewOf(node).getComputedStyle(node.parentElement).cursor === 'pointer') && !node.querySelector(PRESSABLE);
    }
    catch {
        return false;
    }
}
function diceIn(root) {
    const found = [];
    const walk = node => {
        if (found.length >= MOST_BUTTONS || SKIP.has(node.tagName) || !shown(node))
            return;
        if (clickable(node)) {
            if (!node.disabled && isDice(node))
                found.push(node);
            if (node.matches(PRESSABLE))
                return;
        }
        for (const child of node.children)
            walk(child);
    };
    for (const child of root.children)
        walk(child);
    return found;
}
const BLOCK = /^(?:block|flex|grid|table|list-item|table-row)$/;
const valueOf = node => (node.tagName === 'SELECT' ? squeeze(node.selectedOptions?.[0]?.textContent || node.value) : node.type === 'checkbox' || node.type === 'radio' || node.type === 'password' ? '' : squeeze(node.value));
function screenText(root, ids) {
    let out = '';
    const line = () => {
        if (out && !out.endsWith('\n'))
            out += '\n';
    };
    const walk = node => {
        if (node.nodeType === 3) {
            const text = squeeze(node.nodeValue);
            if (text)
                out += `${out && !/[\n ]$/.test(out) ? ' ' : ''}${text}`;
            return;
        }
        if (node.nodeType !== 1 || SKIP.has(node.tagName) || !shown(node))
            return;
        if (ids.has(node)) {
            out += ` [${ids.get(node)} ${labelOf(node)}]`;
            return;
        }
        if (/^(?:SELECT|INPUT|TEXTAREA)$/.test(node.tagName)) {
            const value = valueOf(node);
            if (value)
                out += ` [${value.slice(0, 60)}]`;
            return;
        }
        if (node.tagName === 'BUTTON') {
            const label = labelOf(node);
            if (label)
                out += ` [${label}]`;
            return;
        }
        let block = false;
        try {
            block = BLOCK.test(viewOf(node).getComputedStyle(node).display);
        }
        catch {
            block = false;
        }
        if (block)
            line();
        for (const child of node.childNodes)
            walk(child);
        if (block)
            line();
    };
    for (const child of root.childNodes)
        walk(child);
    return out.replace(/\n{2,}/g, '\n').trim();
}
function leavesOf(root) {
    const list = [];
    const walk = (node, at) => {
        if (node.nodeType === 3) {
            const text = squeeze(node.nodeValue);
            if (text)
                list.push([at, text]);
            return;
        }
        if (node.nodeType !== 1 || SKIP.has(node.tagName))
            return;
        if (/^(?:SELECT|INPUT|TEXTAREA)$/.test(node.tagName)) {
            const value = valueOf(node);
            if (value)
                list.push([at, value]);
            return;
        }
        for (let i = 0; i < node.childNodes.length; i += 1)
            walk(node.childNodes[i], `${at}/${i}`);
    };
    walk(root, '');
    return list;
}
const reach = frame => {
    try {
        return frame.contentDocument?.body || null;
    }
    catch {
        return null;
    }
};
const NOT_CARD = '#sheld, #top-bar, #top-settings-holder, #extensionsMenu, #options, #bg1, #bg_custom, #movingDivs, #toast-container, .sx-root, .sx-chat-ball, .list-group, .popup, template';
const roomy = node => { const box = node.getBoundingClientRect(); return box.width > 80 && box.height > 40; };
function screens(doc = document) {
    const found = [];
    const add = (root, floor) => {
        if (!root || found.some(item => item.root === root))
            return;
        const dice = diceIn(root);
        if (dice.length)
            found.push({ root, dice, floor });
    };
    for (const mes of [...doc.querySelectorAll('#chat .mes')].reverse()) {
        const floor = Number(mes.getAttribute('mesid') ?? -1);
        for (const frame of mes.querySelectorAll('iframe'))
            if (roomy(frame))
                add(reach(frame), floor);
        const text = mes.querySelector('.mes_text');
        if (text)
            add(text, floor);
        if (found.length >= 4)
            break;
    }
    if (!found.length)
        for (const frame of doc.querySelectorAll('iframe'))
            if (roomy(frame) && shown(frame))
                add(reach(frame), -1);
    if (!found.length)
        for (const panel of doc.body.children)
            if (!panel.matches(NOT_CARD) && !SKIP.has(panel.tagName) && shown(panel) && roomy(panel))
                add(panel, -1);
    return found.slice(0, 4);
}
function screenRoots(doc = document) {
    const roots = [];
    const frames = [...doc.querySelectorAll('#chat .mes iframe')].reverse().slice(0, 6);
    for (const frame of frames) {
        const root = roomy(frame) ? reach(frame) : null;
        if (root)
            roots.push(root);
    }
    for (const text of [...doc.querySelectorAll('#chat .mes .mes_text')].reverse().slice(0, 3))
        roots.push(text);
    if (!frames.length)
        for (const frame of doc.querySelectorAll('iframe')) {
            const root = roomy(frame) && shown(frame) ? reach(frame) : null;
            if (root)
                roots.push(root);
        }
    return roots;
}
const panelRoots = (doc = document) => [...doc.body.children].filter(panel => !panel.matches(NOT_CARD) && !SKIP.has(panel.tagName) && shown(panel) && roomy(panel) && (diceIn(panel).length || commitLabel(panel)));
function commitLabel(root) {
    const nodes = [...root.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"], a, div, span')].filter(node => squeeze(node.textContent || node.value).length <= 24 && shown(node) && clickable(node) && !isDice(node));
    const label = nodes.map(node => labelOf(node).replace(/(?<=[\u3400-\u9fff]) (?=[\u3400-\u9fff])/g, '')).filter(text => text.length <= 12 && new RegExp(sxT("xGFkTQk7Y-iZ72gtJ3wqPhKRJrdKcBISarI9b5cDTqPtGp3ZC_qA8O5WHVz09V5HRp5UVajOfzjWRwKrKdzQUCULrjFIPvXG0utl81QHY6b-Tb1IDTVWZ56KuAC-4jic9QHR6Edf6bcGASkI-f8oUoD-7E-yErrCqiqpEFWcCsYD_cBLV17iCRLjJI2C3CIpMr42pfEhyf8SqMaugErLF6pzTNbc4IhMea9m8w"), "i").test(text) && !new RegExp(sxT("VtxUiPGzTmJZr4xWzCxnNt9QS1WWgXd4_DC-NfMsETPF6w"), "").test(text)).pop();
    return label ? label.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '') : '';
}
const NEAR = 8;
const SHORT = 14;
const TYPED = /^(?:text|number|search|range|tel)?$/;
const CHOICE = '[data-v], [data-value], [data-val], [data-opt], [data-option], [role="radio"], [role="option"], [role="checkbox"]';
const ON = /^(?:on|sel|select|selected|active|checked|chosen|picked|cur|current|lit)$/i;
const OFF = /^(?:off|disabled?|locked?|ban|banned|forbid|forbidden|full|maxed|dim|gr[ae]y|unavailable)$/i;
const marked = (node, kind) => [...node.classList].filter(name => kind.test(name) || kind.test(name.split(/[-_]+/).pop()));
const boxIn = node => (node.matches('input') ? node : node.querySelector('input[type="radio"], input[type="checkbox"]'));
function lit(node) {
    const box = boxIn(node);
    if (box)
        return box.checked;
    const told = ['aria-checked', 'aria-pressed', 'aria-selected'].map(key => node.getAttribute(key)).find(Boolean);
    return told ? told === 'true' : marked(node, ON).length > 0;
}
function litIn(items) {
    const on = items.filter(lit);
    if (on.length || items.length < 3)
        return on;
    const looks = items.map(node => `${node.className}|${node.getAttribute('style') || ''}`);
    const odd = items.filter((node, i) => looks.filter(look => look === looks[i]).length === 1 && !marked(node, OFF).length);
    return odd.length === 1 && new Set(looks).size === 2 ? odd : [];
}
function firstText(node) {
    const walker = node.ownerDocument.createTreeWalker(node, 4);
    for (let at = walker.nextNode(); at; at = walker.nextNode())
        if (bare(at.nodeValue))
            return squeeze(at.nodeValue);
    return '';
}
const itemNames = node => [node.dataset.v, node.dataset.value, node.dataset.val, node.dataset.opt, node.dataset.option, squeeze(node.textContent), firstText(node), node.getAttribute('aria-label'), node.getAttribute('title')].filter(Boolean);
const itemText = node => firstText(node) || itemNames(node)[0] || '';
const optionNames = option => [squeeze(option.textContent), option.value].filter(Boolean);
function choose(list, namesOf, value) {
    const want = bare(value);
    if (!want)
        return null;
    const number = typeof value === 'number' ? name => { const found = String(name).match(/-?\d+(?:\.\d+)?/g); return found?.length === 1 && Number(found[0]) === value; } : () => false;
    const near = typeof value === 'number' || want.length < 2 ? [] : list.filter(one => namesOf(one).some(name => bare(name).includes(want)));
    return list.find(one => namesOf(one).some(name => bare(name) === want)) || list.find(one => namesOf(one).some(name => number(name) || fitsText(name, value))) || (near.length === 1 ? near[0] : null);
}
const itemFor = (items, value) => choose(items, itemNames, value);
const optionFor = (select, value) => choose([...select.options], optionNames, value);
function rowsIn(root) {
    const rows = new Map();
    const take = items => {
        const row = { items };
        for (const node of items)
            rows.set(node, row);
    };
    const fair = node => !/^(?:SELECT|INPUT|TEXTAREA|IFRAME|CANVAS)$/.test(node.tagName) && !!bare(node.textContent) && squeeze(node.textContent).length <= 80
        && (node.matches(CHOICE) || (!isCommit(node) && (!isDice(node) || bare(node.textContent) === sxT("gPs7zw"))));
    const kin = (node, other) => node.tagName === other.tagName && !!other.classList[0] && node.classList.contains(other.classList[0]);
    const boxes = new Map();
    for (const box of root.querySelectorAll('input[type="radio"], input[type="checkbox"]')) {
        const node = box.closest('label') || box.labels?.[0] || box;
        const home = box.type === 'radio' && box.name ? `radio:${box.name}` : node.parentElement;
        if (shown(node))
            boxes.set(home, [...(boxes.get(home) || []), node]);
    }
    for (const items of boxes.values())
        if (items.length >= 2)
            take(items);
    const look = node => {
        if (SKIP.has(node.tagName) || !shown(node) || rows.has(node))
            return;
        const all = [...node.children].filter(child => !rows.has(child) && !SKIP.has(child.tagName) && shown(child) && fair(child));
        const live = all.filter(child => child.matches(CHOICE) || clickable(child));
        const items = live.length ? all.filter(child => live.includes(child) || live.some(other => kin(child, other))) : [];
        if (items.length >= 2 && items.some(child => !isDice(child)))
            take(items);
        for (const child of node.children)
            if (node.tagName !== 'DETAILS' || node.open || child.tagName === 'SUMMARY')
                look(child);
    };
    look(root);
    return rows;
}
const ownLabel = node => squeeze(node.getAttribute('aria-label') || node.getAttribute('placeholder') || '').slice(0, 40);
const ready = node => !node.disabled && !node.closest('fieldset[disabled]') && viewOf(node).getComputedStyle(node).pointerEvents !== 'none';
function controlsIn(root) {
    const list = [];
    const rows = rowsIn(root);
    let texts = [];
    let minus = null;
    const add = (kind, node, more = {}) => { list.push({ kind, node, own: ownLabel(node), texts: texts.slice(-NEAR).reverse(), ready: ready(node), ...more }); texts = []; minus = null; };
    const walk = node => {
        if (node.nodeType === 3) {
            const text = squeeze(node.nodeValue);
            if (text)
                texts.push(text);
            return;
        }
        if (node.nodeType !== 1 || SKIP.has(node.tagName) || !shown(node))
            return;
        const row = rows.get(node);
        if (row) {
            if (row.items[0] === node)
                add('row', node, { items: row.items });
            return;
        }
        if (node.tagName === 'SELECT') {
            add('select', node);
            return;
        }
        if (node.tagName === 'TEXTAREA' || node.tagName === 'INPUT') {
            if (node.tagName === 'TEXTAREA' || TYPED.test(node.type))
                add('field', node);
            return;
        }
        if (clickable(node)) {
            const label = labelOf(node);
            if (new RegExp(sxT("8EsndD9z9bAHnOCAdXM664"), "").test(label)) {
                minus = node;
                return;
            }
            if (new RegExp(sxT("YvThz9VR_OB53Phq"), "").test(label)) {
                add('step', node, { minus });
                return;
            }
            if (isDice(node)) {
                add('dice', node, { own: label });
                return;
            }
            if (node.matches(PRESSABLE))
                return;
        }
        if (node.tagName === 'DETAILS' && !node.open)
            return;
        for (const child of node.childNodes)
            walk(child);
    };
    for (const child of root.childNodes)
        walk(child);
    return list;
}
function named(control, word) {
    const name = bare(word);
    const own = bare(control.own);
    let best = { points: 0, at: -1, exact: false };
    if (!name)
        return best;
    if (own === name)
        best = { points: 8, at: -1, exact: true };
    else if (name.length >= 2 && own.includes(name))
        best = { points: 4, at: -1, exact: false };
    control.texts.forEach((text, at) => {
        const whole = bare(text.split(new RegExp(sxT("8jvIWfzSq2vUu8PzvPG"), ""))[0]);
        const exact = whole === name;
        const close = !exact && name.length >= 2 && text.length <= SHORT * 2 && (control.kind === 'select' || control.kind === 'row' ? whole.length <= name.length + 6 && (whole.startsWith(name) || whole.endsWith(name))
            : control.kind !== 'field' && new RegExp(("^[^\\p{L}\\p{N}]*" + String(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) + sxT("bfcxiTvzTahvuaYWd9dANAXVgXI42Rd4_18ANdcsdW7nk4")), 'u').test(text));
        const points = exact ? (control.kind === 'field' && at > 1 ? 0 : 6) : close ? 3 : 0;
        if (points && points - at * 0.2 > best.points)
            best = { points: points - at * 0.2, at, exact };
    });
    return best;
}
function shownIn(control, word) {
    if (control.kind === 'select')
        return [squeeze(control.node.selectedOptions[0]?.textContent)].filter(Boolean);
    if (control.kind === 'field')
        return [control.node.value.trim()].filter(Boolean);
    if (control.kind === 'row')
        return litIn(control.items).map(itemText);
    const { at } = named({ ...control, own: '' }, word);
    if (at < 0)
        return [];
    const rest = control.texts[at].replace(new RegExp(("^.*?" + String(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) + sxT("YpJcBuu_EDRR3CMR7g43_mfw3wur24"))), '');
    return [...(rest !== control.texts[at] && bare(rest) ? [rest] : []), ...control.texts.slice(0, at).reverse()];
}
function holds(control, word, value) {
    if (Array.isArray(value)) {
        const now = shownIn(control, word).flatMap(text => (control.kind === 'row' ? [text] : text.split(new RegExp(sxT("JFP1WDIz9rALRy-w0xW964"), "")))).filter(text => bare(text));
        return value.every(item => now.some(text => fitsText(text, item))) && (control.kind === 'dice' || now.length === value.length);
    }
    if (control.kind === 'select') {
        const now = control.node.selectedOptions[0];
        return !!now && optionFor(control.node, value) === now;
    }
    if (control.kind === 'field')
        return control.node.value.trim() === String(value).trim();
    if (control.kind === 'row') {
        const want = itemFor(control.items, value);
        return !!want && litIn(control.items).includes(want);
    }
    const now = shownIn(control, word);
    if (typeof value === 'number')
        return now.some(text => Number(text.match(/-?\d+(?:\.\d+)?/)?.[0]) === value);
    return now.some(text => fitsText(text, value)) || fitsText(now.join(''), value);
}
const fire = (node, ...types) => {
    for (const type of types)
        node.dispatchEvent(new (viewOf(node).Event)(type, { bubbles: true }));
};
function write(node, value) {
    const view = viewOf(node);
    const kind = node.tagName === 'TEXTAREA' ? view.HTMLTextAreaElement : view.HTMLInputElement;
    Object.getOwnPropertyDescriptor(kind.prototype, 'value').set.call(node, value);
    fire(node, 'input', 'change');
}
function pickOption(option) {
    const select = option.closest('select');
    option.disabled = false;
    select.selectedIndex = option.index;
    fire(select, 'input', 'change');
}
function press(node) {
    const target = boxIn(node) || node;
    for (const name of marked(node, OFF))
        node.classList.remove(name);
    for (const one of new Set([node, target])) {
        one.removeAttribute('disabled');
        one.removeAttribute('aria-disabled');
    }
    target.click();
}
function addOption(select, text) {
    const plain = [...select.options].filter(option => bare(option.value));
    if (!plain.length || !plain.every(option => bare(option.value) === bare(option.textContent)))
        return false;
    const view = viewOf(select);
    const before = select.selectedOptions[0];
    const option = Object.assign(select.ownerDocument.createElement('option'), { value: text, textContent: text });
    let broken = false;
    const hear = () => { broken = true; };
    view.addEventListener('error', hear);
    select.append(option);
    pickOption(option);
    if (broken) {
        option.remove();
        if (before)
            pickOption(before);
    }
    view.removeEventListener('error', hear);
    return !broken;
}
const LIMITS = Object.freeze({
    now: { presses: 6000, ms: 15000 },
    soon: { presses: 1500, ms: 40000 },
    slow: { presses: 80, ms: 90000 },
});
const PROBE = 6;
const wait$1 = ms => new Promise(resolve => { setTimeout(resolve, ms); });
const keyOf = ([at, text]) => `${at}\u0000${text}`;
const same = (a, b) => a.length === b.length && a.every((item, i) => item[0] === b[i][0] && item[1] === b[i][1]);
function meets(wish, texts, all) {
    const joined = texts.join('\n');
    if (!wish.want.every(word => word.split('|').some(one => one.trim() && joined.includes(one.trim()))))
        return false;
    return wish.atLeast === null || wish.atLeast === undefined || numberFor(wish.name, texts, all) >= wish.atLeast;
}
function numberFor(name, texts, all) {
    const flat = String(all || '').replace(/\s+/g, ' ');
    const at = name ? flat.indexOf(name) : -1;
    const near = at >= 0 ? flat.slice(at + name.length).match(/^[^\d\-]{0,12}(-?\d+(?:\.\d+)?)/) : null;
    const first = near || texts.join('\n').match(/(-?\d+(?:\.\d+)?)/);
    return first ? Number(first[1]) : NaN;
}
function brief(texts, wish) {
    if (wish?.atLeast !== null && wish?.atLeast !== undefined && !wish.want.length)
        return '';
    const words = (wish?.want || []).flatMap(word => word.split('|')).map(word => word.trim()).filter(Boolean);
    const short = [...new Set(texts.map(text => text.replace(new RegExp(sxT("UVa7Mrj9SUIpKkZozGlcjcT0wSHN1wVnJFQN01bclbkCnuW_N_oM2nBRLeB3d0rdTxD8rycL"), "g"), '')).filter(text => text && text.length <= 16 && !new RegExp(sxT("zRUoFVazPJpXnIxWYzHnNt9QS1MYexd4OiC-NfMsETsEII"), "").test(text)))];
    const hits = short.filter(text => words.some(word => text.includes(word)));
    const names = short.filter(text => !hits.includes(text) && !new RegExp(sxT("r70_zNppcATpKwv_71wKm5JLi8-8a2HAt-wqqZG_qQnPaoQkwTMR0UAMhFD7iD8y9zXM6808_7sfD_usre7t_C2D"), "").test(text));
    const list = [...hits, ...(hits.length || names.length ? names : short)].slice(0, 8);
    return (list.length ? list.join(sxT("4qk")) : texts.join(' ')).slice(0, 80);
}
function handle(root, button) {
    const label = labelOf(button);
    const nth = diceIn(root).filter(item => labelOf(item) === label).indexOf(button);
    let now = button;
    return () => {
        if (!now.isConnected)
            now = diceIn(root).filter(item => labelOf(item) === label)[Math.max(0, nth)] || null;
        return now && !now.disabled ? now : null;
    };
}
async function pressUntil({ root, button, wishes = [], test = null, signal, onCount, asksAi = () => false, limits = LIMITS }) {
    const find = handle(root, button);
    const read = () => leavesOf(root);
    let presses = 0;
    let pace = '';
    let state = () => ({ texts: [], all: '' });
    const done = (ok, why) => { onCount?.(presses); return { ok, presses, why, now: state }; };
    const click = () => {
        const target = find();
        if (!target)
            return false;
        target.click();
        presses += 1;
        return true;
    };
    async function settle(last) {
        for (let still = 0, spent = 0; still < 300 && spent < 6000; spent += 60) {
            await wait$1(60);
            const next = read();
            still = same(last, next) ? still + 60 : 0;
            last = next;
        }
        return last;
    }
    async function change(before, most, step) {
        let after = read();
        for (let spent = 0; same(before, after) && spent < most; spent += step) {
            await wait$1(step);
            after = read();
        }
        return after;
    }
    async function learn(before) {
        const at = read();
        if (!same(before, at)) {
            await wait$1(150);
            pace = same(at, read()) ? 'now' : 'slow';
            return pace === 'slow' ? settle(read()) : at;
        }
        const later = await change(before, presses > 1 ? 500 : 1500, 50);
        if (same(before, later))
            return later;
        await wait$1(200);
        const again = read();
        pace = same(later, again) ? 'soon' : 'slow';
        return pace === 'slow' ? settle(again) : later;
    }
    const after = before => (!pace ? learn(before) : pace === 'now' ? read() : pace === 'soon' ? change(before, 160, 16) : change(before, 800, 40).then(settle));
    const samples = [read()];
    for (let i = 0; i < PROBE; i += 1) {
        if (signal?.aborted)
            return done(false, 'stopped');
        const before = samples[samples.length - 1];
        if (!click())
            return done(false, 'gone');
        samples.push(await after(before));
        if (asksAi())
            return done(false, 'ai');
        if (!pace && i >= 3)
            return done(false, 'dead');
    }
    let fixed = new Set(samples[0].map(keyOf));
    for (const sample of samples.slice(1)) {
        const keys = new Set(sample.map(keyOf));
        fixed = new Set([...fixed].filter(key => keys.has(key)));
    }
    state = () => { const list = read(); return { texts: list.filter(item => !fixed.has(keyOf(item))).map(item => item[1]), all: list.map(item => item[1]).join(' ') }; };
    const good = () => { const seen = state(); return test ? test(seen) : wishes.every(wish => meets(wish, seen.texts, seen.all)); };
    const limit = limits[pace];
    const started = Date.now();
    let breath = started;
    let last = samples[samples.length - 1];
    while (!good()) {
        if (signal?.aborted)
            return done(false, 'stopped');
        if (presses >= limit.presses || Date.now() - started > limit.ms)
            return done(false, 'limit');
        if (!click())
            return done(false, 'gone');
        last = await after(last);
        if (asksAi())
            return done(false, 'ai');
        if (Date.now() - breath > 40) {
            onCount?.(presses);
            await wait$1(0);
            breath = Date.now();
        }
    }
    return done(true, '');
}
const ROUNDS = 3;
const WHY = {
    dead: sxT("-7bbcHTrx8AuexNfnDjaOBWJ6_kBoLnZekh-f-oQzqOu6TVc_vItOxnSpwg31kFO644EXG-4Qb-QdKJ0TSbv43v4KN9"),
    limit: n => (sxT("svmBEVla") + String(n) + sxT("txl8cej7pSPJiQ95RLmE0MVnxuI3oo6MbYxNeD_Nguthsy5QAv3yfEYaFRrz11ehmsSpGPBmNQLaW8rkL9mvBUfhKN9")),
    ai: sxT("aQY3U3bgmJVw9gY_n_FzmezAYChli1aM9MaDc5-HOaEhy1MaabFZ-V-SA91Jfm1q5rnoRWVizgCKCI"),
    gone: sxT("m4iZGlm95XAHp-ntEI4lFJru870F_4"),
    stopped: n => (n ? (sxT("oeLv-3tzwe4") + String(n) + sxT("IhDXEjc9")) : sxT("0L9xAKcD1frVeQVd-eL_WKFKlSylqPLo")),
};
async function roll(rolls, dice, signal) {
    const jobs = new Map();
    const missing = [];
    for (const wish of rolls) {
        const at = dice.get(wish.button);
        if (!at) {
            missing.push({ kind: 'roll', name: wish.name, value: sxT("4z75D9LD"), note: WHY.gone, failed: true });
            continue;
        }
        if (!jobs.has(wish.button))
            jobs.set(wish.button, { ...at, wishes: [], presses: 0, result: null });
        jobs.get(wish.button).wishes.push(wish);
    }
    if (!jobs.size)
        return missing;
    const good = job => {
        if (!job.result)
            return false;
        const seen = job.result.now();
        return job.wishes.every(wish => meets(wish, seen.texts, seen.all));
    };
    const ai = watchAi();
    const before = () => [...jobs.values()].reduce((sum, job) => sum + job.presses, 0);
    try {
        for (let round = 0; round < ROUNDS && ![...jobs.values()].every(good) && !signal.aborted; round += 1) {
            for (const job of jobs.values()) {
                if (good(job))
                    continue;
                state.pressing = job.wishes.map(wish => wish.name).join(sxT("4qk"));
                const sum = before();
                job.result = await pressUntil({ ...job, signal, asksAi: ai.asked, onCount(n) { state.presses = sum + n; notify(); } });
                job.presses += job.result.presses;
                job.shown = job.result.now();
                if (!job.result.ok) {
                    round = ROUNDS;
                    if (signal.aborted || job.result.why === 'ai')
                        break;
                }
            }
        }
    }
    finally {
        ai.off();
        state.pressing = '';
    }
    return [...missing, ...[...jobs.values()].flatMap(job => job.wishes.map(wish => {
            const now = job.result?.now() || { texts: [], all: '' };
            if (job.result && meets(wish, now.texts, now.all)) {
                const seen = job.shown.texts.every(text => now.texts.includes(text)) ? job.shown : now;
                const next = commitLabel(job.root);
                return { kind: 'roll', name: wish.name, value: brief(seen.texts, wish) || String(numberFor(wish.name, seen.texts, seen.all)), note: (sxT("r2jxGkhhlACfzw") + String(job.presses) + sxT("27fkGR_Hp0s_SI") + String(next ? (sxT("cMEZJwu2AgjhprZK") + String(next) + sxT("HQDppO3C")) : '')) };
            }
            const why = WHY[job.result?.why || 'stopped'] || WHY.limit;
            return { kind: 'roll', name: wish.name, value: sxT("Fp9xWGOgqUC"), note: typeof why === 'function' ? why(job.presses) : why, failed: true };
        }))];
}
function watchAi() {
    const ctx = getContext();
    const types = [ctx?.eventTypes?.GENERATION_STARTED, ctx?.eventTypes?.MESSAGE_SENT, 'js_generation_requested'].filter(Boolean);
    let asked = false;
    const hear = (type, options, dryRun) => {
        if (dryRun !== true)
            asked = true;
    };
    for (const type of types)
        ctx.eventSource?.on?.(type, hear);
    return { asked: () => asked, off() {
            for (const type of types)
                ctx.eventSource?.removeListener?.(type, hear);
        } };
}
const PASSES = 3;
const DICE_MOST = 6;
const OWN = new RegExp(sxT("CqRY-3wOcYLczmldBGHhzReX3GzGdt1ucSjxgdZQgUdnUdR6yrxmen7KrbmKgdCqFDteVu4dEk1picM4tB4I6zc_KWz6Qw"), "");
const BACK = Object.freeze({ now: { presses: 2000, ms: 4000 }, soon: { presses: 60, ms: 5000 }, slow: { presses: 6, ms: 6000 } });
const blind = new Set();
const wait = ms => new Promise(resolve => { setTimeout(resolve, ms); });
const lastOf = path => path.split('.').pop();
async function until(test) {
    for (let spent = 0; spent < 200; spent += 20) {
        if (test())
            return true;
        await wait(spent ? 20 : 0);
    }
    return test();
}
function everything() {
    const read = roots => roots.flatMap((root, which) => controlsIn(root).map((control, order) => ({ root, control, place: which * 10000 + order })));
    const own = read(screenRoots());
    return own.length ? own : read(panelRoots());
}
const hasForm = () => !!document.querySelector('#chat .mes iframe, #chat .mes .TH-render, #chat .mes .xiaobaix-iframe-wrapper, #chat .mes .tt-runtime-placeholder') || everything().length > 0;
const openingNow = () => [...screenRoots(), ...panelRoots()].some(root => !!commitLabel(root) && controlsIn(root).length > 0);
function able(control, word, value, sure = true) {
    const many = Array.isArray(value);
    if (control.kind === 'select')
        return !many && (!!optionFor(control.node, value) || (sure && typeof value === 'string'));
    if (control.kind === 'row')
        return !many && !!itemFor(control.items, value);
    if (control.kind === 'field')
        return typeof value !== 'boolean' && !(/^(?:number|range)$/.test(control.node.type) && !Number.isFinite(Number(value)));
    if (control.kind === 'step')
        return typeof value === 'number' && shownIn(control, word).some(text => /\d/.test(text));
    return !control.node.disabled && typeof value !== 'boolean' && !(many && (!value.length || value.length > DICE_MOST));
}
function spotFor({ path, value }, list = everything()) {
    const parts = path.split('.');
    const words = parts.length === 2 ? [parts[1], parts[0]] : [parts.at(-1)];
    let best = null;
    for (const { root, control, place } of list) {
        words.forEach((word, far) => {
            const { points, exact } = named(control, word);
            const can = points > 0 && able(control, word, value, exact && !far);
            if (!points || (far && (!can || control.kind === 'field' || control.kind === 'dice')))
                return;
            const rank = points - far * 2.5 + (can ? 20 : 0);
            if (!best || rank > best.rank)
                best = { root, control, place, word, can, rank };
        });
    }
    return best;
}
function manySpot(item, list = everything()) {
    const word = lastOf(item.path);
    let best = null;
    for (const { root, control, place } of list) {
        if (control.kind !== 'row')
            continue;
        const hits = item.value.filter(one => itemFor(control.items, one)).length;
        const rank = hits ? hits * 10 + named(control, word).points : 0;
        if (rank && (!best || rank > best.rank))
            best = { root, control, place, word, can: true, rank };
    }
    return best || spotFor(item, list);
}
function waiting(control) {
    if (control.ready)
        return false;
    if (!control.node.disabled || control.kind !== 'dice')
        return true;
    return !everything().some(one => one.control.kind === 'dice' && one.control.ready);
}
const locate = (item, list) => (Array.isArray(item.value) ? manySpot(item, list) : spotFor(item, list));
function ownMode(word) {
    for (const { control } of everything()) {
        if (control.kind !== 'row')
            continue;
        const node = control.items.find(one => { const text = one.textContent; return OWN.test(text) && (bare(text).includes(bare(word)) || named(control, word).points > 0); });
        if (node)
            return { row: control, node };
    }
    return null;
}
const nowOf = (item, spot) => (spot.control.kind === 'field' ? spot.control.node.value : spot.control.kind === 'step' ? Number(shownIn(spot.control, spot.word).join(' ').match(/-?\d+(?:\.\d+)?/)?.[0]) : shownIn(spot.control, spot.word));
const heldNow = (item, spot = locate(item)) => !!spot && (holds(spot.control, spot.word, item.value) || (spot.control.kind === 'row' && Array.isArray(item.value) && item.mine.size > 0 && item.value.every(one => [...item.mine].some(text => fitsText(text, one)))));
async function putMany(item) {
    const mode = ownMode(lastOf(item.path));
    if (mode && !litIn(mode.row.items).includes(mode.node)) {
        item.mode = itemText(litIn(mode.row.items)[0] || mode.node);
        press(mode.node);
        await wait(30);
    }
    const refused = new Set();
    for (let guard = 0; guard < 160; guard += 1) {
        const spot = manySpot(item);
        if (spot?.control.kind !== 'row')
            return spot ? putOne(item, spot) : false;
        const { items } = spot.control;
        const on = litIn(items);
        const wrong = on.find(node => !refused.has(itemText(node)) && !item.value.some(one => itemFor([node], one)));
        const next = wrong || item.value.map(one => itemFor(items, one)).find(node => node && !on.includes(node) && !item.mine.has(itemText(node)) && !refused.has(itemText(node)));
        if (!next)
            return true;
        const text = itemText(next);
        const look = `${next.className}|${next.getAttribute('style') || ''}`;
        const find = () => { const row = manySpot(item)?.control; const node = row?.items && itemFor(row.items, text); return node ? { node, on: litIn(row.items).includes(node) } : null; };
        press(next);
        const turned = await until(() => { const now = find(); return !!now && now.on !== on.includes(next); });
        if (turned)
            continue;
        const now = find();
        if (now && !wrong && `${now.node.className}|${now.node.getAttribute('style') || ''}` !== look)
            item.mine.add(text);
        else
            refused.add(text);
    }
    return false;
}
async function putOne(item, spot, { list = [item], signal, asked = () => false, say = () => { }, limits } = {}) {
    const { control, word, root } = spot;
    const { value } = item;
    const text = Array.isArray(value) ? value.join(sxT("4qk")) : String(value);
    if (control.kind === 'select') {
        const option = optionFor(control.node, value);
        if (option)
            pickOption(option);
        else
            addOption(control.node, text);
        return undefined;
    }
    if (control.kind === 'field') {
        write(control.node, text);
        return undefined;
    }
    if (control.kind === 'row') {
        press(itemFor(control.items, value));
        await wait(0);
        const now = spotFor(item)?.control;
        return now?.items && !litIn(now.items).length ? true : undefined;
    }
    if (control.kind === 'step') {
        for (let guard = 0; guard < 500 && !signal?.aborted; guard += 1) {
            const at = spotFor(item);
            const now = at ? nowOf(item, at) : NaN;
            if (!Number.isFinite(now) || now === value)
                return undefined;
            const button = now < value ? at.control.node : at.control.minus;
            if (!button)
                return false;
            press(button);
            if (!await until(() => { const next = spotFor(item); return !!next && nowOf(item, next) !== now; }))
                return false;
        }
        return false;
    }
    const mates = list.filter(other => { const at = locate(other); return at?.control.kind === 'dice' && at.control.node === control.node; });
    const wants = mates.length ? mates : [item];
    const readable = shownIn(control, word).length > 0;
    const quick = (one, texts) => [one.value].flat().every(want => texts.some(shown => (typeof want === 'number' ? Number(shown.match(/-?\d+(?:\.\d+)?/)?.[0]) === want : fitsText(shown, want))));
    const result = await pressUntil({ root, button: control.node, signal, asksAi: asked, ...(limits ? { limits } : {}), onCount: n => say(word, n),
        test: ({ texts }) => wants.every(one => quick(one, texts)) && (!readable || wants.every(one => heldNow(one))) });
    return result.ok;
}
async function fillForm(wants, { signal, say = () => { }, limits } = {}) {
    const list = wants.map(({ path, value }) => ({ path, value, state: 'none', was: undefined, mode: '', mine: new Set(), tried: false }));
    if (!list.length || !everything().length)
        return list;
    const ai = watchAi();
    try {
        for (let pass = 0; pass < PASSES; pass += 1) {
            let moved = false;
            const seen = everything();
            const place = new Map(list.map(item => [item, locate(item, seen)?.place ?? Infinity]));
            for (const item of [...list].sort((a, b) => (place.get(a) === place.get(b) ? 0 : place.get(a) - place.get(b)))) {
                if (signal?.aborted || ai.asked())
                    break;
                const many = Array.isArray(item.value);
                const spot = locate(item);
                const mode = many ? ownMode(lastOf(item.path)) : null;
                if (spot && heldNow(item, spot) && !(mode && !litIn(mode.row.items).includes(mode.node))) {
                    item.state = 'done';
                    continue;
                }
                item.state = !spot && !mode ? 'none' : waiting((spot || { control: mode.row }).control) ? 'wait' : 'no';
                if (item.state !== 'no' || item.tried || !(mode || spot.can))
                    continue;
                if (item.was === undefined && spot)
                    item.was = nowOf(item, spot);
                moved = true;
                const sure = many ? await putMany(item) : await putOne(item, spot, { list, signal, asked: ai.asked, say, limits });
                const good = await until(() => heldNow(item));
                if (!good && sure === true && !many)
                    blind.add(item.path);
                item.state = good || (sure === true && !many) ? 'done' : 'no';
                if (item.state === 'no' || !good)
                    item.tried = true;
            }
            if (!moved)
                break;
        }
        for (const item of list)
            if (item.state === 'done' && !item.tried && !heldNow(item))
                item.state = 'no';
    }
    finally {
        ai.off();
    }
    return list;
}
function outOfStep(wants) {
    const seen = everything();
    return wants.map(({ path, value }) => ({ path, value, mine: new Set() })).filter(item => { const spot = locate(item, seen); return !!spot && spot.can && !blind.has(item.path) && !heldNow(item, spot); });
}
async function darken(item) {
    for (const one of item.value) {
        const { items } = manySpot(item)?.control || {};
        const node = items && itemFor(items, one);
        if (node && litIn(items).includes(node)) {
            press(node);
            await wait(0);
        }
    }
}
async function restoreForm(filled) {
    const back = [];
    for (const item of filled) {
        const mode = item.mode && ownMode(lastOf(item.path));
        const old = mode && itemFor(mode.row.items, item.mode);
        if (old && old !== mode.node) {
            press(old);
            await wait(0);
            continue;
        }
        if (Array.isArray(item.value) && Array.isArray(item.was) && !item.was.length) {
            await darken(item);
            continue;
        }
        const was = Array.isArray(item.was) && !Array.isArray(item.value) ? item.was.join('') : item.was;
        if (was !== undefined && !(typeof was === 'number' && !Number.isFinite(was)) && !(was === '' && typeof item.value !== 'string'))
            back.push({ path: item.path, value: was });
    }
    return fillForm(back.filter(({ value }) => !Array.isArray(value) || value.length), { limits: BACK });
}
const form = Object.freeze(Object.defineProperty({
    __proto__: null,
    fillForm,
    hasForm,
    openingNow,
    outOfStep,
    restoreForm
}, Symbol.toStringTag, { value: 'Module' }));
export { screenText as a, roll as b, screenRoots as c, form as d, fillForm as f, hasForm as h, outOfStep as o, restoreForm as r, screens as s };
