import { sxT } from "../textTable.js?v=0.68.0";
import { q as splitSections, t as fieldValue, L as h, u as listPersonas } from "./idle.js?v=0.68.0";
import { e as getSettings, h as readUi, w as writeUi } from "./boot.js?v=0.68.0";
import { af as openRewriteSheet } from "./panel.js?v=0.68.0";
import { l as likeness } from "./twins.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./ball.js?v=0.68.0";
const NEED = 2;
const COMMON = 3;
const MAX_PEOPLE = 3;
const SAME_ONE = 0.3;
const MAX_CHARS = 30000;
const COMPOUND = [sxT("zQ2zK4"), sxT("SZxo24"), sxT("si90Tw"), sxT("SD13jI"), sxT("OG8PTw"), sxT("ES3dQ4"), sxT("3tsbty"), sxT("sHFRVw"), sxT("hPYgTw"), sxT("3Yypzy"), sxT("SZwfXw"), sxT("OYwbTw"), sxT("XS9Pzy"), sxT("PYkOPw"), sxT("cZhgTw"), sxT("hJr2yy"), sxT("5pliTw"), sxT("5tDLzw"), sxT("u0IHVw"), sxT("yQbjVy"), sxT("eGRB4w"), sxT("SPQ7P4"), sxT("MPvrNy"), sxT("QtYuXI"), sxT("SZx7N4"), sxT("hspLKy"), sxT("XS3xyI"), sxT("8YwLTI")];
const CJK_NAME = /^[\u4e00-\u9fff]{2,4}$/;
const plainName = value => String(value || '').replace(/\*\*/g, '').split(new RegExp(sxT("tC-8NogbA3iukT40ekzkPR9QW7-jRU78DxnY-wXh-x4LhTrZpHv"), ""))[0].trim();
function nameParts(name) {
    if (!CJK_NAME.test(name))
        return { surname: '', given: '' };
    const two = COMPOUND.includes(name.slice(0, 2)) && name.length > 2;
    return { surname: name.slice(0, two ? 2 : 1), given: name.slice(two ? 2 : 1) };
}
const COLORS = [[sxT("mY4"), new RegExp(sxT("qFcFn8gOwceV-Yn3CoUOXqjVfwNt2FGBjdqLGkozRxf"), "")], [sxT("plAXt4"), new RegExp(sxT("xTPsCQq3UbLZmAX2R5xP1_1R4JVDBEKBFDGXqwqM"), "")], [sxT("mYU"), new RegExp(sxT("41IzQJdVyEUKZdNLi-qcRj8GjzG"), "")], [sxT("wl8CY4"), new RegExp(sxT("91j_1ndV76OT4uNLJBvfir8Gn1a"), "")], [sxT("j78"), new RegExp(sxT("jfoIfXYc_HYL5BNLPCg2rHq0-Fa"), "")], [sxT("Cbk"), new RegExp(sxT("Cbk"), "")], [sxT("VNG"), new RegExp(sxT("VNG"), "")], [sxT("N3v"), new RegExp(sxT("N3v"), "")], [sxT("WrQ"), new RegExp(sxT("WrQ"), "")], [sxT("534"), new RegExp(sxT("lfAmdw6X"), "")]];
const HAIR_STYLES = [[sxT("iLqjdHO37W7"), new RegExp(sxT("CBhYRkq3y7SZQcX2251NBB1Rib2ZPEXAAcpAbyDa"), "")], [sxT("wVIlmI"), new RegExp(sxT("Y3OpbgVbpXbH84C0DyyeH99QFBJgqShg3LILjk6qy4T4AjAd729"), "")], [sxT("5nq-4w"), new RegExp(sxT("gdPEiHs_5A6GrikucA4OFLfwP32h9w"), "")], [sxT("JYO-4w"), new RegExp(sxT("bQXkOhtOVJFOsX06X9xeM5zyzbTDZ3xO7P1AphxrANmIaFp_"), "")], [sxT("CTAVYNsW"), new RegExp(sxT("CTAVYNsW"), "")], [sxT("ZpL4XI"), new RegExp(sxT("ZpL4XI"), "")], [sxT("UoNwS2Np"), new RegExp(sxT("UoNwS2Np"), "")], [sxT("1u21EjNs"), new RegExp(sxT("1u21EjNs"), "")], [sxT("Z5Y9QDdQ"), new RegExp(sxT("Z5Y9QDdQ"), "")], [sxT("uoc9QDdQ"), new RegExp(sxT("uoc9QDdQ"), "")], [sxT("sWvpB5ph"), new RegExp(sxT("sWvpB5ph"), "")]];
const EYES = [[sxT("Rv3Q2W6L"), new RegExp(sxT("znz_Qw"), "")], [sxT("mCjbAo6L"), new RegExp(sxT("0X-di7BHq1jUOw"), "")], [sxT("mCjVK26L"), new RegExp(sxT("8p6qY4"), "")], [sxT("8pcvm4"), new RegExp(sxT("RvsfytdVLCNwX_NLcwg_J38G6xf"), "")], [sxT("10Avm4"), new RegExp(sxT("0fQqztdVzdvE__NL5Aqx938GDvU"), "")], [sxT("Ztgvm4"), new RegExp(sxT("CmBBjMu0eAT7NoRRrHzDgh5_LhMo6QMC"), "")], [sxT("BtHvm4"), new RegExp(sxT("N3v"), "")], [sxT("yghvm4"), new RegExp(sxT("mYU"), "")], [sxT("7hMvm4"), new RegExp(sxT("SROqh9BHSoCMey"), "")], [sxT("fJgvm4"), new RegExp(sxT("Gj4"), "")], [sxT("pzq6mo6L"), new RegExp(sxT("cxZEPJ6SagpyUNhzL59"), "")]];
const SPOTS = [[sxT("NGY5gHExD2U"), new RegExp(sxT("zHTuzPazPxPkzyxWVxKgGJ8Q5aUF-xd4ZDl0Hvcsz7VM3w"), "")], [sxT("0WY8k3_i"), new RegExp(sxT("o49SJhs_35ci5iku6B50RsfwVJIQRy"), "")], [sxT("3udAZBKh"), new RegExp(sxT("3YCI1FsRhba1rfIiOlDhPM0Fswd4K4vuGMy2Gu37yjjedPAO-yaBf4"), "")], [sxT("e-zUpr_i"), new RegExp(sxT("kylPfaBHmcu4Hw"), "")], [sxT("GTIIQj_i"), new RegExp(sxT("7gQL24"), "")], [sxT("9MDEV3_i"), new RegExp(sxT("wqidhHs_g_RbyikucAXtnLfwj8CPaI"), "")], [sxT("F118k3_i"), new RegExp(sxT("rv5vnZMY_jdSrTxZAIddLdBWZgxeiu70B58"), "")], [sxT("LQLmP4"), new RegExp(sxT("D0AunB4eq0fg9kgW0nWbAuLRsyGAM51oSQ7-Py6NTlLKToEr-3t-KjaPSaHISRNP4jsPbhWPbM7"), "")], [sxT("VDumP4"), new RegExp(sxT("DRhVdhs_GM2lrikuI54wFLfwZQJMo4"), "")], [sxT("8DimP4"), new RegExp(sxT("jz3CdYs_VBgUDekuwoOeu0fw3G82fI"), "")], [sxT("VM2oBr_i"), new RegExp(sxT("D2VqAndVGudc5dNLrR12rWbmufG"), "")]];
const SCENTS = [sxT("hnsQmw"), sxT("_lP4zw"), sxT("Iaw"), sxT("_-YXDko1"), sxT("yGX0B4"), sxT("oGmAm4"), sxT("dtxBtI"), sxT("7k5dTw"), sxT("s0wVmw"), sxT("mPAB4y"), sxT("vl04XI"), sxT("nYhVzw"), sxT("h84DKI"), sxT("h8TLzw"), sxT("3DYtmw"), sxT("lS0Lzw"), sxT("0Gfg2y"), sxT("znz_Qw"), sxT("Mg9g2y"), sxT("WgZVmw"), sxT("9JrfDy"), sxT("F0CUt4"), sxT("FFXHvuup"), sxT("cswg2y"), sxT("hLlVmw"), sxT("a8UAm4"), sxT("8Z8Am4"), sxT("wlXVmw"), sxT("KDbFjy"), sxT("JQndt4"), sxT("1tcVmw"), sxT("-JPlKw"), sxT("w6IpBU01"), sxT("yX0vA8_1"), sxT("Uk4oB4"), sxT("QGmAm4"), sxT("WfXcKWLr"), sxT("_EfOQz2g"), sxT("dZUg2y"), sxT("Jhkg2y"), sxT("VdzVAvKz"), sxT("WgIyAy"), sxT("TBPkSqKl")];
const WARES = [[sxT("cPYdTw"), new RegExp(sxT("hHf"), "")], [sxT("LQb4KI"), new RegExp(sxT("6HvvY1IzjUkN_lI-Om8NTI"), "")], [sxT("igE4KI"), new RegExp(sxT("96Azu7BHmBjf8I"), "")], [sxT("QsCVKI"), new RegExp(sxT("pZ-kAXu0uy5atTRRML-nFY5_1a4sZ-kD"), "")], [sxT("48Lpvw"), new RegExp(sxT("YZAjDXIzG-XHplI-k3FLqy"), "")], [sxT("BJ-dTw"), new RegExp(sxT("NjQ"), "")], [sxT("yHo8X4"), new RegExp(sxT("yHo8X4"), "")], [sxT("7kcLDI"), new RegExp(sxT("7kcLDI"), "")], [sxT("LQlLDI"), new RegExp(sxT("G23hJ7BHM1R9-w"), "")], [sxT("mdvqkMiD"), new RegExp(sxT("4JpthwLXMdKHp1dB"), "")], [sxT("mPz3KI"), new RegExp(sxT("mPz3KI"), "")], [sxT("YpXWKy"), new RegExp(sxT("YpXWKy"), "")]];
const STUFF = [[sxT("EZG"), new RegExp(sxT("EZG"), "")], [sxT("Wrm"), new RegExp(sxT("gkh8SJEtIFU"), "")], [sxT("mYU"), new RegExp(sxT("mYU"), "")], [sxT("Na9"), new RegExp(sxT("W6Hmd6L_"), "")], [sxT("VnOuQw"), new RegExp(sxT("VnOuQw"), "")], [sxT("HjI"), new RegExp(sxT("HjI"), "")], [sxT("VhG"), new RegExp(sxT("VhG"), "")], [sxT("fJ3zY4"), new RegExp(sxT("fJ3zY4"), "")]];
const FACE_WORDS = [[sxT("lLPgQ4"), new RegExp(sxT("lLPgQ4"), "")], [sxT("wl8MN4"), new RegExp(sxT("dFed39BHCFsFL4"), "")], [sxT("mV7-zy"), new RegExp(sxT("mV7-zy"), "")]];
const JOB_NOISE = new RegExp(sxT("vgcVKvYbBnIdHY0TqZxL3cnCW5CIaCUzyWi2RgOymeFgIIoEMxSmOQkcKpHrImLQUF3jty1UPZQtOuZNjZmz9GdZbmD0AniDU5lUi2o0KTdvwajvXd4tbcHCETyCIrGQhyYkCDU0BmhzceDi-xzH9sEmDLqiUpMPwKt-a0unP_ip55mH2fvq6CLZ1D7hS5KVAPBXy4"), "");
const pick = (list, text) => list.find(([, rule]) => rule.test(text))?.[0] || '';
const sentences = text => String(text || '').replace(/\*\*/g, '').split(new RegExp(sxT("Nt8dT6Jq3DRii-vuaQU3_mfwW4c224"), "")).map(line => line.trim()).filter(Boolean);
const HAIR = new RegExp(sxT("1CLDdB1PpZun_zuikBbCy1yeoCaQbtIb9c9muJcQjXc_4j_fV78k3KlJ2slaFp0eShxLd-aMzCJbvDh-F8ExVPd6hTQWKiUhijulH5x9TF7qfFTGl5zZGIzdOFRXdQPzQ1EuYkqUMQWNwgc6ayvzjP7ocSn64bT2ubaMlmMhMjgUhfwfz0NBB7BipBIy4j_Mq7AevJx8IxrM0wZgGb4"), "");
function hairOf(lines) {
    const about = lines.filter(line => HAIR.test(line));
    let color = '';
    for (const line of about) {
        const near = line.match(new RegExp(sxT("d-a_QgXfwJuIBW3HX52Rnw9cHx__QIhmY1z_p64ADOpVKsOhOdMgmXdNjqc_n6_RSdux3LSYyJW69b-1Oq1vppqFEltljuvlQ-Ggv1KHaGbta40sFdwX2_6DMmcJusryVBxs3JqZTXnaFWtRpgDl0nWh"), "g")) || [];
        color = near.map(piece => pick(COLORS, piece)).find(Boolean) || '';
        if (color)
            break;
    }
    const styles = HAIR_STYLES.filter(([, rule]) => about.some(line => rule.test(line))).map(([name]) => name);
    return { color, styles };
}
function eyesOf(lines) {
    for (const line of lines) {
        for (const piece of line.match(new RegExp(sxT("inFT9ytNC5iz2l3Tu_V442h3Cgoib7iDq61Nw_oQwkJEg-UGVSMw0YGblrHsoAMla10GIox6zVzJNaLSEnkMDy-cMAdYggWXbAnLFy6KQEnbRRnXN3cbPglakyNswrouV-m2ZTg3lTiDQI"), "g")) || []) {
            const color = new RegExp(sxT("Am48cCKBqN67-FbZra1bX7obb6KLe8tFifYwmgFhuU1CHWp6PWyuiWYaUInELI"), "").test(piece) ? '' : pick(EYES, piece);
            if (color)
                return color;
        }
    }
    return '';
}
function marksOf(lines) {
    const found = new Set();
    for (const line of lines) {
        for (const match of line.matchAll(new RegExp(sxT("WWwnyS2o2-6SzgYg2ydw3adKCjZMxIoR-nb8Lg4-7nUaBdvcxYZNyASgbM-OlVcezDvZVBpLX2ABGEO7J8f"), "g"))) {
            const what = match[2] === sxT("k3f") ? sxT("k3f") : match[2] === sxT("VLCBDw") ? sxT("VLCBDw") : sxT("nbf");
            const where = pick(SPOTS, match[1] + (match[2] === sxT("k3f") && new RegExp(sxT("_8diaI"), "").test(match[1]) ? sxT("_8F6ty") : '')) || pick(SPOTS, match[3]);
            if (where)
                found.add(("" + String(where) + sxT("RbI") + String(what)));
        }
        for (const [name, rule] of FACE_WORDS)
            if (rule.test(line))
                found.add(name);
    }
    return found;
}
const scentOf = lines => new Set(lines.filter(line => new RegExp(sxT("GCna6cULJ7CCui0JAdG"), "").test(line)).flatMap(line => SCENTS.filter(name => line.includes(name))));
function waresOf(lines) {
    const found = new Set();
    for (const line of lines) {
        for (const [name, rule] of WARES) {
            const at = line.search(rule);
            if (at < 0)
                continue;
            const stuff = pick(STUFF, line.slice(Math.max(0, at - 5), at + 2));
            if (stuff || [sxT("7kcLDI"), sxT("mdvqkMiD"), sxT("mPz3KI")].includes(name))
                found.add(`${stuff === name.slice(0, 1) ? '' : stuff}${name}`);
        }
    }
    return found;
}
const known = new Map();
function traitsOfPersona({ id, name, description }) {
    const had = known.get(id);
    if (had && had.text === description && had.name === name)
        return had.traits;
    const traits = traitsOf(description, name);
    if (known.size > 400)
        known.clear();
    known.set(id, { text: description, name, traits });
    return traits;
}
function traitsOf(text, fallbackName = '') {
    const whole = String(text || '').slice(0, MAX_CHARS);
    const looks = splitSections(whole).filter(section => new RegExp(sxT("XvtfiYMYJJeOj2xZjv1qIdBWRDqTOB70N1G"), "").test(section.title)).map(section => section.body).join('\n') || whole;
    const lines = sentences(looks);
    const name = plainName(fieldValue(whole, sxT("yYS1qI")) || fallbackName);
    const job = (fieldValue(whole, sxT("6zv2BUFSBqz4ulrX9Xw")) || fieldValue(whole, sxT("lDu9P4")) || fieldValue(whole, sxT("ds3XP4"))).replace(/\*\*/g, '').split(new RegExp(sxT("0BfnxLazN5bnE6XncQ3Z8hNg"), ""))[0].trim().slice(0, 20);
    return { name, ...nameParts(name), job, hair: hairOf(lines), eyes: eyesOf(lines), marks: marksOf(lines), scent: scentOf(lines), wares: waresOf(lines) };
}
function sameJob(a, b) {
    let best = '';
    for (let i = 0; i < a.length; i += 1) {
        for (let size = best.length + 1; i + size <= a.length; size += 1) {
            const piece = a.slice(i, i + size);
            if (!b.includes(piece))
                break;
            best = piece;
        }
    }
    const word = best.replace(/[^\u4e00-\u9fffA-Za-z]/g, '');
    if (JOB_NOISE.test(word))
        return '';
    return word.length >= 3 || (word.length === 2 && a.endsWith(word) && b.endsWith(word)) ? word : '';
}
function sharedPoints(a, b) {
    const points = [];
    const add = (kind, say, mine, keys) => points.push({ kind, say, mine, keys: keys.map(([key, short]) => ({ key: `${kind}:${key}`, short })) });
    if (a.surname && a.surname === b.surname)
        add('surname', (sxT("Zg6FTy") + String(a.surname)), a.surname, [[a.surname, (sxT("mgC") + String(a.surname))]]);
    const char = [...a.given].find(one => b.given.includes(one));
    if (char)
        add('given', (sxT("cpolhinyXV1HUjZK") + String(char) + sxT("Xqk")), char, [[char, (sxT("pOE9F5vSmEk4qw") + String(char) + sxT("Xqk"))]]);
    const job = sameJob(a.job, b.job);
    if (job) {
        const tail = job.slice(-2);
        const word = a.job.endsWith(tail) && b.job.endsWith(tail) ? tail : job;
        add('job', a.job === b.job ? (sxT("ZguOz4") + String(a.job)) : (sxT("A9XiuQWU5SYk1bG_") + String(a.job) + " / " + String(b.job) + sxT("Tz7")), a.job, [[word, (sxT("ZxDoEVe2") + String(word))]]);
    }
    const styles = a.hair.styles.filter(style => b.hair.styles.includes(style));
    if (a.hair.color && a.hair.color === b.hair.color && (a.hair.color !== sxT("mY4") || styles.length >= 2 || styles.includes(sxT("CTAVYNsW")))) {
        const look = [styles.includes(sxT("CTAVYNsW")) ? '' : ("" + String(a.hair.color) + sxT("CSy")), ...styles].filter(Boolean).join(sxT("4qk"));
        add('hair', (sxT("QeKjdGB0xC8") + String(look)), look, [[a.hair.color === sxT("mY4") ? styles.join('') : a.hair.color, (sxT("3uOJSge2") + String(a.hair.color === sxT("mY4") ? look : ("" + String(a.hair.color) + sxT("CSy"))))]]);
    }
    if (a.eyes && a.eyes === b.eyes)
        add('eyes', (sxT("NGY5gGB0xC8") + String(a.eyes)), a.eyes, [[a.eyes, (sxT("gCHx1ge2") + String(a.eyes))]]);
    for (const mark of a.marks)
        if (b.marks.has(mark))
            add('mark', (sxT("ZguVzw") + String(mark)), mark, [[mark, (sxT("T79") + String(mark))]]);
    const notes = [...a.scent].filter(note => b.scent.has(note));
    if (notes.length) {
        const few = notes.length >= 2 || Math.min(a.scent.size, b.scent.size) === 1;
        add('scent', few ? (sxT("-lddnkB0iUC") + String(notes.slice(0, 3).join(sxT("4qk"))) + sxT("tC-ZZwJ7")) : '', notes.slice(0, 3).join(sxT("4qk")), notes.map(note => [note, (sxT("TMBTEj21") + String(note) + sxT("CgG"))]));
    }
    for (const ware of a.wares)
        if (b.wares.has(ware))
            add('ware', (sxT("ZguNv4") + String(ware)), ware, [[ware, (sxT("zay") + String(ware))]]);
    return points;
}
function findClashes(text, personas) {
    const mine = traitsOf(text);
    const best = new Map();
    for (const persona of personas) {
        const description = String(persona.description || '');
        if (description.trim().length < 40)
            continue;
        const theirs = traitsOfPersona({ id: persona.id, name: persona.name, description });
        const sameName = !!mine.name && mine.name.length > 1 && [theirs.name, plainName(persona.name)].includes(mine.name);
        if (sameName && likeness(text, description) >= SAME_ONE)
            continue;
        const points = sharedPoints(mine, theirs);
        const name = persona.name || theirs.name || sxT("WEHjZbW4");
        const said = points.filter(point => point.say && !(sameName && ['surname', 'given'].includes(point.kind)));
        const key = plainName(theirs.name || name);
        const had = best.get(key);
        if (!had || said.length > had.said.length)
            best.set(key, { id: persona.id, name, sameName, points, said });
    }
    const everyone = [...best.values()];
    const counts = new Map();
    for (const { points } of everyone) {
        for (const { kind, mine: value, keys } of points) {
            for (const { key, short } of keys)
                counts.set(key, { kind, short, mine: kind === 'scent' ? key.slice(key.indexOf(':') + 1) : value, count: (counts.get(key)?.count || 0) + 1 });
        }
    }
    const people = everyone.filter(item => item.sameName || item.said.length >= NEED)
        .sort((a, b) => Number(b.sameName) - Number(a.sameName) || b.said.length - a.said.length).slice(0, MAX_PEOPLE)
        .map(({ id, name, sameName, said }) => ({ id, name, sameName, points: said }));
    const common = [...counts.values()].filter(item => item.count >= COMMON).sort((a, b) => b.count - a.count).slice(0, MAX_PEOPLE);
    if (!people.length && !common.length)
        return null;
    const list = [];
    const want = (kind, value) => {
        if (!list.some(item => item.kind === kind && (item.mine === value || (kind === 'scent' && item.mine.includes(value)))))
            list.push({ kind, mine: value });
    };
    if (people.some(item => item.sameName))
        want('name', mine.name);
    for (const item of [...people.flatMap(one => one.points), ...common])
        want(item.kind, item.mine);
    return { people, common, list };
}
const KIND_NAMES = { job: sxT("lDu9P4"), hair: sxT("tZp-4w"), eyes: sxT("NGY5gdNd7TQ"), mark: sxT("4zQWBmXmPbV9XDns0W9"), scent: sxT("wUapGH-6eujcnw"), ware: sxT("0LvAJmnapF8") };
function swapRequest({ list }) {
    const names = list.filter(item => ['name', 'surname', 'given'].includes(item.kind));
    const rest = list.filter(item => !names.includes(item));
    const lines = [];
    if (names.length) {
        const surname = names.find(item => item.kind === 'surname');
        const given = names.find(item => item.kind === 'given');
        lines.push((sxT("Zdfrf9OJJjrQTMoN45FxYUln") + String([surname ? (sxT("Pe3FTy") + String(surname.mine)) : '', given ? (sxT("HABdpjg9") + String(given.mine) + sxT("PFcnTw")) : ''].filter(Boolean).map(text => (sxT("X67") + String(text))).join(''))));
    }
    for (const item of rest)
        lines.push(("- " + String(KIND_NAMES[item.kind]) + sxT("PIGa03JRxC8") + String(item.mine) + sxT("Tz7")));
    return (sxT("o0VYmigkp3xy5JEQK3S8V5f0IXGvKPARE4gyonIN2rjiR8dgGe59yy") + String(lines.join('\n')) + sxT("4o_JDJrRYNuJpu2J0OTI_knGqcNPRPFavip8CTLLjd1sj9TQFxJA7sY5"));
}
const MAX_POINTS = 4;
const SKIP = 'clashSkip';
let ignored = '';
const worth = job => getSettings().clash?.on !== false && job.status !== 'running' && job.target === 'user' && job.startedAt > 0
    && !job.task && !job.revising && !!String(job.output || '').trim() && ignored !== job.output && readUi(SKIP) !== job.startedAt;
