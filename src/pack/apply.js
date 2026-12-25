import { sxT } from "../textTable.js?v=0.65.1";
import { a0 as HEADING } from "./idle.js?v=0.65.1";
const BODY_RULE = 'cliche_body_words';
const LOOKS = 'cliche_body_words.looks';
const STORY$1 = 'story';
const SECTIONS = Object.freeze([[sxT("RpEvv7aEgAAXmP3JsNI6sI"), false], [sxT("A8ZQZX3ZOTAMVdqqAY6WBI"), true]]);
const STORY_ONLY = new Set(['adverb_jihu', 'cliche_fa_adj_pairs', LOOKS]);
const MODERN_ONLY = sxT("uD0CoWZyHbRKUH6pI5qjgbn2Rso0zy");
const GROUPS = Object.freeze([
    ['degree', sxT("efCdppRc"), sxT("wvdekuiPNBjBQt_0IzBq6_2MzOy")],
    ['stock', sxT("EdObvnRc"), sxT("fC1fknHdId-RxpZ83FBAtWjYcvG")],
    ['pattern', sxT("wiKYJtF3hcU"), sxT("cFIXl_duW9Rlrcjkib4UDK8IjVQRRI")],
    ['accent', sxT("ODiEVI"), sxT("RYo5DaaEOoAsjIacpYWnYy")],
    ['punct', sxT("rQUPQI"), sxT("XTdyrKynrWz5sTBu0W9")],
    [STORY$1, sxT("DJ8EdT3-Mom"), sxT("v_qGuT8YHpAN9AiQMyEgSseVSMfMj2YvOSKK853M")],
]);
const TEXT = Object.freeze([
    ['adverb_ji', 'degree', sxT("-Yi7S9aEPC-X2wacJrEcNI"), sxT("wGKxkUeTYVj2EaXkbPhwZ-Xw")],
    ['adverb_weibukecha', 'degree', sxT("hhwG5NJuZjrxKxNQuxWUvRw2"), sxT("pv8K6OeTz-3L6lCxUwpKpsI4Ag1N688B3-fqCmgZl6Q")],
    ['mod_weiwei', 'degree', sxT("hhoYZcRZBljxKl2sDW3xYU1s"), sxT("VC0TJg1QnOEZ3a45hVTHMJrubVs0-y")],
    ['mod_adverb_bloat', 'degree', sxT("1BYFKwmD-c1wNt_0IzBq6_2MzOy"), sxT("Dlb4Vi7gCUrY4BxeUionkjPcVf4u51MF")],
    ['mod_sudden_adverbs', 'degree', sxT("QNY729aE9MfAkIacRNZtQy"), sxT("hdaioqAG0XrZ3a45hVThIorRBrsh9w"), MODERN_ONLY],
    ['cliche_overused_idioms', 'stock', sxT("fkfbkXOazrzxKculixRhzcY8"), sxT("NfEtHFAlbkokWTShRNfs1w3k2QVQcFCXC1zyUw")],
    ['cliche_vague_quant', 'stock', sxT("AJ5-EaaEgBt4pwacHDdCPy"), sxT("Ava7ovorhGmvQrui3nv2YZ_WVe-SO8K6-CQ")],
    [BODY_RULE, 'stock', sxT("6Abbdv2Be1DtPTKvBAmiFip2ybIt3I"), sxT("-uqnMyQVC71YZMLw-XyCpZXRuoeHxJw89VcOL3tN")],
    ['cliche_emotion_ledger', 'stock', sxT("AJ50yNzGdWPkFKFBQrMXt4"), sxT("2JRf_wqeQwMg4n_PKUibNPInkxW538fOIbr1J4SFBaoYHI")],
    ['mod_translationese', 'stock', sxT("GpvSJDi-4Hx7FPxR"), sxT("2UW_hforIp-9TXuh3nv2YZ_W4i8UcPpjnfU")],
    ['syntax_bushi_ershi_safe', 'pattern', sxT("vt56VLQFdG1jq2FtyKMcb4"), sxT("hDBcJd7VNNveF796bg7xW_Hkr3M1WhsMxP2kzu1yiAG2WuLO")],
    ['syntax_meiyou_zhishi', 'pattern', sxT("gYVZVsQFdGyxjTFtyKMcb4"), sxT("SHdNZNxsW89HXHM3ePfzEEXt31DeWdm5F0eJCxwGNpegc4vdYxOgG4")],
    ['word_youyu', 'pattern', sxT("QnQyP4"), sxT("xZpu0Yef0XmxhVcJJ6GWwR3fnYOCn-HgP9BRscpafAU1zcvl3EC")],
    ['domain_essay_transitions', 'pattern', sxT("5cKYZ_cpbFr9ThPyWeVf6oeWxIa"), sxT("6f0HJALcBCPWbB9XuZ_p2UabUyFkbXw-qkV_Jr1-d6Q")],
    ['domain_archaic_words', 'accent', sxT("RYo5DaaEbU0Nj4ac1jUP7I"), sxT("2-zRLSMJi_6Z3a45hV44ebn2IDqGOy"), MODERN_ONLY],
    ['domain_erhua_dialect', 'accent', sxT("s0wikmIEv7OQddDQ6ahWzwhG"), sxT("gHFYn574fZ0Iqalx8jI7MiEyxcX1Ww-bFcBFNkHFKdzlx1Jl")],
    ['word_laozi', 'accent', sxT("CmTwhLkussmoZbf_"), sxT("yT2vS_HpAuP4cy2VepDc6T60-RI")],
    ['punct_dash', 'punct', sxT("3CawDSNP"), sxT("SHFVmT--z3Xj-S4SkmxLsnI0A3k8ejUuZ1BUuqvN37zR7eSExzf1o4")],
    ['punct_narration_excl', 'punct', sxT("_xJb42cH9Db5sTBu0W9"), sxT("o9Uq7yKMao4CNH3HkYobNPInkxIUwdhZMbIXxrobPSITm4")],
    ['adverb_jihu', STORY$1, sxT("V8TUEaaExoBV2wacqL9G_y"), sxT("yxGfLOymo85gEQsULdeidwY42y-yyMCOhin2oZ2C")],
    ['cliche_fa_adj_pairs', STORY$1, sxT("2UWzhflZGn4St3gYJUX8gp66FnuUi0FXdjy"), sxT("X729jmOHcNu3oBilZ4HjVnjTgtcNNqfMXSRbmjLnTB5SumDHQo1Otmu2")],
    [LOOKS, STORY$1, sxT("Dy2ddU-fGIZckEvdoO5YJJbtx3UH-I"), sxT("cNP1N9VmOdg5QOUXd8WnkjPcVfX3rgXq")],
    ['clause_adams_apple', STORY$1, sxT("gSqV3SO82-Q"), sxT("eQbJIENHE4R7HerQ7P1-GJSsEX3Q2cHgzKfVw-0bmQ5RkWYDAcm")],
    ['clause_air_freeze', STORY$1, sxT("wW9UsOwmxr2ENTThS1w"), sxT("CYDmqAJXuI9dNQNmJyLVsXKs8rxa0su4sR6xN0DQcmDGfI")],
    ['clause_time_freeze', STORY$1, sxT("ZASyeMdrNQK71XewFSzgIOgf_YdwcQFGszm"), sxT("hNKy1DGdZ7ZRmJpabsiQZm3oJycPSPEq6xg4N463SqvaF7N1d4Uz94")],
    ['clause_breath_pupil', STORY$1, sxT("-ZU6p93XZ0OxKLsdQTVV_Uh8"), sxT("SHFljtlji9k5UhM3xPyW4CAMPRX-kbUuq7-4NBy6K96Fc80cdqSYe4")],
    ['clause_knuckle_white', STORY$1, sxT("KQWgvttRxlKxKuedq-OxYDhY"), sxT("8NNelZ1x_G2-tm3WDPf2d2Gx43H1WhsMxP2VEsYSoCH28-sx")],
    ['clause_same_time', STORY$1, sxT("1ibqDabJK0ExK6Sz6XW3qzxj"), sxT("giKASSPjgslF8vR1oLi0p2H6fq4vKrUuq7-4NB9FyjVn0DTRrRpGMw")],
    ['clause_emotion_ledger', STORY$1, sxT("FZvHzrqDdWrtXTKkt0Cjpw"), sxT("xGYxDVR0QTtAfdIubIyUjgPOTm3PxWlQVDOGKkVOyn61DUqIbZqojPpcQaGlqe0R")],
    ['clause_micro_expr', STORY$1, sxT("Tv5bK2xGRkYKqtPVRFvy0OJc9qa"), sxT("VQ3nTkEXSTlSXHdEZhoj6DKsQ0FC2FLReXi3JYdJLs5Mfy")],
    ['clause_body_template', STORY$1, sxT("4Yxska3XrV6xKbdvZoNTv9hN"), sxT("1ZbO62mT_Gyqz93Wa9aZIy9_kSh1WhsMxPy8k_M7wAYOxKq-")],
]);
const managed = flavor => flavor.BUILTIN_RULES.filter(rule => rule && typeof rule.id === 'string' && !String(rule.kind).startsWith('radar'));
const engineOn = (modes, rule) => ['both', 'prompt'].includes(modes[rule.id] ?? rule.defaultMode);
function listRules(flavor) {
    const modes = flavor.createDefaultConfig().ruleModes || {};
    const rules = managed(flavor);
    const known = new Map(rules.map(rule => [rule.id, rule]));
    const rows = [];
    const add = (id, rule, group, title, example = '', note = '') => {
        const storyOnly = rule.kind === 'clause' || STORY_ONLY.has(id);
        rows.push({ id, group: storyOnly ? STORY$1 : group, title, example, note, storyOnly, on: engineOn(modes, rule) });
    };
    for (const [id, group, title, example, note] of TEXT) {
        const rule = known.get(id === LOOKS ? BODY_RULE : id);
        if (rule)
            add(id, rule, group, title, example, note);
    }
    const listed = new Set(TEXT.map(([id]) => id));
    for (const rule of rules)
        if (!listed.has(rule.id))
            add(rule.id, rule, 'stock', String(rule.name || rule.id));
    const order = GROUPS.map(([id]) => id);
    return rows.sort((a, b) => order.indexOf(a.group) - order.indexOf(b.group));
}
function ruleOn(row, chosen) {
    const picked = chosen?.[row.id];
    return typeof picked === 'boolean' ? picked : row.on;
}
function configFor(flavor, kind, chosen) {
    const base = flavor.createDefaultConfig();
    const modes = { ...(base.ruleModes || {}) };
    let looks = false;
    for (const row of listRules(flavor)) {
        const on = ruleOn(row, chosen) && (kind === 'story' || !row.storyOnly);
        if (row.id === LOOKS) {
            looks = on;
            continue;
        }
        modes[row.id] = on ? (['both', 'prompt'].includes(modes[row.id]) ? modes[row.id] : 'both') : 'off';
    }
    const pairs = flavor.BUILTIN_RULES.find(rule => rule.id === BODY_RULE)?.pairs;
    let skip = [];
    if (pairs && typeof pairs === 'object' && !Array.isArray(pairs)) {
        skip = Object.entries(pairs).filter(([key, pool]) => (kind === 'persona' && new RegExp(sxT("lKnB09BHlMyHFI"), "").test(key)) || (!looks && Array.isArray(pool) && pool.every(word => word === ''))).map(([key]) => key);
    }
    else if (kind === 'persona' || !looks) {
        modes[BODY_RULE] = 'off';
    }
    return keep => {
        const config = flavor.createDefaultConfig();
        config.ruleModes = { ...modes };
        if (skip.length)
            config.ruleOverrides = { ...config.ruleOverrides, [BODY_RULE]: { ...(config.ruleOverrides?.[BODY_RULE] || {}), disabledKeys: skip } };
        if (keep.length)
            config.globalWhitelist = [...(config.globalWhitelist || []), ...keep];
        return config;
    };
}
const SKIP = new Set([sxT("ZNY99OjuNfI"), sxT("zZb1Dw"), sxT("VqYU-B5QkvXq-I"), sxT("OSjCgpD5UfC")]);
const STORY = sxT("GuN2ZWWW");
const MODERN = new Set(['modern_cn', 'modern_hk', 'modern_jp', 'modern_kr', 'modern_west', 'future_city', 'cyberpunk', 'space_colony', 'future_zaibatsu', 'apocalypse', 'fictional_city']);
const NOT_OWN = new Set(['previousOutput', 'charReferences', 'opening', 'playAs', 'avatar', 'verse']);
const LABEL = new RegExp(sxT("iPf0ZdW9jatSyd51BvL_A4m473rLqbQcihfCjkAOZQlQLaFwd4dRyH3rwMQ4L9FvdIGXuQT6Fte2wUg8wV0KKp7ascU3rlAJZhEW6EH7CKAUdQc2FYyCrLqpRO3JLB-rg2SFn9HVDjfV701lcI9NH6URQQ4cKHCsYsd1xDIbX0UV6r_iidL4OZa3Bi486lsKxnibdoEKOzj7OFhniw5p_ZPuInOsA4rJUemVKKm7YLgVpYWcvsyemqsa5Y-o1MS1z4MF-UYYFdzFAubWuOKuQnYWp8S5sUvC0L4rsFStUETWKPhcOMV-lI"), "");
const NPC_KEEP = new RegExp(sxT("bo5dW_8kg5iqFjXTxjZuD-nPl6IViaCMLJzeMEMSfHZCRt5_GGc6wMVA"), "");
const COMMON = new Set(sxT("RjhlV1c7UAFS_DdGrzDlLnkRgBS0mG5gWFAqcRAMDzemNpdXiirb3Hux-oLOCt5COC5dQvYYu-JOOZNomQuEYkElCOOcdnPC5t8xf1K0JN2TCy9lae4LCXk9To6oqoFp9_ysCJ-gTY7PPMlv5Vkxv9LFhXf").split(''));
const MACROS = /\{\{[^{}\n]{1,40}\}\}/g;
const QUOTED = new RegExp(sxT("SydIzmevk_D-4yGL1CxLu901X3qTHYyBEUKxPNpm0tpJ84mDG7HjI9yrhfI7whFUZQt2U3J_F05qf5hrcGNjBxmVdmdtvuy_55S8VTIVa3VHx6PBJiK0x1mUA5ayzJrcQTpNtB-vgSKJftYOQ5opA6271ubnPtnm4yIZt20CUeNtF8n5KRjMXv-5"), "g");
const HOLD = /\uE000[\uE100-\uF000]\uE001/g;
const HOLD_MAX = 3800;
let loading = null;
const loadEngine = () => (loading ||= import("./engine.js?v=0.65.1").then(module => module.flavor));
function ownWordsOf(input) {
    const out = [];
    (function walk(node) {
        if (typeof node === 'string') {
            if (node.length <= 4000)
                out.push(node);
            return;
        }
        if (!node || typeof node !== 'object')
            return;
        for (const [key, value] of Object.entries(node))
            if (!NOT_OWN.has(key))
                walk(value);
    })(input);
    return out.join('\n');
}
function ownWord(original, own) {
    const core = String(original || '').replace(/[^\u3400-\u9fff]/g, '');
    for (let i = 0; i + 2 <= core.length; i += 1) {
        const pair = core.slice(i, i + 2);
        if (!(COMMON.has(pair[0]) && COMMON.has(pair[1])) && own.includes(pair))
            return true;
    }
    return false;
}
function lastSection(before) {
    let title = '';
    for (const line of String(before || '').split('\n')) {
        const match = line.match(HEADING);
        if (match)
            title = match[1];
    }
    return title;
}
function plan(text, before, whole) {
    let section = whole ? STORY : lastSection(before);
    return text.split('\n').map(line => {
        const heading = whole ? null : line.match(HEADING);
        if (heading) {
            section = heading[1];
            return { line };
        }
        if (!line.trim() || /^\s*(?:[<|#]|```)/.test(line) || SKIP.has(section))
            return { line };
        if (section === STORY)
            return { line, kind: 'story', label: '', body: line };
        if (NPC_KEEP.test(line))
            return { line };
        const label = line.match(LABEL)[0];
        const body = line.slice(label.length);
        return body.trim() ? { line, kind: 'persona', label, body } : { line };
    });
}
const marks = (text, pattern) => (text.match(pattern) || []).join('\n');
async function polish(text, { before = '', own = '', world = '', rules = null, whole = false }) {
    const source = String(text ?? '');
    const untouched = { text: source, count: 0, changes: [] };
    if (!source.trim())
        return untouched;
    try {
        const flavor = await loadEngine();
        const rows = plan(source.replace(/\r\n?/g, '\n'), before, whole);
        const configs = {};
        const options = { channel: 'prompt', plainTextMode: true, floorId: source.length % 97, activeStyleTags: MODERN.has(world) ? [] : ['archaic'], poolSeqMap: new Map() };
        const changes = [];
        const held = [];
        const hide = body => body.replace(QUOTED, quoted => { held.push(quoted); return `\uE000${String.fromCharCode(0xE100 + Math.min(held.length - 1, HOLD_MAX))}\uE001`; });
        const show = body => body.replace(HOLD, mark => held[mark.charCodeAt(1) - 0xE100] ?? '');
        for (let start = 0; start < rows.length;) {
            const { kind } = rows[start];
            let end = start + 1;
            while (kind && end < rows.length && rows[end].kind === kind)
                end += 1;
            const group = rows.slice(start, end);
            start = end;
            if (!kind)
                continue;
            held.length = 0;
            const bodies = group.map(row => (kind === 'persona' ? hide(row.body) : row.body));
            if (held.length > HOLD_MAX)
                continue;
            const config = configs[kind] ||= configFor(flavor, kind, rules);
            const run = keep => flavor.Engine.processText(bodies.join('\n'), config(keep), options);
            let result = run([]);
            const mine = own ? [...new Set(result.hits.filter(hit => ownWord(hit.original, own)).map(hit => String(hit.coreMatch || hit.original)))].filter(Boolean) : [];
            if (mine.length)
                result = run(mine);
            if (!result.changed)
                continue;
            const after = String(result.output).split('\n');
            if (after.length !== group.length)
                continue;
            const applied = group.map((row, index) => {
                const next = after[index];
                if (next === bodies[index] || !next.replace(HOLD, '').trim() || marks(next, HOLD) !== marks(bodies[index], HOLD))
                    return false;
                const shown = show(next);
                if (marks(shown, MACROS) !== marks(row.body, MACROS))
                    return false;
                row.line = row.label + shown;
                return true;
            });
            for (const hit of result.hits) {
                const from = String(hit.original);
                const where = bodies.map((body, index) => (body.includes(from) ? index : -1)).filter(index => index >= 0);
                if (where.length && !where.some(index => applied[index]))
                    continue;
                changes.push({ from: show(from), to: show(String(hit.replacement ?? '')), rule: String(hit.ruleName || '') });
            }
        }
        return changes.length ? { text: rows.map(row => row.line).join('\n'), count: changes.length, changes } : untouched;
    }
    catch (error) {
        console.warn(sxT("aCcKvArZc7hxuJ2v9RUaOXdrmbnyzoxHXjAfu82dRjO43y"), error);
        return untouched;
    }
}
const polishPersona = (text, options = {}) => polish(text, { ...options, whole: false });
const polishStory = (text, options = {}) => polish(text, { ...options, before: '', whole: true });
const apply = Object.freeze(Object.defineProperty({
    __proto__: null,
    loadEngine,
    ownWordsOf,
    polishPersona,
    polishStory
}, Symbol.toStringTag, { value: 'Module' }));
export { GROUPS as G, SECTIONS as S, STORY$1 as a, listRules as b, apply as c, loadEngine as l, ruleOn as r };
