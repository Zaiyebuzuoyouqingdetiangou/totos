import { sxT } from "../textTable.js?v=0.79.1";
import { g as getContext, q as chatNow, t as toast } from "./boot.js?v=0.79.1";
import { L as h, O as icon, V as formatCount, e as errorText } from "./idle.js?v=0.79.1";
import { a$ as labelOf$1, b2 as shown, b3 as clickable, b4 as viewOf, b5 as begin, b6 as end, b1 as leavesOf, b7 as plainName, b8 as follows, b9 as messageVariables, ba as spicy, bb as cardLists, aS as bare, bc as flat, bd as readFields, be as minesOf, bf as judge, bg as listWith, bh as inOrder, bi as press, bj as near, bk as groupsOf, bl as squeeze, bm as ownerOf, bn as nameOf, aY as pickOption, aO as optionFor, bo as readCard, bp as countsAtOnce, bq as listBeside, br as luckOf, bs as diceNear, a_ as write } from "./chat.js?v=0.79.1";
import { w as watchAi } from "./roll.js?v=0.79.1";
import { o as openSheet } from "./panel.js?v=0.79.1";
import "./job2.js?v=0.79.1";
import "./ball.js?v=0.79.1";
const wait = ms => new Promise(resolve => { setTimeout(resolve, ms); });
const ticks = async () => {
    for (let i = 0; i < 4; i += 1)
        await null;
};
const same = (a, b) => a.length === b.length && a.every((item, i) => item[0] === b[i][0] && item[1] === b[i][1]);
const live = node => !!node && !node.disabled && node.getAttribute('aria-disabled') !== 'true';
function keepHold(root, node) {
    const marks = [...node.attributes].filter(({ name, value }) => (name === 'id' || name === 'name' || name.startsWith('data-')) && value.length < 80);
    const selector = marks.length ? node.tagName.toLowerCase() + marks.map(({ name, value }) => `[${name}="${value.replace(/["\\]/g, '\\$&')}"]`).join('') : '';
    const label = labelOf$1(node);
    const alike = () => [...root.querySelectorAll(node.tagName)].filter(item => labelOf$1(item) === label && shown(item) && clickable(item));
    const nth = alike().indexOf(node);
    let now = node;
    return () => {
        if (!root.isConnected)
            return null;
        if (!now?.isConnected) {
            const marked = selector ? [...root.querySelectorAll(selector)] : [];
            now = marked.length === 1 ? marked[0] : alike()[Math.max(0, nth)] || null;
        }
        return live(now) ? now : null;
    };
}
function covered(node) {
    const box = node.getBoundingClientRect();
    if (!box.width || !box.height)
        return true;
    const view = viewOf(node);
    const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
    if (x < 0 || y < 0 || x > view.innerWidth || y > view.innerHeight)
        return false;
    const top = node.ownerDocument.elementFromPoint(x, y);
    return !!top && top !== node && !node.contains(top) && !top.contains(node);
}
const nodeAt = (root, path) => path.split('/').slice(1).reduce((node, i) => node?.childNodes[i], root);
function dieOf(root, node, onPress = () => { }) {
    const find = keepHold(root, node);
    let spot = '';
    let breath = Date.now();
    const die = {
        pace: '',
        takes: 0,
        find,
        async ready(most = 3000) {
            for (let spent = 0; spent < most; spent += spent < 60 ? 2 : 20) {
                const at = find();
                if (at)
                    return at;
                await wait(spent < 60 ? 2 : 20);
            }
            return null;
        },
        read() { const at = spot ? nodeAt(root, spot) : root; return at ? leavesOf(at, spot) : leavesOf(root); },
        focus(paths) {
            const parts = paths.map(path => path.split('/').slice(0, -1));
            let n = 0;
            while (parts.length && parts[0].length > n && parts.every(list => list[n] === parts[0][n]))
                n += 1;
            spot = (parts[0] || []).slice(0, n).join('/');
        },
        async change(before, most, step) {
            let after = die.read();
            for (let spent = 0; same(before, after) && spent < most; spent += step) {
                await wait(step);
                after = die.read();
            }
            return after;
        },
        async settle(since, most = 6000) {
            let last = die.read();
            let moved = Date.now();
            while (Date.now() - since < most && (Date.now() - moved < 300 || Date.now() - since < die.takes + 150)) {
                await wait(60);
                const next = die.read();
                if (!same(last, next))
                    moved = Date.now();
                last = next;
            }
            die.takes = Math.max(die.takes, Math.min(moved - since, most));
            return last;
        },
        async first(most, wake = () => false, free = null, late = 1200) {
            const target = find();
            if (!target)
                return { before: [], got: [], seq: new Map(), stop: 'gone' };
            const before = die.read();
            let last = before;
            let moves = 0;
            const see = () => {
                const now = die.read();
                if (!same(last, now)) {
                    moves += 1;
                    last = now;
                }
                return moves;
            };
            const watch = async (ms, step, enough) => {
                for (let spent = 0; spent < ms && !enough(spent); spent += step) {
                    await wait(step);
                    see();
                }
            };
            const since = Date.now();
            let seq;
            begin(null, free);
            try {
                onPress();
                target.click();
                if (see())
                    die.pace = 'now';
                else {
                    await ticks();
                    if (see())
                        die.pace = 'micro';
                }
                await watch(most, 10, wake);
            }
            finally {
                seq = end();
            }
            if (wake(most))
                return { before, got: last, seq };
            if (!moves)
                await watch(late, 40, () => moves > 0);
            if (!moves)
                return { before, got: last, seq, stop: 'dead' };
            await watch(160, 40, () => moves > 1);
            die.pace = moves > 1 ? 'slow' : die.pace || 'soon';
            return { before, got: die.pace === 'slow' ? await die.settle(since) : last, seq };
        },
        async attempt(plan = null, free = null) {
            const target = find() || (die.pace === 'slow' || die.pace === 'soon' ? await die.ready(6000) : null);
            if (!target)
                return { got: die.read(), seq: new Map(), stop: 'gone' };
            const before = die.pace === 'now' || die.pace === 'micro' ? null : die.read();
            const since = Date.now();
            begin(plan, free);
            let seq;
            try {
                onPress();
                target.click();
                if (die.pace === 'micro')
                    await ticks();
                else if (die.pace === 'soon')
                    await die.change(before, 160, 12);
                else if (die.pace === 'slow') {
                    await die.change(before, 1500, 40);
                    await die.settle(since);
                }
            }
            finally {
                seq = end();
            }
            if (before === null && Date.now() - breath > 40) {
                await wait(0);
                breath = Date.now();
            }
            return { got: die.read(), seq };
        },
    };
    return die;
}
const ASKED = 'js_generation_requested';
const AGAIN$1 = sxT("s0w35sR0AaxrMFk0ducMqrM7");
const SENDS = /\/(?:send|sendas|sys|trigger|gen|genraw|ask|setinput)\b/i;
const MODEL = /\/api\/backends\/[\w-]+(?:\/[\w-]+)*\/generate|\/chat\/completions|\/v1\/messages|:(?:stream)?generateContent/i;
const wordsOf = config => {
    try {
        return [config?.user_input, ...(config?.ordered_prompts || []).map(item => item?.content), ...(config?.injects || []).map(item => item?.content)].filter(item => typeof item === 'string').join('\n');
    }
    catch {
        return '';
    }
};
function spoil(config, read) {
    const own = Object.getOwnPropertyDescriptor(config, 'user_input');
    Object.defineProperty(config, 'user_input', { configurable: true, enumerable: true, get() {
            delete config.user_input;
            if (own)
                Object.defineProperty(config, 'user_input', own);
            read();
            throw new Error(AGAIN$1);
        } });
}
const mark = (config, on) => {
    try {
        if (on)
            Object.defineProperty(config, 'totosDropped', { configurable: true, value: true });
        else
            delete config.totosDropped;
        return true;
    }
    catch {
        return false;
    }
};
const spoiled = new WeakMap();
const last = (id, kind, config) => {
    if (config?.totosDropped) {
        mark(config, false);
        const read = spoiled.get(config) || (() => { });
        try {
            spoil(config, read);
        }
        catch {
            read();
        }
    }
};
function addTo(config, line) {
    const key = typeof config?.user_input === 'string' ? 'user_input' : Array.isArray(config?.ordered_prompts) ? 'ordered_prompts' : '';
    if (!key)
        return false;
    const own = config[key];
    const mine = key === 'user_input' ? `${own}\n\n${line}` : [...own, { role: 'user', content: line }];
    try {
        config[key] = mine;
    }
    catch {
        return false;
    }
    setTimeout(() => {
        if (config[key] === mine)
            config[key] = own;
    }, 4000);
    return config[key] === mine;
}
function holdCalls(wins) {
    const ctx = getContext();
    let calls = [];
    let turn = 0;
    let wake = null;
    let open = false;
    let idle = false;
    let resting = 0;
    let quiet = false;
    const had = new Set(document.querySelectorAll('#toast-container > *'));
    const sweep = () => {
        if (quiet)
            for (const toast of document.querySelectorAll('#toast-container > *'))
                if (!had.has(toast) && toast.querySelector('.toast-title')?.textContent !== sxT("wHEst4"))
                    toast.remove();
    };
    const caught = call => { calls.push({ add: () => false, ...call, turn }); wake?.(); };
    const undo = [];
    const hear = (id, kind, config) => (open || idle ? undefined : new Promise(resolve => {
        caught({
            text: wordsOf(config), go: () => resolve(), add: line => addTo(config, line),
            drop: () => new Promise(done => { mark(config, true); spoiled.set(config, done); setTimeout(done, 500); resolve(); }),
        });
    }));
    if (ctx?.eventSource) {
        ctx.eventSource.removeListener(ASKED, last);
        ctx.eventSource.on(ASKED, last);
        ctx.eventSource.on(ASKED, hear);
        ctx.eventSource.makeFirst?.(ASKED, hear);
        undo.push(() => ctx.eventSource.removeListener(ASKED, hear));
    }
    const swap = (home, name, wrap) => {
        try {
            const own = home[name];
            if (typeof own !== 'function')
                return;
            const mine = wrap(own);
            home[name] = mine;
            undo.push(() => {
                if (home[name] === mine)
                    home[name] = own;
            });
        }
        catch { }
    };
    const pause = (text, run, add) => new Promise((resolve, reject) => { caught({ text, go: () => resolve(run()), drop: () => reject(new Error(AGAIN$1)), ...(add ? { add } : {}) }); });
    const longer = (body, line) => {
        try {
            const data = JSON.parse(body);
            const last = data.messages?.at(-1);
            if (typeof last?.content !== 'string')
                return null;
            last.content += `\n\n${line}`;
            return JSON.stringify(data);
        }
        catch {
            return null;
        }
    };
    for (const win of new Set([window, ...wins])) {
        if (win !== window) {
            swap(win, 'triggerSlash', own => (command, ...rest) => (open || idle || !SENDS.test(String(command)) ? own(command, ...rest) : pause(String(command), () => own(command, ...rest))));
            swap(win, 'createChatMessages', own => (list, ...rest) => (open || idle ? own(list, ...rest) : pause((Array.isArray(list) ? list : []).map(item => item?.message || '').join('\n'), () => own(list, ...rest))));
        }
        swap(win, 'alert', own => message => {
            if (open || !quiet)
                own.call(win, message);
        });
        swap(win, 'confirm', own => message => (open || !quiet ? own.call(win, message) : true));
        swap(win, 'fetch', own => function fetch(input, init, ...rest) {
            const url = typeof input === 'string' ? input : input?.url || String(input);
            if (open || idle || !MODEL.test(url))
                return own.call(this ?? win, input, init, ...rest);
            let sent = init;
            return pause(typeof init?.body === 'string' ? init.body : '', () => own.call(this ?? win, input, sent, ...rest), line => {
                const body = longer(init?.body, line);
                if (body)
                    sent = { ...init, body };
                return !!body;
            });
        });
    }
    return {
        hush() { quiet = true; },
        sweep,
        press() { turn += 1; clearTimeout(resting); idle = false; },
        rest() { clearTimeout(resting); resting = setTimeout(() => { idle = true; }, 2500); },
        caught: () => calls.length > 0,
        async next(ms) {
            if (!calls.length)
                await new Promise(resolve => { const timer = setTimeout(resolve, ms); wake = () => { clearTimeout(timer); resolve(); }; });
            wake = null;
            if (!calls.length)
                return null;
            const now = calls;
            calls = [];
            return { text: now.map(call => call.text).join('\n'), add: line => now.map(call => call.add(line)).some(Boolean), go() {
                    open = true;
                    for (const call of [...now, ...calls])
                        call.go();
                    calls = [];
                }, async drop() { const all = [...now, ...calls]; calls = []; await Promise.all(all.map(call => call.drop())); } };
        },
        off() {
            open = true;
            clearTimeout(resting);
            for (const call of calls)
                if (call.turn === turn)
                    call.go();
                else
                    call.drop();
            calls = [];
            for (const run of undo.splice(0))
                run();
            setTimeout(sweep, 80);
        },
    };
}
const LABELS = { rarity: sxT("GCuqV-BN"), quality: sxT("mHBLVy"), grade: sxT("mHvJY4"), rank: sxT("LnyJY4"), level: sxT("LnyJY4"), star: sxT("XQ7JY4"), stars: sxT("XQ7JY4"), tier: sxT("CQ_cBw"), type: sxT("itdb44"), category: sxT("itdb44"), kind: sxT("VnZrYI"), name: sxT("PHzBNy"), item: sxT("unb5qI"), prize: sxT("Ohp5qI"), reward: sxT("OhkA44"), pool: sxT("CHxuAI"), result: sxT("yt9Wzw"), element: sxT("xhdJvI"), color: sxT("MV5vm4") };
const MOST = 6000;
function spread(stat) {
    const cells = new Map();
    const walk = (value, path, depth) => {
        if (cells.size >= MOST || depth > 14)
            return;
        if (typeof value === 'string' && value.length < 300000 && /^\s*[{[]/.test(value)) {
            try {
                const inner = JSON.parse(value);
                if (inner && typeof inner === 'object') {
                    walk(inner, path, depth + 1);
                    return;
                }
            }
            catch { }
        }
        if (value === null || typeof value !== 'object') {
            if (path)
                cells.set(path, value);
            return;
        }
        for (const [key, item] of Object.entries(value))
            walk(item, path ? `${path}.${key}` : key, depth + 1);
    };
    walk(stat, '', 0);
    return cells;
}
const changed = (before, after) => [...after].filter(([path, value]) => before.get(path) !== value);
function wordsIn(text) {
    const whole = String(text || '');
    for (let at = whole.indexOf('{'), n = 0; at >= 0 && n < 6; at = whole.indexOf('{', at + 1), n += 1) {
        const end = whole.lastIndexOf('}');
        if (end <= at)
            break;
        try {
            const inner = JSON.parse(whole.slice(at, end + 1));
            if (inner && typeof inner === 'object')
                return [...spread(inner)].map(([path, value]) => [(sxT("OY2waI") + String(path)), value]);
        }
        catch { }
    }
    const list = whole.match(/[\p{L}\p{N}]+/gu) || [];
    return list.slice(0, MOST).map((word, i) => [i < list.length / 2 ? (sxT("zlC") + String(i)) : (sxT("AVQ") + String(list.length - i)), word]);
}
const star = path => path.replace(/(^|\.)\d+(?=\.|$)/g, '$1*');
const labelOf = path => { const keys = path.split('.').filter(key => key !== '*'); const last = keys.pop() || ''; return LABELS[last.toLowerCase()] || plainName(last).replace(/ /g, '') || ''; };
function beside(path, rows) {
    const [, side, n] = new RegExp(sxT("OtFfAp5YOpGMqylZgpBQXfBWgALOvHw03ev"), "").exec(path) || [];
    if (!side)
        return null;
    const near = side === sxT("zlC") ? [(sxT("zlC") + String(n - 1))] : [(sxT("AVQ") + String(Number(n) + 1)), ...rows.slice(0, 1).flatMap(row => [...row.keys()].filter(key => key.startsWith(sxT("zlC"))).slice(-1))];
    const found = near.find(key => rows[0].has(key));
    const words = new Set(rows.map(row => String(row.get(found)?.[0])));
    return found && words.size === 1 && [...words][0].length <= 8 ? [...words][0] : '';
}
const RANKED = new RegExp(sxT("XeoHaqwpP94cwodAt6I3fRljOiHcMpqSgKl5D8gqjc8zNdCegUDBrdZSE364_MFTiwpJMadbahRABe9-Iaw10f-22buk5v3Tm3yurOOx8LIpwjXIhT3TSt2Vw2XwShZTdxAZzho-"), "i");
function eachFields(samples) {
    const rows = samples.map(cells => {
        const row = new Map();
        for (const [path, value] of cells) {
            const key = star(path);
            if (!row.has(key))
                row.set(key, []);
            row.get(key).push(value);
        }
        return row;
    });
    const paths = [...new Set(rows.flatMap(row => [...row.keys()]))];
    let fields = [];
    for (const path of paths) {
        const values = rows.map(row => row.get(path) || []);
        const all = values.flat();
        const kinds = new Set(all.map(String));
        if (new Set(values.map(list => list.join('\u0000'))).size < 2 || kinds.size < 2 || values.filter(list => list.length).length < samples.length * 0.8)
            continue;
        const text = all.every(value => typeof value === 'string' && value && value.length <= 24) && all.reduce((sum, value) => sum + value.length, 0) / all.length <= 14 && !all.some(value => new RegExp(sxT("Kt3v-gfOvHlVnKxdFIdezMoXKkANkU1uSTyHgdPQSUf7H5q6GXi4eFmKqbVT1Yaq6WyJVCUdUQ27nEg4i8v86Q5_Koz5fw"), "i").test(value));
        if (all.length >= 12 && kinds.size > all.length * 0.9 && all.every(value => /^[\w-]+$/.test(value)))
            continue;
        if (new RegExp(sxT("guF_fgjaX38AE8ZJ7PJk8Cdg"), "").test(path) && all.every(value => /^\d+$/.test(value)) && !RANKED.test(beside(path, rows) || ''))
            continue;
        const rank = all.every(value => typeof value === 'number') && kinds.size <= 12 && RANKED.test(path);
        if (text || rank)
            fields.push({ path, values });
    }
    fields = fields.filter((field, i) => !fields.some((other, j) => i !== j && other.values.every((list, n) => list.length === field.values[n].length)
        && follows(other.values.flat(), field.values.flat()) && (!follows(field.values.flat(), other.values.flat()) || j < i)));
    return {
        fields: fields.map(({ path, values }) => ({ kind: 'each', name: beside(path, rows) ?? labelOf(path), values: values.map(list => list.map(String)), count: Math.max(...values.map(list => list.length)), even: new Set(values.map(list => list.length)).size === 1 })),
        read: cells => {
            const row = new Map();
            for (const [path, value] of cells) {
                const key = star(path);
                if (!row.has(key))
                    row.set(key, []);
                row.get(key).push(String(value));
            }
            return fields.map(field => row.get(field.path) || []);
        },
    };
}
const FLOORS = 3;
function look() {
    const ctx = getContext();
    const chat = ctx?.chat || [];
    const spots = [];
    for (let i = chat.length - 1; i >= 0 && spots.length < FLOORS; i -= 1) {
        const message = chat[i];
        const now = messageVariables(message);
        if (!now)
            continue;
        const swipe = message.swipe_id ?? 0;
        spots.push({ was: JSON.stringify(now), read: () => message.variables?.[swipe], write: value => { message.variables[swipe] = value; } });
    }
    const meta = ctx?.chatMetadata;
    if (meta) {
        spots.push({
            was: JSON.stringify(meta.variables ?? null), read: () => meta.variables ?? null,
            write(value) {
                if (value && meta.variables) {
                    for (const key of Object.keys(meta.variables))
                        delete meta.variables[key];
                    Object.assign(meta.variables, value);
                }
                else if (value)
                    meta.variables = value;
                else
                    delete meta.variables;
            },
        });
    }
    return spots;
}
function openVault() {
    let spots = look();
    const touched = () => spots.filter(spot => JSON.stringify(spot.read()) !== spot.was);
    return {
        renew() { spots = look(); },
        touched: () => touched().length > 0,
        changed: () => touched().flatMap(spot => changed(spread(JSON.parse(spot.was)), spread(spot.read()))),
        moves: () => touched().flatMap(spot => { const before = spread(JSON.parse(spot.was)); return changed(before, spread(spot.read())).map(([path, value]) => [path, before.get(path), value]); }),
        restore() {
            for (const spot of touched())
                spot.write(JSON.parse(spot.was));
        },
    };
}
const pick = (list, rand) => list[Math.floor(rand() * list.length)];
function tweak(seq, rand = Math.random, hints = []) {
    const spots = [...seq].flatMap(([key, list]) => list.map((_, at) => [key, at]));
    if (!spots.length)
        return null;
    const next = new Map([...seq].map(([key, list]) => [key, [...list]]));
    for (let n = rand() < 0.7 ? 1 : 2; n > 0; n -= 1) {
        const [key, at] = pick(spots, rand);
        next.get(key)[at] = hints.length && rand() < 0.5 ? pick(hints, rand) : spicy(rand);
    }
    return next;
}
function swaps(seq, hints) {
    const spots = [...(seq || [])].flatMap(([key, list]) => list.map((_, at) => [key, at]));
    return spots.length > 6 ? [] : spots.flatMap(([key, at]) => hints.map(hint => new Map([...seq].map(([name, list]) => [name, list.map((value, i) => (name === key && i === at ? hint : value))]))));
}
function tile(seq, count, at) {
    const next = new Map();
    for (const [key, list] of seq) {
        if (!list.length)
            continue;
        if (list.length % count)
            return null;
        const size = list.length / count;
        const part = list.slice(at * size, (at + 1) * size);
        next.set(key, Array.from({ length: count }, () => part).flat());
    }
    return next.size ? next : null;
}
function mix(parts, count, most, rand = Math.random) {
    const pieces = parts.slice(0, 60).map(part => tile(part.seq, count, part.at)).filter(Boolean);
    if (pieces.length < 2)
        return [];
    const keys = [...pieces[0].keys()];
    const size = key => pieces[0].get(key).length / count;
    const same = pieces.filter(piece => piece.size === keys.length && keys.every(key => piece.get(key)?.length === pieces[0].get(key).length));
    return Array.from({ length: most }, () => { const row = Array.from({ length: count }, () => pick(same, rand)); return new Map(keys.map(key => [key, row.flatMap(piece => piece.get(key).slice(0, size(key)))])); });
}
async function search({ attempt, test, firsts = [], change = tweak, tries = 900, ms = 8000, signal, onCount, rand = Math.random }) {
    const queue = firsts.filter(Boolean);
    const started = Date.now();
    let best = null;
    for (let n = 1; n <= tries; n += 1) {
        if (signal?.aborted)
            return { ok: false, why: 'stopped', n: n - 1, got: best?.got, seq: null };
        const plan = queue.length ? queue.shift() : best?.points > 0 && rand() > 0.12 ? change(best.seq, rand) : null;
        const { got, seq, stop } = await attempt(plan);
        onCount?.(n);
        if (stop)
            return { ok: false, why: stop, n, got, seq };
        const { ok, points } = test(got);
        if (ok)
            return { ok: true, why: '', n, got, seq };
        if (!best || points >= best.points)
            best = { got, seq, points };
        if (Date.now() - started > ms)
            return { ok: false, why: 'limit', n, got: best.got, seq: null };
    }
    return { ok: false, why: 'limit', n: tries, got: best?.got, seq: null };
}
const hintsFor = (wishes, lists) => wishes.flatMap(([i, want]) => (want?.any || [want]).flatMap(one => { const at = (lists[i] || []).indexOf(one); return at < 0 ? [] : [(at + 0.5) / lists[i].length]; }));
const RANK = new RegExp(sxT("2Y4MtgFI4KMbuHCQUjmY2CuSd8Qt1cI697ln3HGk24JgdhI1qFoG3Q6p2OZGG5IcVd6hqQeOqtyy2_JLQugBlAG7uPbgRTQNwJQTl0tulMVkFmrEPAjtWqEMYdo05OXqrDdAds5MSFQ7fpV7kOf-XroznNqGynA1JjrahFlGMdHOCdtK7qInVxprwnvw_sfeFkaxCnipnegCqvCbjik0KKWxe7h97cM8p8F5Wk-jseG3cRlQDfXigcYGfl_lVYXJZ3PFvuK9wbW1WW6GQschUIW9E6zX13eygAYzBZy0byfPD5E_k6WtgilnjiM7-ULF3XdkbNUet8ukpzr-iYFWGj0tdjpsEKcW63TtyLcJlrUzL3z7vV2RKMzVujXFgheY_R0ur28wVpQ63JsavUKg5TvpMVmXDtC9"), "i");
const ranksOf = () => cardLists([]).map(one => one.items).filter(items => items.length >= 3 && items.length <= 12 && items.filter(item => RANK.test(item)).length >= items.length * 0.6).sort((a, b) => b.length - a.length)[0] || [];
function spends(one, two) {
    const less = moves => new Map(moves.filter(([, from, to]) => typeof from === 'number' && typeof to === 'number' && to < from).map(([path, from, to]) => [path, from - to]));
    const [a, b] = [less(one), less(two)];
    const more = moves => moves.some(([, from]) => from === undefined);
    return [...a].some(([path, step]) => b.get(path) === step) || (more(one) && more(two));
}
const LEFT = new RegExp(sxT("Ml5UcC5h8a9LYSJsS1_D8byRnFo8dInRU36wxHk9KoIozobFb0UhXEmM802lASLNtDNJEoTwrAp0Wy_mp0xI-yTrWvYgVBVwiA8sZWTIeuV6EwuHSSRQ5tVRf7zWiY8lxFvclf4SvCS5zQXBDJjCsRw_R16sN-PtKmKHriiT"), "i");
const piles = samples => samples.length >= 4 && samples.slice(0, 4).every((list, i, all) => !i || list.length > all[i - 1].length);
function drains(samples) {
    const number = text => { const found = String(text ?? '').match(/\d+(?:\.\d+)?/g); return found?.length === 1 ? Number(found[0]) : NaN; };
    const maps = samples.slice(0, 3).map(list => new Map(list));
    return maps.length === 3 && samples[0].some(([at, text], i) => {
        const [a, b, c] = [number(text), number(maps[1].get(at)), number(maps[2].get(at))];
        return a - b > 0 && a - b === b - c && LEFT.test([samples[0][i - 1]?.[1], text, samples[0][i + 1]?.[1]].join(' '));
    });
}
function gained(before, after) {
    const had = new Map();
    for (const text of before)
        had.set(text, (had.get(text) || 0) + 1);
    return after.filter(text => { const left = had.get(text) || 0; had.set(text, left - 1); return left <= 0; });
}
async function pullUntil({ die, vault, words, guess = null, signal, onCount, most = 30 }) {
    const want = words.map(group => group.filter(word => bare(word))).filter(group => group.length);
    let got = [];
    const edges = [0.00001, 0.99999];
    let lucky = -1;
    const ai = watchAi();
    const once = async (n) => {
        vault.renew();
        const before = die.read().map(item => item[1]);
        const side = lucky >= 0 ? lucky : (n - 1) % 2;
        let at = 0;
        const free = n === 1 && guess !== null ? flat(guess) : own => { at += 1; return at === 1 ? edges[side] : n > 6 && lucky < 0 ? spicy(own) : own(); };
        const after = (die.pace ? await die.attempt(null, free) : await die.first(1200, undefined, free)).got;
        await wait(40);
        const text = bare([...gained(before, after.map(item => item[1])), ...vault.changed().map(([path, value]) => `${path} ${value}`)].join(' '));
        got = want.map(group => group.find(word => text.includes(bare(word)))).filter(Boolean);
        if (got.length && lucky < 0)
            lucky = side;
        return got.length === want.length;
    };
    try {
        for (let n = 1; n <= most; n += 1) {
            if (signal?.aborted)
                return { ok: false, n: n - 1, why: 'stopped' };
            if (!await die.ready(6000))
                return { ok: false, n: n - 1, why: 'gone' };
            const ok = await once(n);
            onCount?.(n);
            if (ok)
                return { ok: true, n, why: '', got };
            if (ai.asked())
                return { ok: false, n, why: 'ai' };
        }
        return { ok: false, n: most, why: 'limit' };
    }
    finally {
        ai.off();
    }
}
const ENOUGH$1 = 14;
const LOOK$1 = { now: 400, micro: 400, soon: 1800, slow: 0 };
const LONGER = 1200;
const QUIET = 500;
const LIMITS = { now: { tries: 30000, ms: 7000 }, micro: { tries: 30000, ms: 7000 }, soon: { tries: 400, ms: 20000 }, slow: { tries: 60, ms: 90000 } };
const KEEP = 400;
function whole(values, ends) {
    const [low, high] = [Math.min(...values), Math.max(...values)];
    return values.every(Number.isInteger) && high - low < 200 && (ends || values.length > (high - low + 1) * 0.6) ? Array.from({ length: high - low + 1 }, (_, i) => low + i) : values;
}
const ENDS$1 = [0.99999, 0.00001];
async function learnDie(die, first, { stop, dice, onKnown }) {
    const seen = [{ got: first.got, seq: first.seq }];
    const slow = die.pace === 'slow';
    while (seen.length < (slow ? 4 : ENOUGH$1)) {
        const edge = ENDS$1[seen.length - 2];
        const one = slow && edge ? await die.attempt(null, flat(edge)) : await die.attempt();
        if (one.stop || stop())
            return null;
        seen.push(one);
        if (seen.length === 3 && (drains(seen.map(item => item.got)) || piles([first.before, ...seen.map(item => item.got)])))
            return { spends: true };
    }
    const all = readFields(seen.map(one => one.got));
    const at = dice();
    const mine = minesOf(all.fields.map(field => field.at), at.paths, at.me);
    if (!mine.length)
        return null;
    const fields = mine.map(i => all.fields[i]);
    const read = leaves => { const got = all.read(leaves); return mine.map(i => got[i]); };
    const was = read(first.before);
    const rest = all.read(first.before);
    die.focus(all.spots);
    onKnown?.(fields);
    const tries = [];
    const pools = fields.map(() => new Map());
    let [few, most] = [Infinity, 0];
    const note = ({ got, seq }) => {
        let fresh = false;
        got.forEach((value, i) => {
            if (fields[i].kind === 'many') {
                few = Math.min(few, value.length);
                most = Math.max(most, value.length);
            }
            for (const item of [value].flat())
                if (item !== '' && item !== undefined && !Number.isNaN(item) && !pools[i].has(item)) {
                    pools[i].set(item, seq);
                    fresh = true;
                }
        });
        if (fresh || tries.length < KEEP)
            tries.push({ got, seq });
        return fresh;
    };
    for (const one of seen)
        note({ got: read(one.got), seq: one.seq });
    for (let n = 0, quiet = 0, started = Date.now(); quiet < QUIET && !stop() && (Date.now() - started < LOOK$1[die.pace] || (quiet < 40 && LOOK$1[die.pace] && Date.now() - started < LONGER)); n += 1) {
        const one = await die.attempt(null, ENDS$1[n] ? flat(ENDS$1[n]) : n % 2 ? spicy : null);
        if (one.stop)
            break;
        quiet = note({ got: read(one.got), seq: one.seq }) ? 0 : quiet + 1;
    }
    const reachOn = (look, known, lists = []) => (wishes, { signal, onCount, limits = LIMITS[die.pace] }) => {
        const test = judge(wishes);
        const firsts = known.map(one => ({ seq: one.seq, points: test(one.got).points })).filter(one => one.points > 0).sort((a, b) => b.points - a.points).slice(0, 4).map(one => one.seq);
        const hints = hintsFor(wishes, lists);
        const flats = [...hints, ...ENDS$1].map(value => ({ flat: value }));
        if (slow)
            firsts.unshift(...flats);
        else
            firsts.push(...flats);
        return search({ attempt: async (plan) => { const one = plan?.flat ? await die.attempt(null, flat(plan.flat)) : await die.attempt(plan, plan ? null : spicy); return { ...one, got: look(one.got) }; }, test, firsts, change: (seq, rand) => tweak(seq, rand, hints), ...limits, signal, onCount });
    };
    const wishesOf = values => values.map((value, i) => [i, value]).filter(([, value]) => value !== '' && value !== undefined && !Number.isNaN(value) && [value].flat().length);
    const shown = fields.map(({ kind, name }, i) => {
        const values = kind === 'number' ? whole([...pools[i].keys()], slow) : [...pools[i].keys()];
        const list = kind === 'number' ? null : listWith(values);
        return { kind: kind === 'number' && fields.length === 1 && values.length <= 24 ? 'one' : kind, name, seen: [...values], values: slow && list ? [...list] : inOrder(values, list), few, most };
    });
    const reach = reachOn(read, tries, shown.map(field => field.values));
    return {
        fields: shown,
        steered: tries.some(one => [...one.seq.values()].some(list => list.length)),
        was, reach,
        async back() {
            if (!wishesOf(was).length || !['now', 'micro'].includes(die.pace))
                return;
            const quick = { limits: { tries: 20000, ms: 1000 } };
            const { ok } = await reachOn(all.read, [])(wishesOf(rest), quick);
            if (!ok)
                await reach(wishesOf(was), quick);
        },
    };
}
const ENOUGH = 12;
const LONG = 120;
const TINY = 1e-7;
const bySpot = calls => {
    const spots = new Map();
    for (const [spot, number] of calls) {
        if (!spots.has(spot))
            spots.set(spot, []);
        spots.get(spot).push(number);
    }
    return spots;
};
function ruler(rows, i) {
    const useful = rows.filter(row => row.got[i]?.length);
    const found = new Map();
    for (const row of useful) {
        for (const [spot, numbers] of bySpot(row.calls)) {
            if (numbers.length !== row.got[i].length)
                continue;
            const one = found.get(spot) || { spot, times: 0, pairs: [] };
            one.times += 1;
            numbers.forEach((number, n) => one.pairs.push([number, row.got[i][n]]));
            found.set(spot, one);
        }
    }
    let best = null;
    for (const { spot, times, pairs } of found.values()) {
        if (pairs.length < ENOUGH || times < useful.length * 0.7)
            continue;
        pairs.sort((a, b) => a[0] - b[0]);
        const kinds = new Map();
        for (const [, what] of pairs)
            kinds.set(what, (kinds.get(what) || 0) + 1);
        const runs = pairs.filter(([, what], n) => !n || what !== pairs[n - 1][1]).length;
        const mess = 1 + pairs.length * (1 - [...kinds.values()].reduce((sum, n) => sum + (n / pairs.length) ** 2, 0));
        if (kinds.size < 2 || runs > kinds.size * 1.3 + 1 || runs > mess * 0.75)
            continue;
        if (!best || runs < best.runs)
            best = { spot, pairs, runs };
    }
    return best && { spot: best.spot, pairs: best.pairs };
}
function numberFor(pairs, want, order = [], rand = Math.random) {
    const seen = pairs.filter(([, what]) => what === want);
    if (seen.length)
        return seen[Math.floor(seen.length / 2)][0];
    const at = order.indexOf(want);
    const known = pairs.map(([number, what]) => [number, order.indexOf(what)]).filter(([, place]) => place >= 0);
    if (at < 0 || known.length < 2)
        return null;
    const up = known[known.length - 1][1] > known[0][1];
    const low = Math.max(0, ...known.filter(([, place]) => (up ? place < at : place > at)).map(([number]) => number));
    const high = Math.min(1, ...known.filter(([, place]) => (up ? place > at : place < at)).map(([number]) => number));
    if (high <= low)
        return null;
    const part = 0.2 + rand() * 0.6;
    const between = (a, b) => Math.exp(Math.log(Math.max(a, TINY)) + (Math.log(Math.max(b, TINY)) - Math.log(Math.max(a, TINY))) * part);
    if (low >= 0.5)
        return 1 - between(1 - low, 1 - high);
    if (high <= 0.5)
        return between(low, high);
    return low + (high - low) * part;
}
function deal(picks, length, rand = Math.random) {
    const out = [];
    while (picks.length && out.length < length) {
        const rest = [...picks];
        while (rest.length)
            out.push(rest.splice(Math.floor(rand() * rest.length), 1)[0]);
    }
    return out.slice(0, length);
}
function aim(rows, wishes, lists, rand = Math.random) {
    const plan = new Map();
    for (const [i, { any }] of wishes) {
        const found = ruler(rows, i);
        if (!found || plan.has(found.spot))
            return null;
        const numbers = any.map(one => numberFor(found.pairs, one, lists[i], rand));
        if (numbers.includes(null))
            return null;
        plan.set(found.spot, deal(numbers, LONG, rand));
    }
    return plan.size ? plan : null;
}
const LOOK = { least: 24, most: 90, ms: 1600, quiet: 30, long: 12000 };
const ENDS = [0.99999, 0.00001];
const SURE = 12;
async function learnDraw({ die, hold, vault, call, lag = 0, stop }) {
    let held = call;
    const back = async () => {
        if (held) {
            const last = held;
            held = null;
            vault.restore();
            await last.drop();
        }
        const button = await die.ready();
        if (vault.touched())
            vault.restore();
        hold.sweep();
        return button;
    };
    const sight = { ids: new Map(), at: null };
    const press$1 = async (plan, free = spicy, at = null) => {
        const button = await back();
        if (!button)
            return { stop: 'gone' };
        sight.at = at;
        if (plan?.flat)
            begin(null, flat(plan.flat), sight);
        else
            begin(plan, free, sight);
        let seq;
        try {
            hold.press();
            press(button);
            held = await hold.next(2500 + lag * 2);
        }
        finally {
            seq = end();
        }
        return held ? { seq, calls: sight.calls, cells: vault.changed(), words: held.text } : { stop: 'quiet' };
    };
    hold.hush();
    const tries = [{ seq: new Map(), cells: vault.changed(), words: call.text }];
    const print = one => JSON.stringify([one.cells, one.words]);
    const understand = () => {
        for (const source of [one => one.cells, one => wordsIn(one.words)]) {
            const found = eachFields(tries.map(source));
            if (found.fields.length)
                return { ...found, source };
        }
        return null;
    };
    let known = null;
    const pools = new Map();
    const started = Date.now();
    const spent = () => Date.now() - started;
    const enough = () => spent() > LOOK.long || (spent() > LOOK.ms && tries.length >= (spent() > 5000 ? 5 : LOOK.least));
    for (let quiet = 0; tries.length < LOOK.most && quiet < LOOK.quiet && !enough(); quiet += 1) {
        const one = await press$1(tries.length <= ENDS.length ? { flat: ENDS[tries.length - 1] } : null);
        if (one.stop && tries.length === 1)
            return { stuck: true };
        if (one.stop || stop())
            break;
        tries.push(one);
        const same = tries.every(item => print(item) === print(tries[0]));
        const loose = tries.every(item => ![...item.seq.values()].some(list => list.length));
        if (same && tries.length >= (loose && spent() < 1500 ? SURE : 3))
            return { told: { ...held, cancel: back } };
        if (tries.length >= (spent() > 5000 ? 5 : 8) && !known && !same) {
            known = understand();
            if (!known) {
                held.go();
                return null;
            }
        }
        if (known)
            known.read(known.source(one)).forEach((list, i) => {
                for (const item of list) {
                    const key = `${i}\u0000${item}`;
                    if (!pools.has(key)) {
                        pools.set(key, true);
                        quiet = 0;
                    }
                }
            });
    }
    if (stop()) {
        await back();
        return null;
    }
    known = understand();
    if (!known) {
        if (held)
            held.go();
        return null;
    }
    await back();
    await wait(30);
    await back();
    hold.rest();
    const slow = spent() / tries.length > 400;
    const { read, source } = known;
    const rolled = tries.slice(1).map(one => ({ seq: one.seq, calls: one.calls, got: read(source(one)) }));
    const count = Math.max(...known.fields.map(field => field.count));
    async function loosen(result, wishes) {
        const test = judge(wishes);
        let { seq } = result;
        let good = true;
        const spots = [...seq].flatMap(([key, list]) => list.map((_, at) => [key, at])).slice(0, 80);
        const until = Date.now() + 2500;
        for (const [key, at] of spots) {
            if (Date.now() > until)
                break;
            const now = await press$1(new Map([...seq].map(([name, list]) => [name, list.map((value, i) => (name === key && i === at ? Math.random() : value))])), null);
            if (now.stop) {
                good = false;
                break;
            }
            const got = read(source(now));
            good = test(got).ok;
            if (good) {
                seq = now.seq;
                result.got = got;
            }
        }
        if (good)
            return;
        const last = await press$1(seq, null);
        result.ok = !last.stop && test(read(source(last))).ok;
        if (!result.ok)
            result.why = last.stop || 'limit';
    }
    async function straight(wishes, { signal, onCount }) {
        for (let n = 1; n <= (slow ? 2 : 6); n += 1) {
            const at = signal?.aborted ? null : aim(rolled, wishes, shown.map(field => field.values));
            if (!at)
                return null;
            const now = await press$1(null, null, at);
            onCount?.(n);
            if (now.stop)
                return { ok: false, why: now.stop, n };
            const got = read(source(now));
            rolled.push({ seq: now.seq, calls: now.calls, got });
            if (judge(wishes)(got).ok)
                return { ok: true, why: '', n, got };
        }
        return null;
    }
    async function closer(wishes, { signal, onCount }) {
        const test = judge(wishes);
        const several = wishes.some(([, want]) => want.any.length > 1);
        const hints = hintsFor(wishes, shown.map(field => field.values));
        const one = (seq, rand) => tweak(seq, rand, hints);
        const parts = rolled.flatMap(({ got, seq }) => Array.from({ length: count }, (_, at) => ({ seq, at, points: wishes.reduce((sum, [i, want]) => sum + near(got[i][at], want), 0) })));
        const good = parts.filter(part => part.points > 0).sort((a, b) => b.points - a.points);
        const best = count > 1 ? [...rolled.map(row => ({ seq: row.seq, points: test(row.got).points })).sort((a, b) => b.points - a.points).slice(0, 2).map(row => row.seq), ...(several ? mix(good.filter(part => part.points === good[0].points), count, 6) : []), ...good.slice(0, 6).map(part => tile(part.seq, count, part.at))] : good.slice(0, 6).map(part => part.seq);
        const firsts = count > 1 ? best : [best[0], ...swaps(best[0], hints), ...best.slice(1)];
        const together = (seq, rand) => {
            const same = rand() < (several ? 0.2 : 0.8) ? tile(seq, count, 0) : null;
            if (!same)
                return one(seq, rand);
            const small = one(new Map([...same].map(([key, list]) => [key, list.slice(0, list.length / count)])), rand);
            return small && new Map([...small].map(([key, list]) => [key, Array.from({ length: count }, () => list).flat()]));
        };
        const result = await search({
            attempt: async (plan) => { const now = await press$1(plan, plan ? null : spicy); return now.stop ? { got: [], seq: new Map(), stop: now.stop } : { got: read(source(now)), seq: now.seq }; },
            test, firsts: [...firsts, ...ENDS.map(value => ({ flat: value }))], change: count > 1 ? together : one, tries: 1500, ms: slow ? 60000 : 15000, signal, onCount,
        });
        if (result.ok && count > 1 && wishes.length < shown.length && !slow)
            await loosen(result, wishes);
        return result;
    }
    const shown = known.fields.map((field, i) => { const values = [...new Set(rolled.flatMap(one => one.got[i]))]; const list = listWith(values); return { kind: 'any', name: field.name, values: list ? [...list] : inOrder(values) }; });
    return {
        count: known.fields.every(field => field.even) ? count : 0,
        many: count > 1,
        steered: tries.some(one => [...one.seq.values()].some(list => list.length)),
        fields: shown,
        async reach(wishes, work) {
            const result = await straight(wishes, work) || await closer(wishes, work);
            if (result.ok) {
                held.go();
                held = null;
            }
            else {
                await back();
                hold.rest();
            }
            return result;
        },
    };
}
const MANY = 36;
const PAGE = 60;
const columns = values => { const longest = Math.max(0, ...values.map(value => String(value).length)); return longest <= 2 && values.length > 8 ? 5 : longest <= 5 && values.length > 4 ? 3 : longest <= 11 ? 2 : 1; };
function board(field, chosen, tap, now) {
    const node = h('div', { class: 'sx-pk-board' });
    const find = field.values.length > MANY ? h('input', { type: 'search', class: 'sx-field', placeholder: sxT("VE_QEV_i"), autocomplete: 'off', attrs: { 'aria-label': (sxT("VE_QEV_i") + String(field.name)) } }) : null;
    const groups = groupsOf(field.values);
    let open = '';
    let most = PAGE;
    const cell = (value, text = String(value)) => {
        const on = chosen.has(value);
        const button = h('button', { type: 'button', class: 'sx-pk-cell', attrs: { role: field.kind === 'one' ? 'radio' : 'checkbox', 'aria-checked': String(on) }, dataset: now.includes(value) ? { now: 'true' } : {} }, h('span', { text }));
        button.addEventListener('click', () => { tap(value); paint(); });
        return button;
    };
    const grid = (values, textOf = String) => {
        const rest = values.length - most;
        const more = rest > 0 ? h('button', { type: 'button', class: 'sx-as-link', text: (sxT("YB2X1gla") + String(Math.min(rest, PAGE)) + sxT("v_uaP4")) }) : null;
        more?.addEventListener('click', () => { most += PAGE; paint(); });
        return [h('div', { class: 'sx-pk-grid', dataset: { cols: String(columns(values.map(textOf))) } }, values.slice(0, most).map(value => cell(value, textOf(value)))), more];
    };
    function paint() {
        const words = (find?.value || '').trim().split(/\s+/).filter(Boolean);
        if (words.length) {
            const hits = field.values.filter(value => words.every(word => String(value).includes(word)));
            const lucky = h('button', { type: 'button', class: 'sx-pk-cell', dataset: { own: 'true' } }, icon('dice', 18), h('span', { text: (sxT("ACq10kMQQBI4qw") + String(words.join(' ')) + sxT("Xqk")) }));
            lucky.addEventListener('click', () => tap({ has: words }, true));
            node.replaceChildren(...(hits.length ? grid(hits).filter(Boolean) : [lucky]));
        }
        else if (groups) {
            node.replaceChildren(...groups.flatMap(group => {
                const on = open === group.name;
                const picked = on ? '' : group.items.filter(value => chosen.has(value)).map(short).join(sxT("4qk"));
                const head = h('button', { type: 'button', class: 'sx-pk-group', attrs: { 'aria-expanded': String(on) } }, h('b', { text: group.name }), h('small', { text: picked }), h('small', { text: String(group.items.length) }), icon(on ? 'down' : 'right', 16));
                head.addEventListener('click', () => { open = on ? '' : group.name; most = PAGE; paint(); });
                return [head, ...(on ? grid(group.items, short).filter(Boolean) : [])];
            }));
        }
        else
            node.replaceChildren(...grid(field.values).filter(Boolean));
    }
    find?.addEventListener('input', () => { most = PAGE; paint(); });
    paint();
    return h('div', { class: 'sx-pk-field' }, find, node);
}
const short = value => String(value).replace(new RegExp(sxT("2BQMckLRzyTSg_GioFCHh0DFzjZlW3au1LHnjZK73OvKZl1O93XNyy"), ""), '');
function number(field, chosen, changed) {
    const [low, high] = [field.values[0], field.values[field.values.length - 1]];
    const input = h('input', { type: 'text', class: 'sx-field', placeholder: ("" + String(low) + sxT("lE7") + String(high)), autocomplete: 'off', attrs: { inputmode: 'numeric', 'aria-label': field.name || sxT("QXook7oQ") } });
    const read = () => {
        chosen.clear();
        const value = Number(input.value.trim());
        if (input.value.trim() && Number.isFinite(value))
            chosen.add(value);
        changed();
    };
    input.addEventListener('input', read);
    const top = h('button', { type: 'button', class: 'sx-btn', text: (sxT("G6nwQVla") + String(high)) });
    top.addEventListener('click', () => { input.value = String(high); read(); });
    return { node: h('label', { class: 'sx-pk-number' }, field.name ? h('span', { text: field.name }) : null, input, top), top: () => { input.value = String(high); read(); } };
}
function numbers(fields, chosen, changed) {
    const rows = fields.map((field, i) => number(field, chosen[i], changed));
    const all = fields.length > 1 ? h('button', { type: 'button', class: 'sx-as-link', text: sxT("ceOvulpOdMG") }) : null;
    all?.addEventListener('click', () => rows.forEach(row => row.top()));
    return h('div', { class: 'sx-pk-numbers' }, rows.map(row => row.node), all);
}
function openPicker(title) {
    const box = h('div', { class: 'sx-pk', tabIndex: -1 });
    const quit = new AbortController();
    let answer = null;
    let closed = false;
    const sheet = openSheet(title, () => [box], { className: 'sx-pk-sheet', onClose() { closed = true; quit.abort(); answer?.(null); answer = null; } });
    box.focus({ preventScroll: true });
    return {
        get closed() { return closed; },
        close: () => sheet.close(),
        name(text) {
            const dialog = box.closest('dialog');
            if (dialog) {
                dialog.setAttribute('aria-label', text);
                dialog.querySelector('.sx-sheet-head h3').textContent = text;
            }
        },
        look(text) { box.replaceChildren(h('p', { class: 'sx-pk-note', text, attrs: { role: 'status' } })); },
        work(text) {
            const own = new AbortController();
            quit.signal.addEventListener('abort', () => own.abort(), { once: true });
            const line = h('p', { class: 'sx-pk-note', text, attrs: { role: 'status' } });
            const stop = h('button', { type: 'button', class: 'sx-as-link', text: sxT("xZujP4") });
            stop.addEventListener('click', () => own.abort());
            box.replaceChildren(h('div', { class: 'sx-pk-work' }, line, stop));
            let painted = 0;
            return { signal: own.signal, count(n) {
                    if (Date.now() - painted > 120) {
                        painted = Date.now();
                        line.textContent = ("" + String(text) + sxT("27d7Zq_HEfQfzw") + String(formatCount(n)) + sxT("v_ujP4"));
                    }
                } };
        },
        ask({ fields, now = [], note = '', bad = '', usual = sxT("M1GYfGMQD-CFlI"), go = sxT("tS938NupoBk"), own = '' }) {
            return new Promise(resolve => {
                if (closed) {
                    resolve(null);
                    return;
                }
                const done = value => { answer = null; resolve(value); };
                answer = done;
                const chosen = fields.map(() => new Set());
                const typed = own ? h('input', { type: 'text', class: 'sx-field', placeholder: own, maxLength: 40, autocomplete: 'off', attrs: { 'aria-label': own } }) : null;
                const at = fields.length === 1 && fields[0].kind === 'one' && !own;
                const wanted = { many: list => list, any: list => ({ any: list }) };
                const wishes = () => fields.map((field, i) => [i, [...chosen[i]]]).filter(([, list]) => list.length).map(([i, list]) => [i, wanted[fields[i].kind]?.(list) ?? list[0]]);
                const ok = at ? null : h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
                const count = () => {
                    if (!ok)
                        return;
                    const list = wishes();
                    const many = fields.length === 1 && fields[0].kind === 'many' ? chosen[0].size : 0;
                    ok.disabled = !list.length && !typed?.value.trim();
                    ok.textContent = many ? (sxT("tS938Nupwe4") + String(many) + sxT("v_uaP4")) : go;
                };
                ok?.addEventListener('click', () => done({ wishes: wishes(), own: typed?.value.trim() || '' }));
                typed?.addEventListener('input', count);
                const tap = (i, value, sure) => {
                    const mine = chosen[i];
                    if (at || (sure && fields.length === 1)) {
                        mine.add(value);
                        done({ wishes: [[i, fields[i].kind === 'any' ? { any: [value] } : value]], own: '' });
                        return;
                    }
                    if (mine.has(value))
                        mine.delete(value);
                    else {
                        if (fields[i].kind === 'one')
                            mine.clear();
                        else if (mine.size >= (fields[i].most || Infinity))
                            mine.delete([...mine][0]);
                        mine.add(value);
                    }
                    count();
                };
                const counted = fields.map((field, i) => (field.kind === 'number' ? i : -1)).filter(i => i >= 0);
                const roll = h('button', { type: 'button', class: 'sx-as-link', text: usual });
                roll.addEventListener('click', () => done({ usual: true, wishes: [], own: '' }));
                box.replaceChildren(...[bad ? h('p', { class: 'sx-ch-bad', text: bad, attrs: { role: 'status' } }) : null, note ? h('p', { class: 'sx-pk-note', text: note }) : null,
                    h('div', { class: 'sx-pk-fields' }, fields.map((field, i) => (field.kind === 'number' ? null : h('section', { attrs: { 'aria-label': field.name || title } }, fields.length > 1 && field.name ? h('h4', { text: field.name }) : null, board(field, chosen[i], (value, sure) => tap(i, value, sure), [now[i]].flat())))), counted.length ? numbers(counted.map(i => fields[i]), counted.map(i => chosen[i]), count) : null), typed,
                    h('div', { class: 'sx-pk-foot' }, roll, ok)].filter(Boolean));
                count();
            });
        },
    };
}
let busy = false;
const stiff = new Set();
const keyOf = (root, node) => `${chatNow()}|${node.id}|${squeeze(node.textContent).replace(/\d+/g, '')}`;
const wordOf = one => (one?.has ? one.has.join(' ') : String(one));
const say = wishes => wishes.map(([, want]) => (want?.any || [want]).flat().map(wordOf).join(sxT("4qk"))).join(' · ');
const AGAIN = sxT("jQ5WnOcumQKf2D17E7h3WdGlVp52kWEEloqyDbxtCA5Ox2kG");
const labelBefore = control => plainName(control.texts[0] || control.own || '').slice(0, 8);
async function pickInstead(job) {
    if (busy)
        return;
    busy = true;
    const ctx = getContext();
    const moved = ctx?.eventTypes?.CHAT_CHANGED;
    const quit = new AbortController();
    const leave = () => quit.abort();
    if (moved)
        ctx.eventSource?.on?.(moved, leave);
    const picker = { now: null };
    try {
        await run({ ...job, quit, open: title => { picker.now = openPicker(title); quit.signal.addEventListener('abort', () => picker.now?.close(), { once: true }); return picker.now; } });
    }
    catch (error) {
        console.warn(sxT("wJfbJ12EYfvEL_RRpfRNMDZ5SJiI1xKNGf7"), error);
        toast('error', errorText(error, sxT("8vXzm5cbW9mlEqAPvdDBL4FXqVf")));
    }
    finally {
        picker.now?.close();
        if (moved)
            ctx.eventSource?.removeListener?.(moved, leave);
        busy = false;
    }
}
async function run({ root, node, draw, limited, wins, quit, open }) {
    const owner = draw ? null : ownerOf(root, node);
    if (owner?.kind === 'row' || stiff.has(keyOf(root, node))) {
        node.click();
        return;
    }
    const title = nameOf(node);
    if (owner?.kind === 'select') {
        const values = [...new Set([...owner.node.options].map(option => squeeze(option.textContent)).filter(Boolean))];
        const answer = await open(labelBefore(owner) || title || sxT("fzSQEV_i")).ask({ fields: [{ kind: 'one', name: '', values }], now: [squeeze(owner.node.selectedOptions[0]?.textContent)] });
        if (answer?.usual)
            node.click();
        else if (answer)
            pickOption(optionFor(owner.node, answer.wishes[0][1]));
        return;
    }
    const card = readCard().catch(() => { });
    const vault = openVault();
    const stop = () => quit.signal.aborted;
    let hold = null;
    const die = dieOf(root, node, () => hold?.press());
    if (limited || (draw && await countsAtOnce(root))) {
        await card;
        await reallyPull({ die, vault, title, open, done: 0, list: listBeside(root, node) });
        return;
    }
    hold = holdCalls(wins);
    try {
        let since = -1;
        const started = Date.now();
        const waked = spent => {
            if (hold.caught())
                return true;
            if (draw && since < 0 && vault.touched())
                since = spent;
            return since >= 0 && spent - since > 300;
        };
        let first = await die.first(draw ? 1200 : 140, waked, null, draw ? 1200 : 200);
        for (let n = 0; n < 4 && !draw && first.stop === 'dead' && !hold.caught(); n += 1)
            first = await die.first(100, waked, null, n === 3 ? 1200 : 200);
        const lag = Date.now() - started;
        if (hold.caught()) {
            await card;
            await askDraw({ die, hold, vault, title, open, stop, draw, lag, revive: () => { stiff.add(keyOf(root, node)); return reload(root); }, luck: luckOf(node) });
            return;
        }
        if (first.stop || stop())
            return;
        for (let spent = 0; !die.find() && die.pace === 'slow' && spent < 6000; spent += 60)
            await wait(60);
        const target = die.find();
        if (!target || covered(target))
            return;
        if (vault.touched()) {
            const one = vault.moves();
            vault.renew();
            let real = draw;
            if (!real) {
                await die.attempt();
                await wait(60);
                real = spends(one, vault.moves());
                vault.renew();
            }
            if (real) {
                await card;
                await reallyPull({ die, vault, title, open, done: draw ? 1 : 2 });
                return;
            }
        }
        await askDie({ die, first, hold, title, open, stop, card, owner, dice: () => diceNear(root, die.find() || target) });
    }
    finally {
        hold.off();
    }
}
function reload(root) {
    const frame = root.ownerDocument.defaultView?.frameElement;
    if (!frame?.closest('#chat'))
        return false;
    const [home, next] = [frame.parentNode, frame.nextSibling];
    frame.remove();
    home.insertBefore(frame, next);
    return true;
}
async function askDie({ die, first, hold, title, open, stop, card, owner, dice }) {
    let picker = null;
    const look = fields => {
        const name = title || (fields.length === 1 ? fields[0].name : '') || sxT("o1Kpp7oV");
        if (picker)
            picker.name(name);
        else
            picker = open(name);
        picker.look(sxT("zeJKkY0zNUUXjfORHlhcb4"));
    };
    if (die.pace === 'slow' || die.pace === 'soon')
        look([]);
    await card;
    const known = await learnDie(die, first, { stop: () => stop() || hold.caught() || !!picker?.closed, dice, onKnown: look });
    if (known?.spends) {
        picker?.close();
        await reallyPull({ die, vault: openVault(), title, open, done: 3 });
        return;
    }
    if (!known || stop())
        return;
    const [only] = known.fields;
    const many = known.fields.length === 1 && only.kind === 'many';
    const note = many ? (sxT("rHdrIGOgwe4") + String(only.few === only.most ? only.most : ("" + String(only.few) + sxT("lE7") + String(only.most))) + sxT("k_fA57l29LJX3MBVU4XCED1U")) : known.fields.length > 1 ? sxT("ooCWMZ-6bo_AhI") : '';
    if (owner?.kind === 'field')
        only.values = only.seen.slice(0, 30);
    for (let bad = '';;) {
        const answer = await picker.ask({ fields: known.fields, now: known.was, note, bad });
        if (!answer) {
            await known.back();
            return;
        }
        if (answer.usual) {
            die.find()?.click();
            return;
        }
        if (owner?.kind === 'field') {
            write(owner.node, String(answer.wishes[0][1]));
            return;
        }
        const work = picker.work(sxT("SJA7nf3bQFC"));
        const result = await known.reach(answer.wishes, { signal: work.signal, onCount: work.count });
        if (result.ok || picker.closed)
            return;
        bad = result.why === 'stopped' ? '' : result.why === 'gone' ? sxT("m4iZGlm95XAHp-ntEI4lFJru870F_4") : (sxT("rFkBEVla") + String(result.n) + sxT("srvMBKheFg_KNTTC8aG") + String(say(answer.wishes)) + sxT("PFuU8I") + String(known.steered ? sxT("7NvIJm2-tDCVPjXK") : AGAIN));
    }
}
async function askDraw({ die, hold, vault, title, open, stop, draw, lag, revive, luck }) {
    let picker = draw ? open(title || sxT("o1Kpp7oV")) : null;
    picker?.look(sxT("v2oHYRhSZaNIzpNXojG"));
    const known = await learnDraw({ die, hold, vault, call: await hold.next(0), lag, stop: () => stop() || !!picker?.closed });
    if (!known)
        return;
    if (known.stuck) {
        picker?.close();
        toast('warning', ("" + String(revive() ? sxT("YnMMOwqHCMIDVOWgc_cyK90sOfEzfwwJcaxuq1T3z3KQtrH7v72xYAfK3rI") : sxT("YnMMOwqHCMIDVOWgc_cyK90sOfEzfwwJcawhT7__gpg4vCl7qHXc5_vp3rI")) + sxT("9K8U6Ltt45shGe7axKpEUsDQ-KqOvKuvHdpPCZXXbna")));
        return;
    }
    if (known.told) {
        if (draw && luck)
            await tellAi(known.told, picker);
        else
            known.told.go();
        return;
    }
    picker ??= open(title || sxT("o1Kpp7oV"));
    const note = (sxT("MmqpORdk7HVQD3k_") + String(known.many ? ("" + String(known.count ? ("" + String(known.count) + sxT("v_6QP4")) : sxT("hFiQESBi")) + sxT("KCA0BjQN9DLfSYRiTqm")) : sxT("UpEY2UqZaXDh7Ap_plhxBI")) + String(known.fields.length > 1 ? sxT("ixERLF_O6nnF4Fsi") : ''));
    for (let bad = '';;) {
        const answer = await picker.ask({ fields: known.fields, note, bad, usual: sxT("M1GYfGYtD-CFlI"), go: sxT("tS938NupbCI") });
        if (!answer)
            return;
        if (answer.usual) {
            hold.off();
            (await die.ready())?.click();
            return;
        }
        const work = picker.work(sxT("SJA7nf3bQFC"));
        vault.renew();
        const result = await known.reach(answer.wishes, { signal: work.signal, onCount: work.count });
        if (result.ok || picker.closed)
            return;
        bad = result.why === 'stopped' ? '' : result.why === 'limit' ? (sxT("6X8BEVla") + String(result.n) + sxT("afXYutFKak48KbZK") + String(say(answer.wishes)) + sxT("1FfnxuRRBLVM6jdSFXIhY_Dl") + String(known.steered ? sxT("gvlOdlVzRX_TsFtwYqWg0Onuj3LF_4") : AGAIN)) : sxT("rlyrfvC2briLBsVNysCD9I9_LJ5Od8YdJO-wB7HjIBvcx2kG");
    }
}
async function tellAi(told, picker) {
    const ranks = ranksOf();
    const answer = await picker.ask({ fields: ranks.length ? [{ kind: 'any', name: sxT("mHBLVy"), values: ranks }] : [], own: sxT("vfKRmFc3O-2GvJtn7fKdOyq0aR4"), note: sxT("o0mYVU12jDYO1lOaT08zEDLFljZXW3UuXXr9ln0ZzVazGFqCByfio4"), usual: sxT("M1GYfGYtD-CFlI"), go: sxT("tS9JWSupoBk") });
    if (!answer) {
        await told.cancel();
        return;
    }
    const picks = answer.wishes.flatMap(([, want]) => want.any);
    const words = [picks.length > 1 ? (sxT("NOUh86lkrAC4qw") + String(picks.join(sxT("4qk"))) + sxT("HQj7NXT1")) : picks[0], answer.own].filter(Boolean).join(' · ');
    if (words && !told.add((sxT("2bvrA_cpnE36PiZ7X_d5oIbBPZw") + String(words) + sxT("jIfLDJQn8fPWq3Wu3h9z3ioAsiLfOPp6"))))
        toast('warning', sxT("hDB26SUTcHxZyYZy6rgIa1wMm2kNqWAvxOCs25-Q5C5Ox2kG"));
    told.go();
}
async function reallyPull({ die, vault, title, open, done, list = null }) {
    const picker = open(title || list?.name || sxT("o1Kpp7oV"));
    const ranks = list?.values || ranksOf();
    const fields = ranks.length ? [{ kind: list ? 'one' : 'any', name: list ? '' : sxT("mHBLVy"), values: ranks }] : [];
    for (let bad = '';;) {
        const answer = await picker.ask({ fields, bad, own: list ? '' : ranks.length ? sxT("KfEsSyVMR-1lrpJnJvSXL7ryXYw") : sxT("vQd9Bk3Xu7OuT9dQ3T6pYZMU"), usual: done ? sxT("HAvjDEBi") : sxT("M1GYfGYtD-CFlI"), go: sxT("1SYyJt2y3k-8DMTe"), note: done ? (sxT("mmW4zDRugTx1zj0t6MTjJfFM1C6004HWu0dUb4i9LsUIk4") + String(done) + sxT("v_ucBw")) : sxT("s0wrZoRuMLRod5B2kyjxYUZv") });
        if (!answer)
            return;
        if (answer.usual) {
            if (!done)
                die.find()?.click();
            return;
        }
        const work = picker.work(sxT("SJA7nfzaQFC"));
        const words = [...answer.wishes.flatMap(([, want]) => (want?.has ? want.has.map(word => [word]) : [want.any || [want]])), ...(answer.own ? [[answer.own]] : [])];
        const at = list ? list.values.indexOf(words[0]?.[0]) : -1;
        const result = await pullUntil({ die, vault, words, guess: at < 0 ? null : (at + 0.5) / list.values.length, signal: work.signal, onCount: work.count });
        done += result.n;
        if (result.ok) {
            toast('success', (sxT("PzUBEVla") + String(result.n) + sxT("afXRlLGuTYj9D3ZK") + String(result.got.join(' · ')) + sxT("Xqk")));
            return;
        }
        if (picker.closed)
            return;
        bad = result.why === 'stopped' ? '' : result.why === 'ai' ? (sxT("QhyxD1F0JovrMO1hupWLFB3ubMtFAtIzTHBHjHaDPcsqFb9wIUpIK53-KVwytPme") + String(result.n) + sxT("P6PpEaM2yA122LrQ8VhZO4")) : result.why === 'gone' ? (sxT("PzUBEVla") + String(result.n) + sxT("f_QNSVad2Dyh1HM3U3fNK-167K4WDA3wgnlUJdHzKbj2FQ0cnS5gA4")) : (sxT("PzUBEVla") + String(result.n) + sxT("afXRlJFKak48KbZK") + String(words.map(group => group.join(sxT("4qk"))).join(' · ')) + sxT("PFuU8I"));
    }
}
export { pickInstead };