function personLine({ name, sameName, points }) {
    const said = [...(sameName ? [sxT("PZB1qI")] : []), ...points.map(point => point.say)];
    const more = said.length > MAX_POINTS ? (sxT("10fb1X53e_Ifzw") + String(said.length) + sxT("v_uSTy")) : '';
    return h('li', null, h('b', { text: (sxT("XOk") + String(name) + sxT("Xqk")) }), `${said.slice(0, MAX_POINTS).join(sxT("X67"))}${more}`);
}
function clashCard(job, onSwap) {
    if (!worth(job))
        return null;
    const found = findClashes(job.output, listPersonas());
    if (!found)
        return null;
    const node = h('section', { class: 'sx-clash', attrs: { 'aria-label': sxT("f8a4p9jesznX2he9ujK5BI") } });
    const ignore = h('button', { type: 'button', class: 'sx-btn', text: sxT("HAvnyFiA"), on: { click: () => { ignored = job.output; writeUi(SKIP, job.startedAt); node.remove(); } } });
    const swap = h('button', {
        type: 'button', class: 'sx-btn', text: sxT("WWWSM_89BdIQh4"),
        on: { click: () => openRewriteSheet(onSwap, { value: swapRequest(found), rows: 8 }) },
    });
    node.append(h('p', { class: 'sx-clash-title', text: sxT("u-PvivggQXyZD-3v2yiIFi0husvnRI") }), h('ul', null, found.people.map(personLine), found.common.map(({ short, count }) => h('li', { text: ("" + String(short) + sxT("hXVqfcXbmEkfzw") + String(count) + sxT("v_uaP4")) }))), h('div', { class: 'sx-btn-row' }, ignore, swap));
    return node;
}
export { clashCard };
