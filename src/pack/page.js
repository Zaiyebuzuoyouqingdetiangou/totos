import { sxT } from "../textTable.js?v=0.66.0";
import { B as currentPersonaId, e as errorText, q as readWorldBook, P as h, T as icon, V as formatCount } from "./idle.js?v=0.66.0";
import { t as tapTwice } from "./helper.js?v=0.66.0";
import { g as getContext, k as cheatsOf, m as saveCheats, n as notStarted, j as chatNow, i as inGroupChat, l as loadWorldInfoModule } from "./boot.js?v=0.66.0";
import { state, notify, busy, loadCore, around, roundsHere, getCheat, stopCheat, seenCheat, watchCheat } from "./job.js?v=0.66.0";
import { m as matchBits, i as bodyHits } from "./ball.js?v=0.66.0";
import { f as fillForm, o as outOfStep, h as hasForm, r as restoreForm, s as screens, a as screenText, b as roll, c as screenRoots } from "./form.js?v=0.66.0";
import { r as readJsonOr, u as updateJson, b as report, bj as copy, bk as strayRule, bl as planVars, bm as setVars, bn as redraw, bo as sourceNow, bp as unsetVar, bq as showValue, br as recentMessages, bs as readVars, bt as isBox, bu as dig, bv as castLike, bw as editText, bx as fitRule, by as undoText, g as currentCharacter, Y as cardScripts, h as characterBookNames, aJ as currentGroup, E as characterByAvatar, bz as readOwner, bA as setOwner, bB as cardVars, bC as readPresets, bD as fieldText, bE as alike } from "./chat.js?v=0.66.0";
import { o as openSheet } from "./panel.js?v=0.66.0";
import { CHEAT_LIMITS, cleanSteps } from "./assistantCheat.js?v=0.66.0";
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
const stepAt = (item, at) => Math.min(Math.max(0, Math.trunc(Number(at?.[item.name])) || 0), item.steps.length - 1);
const atStep = (item, at) => (Array.isArray(item.steps) && item.steps.length ? { ...item, write: item.steps[stepAt(item, at)] } : item);
const linesToSteps = text => String(text || '').split('\n').map(line => line.replace(new RegExp(sxT("5TOhySoomA6_zg1gywdK3wiKCrpCBydRLRL1moQ-FEHZxklIwcrgoF_gM9SMlVYevDzW5QzLTWB9GEn7JGf"), ""), '').trim()).filter(Boolean);
const stepNote = (item, open = false) => (item.on ? (sxT("Ap2uaI") + String(item.at + 1) + sxT("27FLR1zae_Ifzw") + String(item.steps.length) + sxT("v_chBw") + String(open ? '' : (sxT("sE7") + String(item.steps[item.at])))) : (sxT("rhLuaI") + String(item.steps.length) + sxT("IhVFmWbJ") + String(item.note ? ` · ${item.note}` : '')));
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
    const { on, at } = cheatsOf();
    return [...on.map(item => ({ ...item, on: true })), ...shelf.list.filter(item => !on.some(one => one.name === item.name)).map(item => ({ ...item, on: false }))]
        .map(item => (item.steps ? { ...item, at: stepAt(item, at) } : item));
}
const switchNames = () => switchList().map(item => item.name);
const bare = ({ on, at, ...item }) => copy(item);
async function addSwitches(items, { on }) {
    await loadSwitches();
    const names = items.map(item => item.name);
    shelf.list = [...items.map(bare), ...shelf.list.filter(item => !names.includes(item.name))];
    await writeSwitches(shelf.key, shelf.list);
    if (on)
        await turn(items, true);
}
async function dropStray() {
    const names = switchList().filter(strayRule).map(item => item.name);
    if (names.length)
        await dropSwitches(names);
}
async function dropSwitches(names) {
    shelf.list = shelf.list.filter(item => !names.includes(item.name));
    await writeSwitches(shelf.key, shelf.list);
    await turn(names.map(name => ({ name })), false);
    if (names.some(name => name in cheatsOf().at))
        await saveCheats(own => {
            for (const name of names)
                delete own.at[name];
        });
}
async function goStep(name, index) {
    await saveCheats(own => { own.at[name] = index; own.on = own.on.map(item => (item.name === name ? atStep(item, own.at) : item)); });
    (await (await import("./boot.js?v=0.66.0").then(n => n.a0)).goLive()).tellStory();
}
async function setSteps(name, steps) {
    const swap = item => (item.name === name ? { ...item, steps, write: steps[0] } : item);
    shelf.list = shelf.list.map(swap);
    await writeSwitches(shelf.key, shelf.list);
    await saveCheats(own => { own.on = own.on.map(item => (item.name === name ? atStep(swap(item), own.at) : item)); });
    (await (await import("./boot.js?v=0.66.0").then(n => n.a0)).goLive()).tellStory();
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
    await saveCheats(own => { own.on = [...own.on.filter(item => !names.includes(item.name)), ...(on ? items.map(item => atStep(bare(item), own.at)) : [])]; });
    const live = await (await import("./boot.js?v=0.66.0").then(n => n.a0)).goLive();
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
    (await (await import("./boot.js?v=0.66.0").then(n => n.a0)).goLive()).look();
}
const isLocked = keys => cheatsOf().locks.some(item => JSON.stringify(item.keys) === JSON.stringify(keys));
const sameKeys = keys => item => JSON.stringify(item.keys) === JSON.stringify(keys);
const said = (word, count) => { state.pressing = word; state.presses = count; notify(); };
async function putOnForm(wants, signal) {
    try {
        return await fillForm(wants, { signal, say: said });
    }
    finally {
        state.pressing = '';
    }
}
const lateOnForm = () => (notStarted() ? outOfStep(wantsNow()) : []);
const wantsNow = () => cheatsOf().once.map(item => ({ path: item.find || nameOf(item.keys), value: item.value }));
const nameOf = keys => (keys[keys.length - 1] === 0 ? keys.slice(0, -1) : keys).join('.');
async function applyChanges(cells, { fresh = notStarted(), form = fresh, signal } = {}) {
    const chat = chatNow();
    const filled = form ? await putOnForm(cells.map(({ name, value }) => ({ path: name, value })), signal) : [];
    if (chat !== chatNow())
        throw new Error(sxT("wvFmhCorBJq5BzSj5qBtbpz6LJ01bwOVftv"));
    const { done, failed } = fresh && (filled.some(item => item.state !== 'none') || hasForm()) ? planVars(cells) : await setVars(cells);
    await wake();
    const own = cheatsOf();
    const changed = cells.filter(cell => done.some(sameKeys(cell.keys)));
    const once = own.once.filter(item => changed.some(sameKeys(item.keys)));
    if (changed.length && (fresh || changed.some(cell => own.locks.some(sameKeys(cell.keys)) || own.once.some(sameKeys(cell.keys))))) {
        await saveCheats(next => {
            for (const cell of changed) {
                const mine = sameKeys(cell.keys);
                next.once = next.once.filter(item => !mine(item));
                if (fresh)
                    next.once.push({ keys: cell.keys, value: copy(cell.value) });
                for (const lock of next.locks)
                    if (mine(lock))
                        lock.value = copy(cell.value);
            }
        });
        await wake();
    }
    await redraw(sourceNow());
    return { undo: { cells: done, form: filled, once }, failed, form: filled };
}
async function applyChange(cell, fresh = notStarted()) {
    const { undo, failed } = await applyChanges([cell], { fresh, form: false });
    if (failed.length)
        throw new Error(failed[0].why);
    return undo;
}
async function undoChanges({ cells, form, once = [] }) {
    const bad = [];
    const back = [];
    for (const undo of cells) {
        try {
            if (undo.steps.length)
                await unsetVar({ keys: undo.keys, name: undo.name, undo });
            else if (!notStarted())
                throw new Error((sxT("2IZgT_f3bm50zE828aG") + String(undo.name) + sxT("rS-ILU0rHJL0Trw7BUNJip5fDJSYhFsdftv")));
            back.push(undo);
        }
        catch (error) {
            bad.push(errorText(error));
        }
    }
    const mine = item => back.find(undo => sameKeys(undo.keys)(item));
    if (cheatsOf().once.some(mine) || cheatsOf().locks.some(mine)) {
        await saveCheats(next => {
            next.once = [...next.once.filter(item => !mine(item)), ...(notStarted() ? once.filter(mine) : [])];
            for (const lock of next.locks)
                if (mine(lock))
                    lock.value = copy(mine(lock).steps[0]?.from ?? mine(lock).was);
        });
    }
    await wake();
    await redraw(sourceNow());
    if (form?.length && notStarted())
        await restoreForm(form);
    if (bad.length)
        throw new Error(bad.join('\n'));
}
async function wake() {
    const own = cheatsOf();
    if (!own.on.length && !own.locks.length && !own.once.length)
        return null;
    const live = await (await import("./boot.js?v=0.66.0").then(n => n.a0)).goLive();
    live.look();
    return live;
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
        if (fresh)
            await onForm(round.items.filter(item => item.put), signal);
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
            return { kind: 'later', name: path, value: showValue(value), note: sxT("9fH1egO8Gz30c88pBWYtELDQPWv8T7z4N63kLpMThC4"), undo: { find: path }, put: { path, value } };
        }
        const add = !old;
        if (add && dig(sourceNow().stat || {}, keys) !== undefined)
            throw new Error(sxT("nmxw0XDEk-CihVtq86nMcytIW7fSXNDDEgLL2Ki_b3ONQ0axd8v"));
        const next = add ? value : castLike(old.value, value, path);
        return { kind: 'set', name: path, value: showValue(next), note: `${add ? sxT("76R1jzsW") : (sxT("WihqM3rwwe4") + String(showValue(old.value)))}${fresh ? sxT("is9fJGVWooJbybEAfqJSFTpjp9gWL4") : ''}`, undo: await applyChange({ keys, name: path, expect: old?.value, value: next, add }, fresh), put: { path, value: next } };
    }
    catch (error) {
        return { kind: 'set', name: path, value: sxT("4zsKV7LD"), note: errorText(error), failed: true };
    }
}
async function onForm(items, signal) {
    const filled = await putOnForm(items.map(item => item.put), signal);
    items.forEach((item, index) => {
        if (filled[index].state !== 'done')
            return;
        item.undo.form = [filled[index]];
        item.note = item.kind === 'later' ? sxT("Cn_4ini29Q_c16oA") : item.note.replace(sxT("is9fJGVWooJbybEAfqJSFTpjp9gWL4"), sxT("QSyGNef0pm45zZWdS1w"));
    });
    notify();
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
    return list.map((item, index) => (fit[index] ? { kind: 'switch', name: sxT("GuYjkzBi"), value: item.name, note: item.steps ? (sxT("rhLuaI") + String(item.steps.length) + sxT("lfdj-lr8QngtHR0KncBAP9LrFBhW5AHg31GVw9eyfxXNvj9j21k")) : item.note, undo: { names: [item.name] }, ...(item.steps ? { staged: true } : {}) }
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
            await undoChanges(item.undo);
        else if (item.kind === 'later') {
            await saveCheats(own => { own.once = own.once.filter(one => one.find !== item.undo.find); });
            if (item.undo.form && notStarted())
                await restoreForm(item.undo.form);
        }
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
const str = value => String(value || '');
let read$1 = { chat: '', card: null };
const bookText = async (name, titled = false) => (await readWorldBook(name).catch(() => null) || []).map(entry => (titled ? `${entry.title}\n${entry.content}` : entry.content));
async function cardTexts() {
    const chat = chatNow();
    if (read$1.chat === chat && chat)
        return read$1.card;
    const card = await currentCharacter().catch(() => null);
    let next = null;
    if (card) {
        const data = card.data || {};
        const scripts = cardScripts().map(script => str(script?.content));
        const books = [];
        for (const { name } of await characterBookNames(card, { chat: false }).catch(() => []))
            books.push(...await bookText(name));
        next = { opening: [data.first_mes || card.first_mes, ...(data.alternate_greetings || [])].map(str), scripts, code: [...scripts, ...(data.extensions?.regex_scripts || []).map(one => str(one?.replaceString))], books };
    }
    if (chatNow() === chat)
        read$1 = { chat, card: next };
    return next;
}
async function readOwners() {
    const chat = chatNow();
    if (!chat || sourceNow().where === 'floor')
        return;
    const cards = inGroupChat() ? (await Promise.all((currentGroup()?.members || []).map(avatar => characterByAvatar(avatar).catch(() => null)))).filter(Boolean) : [await currentCharacter().catch(() => null)].filter(Boolean);
    if (!cards.length)
        return;
    const one = await cardTexts();
    const prose = [];
    const code = [...(one?.code || [])];
    const names = new Set();
    for (const card of cards) {
        const data = card.data || {};
        prose.push(...[data.description || card.description, data.personality, data.scenario, data.first_mes || card.first_mes, ...(data.alternate_greetings || []), data.mes_example, data.system_prompt, data.post_history_instructions, data.extensions?.depth_prompt?.prompt].map(str));
        for (const item of await characterBookNames(card).catch(() => []))
            names.add(item.name);
        if (!one)
            code.push(...(data.extensions?.regex_scripts || []).map(item => str(item?.replaceString)), ...(data.extensions?.tavern_helper?.scripts || []).map(item => str(item?.content)));
    }
    for (const name of (await loadWorldInfoModule())?.selected_world_info || [])
        names.add(name);
    for (const name of names)
        prose.push(...await bookText(name, true));
    if (chatNow() !== chat)
        return;
    const owner = readOwner({ prose, code });
    setOwner(chat, owner);
    if (owner.builds && !owner.mvu && Object.keys(cardVars(getContext()?.chatMetadata?.variables) || {}).some(name => !owner.has(name)))
        await readPresets();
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
    const card = await cardTexts();
    if (card) {
        const { opening, scripts, code, books } = card;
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
            if (items && !known.has(path) && suits(items, 'was' in item ? item.was : value))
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
    await readOwners().catch(error => console.warn(sxT("Zu1XCX8gnUQsoS-owPtxWnLAcHjV4FgxFT_dN_1ywoPgWeRd"), error));
    await dropStray();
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
        await readOwners().catch(() => { });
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
function stepsMore(item, { go, save, drop }) {
    const rows = item.steps.map((text, index) => {
        const now = index === item.at;
        const row = h('button', { type: 'button', class: 'sx-ch-step', attrs: { 'aria-current': now ? 'step' : 'false', 'aria-label': (sxT("Ap2uaI") + String(index + 1) + sxT("v_chBw") + String(now ? sxT("cMEyOaSDDHfZsppw") : '') + sxT("sE7") + String(text)) } }, h('i', { text: String(index + 1) }), h('span', { text }));
        row.addEventListener('click', () => {
            if (!now)
                go(index);
        });
        return row;
    });
    const next = item.at < item.steps.length - 1 ? h('button', { type: 'button', class: 'sx-btn', text: (sxT("JgWadjtzwe4") + String(item.at + 2) + sxT("v_chBw")) }) : null;
    next?.addEventListener('click', () => go(item.at + 1));
    const own = h('button', { type: 'button', class: 'sx-as-link', text: sxT("0zWQED2K") });
    own.addEventListener('click', () => openSteps(item, save));
    return h('div', { class: 'sx-ch-more sx-ch-steps' }, h('div', { class: 'sx-ch-steplist' }, rows), h('div', { class: 'sx-ch-stepbar' }, next, own, drop));
}
function openSteps(item, save) {
    openSheet(item.name, close => {
        const field = h('textarea', { class: 'sx-field', rows: Math.min(10, item.steps.length * 2 + 1), value: item.steps.join('\n'), attrs: { 'aria-label': ("" + String(item.name) + sxT("pYw1GgvMD-6nlI")) } });
        const tip = h('small', { class: 'sx-ch-tip', text: (sxT("CERIfc1WIyphDZ6jwkU_FltZj3LA24") + String(CHEAT_LIMITS.steps) + sxT("v_chBw")) });
        const ok = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("NGYXTy") });
        const check = () => { ok.disabled = !cleanSteps(linesToSteps(field.value)).length; };
        field.addEventListener('input', check);
        ok.addEventListener('click', () => { save(cleanSteps(linesToSteps(field.value))); close(); });
        check();
        return [tip, field, ok];
    }, { className: 'sx-ch-sheet' });
}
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
let draft = { chat: '', cells: new Map() };
const here = () => {
    if (draft.chat !== chatNow())
        draft = { chat: chatNow(), cells: new Map() };
    return draft.cells;
};
const draftOf = path => here().get(path) || null;
const draftList = () => [...here().values()];
const dropDraft = () => here().clear();
function stage(item, change, locked) {
    const next = { ...(draftOf(item.path) || { path: item.path, keys: item.keys }), ...change };
    if ('value' in next && alike(next.value, item.value))
        delete next.value;
    if ('lock' in next && next.lock === locked)
        delete next.lock;
    if ('value' in next || 'lock' in next)
        here().set(item.path, next);
    else
        here().delete(item.path);
}
const last = path => path.split('.').pop();
function namesOf(list, most = 4) {
    const names = [...new Set(list.map(item => last(item.path)))];
    return `${names.slice(0, most).map(name => (sxT("XOk") + String(name) + sxT("Xqk"))).join('')}${names.length > most ? (sxT("Ln2uaI") + String(names.length) + sxT("v_utBI")) : ''}`;
}
function sayDone({ count, fresh, again = false, form, failed = [] }) {
    const bad = failed.map(item => item.why);
    if (!count)
        return bad.join('\n');
    const of = (...states) => form.filter(item => states.includes(item.state));
    const [good, late, rest] = [of('done'), of('wait'), of('no', 'none')];
    let text = again ? sxT("Cn_4ini29Q_c16oA") : (sxT("MSxJfARkwe4") + String(count) + sxT("v_utBI"));
    if (fresh && !good.length && !late.length)
        text = again ? sxT("TnMIzA3uNyWOsgLfJyLpj_nlILoJR7gadLnCxzdtpmo73I") : ("" + String(text) + sxT("1Kw3Zw3OjaOCGuBrLKTNZFMA"));
    else if (fresh) {
        if (late.length && again)
            text = sxT("1gnNFtpgbCI");
        else if (good.length && !late.length && !again)
            text += sxT("voZ2p4OOhA_02LJv0sr5BI");
        if (late.length)
            text += (sxT("A_P2p4OOhAURTsEVSP8W_y") + String(namesOf(late)) + sxT("WOjMm8lDTjvFXHDNAVsCq_A1KEPKEgARs1FJLt3mOaQsFw_c0x-MUy"));
        else if (rest.length)
            text += (sxT("4Kk") + String(namesOf(rest)) + sxT("A8S2pSrX9-WmpwE8C0cttI"));
    }
    return [text, ...bad].join('\n');
}
const sayLate = late => (sxT("SqO1fv5kmAuQwy") + String(namesOf(late)) + sxT("pbZ5ELFH5BA4kGqJOeMBP4"));
const FEW = 8;
const PAGE = 40;
function varsView() {
    const link = h('button', { type: 'button', class: 'sx-as-link', text: sxT("wC4Uf4VKVB-Qoy"), hidden: true });
    link.addEventListener('click', () => askScan());
    const find = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("e33KpMQ_OPT-Az8knqxU91Tt55XxYLMX"), autocomplete: 'off', attrs: { 'aria-label': sxT("3W91G9814dHXn4") } });
    const card = h('div', { class: 'sx-card' });
    const node = h('section', { attrs: { 'aria-label': sxT("bCfFD02K") }, hidden: true }, h('header', { class: 'sx-ch-head' }, h('h3', { text: sxT("bCfFD02K") }), link), find, card);
    const bar = h('div', { class: 'sx-ch-bar', hidden: true, attrs: { role: 'group', 'aria-label': sxT("BBKxzdSP") } });
    let open = '';
    let most = PAGE;
    let told = null;
    async function work(run) {
        const chat = chatNow();
        const safely = async (signal) => {
            try {
                await run(signal);
            }
            catch (error) {
                told = { chat, text: errorText(error), bad: true };
            }
        };
        if (['scan', 'ideas'].includes(getCheat().busy))
            await safely();
        else
            await busy('write', (send, signal) => safely(signal));
        paint();
    }
    const confirm = () => work(async (signal) => {
        const chat = chatNow();
        const fresh = notStarted();
        const list = draftList();
        const cells = list.filter(one => 'value' in one).map(one => ({ keys: one.keys, name: one.path, value: one.value }));
        const { undo, failed, form } = cells.length ? await applyChanges(cells, { fresh, signal }) : { undo: { cells: [], form: [] }, failed: [], form: [] };
        const locks = list.filter(one => 'lock' in one);
        for (const one of locks) {
            const now = readVars().find(item => item.path === one.path);
            if (now)
                await setLock(now, one.lock);
        }
        dropDraft();
        const count = list.length - failed.length;
        told = { chat, text: sayDone({ count, fresh, form, failed }), bad: !count, undo: count ? { ...undo, locks } : null, again: form.some(item => item.state === 'wait') };
    });
    const takeBack = undo => work(async () => {
        const chat = chatNow();
        for (const one of undo.locks) {
            const now = readVars().find(item => item.path === one.path);
            if (now)
                await setLock(now, !one.lock);
        }
        await undoChanges(undo);
        told = { chat, text: sxT("a_4fV8dT") };
    });
    const again = () => work(async (signal) => {
        const chat = chatNow();
        const old = told;
        const form = await putOnForm(wantsNow(), signal);
        told = { chat, text: sayDone({ count: form.length, fresh: true, again: true, form }), undo: old?.undo, again: form.some(item => item.state === 'wait') };
    });
    function paintBar() {
        const now = getCheat();
        const writing = now.busy === 'write';
        const count = draftList().length;
        if (told && (told.chat !== chatNow() || count))
            told = null;
        const press = (text, run, main) => { const button = h('button', { type: 'button', class: main ? 'sx-btn sx-btn-primary' : 'sx-as-link', text, disabled: main && !!now.busy && now.busy !== 'scan' && now.busy !== 'ideas' }); button.addEventListener('click', run); return button; };
        const words = writing ? (now.pressing ? (sxT("SJA7nf6shn4") + String(now.pressing) + sxT("pld7Zq_HEfQfzw") + String(formatCount(now.presses)) + sxT("v_ujP4")) : sxT("6JSv-d6gOQ4")) : count ? (sxT("0zIBEVla") + String(count) + sxT("v_utBI")) : told?.text || '';
        bar.hidden = !words || node.hidden;
        bar.toggleAttribute('data-bad', !writing && !count && !!told?.bad);
        bar.toggleAttribute('data-long', !writing && !count && !!told?.again);
        bar.replaceChildren(h('p', { text: words, attrs: { role: 'status' } }), ...(writing ? [press(sxT("xZujP4"), stopCheat)]
            : count ? [press(sxT("SDLnnm6xpBk"), () => { dropDraft(); paint(); }), press(sxT("uQm48d6gq57"), confirm, true)]
                : [told?.undo ? press(sxT("FkzIq4"), () => takeBack(told.undo)) : null, told?.again ? press(sxT("0SxAflpkwUf"), again, true) : null].filter(Boolean)));
    }
    function cell(item, group, options) {
        const option = options.get(item.path);
        const mine = draftOf(item.path);
        const value = mine && 'value' in mine ? mine.value : item.value;
        const locked = mine?.lock ?? isLocked(item.keys);
        const text = Array.isArray(value) && value.length > 1 ? `${value[0]} +${value.length - 1}` : showValue(value);
        const full = item.path.replaceAll('.', ' · ');
        const button = h('button', { type: 'button', class: 'sx-ch-cell', dataset: mine ? { new: 'true' } : {}, attrs: { 'aria-label': ("" + String(full) + sxT("sE7") + String(showValue(value)) + String(locked ? sxT("HaNtYqLM") : '') + String(mine ? sxT("pYxH8pZPw_RnJ4") : '')) } }, h('small', null, h('span', { text: nameIn(group, item.path) }), locked ? icon('lock', 14) : null), h('span', null, h('span', { text }), option ? icon('down', 14) : null));
        button.addEventListener('click', () => openCell({
            item: { ...item, value }, name: full, option, locked,
            save: next => { stage(item, { value: next }, isLocked(item.keys)); paint(); },
            lock: on => { stage(item, { lock: on }, isLocked(item.keys)); paint(); },
        }));
        return button;
    }
    function cells(items, group, options) {
        const rest = items.length - most;
        const more = rest > 0 ? h('button', { type: 'button', class: 'sx-btn sx-ch-wide', text: (sxT("YB2X1gla") + String(Math.min(rest, PAGE)) + sxT("v_cP2I")) }) : null;
        more?.addEventListener('click', () => { most += PAGE; paint(); });
        return h('div', { class: 'sx-ch-cells' }, items.slice(0, most).map(item => cell(item, group, options)), more);
    }
    function paintCard() {
        const list = readVars().filter(item => !isBox(item.value));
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
            const changed = group.items.filter(item => draftOf(item.path)).length;
            const head = h('button', { type: 'button', class: 'sx-ch-group', attrs: { 'aria-expanded': String(on) } }, h('b', { text: group.name }), h('small', { text: on ? '' : peek(group) }), changed && !on ? h('small', { class: 'sx-ch-new', text: (sxT("0zIBEVla") + String(changed)) }) : null, h('small', { text: String(group.items.length) }), icon(on ? 'down' : 'right', 16));
            head.addEventListener('click', () => { open = on ? '' : group.name; most = PAGE; paint(); });
            return [head, ...(on ? [cells(group.items, group, options)] : [])];
        }));
    }
    function paint() { paintCard(); paintBar(); }
    find.addEventListener('input', () => { most = PAGE; paint(); });
    return {
        node, bar, paint, paintBar,
        check() {
            const late = told || draftList().length || getCheat().busy ? [] : lateOnForm();
            if (late.length) {
                told = { chat: chatNow(), text: sayLate(late), again: true };
                paintBar();
            }
        },
    };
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
    body.after(vars.bar);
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
        askCheat(text).then(() => {
            const staged = roundsHere()[0]?.items.find(item => item.staged && !item.undone);
            if (staged && alive) {
                opened = staged.value;
                paintSwitches();
            }
        });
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
        const more = h('button', { type: 'button', class: 'sx-ch-name', attrs: { 'aria-expanded': String(opened === item.name) } }, h('span', { text: item.name }), item.steps || item.note ? h('small', { text: item.steps ? stepNote(item, opened === item.name) : item.note }) : null);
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
        if (item.steps)
            return [row, stepsMore(item, { go: index => change(() => goStep(item.name, index)), save: steps => change(() => setSteps(item.name, steps)), drop })];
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
            if (busy === 'write')
                vars.paintBar();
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
                vars.check();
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
            vars.bar.remove();
            unwatch();
            clearTimeout(frame);
            clearTimeout(timer);
            for (const [type, fn] of heard)
                ctx.eventSource?.removeListener?.(type, fn);
        },
    };
}
export { cheatRoom };
