import { readJson, writeJson, updateJson, report } from "./files.js?v=0.37.0";
function hash(text) {
    let value = 2166136261;
    for (let i = 0; i < text.length; i += 1)
        value = Math.imul(value ^ text.charCodeAt(i), 16777619);
    return (value >>> 0).toString(36);
}
export function slotOf(key) {
    const text = String(key);
    return /^[A-Za-z0-9_-]{1,60}$/.test(text) ? text : `h${hash(text)}`;
}
const sameMeta = (a, b) => Object.keys(b).every(name => name === 'at' || JSON.stringify(a[name]) === JSON.stringify(b[name]));
export function makeShelf(name, max) {
    let chain = Promise.resolve();
    const serial = task => {
        const run = chain.then(() => task());
        chain = run.then(() => { }, () => { });
        return run;
    };
    let known = null;
    const cell = slot => `${name}-${slot}`;
    const clean = value => (Array.isArray(value?.items) ? value.items.filter(item => item && typeof item.key === 'string' && typeof item.slot === 'string') : []);
    async function readIndex() {
        known = clean(await readJson(name));
        return known;
    }
    const put = (key, value, meta = {}) => serial(async () => {
        const slot = slotOf(key);
        if (!await writeJson(cell(slot), { key, value }))
            return false;
        const entry = { ...meta, key, slot, at: Number(meta.at) || Date.now() };
        if (known?.[0]?.key === key && sameMeta(known[0], entry))
            return true;
        let dropped = [];
        try {
            await updateJson(name, current => {
                const items = clean(current).filter(item => item.key !== key);
                items.push(entry);
                items.sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0));
                dropped = items.slice(max);
                known = items.slice(0, max);
                return { v: 1, items: known };
            });
        }
        catch (error) {
            report(error);
            return false;
        }
        for (const item of dropped)
            if (item.slot !== slot)
                await writeJson(cell(item.slot), null);
        if (!known.some(item => item.key === key))
            await writeJson(cell(slot), null);
        return true;
    });
    const busy = new Map();
    function save(key, value, meta = {}) {
        let job = busy.get(key);
        if (job) {
            Object.assign(job, { value, meta, again: true });
            return job.done;
        }
        job = { value, meta, again: false, done: null };
        busy.set(key, job);
        job.done = (async () => {
            let ok = true;
            try {
                do {
                    job.again = false;
                    ok = await put(key, job.value, job.meta);
                } while (job.again);
            }
            finally {
                busy.delete(key);
            }
            return ok;
        })();
        return job.done;
    }
    return {
        list: () => serial(() => readIndex().then(items => items.map(item => ({ ...item })))),
        get: key => serial(async () => {
            const data = await readJson(cell(slotOf(key)));
            return data && data.key === key ? data.value : null;
        }),
        put,
        save,
        remove: key => serial(async () => {
            try {
                await updateJson(name, current => {
                    known = clean(current).filter(item => item.key !== key);
                    return { v: 1, items: known };
                });
            }
            catch (error) {
                report(error);
                return false;
            }
            return writeJson(cell(slotOf(key)), null);
        }),
        clear: () => serial(async () => {
            let items = known || [];
            try {
                items = await readIndex();
            }
            catch (error) {
                report(error);
            }
            for (const item of items)
                await writeJson(cell(item.slot), null);
            known = [];
            return writeJson(name, null);
        }),
    };
}
