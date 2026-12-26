import { sxT } from "../textTable.js?v=0.67.2";
import { g as getContext } from "./boot.js?v=0.67.2";
import { aZ as labelOf, a_ as diceIn, a$ as leavesOf, aL as commitLabel } from "./chat.js?v=0.67.2";
import { state, notify } from "./job2.js?v=0.67.2";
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
export { pressUntil as p, roll as r, watchAi as w };
