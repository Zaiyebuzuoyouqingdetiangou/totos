import { sxT } from "../textTable.js?v=0.68.0";
import { aI as controlsIn, aJ as screenRoots, aK as panelRoots, aL as commitLabel, aM as optionFor, aN as itemFor, aO as shownIn, aP as named, aQ as bare, aR as holds, aS as fitsText, aT as litIn, aU as itemText, aV as press, aW as pickOption, aX as addOption, aY as write } from "./chat.js?v=0.68.0";
import { p as pressUntil, w as watchAi } from "./roll.js?v=0.68.0";
import "./idle.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./job2.js?v=0.68.0";
import "./ball.js?v=0.68.0";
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
export { fillForm, hasForm, openingNow, outOfStep, restoreForm };
