import { sxT } from "../textTable.js?v=0.63.0";
const GRAM = 4;
const KEEP = 160;
const ALIKE = 0.8;
const MIN_CHARS = 60;
const MAX_PERSONAS = 400;
const MAX_PAIRS = 12;
const MAX_CHARS = 12000;
const squeeze = text => String(text || '').replace(new RegExp(sxT("a_wWQHzgmQhPoT4_vtqgp-s0VxysM4Z6JhSrLI45ROv6kcvG2ncu_SLFYLZCqe3VOft4_YyvXiwjCXrtudRrzMtFF-2keNRjocuerMDjRWWs-afjDUU"), "g"), '');
function print(text) {
    const size = Math.max(0, text.length - GRAM + 1);
    const hashes = new Uint32Array(size);
    for (let at = 0; at < size; at += 1) {
        let hash = 2166136261;
        for (let step = 0; step < GRAM; step += 1)
            hash = Math.imul(hash ^ text.charCodeAt(at + step), 16777619);
        hashes[at] = hash >>> 0;
    }
    hashes.sort();
    const kept = [];
    for (let at = 0; at < size && kept.length < KEEP; at += 1)
        if (!at || hashes[at] !== hashes[at - 1])
            kept.push(hashes[at]);
    return kept;
}
function alike(a, b) {
    let i = 0;
    let j = 0;
    let both = 0;
    let seen = 0;
    for (; seen < KEEP && (i < a.length || j < b.length); seen += 1) {
        if (j >= b.length || (i < a.length && a[i] < b[j]))
            i += 1;
        else if (i >= a.length || b[j] < a[i])
            j += 1;
        else {
            both += 1;
            i += 1;
            j += 1;
        }
    }
    return seen ? both / seen : 0;
}
function likeness(a, b) {
    const [first, second] = [a, b].map(text => print(squeeze(String(text || '').slice(0, MAX_CHARS * 2)).slice(0, MAX_CHARS)));
    return alike(first, second);
}
const lineOf = raw => raw.replace(/^[\s#>*\-•·+]+/, '').replace(/\*\*|__/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').trim();
const linesOf = text => String(text || '').split('\n').map(lineOf).filter(Boolean);
function describeDiff(a, b) {
    const linesA = linesOf(a);
    const linesB = linesOf(b);
    const inA = new Set(linesA);
    const inB = new Set(linesB);
    const onlyA = linesA.filter(line => !inB.has(line));
    const onlyB = linesB.filter(line => !inA.has(line));
    if (!onlyA.length && !onlyB.length)
        return { onlyA, onlyB, summary: sxT("hOeNF153Z67Bqw") };
    const field = line => { const at = line.search(new RegExp(sxT("xcL_r9wDAS4"), "")); return at > 0 && at <= 12 ? [line.slice(0, at).replace(/\s/g, ''), line.slice(at + 1).trim()] : null; };
    const fieldsA = onlyA.map(field);
    const fieldsB = new Map(onlyB.map(field).filter(Boolean));
    if (onlyA.length === onlyB.length && onlyA.length <= 3 && fieldsA.every(item => item && fieldsB.has(item[0]))) {
        const short = value => value.split(new RegExp(sxT("0BfnxLazN5bnE6XncQ3Z8hNg"), ""))[0].trim().slice(0, 14);
        const summary = fieldsA.length === 1
            ? (sxT("_hOwXy") + String(fieldsA[0][0]) + sxT("sE7") + String(short(fieldsA[0][1])) + " / " + String(short(fieldsB.get(fieldsA[0][0]))) + sxT("cM_DJ1_dUeYb5rXK")) : (sxT("_hOwXy") + String(fieldsA.map(item => item[0]).join(sxT("4qk"))) + sxT("cM_DJ1_dUeYb5rXK"));
        return { onlyA, onlyB, summary };
    }
    return { onlyA, onlyB, summary: (sxT("sGTuaI") + String(Math.max(onlyA.length, onlyB.length)) + sxT("apJIfCXyHTJf56ZRBorXFq6umL_F_4")) };
}
function findTwins(personas) {
    const items = personas.slice(0, MAX_PERSONAS)
        .map(persona => ({ persona, text: squeeze(String(persona.description || '').slice(0, MAX_CHARS * 2)).slice(0, MAX_CHARS) }))
        .filter(item => item.text.length >= MIN_CHARS)
        .map(item => ({ ...item, print: print(item.text) }));
    const pairs = [];
    for (let i = 0; i < items.length; i += 1) {
        for (let j = i + 1; j < items.length; j += 1) {
            const [short, long] = items[i].text.length <= items[j].text.length ? [items[i], items[j]] : [items[j], items[i]];
            if (short.text.length < long.text.length * 0.7)
                continue;
            const score = alike(items[i].print, items[j].print);
            if (score >= ALIKE)
                pairs.push({ a: items[i].persona, b: items[j].persona, score });
        }
    }
    return pairs.sort((x, y) => y.score - x.score).slice(0, MAX_PAIRS)
        .map(pair => ({ ...pair, diff: describeDiff(pair.a.description, pair.b.description) }));
}
export { findTwins as f, likeness as l };
