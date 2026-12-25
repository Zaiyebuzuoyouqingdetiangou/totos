import { sxT } from "../textTable.js?v=0.63.0";
import { aM as tavernHelper, r as readJsonOr, u as updateJson, b as report, bb as copy, j as errorText, bc as showValue, bd as readVars, be as isBox, bf as dig, bg as sourceNow, bh as castLike, bi as setVar, bj as redraw, bk as unsetVar, bl as fitRule } from "./chat.js?v=0.63.0";
import { g as getContext, h as chatNow, j as cheatsOf, k as saveCheats, n as notStarted } from "./boot.js?v=0.63.0";
import { m as currentPersonaId, P as currentPersona } from "./idle.js?v=0.63.0";
import { D as sendWhole, B as cutSuffix, m as matchBits, j as bodyHits, N as cardReference } from "./ball.js?v=0.63.0";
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
function commitLabel(root) {
    const nodes = [...root.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"]')].filter(node => shown(node) && !isDice(node));
    const label = nodes.map(node => labelOf(node).replace(/(?<=[\u3400-\u9fff]) (?=[\u3400-\u9fff])/g, '')).filter(text => text.length <= 12 && new RegExp(sxT("xGFkTQk7Y-iZ72gtJ3wqPhKRJrdKcBISarI9b5cDTqPtGp3ZC_qA8O5WHVz09V5HRp5UVajOfzjWRwKrKdzQUCULrjFIPvXG0utl81QHY6b-Tb1IDTVWZ56KuAC-4jic9QHR6Edf6bcGASkI-f8oUoD-7E-yErrCqiqpEFWcCsYD_cBLV17iCRLjJI2C3CIpMr42pfEhyf8SqMaugErLF6pzTNbc4IhMea9m8w"), "i").test(text) && !new RegExp(sxT("VtxUiPGzTmJZr4xWzCxnNt9QS1WWgXd4_DC-NfMsETPF6w"), "").test(text)).pop();
    return label ? label.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '') : '';
}
const LIMITS = Object.freeze({
    now: { presses: 6000, ms: 15000 },
    soon: { presses: 1500, ms: 40000 },
    slow: { presses: 80, ms: 90000 },
});
const PROBE = 6;
const wait = ms => new Promise(resolve => { setTimeout(resolve, ms); });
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
            still = same(last, next) ? still + 60 : 0;
            last = next;
        }
        return last;
    }
    async function change(before, most, step) {
        let after = read();
        for (let spent = 0; same(before, after) && spent < most; spent += step) {
            await wait(step);
            after = read();
        }
        return after;
    }
    async function learn(before) {
        const at = read();
        if (!same(before, at)) {
            await wait(150);
            pace = same(at, read()) ? 'now' : 'slow';
            return pace === 'slow' ? settle(read()) : at;
        }
        const later = await change(before, presses > 1 ? 500 : 1500, 50);
        if (same(before, later))
            return later;
        await wait(200);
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
const MOST_CARDS = 60;
const MOST = 24;
const asBox = value => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
async function readShelf(key) {
    const list = asBox(await readJsonOr(FILE, {}))[key]?.list;
    return Array.isArray(list) ? list.filter(item => item?.name && item?.kind) : [];
}
async function writeShelf(key, list) {
    if (!key)
        return;
    try {
        await updateJson(FILE, current => {
            const all = { ...asBox(current), [key]: { t: Date.now(), list: list.slice(0, MOST) } };
            if (!list.length)
                delete all[key];
            return Object.fromEntries(Object.entries(all).sort((a, b) => (b[1]?.t || 0) - (a[1]?.t || 0)).slice(0, MOST_CARDS));
        });
    }
    catch (error) {
        report(error);
    }
}
let shelf = { key: '', list: [] };
async function keyNow() {
    const ctx = getContext();
    const card = ctx?.groupId ? `group:${ctx.groupId}` : ctx?.characters?.[ctx.characterId]?.avatar || '';
    return card ? `${card}|${await currentPersonaId().catch(() => '') || ''}` : '';
}
async function loadSwitches() {
    const key = await keyNow();
    if (key !== shelf.key)
        shelf = { key, list: key ? await readShelf(key) : [] };
}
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
    await writeShelf(shelf.key, shelf.list);
    if (on)
        await turn(items, true);
}
async function dropSwitches(names) {
    shelf.list = shelf.list.filter(item => !names.includes(item.name));
    await writeShelf(shelf.key, shelf.list);
    await turn(names.map(name => ({ name })), false);
}
async function turn(items, on) {
    const names = items.map(item => item.name);
    if (!on) {
        const lost = cheatsOf().on.filter(item => names.includes(item.name) && !shelf.list.some(one => one.name === item.name) && items.some(one => one.name === item.name && one.kind));
        if (lost.length) {
            shelf.list = [...lost.map(bare), ...shelf.list];
            await writeShelf(shelf.key, shelf.list);
        }
    }
    await saveCheats(own => { own.on = [...own.on.filter(item => !names.includes(item.name)), ...(on ? items.map(bare) : [])]; });
    const live = await (await import("./boot.js?v=0.63.0").then(n => n.Y)).goLive();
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
    (await (await import("./boot.js?v=0.63.0").then(n => n.Y)).goLive()).look();
}
const isLocked = keys => cheatsOf().locks.some(item => JSON.stringify(item.keys) === JSON.stringify(keys));
const ROUNDS = 3;
const MOST_ROUNDS_SHOWN = 3;
const listeners = new Set();
const state = { busy: '', chars: 0, presses: 0, pressing: '', rounds: [], error: '', news: false, draft: '', done: 0 };
let controller = null;
let core = null;
let shownChat = '';
const loadCore = () => (core ??= import("./assistantCheat.js?v=0.63.0"));
const getCheat = () => state;
function watchCheat(fn) { listeners.add(fn); return () => listeners.delete(fn); }
function notify() {
    for (const fn of listeners) {
        try {
            fn(state);
        }
        catch { }
    }
}
const stopCheat = () => controller?.abort();
const cheatMood = () => (state.busy ? 'think' : state.news ? 'news' : 'rest');
function seenCheat() { state.news = false; }
async function openCheat() {
    if (shownChat !== chatNow()) {
        shownChat = chatNow();
        if (!state.busy)
            state.error = '';
    }
    await loadSwitches();
    notify();
}
const roundsHere = () => state.rounds.filter(round => round.chat === chatNow());
async function busy(kind, run) {
    if (state.busy)
        return false;
    const own = controller = new AbortController();
    Object.assign(state, { busy: kind, chars: 0, presses: 0, pressing: '', error: '' });
    notify();
    let why = '';
    const ctx = getContext();
    const moved = ctx?.eventTypes?.CHAT_CHANGED;
    let left = false;
    const leave = () => { left = true; own.abort(); };
    if (moved)
        ctx.eventSource?.on?.(moved, leave);
    const send = async (request) => {
        const reply = await sendWhole({ system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal: own.signal, helper: true, onText(text) { state.chars = text.length; notify(); } });
        why = reply.why;
        return reply.text;
    };
    try {
        await run(send, own.signal);
    }
    catch (error) {
        const said = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
        state.error = left ? '' : own.signal.aborted ? sxT("pNMkdOK68t4") : said + (said.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    }
    finally {
        if (moved)
            ctx.eventSource?.removeListener?.(moved, leave);
        if (controller === own)
            controller = null;
        Object.assign(state, { busy: '', chars: 0, pressing: '', news: true, done: state.done + 1 });
        notify();
    }
    return true;
}
function rankVars(list, words) {
    const bits = matchBits(words);
    const points = item => bodyHits(`${item.path} ${showValue(item.value)}`, '', bits);
    return list.map((item, order) => ({ item, order, points: points(item) })).sort((a, b) => b.points - a.points || a.order - b.order).map(({ item }) => item);
}
async function around(words) {
    const persona = await currentPersona().catch(() => null);
    const card = await cardReference(words || String(persona?.description || '').slice(0, 2000)).catch(() => null);
    return { persona: persona ? { name: persona.name || '', text: persona.description || '' } : null, card };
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
    const live = await (await import("./boot.js?v=0.63.0").then(n => n.Y)).goLive();
    live.look();
    return live;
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
async function askIdeas() {
    return busy('ideas', async (send) => {
        const chat = chatNow();
        if (!chat)
            throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6at2vJlU3"));
        const { buildCheatIdeas, parseCheatIdeas } = await loadCore();
        const messages = recentMessages('', 3);
        const { persona, card } = await around('');
        const reply = parseCheatIdeas(await send(buildCheatIdeas({ persona, card, vars: readVars(), messages, have: switchNames() })));
        if (chat !== chatNow())
            return;
        const stat = sourceNow().stat || {};
        const good = reply.switches.map(item => (item.kind === 'story' ? item : fitRule(item, stat))).filter(Boolean);
        if (!good.length)
            throw new Error(sxT("meTxksJ8v8qatpiJuq4dyDBygvIpLHEbmtWvPGIrzMbZjOrjdXhsNLY5"));
        await addSwitches(good, { on: false });
    });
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
const ask = Object.freeze(Object.defineProperty({
    __proto__: null,
    applyChange,
    askCheat,
    askIdeas,
    cheatMood,
    getCheat,
    notify,
    openCheat,
    roundsHere,
    seenCheat,
    stopCheat,
    undoChange,
    undoItem,
    wake,
    watchCheat
}, Symbol.toStringTag, { value: 'Module' }));
export { applyChange as a, stopCheat as b, askCheat as c, undoItem as d, dropSwitches as e, switchList as f, getCheat as g, turnAllOff as h, isLocked as i, askIdeas as j, seenCheat as k, ask as l, openCheat as o, roundsHere as r, setLock as s, turn as t, undoChange as u, watchCheat as w };
