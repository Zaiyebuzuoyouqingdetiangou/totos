import { sxT } from "../textTable.js?v=0.58.3";
export const EFFORTS = Object.freeze([
    ['', sxT("yIlIFzkmcGm9A347muNqJqxj7gOYhK3wdjy")], ['none', sxT("4vcqHsl6eRKZ3LauhVqm_VIwW4cN24")], ['minimal', sxT("jry5pDd05kEhb13Rj_-gkSH_9UXA6qdW")], ['low', sxT("6RyQ6bKSzKvvuhlzsgG")],
    ['medium', sxT("ZBYUfrTVnHNzc5dLZpVgr3UGi7f")], ['high', sxT("pa-od5vz-N2ORDm-IMWO64")], ['xhigh', sxT("wvf7NfuVvhY4c_iLkpVgr9mGhaf")], ['max', sxT("Ahhbk0wzNS1JRD9-RXWq64")],
]);
export const EXCLUDABLE = Object.freeze([
    ['temperature', sxT("BG98X4")], ['frequency_penalty', sxT("RDmM0n6LBzU")], ['presence_penalty', sxT("xeSv-n6LBzU")], ['top_p', 'Top P'],
    ['top_k', 'Top K'], ['seed', sxT("VnZdTw")], ['min_p', 'Min P'], ['top_a', 'Top A'], ['typical_p', 'Typical P'], ['repetition_penalty', sxT("DDonft6LBzU")],
]);
export const COMMON_EXCLUDED = Object.freeze(['temperature', 'frequency_penalty', 'presence_penalty', 'top_p']);
export const DEFAULT_PARAMS = Object.freeze({ effort: '', maxOutput: 0, temperature: '', excluded: [], extra: '' });
export const EXTRA_MAX_CHARS = 8192;
const HOST_EFFORT = Object.freeze({ none: 'min', minimal: 'min', low: 'low', medium: 'medium', high: 'high', xhigh: 'max', max: 'max' });
const KEYS = new Set(EFFORTS.map(([key]) => key).filter(Boolean));
const unit = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1;
const penalty = value => typeof value === 'number' && Number.isFinite(value) && value >= -2 && value <= 2;
const VALID = Object.freeze({
    reasoning_effort: value => typeof value === 'string' && KEYS.has(value),
    top_p: unit, min_p: unit, top_a: unit, typical_p: unit,
    top_k: value => Number.isSafeInteger(value) && value >= 0 && value <= 1000000,
    frequency_penalty: penalty, presence_penalty: penalty,
    repetition_penalty: value => typeof value === 'number' && Number.isFinite(value) && value > 0 && value <= 10,
    seed: value => Number.isSafeInteger(value),
    verbosity: value => typeof value === 'string' && ['low', 'medium', 'high'].includes(value),
});
export const EXTRA_KEYS = Object.freeze(Object.keys(VALID));
const fail = message => Object.assign(new Error(message), { params: true });
const CLASH = sxT("C8PR7M7rDj4H3z9mlDbHyS0XbAvRxWcL5eeLVh8k718pv7-OkMTY5LsuM5MaktqoEqvTFZ8efWtBE3A4T6QTrJpEBfXNmEx-DbWcSvIw5SEYs21etZO1CVCMU0Q");
export function effortClash(effort, extra) {
    return effort && extra?.reasoning_effort && extra.reasoning_effort !== effort ? CLASH : '';
}
export function readExtra(text) {
    const raw = String(text ?? '');
    if (raw.length > EXTRA_MAX_CHARS)
        throw fail((sxT("zyTviy5FV4jK1NDY2xkLqq6V5rSA24") + String(EXTRA_MAX_CHARS) + sxT("z-LBn23F8t4")));
    if (!raw.trim())
        return {};
    let input;
    try {
        input = JSON.parse(raw);
    }
    catch {
        throw fail(sxT("TE5tJRwebtLcW2ugO3zaF04TrQ-BayHAw5wxq5k_I6rSVaZP7LJ-s_T7HHrK_3m42ZcQQJ8_nw5S3b6GgcQzbdus"));
    }
    if (!input || typeof input !== 'object' || Array.isArray(input))
        throw fail(sxT("pHNg9OlqWntLabL_db6fP7VlLK4e6bWRTKlBUl7-dRlv4LNcOpCum7hJUVp5BIWKXyrIVYqLbWBaGUb7xHf"));
    const keys = Object.keys(input);
    if (keys.length > 12)
        throw fail(sxT("9NVO_GgjBBnZv7kkgddkk5P_VfXlZPLo"));
    const out = {};
    for (const key of keys.sort()) {
        if (!Object.hasOwn(VALID, key))
            throw fail((sxT("9NVO_GgjBBeVK3msfSaFi7uQ5GZlZPdo") + String(key) + sxT("plfn7ElkcMQfzw") + String(EXTRA_KEYS.join(sxT("4qk"))) + sxT("4Kk")));
        if (!VALID[key](input[key]))
            throw fail((sxT("z3JIJNo2IG9dqbZK") + String(key) + sxT("ximvat5ginIUWW8EHE2c02QDy7WzIvZogxCA04")));
        out[key] = input[key];
    }
    return out;
}
export function readParams(params = {}) {
    const own = { ...DEFAULT_PARAMS, ...(params || {}) };
    const effort = String(own.effort || '');
    if (effort && !KEYS.has(effort))
        throw fail(sxT("BLNzaiJjEhoTOEDjvn9J5vi8KteRLTMnLq49I1Shuaa9p7i01q2d2zv7kK3OuVjSXiYZsZoWaDQ"));
    const maxOutput = Number(own.maxOutput) || 0;
    if (maxOutput && (!Number.isInteger(maxOutput) || maxOutput < 256 || maxOutput > 131072))
        throw fail(sxT("x2pBhalDVe7xxTugh1wdmErm4Gd9aD06YAOfq_m_o8GHal7kYWW20SNFf9I5PoRbdZlNWFaoV1-RRD_uITTf__us"));
    let temperature = null;
    if (String(own.temperature ?? '').trim() !== '') {
        temperature = Number(own.temperature);
        if (!Number.isFinite(temperature) || temperature < 0 || temperature > 2)
            throw fail(sxT("fiNj2ZsRb1-BVW2bu-BspGRuYxtqyEkz4SigJKIj0BVwnGCOlV7V_62wMj92PrUi"));
    }
    const excluded = [...new Set(Array.isArray(own.excluded) ? own.excluded : [])].filter(key => EXCLUDABLE.some(([name]) => name === key)).sort();
    if (excluded.includes('temperature'))
        temperature = null;
    const extra = readExtra(own.extra);
    if (effortClash(effort, extra))
        throw fail(CLASH);
    if (effort)
        extra.reasoning_effort = effort;
    for (const key of excluded)
        delete extra[key];
    return { effort: extra.reasoning_effort || '', maxOutput, temperature, excluded, extra };
}
export function paramsInUse(parsed) {
    return Boolean(parsed && (parsed.effort || parsed.temperature !== null || parsed.excluded.length || Object.keys(parsed.extra).length));
}
function mergeBody(existing, ours) {
    const text = String(existing || '').trim();
    if (!text)
        return JSON.stringify(ours);
    if (text.startsWith('{')) {
        let parsed = null;
        try {
            parsed = JSON.parse(text);
        }
        catch {
            parsed = null;
        }
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed))
            return JSON.stringify({ ...parsed, ...ours });
    }
    else if (!/^[-[]/.test(text)) {
        const names = Object.keys(ours);
        const kept = text.split('\n').filter(line => !names.some(name => new RegExp(`^["']?${name}["']?\\s*:`).test(line)));
        return [...kept, ...names.map(name => `${name}: ${JSON.stringify(ours[name])}`)].join('\n');
    }
    throw fail(sxT("6K9iqQzJE2Hva-3uMMDeNBr5XapdA1Eg56DJCb3vqeNR-z0aAAHOolXZVo1zIMawhupptHdebAbW9OTKXq2pcQ5QL_psiWsXMA0pP9xle-FdB6XCMGoCk1CxSxPwTAmb6yBVW19LUxwxQTor-JXzjcWIBCziUvVhwX5LSfRanxlZkN-ay0V3zQ5r9W8"));
}
function mergeExclude(existing, keys) {
    const text = String(existing || '').trim();
    if (!text)
        return JSON.stringify(keys);
    if (text.startsWith('[')) {
        try {
            const list = JSON.parse(text);
            if (Array.isArray(list))
                return JSON.stringify([...new Set([...list, ...keys])]);
        }
        catch { }
    }
    else if (text.split('\n').every(line => !line.trim() || /^\s*-\s+\S/.test(line))) {
        return [text, ...keys.map(key => `- ${key}`)].join('\n');
    }
    throw fail(sxT("wjzO2l5LdUUX0894kEA6KzWOeU0Z8jFB9VT4SlswCnGIC0KCxeZWLtimWsC7HwUipVMyPAPsn6L-Li2pkZFB_Yt2z1LXhoHh4U1h09GD4yn8XlRGTLCandsPs2TOS6_LRDWTqC_c"));
}
export function paramFields(parsed, source, host = {}) {
    if (!parsed)
        return {};
    const out = {};
    if (parsed.temperature !== null)
        out.temperature = parsed.temperature;
    if (source === 'custom') {
        if (Object.keys(parsed.extra).length)
            out.custom_include_body = mergeBody(host.body, parsed.extra);
        if (parsed.excluded.length)
            out.custom_exclude_body = mergeExclude(host.exclude, parsed.excluded);
        return out;
    }
    const others = Object.keys(parsed.extra).filter(key => key !== 'reasoning_effort');
    if (others.length || parsed.excluded.length) {
        throw fail(sxT("z0Pzx-HOsx27NW0fvZgd_TQNtOCyCf6IGJiZchmKIl2lAsDuSSVzzNlvAYYcuIowwOm58mwMNhTxv7a2rDOgUqAb1Vb1I8gNPz7CsKQGQ2ObYvK0X4_y2KBAemN-dQeP0lV_HX0U5b66ho96Djw2GjVXsmWtK0FK4gOYkXGWFizEJ187F5dhSy"));
    }
    if (parsed.effort)
        out.reasoning_effort = HOST_EFFORT[parsed.effort];
    return out;
}
