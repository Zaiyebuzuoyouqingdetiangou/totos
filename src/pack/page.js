import { sxT } from "../textTable.js?v=0.64.0";
import { m as currentPersonaId, c as readWorldBook, N as h, R as icon } from "./idle.js?v=0.64.0";
import { aM as tavernHelper, r as readJsonOr, u as updateJson, b as report, bb as copy, bc as setVar, bd as redraw, be as sourceNow, bf as unsetVar, bg as showValue, bh as readVars, bi as isBox, bj as dig, bk as castLike, j as errorText, bl as fitRule, a as currentCharacter, V as cardScripts, e as characterBookNames, bm as fieldText, bn as alike, m as formatCount } from "./chat.js?v=0.64.0";
import { t as tapTwice } from "./helper.js?v=0.64.0";
import { g as getContext, h as chatNow, j as cheatsOf, k as saveCheats, n as notStarted } from "./boot.js?v=0.64.0";
import { state, notify, busy, loadCore, around, roundsHere, getCheat, stopCheat, seenCheat, watchCheat } from "./job.js?v=0.64.0";
import { m as matchBits, j as bodyHits } from "./ball.js?v=0.64.0";
import { o as openSheet } from "./panel.js?v=0.64.0";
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
function commitLabel(root) {
    const nodes = [...root.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"]')].filter(node => shown(node) && !isDice(node));
    const label = nodes.map(node => labelOf(node).replace(/(?<=[\u3400-\u9fff]) (?=[\u3400-\u9fff])/g, '')).filter(text => text.length <= 12 && new RegExp(sxT("xGFkTQk7Y-iZ72gtJ3wqPhKRJrdKcBISarI9b5cDTqPtGp3ZC_qA8O5WHVz09V5HRp5UVajOfzjWRwKrKdzQUCULrjFIPvXG0utl81QHY6b-Tb1IDTVWZ56KuAC-4jic9QHR6Edf6bcGASkI-f8oUoD-7E-yErrCqiqpEFWcCsYD_cBLV17iCRLjJI2C3CIpMr42pfEhyf8SqMaugErLF6pzTNbc4IhMea9m8w"), "i").test(text) && !new RegExp(sxT("VtxUiPGzTmJZr4xWzCxnNt9QS1WWgXd4_DC-NfMsETPF6w"), "").test(text)).pop();
    return label ? label.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '') : '';
}
const MOST$1 = 4000;
const withoutPages = text => text.replace(/(?:<!DOCTYPE[^>]*>\s*)?<(html|body)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/```[^\n]*\n[\s\S]*?```/g, block => (!block.replace(/```[^\n]*/g, '').trim() || /<(?:script|div|style)\b/i.test(block) ? '' : block)).replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
function recentMessages(say = '', most = 4) {
    const chat = getContext()?.chat || [];
    const list = [];
    for (let at = chat.length - 1; at >= 0 && list.length < most; at -= 1) {
        const message = chat[at];
        const text = withoutPages(String(message?.mes ?? ''));
        if (!message || message.is_system || !text.trim())
            continue;
        let from = 0;
        if (text.length > MOST$1) {
            const hits = [...say].map((char, i) => say.slice(i, i + 2)).filter(pair => /^[\p{L}\p{N}]{2}$/u.test(pair)).map(pair => text.indexOf(pair)).filter(index => index >= 0);
            if (hits.length)
                from = Math.min(text.length - MOST$1, Math.max(0, Math.min(...hits) - MOST$1 / 2));
        }
        list.unshift({ id: `m${at}`, at, who: message.is_user ? 'user' : 'char', text: text.slice(from, from + MOST$1) });
    }
    return list;
}
async function put(at, text) {
    const helper = tavernHelper();
    if (helper?.setChatMessages) {
        await helper.setChatMessages([{ message_id: at, message: text }], { refresh: 'affected' });
        return;
    }
    const ctx = getContext();
    const message = ctx.chat[at];
    message.mes = text;
    if (Array.isArray(message.swipes))
        message.swipes[message.swipe_id ?? 0] = text;
    try {
        ctx.updateMessageBlock?.(at, message);
    }
    catch { }
    await ctx.saveChat?.();
}
async function editText({ at, before, after }) {
    const old = String(getContext()?.chat?.[at]?.mes ?? '');
    if (!old.includes(before))
        throw new Error(sxT("ebcqXkrIxW85Sz0Bg20rugbhnr5cLeYxRvgoOHNRpmwTm4"));
    const next = old.split(before).join(after);
    await put(at, next);
    return { chat: chatNow(), at, before: old, after: next };
}
async function undoText(undo) {
    if (undo.chat !== chatNow())
        throw new Error(sxT("ODxHxLKDWza3EbBIL47fZOnLXfL7fQSGH_mCTrKYFJ0q5ZkvXlRNKm4D3rI"));
    if (getContext()?.chat?.[undo.at]?.mes !== undo.after)
        throw new Error(sxT("Sw36lPDURftG6evT-Kv8yihk0Xtaey6WYdGMLohhbna"));
    await put(undo.at, undo.before);
}
const FILE = 'cheats';
const MOST_KEYS = 120;
const MOST = 24;
const asBox = value => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
const asList$1 = value => (Array.isArray(value) ? value : []);
async function readShelf(cardKey, personaKey) {
    const all = asBox(await readJsonOr(FILE, {}));
    const own = asBox(all[cardKey]).card;
    return {
        list: asList$1(all[personaKey]?.list).filter(item => item?.name && item?.kind),
        card: own && typeof own === 'object' ? { options: asList$1(own.options).filter(item => item?.path && Array.isArray(item.items)), groups: asList$1(own.groups).filter(item => item?.name && Array.isArray(item.paths)), quiet: asList$1(own.quiet) } : null,
    };
}
async function write(key, value) {
    if (!key)
        return;
    try {
        await updateJson(FILE, current => {
            const all = { ...asBox(current), [key]: { t: Date.now(), ...value } };
            if (!value)
                delete all[key];
            return Object.fromEntries(Object.entries(all).sort((a, b) => (b[1]?.t || 0) - (a[1]?.t || 0)).slice(0, MOST_KEYS));
        });
    }
    catch (error) {
        report(error);
    }
}
const writeSwitches = (key, list) => write(key, list.length ? { list: list.slice(0, MOST) } : null);
const writeCard = (key, card) => write(key, { card });
let shelf = { key: '', cardKey: '', list: [], card: null };
function cardNow() {
    const ctx = getContext();
    return ctx?.groupId ? `group:${ctx.groupId}` : ctx?.characters?.[ctx.characterId]?.avatar || '';
}
async function loadSwitches() {
    const cardKey = cardNow();
    const key = cardKey ? `${cardKey}|${await currentPersonaId().catch(() => '') || ''}` : '';
    if (key !== shelf.key)
        shelf = { key, cardKey, ...(key ? await readShelf(cardKey, key) : { list: [], card: null }) };
}
const cardShelf = () => shelf.card;
async function keepCard(card) { await loadSwitches(); shelf.card = card; await writeCard(shelf.cardKey, card); }
function switchList() {
    const on = cheatsOf().on;
    return [...on.map(item => ({ ...item, on: true })), ...shelf.list.filter(item => !on.some(one => one.name === item.name)).map(item => ({ ...item, on: false }))];
}
const switchNames = () => switchList().map(item => item.name);
const bare = ({ on, ...item }) => copy(item);
async function addSwitches(items, { on }) {
    await loadSwitches();
    const names = items.map(item => item.name);
    shelf.list = [...items.map(bare), ...shelf.list.filter(item => !names.includes(item.name))];
    await writeSwitches(shelf.key, shelf.list);
    if (on)
        await turn(items, true);
}
async function dropSwitches(names) {
    shelf.list = shelf.list.filter(item => !names.includes(item.name));
    await writeSwitches(shelf.key, shelf.list);
    await turn(names.map(name => ({ name })), false);
}
async function turn(items, on) {
    const names = items.map(item => item.name);
    if (!on) {
        const lost = cheatsOf().on.filter(item => names.includes(item.name) && !shelf.list.some(one => one.name === item.name) && items.some(one => one.name === item.name && one.kind));
        if (lost.length) {
            shelf.list = [...lost.map(bare), ...shelf.list];
            await writeSwitches(shelf.key, shelf.list);
        }
    }
    await saveCheats(own => { own.on = [...own.on.filter(item => !names.includes(item.name)), ...(on ? items.map(bare) : [])]; });
    const live = await (await import("./boot.js?v=0.64.0").then(n => n.Y)).goLive();
    live.look();
    live.tellStory();
    if (on)
        await live.settle();
}
const turnAllOff = () => turn(cheatsOf().on, false);
async function setLock({ keys, path, value }, on) {
    const same = item => JSON.stringify(item.keys) === JSON.stringify(keys);
    await saveCheats(own => {
        own.locks = own.locks.filter(item => !same(item));
        if (on)
            own.locks.push({ keys, path, value: copy(value) });
    });
    (await (await import("./boot.js?v=0.64.0").then(n => n.Y)).goLive()).look();
}
const isLocked = keys => cheatsOf().locks.some(item => JSON.stringify(item.keys) === JSON.stringify(keys));
async function applyChange(cell, fresh = notStarted()) {
    const undo = { ...await setVar(cell), keys: cell.keys, name: cell.name };
    await wake();
    const mine = item => JSON.stringify(item.keys) === JSON.stringify(cell.keys);
    const own = cheatsOf();
    if (fresh || own.locks.some(mine) || own.once.some(mine)) {
        await saveCheats(next => {
            next.once = next.once.filter(item => !mine(item));
            if (fresh)
                next.once.push({ keys: cell.keys, value: copy(cell.value) });
            for (const lock of next.locks)
                if (mine(lock))
                    lock.value = copy(cell.value);
        });
        await wake();
    }
    await redraw(sourceNow());
    return undo;
}
async function undoChange(undo) {
    await unsetVar({ keys: undo.keys, name: undo.name, undo });
    const mine = item => JSON.stringify(item.keys) === JSON.stringify(undo.keys);
    if (cheatsOf().once.some(mine) || cheatsOf().locks.some(mine))
        await saveCheats(next => {
            next.once = next.once.filter(item => !mine(item));
            for (const lock of next.locks)
                if (mine(lock))
                    lock.value = copy(undo.steps[0].from);
        });
    await wake();
    await redraw(sourceNow());
}
async function wake() {
    const own = cheatsOf();
    if (!own.on.length && !own.locks.length && !own.once.length)
        return null;
    const live = await (await import("./boot.js?v=0.64.0").then(n => n.Y)).goLive();
    live.look();
    return live;
}
const LIMITS = Object.freeze({
    now: { presses: 6000, ms: 15000 },
    soon: { presses: 1500, ms: 40000 },
    slow: { presses: 80, ms: 90000 },
});
const PROBE = 6;
const wait = ms => new Promise(resolve => { setTimeout(resolve, ms); });
const keyOf = ([at, text]) => `${at}\u0000${text}`;
const same$1 = (a, b) => a.length === b.length && a.every((item, i) => item[0] === b[i][0] && item[1] === b[i][1]);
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
async function pressUntil({ root, button, wishes, signal, onCount, asksAi = () => false, limits = LIMITS }) {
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
            await wait(60);
            const next = read();
            still = same$1(last, next) ? still + 60 : 0;
            last = next;
        }
        return last;
    }
    async function change(before, most, step) {
        let after = read();
        for (let spent = 0; same$1(before, after) && spent < most; spent += step) {
            await wait(step);
            after = read();
        }
        return after;
    }
    async function learn(before) {
        const at = read();
        if (!same$1(before, at)) {
            await wait(150);
            pace = same$1(at, read()) ? 'now' : 'slow';
            return pace === 'slow' ? settle(read()) : at;
        }
        const later = await change(before, presses > 1 ? 500 : 1500, 50);
        if (same$1(before, later))
            return later;
        await wait(200);
        const again = read();
        pace = same$1(later, again) ? 'soon' : 'slow';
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
    const good = () => { const seen = state(); return wishes.every(wish => meets(wish, seen.texts, seen.all)); };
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
            await wait(0);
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
const MOST_ROUNDS_SHOWN = 3;
function rankVars(list, words) {
    const bits = matchBits(words);
    const points = item => bodyHits(`${item.path} ${showValue(item.value)}`, '', bits);
    return list.map((item, order) => ({ item, order, points: points(item) })).sort((a, b) => b.points - a.points || a.order - b.order).map(({ item }) => item);
}
async function askCheat(text) {
    const words = String(text || '').trim();
    if (!words)
        return false;
    return busy('ask', async (send, signal) => {
        const chat = chatNow();
        const fresh = notStarted();
        const last = (getContext()?.chat || []).length - 1;
        const looks = screens().filter(item => fresh || item.floor < 0 || item.floor >= last - 1);
        const dice = new Map();
        const buttons = new Map();
        for (const { root, dice: found } of looks)
            for (const button of found) {
                const id = `b${dice.size + 1}`;
                dice.set(id, { root, button });
                buttons.set(button, id);
            }
        const messages = recentMessages(words);
        const vars = readVars();
        const { buildCheatRequest, parseCheatReply } = await loadCore();
        const request = buildCheatRequest({ user: words, fresh, messages, vars: rankVars(vars, words), have: switchNames(), screens: looks.map(({ root }, index) => ({ id: `s${index + 1}`, text: screenText(root, buttons) })), ...await around(words) });
        const reply = parseCheatReply(await send(request), messages.map(item => item.id));
        if (chat !== chatNow())
            return;
        const round = { id: `c${Date.now()}`, chat, words, say: reply.say, items: [] };
        state.rounds = [round, ...state.rounds.filter(old => old.items.some(item => !item.failed))].slice(0, MOST_ROUNDS_SHOWN);
        const add = item => { round.items.push({ id: `${round.id}-${round.items.length}`, ...item }); notify(); };
        for (const item of reply.sets)
            add(await change(item, vars, fresh));
        for (const item of reply.texts)
            add(await rewrite(item, messages));
        if (reply.switches.length)
            for (const item of await grant(reply.switches))
                add(item);
        for (const item of await roll(reply.rolls, dice, signal))
            add(item);
        if (!round.say && reply.cut)
            round.say = sxT("DVDXFwGJ8SJ0J7BnfbR4UBx5bSsJiGYyrltfnELIbH-DtDjTnkUmpwxnShrJvyLSNxP7e3vPjSMkZ8I-xHf");
        else if (!round.items.length && !round.say)
            round.say = sxT("-r57R1nnrGLPUmxh7igkdOa5f6RaqFvsA_W5jYzO9cms3xlSJZe1NvMERKdCDsSpEXjnTF3qDjJp_L-7");
    });
}
async function change({ path, value }, vars, fresh) {
    const leaf = vars.find(item => item.path === path);
    const old = leaf && !(isBox(leaf.value) && isBox(value)) ? leaf : null;
    try {
        const keys = old ? old.keys : path.split('.');
        if (!old && fresh && !(keys.length > 1 && isBox(dig(sourceNow().stat || {}, keys.slice(0, -1))))) {
            await saveCheats(own => { own.once = [...own.once.filter(item => item.find !== path), { keys, find: path, value: copy(value) }]; });
            await wake();
            return { kind: 'later', name: path, value: showValue(value), note: sxT("9fH1egO8Gz30c88pBWYtELDQPWv8T7z4N63kLpMThC4"), undo: { find: path } };
        }
        const add = !old;
        if (add && dig(sourceNow().stat || {}, keys) !== undefined)
            throw new Error(sxT("nmxw0XDEk-CihVtq86nMcytIW7fSXNDDEgLL2Ki_b3ONQ0axd8v"));
        const next = add ? value : castLike(old.value, value, path);
        return { kind: 'set', name: path, value: showValue(next), note: `${add ? sxT("76R1jzsW") : (sxT("WihqM3rwwe4") + String(showValue(old.value)))}${fresh ? sxT("is9fJGVWooJbybEAfqJSFTpjp9gWL4") : ''}`, undo: await applyChange({ keys, name: path, expect: old?.value, value: next, add }, fresh) };
    }
    catch (error) {
        return { kind: 'set', name: path, value: sxT("4zsKV7LD"), note: errorText(error), failed: true };
    }
}
async function rewrite({ message, before, after }, messages) {
    try {
        const undo = await editText({ at: messages.find(item => item.id === message).at, before, after });
        return { kind: 'text', name: sxT("GffiFcvSlfEhhI"), value: after.slice(0, 80), note: (sxT("WihqM3rwwe4") + String(before.slice(0, 80))), undo };
    }
    catch (error) {
        return { kind: 'text', name: sxT("GffiFcvSlfEhhI"), value: sxT("4zsKV7LD"), note: errorText(error), failed: true };
    }
}
async function grant(list) {
    const stat = sourceNow().stat || {};
    const fit = list.map(item => (item.kind === 'story' ? item : fitRule(item, stat)));
    const good = fit.filter(Boolean);
    if (good.length)
        await addSwitches(good, { on: true });
    return list.map((item, index) => (fit[index] ? { kind: 'switch', name: sxT("GuYjkzBi"), value: item.name, note: item.note, undo: { names: [item.name] } }
        : { kind: 'switch', name: item.name, value: sxT("4zsQp9LD"), note: sxT("mmW4zDRunx4HNH61Y6GaOBz-BsAH3aVBX7XwdHdQk99Tm4"), failed: true }));
}
async function undoItem(roundId, itemId) {
    const item = roundsHere().find(round => round.id === roundId)?.items.find(one => one.id === itemId);
    if (!item?.undo || item.busy)
        return;
    item.busy = true;
    notify();
    try {
        if (item.kind === 'set')
            await undoChange(item.undo);
        else if (item.kind === 'later')
            await saveCheats(own => { own.once = own.once.filter(one => one.find !== item.undo.find); });
        else if (item.kind === 'text')
            await undoText(item.undo);
        else if (item.kind === 'switch')
            await dropSwitches(item.undo.names);
        Object.assign(item, { undo: null, undone: true, error: '' });
    }
    catch (error) {
        item.error = errorText(error);
    }
    item.busy = false;
    notify();
}
const CLOSE = { '[': ']', '{': '}' };
const MOST_ITEMS = 300;
function readLiteral(code, at) {
    let i = at;
    const skip = () => {
        for (;;) {
            const m = /^(?:\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/)/.exec(code.slice(i, i + 400));
            if (!m)
                return;
            i += m[0].length;
        }
    };
    const text = () => {
        const quote = code[i];
        let out = '';
        for (i += 1; i < code.length; i += 1) {
            const char = code[i];
            if (char === quote) {
                i += 1;
                return out;
            }
            if (char === '\\') {
                i += 1;
                out += code[i] === 'n' ? '\n' : code[i];
                continue;
            }
            if ((quote === '`' && char === '$' && code[i + 1] === '{') || (quote !== '`' && char === '\n'))
                return undefined;
            out += char;
        }
        return undefined;
    };
    const read = depth => {
        skip();
        const char = code[i];
        if (char === "'" || char === '"' || char === '`')
            return text();
        if (char === '[' || char === '{') {
            if (depth > 6)
                return undefined;
            const box = char === '{';
            const out = box ? {} : [];
            i += 1;
            for (let n = 0; n < 2000; n += 1) {
                skip();
                if (code[i] === CLOSE[char]) {
                    i += 1;
                    return out;
                }
                let key = '';
                if (box) {
                    if (/['"]/.test(code[i])) {
                        key = text();
                        if (key === undefined)
                            return undefined;
                    }
                    else {
                        const m = /^[\p{L}\p{N}_$]+/u.exec(code.slice(i, i + 80));
                        if (!m)
                            return undefined;
                        [key] = m;
                        i += key.length;
                    }
                    skip();
                    if (code[i] !== ':')
                        return undefined;
                    i += 1;
                }
                const value = read(depth + 1);
                if (value === undefined)
                    return undefined;
                if (box) {
                    if (key !== '__proto__')
                        out[key] = value;
                }
                else
                    out.push(value);
                skip();
                if (code[i] === ',')
                    i += 1;
                else if (code[i] !== CLOSE[char])
                    return undefined;
            }
            return undefined;
        }
        const m = /^(?:-?\d+(?:\.\d+)?|true|false|null)(?![\p{L}\p{N}_$.(])/u.exec(code.slice(i, i + 40));
        if (!m)
            return undefined;
        i += m[0].length;
        return JSON.parse(m[0]);
    };
    const value = read(0);
    return value === undefined ? null : { value, end: i };
}
const wordy = text => typeof text === 'string' && !!text.trim() && text.length <= 24 && !/[<>{}\n]|https?:/.test(text);
const human = text => /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]|^[A-Z][a-z]/.test(text);
function asList(items) {
    const list = [...new Set(items.filter(wordy).map(item => item.trim()))];
    return list.length >= 2 && list.length >= items.length * 0.8 && list.length <= MOST_ITEMS && list.filter(human).length >= list.length * 0.6 ? list : null;
}
function walk(value, name, add, depth = 0) {
    if (depth > 4 || !value || typeof value !== 'object')
        return;
    if (Array.isArray(value)) {
        const heads = value.map(item => (Array.isArray(item) ? item[0] : item && typeof item === 'object' ? item.name ?? item[sxT("PHzBNy")] ?? item.label ?? item.title ?? item.value : item));
        const list = asList(heads);
        if (list)
            add(name, list);
        return;
    }
    const keys = Object.keys(value);
    const list = keys.length >= 3 ? asList(keys) : null;
    if (list)
        add(name, list);
    for (const key of keys)
        walk(value[key], name ? `${name}.${key}` : key, add, depth + 1);
}
function listsIn(code) {
    const source = String(code || '');
    const found = [];
    const seen = new Set();
    const open = /(^|[=(:,[?&|]|\breturn)\s*([[{])/g;
    for (let m = open.exec(source); m; m = open.exec(source)) {
        const at = m.index + m[0].length - 1;
        const got = readLiteral(source, at);
        if (!got) {
            open.lastIndex = at + 1;
            continue;
        }
        const before = source.slice(Math.max(0, at - 90), at);
        const name = /([\p{L}\p{N}_$.]+)\s*[=:]\s*$/u.exec(before)?.[1] || '';
        walk(got.value, name, (at_, items) => {
            const key = items.join('|');
            if (seen.has(key))
                return;
            seen.add(key);
            found.push({ name: at_, near: before.replace(/\s+/g, ' ').trim().slice(-80), items });
        });
        open.lastIndex = got.end;
    }
    return found;
}
function enumOf(text) {
    const head = String(text || '').split(new RegExp(sxT("8jv1WFqSrovUuhxzvPG"), ""))[0].replace(new RegExp(sxT("SB1tNtqOkXmCoKW64RCYVNzypEsdWlWT6GzhdnSLPNm94w88"), ""), '');
    if (new RegExp(sxT("49tgphZ5aZs4VzzoRSxZIcEAdNmCv09MJlAxYfGayMUgMi1tJZyPULhpAu2aZK_Al1Kq2hSeZX3GwI"), "").test(String(text || '').split(new RegExp(sxT("8jv1WFqSrovUuhxzvPG"), ""))[0]))
        return null;
    const mark = [sxT("l67"), '|', sxT("XF7"), '/'].find(char => head.includes(char));
    if (!mark)
        return null;
    const parts = head.split(mark).map(part => part.replace(new RegExp(sxT("khL1_6O3LfswGzY29n2xdCVRyw-wxi0KiAkWqaQb"), "g"), '').replace(new RegExp(sxT("6NHCd1UzHN1bR1y-0XM664"), ""), '').replace(new RegExp(sxT("bo5nWZCk9-ij3DA2NbplMuC53pC9TL4MNfF9Mpgi1QSeRYc_plMvw9xA"), "g"), ''));
    return parts.length >= 2 && parts.length <= 40 && parts.every(part => part && part.length <= 10 && !new RegExp(sxT("NCXv2aHRSqA8345q"), "").test(part)) && new Set(parts).size === parts.length && !parts.every(part => /^[\d.~-]+$/.test(part)) ? parts : null;
}
function notesIn(code) {
    const notes = new Map();
    const put = (key, items) => { const had = notes.get(key); notes.set(key, had === undefined || (had && had.join() === items?.join()) ? items : null); };
    const source = String(code || '');
    for (const m of source.matchAll(/["']?([\p{L}\p{N}_$]+)["']?\s*:\s*(?:(?![\p{L}_$][\p{L}\p{N}_$]*\s*:)[^\n]){0,200}?\.describe\(\s*(['"`])((?:(?!\2).)*)\2/gu)) {
        const items = enumOf(m[3]);
        if (items)
            put(m[1], items);
    }
    for (const m of source.matchAll(/["']?([\p{L}\p{N}_$]+)["']?\s*:\s*z\s*\.\s*enum\(\s*(\[)/gu)) {
        const got = readLiteral(source, m.index + m[0].length - 1);
        const items = got && asList(got.value);
        if (items)
            put(m[1], items);
    }
    for (const m of source.matchAll(/["']?([\p{L}\p{N}_$]+)["']?\s*:\s*z\s*\.\s*union\(\s*\[((?:\s*z\s*\.\s*literal\(\s*(['"])[^'"\n]*\3\s*\)\s*,?)+)\s*\]/gu)) {
        const items = [...m[2].matchAll(/literal\(\s*(['"])([^'"\n]*)\1/g)].map(one => one[2]);
        if (items.length > 1)
            put(m[1], items);
    }
    return new Map([...notes].filter(([, items]) => items));
}
const MOST_CODE = 1500000;
const lastOf = path => path.split('.').pop();
let read = { chat: '', lists: [], notes: new Map(), rules: '', told: new Map() };
const pickable = items => items.length >= 3 && items.filter(item => item.length <= 12 && !new RegExp(sxT("0BfnxafEvcbzT-ZJblJf8hNg"), "").test(item)).length > items.length / 2;
async function readCard() {
    const chat = chatNow();
    if (read.chat === chat)
        return;
    const next = { chat, lists: [], notes: new Map(), rules: '', told: new Map() };
    const card = await currentCharacter().catch(() => null);
    if (card) {
        const data = card.data || {};
        const scripts = cardScripts().map(script => String(script?.content || ''));
        const opening = [data.first_mes || card.first_mes, ...(data.alternate_greetings || [])].map(text => String(text || ''));
        const code = [...scripts, ...(data.extensions?.regex_scripts || []).map(one => one?.replaceString)].map(text => String(text || ''));
        const books = [];
        for (const { name } of await characterBookNames(card, { chat: false }).catch(() => []))
            for (const entry of await readWorldBook(name).catch(() => null) || [])
                books.push(entry.content);
        next.rules = books.join('\n').slice(0, MOST_CODE);
        next.notes = notesIn(scripts.join('\n'));
        const seen = new Set();
        for (const [first, text] of [[true, opening.join('\n;\n')], [false, [...code, next.rules].join('\n;\n')]]) {
            for (const one of listsIn(text.slice(0, MOST_CODE))) {
                const key = one.items.join('|');
                if (!seen.has(key) && pickable(one.items)) {
                    seen.add(key);
                    next.lists.push({ ...one, first });
                }
            }
        }
    }
    if (chatNow() === chat)
        read = next;
}
const label = node => String(node?.textContent || '').replace(/\s+/g, ' ').trim();
function titleOf(node) {
    const own = node.getAttribute('aria-label') || (node.id && node.ownerDocument.querySelector(`label[for="${CSS.escape(node.id)}"]`)?.textContent);
    if (own)
        return label({ textContent: own });
    for (let at = node, up = 0; at && up < 3; at = at.parentElement, up += 1) {
        for (let back = at.previousElementSibling, n = 0; back && n < 2; back = back.previousElementSibling, n += 1) {
            const text = label(back);
            if (text && text.length <= 14)
                return text;
        }
    }
    return '';
}
function onScreen() {
    const found = [];
    for (const root of screenRoots()) {
        for (const select of root.querySelectorAll('select')) {
            const items = [...select.options].map(option => label(option) || option.value).filter(Boolean);
            if (items.length >= 2)
                found.push({ title: titleOf(select), items: [...new Set(items)] });
        }
        const rows = new Map();
        for (const node of root.querySelectorAll('[data-v], [data-value]')) {
            const home = node.parentElement;
            if (home)
                rows.set(home, [...(rows.get(home) || []), (node.dataset.v ?? node.dataset.value).trim()]);
        }
        for (const [home, items] of rows)
            if (items.length >= 2 && items.every(item => item && item.length <= 16))
                found.push({ title: titleOf(home), items: [...new Set(items)].filter(item => !new RegExp(sxT("YJiMH5cJmsIr3i4uYgqm_VvwWwcT24"), "i").test(item)) });
    }
    return found.filter(item => item.title && item.items.length >= 2);
}
const blank = value => value === null || value === undefined || value === '' || new RegExp(sxT("1ysMtiveiue3hGgWYVKfhBBTh0mETJVg6BOac4TlTlL47J5rHrYIGMJxW2gISevcCxNlbcgturQ"), "i").test(String(value));
const suits = (items, value) => (Array.isArray(value) ? value.every(one => items.includes(String(one))) : blank(value) || items.includes(String(value)));
function knownOptions(vars, stat) {
    const screen = onScreen();
    const known = new Map();
    for (const item of vars) {
        const { path, keys, value } = item;
        if (typeof value === 'boolean') {
            known.set(path, { items: [sxT("Y9I"), sxT("tVG")], many: false });
            continue;
        }
        if (value && typeof value === 'object' && !Array.isArray(value))
            continue;
        const name = lastOf(path);
        const put = items => {
            if (items && !known.has(path) && suits(items, value))
                known.set(path, { items, many: Array.isArray(value) });
        };
        put(screen.find(one => one.title.includes(name) && name.length >= 2)?.items);
        const told = keys[keys.length - 1] === 0 ? dig(stat, keys.slice(0, -1))?.[1] : '';
        if (told)
            put(enumOf(told));
        put(read.notes.get(name));
        if (name.length >= 2 && read.rules)
            put(ruleOf(name));
    }
    return known;
}
function ruleOf(name) {
    if (!read.told.has(name))
        read.told.set(name, findRule(name));
    return read.told.get(name);
}
function findRule(name) {
    const at = new RegExp(("(?:^|\\n)\\s*(?:[-*]\\s*)?[\"']?" + String(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) + sxT("Yxfr2_pCfJmOf0472v8Sxn-jvmyvg1Tif_TCNjf6lgFbCea3DB6JwuZrOaUfANYZ0M0YDqx792DFtgovgc6x0Vx46BypApTLfWh1fe-jVIGH3O5g3WsPajkh93i2nScQ-wvpufV5q7YyCzJ8fLweCpd7-yXM0-pqN8gnWFdYEWmCJ0vx7mrG5jq0yC7Lo8u9ltC")), 'i').exec(read.rules);
    return at ? enumOf(at[1]) : null;
}
function cardLists(vars) {
    const words = [...new Set(vars.map(item => lastOf(item.path)))].filter(word => word.length >= 2);
    const values = new Set(vars.flatMap(item => [item.value].flat()).filter(value => typeof value === 'string' && value.length >= 2));
    const points = one => (one.first ? 3 : 0) + (one.items.some(item => values.has(item)) ? 4 : 0) + (words.some(word => `${one.name} ${one.near}`.includes(word)) ? 2 : 0) + (one.items.length >= 5 ? 1 : 0) - (one.items.filter(item => words.includes(item)).length > one.items.length / 2 ? 6 : 0);
    return read.lists.map((one, order) => ({ ...one, order, points: points(one) })).sort((a, b) => b.points - a.points || a.order - b.order).map(({ name, near, items }, index) => ({ id: `L${index + 1}`, name, near, items }));
}
let shownChat = '';
async function openCheat() {
    if (shownChat !== chatNow()) {
        shownChat = chatNow();
        if (!state.busy)
            state.error = '';
    }
    await loadSwitches();
    notify();
    await readCard().catch(() => { });
    notify();
}
function optionsNow(vars) {
    const all = knownOptions(vars, sourceNow().stat || {});
    for (const { path, items, many } of cardShelf()?.options || []) {
        for (const item of vars)
            if (same(path, item.path) && items.length > (all.get(item.path)?.items.length || 0))
                all.set(item.path, { items, many: many || Array.isArray(item.value) });
    }
    return all;
}
const same = (rule, path) => { const a = rule.split('.'); const b = path.split('.'); return a.length === b.length && a.every((part, i) => part === '*' || part === b[i]); };
const scanned = vars => { const own = cardShelf(); return !own ? '' : own.groups.length || own.options.length || !vars.length ? 'all' : 'switches'; };
async function askScan() {
    return busy('scan', async (send) => {
        const chat = chatNow();
        if (!chat)
            throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6atKmCgU3"));
        await readCard().catch(() => { });
        const vars = readVars();
        const known = knownOptions(vars, sourceNow().stat || {});
        const lists = cardLists(vars.filter(item => !known.has(item.path)));
        const { buildCheatScan, parseCheatScan } = await loadCore();
        const { persona, card } = await around('');
        const reply = parseCheatScan(await send(buildCheatScan({ persona, card, vars, messages: recentMessages('', 3), have: switchNames(), lists, known: [...known.keys()] }), 8000));
        if (chat !== chatNow())
            return;
        const stat = sourceNow().stat || {};
        const whole = ids => [...new Set(ids.flatMap(id => lists.find(one => one.id === id)?.items || []))];
        const options = reply.options.map(({ path, lists: ids, items, many }) => ({ path, items: whole(ids).length ? whole(ids) : items, many })).filter(one => one.items.length >= 2);
        await keepCard({ options, groups: reply.groups, quiet: reply.quiet });
        await addSwitches(fits(reply.switches, stat), { on: false });
    });
}
async function askIdeas() {
    return busy('ideas', async (send) => {
        const chat = chatNow();
        if (!chat)
            throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6at2vJlU3"));
        const { buildCheatIdeas, parseCheatIdeas } = await loadCore();
        const { persona, card } = await around('');
        const reply = parseCheatIdeas(await send(buildCheatIdeas({ persona, card, vars: readVars(), messages: recentMessages('', 3), have: switchNames() })));
        if (chat !== chatNow())
            return;
        const good = fits(reply.switches, sourceNow().stat || {});
        if (!good.length)
            throw new Error(sxT("meTxksJ8v8qatpiJuq4dyDBygvIpLHEbmtWvPGIrzMbZjOrjdXhsNLY5"));
        await addSwitches(good, { on: false });
    });
}
const fits = (list, stat) => list.map(item => (item.kind === 'story' ? item : fitRule(item, stat))).filter(Boolean);
const QUIET = sxT("LwXTEqGgnpRsEANkSwy");
const covers = (rule, path) => { const want = rule.split('.'); const have = path.split('.'); return want.length <= have.length && want.every((part, i) => part === '*' || part === have[i]); };
function groupVars(list, saved, canPick) {
    const groups = (saved?.groups || []).map(({ name, paths }) => ({ name, paths, items: [] }));
    const quiet = { name: QUIET, items: [] };
    const rest = [];
    for (const item of list) {
        let best = null;
        let deep = 0;
        let at = 0;
        const look = (home, paths) => paths.forEach((path, index) => {
            const size = path.split('.').length;
            if (size > deep && covers(path, item.path)) {
                best = home;
                deep = size;
                at = index;
            }
        });
        for (const group of groups)
            look(group, group.paths);
        look(quiet, saved?.quiet || []);
        if (best)
            best.items.push({ item, at });
        else
            rest.push(item);
    }
    for (const group of [...groups, quiet])
        group.items = group.items.sort((a, b) => a.at - b.at).map(({ item }) => item);
    if (groups.length && rest.length && rest.length <= 8)
        groups.push({ name: sxT("BYaSt4"), items: rest.splice(0) });
    const own = new Map();
    const into = (name, item) => own.set(name, [...(own.get(name) || []), item]);
    for (const item of rest) {
        const [head, ...tail] = item.path.split('.');
        into(tail.length ? `.${head}` : canPick(item.path) ? sxT("lXDqN6sW") : typeof item.value === 'number' ? sxT("8kYnTw") : sxT("3QYnTw"), item);
    }
    const order = [sxT("lXDqN6sW"), sxT("8kYnTw"), sxT("3QYnTw")];
    const made = [...own].sort((a, b) => (order.indexOf(a[0]) + 1 || 9) - (order.indexOf(b[0]) + 1 || 9)).map(([name, items]) => ({ name: name.replace(/^\./, ''), items, deep: name.startsWith('.') }));
    const few = made.filter(group => group.deep && group.items.length < 3);
    const others = few.length > 1 ? [{ name: sxT("BYaSt4"), items: few.flatMap(group => group.items) }] : few;
    return [...groups, ...made.filter(group => !few.includes(group)), ...others, quiet].filter(group => group.items.length).map(({ name, items }) => ({ name, items }));
}
function peek(group, most = 4) {
    if (group.name === QUIET)
        return sxT("S4achMY3Uf29Jy");
    const heads = new Set(group.items.map(item => item.path.split('.')[0]));
    return [...new Set(group.items.map(item => { const parts = item.path.split('.'); return parts[heads.size === 1 && parts.length > 1 ? 1 : 0]; }))].slice(0, most).join(sxT("4qk"));
}
function nameIn(group, path) {
    const parts = path.split('.');
    const same = group && parts.length > 1 && group.items.every(item => item.path.startsWith(`${parts[0]}.`));
    return (same ? parts.slice(1) : parts).join(' · ');
}
const picked = value => (Array.isArray(value) ? value : value === null || value === undefined || value === '' ? [] : String(value).split(new RegExp(sxT("fmf2VqBHj9JOzw"), ""))).map(item => String(item).trim()).filter(Boolean);
function openCell({ item, name, option, locked, save, lock }) {
    const box = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': sxT("7gYKPw") } });
    box.checked = locked;
    box.addEventListener('change', () => lock(box.checked));
    const lockRow = h('label', { class: 'sx-switch-row' }, h('span', null, sxT("7gYKPw"), h('small', { class: 'sx-ch-tip', text: sxT("rJQrbeny5St-K8eo") })), h('span', { class: 'sx-switch' }, box, h('span')));
    openSheet(name, close => {
        const bad = h('p', { class: 'sx-ch-bad', hidden: true, attrs: { role: 'status' } });
        const done = next => {
            try {
                save(castLike(item.value, next, name));
                close();
            }
            catch (error) {
                bad.textContent = errorText(error);
                bad.hidden = false;
            }
        };
        return [option ? h('div', { class: 'sx-ch-pick' }, option.many ? many(item, option.items, done) : one(item, option.items, done)) : plain(item, name, done), bad, lockRow];
    }, { className: 'sx-ch-sheet' });
}
function plain(item, name, done) {
    const text = fieldText(item.value);
    const long = text.length > 24 || text.includes('\n') || Array.isArray(item.value);
    const field = h(long ? 'textarea' : 'input', { ...(long ? { rows: 3 } : { type: 'text' }), class: 'sx-field', value: text, placeholder: Array.isArray(item.value) ? sxT("QZGoDItXKtESINjqI2lPE_5k") : sxT("eaY2yjyH"), autocomplete: 'off',
        attrs: { 'aria-label': name, ...(typeof item.value === 'number' ? { inputmode: 'decimal' } : {}) } });
    const ok = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("NGYXTy") });
    const go = () => done(field.value);
    ok.addEventListener('click', go);
    field.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !long && !event.isComposing && event.keyCode !== 229) {
            event.preventDefault();
            go();
        }
    });
    requestAnimationFrame(() => {
        if (typeof item.value === 'number')
            field.select();
    });
    return h('div', { class: 'sx-ch-fill' }, field, ok);
}
function picker(rows, draw, own) {
    const find = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("Xcwf6_cyGt6zEEuuncPHnGpqp90rRI"), autocomplete: 'off', attrs: { 'aria-label': sxT("Xcwf6_cyGt6zEEuuncPHnGpqp90rRI") } });
    const card = h('div', { class: 'sx-card sx-ch-options' });
    card.classList.toggle('sx-ch-two', rows().length > 8 && rows().every(text => text.length <= 9));
    const paint = () => {
        const words = find.value.trim();
        const all = rows();
        const hits = words ? all.filter(text => text.toLowerCase().includes(words.toLowerCase())) : all;
        const add = words && !all.includes(words) ? h('button', { type: 'button', class: 'sx-ch-option' }, icon('up', 18), h('span', { text: own(words) })) : null;
        add?.addEventListener('click', () => { const text = find.value.trim(); find.value = ''; draw.own(text); });
        card.replaceChildren(...[add, ...hits.map(draw.row)].filter(Boolean));
        card.hidden = !card.childElementCount;
    };
    find.addEventListener('input', paint);
    return { find, card, paint };
}
const option = (text, on, role) => h('button', { type: 'button', class: 'sx-ch-option', dataset: { mark: role }, attrs: { role, 'aria-checked': String(on) } }, h('i', null, on ? icon('check', 14) : null), h('span', { text }));
function one(item, items, done) {
    const now = showValue(item.value);
    const rows = () => (items.includes(now) || new RegExp(sxT("WMFJePo0CGEOvTRRlGZjkUfqRYegWjSW"), "").test(now) ? items : [now, ...items]);
    const view = picker(rows, { row(text) { const node = option(text, text === now, 'radio'); node.addEventListener('click', () => done(text)); return node; }, own: done }, text => (sxT("BB28Djg9") + String(text) + sxT("Xqk")));
    view.paint();
    return [view.find, view.card];
}
function many(item, items, done) {
    const chosen = new Set(picked(item.value).filter(text => items.includes(text) || !new RegExp(sxT("gufzfg8zTInk9eZJ3qzV8Cig"), "").test(text)));
    const first = [...chosen];
    const rows = () => [...new Set([...first, ...items, ...chosen])];
    const ok = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
    const count = () => { ok.textContent = chosen.size ? (sxT("9BrOzgla") + String(chosen.size) + sxT("v_uaP4")) : sxT("S4aJGfQZj5uz-4"); };
    const view = picker(rows, {
        row(text) {
            const node = option(text, chosen.has(text), 'checkbox');
            node.addEventListener('click', () => {
                if (chosen.has(text))
                    chosen.delete(text);
                else
                    chosen.add(text);
                view.paint();
                count();
            });
            return node;
        },
        own(text) { chosen.add(text); view.paint(); count(); },
    }, text => (sxT("4u_TEjg9") + String(text) + sxT("Xqk")));
    ok.addEventListener('click', () => done([...chosen]));
    view.paint();
    count();
    return [view.find, view.card, ok];
}
const FEW = 8;
const PAGE = 40;
function varsView() {
    const link = h('button', { type: 'button', class: 'sx-as-link', text: sxT("wC4Uf4VKVB-Qoy"), hidden: true });
    link.addEventListener('click', () => askScan());
    const find = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("e33KpMQ_OPT-Az8knqxU91Tt55XxYLMX"), autocomplete: 'off', attrs: { 'aria-label': sxT("3W91G9814dHXn4") } });
    const last = h('div', { class: 'sx-ch-last', hidden: true });
    const card = h('div', { class: 'sx-card' });
    const node = h('section', { attrs: { 'aria-label': sxT("bCfFD02K") }, hidden: true }, h('header', { class: 'sx-ch-head' }, h('h3', { text: sxT("bCfFD02K") }), link), find, last, card);
    let open = '';
    let most = PAGE;
    let line = Promise.resolve();
    function tell(text, { undo = null, bad = false } = {}) {
        const back = undo ? h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") }) : null;
        back?.addEventListener('click', () => { back.disabled = true; act(async () => { await undoChange(undo); tell(sxT("a_4fV8dT")); }); });
        last.hidden = !text;
        last.toggleAttribute('data-bad', bad);
        last.replaceChildren(h('p', { text, attrs: { role: 'status' } }), ...(back ? [back] : []));
    }
    function act(run) {
        line = line.then(async () => {
            try {
                await run();
            }
            catch (error) {
                tell(errorText(error), { bad: true });
            }
            paint();
        });
        return line;
    }
    function cell(item, group, options) {
        const option = options.get(item.path);
        const locked = isLocked(item.keys);
        const list = Array.isArray(item.value) && item.value.length > 1;
        const value = list ? `${item.value[0]} +${item.value.length - 1}` : showValue(item.value);
        const full = item.path.replaceAll('.', ' · ');
        const button = h('button', { type: 'button', class: 'sx-ch-cell', attrs: { 'aria-label': ("" + String(full) + sxT("sE7") + String(showValue(item.value)) + String(locked ? sxT("HaNtYqLM") : '')) } }, h('small', null, h('span', { text: nameIn(group, item.path) }), locked ? icon('lock', 14) : null), h('span', null, h('span', { text: value }), option ? icon('down', 14) : null));
        button.addEventListener('click', () => openCell({
            item, name: full, option, locked,
            save: next => act(async () => {
                if (alike(next, item.value))
                    return;
                const undo = await applyChange({ keys: item.keys, name: item.path, expect: item.value, value: next });
                tell(("" + String(full) + sxT("sE7") + String(showValue(item.value).slice(0, 40)) + " \u2192 " + String(showValue(next).slice(0, 60))), { undo });
            }),
            lock: on => act(async () => {
                const now = readVars().find(one => one.path === item.path);
                if (now)
                    await setLock(now, on);
            }),
        }));
        return button;
    }
    function cells(items, group, options) {
        const rest = items.length - most;
        const more = rest > 0 ? h('button', { type: 'button', class: 'sx-btn sx-ch-wide', text: (sxT("YB2X1gla") + String(Math.min(rest, PAGE)) + sxT("v_cP2I")) }) : null;
        more?.addEventListener('click', () => { most += PAGE; paint(); });
        return h('div', { class: 'sx-ch-cells' }, items.slice(0, most).map(item => cell(item, group, options)), more);
    }
    function paint() {
        const vars = readVars();
        const list = vars.filter(item => !isBox(item.value));
        node.hidden = !list.length;
        link.hidden = scanned(list) !== 'switches';
        if (!list.length) {
            card.replaceChildren();
            return;
        }
        const options = optionsNow(list);
        const words = find.value.trim().toLowerCase().split(/[\s·.]+/).filter(Boolean);
        if (words.length) {
            const hits = list.filter(item => words.every(word => item.path.toLowerCase().includes(word)));
            card.replaceChildren(hits.length ? cells(hits, null, options) : h('p', { class: 'sx-ch-none', text: sxT("ooCSW_89D-6jHw") }));
            return;
        }
        if (list.length <= FEW) {
            card.replaceChildren(cells(list, null, options));
            return;
        }
        const groups = groupVars(list, cardShelf(), path => options.has(path));
        card.replaceChildren(...groups.flatMap(group => {
            const on = open === group.name;
            const head = h('button', { type: 'button', class: 'sx-ch-group', attrs: { 'aria-expanded': String(on) } }, h('b', { text: group.name }), h('small', { text: on ? '' : peek(group) }), h('small', { text: String(group.items.length) }), icon(on ? 'down' : 'right', 16));
            head.addEventListener('click', () => { open = on ? '' : group.name; most = PAGE; paint(); });
            return [head, ...(on ? [cells(group.items, group, options)] : [])];
        }));
    }
    find.addEventListener('input', () => { most = PAGE; paint(); });
    return { node, paint };
}
const KIND_TEXT = {
    keep: item => (item.value === undefined ? sxT("CjlG86ioDHF0k0SO") : (sxT("GTW8DVla") + String([item.value].flat().join(sxT("4qk"))))), up: () => sxT("5N8vRPzkSUv"), down: item => (typeof item.value === 'number' ? (sxT("sZfRJY0pwe4") + String(item.value)) : sxT("5NhncVzk2fm")),
    times: item => (sxT("Dej7wtT7SZ1T3Qlq") + String(item.times)), full: () => sxT("CGkmwT_icNYGDItl"),
};
const CHAT_EVENTS = ['CHARACTER_MESSAGE_RENDERED', 'MESSAGE_DELETED', 'MESSAGE_SWIPED'];
function cheatRoom(body) {
    body.className = 'sx-body sx-ch-body';
    let alive = true;
    let failed = '';
    const counting = () => ("" + String(getCheat().busy === 'scan' ? sxT("BZTjtw") : sxT("BZqzvI")) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(getCheat().chars)) + sxT("v_cnTw"));
    let opened = '';
    let line = Promise.resolve();
    let key = '';
    const input = h('input', { type: 'text', class: 'sx-field', maxLength: 1000, placeholder: sxT("1Hr1vGOXjBYjuAqJwrfz5y"), autocomplete: 'off', attrs: { 'aria-label': sxT("1Hr1vGOXjBYjuAqJwrfz5y"), enterkeyhint: 'send' } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    const live = h('p', { class: 'sx-as-live sx-ch-live', attrs: { role: 'status' }, hidden: true });
    const rounds = h('div', { class: 'sx-ch-rounds' });
    const switches = h('section', { attrs: { 'aria-label': sxT("lXDQpFsW") } });
    const vars = varsView();
    body.replaceChildren(h('div', { class: 'sx-ch-ask' }, input, send), live, rounds, switches, vars.node);
    function submit() {
        if (getCheat().busy) {
            stopCheat();
            return;
        }
        const text = input.value.trim();
        if (!text)
            return;
        input.value = '';
        failed = '';
        askCheat(text);
    }
    send.addEventListener('click', submit);
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing && event.keyCode !== 229) {
            event.preventDefault();
            if (!getCheat().busy)
                submit();
        }
    });
    function result(round, item, busy) {
        const undo = item.undo ? h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: busy || !!item.busy }) : null;
        undo?.addEventListener('click', () => undoItem(round.id, item.id).then(() => {
            if (alive) {
                paintSwitches();
                vars.paint();
            }
        }));
        return h('div', { class: 'sx-ch-item', dataset: item.failed || item.undone ? { off: 'true' } : {} }, h('p', { class: 'sx-ch-big', text: `${item.name} · ${item.value}` }), h('div', { class: 'sx-ch-under' }, h('small', { text: item.undone ? sxT("a_4fV8dT") : item.note }), undo), item.error ? h('p', { class: 'sx-ch-bad', text: item.error }) : null);
    }
    function paintRounds(state) {
        const busy = !!state.busy;
        rounds.replaceChildren(...roundsHere().map(round => h('div', { class: 'sx-card sx-ch-got' }, h('small', { text: (sxT("6Hnw8-n4urU") + String(round.words)) }), round.items.map(item => result(round, item, busy)), round.say ? h('p', { class: 'sx-ch-say', text: round.say }) : null)));
        const error = !chatNow() ? sxT("WcDAmdcGR-14QA5rX_-73IzKqVf") : failed || state.error;
        if (error)
            rounds.prepend(h('p', { class: 'sx-ch-bad', text: error, attrs: { role: 'status' } }));
    }
    function change(run) {
        line = line.then(async () => {
            failed = '';
            try {
                await run();
            }
            catch (error) {
                failed = errorText(error);
            }
            key = '';
            if (alive)
                paint();
        });
    }
    function switchRow(item) {
        const box = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': item.name } });
        box.checked = item.on;
        box.addEventListener('change', () => { const on = box.checked; change(() => turn([item], on)); });
        const more = h('button', { type: 'button', class: 'sx-ch-name', attrs: { 'aria-expanded': String(opened === item.name) } }, h('span', { text: item.name }), item.note ? h('small', { text: item.note }) : null);
        more.addEventListener('click', () => { opened = opened === item.name ? '' : item.name; paintSwitches(); });
        const row = h('div', { class: 'sx-ch-row' }, more, h('label', { class: 'sx-switch' }, box, h('span')));
        if (opened !== item.name)
            return row;
        const drop = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sZf38Nup4UC") });
        drop.addEventListener('click', () => {
            if (tapTwice(drop, sxT("5prpO0i-mk6JKEdW"))) {
                opened = '';
                change(() => dropSwitches([item.name]));
            }
        });
        return [row, h('div', { class: 'sx-ch-more' }, h('p', { text: item.kind === 'story' ? (sxT("XfcEDVZ0lU14cE_LynDdrWrcPZw") + String(item.write)) : (sxT("fn2uaI") + String(item.paths.join(sxT("4qk")).replaceAll('.*', sxT("afqVz9hRA8cWDgWA")).replaceAll('.', ' · ')) + sxT("sE7") + String(KIND_TEXT[item.kind]?.(item) || '')) }), drop)];
    }
    function paintSwitches() {
        const list = switchList();
        const busy = getCheat().busy;
        const off = h('button', { type: 'button', class: 'sx-as-link', text: sxT("ceOvuwjgSUv") });
        off.addEventListener('click', () => change(turnAllOff));
        const press = (button, run) => { button.disabled = !!busy || !chatNow(); button.addEventListener('click', () => { failed = ''; run(); }); return button; };
        const vars = readVars().length;
        const scan = scanned([]) ? null : press(h('button', { type: 'button', class: 'sx-btn sx-ch-scan' }, h('b', { text: sxT("i04eZgFlBVjodpEtHc31AGZm") }), h('small', { class: 'sx-ch-tip', text: vars ? sxT("TnMxBwIEtKwVqVgoSz-vfBnskrzS-MHJRv0Juwn7V0URWy") : sxT("Scd9hdSrM9v6qz2zFf1xlpz67e8YftjG9UI") })), askScan);
        const more = scan ? null : press(h('button', { type: 'button', class: list.length ? 'sx-as-link' : 'sx-btn sx-ch-wide', text: list.length ? sxT("0SOlWJpg4UC") : sxT("Le4HzspXtdtPXA6AqL087y") }), askIdeas);
        const working = busy === 'scan' || busy === 'ideas' ? h('p', { class: 'sx-as-live sx-ch-live sx-ch-count', text: counting(), attrs: { role: 'status' } }) : null;
        switches.replaceChildren(...[scan, list.length || more ? h('header', { class: 'sx-ch-head' }, h('h3', { text: sxT("lXDQpFsW") }), list.some(item => item.on) ? off : null, list.length ? more : null) : null,
            list.length ? h('div', { class: 'sx-card' }, list.flatMap(switchRow)) : more, working].filter(Boolean));
    }
    if (getCheat().draft) {
        input.value = getCheat().draft;
        getCheat().draft = '';
    }
    seenCheat();
    function paint() {
        const state = getCheat();
        const busy = state.busy;
        send.dataset.stop = String(!!busy);
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : sxT("yHo5yI"));
        send.disabled = !chatNow();
        live.hidden = busy !== 'ask';
        live.textContent = state.pressing ? (sxT("SJA7nf6shn4") + String(state.pressing) + sxT("pld7Zq_HEfQfzw") + String(formatCount(state.presses)) + sxT("v_ujP4")) : (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(state.chars)) + sxT("v_cnTw"));
        const next = [chatNow(), busy, state.done, state.error, failed, state.rounds.map(round => round.items.map(item => `${item.id}${item.busy ? '*' : ''}${item.undone ? '-' : ''}${item.error || ''}`).join(',') + round.id).join('|')].join('#');
        if (next === key) {
            const line = switches.querySelector('.sx-ch-count');
            if (line)
                line.textContent = counting();
            return;
        }
        key = next;
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
        paintRounds(state);
        paintSwitches();
        vars.paint();
    }
    let frame = 0;
    const unwatch = watchCheat(() => {
        if (!frame)
            frame = setTimeout(() => {
                frame = 0;
                if (alive) {
                    seenCheat();
                    paint();
                }
            }, 80);
    });
    const ctx = getContext();
    let timer = 0;
    const onShown = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (alive)
                vars.paint();
        }, 1700);
    };
    const reopen = () => {
        failed = '';
        opened = '';
        key = '';
        openCheat().catch(() => { }).then(() => {
            if (alive) {
                key = '';
                paint();
            }
        });
    };
    const heard = [...CHAT_EVENTS.map(name => [ctx?.eventTypes?.[name], onShown]), [ctx?.eventTypes?.CHAT_CHANGED, reopen], [ctx?.eventTypes?.PERSONA_CHANGED, reopen]].filter(([type]) => type);
    for (const [type, fn] of heard)
        ctx.eventSource?.on?.(type, fn);
    paint();
    reopen();
    return {
        dispose() {
            alive = false;
            unwatch();
            clearTimeout(frame);
            clearTimeout(timer);
            for (const [type, fn] of heard)
                ctx.eventSource?.removeListener?.(type, fn);
        },
    };
}
export { cheatRoom };
