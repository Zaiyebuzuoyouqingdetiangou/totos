import { sxT } from "../../../textTable.js?v=0.58.2";
import { cleanModeChanges } from "./assistantGuide.js?v=0.58.2";
import { SPECIAL_WORLDS, SPECIAL_RULE_SOURCES, MAX_TRAIT_CHARS, MAX_RULES_CHARS } from "./worldview.js?v=0.58.2";
import { NPC_COUNT_RANGE } from "./npcFormat.js?v=0.58.2";
import { stripWrapping, objectStarts, objectEnd, parseObject, salvageJson } from "./looseJson.js?v=0.58.2";
import "../public/relationship-context.js?v=0.58.2";
const { relationLabels } = globalThis.SuxiangRelationships;
const MAX_RAW_CHARS = 80000;
export const MAX_ACTIONS = 10;
const text = (value, max) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "");
const block = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
export const CUT_REPLY = sxT("aZZ-O2iS6o_1QMPS7fehqlGjG01cIRHtff1inGURazOLF0_L3aq7gUgWHiEzc4_srfUH6Dl9EiG3TJmVsUozOeuhTPlJU1Zc");
export const CUT_NOTE = sxT("E_0DNZjeOYo4yW9SLM3CAbl3_i8MzAuekGgSJdNG49XqMZ0DkMJin3Ulx0FBtR0vJ7UtX_ORq-OC5zqRhHQg6PEHJf46X7cPWzf");
export const CONTINUE_NUDGE = sxT("TEEhVVcE--enkK6ARBdHWNVEX1PDt1MjGYoXJYXQ7F80AZtKSsuHOfdBq494ujHCZvKf9oHYMo0r9uzcPZCBv4TLzoK77i1sjG2leQqIySx-OqNA47jEfj9QnPheLYCPKeBjUxndcHA2Ptcgxl9-Ybh5W8G");
export function extractJson(raw) {
    if (typeof raw !== "string" || !raw.trim())
        throw new Error(sxT("bDXwK7Yq3F00VrWuoL47fRJj5GSAPVLo"));
    if (raw.length > MAX_RAW_CHARS)
        throw new Error(sxT("0CTiibBaLJnW1FSjd0KlROY1YlSScYKzftv"));
    const body = stripWrapping(raw);
    for (const start of objectStarts(body).slice(0, 8)) {
        const end = objectEnd(body, start);
        if (end < 0)
            throw Object.assign(new Error(sxT("1qYFwII-_lfY3XWxxVnLI79OffLQHAWMEVEFbbt3XB_ctUznnlBweDo29jiZtljhK25wrkggK2Yw3LeDoUdA5dus")), { cut: true });
        const data = parseObject(body.slice(start, end + 1));
        if (data)
            return data;
    }
    throw new Error(sxT("yzz_goD35pi3kqBk2uUYwcFclhQnlvoSFDyrajiHwBMVfpd0Jn7B3dCYf0h9lydi_ZcymvJP-8JwtDzQRZPrxcqkCrmrc4i20TUMsUDQ"));
}
export function readReply(raw) {
    try {
        return { data: extractJson(raw), cut: false };
    }
    catch { }
    const salvaged = salvageJson(raw);
    if (salvaged)
        return salvaged;
    if (!objectStarts(stripWrapping(raw)).length)
        return { prose: String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim() };
    return { data: null, cut: true };
}
export function cleanDigest(value) {
    if (!value || typeof value !== "object" || Array.isArray(value))
        return null;
    const digest = {
        open: block(value.open, 900),
        people: (Array.isArray(value.people) ? value.people : []).map((item) => ({ name: text(item?.name, 40), who: text(item?.who, 80) })).filter((item) => item.name).slice(0, 12),
        world: block(value.world, 500),
        hidden: block(value.hidden, 600)
    };
    return digest.open ? digest : null;
}
function optionParts(item) {
    if (Array.isArray(item))
        return [item[0], item[1]];
    if (typeof item === "string") {
        const cut = item.match(new RegExp(sxT("KfyZ3OkGbs1OVMLbq-ArFQtuOXQEAB3XZC2O0rbI-puE_nzIe5SS0RIObwocig9e"), ""));
        return cut ? [cut[1], cut[2]] : [item, ""];
    }
    return [item?.label ?? item?.name, item?.hint ?? item?.desc ?? item?.note];
}
function cleanQuestion(value) {
    const title = text(value?.text ?? value?.question, 60);
    if (!title || !Array.isArray(value?.options))
        return null;
    const seen = new Set();
    const options = [];
    for (const item of value.options) {
        const [rawLabel, rawHint] = optionParts(item);
        const label = text(rawLabel, 14);
        const hint = text(rawHint, 30);
        if (!label || seen.has(label))
            continue;
        seen.add(label);
        options.push({ label, hint });
        if (options.length >= 8)
            break;
    }
    if (options.length < 4)
        return null;
    return { text: title, max: Number(value.max) === 2 ? 2 : 1, options };
}
export function parseQuiz(raw) {
    const data = extractJson(raw);
    const chapters = [];
    let adult = null;
    let total = 0;
    for (const chapter of Array.isArray(data.chapters) ? data.chapters : []) {
        const questions = (Array.isArray(chapter?.questions) ? chapter.questions : []).map(cleanQuestion).filter(Boolean);
        const title = text(chapter?.title ?? chapter?.name, 12);
        if (chapter?.adult === true) {
            if (!adult && questions.length)
                adult = { title: title || sxT("Gi3kTw"), adult: true, questions: questions.slice(0, 5) };
            continue;
        }
        const room = 18 - total;
        if (!questions.length || room <= 0)
            continue;
        chapters.push({ title: title || (sxT("Ap2uaI") + String(chapters.length + 1) + sxT("v_6uN4")), questions: questions.slice(0, room) });
        total += Math.min(questions.length, room);
    }
    if (total < 6)
        throw new Error(sxT("nmwF0BE4LxbMMQrV86eAmiDwifY9VfdZnyHI2iNNi8FNQgvwd8v"));
    if (adult)
        chapters.push(adult);
    return { opening: text(data.opening, 80), digest: cleanDigest(data.digest), chapters };
}
export function parseSwap(raw) {
    const question = cleanQuestion(extractJson(raw).question);
    if (!question)
        throw new Error(sxT("JrZnvBHNfFksX3WuoL47fgeB5GSAPVLo"));
    return question;
}
function cleanAction(value, { people }) {
    const kind = typeof value?.do === "string" ? value.do : typeof value?.action === "string" ? value.action : "";
    if (kind === "symbol") {
        const symbol = text(value.text, 200);
        const notes = (Array.isArray(value.notes) ? value.notes : []).map((note) => text(note, 200)).filter(Boolean).slice(0, 14);
        return symbol ? { do: "symbol", text: symbol, notes } : null;
    }
    if (kind === "modes") {
        const set = cleanModeChanges(value.set);
        return Object.keys(set).length ? { do: "modes", set } : null;
    }
    if (kind === "special") {
        if (value.on === false)
            return { do: "special", on: false };
        const spec = SPECIAL_WORLDS[value.type];
        if (!spec)
            return null;
        const rules = SPECIAL_RULE_SOURCES.some(([key]) => key === value.rules) ? value.rules : "common";
        const rulesText = rules === "own" ? block(value.rulesText, MAX_RULES_CHARS) : "";
        if (value.type === "custom" && (rules === "common" || (rules === "own" && !rulesText)))
            return null;
        return {
            do: "special", on: true, type: value.type,
            role: spec.roles.some(([key]) => key === value.role) ? value.role : (spec.roles.length ? "random" : ""),
            trait: spec.traitLabel ? text(value.trait, MAX_TRAIT_CHARS) : "",
            rules: rules === "own" && !rulesText ? "common" : rules,
            rulesText
        };
    }
    if (kind === "relation") {
        const name = text(value.name, 40);
        if (!name)
            return null;
        const custom = text(value.custom, 300);
        let relation = Object.hasOwn(relationLabels, value.relation) ? value.relation : (custom ? "custom" : "");
        if (relation === "custom" && !custom)
            relation = "";
        if (!relation)
            return null;
        return { do: "relation", name, relation, custom: relation === "custom" ? custom : "", notes: relation === "stranger" ? "" : block(value.notes, 600), known: people.has(name) };
    }
    if (kind === "target") {
        const to = ["user", "char", "npc"].includes(value.to) ? value.to : "";
        if (!to)
            return null;
        const wanted = Number(value.count);
        const count = Number.isInteger(wanted) && wanted >= NPC_COUNT_RANGE.min && wanted <= NPC_COUNT_RANGE.max ? wanted : 0;
        return to === "npc" && count ? { do: "target", to, count } : { do: "target", to };
    }
    if (kind === "generate" || kind === "continue")
        return { do: kind };
    if (kind === "rewrite") {
        const how = block(value.how, 2000);
        return how ? { do: "rewrite", how } : null;
    }
    if (kind === "write")
        return { do: "write", target: value.target === "current" ? "current" : "new", mode: value.mode === "full" ? "full" : "split" };
    return null;
}
export function parseChat(raw, { people = [], wants = "" } = {}) {
    const data = extractJson(raw);
    const known = new Set(people);
    const actions = (Array.isArray(data.actions) ? data.actions : []).slice(0, MAX_ACTIONS * 2)
        .map((item) => cleanAction(item, { people: known })).filter(Boolean).slice(0, MAX_ACTIONS);
    const directions = (Array.isArray(data.directions) ? data.directions : [])
        .map((item) => ({ title: text(item?.title, 20), pitch: text(item?.pitch, 160), why: text(item?.why, 120) }))
        .filter((item) => item.title && item.pitch).slice(0, 4);
    const result = {
        say: block(data.say ?? data.reply, 600),
        direction: block(data.direction, 400),
        directions,
        actions,
        choices: (Array.isArray(data.choices) ? data.choices : []).map((item) => text(item, 24)).filter(Boolean).slice(0, 4),
        digest: cleanDigest(data.digest)
    };
    if (wants === "plan") {
        if (!result.actions.some((action) => action.do === "symbol"))
            throw new Error(sxT("0CX3aKDjWJN9ARTxd0KlROY1lYdScYKzftv"));
        result.actions = result.actions.filter((action) => !["generate", "rewrite", "continue", "write"].includes(action.do));
    }
    if (!result.say && !result.direction && !result.directions.length && !result.actions.length)
        throw new Error(sxT("bDXwK7Yq3F00VrWuoL47fRJj5GSAPVLo"));
    return result;
}
