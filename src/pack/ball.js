import { sxT } from "../textTable.js?v=0.63.0";
import { g as getSettings, D as saveSettingsLater, c as readWorldBook, E as swipeTexts, F as samePlain, G as plainText, H as hasSwipes, I as addSwipe, J as extraGreetings, K as swipeNow, L as showSwipe, M as keepGreeting, N as h, O as isMachineEntry, l as loadRawWorldBook, s as saveWorldBook, P as currentPersona, h as listPersonas, Q as writeCurrentDescription, b as bookTask, R as icon, S as revealNewest, T as iconButton } from "./idle.js?v=0.63.0";
import { m as loadRegexModule, c as loadScriptModule, i as inGroupChat, g as getContext, V as VERSION, o as rabbitFace, q as setBallMood, d as readUi, u as lift, w as writeUi } from "./boot.js?v=0.63.0";
import { c as cleanCustomGender, N as NPC_COUNT_RANGE, s as sendReply, f as finishKind, a as currentCharacter, o as oldLocal, r as readJsonOr, u as updateJson, d as dropOldLocal, b as report, e as characterBookNames, g as cardParts, h as cardPartText, i as ensureBackup, w as writeCardParts, j as errorText, M as MARK, l as listCharacters, k as snapPersona, m as formatCount } from "./chat.js?v=0.63.0";
const THEME_CHOICES = Object.freeze([['host', sxT("2lM9gW2gpX9")], ['light', sxT("rHFwg1Fh7TQ")], ['dark', sxT("rHFwgkEh7TQ")]]);
function themeChoice() {
    const value = getSettings().theme;
    return THEME_CHOICES.some(([key]) => key === value) ? value : 'host';
}
function setThemeChoice(value) {
    if (!THEME_CHOICES.some(([key]) => key === value))
        return;
    getSettings().theme = value;
    saveSettingsLater();
    applyThemeAll();
}
function parseColor(text) {
    const value = String(text || '').trim();
    const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})([0-9a-f]{2})?$/i);
    if (hex) {
        const digits = hex[1].length === 3 ? [...hex[1]].map(c => c + c).join('') : hex[1];
        return [0, 2, 4].map(at => parseInt(digits.slice(at, at + 2), 16));
    }
    const rgb = value.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    return rgb ? rgb.slice(1, 4).map(Number) : null;
}
function lightness([r, g, b]) {
    const lin = c => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function hostTheme() {
    try {
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--SmartThemeBodyColor')
            || getComputedStyle(document.body).color;
        const rgb = parseColor(raw);
        return rgb && lightness(rgb) < 0.18 ? 'light' : 'dark';
    }
    catch {
        return 'dark';
    }
}
function resolvedTheme() {
    const choice = themeChoice();
    return choice === 'host' ? hostTheme() : choice;
}
function applyTheme(node) {
    if (node?.dataset)
        node.dataset.sxTheme = resolvedTheme();
}
function applyThemeAll() {
    const theme = resolvedTheme();
    for (const node of document.querySelectorAll('.sx-root'))
        node.dataset.sxTheme = theme;
}
function makeRoom(win) {
    const chat = document.getElementById('chat');
    if (!chat)
        return { fit() { }, undo() { } };
    const atBottom = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 40;
    const fit = () => {
        const a = chat.getBoundingClientRect();
        const b = win.getBoundingClientRect();
        const across = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 40;
        const cover = across ? Math.max(0, Math.round(a.bottom - b.top + 8)) : 0;
        chat.style.setProperty('--sx-chat-cover', `${cover}px`);
        chat.classList.toggle('sx-chat-covered', cover > 0);
    };
    fit();
    if (atBottom)
        chat.scrollTop = chat.scrollHeight;
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', fit);
    return {
        fit,
        undo() {
            window.removeEventListener('resize', fit);
            window.visualViewport?.removeEventListener('resize', fit);
            chat.classList.remove('sx-chat-covered');
            chat.style.removeProperty('--sx-chat-cover');
        },
    };
}
function stripWrapping(raw) {
    return String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").replace(/```(?:json)?/gi, "");
}
function objectStarts(text) {
    return [...String(text).matchAll(/\{\s*"/g)].map((match) => match.index);
}
function closesString(text, at) {
    let i = at + 1;
    while (i < text.length && /\s/.test(text[i]))
        i += 1;
    return i >= text.length || ",}]:".includes(text[i]);
}
function objectEnd(text, start) {
    let depth = 0;
    let inString = false;
    for (let i = start; i < text.length; i += 1) {
        const c = text[i];
        if (inString) {
            if (c === "\\")
                i += 1;
            else if (c === '"' && closesString(text, i))
                inString = false;
            continue;
        }
        if (c === '"')
            inString = true;
        else if (c === "{" || c === "[")
            depth += 1;
        else if (c === "}" || c === "]") {
            depth -= 1;
            if (depth === 0)
                return i;
        }
    }
    return -1;
}
const ESCAPES = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };
function repairJson(text) {
    let out = "";
    let inString = false;
    for (let i = 0; i < text.length; i += 1) {
        const c = text[i];
        if (!inString) {
            if (c === '"')
                inString = true;
            out += c;
            continue;
        }
        if (c === "\\") {
            const next = text[i + 1];
            if (next !== undefined && next in ESCAPES) {
                out += c + next;
                i += 1;
            }
            else if (next === "u" && /^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) {
                out += text.slice(i, i + 6);
                i += 5;
            }
            continue;
        }
        if (c === '"') {
            if (closesString(text, i)) {
                inString = false;
                out += c;
            }
            else
                out += '\\"';
        }
        else if (c === "\n")
            out += "\\n";
        else if (c === "\r")
            out += "\\r";
        else if (c === "\t")
            out += "\\t";
        else if (c >= " ")
            out += c;
    }
    return out;
}
const noTrailingCommas = (text) => text.replace(/,\s*([}\]])/g, "$1");
function parseObject(piece) {
    const repaired = repairJson(piece);
    for (const candidate of [piece, noTrailingCommas(piece), repaired, noTrailingCommas(repaired)]) {
        try {
            const data = JSON.parse(candidate);
            if (data && typeof data === "object" && !Array.isArray(data))
                return data;
        }
        catch { }
    }
    return null;
}
const STOP$1 = Symbol("stop");
class Unfinished {
    constructor(items) { this.items = items; }
}
function salvageJson(raw) {
    const text = stripWrapping(raw);
    const start = objectStarts(text)[0];
    if (start === undefined)
        return null;
    let i = start;
    let cut = false;
    const space = () => {
        while (i < text.length && /\s/.test(text[i]))
            i += 1;
    };
    function string() {
        let out = "";
        i += 1;
        while (i < text.length) {
            const c = text[i];
            if (c === "\\") {
                const next = text[i + 1];
                if (next === undefined)
                    return STOP$1;
                if (next in ESCAPES) {
                    out += ESCAPES[next];
                    i += 2;
                    continue;
                }
                if (next === "u") {
                    const hex = text.slice(i + 2, i + 6);
                    if (hex.length < 4)
                        return STOP$1;
                    if (/^[0-9a-fA-F]{4}$/.test(hex)) {
                        out += String.fromCharCode(parseInt(hex, 16));
                        i += 6;
                        continue;
                    }
                }
                i += 1;
                continue;
            }
            if (c === '"' && closesString(text, i)) {
                i += 1;
                return out;
            }
            out += c;
            i += 1;
        }
        return STOP$1;
    }
    function value(outer) {
        space();
        if (i >= text.length)
            return STOP$1;
        const c = text[i];
        if (c === '"')
            return string();
        if (c === "{")
            return object(outer);
        if (c === "[")
            return array();
        const literal = /^(?:-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)/.exec(text.slice(i, i + 40));
        if (!literal)
            return STOP$1;
        i += literal[0].length;
        if (i >= text.length)
            return STOP$1;
        return JSON.parse(literal[0]);
    }
    function object(outer) {
        const out = {};
        const unfinished = () => {
            if (!outer)
                return STOP$1;
            cut = true;
            return out;
        };
        i += 1;
        for (;;) {
            space();
            if (i >= text.length)
                return unfinished();
            if (text[i] === "}") {
                i += 1;
                return out;
            }
            if (text[i] === ",") {
                i += 1;
                continue;
            }
            if (text[i] !== '"')
                return unfinished();
            const key = string();
            space();
            if (key === STOP$1 || text[i] !== ":")
                return unfinished();
            i += 1;
            const item = value(false);
            if (item === STOP$1)
                return unfinished();
            if (item instanceof Unfinished) {
                if (outer)
                    out[key] = item.items;
                return unfinished();
            }
            out[key] = item;
        }
    }
    function array() {
        const items = [];
        i += 1;
        for (;;) {
            space();
            if (i >= text.length)
                return new Unfinished(items);
            if (text[i] === "]") {
                i += 1;
                return items;
            }
            if (text[i] === ",") {
                i += 1;
                continue;
            }
            const item = value(false);
            if (item === STOP$1 || item instanceof Unfinished)
                return new Unfinished(items);
            items.push(item);
        }
    }
    const data = object(true);
    if (data === STOP$1 || !Object.keys(data).length)
        return null;
    return { data, cut };
}
function replyCut(raw) {
    const text = stripWrapping(raw);
    const start = objectStarts(text)[0];
    return start !== undefined && objectEnd(text, start) < 0;
}
function joinReply(partial, more) {
    const head = String(partial ?? "");
    const tail = stripWrapping(more).replace(/^[\r\n]+/, "");
    if (!tail.trim())
        return head;
    const start = objectStarts(head)[0];
    const opening = start === undefined ? "" : head.slice(start).match(/^\{\s*"[^"]{1,40}"\s*:/)?.[0] || "";
    if (opening && tail.trimStart().startsWith(opening))
        return tail.trimStart();
    for (let size = Math.min(tail.length, 200); size >= 4; size -= 1) {
        if (head.endsWith(tail.slice(0, size)))
            return head + tail.slice(size);
    }
    return head + tail;
}
const CUSTOM_LENGTH = Object.freeze({ min: 1000, max: 15000, fallback: 3000 });
function cleanCustomLength(value) {
    const number = Math.round(Number(String(value ?? "").replace(/[^\d.]/g, "")));
    if (!Number.isFinite(number) || number <= 0)
        return CUSTOM_LENGTH.fallback;
    return Math.min(CUSTOM_LENGTH.max, Math.max(CUSTOM_LENGTH.min, number));
}
const ASSISTANT_SETTINGS = Object.freeze([
    { key: "genderMode", label: sxT("zQub44"), help: sxT("mjRqTI7kwFmmF0AG04fptvIq7jD_e4pq75-2_9OplTOTloVyVxsETOREaxj6co8j-1bo8ADpIP2XPp6iV_y2hCcGXmv9CRxOSwafjI"), options: [["female", sxT("CgC")], ["male", sxT("z3f")], ["intersex_f", sxT("-UaYLCbqk1IG1TnGOG_F_1Cw9slL9w")], ["intersex_m", sxT("E44AruBrL7zlXTNZJQa")], ["futa", sxT("JiyAJm3XT-8")], ["cuntboy", sxT("Q84AJyj-T-8")], ["custom", sxT("lJCvd_Dpq57")]] },
    { key: "healthMode", label: sxT("-lFgFfTE_Af"), help: sxT("qB5TFQsWJ3DhDzCO-_H7kl_NSYVyN4dN7rxYURWaHvs2WO_ue3DOi0pfvBhQ8fdFYFo37lghcYhVPWoBI_h-lMD5ECP_lUoMA6PMrCDQ"), options: [["healthy", sxT("MOd7f3PzyT0Duy")], ["tragic", sxT("JMwtfEcY4_ePuy")]] },
    { key: "traumaMode", label: sxT("ivwQ6dD_IDRZ3LKW7w09MFt3LQyj9y"), help: sxT("MkAzdpCjpnWz537Z8NMVIoR845zcaJ9wXj98ALJW7-I6x6XSVkTKfhXgqdj14a_8dXhk7sjfJLVrrs-7"), options: [["off", sxT("CgU")], ["on", sxT("4l7")]] },
    { key: "worldMode", label: sxT("F5A71t66"), help: sxT("3MaNmb7Nq42U4U2dTW6ADERhhQDaay0v27mRgV2ycNp-kT9QSV8d4dE6skJ4CUv2f1h_UT7sAZ9df5H-VKVebZU-qwXQYm1wyDdhVveZPjPVdiYRVzVIqoSc"), options: [
            ["reference", sxT("1i1Gw1L_-ZkyPoqX")], ["custom", sxT("lJCvd_Dpq57")],
            ["modern_cn", sxT("yHvMu7d-XZHr1OOl")], ["modern_hk", sxT("nGJPn_u-xCk")], ["modern_jp", sxT("nGJPnpFxxfC")], ["modern_kr", sxT("nGJPnpuRg58")], ["modern_west", sxT("nGJPnj36ZzU")],
            ["future_city", sxT("AtYqMGB08Ak")], ["cyberpunk", sxT("xlM_dgbONc7")], ["space_colony", sxT("VQjIts9zPyn2EcW4XI1rT-ZY")], ["future_zaibatsu", sxT("S6yT7Gk6zJpIZ_om61a")],
            ["western_fantasy", sxT("hsZrX4")], ["ancient_cn", sxT("UeJPnjzkhcU")], ["medieval_europe", sxT("Kwa3Gnlbnx4HlI")], ["cultivation", sxT("5iWRtw")], ["xianxia", sxT("2e9uPw")],
            ["apocalypse", sxT("BQTGP4")], ["fictional_city", sxT("GtYu9kB08Ak")]
        ] },
    { key: "wealthMode", label: sxT("zPRGfM6zK6k"), help: sxT("c32N2ebSAh_yZQOQCGZhbGYPBIczBLaoVR6duLLb6klFMqsANts47iK8C7O66Zu4mKw"), options: [["poor", sxT("mZBCDswzfS1JRmnImjDCtw")], ["ordinary", sxT("utB_uaRxq57")], ["middle", sxT("BZfXnmjv_Af")], ["affluent", sxT("U8GgvDwzfS1JRE2jtLgrt4")], ["elite", sxT("8smX3ZtFTTy")]] },
    { key: "villainessMode", label: sxT("AA3A8fdq_AJdVC5jUwZVpm8lSq01qEqd7AWphugJlbG"), help: sxT("0sHFwWhAeJlqxaYlU020EEciL0kz66fKBrFiLfW0lpjrBJO31eEfRcPDPEfBB3N90x2Ja5w809hnE14bxHf"), options: [["off", sxT("8YJxKy")], ["light", sxT("isI8X4")], ["standard", sxT("rQEk4y")], ["strong", sxT("NhRDQI")]] },
    { key: "momaMode", label: sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), help: sxT("nPlXOLEf-cKvEhBLmvBUZi0z5RvGfXIJECmyBWBZgdu7YS8gXPms1jMn3rI"), options: [["off", sxT("CgU")], ["on", sxT("4l7")]] },
    { key: "detailMode", label: sxT("mQf0iZRFKAk"), help: sxT("2_id6C_wgFaMiryBfGCFNo017O7Ggn6cF8DjPIvdnovMy2xCscFTgksk1EPFF31xzJC-p4"), options: [["simple", sxT("9p25Ay")], ["standard", sxT("rQEk4y")], ["detailed", sxT("ELKkY4")], ["ultra", sxT("tXqdvnBe")]] },
    { key: "outputLengthMode", label: sxT("RlnudY3zt5k"), help: sxT("Lqptrzh49FqKXGB_qMqUBKyjBuhGqn0sKDPa-HLanEIcaWIQYnskYeuAJXoIei9jf27Hj7CsCtqWrkiSgQq1qO2IarPjP_jJrLeFRLYeNRE2mGo-GNIHC2Sc"), options: [["short", sxT("bUNhq9F3tUPkGY12eDBNdCkuVIdZxJqBCcpcqonB")], ["medium", sxT("35dhq9F3tUPEGY12eDBNdCkumIdZxJqBCcpcqonB")], ["long", sxT("AyWGtRoVOEhmmwHTG_lN7KRkMzUEEdjOhWEiUy")], ["custom", sxT("o1Kppv_A")]] },
    { key: "adultBodyMode", label: sxT("8etSuvj-GivFEUdw"), help: sxT("RhfXjU5_TkyFXgbMRPBtPKhW0yU1muJA02OpuJOmaatVFAdgKohfUy"), options: [["off", sxT("HABl17LD")], ["aesthetic", sxT("BYzSjI")], ["detailed", sxT("fhKUDy")], ["explicit", sxT("ppPXt4")]] },
    { key: "nonHumanMode", label: sxT("osQunjtOvuU"), help: sxT("6eEa81VBuM2qSADwl-FWdtjCvqj-4HsA8Nc1RqJX_doXMDM75a7NhlMRsYrJ_kvwqqJ4CL7wHtKmxsRaqlZXHzepYXYMqGyxlR_ZUAU3Ea9"), options: [["off", sxT("HAAtSBjc")], ["on", sxT("aH8sDw")]] },
    { key: "analysisMode", label: sxT("OSjCgpD5UfC"), help: sxT("HonyDACq3XupWoe0zEYEIu84EBo1cjyLdb3k5Lt-a4JW3cV8AV-eFsc2OMZYzh4wZgvV8oP0"), options: [["off", sxT("8YJxKy")], ["on", sxT("7ZWOqI")]] }
]);
const BY_KEY = new Map(ASSISTANT_SETTINGS.map((item) => [item.key, item]));
function settingOptionLabel(key, value) {
    return BY_KEY.get(key)?.options.find(([option]) => option === value)?.[1] || "";
}
function settingLabel(key) {
    return BY_KEY.get(key)?.label.replace(new RegExp(sxT("kYw6ZqLHmm8Gzw"), ""), "") || "";
}
function cleanModeChanges(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw))
        return out;
    for (const [key, value] of Object.entries(raw)) {
        if (key === "customWorld") {
            if (typeof value === "string" && value.trim())
                out.customWorld = value.trim().slice(0, 4000);
            continue;
        }
        if (key === "customGender") {
            if (typeof value === "string" && cleanCustomGender(value))
                out.customGender = cleanCustomGender(value);
            continue;
        }
        if (key === "customLength") {
            if (Number(String(value).replace(/[^\d.]/g, "")) > 0)
                out.customLength = cleanCustomLength(value);
            continue;
        }
        if (typeof value === "string" && settingOptionLabel(key, value))
            out[key] = value;
    }
    if (out.worldMode === "custom" && !out.customWorld)
        delete out.worldMode;
    if (out.customWorld && out.worldMode !== "custom")
        delete out.customWorld;
    if (out.genderMode === "custom" && !out.customGender)
        delete out.genderMode;
    if (out.customGender && out.genderMode !== "custom")
        delete out.customGender;
    if (out.outputLengthMode === "custom" && !out.customLength)
        delete out.outputLengthMode;
    if (out.customLength && out.outputLengthMode !== "custom")
        delete out.customLength;
    return out;
}
function settingsGuideText() {
    return ASSISTANT_SETTINGS.map((item) => ("- " + String(item.key) + sxT("T67") + String(item.label) + sxT("sRW9Hw") + String(item.help) + sxT("xdSqNlla") + String(item.options.map(([value, label]) => `${value}=${label}`).join(sxT("4qk"))))).join("\n");
}
const SPECIAL_WORLDS = Object.freeze({
    abo: Object.freeze({
        label: "ABO",
        roleLabel: sxT("BGkGnj3LocQ"),
        roles: Object.freeze([["alpha", "Alpha"], ["beta", "Beta"], ["omega", "Omega"], ["enigma", "Enigma"], ["random", sxT("gPs7zw")]]),
        traitLabel: sxT("wAYgDlLn")
    }),
    sentinel: Object.freeze({
        label: sxT("_ZB-qI"),
        roleLabel: sxT("ds3XP4"),
        roles: Object.freeze([["sentinel", sxT("_ZAY4y")], ["guide", sxT("4HzTTw")], ["ordinary", sxT("1EdoNu_i")], ["random", sxT("gPs7zw")]]),
        traitLabel: sxT("PUPLy4ih")
    }),
    beast: Object.freeze({
        label: sxT("hH87P4"),
        roleLabel: sxT("ChW5vI"),
        roles: Object.freeze([["human", sxT("HY-sF9OkLuk")], ["half", sxT("LhxX4y")], ["shift", sxT("xdZjS7BP")], ["random", sxT("gPs7zw")]]),
        traitLabel: sxT("hHJ1Ny")
    }),
    custom: Object.freeze({ label: sxT("o1yokR2i"), roleLabel: "", roles: Object.freeze([]), traitLabel: "" })
});
const SPECIAL_RULE_SOURCES = Object.freeze([["reference", sxT("2lW2n1tXqBk")], ["own", sxT("o1Kppv2r")], ["common", sxT("YeF38vTE_Af")]]);
const MAX_TRAIT_CHARS = 60;
const MAX_RULES_CHARS = 4000;
const clean = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
function normalizeSpecialWorld(input = {}, { hasReferences = false } = {}) {
    const type = String(input.specialWorld || "off");
    const spec = SPECIAL_WORLDS[type];
    if (!spec)
        return null;
    const role = spec.roles.some(([key]) => key === input.specialRole) ? input.specialRole : (spec.roles.length ? "random" : "");
    const trait = spec.traitLabel ? clean(input.specialTrait, MAX_TRAIT_CHARS) : "";
    const rulesText = String(input.specialRulesText ?? "").trim().slice(0, MAX_RULES_CHARS);
    let source = SPECIAL_RULE_SOURCES.some(([key]) => key === input.specialRules) ? input.specialRules : "common";
    if (type === "custom" && source === "common")
        source = "own";
    if (source === "own" && !rulesText) {
        if (type === "custom")
            throw new Error(sxT("1pk8wEIcFHc9y9yz5jgOlOaH3n5c6FwttTVkSZZA5WhzLWkG"));
        source = "common";
    }
    if (source === "reference" && !hasReferences) {
        throw new Error(sxT("iYq6BSatYMlHl3kcyApbIIffY_oxIAExZWLqteSBcg3wwxbskeHto7p1_zbzeaIITaqy_7PhixL9lUGcsvE_KYDU_6nQ0iTEFMk460vKPjW2yfLE9PI1DBsPXgpy8sKto0WTqC_c"));
    }
    return { type, role, trait, source, rulesText: source === "own" ? rulesText : "" };
}
function roleText(world) {
    const spec = SPECIAL_WORLDS[world.type];
    const found = spec.roles.find(([key]) => key === world.role);
    return found && world.role !== "random" ? found[1] : "";
}
function specialWorldLabel(world) {
    if (!world)
        return "";
    return [SPECIAL_WORLDS[world.type].label, roleText(world)].filter(Boolean).join(" · ");
}
const TYPE_RULES = Object.freeze({
    abo: (role, trait) => (sxT("BxUwwTbqHyQJWq5XEdie-mnuh0VDuAuIpUHGIuiAO80zxMGIHhLMpcqaakDo2-xPg0XhrjMcmS5dW0vepdEEkVOFbuSXbTPIL-iyMdgO89Cv1TVNOgPpbuhyeS8htysvh_nEXGICROX-7pZujEL6N08BdKaPFF4SWzEjSOzTs-irlmUDkWrBEUdEsmYUu3ArFBB-N8xvcADhuDmDh-4HurHk4-RLMeHPveBh-bp9PCX4MGIr1SKLkdTp-KHZfyvVR3OmiapjRf489-8T") + String(role || sxT("g4q9y34U3GipWcjcwETI03wSX-fE43Dg3a1o7scA4x3l_KvVtV0WghXXvwk7SOkGESD1LuS-")) + sxT("TAueiTwz4aiQuwAW37-sNQUQf1Iq2Me4X7ToJ6o053yiPy") + String(trait ? (sxT("XOk") + String(trait) + sxT("q5uf3ETTXWXhX7_4pWI-CDp_HaXVRzghRvgfu82d4DpJ3w")) : sxT("SNdAgY5nkr_nDVfQ394sQ32AKFE7Fewcr4SC5S5mPDXKdZt4EqgBY_lixK9eARC3yQdBasGREmYC4J1hTeb0lPpjNEd_eMmRLKrLlqbJybluT9x9")) + sxT("3_dr4Wjb_zphYN_el6GA9PU2Q0TXj0bX10AC_DDmgOntBHPQOSoL3o9heQZcXAMgyWDoRT2qg6CVdlxKuBVR_GVpuuUbVPIcpaKPa0xmrJNKZ7Ya9yrk3hW1XmijymYQFLoha2BI5phDwrJdm0-YpZNX-FoPY0gMxHoO-XZr4PlKAFPx--p7O-ij6aktr-L08p1Dewb127gxN7DON01A_YArwMY2I76waG1k99TLCTqMfUae0ULMGk2j4WL1bdaccz_Gm5PxdTENz3itR_ThttnjEaqqyt7b-LVBsuhHEKeZYh1ojc6kLh_yXpsN6BlE4WpZ0DBSmqDYKM_jEPitOIVgu9thhgmKmgvxtT6-MV_RrylhLka")),
    sentinel: (role, trait) => (sxT("YkWKgL5Q4fYP6yWVyyG5T3A7mkAa996SpvnZ7MD65NI8fro19LJQoLlaDpDxI_cDfo_yQkBSKAbW9aEGIzfJhVA6urEgL9-lbGYvkczaEHY6AY-huIDFUHmQhKTimzwCY1YB7ivIz17AKNoascZYNfATP7BH9dONfS8suRxhZ3TLIFiiTnzBErMrWd9") + String(role || sxT("jb0qxu7LDZnCMf4tuZ99AJXDwFgkNAvM7TYLtyZYD6bbIMaA41PkW5j70Rq76w")) + sxT("TAueiTwz4aiQuwAW37-sNQUQf1Iq2Me4X7XzbdL5MLkiPy") + String(trait ? (sxT("XOk") + String(trait) + sxT("q5uf3ETTXWXhX7_4pWI-CDp_HaXVRzghRvgfu82d4DpJ3w")) : sxT("SAieFVgko3ELciUf5LoftTITOVY7H9xSwajtjCPovBu3NyWl2bwcJ2n4rzzuWn2n9CIcDm9fBIKAohqJ9WLjsqi6KM-XHxJdUgdxTUdIeXDNVGsBlabvWeuExthqrdxf")) + sxT("BKE1j5ND56qKr_rX9tMtmpqQybXd0fDjeNcsgrOx6zGeW2_8Yj8P-9C5JycKYdFTmpvE455H2YnrI7JsuI4or36KfSE41syRt57A0As1wXdawXIgSLnnVvtPG8zNyZ7xa61gr-PlqRxy3XOlzqLBuwfSBLXSaqM5PECNoaGDXkYIj3OVljg53kMJ-zzgN9FTLKw8fIAOhOe7KVDk2IGmB1bV3NMob-lOpAOFvCbYYI4_tPZXSQWh8RWBN6nkN6bpF0HNB-BYGOxZr4")),
    beast: (role, trait) => (sxT("m_YNJWFiaL0seZY7I08xV06F4M05KKs8yzU5xQEMosryhW2DQDNvMV5faiugII-oR7ql_h3ZnPVeIBx4TSy5ci0TUtAGne_RRRhIrZF2WTUAc9sQGky0OAQjSem") + String(role || sxT("Uzgg5Hh-WAKivcc955M6L8tY5KG")) + sxT("oN9DBEMO2iQ6QHj349T19IOVhPy3bzfBG5-ShXlmx3G") + String(trait ? (sxT("XOk") + String(trait) + sxT("q5uf3ETTXWXhX7_4pWI-CDp_HaXVRzghRvgfu82d4DpJ3w")) : sxT("_hXlnnH1VeXqEmzbczPynU6mS-KEP32YC2EbOBHN26Z31RHJK1U18pl3qn729y7IKCRvyqwwsp1BM6CI4iTT03nfsEpgAWy5KgpZk7OhTyf")) + sxT("mX-NQX8m66UFQGpgxvpqB1d1MGeyiqcHsEcbmfyE2DDdSpyaeMESKRJiAoJxm43mDJSmBpldbyJDGoyUgpyVfhd_vF_xr9L5ttsG1ZQ2kyq7Fx89muYn7T7d_1OP7otYoAajMsQMw0NAxzDIGbQk4LSycHKbGWVHPYuRA-emxIVXW-S7xQSJmaeWrDRCELYaJAKGbrjGJ87DuHV2eY6QGOY8MfwmGqBHPJQlLKIi3Vg1DDak81q23rCVAjD0JG_HdPNlUJA6OGlVHAmwfj32-qxyG23dRUsLhBny6AG2")),
    custom: () => (sxT("tsiSwq9CFGbUQ34k2M3CAaM-Yh7-7umhXpTR-0QvUL6SatTTIKwSgbOnOxKYQLuvYJcrjdMweUwkaWzzHZFCOOnTVB4sN4HqWzf"))
});
const SOURCE_RULES = Object.freeze({
    reference: sxT("DW-hzE4rpp_LJAOkWMf_NbCxzFVXSua_C7v6Ja15hvL4r3qgSWbzTj3gmQi87HlvE4_r3Uc-qxpQEhTYFdAjKWuSYOpmlOF-tGRixTrbt1kkU-s2RocVtBbNiidf-vGBZJbxHPnq2rvN5WuBChexfqMRbhxNJdeYA7JFiJm6WcqWp41elpOwlegA"),
    own: sxT("YWqK9hvSKfUom3eeqmL1HmvwS56VtJ5wvwfGuE7UWEI0AyPOdjFD6gWMT4FTHuUJZUJKlWLjnc8Y92FvrnWvg9OT7XhO-Vc_vjtcFYji3VGzihcZ7POibaf8Oc5OToNvZTFQcqiOSe1nsBVv5VZqYzLjI9a"),
    common: sxT("QHZm-P6AvWfMfEjiDlSHHSC9mpBT2w31X83mCinvp-oSXiuZvH9QHUblpEcdVIuz3aIpgEmK40s-GcvTOgnLHclkVi_vcz4LyS9hwTRFi1X0O9XH8rpWX3vpg6hqtRvyTN1P0KEG10G16kCO9o-mIPie2sCFowCDYsgOdQJSC1roBAlxhUsEXjXeiQYJhPwBWTSrpJFgSjb-TDOF2gDavIDFd7FGCA0AoI_lYpt3vpQyh9JOqvM0XA6n5fssePoEzZfYt7-KJYk-3R_TN0J_HA51L3ABTA9j4uzUAWOVhoDP2DleC-_uPtT9UOXl59yzehC")
});
const SHARED_RULES = (sxT("_hPcs4iNMoWBG595vtUcpDA7WG0GMIeGnM82vXao5fWGQw6xutAHs5Ql3EITgpyFYJ82Q5tUHnuy49xZ79TE4_UNnNzOMwmEPQbeVM4eGbCRB2z2XAYwRbGButuBmDDULY6kq66G0EinR-3ai1G351mWMXEVS5dsd2qhQEKflMF1P7-_cxS5ivIJGHt33-_SQ6Hw8FAvynEO8fVFj5JUcVglWl3TU0aC-gyHY70HU-If5XITJGAHp7FcgXDLErThEgCcDYZmDPveAh4WcybMJ3NoIfsqc3KfQ-drG1jQD-Dflq3fmbiR17Yam1V4wN8PDMEWnifihLow9QAbxr0pl0n5wM7nddv2TzONSZcAwcAfGoMCyK8J5XATYfikHGVqMILUB6q2mtOb-ux8O_-a85FzrPy_Cq8Fc9EDvCdBfcnYzZ1Q7J90aVv0JiTfwgcK7i3FKvycP9mKipRS-Oav-1YbHkQYln0tBk6qutKTLMPUvX2aksjnRgecBoC6sfnOTiEicRydyvDW1wR4OeiylM5bXOJPteYtxCzPI9sDenHJPCFg6SuLLvayN6YAcWELHZFjNV09BOpNi5du3kEnzu-kFoaBFmkpKxmWBi3UkvAcNyBsSVFrDWJgNW3aVxPGYvNTqKZehag5GHKmIuTL0iqLITaNHpoXbmwEPOENic6aqRvWpkhZdesfdYrEbe-j3dFo-dmCxkjQurp_c8jv9yNe73aWl7m0mGMI-yKUwoP3a3CF7uJ_7UzDTEh-sQDRZ309E6DyF0tjJupVybqZNTGFs9yf_kuq2uK1lF-RB7W7toowCo2XjE2jTP3ZIq0NAuWzhUd6EYk6fVmcS_akTpoivgukSF8j1cxkf5lw3dcy1r5QipXldnX7ORPS-ulBgwDrobUWb_HIagqiJ1oeEIA1xzOWp2QN5IYXqCFfqHMNuckuzIk_61QR8g-0B89zRhpIMw6Yg21y_jBaFNSDh2985v_mOeHaHvSFPAQa0G33pVOpl8QvJ1aFOR6eWuz4"));
function buildSpecialWorldPrompt(world) {
    if (!world)
        return "";
    const body = TYPE_RULES[world.type](roleText(world), world.trait);
    return (sxT("AmFcECvEUJ5isYRHBDTc4FGQIN5XDRZrO3qiKZai683nSHgL8w116ThVPPMxOxT3euegwgs6GHDgEKdj5r9JImEVid2qmZt_sbm0p-tiQPDq4Yvc369EmqSKq1pfdyl6nEmfaMjMxlY2eAbFJnnMzHAbRCFDA2gFwy1hcI5mmf81nQbuYEq6umiuitexrGALz93cUnaeLoHC6GFl8JpCQ2lf5r6hACK_21GkprQxs5AIPuajIgwVmZjLr0x1wfpc82uIpUQtsehPWYolC-7DO1oq6UL9izrADSPch_Qafyf") + String(body) + "\n" + String(SOURCE_RULES[world.source]) + String(SHARED_RULES) + "\n");
}
function specialWorldUserLine(world) {
    if (!world)
        return "";
    const parts = [(sxT("ZC-EDyc9tdTJXOxEg6AT8_WRPZw") + String(SPECIAL_WORLDS[world.type].label))];
    const spec = SPECIAL_WORLDS[world.type];
    if (spec.roleLabel)
        parts.push(("" + String(spec.roleLabel) + sxT("sE7") + String(roleText(world) || sxT("WEeADf_A"))));
    if (world.trait)
        parts.push(("" + String(spec.traitLabel) + sxT("sE7") + String(world.trait)));
    let text = ("" + String(parts.join(sxT("sF7"))) + sxT("EoC0btn7uvD02J_UjF_TjaX0ldSQ3JwJACZdm1FoRGlixSmhOgMf9pOIgsI"));
    if (world.rulesText)
        text += (sxT("mJ23y0VC9A2fT3yczO8axxf8Xmf") + String(world.rulesText) + sxT("onD8rFHrZhVxgDiVJWQeJZvMCirL96KR8D7Pe4"));
    return text;
}
(() => {
    "use strict";
    const relationLabels = Object.freeze({ stranger: sxT("Zodl1B_i"), acquaintance: sxT("xvXjJVg9j5uxO4"), friend: sxT("sQqj4w"), colleague: sxT("1Z_d5s9zPyn2E6ezNX3NYF-G"), classmate: sxT("PZA8Tw"), family: sxT("nhy7P4"), partner: sxT("LQC7P4"), spouse: sxT("Xq2YBfFSBqz4uJ6Cs2G"), former: sxT("lHbrP4"), rival: sxT("SH1jv4"), custom: sxT("lJCvdKbd_57") });
    const text = (v, max, label) => {
        if (v == null)
            return "";
        if (typeof v !== "string" || v.length > max)
            throw new Error(("" + String(label) + sxT("4hgEprD8C2c-pCBI0eVZO4")));
        return v.trim();
    };
    function normalizeRelationshipContext(value = {}, references = []) {
        if (!value || typeof value !== "object" || Array.isArray(value))
            throw new Error(sxT("fYHu1-uslgbdg6DshuBUSdDl"));
        if (value.includeWorldbookNpcs != null && typeof value.includeWorldbookNpcs !== "boolean")
            throw new Error(sxT("AJJUB8S_MsRh2erACKIbn4SrT82F_4"));
        const relationships = value.relationships ?? [];
        if (!Array.isArray(relationships) || relationships.length > 12)
            throw new Error(sxT("wAeocKmUTig3mO-T3edmZ4vDm8Z2WMwNTBmA04"));
        if (!references.length && (relationships.length || value.includeWorldbookNpcs))
            throw new Error(sxT("7Sc2a9ybfNlsyvnZJEyLC9eb0QMWFuIMRv9akId9bBA9i1yWj1r5coDr8oNYA4"));
        const chars = new Set(references.filter(r => r.kind === "character").map(r => r.character?.name || r.name));
        const seen = new Set();
        const selected = relationships.map(row => {
            if (!row || typeof row !== "object" || !["char", "npc"].includes(row.targetType) || !Object.hasOwn(relationLabels, row.relation))
                throw new Error(sxT("nDeNjYYENwzFzoCyOJc2gmWnPel07lLo"));
            const targetName = text(row.targetName, 200, sxT("ZSZrJlzW9F9"));
            if (!targetName)
                throw new Error(sxT("WaTZMnW7X0ivkTf0lkBMYMRC6vV8p6zVxrIVw91hj44HhTqZd8v"));
            if (row.targetType === "char" && !chars.has(targetName))
                throw new Error((sxT("0KHQ9vhyd1afzw") + String(targetName) + sxT("lf-60T0Tcx0AfgNDvCmPLBuqEMi-jAuneClI2utNXsbX5YfJd8v")));
            if (seen.has(targetName))
                throw new Error((sxT("0KHQ9vhyd1afzw") + String(targetName) + sxT("aphRevXgGtufPFnNBokIFO6uRDTF_4")));
            seen.add(targetName);
            const customRelation = row.relation === "custom" ? text(row.customRelation, 1000, sxT("lJCvdyjg06y")) : "";
            if (row.relation === "custom" && !customRelation)
                throw new Error(sxT("zWuVSPZ016qQYuVPCBrSgoOBqVf"));
            return { targetType: row.targetType, targetName, relation: row.relation, customRelation, notes: row.relation === "stranger" ? "" : text(row.notes, 2000, sxT("4J7Zoe0c6Y_PPquw")) };
        });
        return { includeWorldbookNpcs: value.includeWorldbookNpcs === true, relationships: selected };
    }
    function buildRelationshipPrompts(value, references) {
        const settings = normalizeRelationshipContext(value, references);
        if (!references.length)
            return { system: "", user: "" };
        return {
            system: sxT("XCAmOu8CXwf_cOL-ZtV1U6JJFgrbzl6RUHwqdR8lsxUYDTNnoBdNXaQA3xukf8uqosrtZOHimaB__LJpdvkAIv70wQLDUzORZZZ354EUdd58cbDw06l1QIDbSTcT3lgCe8EIJk6mGRqvQM2R0P4biRR_3iLMrlmqhNVSszLqzHmGOZlYaXvEytNJV2qZUIaByGDux7DP1hWo8a3To64hTDuvoku3NF8sZYD8FsnwN8E0w5RjkdDm1aUg2ifuvlfUQEFOjziF7qLboP1Q0v3av7YfWz8cMol2joit0MMv1GBFrVFh0va67BiMgeG_z8RSn3gkE5SuTTB0qbTgXvRLs_bGFk8HaUdBmlOk44dOOqFrzbrPAjS3AFOvqynVMqJmdcNUBdzhJxoetjvto39hWlAEa6WRef7zW6dE-MSkrZG7wnq3Cs_NmxKnAuhJ6qE-Cvh3qqbp8HU7c6SOGyM5BwmPy_w6Pm0_ur9guse_05W87CVRbSGI7ZUIiQHR173Dv_4kPo5hhT3HYMEd20rtjTv2qOzFJs-x52JvLgEpBh06g9kvUDQnh8JQ7ZCqmyR-SB4D0QYRVJDyVnwNgUgQ1iMlq6_GFtu7sQWA8f0VVoDhcvcaIz69lyI9zCW_DBP20kZy-ibNiXm-XM8E6jZixcL9jgsCVmt6O4HXABv_7Al0N3jVRYGzNQAylAUrIi8Jpe8GRAwOGWIc6z5hCOyNGGY2Ml4kJ9ivCcFr0ANqtgHAkTfJR6ewXs8zHUS0NrR8mdqItm28qKUoYlByPDGH1IObJ_CUxipGNOoAWRVpSUSCv7bfr0_SyghL6O6FJpuiixz7BiX7mbzofFrOMToOx8Uvu36szngh-lUy0QM_T5MBQZ7qTpyAMwKKjjlduSQTzdN6bJ_1E4sgp5hE6BEdAveFd2PfADdpD0VuFrY5PNpFfQu7IUMwyzPzSmRfhwJ-wfHOK08Xg1_wZO5RUlU0Mzg6Yk0cydc16NfNSb5DEPFxr_8gLY7uMEdGDCYv-RGCc2PxlKnSwiDvO1mcTP1JAvlA_j6_cYJM10GIOhd9eT3MoIuXCnV67DcmUrZ4274ByFXeaUJAKMJLO21-kqm2S6c35qL0jDlk85LEBMr4J86hEn8dDtyErdro1ljNCz2mMnxxF7r1dSencdn3JKJ4wnzXVXFaMNNMI8SOk0vKeKgPsO9H0pgCo0mA6NsuM3svLum7v05yJ56Tl_OfuzKkzaTkO0EN0t_BXSqT_lKPjSvZ5ONQpiYxfIv43AuhStFTCWM18SB6DOTH9WIDKJar0zIMZWjQkNlciaAePBJOLFALIJ54umXL0UcmfoF9wW7aVJzrchmTGQ7yBWxJBTplex2GH5bmi5V-VFX7id25iDuNISF3DrjEBe89MJrTywnRJDkpz6PEswZdxlLJkjTI34uu_NYHpa54CwXaaJyjTxm6xTNOeQyN1mVd9Ak5dI-Bx2pFTydDfHTfkXLsoXqU8-R0Dp2Gu3MqpeHiVjlTYZ93WVjhTLJXZFsDW4cV2FOrONd4h2zymwpkdMKPTVJUrgb1NtF5W7MgUdwLxu0kr-ZZGVzQr8rnmnZCJL92pdF2fHqE5kJp02lraL1zJj5zJIWbjLnHYhw5cAlxdI5HSB_uqzZH2K9ZsJtceqjFiTKMYr-NS9M-1Yd50PobMDD1OzZASw7O_dETLvN7xE-8Z9Np3G0D2VIOsvMls9JgkVjzwLwsWMNcylpc03jN9uWG4ThhnqqoyG50wC7D0w"),
            user: sxT("2S1Lfv-wnE0xY0lezOhIixXlXmf") + JSON.stringify({ includeWorldbookNpcs: settings.includeWorldbookNpcs,
                relationships: settings.relationships.map(row => ({ ...row, relationLabel: relationLabels[row.relation] })) })
        };
    }
    globalThis.SuxiangRelationships = Object.freeze({ relationLabels, normalizeRelationshipContext, buildRelationshipPrompts });
})();
const { relationLabels } = globalThis.SuxiangRelationships;
const MAX_RAW_CHARS = 80000;
const MAX_ACTIONS = 10;
const MAX_TOOL_PICKS = 3;
const text = (value, max) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "");
const block = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const CUT_REPLY = sxT("aZZ-O2iS6o_1QMPS7fehqlGjG01cIRHtff1inGURazOLF0_L3aq7gUgWHiEzc4_srfUH6Dl9EiG3TJmVsUozOeuhTPlJU1Zc");
const CUT_NOTE = sxT("E_0DNZjeOYo4yW9SLM3CAbl3_i8MzAuekGgSJdNG49XqMZ0DkMJin3Ulx0FBtR0vJ7UtX_ORq-OC5zqRhHQg6PEHJf46X7cPWzf");
const CONTINUE_NUDGE = sxT("TEEhVVcE--enkK6ARBdHWNVEX1PDt1MjGYoXJYXQ7F80AZtKSsuHOfdBq494ujHCZvKf9oHYMo0r9uzcPZCBv4TLzoK77i1sjG2leQqIySx-OqNA47jEfj9QnPheLYCPKeBjUxndcHA2Ptcgxl9-Ybh5W8G");
function extractJson(raw) {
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
function readReply(raw) {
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
function cleanDigest(value) {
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
function parseQuiz(raw) {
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
function parseSwap(raw) {
    const question = cleanQuestion(extractJson(raw).question);
    if (!question)
        throw new Error(sxT("JrZnvBHNfFksX3WuoL47fgeB5GSAPVLo"));
    return question;
}
function cleanAction(value, { people, tools }) {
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
    if (kind === "tool") {
        const name = text(value.name, 20);
        if (!tools.has(name))
            return null;
        const ask = block(value.ask, 200);
        return ask ? { do: "tool", name, ask } : { do: "tool", name };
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
function parseChat(raw, { people = [], wants = "", tools = [] } = {}) {
    const data = extractJson(raw);
    const known = new Set(people);
    const skills = new Set(wants === "plan" ? [] : tools);
    const picked = new Set();
    const actions = (Array.isArray(data.actions) ? data.actions : []).slice(0, MAX_ACTIONS * 2)
        .map((item) => cleanAction(item, { people: known, tools: skills })).filter(Boolean)
        .filter((action) => action.do !== "tool" || (!picked.has(action.name) && picked.size < MAX_TOOL_PICKS && picked.add(action.name)))
        .slice(0, MAX_ACTIONS);
    const directions = (Array.isArray(data.directions) ? data.directions : [])
        .map((item) => ({ title: text(item?.title, 20), pitch: text(item?.pitch, 160), why: text(item?.why, 120) }))
        .filter((item) => item.title && item.pitch).slice(0, 4);
    const result = {
        say: block(data.say ?? data.reply, 600),
        direction: block(data.direction, 400),
        directions,
        actions,
        choices: (Array.isArray(data.choices) ? data.choices : []).map((item) => text(item, 24)).filter(Boolean).slice(0, 4),
        digest: cleanDigest(data.digest),
        notes: typeof data.notes === "string" ? block(data.notes, 300) : null,
        tastes: (Array.isArray(data.tastes) ? data.tastes : []).map((item) => ({ text: text(item?.text, 12), from: text(item?.from, 24) })).filter((item) => item.text).slice(0, 3)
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
const assistantParse = Object.freeze(Object.defineProperty({
    __proto__: null,
    CONTINUE_NUDGE,
    CUT_NOTE,
    CUT_REPLY,
    MAX_ACTIONS,
    cleanDigest,
    extractJson,
    parseChat,
    parseQuiz,
    parseSwap,
    readReply
}, Symbol.toStringTag, { value: 'Module' }));
const ROUNDS = 2;
async function sendWhole(options) {
    const { signal, onText } = options;
    const first = await sendReply(options);
    let text = first.text;
    let why = finishKind(first.finish);
    for (let round = 0; round < ROUNDS && replyCut(text) && !signal?.aborted; round += 1) {
        const so = text;
        let more;
        try {
            more = await sendReply({
                ...options,
                history: [{ role: 'assistant', content: so }, { role: 'system', content: CONTINUE_NUDGE }],
                onText: part => onText?.(so + part),
            });
        }
        catch (error) {
            if (signal?.aborted)
                throw error;
            why = error.reason === 'blocked' ? 'blocked' : error.reason === 'thinking' ? 'length' : why;
            break;
        }
        why = finishKind(more.finish);
        const joined = joinReply(so, more.text);
        if (joined.length <= so.length)
            break;
        text = joined;
    }
    return { text, why: replyCut(text) ? why : '' };
}
const WHY_CUT = Object.freeze({ length: sxT("PYFpZYTs25utkWKiiLz5BI"), blocked: sxT("a-2ghM9j6ucd536AEWdKC5r2Za9nRI") });
function cutSuffix(why) {
    const reason = WHY_CUT[why] ? (sxT("T67") + String(WHY_CUT[why]) + sxT("Tz7")) : '';
    return why === 'blocked' ? reason : ("" + String(reason) + sxT("VPQlJMwkTP5eAm8GSnYvQxo3JI6OFA4MS6hp_ynHaEX2IjwnY1ViGjj8jqsYA4"));
}
async function personaParts(persona) {
    const parts = [];
    if (String(persona.description || '').trim())
        parts.push({ id: 'desc', title: sxT("HYfi8Hrb9WU"), text: persona.description });
    if (persona.lorebook) {
        const entries = (await readWorldBook(persona.lorebook)) || [];
        const usable = entries.filter(entry => entry.enabled && entry.content.trim());
        const ours = usable.filter(entry => entry.title.startsWith(sxT("qfljf8J4Cp4")));
        for (const entry of [...ours, ...usable.filter(entry => !ours.includes(entry))]) {
            parts.push({ id: `wb:${entry.uid}`, title: entry.title, text: entry.content, keys: entry.keys });
        }
    }
    return parts;
}
(() => {
    "use strict";
    const MAX_FILE_BYTES = 20 * 1024 * 1024;
    const MAX_JSON_BYTES = 2 * 1024 * 1024;
    const MAX_CONTEXT_CHARS = 1000000;
    const MAX_SOURCES = 6;
    const fields = ["name", "nickname", "description", "personality", "scenario", "first_mes", "mes_example", "creator_notes"];
    const isObject = v => v !== null && typeof v === "object" && !Array.isArray(v);
    const fail = message => { throw new Error(message); };
    function string(value, label, max = MAX_CONTEXT_CHARS) {
        if (value == null)
            return "";
        if (typeof value !== "string" || value.length > max)
            fail(("" + String(label) + sxT("1BY1jdZw1F6gsHYKgcEt0bLEqVf")));
        return value.trim();
    }
    function strings(value, label, max = 100, itemMax = MAX_CONTEXT_CHARS) {
        if (value == null)
            return [];
        if (!Array.isArray(value) || value.length > max)
            fail(("" + String(label) + sxT("j-SmBz-cWuVpSg76gcEt0bLEqVf")));
        return value.map(v => string(v, label, itemMax)).filter(Boolean);
    }
    function looseList(value, { max = 100, itemMax = 500, split = true } = {}) {
        if (value == null)
            return [];
        let list;
        if (typeof value === "string")
            list = split ? value.split(new RegExp(sxT("8jv76uurrWvUuhxzvPG"), "")) : [value];
        else if (Array.isArray(value))
            list = value;
        else
            return [];
        const seen = new Set();
        const out = [];
        for (const item of list) {
            if (typeof item !== "string" && typeof item !== "number")
                continue;
            const text = String(item).trim();
            if (!text || text.length > itemMax || seen.has(text))
                continue;
            seen.add(text);
            out.push(text);
            if (out.length >= max)
                break;
        }
        return out;
    }
    function characterData(data) {
        if (!isObject(data))
            fail(sxT("7Ltlv4D4eLEdg6DshuBUSdDl"));
        const out = {};
        for (const field of fields)
            out[field] = string(data[field], field);
        out.tags = looseList(data.tags);
        out.alternate_greetings = looseList(data.alternate_greetings, { itemMax: MAX_CONTEXT_CHARS, split: false });
        out.group_only_greetings = looseList(data.group_only_greetings, { itemMax: MAX_CONTEXT_CHARS, split: false });
        return out;
    }
    function bookEntries(book) {
        if (book == null)
            return [];
        const raw = Array.isArray(book) ? book : book.entries;
        if (!Array.isArray(raw) && !isObject(raw))
            fail(sxT("iQLCGDuhrqgx-rf0u8AFY97QEHogRZ5gjMGVw9SUagiv_3G-d8v"));
        const items = Array.isArray(raw) ? raw : Object.values(raw);
        if (items.length > 1000)
            fail(sxT("PLP_5-zDvPFdB75TOrkaM8G5Mt6kTbn7qXomqv2HqE1yjfeeOTBT7DY5"));
        return items.map((item, i) => {
            if (!isObject(item))
                fail((sxT("5Ib50bg3EfQfzw") + String(i + 1) + sxT("srzt7FCos7KpZXbshmG")));
            return {
                title: String(item.comment || item.name || (sxT("yzn01Vla") + String(i + 1))).trim().slice(0, 500),
                content: string(item.content, sxT("5Ib50bg3d6NYa4")),
                keys: looseList(item.keys ?? item.key),
                constant: item.constant === true,
                enabled: item.enabled !== false && item.disable !== true
            };
        }).filter(item => item.content);
    }
    function parseJson(data, fileName) {
        if (!isObject(data) && !Array.isArray(data))
            fail(sxT("UYlGqHz3oCPHGQsUF4bGvBtMW3W6YZ84X8fJoVU3"));
        let card = null;
        if (data.spec === "chara_card_v2" || data.spec === "chara_card_v3")
            card = data.data;
        else if (isObject(data.data) && (data.data.description || data.data.personality))
            card = data.data;
        else if (isObject(data) && (typeof data.description === "string" || typeof data.personality === "string") && typeof data.name === "string" && !data.entries)
            card = data;
        const warnings = [];
        if (card !== null) {
            const character = characterData(card);
            const entries = bookEntries(card.character_book);
            if (card.system_prompt || card.post_history_instructions || card.extensions || data.extensions) {
                warnings.push(sxT("W7gtH9oMILkhd7anN6H7f22Ntw6eBaY9aEckpOYXRuHHk4jvjQzrNFWlntRI1XT6_ACKZKkaYw5_8R3r8LSOQLQd5jNvAUCvxfe3Yk-PjHsjqw"));
            }
            if (card.extensions?.world)
                warnings.push(sxT("e78yBjVqZC2WovH4xR2J_-9-6PHijISBHKYw2WSFHoF-huJpisY9avUfClBc8Q5dop7RiQZBM4Q2VWSa6GZR9DMWyJlMR7lSrHwfjI"));
            if (!character.description && !character.personality && !character.scenario && !character.first_mes && !entries.length)
                fail(sxT("9RxSnvY9onR9-oB3o5WU0imBstsVcikSZIwA04"));
            return { kind: "character", name: character.name || fileName, fileName, character, entries, warnings };
        }
        const book = data.character_book || data;
        const entries = bookEntries(book);
        if (!entries.length)
            fail(sxT("J6RIxN-yIohS_6FpGTv2MgOZ8LNF_4"));
        return { kind: "worldbook", name: string(book.name || fileName, sxT("5Ib50bg3j_VUx4"), 500), fileName, entries, warnings };
    }
    const crcTable = Array.from({ length: 256 }, (_, i) => {
        let c = i;
        for (let k = 0; k < 8; k++)
            c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        return c >>> 0;
    });
    function crc32(bytes) {
        let c = 0xffffffff;
        for (const b of bytes)
            c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
        return (c ^ 0xffffffff) >>> 0;
    }
    const decodeUtf8 = bytes => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    function pngJson(bytes) {
        const signature = [137, 80, 78, 71, 13, 10, 26, 10];
        if (!signature.every((v, i) => bytes[i] === v))
            fail(sxT("K5R_iNZpoYXvF0NgQzDmZP3kZzEBEdjOTXQA04"));
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const metadata = new Map();
        let offset = 8, ended = false, first = true;
        while (offset < bytes.length) {
            if (offset + 12 > bytes.length)
                fail(sxT("9i2ofNTVnHNws-XjRFvTxbpzqVf"));
            const length = view.getUint32(offset);
            const end = offset + 12 + length;
            if (end > bytes.length)
                fail(sxT("RXf5e420iQUYvMGTSh1D60LIpjbq5VLo"));
            const type = String.fromCharCode(...bytes.subarray(offset + 4, offset + 8));
            if (first && (type !== "IHDR" || length !== 13))
                fail(sxT("RXf5e420iQEqN7aEFk1qRMDGvJTiYlLo"));
            first = false;
            if (crc32(bytes.subarray(offset + 4, end - 4)) !== view.getUint32(end - 4))
                fail(sxT("bQmLByAulb1Q9acY08cBDWOUD28_RgJ8jsnOQ78asK9FXzkJQqKl0CS2HEf7lV9NtN7-p4"));
            if (type === "tEXt") {
                const chunk = bytes.subarray(offset + 8, end - 4);
                const separator = chunk.indexOf(0);
                if (separator > 0 && separator <= 79) {
                    const key = String.fromCharCode(...chunk.subarray(0, separator)).toLowerCase();
                    if (key === "chara" || key === "ccv3") {
                        if (metadata.has(key))
                            fail(sxT("Yfduj9hbX0hnFPtqmONB6_uqEMiNT9BTeClI2utNXsLDzSIed8v"));
                        if (chunk.length > MAX_JSON_BYTES * 1.4)
                            fail(sxT("bQmLByAulbKfeQCvu3uJji50CTOzObS7TueOcx3VsapQUDdoklQw6k2bjcP8I-cxQNv-p4"));
                        metadata.set(key, chunk.subarray(separator + 1));
                    }
                }
            }
            offset = end;
            if (type === "IEND") {
                if (length !== 0 || offset !== bytes.length)
                    fail(sxT("QpJWB8e_MsWQSkjpAKbm04SrT82F_4"));
                ended = true;
                break;
            }
        }
        if (!ended)
            fail(sxT("sn32BZYO2iQLOSIsuIpv2Oao7GzWNZ6oEAA8Le5ibna"));
        const encoded = metadata.get("ccv3") || metadata.get("chara");
        if (!encoded)
            fail(sxT("HcVD3czdcOVPwmV6gCiD4bt5Tww2ckh6GztFErWUddechzzsN7qxnde0enm4yRSnVrAUtw-hRIocsPgYLK97Ffje_0kjayhF9OruvWssyrglu0ToAddygBWph31eTX4JBOcR9T99pcgezWnurWmbEuSy-loJxTDo3fVfK4"));
        let raw;
        try {
            const base64 = decodeUtf8(encoded).replace(/\s/g, "");
            if (!/^[A-Za-z0-9+/]*={0,2}$/.test(base64) || base64.length % 4 === 1)
                fail("invalid");
            raw = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
        }
        catch {
            fail(sxT("FT1m456BEcOM9ua0VbarUPy8QuVp067Yy6fS28vF_hQ8kXz6J0QJ5LMaH3SYA4"));
        }
        if (raw.length > MAX_JSON_BYTES)
            fail(sxT("o9bRrK4GzL2EV3BbrABLFTVxDYjqyS6Xj1A00TR4GtcFqOcHAkQokxRrI35xBjUi"));
        return decodeUtf8(raw);
    }
    function parseFile(bytes, fileName = sxT("AZq4kyD4eLEUEhMJqV8U88sg")) {
        if (!(bytes instanceof Uint8Array) || bytes.length > MAX_FILE_BYTES)
            fail(sxT("PUGL6lNmP_KHhX-3UfmPParVYPKGbQ8BiGVdAhezbna"));
        fileName = string(fileName, sxT("tFR_EjW4"), 500);
        let text;
        if (/\.png$/i.test(fileName))
            text = pngJson(bytes);
        else if (/\.json$/i.test(fileName)) {
            if (bytes.length > MAX_JSON_BYTES)
                fail(sxT("DyP8t6vePue-TlNPBbC6QHEdkGusRM_qnG7QcvMQPPLki_USz69KVFIG_7FiWvFzT08PX-T8aDQ"));
            text = decodeUtf8(bytes);
        }
        else
            fail(sxT("UyJOeSDUlb2M_JROpES3byWXpIjDwphmASx-TPUpLY7V9w0o-8Dn5Pln68G7lV9NtN7-p4"));
        let data;
        try {
            data = JSON.parse(text.replace(/^\uFEFF/, ""));
        }
        catch {
            fail(sxT("D7ZoS9D4dTA_zju7hOXqxuz-WbVk-su4yM8IN-xs9T7Tm4"));
        }
        return validateSources([parseJson(data, fileName)])[0];
    }
    function validateSources(sources) {
        if (!Array.isArray(sources) || sources.length > MAX_SOURCES)
            fail((sxT("BXw2YBCdkliCQH_CxlG") + String(MAX_SOURCES) + sxT("27-BGgf0wEyBqw")));
        if (JSON.stringify(sources).length > 3000000)
            fail(sxT("OdZubZMGgexyy7zMlB26ktyuPQqzYS8CAHrlCPU3"));
        return sources.map(source => {
            if (!isObject(source) || !["character", "worldbook"].includes(source.kind))
                fail(sxT("uBikRHMGgexV2QBFI-JbvnyuPQqsVq4H-iaibPU3"));
            if (!Array.isArray(source.entries) || source.entries.length > 1000)
                fail(sxT("r0R2NrVGqAG6sxasatDjWU2Rpjbq5VLo"));
            const result = {
                kind: source.kind, name: string(source.name, sxT("agIEMPzW9F9"), 500),
                fileName: string(source.fileName, sxT("tFR_EjW4"), 500),
                entries: source.entries.map(e => {
                    if (!isObject(e))
                        fail(sxT("4hI0vWReVgKdg6DshuBUSdDl"));
                    return { title: string(e.title, sxT("6ptNgV3u_MI"), 500), content: string(e.content, sxT("6ptNgKj6pCa")),
                        keys: strings(e.keys, sxT("O1OJSnRc"), 100, 500), constant: e.constant === true, enabled: e.enabled !== false };
                }),
                warnings: strings(source.warnings, sxT("SeZqdNpbLz9"), 20, 1000)
            };
            if (source.kind === "character")
                result.character = characterData(source.character);
            return result;
        });
    }
    function normalizeReferences(sources = []) {
        const result = validateSources(sources).map(({ warnings, ...source }) => ({
            ...source, entries: source.entries.filter(e => e.enabled).map(({ enabled, ...entry }) => entry)
        })).filter(source => source.character || source.entries.length);
        const size = JSON.stringify(result).length;
        if (size > MAX_CONTEXT_CHARS)
            fail((sxT("Ah9fQfjZU33O6JJaZOziqf_g") + String(Math.ceil(size / 10000)) + sxT("ki1h5HXfW9VIvh5EW5eaxyKDtaf") + String(MAX_CONTEXT_CHARS / 10000) + sxT("hm3duG7Wtfq3xFSoKjgUIGaxPAStPbBqWQtYoJtYPfOSzeRB7zu7_bucKeJnkWS2eGA6WG7n-ykSLdWewvBn1Bus")));
        return result;
    }
    function buildReferencePrompts(sources, worldMode) {
        const references = normalizeReferences(sources);
        if (worldMode === "reference" && !references.length)
            fail(sxT("Y0DMasqKzHdJOZ0lXJ4w_UzgYjdEagHwkFURZNWsblLJik-rGjYEGgRx_7dNnQre8g25D42faDQ"));
        if (!references.length)
            return { system: "", user: "" };
        return {
            system: (sxT("YWO3k62BRlwEJfrF-UpepnewUegSYv6WKfoCwZebnn89DHjdzeBe5U2gvmdOmHBm4Y4Urny1YeRIGvSxklRa1_O2XrrXVOIHzDD9jve7ZvrfsrDvP_OL9n6UU12PeR983bv48L0G57PsQS4vCKQE_GilDARid_9h28b58BDADwlxAwf5kKC6E1rTvgzySTKfo4cNL_pVLR9sJbTkgVzb6ODdcET-pzc0cqE8_UZVoW_APkq3Y1y9GI2yQrUp8DTX1-YpEaGgeED3fq8yvCXzTjPrY8lQBG2-5cl1RnBCFvGXBqI3YkYjvnA5pVHwuGxza5-Ui-iWPGEAdjJ-mFTFCzFrwa60dtKyGZzrH4v7W8Vs2mlLc7v7vcSs1eGTWIATVPgOBAdQpTsIDqtRKIpwMv9v0TWCLslXJg7WSF3iRGYlYPQba9bYO70ZIkjJ8BpdblS2XvD6HFwf8GCbp7or75dsvkrP6tXaosrm0nIdI8K0zeIBcqjpqGyAzMT3O6FfkpngY4YR8-YAb_584y6Y3Ke1NQuMI0NhFyTmMHS91PLqeXdENYxq1sU8eenIsog_ai-3oUMjJrXpG2PMXysrmoQTygj85WFBdSV7xYF3F3rmA_ILLbXd9A5RAjOrHA1hCqoIzgiC8TLv_0rFVbUNXGX2VTeK-_66WiWLxx_SH5f8ceEgbMp0sP63sqt2fW86txXRfJfHBBa6FmUpCwr88tPwYZX2OhoFT7moAjx8Q5epsv90U6movNWdnM6-FjIXrT0FoHbT_L3AKR7HhT8E1NXd21NgrF1bA104qitNQR8WioFOTB8B51Pj7DqyrP9qf0wCVpKsf_a1uJgKZFzJBOB5PY4RNbQR6BIhGvxDsEJbsVAmTEQxT-5uht1X4RTZnuPXCxDd9gLLRStSoH-nubVtt1t2k3BmV_N9551Ylk8n0ZgYN5hKt3j20PbDJs_asQAvY7bXTqCZjtMQ2VcnUyoWjvmanOF1A6x3-cispY2OfUl21OxA-PPE8N64ovFntFDwifCs7yDQIJUTRVKeLWs_FO6FmcakLVgbAgWrx85cW3V7TI2W8fny") + String(worldMode === "reference" ? sxT("-8HXIBIWbJVi9CHGZphr4iNjpoK58DP12UMBAa7CvfUft6VU7UkJ5k9Ee3EwnWgECdstAy3rZx88NMKN_0fccvPYBrzJDx2s9y3qZzCAuKVd5xGixMRNiWTuHC9z8mqiLPeSzDKlvLs3P36_AMsWSYJVCvMcqCO6b_JdtcJEcShTLfSt9MNhcI11q7OEBwYqbE1iMo2Hu2XYwInCYmzukeX1QCHh24") : sxT("qk2htlPBRykrfPh9v2IZt6mKmvIbn-2bn9wubGDwghWVuk5bt8vFOJESSyxU08IOkGZE4F1feCkiL-OPkwGH2m2BRf64CSTEHONbuq8TGxgJBhTL5m16nd2PqguU-bSLp07niU_c")) + sxT("_zOCTQWWHnkP4GnhB1Vyb_c4YNXT3_Hiiadii4Apoz2BRpaTaJ3EGVqgIZJZuJSKTC0rVUldA5oHxpSXzg0SMwo2MiI99K5djk4PAcI1gyzOMz-cMXOO8Q0U07qyTnjcCSORmIKGd458JPbVEok")),
            user: sxT("9fyJ3oJK35yUbDklbYDI_dwHul2M9thXRjhr_m05ZEgBgr4rq8Wb_6tc65df3bCe") + JSON.stringify({ references })
        };
    }
    function cleanGreeting(text) {
        return String(text ?? "")
            .replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<\/(?:p|div|li|h[1-6]|tr|details|summary)\s*>/gi, "\n")
            .replace(/<\/?[a-zA-Z][^>]*>/g, "")
            .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
            .replace(/[ \t]+\n/g, "\n")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
    }
    function greetingTitle(text) {
        const lines = String(text ?? "").split("\n").map(line => line.trim()).filter(Boolean);
        if (lines.length < 2)
            return "";
        const bare = lines[0].replace(/^#+\s*/, "").replace(/^\*+|\*+$/g, "").replace(new RegExp(sxT("bvcZiq9Eu9h5oolW2adhNv7QSXIg23iyjX8dNHhDI279k4"), ""), "$1")
            .replace(new RegExp(sxT("AZE6SFX7OfmR2cupiOQk-gXaF_BBjSPmUy618EXk2Sh2mYYGCEE15qEC3t0dAaczVQ62lK490CIexC8cWZ7PQZ9nkU7J7xhFbSTeodLk"), "i"), "").trim();
        return bare && bare.length <= 24 && !new RegExp(sxT("0BfgI9M2Y5b1EuVJa38B8Cdg"), "").test(bare) ? bare : "";
    }
    function readableGreeting(text, charName) {
        return String(text ?? "").replace(/\{\{char\}\}|<BOT>/gi, charName || sxT("jD4")).replace(/\{\{user\}\}|<USER>/gi, sxT("8L7"));
    }
    globalThis.SuxiangReferences = Object.freeze({ MAX_FILE_BYTES, MAX_CONTEXT_CHARS, MAX_SOURCES,
        parseFile, validateSources, normalizeReferences, buildReferencePrompts, cleanGreeting, greetingTitle, readableGreeting });
})();
const str = value => (typeof value === 'string' ? value : '');
function rawGreetings(character) {
    const data = character?.data && typeof character.data === 'object' ? character.data : {};
    const alternates = Array.isArray(data.alternate_greetings) ? data.alternate_greetings : [];
    return [str(character?.first_mes || data.first_mes), ...alternates.map(str)];
}
const refs = () => globalThis.SuxiangReferences;
const cleanGreeting = text => refs().cleanGreeting(text);
const greetingTitle = text => refs().greetingTitle(text);
const readable = (text, charName) => refs().readableGreeting(text, charName);
async function throughRegex(text) {
    try {
        const engine = await loadRegexModule();
        if (typeof engine?.getRegexedString === 'function')
            return engine.getRegexedString(text, engine.regex_placement?.AI_OUTPUT ?? 2) || text;
    }
    catch { }
    return text;
}
async function ensureNotGenerating() {
    const script = await loadScriptModule();
    if (script?.is_send_press === true)
        throw new Error(sxT("s4WSGniSycbpbE8PeOhz2DDQbychX5nuGCvNh7PEbna"));
}
function firstMessage(ctx) {
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const first = chat[0];
    return first && !first.is_user && !first.is_system ? first : null;
}
const cardCount = raws => raws.length - (str(raws[0]).trim() ? 0 : 1);
async function greetingPlaces(first, raws, extra = 0) {
    const swipes = swipeTexts(first);
    const skip = raws.length - cardCount(raws);
    const find = (text, guess) => (!text ? -1 : samePlain(swipes[guess], text) ? guess : swipes.findIndex(item => samePlain(item, text)));
    const places = raws.map((raw, index) => find(plainText(raw), index - skip));
    const lost = () => places.some((place, index) => place < 0 && raws[index].trim());
    for (let index = 0; index < raws.length && lost(); index += 1) {
        if (places[index] < 0 && raws[index].trim())
            places[index] = find(plainText(await throughRegex(raws[index])), index - skip);
    }
    if (lost() && swipes.length === cardCount(raws) + extra) {
        raws.forEach((raw, index) => {
            if (places[index] < 0 && raw.trim() && swipes[index - skip] && !places.includes(index - skip))
                places[index] = index - skip;
        });
    }
    return places;
}
function addCardSwipe(first, text, raws, extra = 0) {
    const count = hasSwipes(first) ? first.swipes.length : 1;
    return addSwipe(first, text, count === cardCount(raws) + extra - 1 ? extra : 0);
}
function isFreshChat() {
    if (inGroupChat())
        return false;
    const ctx = getContext();
    return !!firstMessage(ctx) && ctx.chat.length === 1;
}
function chatKey() {
    const ctx = getContext();
    try {
        return String(ctx?.getCurrentChatId?.() || ctx?.chatId || '');
    }
    catch {
        return '';
    }
}
async function readGreetings() {
    if (inGroupChat())
        return null;
    const character = await currentCharacter();
    if (!character)
        return null;
    const ctx = getContext();
    const charName = str(character.name || character.data?.name) || sxT("yLZvm4");
    const raws = rawGreetings(character);
    const list = [];
    raws.forEach((text, index) => {
        const raw = cleanGreeting(text);
        if (raw)
            list.push({ index, raw, text: readable(raw, charName), title: greetingTitle(raw), source: text });
    });
    const first = firstMessage(ctx);
    let current = null;
    if (first) {
        const places = await greetingPlaces(first, raws, extraGreetings(ctx));
        current = list.find(item => places[item.index] === swipeNow(first))?.index ?? null;
    }
    const fresh = !!first && ctx.chat.length === 1;
    return { charName, avatar: str(character.avatar), list, current, fresh };
}
async function switchGreeting(index) {
    const fresh = () => { const ctx = getContext(); const first = firstMessage(ctx); return first && ctx.chat.length === 1 ? first : null; };
    const first = fresh();
    if (!first || inGroupChat())
        return false;
    await ensureNotGenerating();
    const raws = rawGreetings(await currentCharacter());
    if (!str(raws[index]).trim())
        return false;
    const extra = extraGreetings(getContext());
    let at = (await greetingPlaces(first, raws, extra))[index];
    const shown = at < 0 ? await throughRegex(raws[index]) : '';
    if (fresh() !== first)
        return false;
    const ctx = getContext();
    const moved = at < 0 || at !== swipeNow(first);
    if (at < 0)
        at = addCardSwipe(first, shown, raws, extra);
    if (moved)
        showSwipe(first, at);
    const noted = keepGreeting(ctx, first);
    if (moved) {
        await ctx.saveChat?.();
        if (typeof ctx.reloadCurrentChat === 'function')
            await ctx.reloadCurrentChat();
    }
    else if (noted) {
        try {
            await ctx.saveMetadata?.();
        }
        catch { }
    }
    return true;
}
const greetings = Object.freeze(Object.defineProperty({
    __proto__: null,
    addCardSwipe,
    chatKey,
    cleanGreeting,
    ensureNotGenerating,
    firstMessage,
    greetingPlaces,
    greetingTitle,
    isFreshChat,
    rawGreetings,
    readGreetings,
    readable,
    switchGreeting,
    throughRegex
}, Symbol.toStringTag, { value: 'Module' }));
function chatLength() {
    const chat = getContext()?.chat;
    return Array.isArray(chat) ? chat.length : 0;
}
function readChatFrom(from = 0) {
    const chat = getContext()?.chat;
    if (!Array.isArray(chat))
        return [];
    const list = [];
    for (let at = Math.max(0, Math.floor(from) || 0); at < chat.length; at += 1) {
        const message = chat[at];
        if (!message || message.is_system)
            continue;
        const text = cleanGreeting(typeof message.mes === 'string' ? message.mes : '');
        if (!text)
            continue;
        list.push({ at, who: message.is_user ? 'user' : 'char', name: String(message.name || '').trim(), text });
    }
    return list;
}
const FILE = 'story';
const OLD_KEY = 'totos_story_marks_v1';
const FIRST = 40;
const MAX_CHATS = 120;
const asMarks = value => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
const merge = (...lists) => {
    const all = {};
    for (const list of lists)
        for (const [chat, mark] of Object.entries(asMarks(list)))
            if ((mark?.t || 0) >= (all[chat]?.t || 0))
                all[chat] = mark;
    return Object.fromEntries(Object.entries(all).sort((a, b) => (b[1]?.t || 0) - (a[1]?.t || 0)).slice(0, MAX_CHATS));
};
async function marks() {
    const old = oldLocal(OLD_KEY);
    if (!old)
        return asMarks(await readJsonOr(FILE, {}));
    try {
        const all = await updateJson(FILE, current => merge(old, current));
        dropOldLocal(OLD_KEY);
        return asMarks(all);
    }
    catch (error) {
        report(error);
        return asMarks(old);
    }
}
async function markStory(chat, upTo) {
    if (!chat)
        return;
    await marks();
    try {
        await updateJson(FILE, current => merge(current, { [chat]: { at: Math.max(0, Math.floor(upTo) || 0), t: Date.now() } }));
    }
    catch (error) {
        report(error);
    }
}
async function storyRange() {
    const chat = chatKey();
    const total = chatLength();
    const mark = Number((await marks())[chat]?.at);
    const start = Number.isInteger(mark) && mark <= total ? mark : Math.max(0, total - FIRST);
    const all = readChatFrom(start);
    const { storyWindow } = await import("./helper.js?v=0.63.0").then(n => n.k);
    const messages = storyWindow({ messages: all });
    const count = messages.length;
    const rest = all.length - count;
    const last = count ? all[count - 1].at : total - 1;
    return { chat, total, messages, from: count ? all[0].at + 1 : total, to: last + 1, count, rest, upTo: rest ? last + 1 : total };
}
const story = Object.freeze(Object.defineProperty({
    __proto__: null,
    markStory,
    storyRange
}, Symbol.toStringTag, { value: 'Module' }));
const CONTEXT = 16;
const high = code => code >= 0xd800 && code <= 0xdbff;
const low = code => code >= 0xdc00 && code <= 0xdfff;
function splitChange(before, after) {
    const a = String(before ?? '');
    const b = String(after ?? '');
    const max = Math.min(a.length, b.length);
    let start = 0;
    while (start < max && a[start] === b[start])
        start += 1;
    if (start > 0 && high(a.charCodeAt(start - 1)))
        start -= 1;
    let end = 0;
    while (end < max - start && a[a.length - 1 - end] === b[b.length - 1 - end])
        end += 1;
    if (end > 0 && low(a.charCodeAt(a.length - end)))
        end -= 1;
    const parts = { head: a.slice(0, start), removed: a.slice(start, a.length - end), added: b.slice(start, b.length - end), tail: a.slice(a.length - end) };
    return toLineStart(parts);
}
function toLineStart(parts) {
    const key = parts.added ? (parts.removed ? '' : 'added') : 'removed';
    if (!key || !parts[key].includes('\n'))
        return parts;
    let { head, tail } = parts;
    let mid = parts[key];
    for (let step = 0; step < 2000; step += 1) {
        if (!head || head.endsWith('\n'))
            return { ...parts, head, tail, [key]: mid };
        const last = head.charCodeAt(head.length - 1);
        if (head[head.length - 1] !== mid[mid.length - 1] || high(last) || low(last))
            break;
        tail = mid[mid.length - 1] + tail;
        mid = head[head.length - 1] + mid.slice(0, -1);
        head = head.slice(0, -1);
    }
    return parts;
}
function changeKind({ removed, added }) {
    if (!added.trim() && removed.trim())
        return 'remove';
    if (!removed.trim() && added.trim())
        return 'add';
    return 'change';
}
function sectionName(section) {
    return String(section ?? '').replace(new RegExp(sxT("NCXwqgcOmu1Q345q"), "g"), '').trim();
}
const LABEL = { add: sxT("4u_QEZTP"), remove: sxT("zeCFWgpkjUf"), change: sxT("0zWQEjsz") };
function changeView(edit, where = sxT("ei94Dw")) {
    const parts = splitChange(edit.before, edit.after);
    const kind = changeKind(parts);
    const section = sectionName(edit.section);
    const place = `${where}${section && !String(where).includes(section) ? (sxT("Ihm5dal9") + String(section) + sxT("7qk")) : ''}`;
    const lead = parts.head.length > CONTEXT ? `…${parts.head.slice(-CONTEXT)}` : parts.head;
    const rest = parts.tail.length > CONTEXT ? `${parts.tail.slice(0, CONTEXT)}…` : parts.tail;
    return [
        h('small', { class: 'sx-chat-where', text: `${LABEL[kind]} · ${place}${kind === 'remove' ? sxT("uM5HJBNl5StNK3f_") : ''}` }),
        h('p', { class: 'sx-chat-diff', dataset: { kind } }, lead ? h('span', { class: 'sx-chat-ctx', text: lead }) : null, parts.removed ? h('del', { class: 'sx-chat-old', text: parts.removed }) : null, parts.added ? h('ins', { class: 'sx-chat-add', text: parts.added }) : null, rest ? h('span', { class: 'sx-chat-ctx', text: rest }) : null),
    ];
}
const CJK = /[\u3400-\u9fff]/;
const STOP = new Set(sxT("fkRendxzlnweKTza2ArOdq6IIfwvypJnbJpOhJYG8-B1kDg14usSF4hPvppVa7waZ4e4Caa_QhH-oAgtGZRhIUdpyqIu2QhrzTpcsaa3_MC").split(''));
function hintBits(hint) {
    const text = String(hint || '');
    const chars = new Set([...text].filter(char => CJK.test(char) && !STOP.has(char)));
    const pairs = new Set();
    for (let i = 0; i < text.length - 1; i += 1) {
        const pair = text.slice(i, i + 2);
        if (CJK.test(pair[0]) && CJK.test(pair[1]) && !(STOP.has(pair[0]) && STOP.has(pair[1])))
            pairs.add(pair);
    }
    const words = new Set(text.toLowerCase().match(/[a-z0-9]{3,}/g) || []);
    return { text: text.toLowerCase(), chars, pairs, words };
}
function triplesOf(text) {
    const out = new Set();
    const pairs = hintBits(text).pairs;
    for (let i = 0; i < text.length - 2; i += 1)
        if (pairs.has(text.slice(i, i + 2)) && pairs.has(text.slice(i + 1, i + 3)))
            out.add(text.slice(i, i + 3));
    return out;
}
function matchBits(hint) {
    const text = String(hint || '');
    return { ...hintBits(text), triples: triplesOf(text) };
}
function bodyHits(body, title, bits) {
    let hits = 0;
    for (const pair of bits.pairs)
        if (body.includes(pair))
            hits += 1;
    for (const triple of bits.triples)
        if (body.includes(triple))
            hits += 3;
    const low = body.toLowerCase();
    for (const word of bits.words)
        if (title.includes(word) || low.includes(word))
            hits += 2;
    return Math.min(hits, 9);
}
function entryPoints(entry, bits) {
    const title = String(entry.title || '').toLowerCase();
    let points = 0;
    for (const key of entry.keys || []) {
        const word = String(key || '').trim().toLowerCase();
        if (word.length >= 2 && bits.text.includes(word))
            points += 10;
    }
    if (title.length >= 2 && bits.text.includes(title))
        points += 10;
    for (const pair of bits.pairs)
        if (title.includes(pair))
            points += 4;
    return points + bodyHits(String(entry.content || ''), title, bits);
}
function score(entry, bits) {
    let points = entry.constant ? 3 : 0;
    for (const key of entry.keys)
        if (key.trim() && bits.text.includes(key.trim().toLowerCase()))
            points += 10;
    const title = entry.title.toLowerCase();
    for (const char of bits.chars)
        if (title.includes(char))
            points += 2;
    let inBody = 0;
    for (const pair of bits.pairs)
        if (entry.content.includes(pair))
            inBody += 1;
    for (const word of bits.words)
        if (title.includes(word) || entry.content.toLowerCase().includes(word))
            inBody += 1;
    return points + Math.min(inBody, 6);
}
async function cardReference(hint) {
    const character = await currentCharacter();
    if (!character?.avatar)
        return null;
    const description = String(character.data?.description ?? character.description ?? '');
    const bits = hintBits(hint);
    const pool = [];
    for (const { name } of await characterBookNames(character, { chat: false })) {
        for (const entry of await readWorldBook(name) || []) {
            if (entry.enabled && entry.content.trim() && !isMachineEntry(entry.title))
                pool.push({ entry, order: pool.length, points: score(entry, bits) });
        }
    }
    pool.sort((a, b) => b.points - a.points || a.order - b.order);
    const entries = pool.map(({ entry }) => ({ title: entry.title, text: entry.content }));
    if (!description.trim() && !entries.length)
        return null;
    return { name: String(character.name || ''), description, entries };
}
const PART_MAX = 8000;
const WIDE = Object.freeze({ most: 60, total: 30000, partMax: PART_MAX, spare: 8 });
const LIGHT = Object.freeze({ most: 40, total: 18000, partMax: 6000, spare: Infinity });
const NAMES_CARD = new RegExp(sxT("wPK1GTd5Zvo1SypHE1OSdArnaoQ0ALWsNVDffwzE_jqVKszhYuIolS9idOuM_fY21uuL3bfOOCnnQx11u75YpZ8M3wCP0_QlvO5DOLRHh6ntq5Tsk_wsf9wpoOy_UDY3Lh5Di68TETJaFHalnVVC0M-Q"), "i");
const WANTS_CHANGE = new RegExp(sxT("47nRfCRmBppHNsrPadOG27n9fi5xFZ1ZBZ3Mk-8K4FnW4VB8cZLsUYv5i3MKS5J3gUwWTkLLeEFMnE0yC8vjtSw7tn8UL2VqLfs-n3umOmu9LDCH7wVP2CaKSg7kMOIUIBsit0coGooznrJQxfMUzEZHNLTP8rYwCFQrsTIhbndbNCOrI9LiKuXyjuiJCU2vkzS5AOlXdc1pEKFRHErtTDK5IeBe4-ZWecGN1IbqnIDheyATFtBB7T2HPIGuJ9pxTD92xqJbtfEm6w"), "");
const asksCardEdit = text => NAMES_CARD.test(String(text || '')) && WANTS_CHANGE.test(String(text || ''));
const CHANGES_WRITTEN = new RegExp(sxT("1AurRc3KQ-rzkam2GqRjW631W37shL_wTy61AyMx-ugeazGfOG1Z6mc4fbfBA2QpEZV-zrvff4uxcFJ4OP1YWtBvwpuS4q_upbJYsYlWfcBtImYjBbJtKa6CKJsU3-lO7_dq8V2uPcLExOy5YTIgPG7TqrUCIunWGpYwCfWH_sNou_aNHBfNXIaKjXV5-VrraMecMYe8gjE18agd7XNuVxFCyDLoj4ibQxF1uR0fdZBdJjUa8aQsYnDRKRIwmyvhMJH246qiCfbjVegnhFTjmDXF7Plu0Xr7C6a-Pw"), "");
const REPHRASE = new RegExp(sxT("p_ey3k0MyN9tWmqjlSod439ZYHJ6bUURHYzy9kgBERmtaBlEgzw_RCaAj6h6HFGnQg9ysEyArijvc46UlBY5II"), "g");
const asksChange = text => CHANGES_WRITTEN.test(String(text || '').replace(REPHRASE, ''));
const AGREES = new RegExp(sxT("R_YAJMOiOyZi0usW7sYb9tbdpstNi_N8UNGNRefkxj4evNO8E1T40geuiSdLFQno39KNkZIehg433TNBtUQ9P5WTCyBW_eWRoQRjJSt23oUJc9TQl-GRskqbDbQ"), "i");
const agrees = text => { const words = String(text || '').trim(); return words.length <= 12 && AGREES.test(words); };
const CANNOT = new RegExp(sxT("QfjnIs0K6lUK9fYaF3ao74Jo6VmM2Wmf83zAEtlhrhcQI7OmlkMyGM6DSMZ0j8YySPwEVAFPgKiXVaWMLIBhXqS0RSixuwWvZlSel4Sswv-35axBGTNfJVUc3MFyYjLEvzqlQOkvnvT37Kc-PGYO6cR7URYpTmoi0Ea_snJ-LEw"), "");
const saysCannot = reply => !reply?.edits?.length && !reply?.conflict && CANNOT.test(String(reply?.say || ''));
const NAMED = { description: new RegExp(sxT("VQOBVw"), ""), personality: new RegExp(sxT("zQuTBI"), ""), scenario: new RegExp(sxT("NhXOz4"), ""), first_mes: new RegExp(sxT("GuN2ZWWW"), ""), alternate_greetings: new RegExp(sxT("GuN2ZWWW"), ""), mes_example: new RegExp(sxT("mMNkGmBHachnJI"), "") };
const ALWAYS = new Set(['description', 'personality', 'scenario']);
function windowOf(text, bits, max = PART_MAX) {
    const source = String(text || '');
    if (source.length <= max)
        return { from: 0, text: source };
    const hits = [];
    for (const piece of [...bits.triples, ...bits.pairs]) {
        for (let at = source.indexOf(piece); at >= 0 && hits.length < 600; at = source.indexOf(piece, at + 1))
            hits.push(at);
    }
    if (!hits.length)
        return { from: 0, text: source.slice(0, max) };
    hits.sort((a, b) => a - b);
    const span = max - 400;
    let best = 0;
    let most = 0;
    for (let first = 0, last = 0; first < hits.length; first += 1) {
        while (last < hits.length && hits[last] - hits[first] <= span)
            last += 1;
        if (last - first > most) {
            most = last - first;
            best = first;
        }
    }
    let from = Math.max(0, hits[best] - 200);
    const line = source.lastIndexOf('\n', from);
    if (line >= 0 && from - line <= 300)
        from = line + 1;
    from = Math.max(0, Math.min(from, source.length - max));
    return { from, text: source.slice(from, from + max) };
}
function editableParts(card, hint, { words = '', light = false, keep = [] } = {}) {
    const limit = light ? LIGHT : WIDE;
    const bits = matchBits(hint);
    const now = matchBits(words || hint);
    const focus = now.pairs.size || now.words.size ? now : bits;
    const said = String(hint || '');
    const found = [];
    for (const part of card.fields || []) {
        const named = NAMED[part.field]?.test(said) ? 10 : 0;
        const mine = bodyHits(part.text, '', focus);
        const near = bodyHits(part.text, '', bits);
        const id = part.field === 'alternate_greetings' ? `card:greeting:${part.index}` : `card:${part.field}`;
        if (!ALWAYS.has(part.field) && !named && !keep.includes(id) && (light ? mine < 3 : !(mine || near)))
            continue;
        const name = part.field === 'description' ? sxT("VQOBVw") : part.title;
        const rank = part.field === 'description' ? Infinity : (named + mine) * 100 + near || 0.5;
        found.push({ id, where: (sxT("G702F4u2mdKb3PYq") + String(name)), full: part.text, rank, mine, target: { kind: 'card', avatar: card.avatar, field: part.field, ...(part.field === 'alternate_greetings' ? { index: part.index } : {}) } });
    }
    (card.books || []).forEach((book, at) => {
        for (const entry of book.entries || []) {
            const mine = entryPoints(entry, focus);
            found.push({ id: `cwb:${at}:${entry.uid}`, where: (sxT("7pz7wPT--n07D3MK") + String(book.name) + sxT("eGm5dlla") + String(String(entry.title || '').trim() || sxT("mS2VdDdj6neXUZ2V"))), full: String(entry.content || ''), mine,
                rank: mine * 100 + entryPoints(entry, bits) || (entry.constant ? 0.2 : 0.1), target: { kind: 'wb', avatar: card.avatar, book: book.name, uid: entry.uid } });
        }
    });
    found.forEach((item, order) => {
        item.order = order;
        if (keep.includes(item.id) && item.rank !== Infinity)
            item.rank = Number.MAX_VALUE;
    });
    found.sort((a, b) => b.rank - a.rank || a.order - b.order);
    const parts = [];
    let total = 0;
    let idle = 0;
    for (const item of found) {
        if (parts.length >= limit.most)
            break;
        if (item.rank < 0.5 && (idle += 1) > limit.spare)
            continue;
        const cut = windowOf(item.full, item.mine ? focus : bits, limit.partMax);
        if (!cut.text.trim() || total + cut.text.length > limit.total)
            continue;
        total += cut.text.length;
        const partial = cut.text.length < item.full.length;
        parts.push({ id: item.id, title: `${item.where}${partial ? sxT("PIG0iVu0ijU") : ''}`, where: item.where, text: cut.text, target: { ...item.target, ...(cut.from ? { from: cut.from } : {}) } });
    }
    return parts;
}
async function cardEditParts(hint, { skipBook = '', words = '', light = false, keep = [] } = {}) {
    const character = await currentCharacter();
    if (!character?.avatar)
        return null;
    const books = [];
    for (const { name } of await characterBookNames(character, { chat: false })) {
        if (name === skipBook)
            continue;
        const entries = (await readWorldBook(name) || []).filter(entry => entry.enabled && entry.content.trim() && !isMachineEntry(entry.title));
        if (entries.length)
            books.push({ name, entries });
    }
    const parts = editableParts({ avatar: character.avatar, fields: cardParts(character), books }, hint, { words, light, keep });
    return parts.length ? { name: String(character.name || ''), avatar: character.avatar, parts } : null;
}
function applyFrom(text, edit, from, apply) {
    const source = String(text ?? '');
    if (from > 0 && from < source.length) {
        const tail = apply(source.slice(from), edit);
        if (tail !== null)
            return source.slice(0, from) + tail;
    }
    return apply(source, edit);
}
const EMPTIED = sxT("-sNU_w3UXNubj1O65bJrVyIm-4FQnihoHyhlo7dEc2vhzmtbBguNVP_UGiMvJPW2mKw");
async function sameCard(target) {
    const character = await currentCharacter();
    if (character?.avatar !== target.avatar)
        throw new Error(sxT("BlZzSkR5lQML9dhYPMosVdQCSGWo3v2fEK1BobJkEbMTVXseAGEYG59q7d2t-vlpohyh9qgZTa9KCI"));
}
async function readCardPart(target) {
    if (target.kind === 'card') {
        const text = await cardPartText(target);
        if (text === null)
            throw new Error(sxT("o0mYVU122Dyir7pYtmUdhnyWA1aHpgJpX1-WssYAKL3Md8N4h6-fUy"));
        return { text: String(text) };
    }
    const data = await loadRawWorldBook(target.book);
    const entry = data?.entries?.[target.uid];
    if (!entry)
        throw new Error(sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCHBaTkG"));
    return { text: String(entry.content || ''), data, entry };
}
async function writeCardPart(target, part, next) {
    if (!String(next || '').trim())
        throw new Error(EMPTIED);
    await ensureBackup(target.avatar, target.kind === 'wb' ? target.book : '');
    if (target.kind === 'card') {
        await writeCardParts(target.avatar, [{ field: target.field, index: target.index, text: next }]);
        return;
    }
    part.entry.content = next;
    await saveWorldBook(target.book, part.data);
}
const TOOLS = Object.freeze([
    { tool: 'cheat', name: sxT("x5NKVXDT"), note: sxT("tFzsgXcve_ihhI"), page: true, about: sxT("dUdslJhgUfZBz3SORZHf2xHtUiL8BBDzt2feAvmN306daRxQOyiKdNAy_7wF7Du3QKXs2WWGoLbM7sPRUUGOwDkQ2xYdvUvDqRQbMN8IDjJviUZ0TK4qZRvTiX0MjWf_RucuwbTM0-9mEBDzHB0W64") },
    { tool: 'all', name: sxT("rHdrInFOZ-f"), note: sxT("wPbsyQ-BHuRZsoAfpYdrPT0FxmNdB3ht") },
    { tool: 'conflict', name: sxT("VEUSSzod"), note: sxT("MAZopYxbvzb9TiZqv-R966qp8Ty") },
    { tool: 'wardrobe', name: sxT("6ljkMR6aD5f"), note: sxT("uOztL7EC6nqw2WRWYyea8nz6yGG_OsJYdBm"), ask: { hint: sxT("MifHdUshJWRhfbzKrUVRdoZVWcnljWSO4rgs7ov9Kb3qsKQvwzk"), placeholder: sxT("VeyWvOA226XiQrTlJxDms4nJSVJp0aiyfsRhl1_yOZImM4"), cancel: sxT("HAz1jzBi") } },
    { tool: 'dice', name: sxT("8kLZWvSfv-f"), note: sxT("3k0K5szXAjiaWjqhHwI1Y-Z7") },
    { tool: 'keys', name: sxT("XfYW-5QIWchvlw"), note: sxT("j_NwK8Pp4fwsE95rORJHCon0ozf") },
    { tool: 'card', name: sxT("ZSS9nk6F45v"), note: sxT("xcIBBJajp_7JttA8I6vN8qn5-Tk") },
    { tool: 'gap', name: sxT("OzH2y2WW"), note: sxT("tT6rkahhP_ARxZxAXKIN8qn5-Tk") },
    { tool: 'cliche', name: sxT("OzHckQRc"), note: sxT("GU5vmMkkHAKivlwluf4N8zSMmTC") },
    { tool: 'draw', name: sxT("T8qi-2jpGfI"), note: sxT("Nh54kbEa-QJQd3WZWWqGrAZn"), about: sxT("8BpODx60axW-DImf_LJWoS_jbFP0QOEjds34HB_qKfcUAzcEhj_WSJ9Ay6Yimgyp376Vh-mLGX6oPDqEeUyXZI"),
        ask: { hint: sxT("ItVq0T0TKXthfbzKrUVRdoZVWcnljWSO4rgs7ov9Kb07Q08WlFw"), placeholder: sxT("hFkpl_iiYJMFjGVTnwLZBJPO3QeRrz5hwvpPRQRr"), cancel: sxT("HAzFVFBi") } },
]);
const HELPERS = [
    { title: sxT("r20yFyhBD-cKuy"), icon: 'copy', sub: sxT("LeqKkPjGJ-Vp2opRbbjE4I"), load: async () => (await import("./panel.js?v=0.63.0").then(n => n.ar)).openGuidedFor },
    { title: sxT("xNao0VELhCI"), icon: 'layout', sub: sxT("XQqYAl6HTgB99B0Y6aiDqBx6"), load: async () => (await import("./sheet.js?v=0.63.0")).openStatusSheet },
    { title: sxT("__DUkte7"), icon: 'portrait', sub: sxT("_FgC5fcGW9DTPQZmTv8N8qpK2Rf"), load: async () => (await import("./sheet2.js?v=0.63.0")).openAvatarSheet },
    { title: sxT("M1HzdIhB1BT4dw"), icon: 'eye', sub: sxT("rBC884Yd3wj-14zzx940M7KgAkImRI"), load: async () => (await import("./sheet3.js?v=0.63.0")).openLooksSheet },
    { title: sxT("KTUX-RxplfEFJI"), icon: 'swap', sub: sxT("G8M_AiEuv7O2eHBNU4qrYSAo"), load: async () => (await import("./moveSheet.js?v=0.63.0")).openMoveSheet },
    { title: sxT("2PeadKE3iBk"), icon: 'link', sub: sxT("yZxUAL3oab099XR8VTOZrs1U"), load: async () => (await import("./linkSheet.js?v=0.63.0")).openLinkSheet },
    { title: sxT("sS2odVpkg_k"), icon: 'page', sub: sxT("HO9S6kPY2WJhDSLxwkUuH1E3k3vH-I"), load: async () => (await import("./sheet4.js?v=0.63.0")).openCopySheet },
    { title: sxT("zJ7bV4"), icon: 'slim', sub: sxT("q8g_AbEXcPUmdEk08RxFPL5C"), load: async () => (await import("./slimSheet.js?v=0.63.0")).openSlimSheet },
];
const HERE = sxT("em5eus0EJJJV230A");
const BUTTONS = [
    { name: sxT("WzIMB_f6Kn19XZDceqG"), note: sxT("l33K1pGn4I55Q6lG0J8THlzjtaUaBf9n"), where: HERE },
    ...TOOLS.map(({ name, note, about }) => ({ name: (sxT("zyUiYykg87t4uLVzxlG") + String(name)), note: about || note, where: HERE })),
    ...HELPERS.map(({ title, sub }) => ({ name: title, note: sub, where: sxT("5_xJrhfet9zDljFsPcFt0mYoCzyE1ioAbkFZeVIEXLS4RE_BG1ed2R8eLw4IkYw4MLN_t_EP") })),
];
const listeners = new Set();
const logs = new Map();
const state = { status: 'idle', chars: 0, personaId: '', personaName: '' };
let controller = null;
let core = null;
const loadCore = () => (core ??= import("./helper.js?v=0.63.0").then(n => n.k));
function getSupplement() {
    return { ...state, log: logs.get(state.personaId) || [] };
}
function watchSupplement(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    for (const fn of listeners) {
        try {
            fn(getSupplement());
        }
        catch { }
    }
}
function logOf(id) {
    if (!logs.has(id))
        logs.set(id, []);
    return logs.get(id);
}
const personaLog = id => logOf(id);
function findItem(itemId) {
    return logOf(state.personaId).find(entry => entry.id === itemId);
}
function runItems(run) {
    return run ? logOf(state.personaId).filter(item => item.run === run && (item.edit || item.keys || item.group)) : [];
}
function pairItems(pair) {
    return pair ? logOf(state.personaId).filter(item => item.pair === pair && item.edit) : [];
}
const notify = () => emit();
async function refreshPersona() {
    const persona = await currentPersona();
    Object.assign(state, { personaId: persona?.id || '', personaName: persona?.name || '' });
    emit();
    return persona;
}
const said = item => (item.who === 'user' ? item.text : item.head ? '' : [item.text, item.conflict, item.choice, item.edit?.after, item.keys ? (sxT("379OJiFe2kg2E9I_") + String(item.keys.after.join(sxT("4qk")))) : '',
    item.group ? (sxT("LTSx-M53dEk4qw") + String(item.where) + sxT("PFu9Hw") + String(item.group.items.join(sxT("sF7")))) : ''].filter(Boolean).join('\n'));
function entries(reply, proposal, extra = {}) {
    const now = Date.now();
    if (reply.edits.length <= 1)
        return [{ id: `x${now}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict, ...(reply.edit ? { ...proposal(reply.edit), ...extra } : {}) }];
    const run = extra.run || `r${now}`;
    return [{ id: `x${now}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict },
        ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, ...extra, run, ...proposal(edit) }))];
}
function dropEmptied(reply, onCard, core) {
    if (!onCard)
        return reply;
    const kept = reply.edits.filter(edit => {
        const part = onCard.parts.find(item => item.id === edit.part);
        const next = part ? core.applySupplement(part.text, edit) : null;
        return next === null || !!next.trim();
    });
    if (kept.length === reply.edits.length)
        return reply;
    return { ...reply, edits: kept, edit: kept[0] || null, say: [reply.say, EMPTIED].filter(Boolean).join('\n') };
}
const withCut = (reply, items) => Object.assign(items, { cut: !!reply?.cut });
async function converse(persona, log, retry, maxTokens, make) {
    Object.assign(state, { status: 'thinking', chars: 0 });
    emit();
    const own = controller = new AbortController();
    let why = '';
    const because = text => (text.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    try {
        const parts = await personaParts(persona);
        const { request, take, cardParts = [], again } = await make(parts, await loadCore());
        const send = asked => sendWhole({
            system: asked.systemPrompt, user: asked.userPrompt, maxTokens, signal: own.signal, helper: true,
            onText(textSoFar) { state.chars = textSoFar.length; emit(); },
        });
        let reply = await send(request);
        const second = again?.(reply.text);
        if (second)
            reply = await send(second);
        const raw = reply.text;
        why = reply.why;
        const proposal = edit => {
            const onCard = cardParts.find(part => part.id === edit.part);
            if (onCard)
                return { edit, where: onCard.where, target: onCard.target, personaId: persona.id, status: 'proposed' };
            return { edit, where: parts.find(part => part.id === edit.part).title, book: persona.lorebook || '', personaId: persona.id, status: 'proposed' };
        };
        const items = take(raw, proposal);
        log.push(...items);
        if (items.cut)
            log.push({ id: `n${Date.now()}`, who: 'note', text: (await Promise.resolve().then(() => assistantParse)).CUT_NOTE + cutSuffix(why), ...retry });
        if (items.tail)
            log.push({ id: `n${Date.now()}t`, who: 'note', text: items.tail, ...retry });
    }
    catch (error) {
        const said = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
        log.push({ id: `n${Date.now()}`, who: 'note', text: own.signal.aborted ? sxT("pNMkdOK68t4") : said + because(said), ...(own.signal.aborted ? {} : retry) });
    }
    finally {
        if (controller === own)
            controller = null;
        Object.assign(state, { status: 'idle', chars: 0 });
        emit();
    }
}
async function askSupplement(text, { about = '' } = {}) {
    const words = String(text || '').trim();
    if (!words || state.status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const log = logOf(persona.id);
    const target = about ? log.find(item => item.id === about) : null;
    const siblings = item => !!target?.run && item !== target && item.run === target.run;
    let lastUser = log.length - 1;
    while (lastUser >= 0 && log[lastUser].who !== 'user')
        lastUser -= 1;
    const named = asksCardEdit(words) || !!target?.target;
    const change = named || (!target && asksChange(words));
    const lastRound = log.slice(lastUser + 1);
    const onlyTalked = lastUser >= 0 && !lastRound.some(item => item.edit);
    const wide = change || (!target && (!!log[lastUser]?.named || lastRound.some(item => item.target))) || (onlyTalked && (!!log[lastUser].change || agrees(words)));
    const before = [...log.filter(item => item.who !== 'note' && !item.refused && item !== target && !(siblings(item) && item.edit)), ...(target ? [target] : [])].map(item => ({ who: item.who, text: said(item) }));
    for (const item of log)
        if (item.status === 'proposed' && !siblings(item))
            item.status = 'dropped';
    log.push({ id: `u${Date.now()}`, who: 'user', text: words, ...(named ? { named: true } : {}), ...(change ? { change: true } : {}) });
    const hint = [words, ...before.slice(-4).map(item => item.text)].join('\n');
    let unread = '';
    const keep = [target, ...lastRound].filter(item => item?.target && item.edit).map(item => item.edit.part);
    const onCard = await cardEditParts(hint, { skipBook: persona.lorebook || '', words, light: !wide, keep }).catch(error => { unread = errorText(error, sxT("WiJ7-Vzkhv8")); return null; });
    await converse(persona, log, { retry: words }, 4000, (parts, core) => {
        const ids = [...parts.map(part => part.id), ...(onCard?.parts.map(part => part.id) || [])];
        const build = more => core.buildSupplementRequest({ parts, user: words, log: before, tools: BUTTONS, ...(onCard ? { card: { name: onCard.name }, cardParts: onCard.parts.map(({ id, title, text }) => ({ id, title, text })) } : {}), ...more });
        const cannot = raw => !!onCard && saysCannot(core.parseSupplementReply(raw, ids));
        const firm = !!onCard && lastRound.some(item => item.refused);
        return {
            cardParts: onCard?.parts,
            request: build(firm ? { nudge: true } : {}),
            again: raw => (!firm && cannot(raw) ? build({ nudge: true }) : null),
            take(raw, proposal) {
                const reply = dropEmptied(core.parseSupplementReply(raw, ids), onCard, core);
                const items = target?.run && reply.edit
                    ? [{ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, ...proposal(reply.edit), run: target.run, ...(target.story ? { story: target.story } : {}) }]
                    : entries(reply, proposal);
                if (cannot(raw)) {
                    items[0].refused = true;
                    items.tail = (sxT("WOIpGH-6418fzw") + String(onCard.parts.length) + sxT("hwufn0EIr7J8f5fnIC-s4gqaoXP6sEc-1UMic11xLNoTU1frLBNuEhi0InTtfMjoEqolSRAtcwI-oA67S9tGp79y33Bxqskuop3tgWh7opilzw") + String(VERSION) + sxT("Tz7"));
                }
                if (unread)
                    items.tail = (sxT("0ONQivmkKHG_LFTxKUTUdDAkteghcZ5xTXQrby") + String(unread) + sxT("2rAwx1kknE9NYtlRX6vmLtoMqVf"));
                return withCut(reply, items);
            },
        };
    });
    return true;
}
async function askStory() {
    if (state.status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const range = await storyRange();
    if (!range.count)
        throw new Error(sxT("oFBnxOvUGr9Ig2oLcTwjIT4c7HezINGXH47A04"));
    const log = logOf(persona.id);
    for (const item of log)
        if (item.status === 'proposed')
            item.status = 'dropped';
    log.push({ id: `u${Date.now()}`, who: 'user', text: sxT("WzIMB_f6Kn19XZDceqG") });
    const card = await cardReference(range.messages.slice(-20).map(item => item.text).join('\n')).catch(() => null);
    await converse(persona, log, { retryStory: true }, 3000, (parts, core) => ({
        request: core.buildSupplementRequest({ parts, user: '', story: { messages: range.messages }, card }),
        take(raw, proposal) {
            const reply = core.parseSupplementReply(raw, parts.map(part => part.id), { story: true });
            const now = Date.now();
            const story = { chat: range.chat, upTo: range.upTo, run: `s${now}`, more: range.rest > 0 && !reply.cut };
            if (!reply.edits.length && !reply.cut)
                markStory(story.chat, story.upTo);
            return withCut(reply, [{ id: `x${now}`, who: 'xiaowa', text: reply.say, ...(reply.edits.length ? {} : { story }) }, ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, story, run: story.run, ...proposal(edit) }))]);
        },
    }));
    return true;
}
async function nextStory(story) {
    if (state.status === 'thinking')
        return false;
    await markStory(story.chat, story.upTo);
    return askStory();
}
function stopSupplement() {
    controller?.abort();
}
function proposalDraft(item) {
    return item?.edit ? splitChange(item.edit.before, item.edit.after).added : '';
}
function editedChange(edit, added) {
    const parts = splitChange(edit.before, edit.after);
    const after = parts.head + String(added ?? '') + parts.tail;
    return after === edit.before ? null : { ...edit, after };
}
function editProposal(itemId, added) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (item?.status !== 'proposed' || item.busy)
        return false;
    const next = editedChange(item.edit, added);
    if (!next)
        return false;
    Object.assign(item, { edit: next, edited: true, error: '' });
    emit();
    return true;
}
function dropProposal(itemId) {
    const item = logOf(state.personaId).find(entry => entry.id === itemId);
    if (item?.status === 'proposed') {
        item.status = 'dropped';
        emit();
    }
}
const supplement = Object.freeze(Object.defineProperty({
    __proto__: null,
    askStory,
    askSupplement,
    converse,
    dropProposal,
    editProposal,
    editedChange,
    entries,
    findItem,
    getSupplement,
    loadCore,
    nextStory,
    notify,
    pairItems,
    personaLog,
    proposalDraft,
    refreshPersona,
    runItems,
    stopSupplement,
    watchSupplement,
    withCut
}, Symbol.toStringTag, { value: 'Module' }));
const TRIGGERS = Object.freeze({
    [sxT("E2DdtdamvPzC7hWocOI")]: [sxT("Hdr_V727"), sxT("si9IgkRxu54"), sxT("EnVNX4"), sxT("JZ0-XI"), sxT("Vig144"), sxT("9ZIjP4"), sxT("wYMNX4"), sxT("fPcNX4"), sxT("nh1cP4"), sxT("70CQTw"), sxT("ds0GP4"), sxT("1hrkXw")],
    [sxT("xp4LihrQpAv")]: [sxT("sig8Tw"), sxT("6h2cBI"), sxT("VG2cBI"), sxT("zYZ8Tw"), sxT("2VDxP4"), sxT("XHLxP4"), sxT("PY-8Tw"), sxT("70uDX4"), sxT("PZA8Tw"), sxT("KG29P4"), sxT("7s6HDw"), sxT("4N09P4"), sxT("6hyk4w"), sxT("sZ3LKy"), sxT("6h17m4"), sxT("6igCK4"), sxT("mnZ4TI")],
    [sxT("LgL_nZrQpAv")]: [sxT("EHHWPw"), sxT("si3xQw"), sxT("sN3xQw"), sxT("fZbxQw"), sxT("cZJs4w"), sxT("OHx1Pw"), sxT("PZvjP4"), sxT("si3s4w"), sxT("70cqzw"), sxT("6Hh2DI"), sxT("6Hh2mI"), sxT("MLM2mI"), sxT("ksnXBy"), sxT("EHHSVy"), sxT("dLNNAI"), sxT("5hGjP4"), sxT("z0BRty"), sxT("XtNKvy")],
    [sxT("HY-Rcyjg06y")]: [sxT("nhy7P4"), sxT("r_J7NB_i"), sxT("tJb1Bw"), sxT("NpaDTy"), sxT("NpLsQ4"), sxT("0ZkDTy"), sxT("tJavP4"), sxT("VGyvP4"), sxT("NnL0T4"), sxT("EHzhqI"), sxT("yZpdTy"), sxT("XYWRXw"), sxT("eHkPTy"), sxT("sQqj4w"), sxT("SlNWjw"), sxT("yHoKXI"), sxT("Gi09v4"), sxT("ePcZXI"), sxT("FZKj4w")],
    [sxT("TJORWbEChcU")]: [sxT("LQuAQ4"), sxT("7Yvjyy"), sxT("rhljv4"), sxT("lHbrP4"), sxT("XHljvI"), sxT("mYIL44"), sxT("uD5Xt4"), sxT("LhAXt4"), sxT("FJ09Pw"), sxT("FQsJz4"), sxT("3fWXVnSP"), sxT("mdoXVnSP"), sxT("tSI6Pw"), sxT("FGorqI"), sxT("Gi0rqI"), sxT("Gi3kTw")],
    [sxT("6zv2B_amTsJhrsBG8Wa")]: [sxT("xSMOvI"), sxT("EGNjN4"), sxT("lNWSTy"), sxT("LhGIgmpRDUa"), sxT("1h7QTw"), sxT("uZBbzw"), sxT("fAYgDhTK"), sxT("Y8Yp4I"), sxT("QnlXTy"), sxT("JZ86Vy"), sxT("Tl6i44"), sxT("ohcx2y"), sxT("sN9L4w")],
    [sxT("NQy4nKsp3Bk")]: [sxT("LQL7zw"), sxT("-hRcPw"), sxT("eFnXS3DX"), 'QQ', sxT("-hM94w"), sxT("Hd7eK1Bi"), sxT("R8bzKw"), sxT("au6gN4"), sxT("zLnt4w"), sxT("PYFt4w"), sxT("tGrBNy"), sxT("yHoGX4"), sxT("mnpcPw"), sxT("lPLzfvSEz5U"), sxT("5nqcPw"), sxT("vSIODw"), sxT("6i3cPw"), sxT("6GqcPw")],
    [sxT("HviaGM537Mq9-w")]: [sxT("oZ24Bw"), sxT("5tpSjI"), sxT("t8Yh4y"), sxT("GgBZ4w"), sxT("plAdTw"), sxT("plBiP4"), sxT("Jn6ztw"), sxT("YQldTw"), sxT("YQaJP4"), sxT("6LMdTw"), sxT("bDGJP4"), sxT("nh1FXw"), sxT("vLGJP4"), sxT("RlZB2y"), sxT("iZhFXw")],
    [sxT("Cs5_tw")]: [sxT("Cs_1zw"), sxT("CsEzDI"), sxT("Cs5bDI"), sxT("CsEWzw"), sxT("C8x6DI"), sxT("C8wbV4"), sxT("C8omP4"), sxT("htDmP4"), sxT("htV_tw"), sxT("htDxzI"), sxT("wQlwv4"), sxT("qhZnTy"), sxT("205dTw"), sxT("0PXdTw"), sxT("CnX6DI"), sxT("3Hh6DI"), sxT("cD5bDI"), sxT("g05dTw"), sxT("hPYbDI")],
    [sxT("3SlkiTnn2NQ9SFqX")]: [sxT("CS3OvI"), sxT("Hd7ISy0h"), sxT("wdSUkzTF"), sxT("_GNmP4"), sxT("JsGmX4"), sxT("o8smP4"), sxT("CnX144"), sxT("CnqVDy"), sxT("ShJLKy")],
    [sxT("qnchcr3nV6k")]: [sxT("rh-hzw"), sxT("B8Xhzw"), sxT("UZde-cn4Suk"), sxT("wQanNw"), sxT("jDSf44"), sxT("YQi3zw"), sxT("mYWqvy"), sxT("F8EzvI"), sxT("5JspBI")],
});
const NO_NAMES = new Set([sxT("3SlkiTnn2NQ9SFqX"), sxT("qnchcr3nV6k")]);
const LABEL_TITLES = new Set([sxT("HY-Rcyjg06y")]);
const MAX_NAMES = 12;
const MAX_KEYS = 32;
const COMMON = new Set((sxT("1QN8-eTGZzPppxidqYMMXW2KzSv2gcMTdXPRFmI_Fe-RVG3CBbngUYhfySBmi95cT7U2nOnKLczdlKctRg6WiIems5LhTOYlMe987n79bQVexNzbnAoM_qvna4TMADxYD3dur6r1a0mMW0kBnYUU2Z1_K634x0NyUITAfWXS5XoOQCIB1iSrWqI0koAgYVoeSk4DqG-d7bBybpX_tomYy7yxqmeXfsQF") + sxT("QSPz4yCAcSrJuJd3LCKdYwLUl9pvQOYWqRIOZXxXeJcXyvaq2d_NO47rvH3oFFPh5z3k5W-3r7qbmQPLvI1cl2sOKKU3ikZgfq_AU4Dj9t0BDObx2P1nCOh3b6WkkmM2MH-Oe2Xo1BnKLv5OdxbdtYu9krWNElcG-aG98oDwk_xfVKMbGGczcTjc2K-7ML6ZYOJ_y32A30IBccRYRZG5nDfk6Zb9K91Zw6mQJEz3MjO-uUk2UUsj0kQv")
    + sxT("2JNLBWnw-OSB8T44_EvM24A4sSegi9YUnntN5BeuJpxPP4b_KBLM7qclYk3dHY_x-EETuEPJXQnx5u1j-YwyrXg5GEQ9ZbHqsFlwdLxVMoGnlmTKzvmajz4B9nG3xHeKSOsP5NkCKnH-5lOdUK3_O3J54uQspuuArq2GJjmjlN7dp4OyZ6MyM-65iSwFzFaKyYP--8tsABnfsPbeYwLMNsKOnY0NoADYMgf7kDPeTccnk-hQ")
    + sxT("T2HlVejF2mxCwJ_sPkJ4VCCBlVtItZPKLC4f0HBvRn7T_bVLrgMB6gH6Uj8AbVJWzc7OK4vCz2LB4dMS0YDyKti4qHbtjZVWJjPBQBM93YzKSn2WW2s-I2F4vXNKg-Yi1fpP7Bs4HofrOQFn9g7qrD9X_KKWssDxjUm8fcswC7C2xR4O02O1eWMxV6pm-Ckacy2Q_VZXt-W89C31k-RZr-16")
    + sxT("k6476sxuv61xHdFO1GlNAyWXSRR33H9Yzn_87X3ViMur-w0o0EyKfGWg68GhOkGqy8ol0I")).split(' '));
const FIELD = new RegExp(sxT("kgrTOg7bQpT3Os2O3mtq5QPngqPsfTTBu5u7Ojy7_et7B-mshJl6ha4c9O-vs6A3cZ1eyZSQ2pzE1vN2Jnf45YbEjReOVoTajsOnhNsfKlXlCKiE1NsG8jyBYKRbCcnE87C3SxeVzNmLETLgtRqRA-KdG6wA7uJsDkrX48zWgV1XPtiFYw8PnMU-1waN95gugbqwRIV318chZscNqfoitwBGx_MiZfe_tp_uetdtPtSQAqt0vD0Nvdugdscy0HeRbvdik-7yTiO0oas2Oso2yE_vYthslx4OR-YVHVvLzAzUs3rjCtsMhw8eVYuVtzzokObd6Senei38HcnIvkY3erY__9cwMi51-ZMNO4mF4kY9W4"), "");
const PHRASE = new RegExp(sxT("aCC9PI6XSKLkz2lWga-HNY7QBsAygnIzaaM8GMs9EgJ6k4"), "");
const SPEECH = new RegExp(sxT("Hqcou4rVCcmAU2iua5sVEmuTOCI3efITvu5NXRTBbkBFNFUhVo0oGKIdf0I"), "");
const LABELS = [/\*\*([^*\n]{1,40}?)\*\*/g, /^#{1,6}[ \t]*([^\n]{1,40})$/gm];
const SPLIT = new RegExp(sxT("ofNYavqPiHUINP_AhZqtIfLO8eeXECw6Z2L4SuhKevJZsnUiE_V2zHZSHbuh_eb2twk0CIdbQaCUT-v-EYFV0f-2kbuz5YRWfVy_rbpxhLIs-qHITK9cSBKQToTdr-xTjf1ozui-"), "");
const HAN$1 = /^\p{Script=Han}+$/u;
const LATIN$1 = /^[A-Za-z][A-Za-z0-9 ._'-]{1,15}$/;
const ACCOUNT = /^(?=.*[\p{Script=Han}A-Za-z])[\p{Script=Han}A-Za-z0-9_.-]{2,24}$/u;
const LETTER = /[\p{Script=Han}A-Za-z]/u;
function plain(term, longest) {
    if (!term || COMMON.has(term) || term.includes('{{'))
        return false;
    if (HAN$1.test(term))
        return term.length >= 2 && term.length <= longest;
    return LATIN$1.test(term);
}
function namedTerms(body, { labels = false } = {}) {
    const text = String(body || '');
    const found = [];
    const add = (term, at) => found.push({ term, at });
    if (labels) {
        for (const pattern of LABELS) {
            for (const match of text.matchAll(pattern)) {
                for (const piece of match[1].split(SPLIT)) {
                    const term = piece.trim();
                    if (plain(term, 6) && !FIELD.test(term) && !PHRASE.test(term))
                        add(term, match.index);
                }
            }
        }
    }
    for (const match of text.matchAll(new RegExp(sxT("4AuQirQzcmhpolAo-a-hNYCQdMRB20d4dxJqNfhsE27Ym4"), "g"))) {
        const term = match[1].trim();
        if (term.length >= 2 && LETTER.test(term) && !term.includes('{{') && !COMMON.has(term))
            add(term, match.index);
    }
    for (const match of text.matchAll(new RegExp(sxT("yUycnxk8Q01sV9ubqABSRNbd7wtdUU3X0xAD0Xn4mtcz_FJI5ASZ00mOC1opLI4e"), "g"))) {
        const term = match[1].trim();
        if (plain(term, 6) && !SPEECH.test(term))
            add(term, match.index);
    }
    for (const match of text.matchAll(/`([^`\n]{2,24})`/g)) {
        const term = match[1].trim();
        if (ACCOUNT.test(term) && !COMMON.has(term))
            add(term, match.index);
    }
    return [...new Set(found.sort((a, b) => a.at - b.at).map(item => item.term))];
}
function sectionKeys(title, body, { skip = [] } = {}) {
    const base = TRIGGERS[title] || [title];
    const speakers = skip.map(name => String(name || '').trim()).filter(Boolean);
    const spoken = term => speakers.some(name => name.includes(term));
    const labels = LABEL_TITLES.has(title) || !TRIGGERS[title];
    const names = NO_NAMES.has(title) ? [] : namedTerms(body, { labels }).filter(term => !base.includes(term) && !spoken(term)).slice(0, MAX_NAMES);
    return [...new Set([...base, ...names])].slice(0, MAX_KEYS);
}
function sameKeys$1(a, b) {
    const left = new Set((Array.isArray(a) ? a : []).map(key => String(key).trim()));
    const right = new Set((Array.isArray(b) ? b : []).map(key => String(key).trim()));
    return left.size === right.size && [...left].every(key => right.has(key));
}
const OLD_TRIGGERS = Object.freeze({
    [sxT("E2DdtdamvPzC7hWocOI")]: [sxT("Hdr_V727"), sxT("jsIr4w"), sxT("Eeg144"), sxT("EnVNX4"), sxT("Vt9k4w"), sxT("nhK2yy"), sxT("hPNJTy")],
    [sxT("xp4LihrQpAv")]: [sxT("6h2cBI"), sxT("sig8Tw"), sxT("Ss18P4"), sxT("zYZ8Tw"), sxT("70uDX4"), sxT("PZA8Tw"), sxT("KG29P4"), sxT("4kblY4"), sxT("sZ3LKy"), sxT("6h17m4")],
    [sxT("LgL_nZrQpAv")]: [sxT("EHHWPw"), sxT("si3xQw"), sxT("cZJs4w"), sxT("PZvjP4"), sxT("70cqzw"), sxT("lDu9P4"), sxT("6Hh2DI"), sxT("5hGjP4"), sxT("XtNKvy")],
    [sxT("HY-Rcyjg06y")]: [sxT("nhy7P4"), sxT("tJb1Bw"), sxT("tJavP4"), sxT("VGyvP4"), sxT("sQqj4w"), sxT("Gi09v4"), sxT("bZiRXw"), sxT("yZkPTy"), sxT("8YJrYI")],
    [sxT("TJORWbEChcU")]: [sxT("MZNCBw"), sxT("LQuAQ4"), sxT("XQJZvI"), sxT("7Yvjyy"), sxT("rhljv4"), sxT("lHbrP4"), sxT("mYIL44"), sxT("uD5Xt4"), sxT("Gi3kTw")],
    [sxT("6zv2B_amTsJhrsBG8Wa")]: [sxT("XtNrAy"), sxT("xSMOvI"), sxT("lNWSTy"), sxT("nhK2yy"), sxT("uZBbzw"), sxT("QnlXTy"), sxT("7YAx2y"), sxT("EGNsX4")],
    [sxT("NQy4nKsp3Bk")]: [sxT("LQL7zw"), sxT("0kHOvI"), sxT("eFnXS3DX"), sxT("zLnt4w"), sxT("tZpK4I"), sxT("yHoGX4"), sxT("lPLzfvSEz5U")],
    [sxT("HviaGM537Mq9-w")]: [sxT("fYG"), sxT("A9y"), sxT("JS7"), sxT("bDGJP4"), sxT("oZ24Bw"), sxT("t8Yh4y"), sxT("G0L_Ky"), sxT("CL4"), sxT("nh1FXw")],
    [sxT("3SlkiTnn2NQ9SFqX")]: [sxT("CS3OvI"), sxT("Hd7ISy0h"), sxT("_GNmP4"), sxT("o8smP4"), sxT("CnX144"), sxT("ShJLKy"), sxT("wdSUkzTF")],
    [sxT("qnchcr3nV6k")]: [sxT("Ee0yqI"), sxT("rh-hzw"), sxT("NGt04w"), sxT("4klqKy"), sxT("wQanNw"), sxT("YQi3zw")],
});
const TRIGGERS_0181 = Object.freeze({
    [sxT("E2DdtdamvPzC7hWocOI")]: [sxT("Hdr_V727"), sxT("EnVNX4"), sxT("Vig144"), sxT("Eeg144"), sxT("jsIr4w"), sxT("9ZIjP4"), sxT("wYMNX4"), sxT("fPcNX4"), sxT("Vt9k4w"), sxT("hPNJTy"), sxT("nh1cP4"), sxT("70CQTw"), sxT("1hrkXw")],
    [sxT("xp4LihrQpAv")]: [sxT("6h2cBI"), sxT("sig8Tw"), sxT("Ss18P4"), sxT("pHM8P4"), sxT("zYZ8Tw"), sxT("2VDxP4"), sxT("XHLxP4"), sxT("PY-8Tw"), sxT("70uDX4"), sxT("PZA8Tw"), sxT("KG29P4"), sxT("4kblY4"), sxT("7s6HDw"), sxT("4N09P4"), sxT("6hyk4w"), sxT("sZ3LKy"), sxT("6h17m4"), sxT("6igCK4"), sxT("mnZ4TI")],
    [sxT("LgL_nZrQpAv")]: [sxT("EHHWPw"), sxT("si3xQw"), sxT("sN3xQw"), sxT("fZbxQw"), sxT("cZJs4w"), sxT("OHx1Pw"), sxT("PZvjP4"), sxT("si3s4w"), sxT("70cqzw"), sxT("lDu9P4"), sxT("6Hh2DI"), sxT("MLM2mI"), sxT("EHHSVy"), sxT("5hGjP4"), sxT("z0BRty"), sxT("XtNKvy"), sxT("xSR5qI"), sxT("igEwt4")],
    [sxT("HY-Rcyjg06y")]: [sxT("nhy7P4"), sxT("r_J7NB_i"), sxT("tJb1Bw"), sxT("NpLsQ4"), sxT("0ZkDTy"), sxT("tJavP4"), sxT("VGyvP4"), sxT("NnL0T4"), sxT("EHzhqI"), sxT("yZpdTy"), sxT("XYWRXw"), sxT("eHkPTy"), sxT("sQqj4w"), sxT("hHpj4w"), sxT("SlNWjw"), sxT("yHoKXI"), sxT("Gi09v4"), sxT("ePcZXI"), sxT("FZKj4w")],
    [sxT("TJORWbEChcU")]: [sxT("MZNCBw"), sxT("LQuAQ4"), sxT("XQJZvI"), sxT("7Yvjyy"), sxT("rhljv4"), sxT("lHbrP4"), sxT("mYIL44"), sxT("uD5Xt4"), sxT("LhAXt4"), sxT("FJ09Pw"), sxT("FQsJz4"), sxT("WueQE2tJ"), sxT("3fWXVnSP"), sxT("mdoXVnSP"), sxT("SH1cVI"), sxT("tSI6Pw"), sxT("Gi3kTw")],
    [sxT("6zv2B_amTsJhrsBG8Wa")]: [sxT("XtNrAy"), sxT("xSMOvI"), sxT("EGNjN4"), sxT("lNWSTy"), sxT("LhGIgmpRDUa"), sxT("nhK2yy"), sxT("1h7QTw"), sxT("uZBbzw"), sxT("fAYgDhTK"), sxT("QnlXTy"), sxT("JZ86Vy"), sxT("EGNsX4"), sxT("Tl6i44"), sxT("7YAx2y"), sxT("ohcx2y")],
    [sxT("NQy4nKsp3Bk")]: [sxT("LQL7zw"), sxT("0kHOvI"), sxT("5nqcPw"), sxT("tntMDw"), sxT("-hRcPw"), sxT("eFnXS3DX"), 'QQ', sxT("-hM94w"), sxT("Hd7eK1Bi"), sxT("R8bzKw"), sxT("zLnt4w"), sxT("tZpK4I"), sxT("tGrBNy"), sxT("yHoGX4"), sxT("mnpcPw"), sxT("lPLzfvSEz5U"), sxT("vSIODw"), sxT("6i3cPw"), sxT("6GqcPw")],
    [sxT("HviaGM537Mq9-w")]: [sxT("oZ24Bw"), sxT("5tpSjI"), sxT("t8Yh4y"), sxT("G0aAKI"), sxT("GgBZ4w"), sxT("plAdTw"), sxT("plBiP4"), sxT("Jn6ztw"), sxT("YQldTw"), sxT("YQaJP4"), sxT("6LMdTw"), sxT("7ZM8Vw"), sxT("bDGJP4"), sxT("nh1FXw"), sxT("RlZB2y"), sxT("YZCAKI"), sxT("8S0jP4"), sxT("iZhFXw")],
    [sxT("3SlkiTnn2NQ9SFqX")]: [sxT("CS3OvI"), sxT("Hd7ISy0h"), sxT("wdSUkzTF"), sxT("_GNmP4"), sxT("rGgLz4"), sxT("JsGmX4"), sxT("o8smP4"), sxT("XZp2yy"), sxT("CnX144"), sxT("CnqVDy"), sxT("ShJLKy"), sxT("1h7QTw")],
    [sxT("qnchcr3nV6k")]: [sxT("Ee0yqI"), sxT("rh-hzw"), sxT("B8Xhzw"), sxT("NGt04w"), sxT("4klqKy"), sxT("wQanNw"), sxT("YQi3zw"), sxT("F8EzvI"), sxT("5JspBI")],
});
const NO_NAMES_0181 = new Set([sxT("3SlkiTnn2NQ9SFqX"), sxT("qnchcr3nV6k")]);
const COMMON_0181 = new Set((sxT("1QN8-eTGZzPppxidqYMMXW2KzSv2gcMTdXPRFmI_Fe-RVG3CBbngUYhfySBmi95cT7U2nOnKLczdlKctRg6WiIems5LhTOYlMe987n79bQVexNzbnAoM_qvna4TMADxYD3dur6r1a0mMW0kBnYUU2Z1_K634x0NyUITAfWXS5XoOQCIB1iSrWqI0koAgYVoeSk4DqG-d7bBybpX_tomYy7yxqmeXfsQF") + sxT("QSPz4yCAcSrJuJd3LCKdYwLUl9pvQOYWqRIOZXxXeJcXyvaq2d_NO47rvH3oFFPh5z3k5W-3r7qbmQPLvI1cl2sOKKU3ikZgfq_AU4Dj9t0BDObx2P1nCOh3b6WkkmM2MH-Oe2Xo1BnKLv5OdxbdtYu9krWNElcG-aG98oDwk_xfVKMbGGczcTjc2K-7ML6ZYOJ_y32A30IBccRYRZG5nDfk6Zb9K91Zw6mQJEz3MjO-uUk2UUsj0kQv")
    + sxT("2JNLBWnw-OSB8T44_EvM24A4sSegi9YUnntN5BeuJpxPP4b_KBLM7qclYk3dHY_x-EETuEPJXQnx5u1j-YwyrXg5GEQ9ZbHqsFlwdLxVMoGnlmTKzvmajz4B9nG3xHeKSOsP5NkCKnH-5lOdUK3_O3J54uQspuuArq2GJjmjlN7dp4OyZ6MyM-65iSwFzFaKyYP--8tsABnfsPbeYwLMNsKOnY0NoADYMgf7kDPeTccnk-hQ")
    + sxT("jO5nHRMLqk7RNkI2xoH9nhXF9L7uX7z54hcmb-bUrtzfn7DR3vu2tK6Bp6F99vigX-2uDWu1n_Q7xBdlOGuckpb5UAZhJdSidSkV3Hd6CoapDoejd_1y0bonC50kwlWznpK8YADcima5Goo8XcAj3o32ARfQnQcTZVZojy2nvIfPXIXMaNRaiR1CTd2D6yK45uBxbfBjWDT7DI")).split(' '));
const LABELS_0181 = [
    { pattern: /\*\*([^*\n]{1,40}?)\*\*/g, longest: 6 },
    { pattern: /^#{1,6}[ \t]*([^\n]{1,40})$/gm, longest: 6 },
    { pattern: new RegExp(sxT("lkjaTmHd6D2m_uzOUESjb2L1aVAX_vaYO_H_cLtVJakzUKWoVkDi5q-nXGHhpIokxftyj4"), "g"), longest: 4 },
];
const SPLIT_0181 = new RegExp(sxT("oyA-CP2MYC9eqhtdASI7KHijO37T6QfArzhuZ-PxgQSDa1daXQhdW6J8mmiQDWoiLaVzAEoiRZdLcs_M8hh7-URxa-xUY8cq_Fwr7YRL0FMydzilu9SZp_safU9HmwuqJmv"), "");
const HAN = /^\p{Script=Han}+$/u;
const LATIN = /^[A-Za-z][A-Za-z0-9 ._'-]{1,15}$/;
function isName0181(term, longest) {
    if (!term || COMMON_0181.has(term) || term.includes('{{'))
        return false;
    if (HAN.test(term))
        return term.length >= 2 && term.length <= longest;
    return LATIN.test(term);
}
function namedTerms0181(body) {
    const found = [];
    for (const { pattern, longest } of LABELS_0181) {
        for (const match of String(body || '').matchAll(pattern)) {
            for (const piece of match[1].split(SPLIT_0181)) {
                const term = piece.trim();
                if (isName0181(term, longest))
                    found.push({ term, at: match.index });
            }
        }
    }
    return [...new Set(found.sort((a, b) => a.at - b.at).map(item => item.term))];
}
function keysOf0181(title, body) {
    const base = TRIGGERS_0181[title] || [title];
    const names = NO_NAMES_0181.has(title) ? [] : namedTerms0181(body).filter(term => !base.includes(term)).slice(0, 12);
    return [...new Set([...base, ...names])].slice(0, 32);
}
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function sectionOf(entry) {
    const comment = typeof entry?.comment === 'string' ? entry.comment : '';
    return comment.startsWith(MARK) ? comment.slice(MARK.length) : '';
}
function bodyOf(content, title) {
    return String(content || '').replace(new RegExp((sxT("LGjZBDcuQb2i_urOdBSVbjBX47B12ByYLdHscLFVT7pCUVLo9QDZ57PncknRj3uQz-QPj4") + String(escapeRegex(title)) + sxT("mt2PfvuVDHNacUBLGJVor9wGB9f"))), '');
}
function keysUntouched(title, keys, body, skip = []) {
    return sameKeys$1(keys, OLD_TRIGGERS[title] || [title])
        || sameKeys$1(keys, keysOf0181(title, body))
        || sameKeys$1(keys, sectionKeys(title, body, { skip }))
        || sameKeys$1(keys, sectionKeys(title, body));
}
function freshKeys(entry, { before = entry?.content, after = entry?.content, skip = [] } = {}) {
    const title = sectionOf(entry);
    if (!title || !keysUntouched(title, entry.key, bodyOf(before, title), skip))
        return null;
    const keys = sectionKeys(title, bodyOf(after, title), { skip });
    return sameKeys$1(keys, entry.key) ? null : keys;
}
function speakerNames(...more) {
    const names = [...listCharacters().map(item => item.name), ...listPersonas().map(item => item.name), ...more];
    return [...new Set(names.map(name => String(name || '').trim()).filter(Boolean))];
}
async function readPart(item) {
    if (item.target)
        return readCardPart(item.target);
    if (item.edit.part === 'desc')
        return { text: String((await currentPersona())?.description || '') };
    const data = await loadRawWorldBook(item.book);
    const entry = data?.entries?.[item.edit.part.slice(3)];
    if (!entry)
        throw new Error(sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCHBaTkG"));
    return { text: String(entry.content || ''), data, entry };
}
async function writePart(item, part, next) {
    if (item.target) {
        await writeCardPart(item.target, part, next);
        return;
    }
    if (item.edit.part === 'desc') {
        await writeCurrentDescription(next);
        return;
    }
    const keys = freshKeys(part.entry, { before: part.text, after: next, skip: speakerNames() });
    if (keys)
        part.entry.key = keys;
    part.entry.content = next;
    await saveWorldBook(item.book, part.data);
}
const applyTo = (apply, item, text, edit) => (item.target?.from ? applyFrom(text, edit, item.target.from, apply) : apply(text, edit));
async function samePersona(item) {
    if (item.target) {
        await sameCard(item.target);
        return;
    }
    const persona = await currentPersona();
    if (persona?.id !== item.personaId)
        throw new Error(sxT("PwJVD29OPYSpWoe0b6Jj05T0YoaKf1sBZYp55ACB4DpGEy1GH9MPgOyKcqNGETxbDLyNJ2P0"));
}
let order = 0;
function undoRecord(before, after) {
    let head = 0;
    const max = Math.min(before.length, after.length);
    while (head < max && before[head] === after[head])
        head += 1;
    let tail = 0;
    while (tail < max - head && before[before.length - 1 - tail] === after[after.length - 1 - tail])
        tail += 1;
    return { before, after, head, tail, at: ++order };
}
const PADS = [[24, 24], [12, 12], [6, 6], [16, 0], [0, 16], [6, 0], [0, 6], [0, 0]];
function revertIn(text, undo) {
    if (text === undo.after)
        return undo.before;
    const newEnd = undo.after.length - undo.tail;
    const oldEnd = undo.before.length - undo.tail;
    for (const [left, right] of PADS) {
        const start = Math.max(0, undo.head - left);
        const from = undo.after.slice(start, Math.min(undo.after.length, newEnd + right));
        const at = from ? text.indexOf(from) : -1;
        if (at < 0 || at !== text.lastIndexOf(from))
            continue;
        const to = undo.before.slice(start, Math.min(undo.before.length, oldEnd + right));
        return text.slice(0, at) + to + text.slice(at + from.length);
    }
    return null;
}
async function guarded(item, run) {
    if (item.busy)
        return;
    item.busy = true;
    item.error = '';
    notify();
    if (!item.target)
        await snapPersona(item.personaId, item.why || sxT("si0LfKd_t57"));
    try {
        await run();
    }
    catch (error) {
        item.error = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
    }
    item.busy = false;
    notify();
}
async function writeSupplement(itemId) {
    const item = findItem(itemId);
    if (!(item?.keys || item?.edit || item?.group) || item.status !== 'proposed')
        return true;
    if (!await ownBook(item))
        return false;
    if (item.keys) {
        await writeKeys(item);
        return true;
    }
    if (item.group) {
        await writeGroup(item);
        return true;
    }
    await guarded(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore();
        const { part, next } = await bookTask(async () => {
            const read = await readPart(item);
            const changed = applyTo(applySupplement, item, read.text, item.edit);
            if (changed === null)
                throw new Error(sxT("mqHdabGFli0JfMWx2mY3WB9SAfaTPb7ykSuIRUOfwu5CV95P7z6YrvWQpZs2XvbR2uq-5-a_NqTddaTDoUGM5uus"));
            await writePart(item, read, changed);
            return { part: read, next: changed };
        });
        Object.assign(item, { status: 'written', undo: undoRecord(part.text, next) });
        if (item.story)
            markStory(item.story.chat, item.story.upTo);
        pairPicked(item, true);
    });
    return true;
}
async function ownBook(item) {
    const part = item.keys?.part || item.edit?.part || '';
    if (part === 'desc' || !item.book)
        return true;
    const { checkShared } = await import("./sharedGuard.js?v=0.63.0");
    const book = await checkShared(item.personaId, item.book);
    if (!book)
        return false;
    if (book !== item.book) {
        for (const other of personaLog(item.personaId))
            if (other.book === item.book && other.status === 'proposed')
                other.book = book;
        item.book = book;
        notify();
    }
    return true;
}
function pairPicked(item, picked) {
    if (!item.pair)
        return;
    for (const other of runPair(item)) {
        if (picked && other.status === 'proposed')
            Object.assign(other, { status: 'dropped', byPair: true });
        else if (!picked && other.byPair && other.status === 'dropped')
            Object.assign(other, { status: 'proposed', byPair: false });
    }
}
const runPair = item => pairItems(item.pair).filter(other => other !== item);
const sameKeys = (a, b) => JSON.stringify([...(a || [])]) === JSON.stringify([...(b || [])]);
async function swapKeys(item, from, to) {
    await samePersona(item);
    await bookTask(async () => {
        const data = await loadRawWorldBook(item.book);
        const entry = data?.entries?.[item.keys.part.slice(3)];
        if (!entry)
            throw new Error(sxT("rl11xEIcFH64qoxS3Drr-GQ_ZkzbK2EEFcz4mLYSoCndJTkG"));
        if (!sameKeys(entry.key, from))
            throw new Error(sxT("78RGEij89rObp-o8-bxmeYX8LEhzBihoMWvTwoBEDkZdMzdv7h_qrrJNoDCCag_mmKw"));
        entry.key = [...to];
        await saveWorldBook(item.book, data);
    });
}
async function writeKeys(item) {
    await guarded(item, async () => {
        await swapKeys(item, item.keys.before, item.keys.after);
        Object.assign(item, { status: 'written', undo: { at: ++order } });
    });
}
async function writeGroup(item) {
    await guarded(item, async () => {
        await samePersona(item);
        const { addGroup } = await import("./book.js?v=0.63.0");
        const done = await addGroup({ book: item.book, personaName: item.personaName, group: item.group });
        if (done.book !== item.book)
            for (const other of personaLog(item.personaId))
                if (other.status === 'proposed' && other.book === item.book)
                    other.book = done.book;
        Object.assign(item, { book: done.book, where: done.title, status: 'written', undo: { at: ++order, ...done.undo } });
    });
}
async function editWritten(itemId, added) {
    const item = findItem(itemId);
    if (!item?.undo || item.status !== 'written')
        return false;
    const parts = splitChange(item.edit.before, item.edit.after);
    const after = parts.head + String(added ?? '') + parts.tail;
    if (after === item.edit.after)
        return false;
    let done = false;
    await guarded(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore();
        const edit = { ...item.edit, after };
        const undo = await bookTask(async () => {
            const part = await readPart(item);
            const base = revertIn(part.text, item.undo);
            if (base === null)
                throw new Error(sxT("-r53GWpdUhJfYIQQlYb20_mZG1b-aVhesbgevZzOzAfH9c93cZwp06tI6Oq84x3sNvDN5lRVCmGpqs-7"));
            const next = applyTo(applySupplement, item, base, edit);
            if (next === null)
                throw new Error(sxT("RCMXLMDwcGmlr6Sjd0KpIhZtLJ01biOXftv"));
            await writePart(item, part, next);
            return undoRecord(base, next);
        });
        Object.assign(item, { edit, edited: true, undo });
        done = true;
    });
    return done;
}
async function undoSupplement(itemId) {
    const item = findItem(itemId);
    if (!item?.undo || item.status !== 'written')
        return;
    if (item.keys) {
        await guarded(item, async () => { await swapKeys(item, item.keys.after, item.keys.before); item.status = 'undone'; });
        return;
    }
    if (item.group) {
        await guarded(item, async () => {
            await samePersona(item);
            const { removeGroup } = await import("./book.js?v=0.63.0");
            await removeGroup(item.book, item.undo);
            item.status = 'undone';
        });
        return;
    }
    await guarded(item, async () => {
        await samePersona(item);
        await bookTask(async () => {
            const part = await readPart(item);
            const back = revertIn(part.text, item.undo);
            if (back === null)
                throw new Error(sxT("-r53GWpdUhJfYIQQlYb20_mZG1b-aVhesbgevZzOEWjixtPw0QCp06tI6Oq84x3sNvDN5lRVCmGpqs-7"));
            await writePart(item, part, back);
        });
        item.status = 'undone';
        pairPicked(item, false);
    });
}
async function writeRun(run) {
    for (const item of runItems(run))
        if (item.status === 'proposed' && !await writeSupplement(item.id))
            return;
}
async function undoRun(run) {
    const written = runItems(run).filter(item => item.status === 'written').sort((a, b) => b.undo.at - a.undo.at);
    for (const item of written)
        await undoSupplement(item.id);
}
let toolsCore = null;
const loadTools = () => (toolsCore ??= import("./assistantTools.js?v=0.63.0"));
async function askTool(tool, ask = '') {
    const info = TOOLS.find(item => item.tool === tool);
    if (!info || getSupplement().status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const log = personaLog(persona.id);
    for (const item of log)
        if (item.status === 'proposed')
            item.status = 'dropped';
    const words = String(ask || '').trim().slice(0, 1000);
    log.push({ id: `u${Date.now()}`, who: 'user', text: words ? ("" + String(info.name) + sxT("sE7") + String(words)) : info.name });
    const card = tool === 'draw' ? null : await cardReference(`${words}\n${String(persona.description || '').slice(0, tool === 'card' ? 20000 : 2000)}`.trim()).catch(() => null);
    const why = (sxT("pKCqFFHDHuWZzw") + String(info.name));
    await converse(persona, log, { retryTool: tool, retryAsk: words }, 8000, async (parts) => {
        const core = await loadTools();
        const request = core.buildToolRequest(tool, { parts, card, ask: words });
        return {
            request,
            take(raw, proposal) {
                const reply = core.parseToolReply(tool, raw, parts.map(part => part.id));
                const tagged = edit => ({ ...proposal(edit), why });
                if (tool === 'all')
                    return withCut(reply, allItems(reply, tagged, keyCards(reply, parts, persona).map(item => ({ ...item, why })), request.skipped));
                if (tool === 'wardrobe')
                    return withCut(reply, groupItems(reply, persona, why, parts));
                if (reply.conflicts.length)
                    return withCut(reply, conflictItems(reply, tagged));
                if (tool === 'keys')
                    return withCut(reply, keyItems(reply, parts, persona).map(item => (item.keys ? { ...item, why } : item)));
                return withCut(reply, entries({ ...reply, edit: reply.edits[0] || null, conflict: '' }, tagged));
            },
        };
    });
    return true;
}
const lead = text => ({ id: `x${Date.now()}`, who: 'xiaowa', text });
function issueCards(conflicts, proposal, run) {
    const now = Date.now();
    return conflicts.flatMap((clash, index) => {
        const pair = clash.choices.length > 1 ? `p${now}-${index}` : undefined;
        const id = `x${now}-c${clash.kind || ''}${index}`;
        return [{ id, who: 'xiaowa', text: clash.what, follow: true },
            ...clash.choices.map((choice, at) => ({ id: `${id}-${at}`, who: 'xiaowa', text: '', follow: true, choice: choice.label, pair, run: pair ? undefined : run, ...proposal(choice.edit) }))];
    });
}
function conflictItems(reply, proposal) {
    return [lead(reply.say), ...issueCards(reply.conflicts, proposal, reply.conflicts.length > 1 ? `r${Date.now()}` : undefined)];
}
function keyCards(reply, parts, persona, run) {
    const now = Date.now();
    return reply.keys.map((item, index) => {
        const part = parts.find(one => one.id === item.part);
        return { id: `x${now}-k${index}`, who: 'xiaowa', text: '', follow: true, run,
            keys: { part: item.part, before: part?.keys || [], after: item.keys, why: item.why },
            where: part?.title || sxT("F5A71XBi"), book: persona.lorebook || '', personaId: persona.id, status: 'proposed' };
    });
}
const keyItems = (reply, parts, persona) => [lead(reply.say), ...keyCards(reply, parts, persona, reply.keys.length > 1 ? `k${Date.now()}` : undefined)];
const ALL_HEADS = { conflict: sxT("LSue-ojajvC"), card: sxT("F4cS5tgk69TJQFuXJ1w"), gap: sxT("gYjHSgOcgJKIjnzy1DrEUw"), cliche: sxT("OYpMDw") };
const skipWhy = name => (name === TOOLS.find(item => item.tool === 'card').name ? sxT("8vqkBKV0p6gQNzwLX_FCgjWeJqI") : sxT("IRDL59GLK0jDzpikT1w"));
function allItems(reply, proposal, keys, skipped = []) {
    const now = Date.now();
    const run = `a${now}`;
    const missed = skipped.map(name => (sxT("XOk") + String(name) + sxT("PFuDHw") + String(skipWhy(name)) + sxT("Tz7"))).join(sxT("4qk"));
    const head = (name, count) => ({ id: `h${now}-${name}`, who: 'xiaowa', text: '', head: ("" + String(name) + " \u00B7 " + String(count) + sxT("v_uSTy")), follow: true });
    const parts = Object.entries(ALL_HEADS).flatMap(([kind, name]) => {
        const list = reply.conflicts.filter(item => item.kind === kind);
        return list.length ? [head(name, list.length), ...issueCards(list, proposal, run)] : [];
    });
    return [lead(reply.say + (missed ? (sxT("uv4JdauNak4PUmI_") + String(missed) + sxT("4Kk")) : '')), ...parts,
        ...(keys.length ? [head(sxT("O1OJSnRc"), keys.length), ...keys.map(item => ({ ...item, run }))] : [])];
}
function groupItems(reply, persona, why, parts) {
    const now = Date.now();
    const run = reply.groups.length > 1 ? `w${now}` : undefined;
    const has = title => parts.some(part => part.id !== 'desc' && part.title.trim() === (sxT("mEFmSHrZQxGKcwS_bPh98C_g") + String(title)));
    return [{ id: `x${now}`, who: 'xiaowa', text: reply.say }, ...reply.groups.map((group, index) => ({
            id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, run, group, where: (sxT("WUA-WK_Hhh9fzw") + String(group.title)), into: has(group.title),
            book: persona.lorebook || '', personaId: persona.id, personaName: persona.name || '', status: 'proposed', why,
        }))];
}
const tools = Object.freeze(Object.defineProperty({
    __proto__: null,
    TOOLS,
    askTool
}, Symbol.toStringTag, { value: 'Module' }));
function toolsRow(failed, onAsk, onPage) {
    const chip = h('button', { type: 'button', class: 'sx-as-chip sx-chat-tools', attrs: { 'aria-expanded': 'false', 'aria-label': (sxT("pKCqFFHDHuIL2I") + String(TOOLS.map(item => item.name).join(sxT("4qk")))) } });
    const grid = h('div', { class: 'sx-chat-toolgrid', hidden: true });
    let open = false;
    const set = value => {
        open = value;
        grid.hidden = !open;
        chip.setAttribute('aria-expanded', String(open));
        chip.replaceChildren(sxT("si0LfpFHrc7"), icon(open ? 'up' : 'down', 14));
    };
    chip.addEventListener('click', () => set(!open));
    grid.append(...TOOLS.map(info => {
        const button = h('button', { type: 'button', class: 'sx-btn sx-chat-tool' }, h('b', { text: info.name }), h('small', { text: info.note }));
        if (info.page)
            button.dataset.page = info.tool;
        button.addEventListener('click', () => {
            set(false);
            if (info.page)
                onPage?.(info.tool);
            else if (info.ask)
                onAsk(info);
            else
                askTool(info.tool).catch(failed);
        });
        return button;
    }));
    set(false);
    return {
        chip,
        grid,
        paint(busy, noPersona = false) {
            for (const button of grid.querySelectorAll('button'))
                button.disabled = busy || (noPersona && !button.dataset.page);
            chip.disabled = busy;
            if (busy && open)
                set(false);
        },
        run: (tool, ask) => askTool(tool, ask).catch(failed),
    };
}
const choiceLine = item => (item.choice ? h('p', { class: 'sx-chat-choice', text: item.choice }) : null);
function keysView(item) {
    const list = words => h('span', { class: 'sx-chat-keys', text: words.length ? words.join(sxT("4qk")) : sxT("PIGrRl6OijU") });
    return [
        h('p', { class: 'sx-chat-where', text: (sxT("4xhB5XGnDnR4uLVzxlG") + String(item.where || sxT("F5A71XBi"))) }),
        h('div', { class: 'sx-chat-keybox' }, h('div', null, h('small', { text: sxT("MYxhzw") }), list(item.keys.before)), h('div', null, h('small', { text: sxT("NGNdv4") }), list(item.keys.after)), item.keys.why ? h('p', { class: 'sx-as-meta', text: item.keys.why }) : null),
    ];
}
const editing = new Set();
const lines = text => String(text || '').split('\n').map(line => line.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean);
function groupCard(item, refresh) {
    const { group } = item;
    const where = h('small', { class: 'sx-chat-where', text: `${item.into ? sxT("fZb3Vw") : sxT("nn47dVpk4UC")} · ${item.where}` });
    const keys = h('p', { class: 'sx-as-meta sx-chat-keyline', text: (sxT("S1DkSjg9") + String(group.keys.join(sxT("4qk"))) + sxT("sUboMrRGiBk")) });
    if (editing.has(item.id) && item.status === 'proposed')
        return editor(item, where, keys, refresh);
    editing.delete(item.id);
    const card = h('div', { class: 'sx-as-card' }, where, h('div', { class: 'sx-chat-diff sx-chat-lines', dataset: { kind: 'add' } }, ...group.items.map(text => h('ins', { class: 'sx-chat-add', text }))), keys);
    if (item.status === 'proposed') {
        const own = h('button', { type: 'button', class: 'sx-btn', text: sxT("o1Kpps2K"), disabled: !!item.busy });
        own.addEventListener('click', () => { editing.add(item.id); refresh(); });
        const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), disabled: !!item.busy });
        write.addEventListener('click', () => writeSupplement(item.id));
        card.append(h('div', { class: 'sx-btn-row' }, own, write));
    }
    else if (item.status === 'written') {
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
        undo.addEventListener('click', () => undoSupplement(item.id));
        card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("MSO5Jfb3pBk") }), undo));
    }
    else
        card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
    if (item.error)
        card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
    return card;
}
function editor(item, where, keys, refresh) {
    const area = h('textarea', { class: 'sx-field sx-as-edit', value: item.group.items.join('\n'), rows: 4, attrs: { 'aria-label': sxT("0Oc6JAxh6u6hDKJIwkUiFoqkp9gMw4") } });
    const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("0zMjkzBi") });
    const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
    const fit = () => { area.style.height = 'auto'; area.style.height = `${Math.min(260, area.scrollHeight + 2)}px`; };
    const check = () => { save.disabled = !lines(area.value).length; };
    area.addEventListener('input', () => { fit(); check(); });
    save.addEventListener('click', () => {
        const next = lines(area.value);
        if (!next.length)
            return;
        item.group = { ...item.group, items: next };
        item.edited = true;
        editing.delete(item.id);
        refresh();
    });
    cancel.addEventListener('click', () => { editing.delete(item.id); refresh(); });
    check();
    requestAnimationFrame(() => { fit(); area.focus(); });
    return h('div', { class: 'sx-as-card' }, where, h('small', { class: 'sx-as-meta sx-chat-keyline', text: sxT("rHdxIlpkYWI") }), area, keys, h('div', { class: 'sx-btn-row' }, cancel, save));
}
const MAX_TEXT = 1000;
const row = (...children) => h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
const CHAT_EVENTS = ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_DELETED'];
function supplementRoom(body, foot, onPage) {
    body.className = 'sx-body sx-as-body';
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("s2FLJPHSs-67uy"), attrs: { 'aria-label': sxT("1H7HKcpXQWuCXmr_tliKBI") } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    const story = h('button', { type: 'button', class: 'sx-as-chip', text: sxT("WzIMB_f6Kn19XZDceqG"), disabled: true });
    const storyNote = h('small');
    const tools = toolsRow(error => failed(error), info => setAsk(info), onPage);
    const quick = h('div', { class: 'sx-as-quick' }, story, tools.chip, storyNote);
    const askRow = h('div', { class: 'sx-chat-askbar', hidden: true });
    foot.replaceChildren(tools.grid, quick, askRow, h('div', { class: 'sx-as-compose' }, input, send));
    let asking = null;
    function setAsk(info) {
        asking = info;
        askRow.hidden = !info;
        quick.hidden = !!info;
        input.placeholder = info ? info.ask.placeholder : sxT("s2FLJPHSs-67uy");
        input.setAttribute('aria-label', info ? ("" + String(info.name) + sxT("sE7") + String(info.ask.hint)) : sxT("1H7HKcpXQWuCXmr_tliKBI"));
        if (!info) {
            askRow.replaceChildren();
            return;
        }
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: info.ask.cancel });
        cancel.addEventListener('click', () => setAsk(null));
        askRow.replaceChildren(h('b', { text: info.name }), h('small', { text: info.ask.hint }), cancel);
        if (!input.disabled && !window.matchMedia?.('(pointer: coarse)').matches)
            input.focus();
    }
    let alive = true;
    let shown = '';
    let live = null;
    let frame = 0;
    let painted = -1;
    let editing = null;
    const fit = () => { input.style.height = 'auto'; input.style.height = `${Math.min(110, input.scrollHeight + 2)}px`; };
    input.addEventListener('input', fit);
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (window.matchMedia?.('(pointer: coarse)').matches)
            return;
        event.preventDefault();
        submit();
    });
    const failed = error => body.append(row(h('p', { class: 'sx-as-say sx-as-note', text: errorText(error) })));
    const ask = (text, options) => askSupplement(text, options).catch(failed);
    const record = () => askStory().catch(failed);
    story.addEventListener('click', record);
    async function paintStory() {
        let range = null;
        try {
            range = await storyRange();
        }
        catch { }
        if (!alive)
            return;
        const snap = getSupplement();
        story.disabled = !range?.count || !snap.personaId || snap.status === 'thinking';
        storyNote.textContent = !range?.total ? '' : !range.count ? sxT("mS1ta6i76nerKnuR") : range.rest ? (sxT("Ap2uaI") + String(range.from) + sxT("lE7") + String(range.to) + sxT("ki2EjUuVvhY4cpXTSwnL0ozAtaf") + String(range.rest) + sxT("v_cczw")) : (sxT("h5B9ygla") + String(range.from) + sxT("P6sxVPOcYz5OmTw-aMMJ64") + String(range.count) + sxT("v_cczw"));
    }
    function submit() {
        const text = input.value.trim();
        if (getSupplement().status === 'thinking')
            return;
        if (asking) {
            const { tool } = asking;
            input.value = '';
            fit();
            setAsk(null);
            tools.run(tool, text);
            return;
        }
        if (!text)
            return;
        input.value = '';
        fit();
        ask(text);
    }
    send.addEventListener('click', () => (getSupplement().status === 'thinking' ? stopSupplement() : submit()));
    function editor(item) {
        const written = item.status === 'written';
        const area = h('textarea', { class: 'sx-field sx-as-edit', value: editing.text, rows: 3, placeholder: sxT("F3RR2G-G4vr1eTkh5n2k-_28VnQgrVp6"), attrs: { 'aria-label': sxT("077Kij_7NDAWD3i8") } });
        const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuHwkgAm") : sxT("0zMjkzBi") });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), disabled: !!item.busy });
        const fitArea = () => { area.style.height = 'auto'; area.style.height = `${Math.min(220, area.scrollHeight + 2)}px`; };
        const check = () => { save.disabled = !!item.busy || (written ? area.value === proposalDraft(item) : !editedChange(item.edit, area.value)); };
        const close = () => { editing = null; shown = ''; paint(); };
        area.addEventListener('input', () => { editing.text = area.value; fitArea(); check(); });
        save.addEventListener('click', async () => {
            if (!written) {
                if (editProposal(item.id, area.value))
                    close();
                return;
            }
            if (await editWritten(item.id, area.value))
                close();
        });
        cancel.addEventListener('click', close);
        check();
        requestAnimationFrame(() => { fitArea(); area.focus(); });
        return h('div', { class: 'sx-as-card' }, changeView(item.edit, item.where || sxT("ei94Dw"))[0], area, item.error ? h('p', { class: 'sx-as-say sx-as-note', text: item.error }) : null, h('div', { class: 'sx-btn-row' }, cancel, save));
    }
    const editable = item => item.status === 'proposed' || item.status === 'written';
    function proposal(item) {
        if (item.keys)
            return keysCard(item);
        if (item.group)
            return groupCard(item, () => { shown = ''; paint(); });
        if (editing?.id === item.id && editable(item))
            return editor(item);
        const card = h('div', { class: 'sx-as-card' }, choiceLine(item), changeView(item.edit, item.where || sxT("ei94Dw")));
        if (item.status === 'proposed') {
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), disabled: !!item.busy });
            write.addEventListener('click', () => writeSupplement(item.id));
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("6tiBnkeEFUy") });
            again.addEventListener('click', () => { dropProposal(item.id); ask(sxT("6tiBnkeEFUy"), item.run ? { about: item.id } : undefined); });
            const own = h('button', { type: 'button', class: 'sx-btn', text: sxT("o1Kpps2K"), disabled: !!item.busy });
            own.addEventListener('click', () => { editing = { id: item.id, text: proposalDraft(item) }; shown = ''; paint(); });
            card.append(h('div', { class: 'sx-btn-row' }, again, own, write));
        }
        else if (item.status === 'written') {
            const own = h('button', { type: 'button', class: 'sx-as-link', text: sxT("o1Kpps2K"), disabled: !!item.busy });
            own.addEventListener('click', () => { item.error = ''; editing = { id: item.id, text: proposalDraft(item) }; shown = ''; paint(); });
            const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
            undo.addEventListener('click', () => undoSupplement(item.id));
            card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("MSO5Jfb3pBk") }), own, undo));
        }
        else
            card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
        if (item.error)
            card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
        return card;
    }
    function keysCard(item) {
        const card = h('div', { class: 'sx-as-card' }, keysView(item));
        if (item.status === 'proposed') {
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item.busy ? sxT("WuGOSPAm") : sxT("6timWSup_uk"), disabled: !!item.busy });
            write.addEventListener('click', () => writeSupplement(item.id));
            card.append(h('div', { class: 'sx-btn-row' }, write));
        }
        else if (item.status === 'written') {
            const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!item.busy });
            undo.addEventListener('click', () => undoSupplement(item.id));
            card.append(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("yEZjkzBi") }), undo));
        }
        else
            card.append(h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") }));
        if (item.error)
            card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
        return card;
    }
    function runButtons(item) {
        const items = runItems(item.run);
        if (items.length < 2 || items[items.length - 1] !== item)
            return null;
        const working = items.some(one => one.busy);
        const waiting = items.filter(one => one.status === 'proposed');
        if (waiting.length) {
            const all = h('button', { type: 'button', class: 'sx-btn sx-btn-primary sx-chat-all', text: working ? sxT("WuGOSPAm") : (sxT("sn7Gn-_yNLzJKjG_") + String(waiting.length) + " " + String(item.group ? sxT("879") : sxT("qlC")) + sxT("Tz7")), disabled: working });
            all.addEventListener('click', () => writeRun(item.run));
            return all;
        }
        if (items.filter(one => one.status === 'written').length < 2)
            return null;
        const back = h('button', { type: 'button', class: 'sx-btn sx-chat-all', text: working ? sxT("AeQ4MiqIOQ4") : sxT("ceOvu6no-A8"), disabled: working });
        back.addEventListener('click', () => undoRun(item.run));
        return back;
    }
    function moreStory(item, busy) {
        const { log } = getSupplement();
        if (!item.story?.more || log[log.length - 1] !== item)
            return null;
        const wrote = !item.edit || runItems(item.run).some(one => one.status === 'written');
        const next = h('button', { type: 'button', class: 'sx-btn sx-chat-all', text: wrote ? sxT("xoR10Z5mjBVV-I") : sxT("sTznD_HpzMgfIX-j2_GBooOU5f4"), disabled: busy || !!item.busy });
        next.addEventListener('click', () => { next.disabled = true; nextStory(item.story).catch(failed); });
        return next;
    }
    function entry(item, busy) {
        if (item.who === 'user')
            return h('div', { class: 'sx-as-me', text: item.text });
        if (item.who === 'note') {
            const parts = [h('p', { class: 'sx-as-say sx-as-note', text: item.text })];
            if (item.retry || item.retryStory || item.retryTool) {
                const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: busy });
                again.addEventListener('click', () => (item.retryStory ? record() : item.retryTool ? tools.run(item.retryTool, item.retryAsk) : ask(item.retry)));
                parts.push(again);
            }
            return row(...parts);
        }
        const node = row(item.head ? h('p', { class: 'sx-chat-topic', text: item.head }) : null, item.text ? h('p', { class: 'sx-as-say', text: item.text }) : null, item.conflict ? h('p', { class: 'sx-as-say sx-chat-clash', text: item.conflict }) : null, item.edit || item.keys || item.group ? proposal(item) : null, item.run ? runButtons(item) : null, moreStory(item, busy));
        if (item.follow)
            node.classList.add('sx-as-follow');
        return node;
    }
    function paint() {
        frame = 0;
        const snap = getSupplement();
        const busy = snap.status === 'thinking';
        if (editing && !snap.log.some(item => item.id === editing.id && editable(item)))
            editing = null;
        const key = [snap.personaId, busy, snap.log.length, editing?.id || '', snap.log.map(item => `${item.status || ''}${item.busy ? '*' : ''}${item.error || ''}`).join(',')].join('|');
        if (key === shown) {
            if (live)
                live.textContent = (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        paintStory();
        const rows = snap.personaId ? [] : [row(h('p', { class: 'sx-as-say', text: sxT("Nsrqz1WdiQV1W_P8B6NtpD9hOGI9tidGELYgcEEXHeZ6rYcfLncruWUtB2AGGL-qXUB50P5pGbfKCI") }))];
        if (snap.personaId && !snap.log.length)
            rows.push(row(h('p', { class: 'sx-as-say', text: (sxT("aFjOKjg9") + String(snap.personaName) + sxT("LH7RqR3ASKRRkG4O2wMjm7vY_WYgN8LiYcY7bdt6qKkto3K1GFeLuYv8O2nkM9jLpTt-NshXQdpn6zlbgtTDIxFYK1aXTOFCB0FHygAZx_4WZwi48qwx9r3MAuCJC3sULZydyrpGVpTdphHo-osG9I0RdeUz572hOJj_o4R8Y-SFaEZgk1pUPCsRK-q9I4")) })));
        const entries = snap.log.map(item => entry(item, busy));
        rows.push(...entries);
        live = busy ? h('p', { class: 'sx-as-live', text: (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(snap.chars)) + sxT("v_cnTw")), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(row(live));
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 80;
        const last = snap.log[snap.log.length - 1];
        let lead = snap.log.length - 1;
        while (lead > 0 && snap.log[lead].follow)
            lead -= 1;
        const newest = snap.log.length > painted && last && last.who !== 'user' ? entries[lead] : null;
        body.replaceChildren(...rows);
        revealNewest(body, newest, nearBottom || busy || painted < 0);
        painted = snap.log.length;
        tools.paint(busy, !snap.personaId);
        send.dataset.stop = String(busy);
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : sxT("yHo5yI"));
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
        input.disabled = !snap.personaId;
    }
    const schedule = () => {
        if (!frame)
            frame = setTimeout(paint, 100);
    };
    const unwatch = watchSupplement(schedule);
    const ctx = getContext();
    const onChat = () => { paintStory(); };
    for (const name of CHAT_EVENTS) {
        const type = ctx?.eventTypes?.[name];
        if (type)
            try {
                ctx.eventSource?.on?.(type, onChat);
            }
            catch { }
    }
    paint();
    refreshPersona().then(() => {
        if (!input.disabled && !window.matchMedia?.('(pointer: coarse)').matches)
            input.focus();
    }).catch(() => { });
    return {
        dispose() {
            alive = false;
            unwatch();
            clearTimeout(frame);
            for (const name of CHAT_EVENTS) {
                const type = ctx?.eventTypes?.[name];
                if (type)
                    try {
                        ctx.eventSource?.removeListener?.(type, onChat);
                    }
                    catch { }
            }
        },
    };
}
const BIG_KEY = 'totos_chatwin_big_v1';
const TABS = [['supplement', sxT("CVVRdvOkVTf")], ['opening', sxT("koI1fylUnUEqn4")], ['greeting', sxT("MSo9F9ORPE8")]];
const PAGES = TOOLS.filter(item => item.page).map(item => item.tool);
let open = null;
let seen = 0;
let flow = null;
let cheats = null;
let greet = null;
let lastTab = { chat: '', tab: '' };
function mood() {
    const snap = getSupplement();
    if (snap.log.length < seen)
        seen = snap.log.length;
    if (open) {
        seen = snap.log.length;
        setBallMood('rest');
        return;
    }
    const own = snap.status === 'thinking' ? 'think' : snap.log.length > seen ? 'news' : 'rest';
    const moods = [own, flow?.openingMood() || 'rest', greet?.greetingMood() || 'rest', cheats?.cheatMood() || 'rest'];
    setBallMood(moods.includes('think') ? 'think' : moods.includes('news') ? 'news' : 'rest');
}
watchSupplement(mood);
async function loadFlow() {
    if (flow)
        return;
    flow = await import("./flow.js?v=0.63.0");
    flow.watchOpening(mood);
}
async function toggleSupplement(ball) {
    if (open) {
        open.close();
        return;
    }
    await loadFlow();
    if (open)
        return;
    open = build(ball, firstTab());
    mood();
}
async function showChatWindow(tab) {
    await loadFlow();
    if (open) {
        await open.show(tab, true);
        return;
    }
    open = build(document.querySelector('.sx-chat-ball'), tab);
    mood();
}
function firstTab() {
    if (greet?.greetingMood() === 'news')
        return 'greeting';
    if (cheats && cheats.cheatMood() !== 'rest')
        return 'cheat';
    if (flow?.openingMood() === 'news')
        return 'opening';
    if (getSupplement().log.length > seen)
        return 'supplement';
    if (lastTab.chat && lastTab.chat === chatKey())
        return lastTab.tab;
    return isFreshChat() ? 'opening' : 'supplement';
}
function build(ball, startTab) {
    const body = h('div', { class: 'sx-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const tabs = h('div', { class: 'sx-chat-tabs', attrs: { role: 'tablist' } });
    let big = readUi('chatBig', BIG_KEY) === true;
    const sizeButton = h('button', { type: 'button', class: 'sx-icon-btn' });
    const node = h('section', { class: 'sx-root sx-chat-win', attrs: { 'aria-label': sxT("PYdvT4") } }, h('header', { class: 'sx-chat-head' }, tabs, h('span', { class: 'sx-head-gap' }), sizeButton, iconButton('minimize', sxT("QtXxJPreaAG"), () => close())), body, foot);
    applyTheme(node);
    document.body.append(node);
    lift(node);
    const room = makeRoom(node);
    ball?.classList.add('sx-chat-ball-on');
    let tab = '';
    let current = null;
    function paintSize() {
        node.toggleAttribute('data-big', big);
        sizeButton.replaceChildren(icon(big ? 'shrink' : 'expand'));
        const label = big ? sxT("AkeHFlreE6G") : sxT("NtTXfPreE6G");
        sizeButton.setAttribute('aria-label', label);
        sizeButton.title = label;
    }
    sizeButton.addEventListener('click', () => {
        big = !big;
        writeUi('chatBig', big);
        paintSize();
        room.fit();
    });
    paintSize();
    async function show(next, byUser = false) {
        if (next === tab)
            return;
        tab = next;
        if (byUser)
            lastTab = { chat: chatKey(), tab: next };
        const page = PAGES.includes(tab) ? TOOLS.find(item => item.tool === tab) : null;
        foot.hidden = !!page;
        if (page) {
            const back = h('button', { type: 'button', class: 'sx-chat-back', attrs: { 'aria-label': (sxT("1D4") + String(page.name) + sxT("HthyJ4znFZj8DdKN")) } }, icon('back'), h('span', { text: page.name }), h('small', { text: page.note }));
            back.addEventListener('click', () => show('supplement', true));
            tabs.replaceChildren(back);
        }
        else
            tabs.replaceChildren(...TABS.map(([key, label]) => {
                const button = h('button', { type: 'button', class: 'sx-chat-tab', text: label, attrs: { role: 'tab', 'aria-selected': String(key === tab) } });
                button.addEventListener('click', () => show(key, true));
                return button;
            }));
        current?.dispose();
        current = null;
        body.replaceChildren();
        foot.replaceChildren();
        if (tab === 'supplement') {
            current = supplementRoom(body, foot, page => show(page, true));
            return;
        }
        if (tab === 'cheat') {
            if (!cheats) {
                cheats = await import("./ask.js?v=0.63.0").then(n => n.l);
                cheats.watchCheat(mood);
            }
            const { cheatRoom } = await import("./page.js?v=0.63.0");
            if (tab !== 'cheat' || !open)
                return;
            current = cheatRoom(body);
            return;
        }
        if (tab === 'greeting') {
            if (!greet) {
                greet = await import("./flow2.js?v=0.63.0");
                greet.watchGreeting(mood);
            }
            const { greetingRoom } = await import("./chatTab.js?v=0.63.0");
            if (tab !== 'greeting' || !open)
                return;
            current = greetingRoom(body, foot);
            return;
        }
        const { openingRoom } = await import("./chatTab2.js?v=0.63.0");
        if (tab !== 'opening' || !open)
            return;
        current = openingRoom(body, foot);
    }
    show(startTab);
    const onKey = event => {
        if (event.key === 'Escape' && open)
            close();
    };
    document.addEventListener('keydown', onKey);
    function close() {
        current?.dispose();
        document.removeEventListener('keydown', onKey);
        room.undo();
        node.remove();
        ball?.classList.remove('sx-chat-ball-on');
        open = null;
        seen = getSupplement().log.length;
        mood();
    }
    return { close, show };
}
const window$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    showChatWindow,
    toggleSupplement
}, Symbol.toStringTag, { value: 'Module' }));
export { supplement as $, ASSISTANT_SETTINGS as A, cutSuffix as B, CUT_REPLY as C, sendWhole as D, THEME_CHOICES as E, hostTheme as F, themeChoice as G, HELPERS as H, setThemeChoice as I, changeView as J, personaParts as K, sectionOf as L, MAX_TRAIT_CHARS as M, cardReference as N, firstMessage as O, throughRegex as P, ensureNotGenerating as Q, rawGreetings as R, SPECIAL_WORLDS as S, TOOLS as T, greetingPlaces as U, addCardSwipe as V, cleanGreeting as W, extractJson as X, assistantParse as Y, greetings as Z, story as _, applyTheme as a, tools as a0, window$1 as a1, SPECIAL_RULE_SOURCES as b, MAX_RULES_CHARS as c, readReply as d, settingsGuideText as e, parseSwap as f, parseChat as g, settingLabel as h, settingOptionLabel as i, bodyHits as j, entryPoints as k, readChatFrom as l, matchBits as m, chatLength as n, sectionKeys as o, parseQuiz as p, speakerNames as q, readGreetings as r, switchGreeting as s, chatKey as t, freshKeys as u, cleanCustomLength as v, normalizeSpecialWorld as w, buildSpecialWorldPrompt as x, specialWorldUserLine as y, isFreshChat as z };
