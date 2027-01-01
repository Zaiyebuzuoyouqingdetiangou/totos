import { sxT } from "../textTable.js?v=0.79.1";
import { c as readWorldBook, L as h, N as isMachineEntry, l as loadRawWorldBook, p as plainLines, s as saveWorldBook, X as currentPersona, e as errorText, u as listPersonas, Y as writeCurrentDescription, b as bookTask, O as icon, M as iconButton, V as formatCount, Z as revealNewest, W as noteFreeze, _ as noteError } from "./idle.js?v=0.79.1";
import { e as getSettings, d as saveDraft, h as readUi, z as clamp, J as viewH, L as topEdge, w as writeUi, M as viewW, N as modalOpen, O as lift, V as VERSION, g as getContext, i as inGroupChat, P as rabbitFace, Q as setBallMood, R as openPlugin, S as tuckBall, m as restoreDraft, H as settleDraft } from "./boot.js?v=0.79.1";
import { A as cleanCustomGender, N as NPC_COUNT_RANGE, B as sendReply, C as finishKind, c as characterBookNames, d as currentCharacter, D as cardParts, E as cardPartText, F as ensureBackup, G as writeCardParts, H as touchCard, I as polishIfOn, J as cleanGreeting, K as oldLocal, L as readJsonOr, M as updateJson, O as dropOldLocal, P as report, Q as chatKey, R as MARK, S as listCharacters, T as snapPersona, b as currentCardAvatar, U as noteOf, V as catchUp, W as isFreshChat } from "./chat.js?v=0.79.1";
const THEME_CHOICES = Object.freeze([['host', sxT("2lM9gW2gpX9")], ['light', sxT("bGHvm4")], ['dark', sxT("kGHvm4")]]);
const LOOKS = Object.freeze([['jin', sxT("EGF-yy")], ['lan', sxT("10Afz4")], ['hong', sxT("pMPBzcue")], ['ci', sxT("AZzttI")], ['yao', sxT("Inj04w")], ['shi', sxT("ZQqFzw")]]);
function themeChoice() {
    const value = getSettings().theme;
    return THEME_CHOICES.some(([key]) => key === value) ? value : 'host';
}
function setThemeChoice(value) {
    if (!THEME_CHOICES.some(([key]) => key === value))
        return;
    getSettings().theme = value;
    saveDraft('theme');
    applyThemeAll();
}
function lookChoice() {
    const value = getSettings().look;
    return LOOKS.some(([key]) => key === value) ? value : 'jin';
}
function setLookChoice(value) {
    if (!LOOKS.some(([key]) => key === value))
        return;
    getSettings().look = value;
    saveDraft('look');
    applyThemeAll();
}
const nameOf$1 = (list, value) => list.find(([key]) => key === value)[1];
const lookLine = () => `${nameOf$1(LOOKS, lookChoice())} · ${nameOf$1(THEME_CHOICES, themeChoice())}`;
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
        paint(node, resolvedTheme(), lookChoice());
}
function paint(node, theme, look) {
    node.dataset.sxTheme = theme;
    if (node.dataset.sxSample)
        return;
    if (look === 'jin')
        delete node.dataset.sxLook;
    else
        node.dataset.sxLook = look;
}
function applyThemeAll() {
    const theme = resolvedTheme();
    const look = lookChoice();
    for (const node of document.querySelectorAll('.sx-root'))
        paint(node, theme, look);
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
        const cover = across && a.bottom - b.bottom <= b.top - a.top ? Math.max(0, Math.round(a.bottom - b.top + 8)) : 0;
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
const DRAG = 6;
const NEAR = 28;
const wide = () => window.innerWidth >= 900;
function load() {
    const saved = readUi('chatWin');
    const y = Number(saved?.y);
    return { side: saved?.side === 'left' ? 'left' : 'right', y: saved && Number.isFinite(y) ? clamp(y, 0, 1) : 1 };
}
function makeMovable(node, head, onMoved) {
    const place = load();
    const big = () => node.hasAttribute('data-big');
    const put = top => { node.style.top = `${Math.round(top)}px`; node.style.bottom = 'auto'; };
    function home() {
        const { top, bottom, height } = node.getBoundingClientRect();
        if (top >= 0 && bottom <= viewH() + 1 && height >= 80)
            return { top, height, own: true };
        const css = getComputedStyle(node);
        const gap = Math.max(0, parseFloat(css.bottom)) || 6;
        if (!big())
            return { top: Math.max(topEdge() + 6, viewH() - gap - height), height };
        const first = Math.max(0, parseFloat(css.top)) || 8;
        return { top: first, height: viewH() - first - gap };
    }
    function range() {
        const keep = [node.style.top, node.style.bottom];
        node.style.top = node.style.bottom = '';
        const high = home().top;
        [node.style.top, node.style.bottom] = keep;
        return { low: topEdge() + 6, high };
    }
    function apply() {
        node.dataset.side = place.side;
        for (const name of ['top', 'bottom', 'left', 'right', 'height'])
            node.style[name] = '';
        const at = home();
        if (!at.own) {
            put(at.top);
            if (big())
                node.style.height = `${Math.round(at.height)}px`;
        }
        if (big() || place.y >= 1)
            return;
        const { low, high } = range();
        if (high > low)
            put(low + place.y * (high - low));
    }
    let drag = null;
    let moved = false;
    function onDown(event) {
        if (event.button !== 0 || event.target.closest('.sx-icon-btn') || (big() && !wide()))
            return;
        const box = node.getBoundingClientRect();
        moved = false;
        drag = { x: event.clientX, y: event.clientY, left: box.left, top: box.top, width: box.width, id: event.pointerId, ...range() };
        listen(true);
    }
    function listen(on) {
        const method = on ? 'addEventListener' : 'removeEventListener';
        window[method]('pointermove', onMove);
        window[method]('pointerup', onUp);
        window[method]('pointercancel', onUp);
    }
    function onMove(event) {
        if (!drag)
            return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!moved) {
            if (Math.hypot(dx, dy) < DRAG)
                return;
            moved = true;
            node.dataset.drag = 'true';
            try {
                head.setPointerCapture(drag.id);
            }
            catch { }
        }
        if (!big())
            put(clamp(drag.top + dy, drag.low, drag.high));
        if (wide()) {
            node.style.left = `${Math.round(clamp(drag.left + dx, 8, window.innerWidth - drag.width - 8))}px`;
            node.style.right = 'auto';
        }
    }
    function onUp() {
        if (!drag)
            return;
        const { low, high } = drag;
        drag = null;
        listen(false);
        if (!moved)
            return;
        delete node.dataset.drag;
        const box = node.getBoundingClientRect();
        if (wide())
            place.side = box.left + box.width / 2 < window.innerWidth / 2 ? 'left' : 'right';
        if (!big() && high > low)
            place.y = box.top - low < NEAR ? 0 : high - box.top < NEAR ? 1 : Number(((box.top - low) / (high - low)).toFixed(4));
        writeUi('chatWin', { side: place.side, y: place.y }, { now: true });
        apply();
        onMoved();
    }
    const onClick = event => {
        if (moved) {
            moved = false;
            event.preventDefault();
            event.stopPropagation();
        }
    };
    head.addEventListener('pointerdown', onDown);
    head.addEventListener('click', onClick, true);
    window.addEventListener('resize', apply);
    apply();
    return { apply, undo() { listen(false); window.removeEventListener('resize', apply); } };
}
const LEAST$1 = 40;
const MOST = 20;
const inLayer = node => {
    try {
        return !node.hasAttribute('popover') || node.matches(':popover-open');
    }
    catch {
        return true;
    }
};
function seen$1(node) {
    if (!node.isConnected)
        return false;
    const box = node.getBoundingClientRect();
    return Math.min(box.right, viewW()) - Math.max(box.left, 0) >= LEAST$1 && Math.min(box.bottom, viewH()) - Math.max(box.top, 0) >= LEAST$1;
}
function guardWindow(node, { place, close }) {
    let done = false;
    let times = 0;
    function heal() {
        if (done || document.visibilityState === 'hidden' || !viewW() || !viewH())
            return;
        const taken = node.parentNode !== document.body;
        if ((taken || (!inLayer(node) && !modalOpen())) && times < MOST) {
            times += 1;
            if (taken)
                document.body.append(node);
            lift(node);
        }
        if (seen$1(node))
            return;
        place();
        if (!seen$1(node))
            close();
    }
    const onToggle = event => {
        if (event.newState === 'closed')
            setTimeout(heal, 0);
    };
    node.addEventListener('toggle', onToggle);
    const watch = typeof MutationObserver === 'function' ? new MutationObserver(() => {
        if (node.parentNode !== document.body)
            heal();
    }) : null;
    watch?.observe(document.body, { childList: true });
    return { heal, undo() { done = true; watch?.disconnect(); node.removeEventListener('toggle', onToggle); } };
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
async function cardBooks(character, skipBook = '') {
    const books = [];
    for (const { name } of await characterBookNames(character, { chat: false })) {
        if (name === skipBook)
            continue;
        const entries = (await readWorldBook(name) || []).filter(entry => entry.enabled && entry.content.trim() && !isMachineEntry(entry.title));
        if (entries.length)
            books.push({ name, entries });
    }
    return books;
}
async function cardEditParts(hint, { skipBook = '', words = '', light = false, keep = [] } = {}) {
    const character = await currentCharacter();
    if (!character?.avatar)
        return null;
    const books = await cardBooks(character, skipBook);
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
    return { text: plainLines(entry.content), data, entry };
}
async function writeCardPart(target, part, next) {
    if (!String(next || '').trim())
        throw new Error(EMPTIED);
    await ensureBackup(target.avatar, target.kind === 'wb' ? target.book : '');
    if (target.kind === 'card') {
        await writeCardParts(target.avatar, [{ field: target.field, index: target.index, text: next }]);
    }
    else {
        part.entry.content = next;
        await saveWorldBook(target.book, part.data);
    }
    touchCard(target.avatar);
}
const cardWrite = Object.freeze(Object.defineProperty({
    __proto__: null,
    EMPTIED,
    readCardPart,
    sameCard,
    writeCardPart
}, Symbol.toStringTag, { value: 'Module' }));
function fitReply(core, reply, textOf) {
    let lost = 0;
    const fit = edit => {
        const good = core.fitEdit(textOf(edit.part), edit);
        if (!good)
            lost += 1;
        return good;
    };
    const next = { ...reply };
    if (Array.isArray(reply.edits)) {
        next.edits = core.apart(reply.edits.map(fit).filter(Boolean));
        next.edit = next.edits[0] || null;
    }
    if (Array.isArray(reply.conflicts)) {
        next.conflicts = reply.conflicts.map(clash => ({ ...clash, choices: clash.choices.map(choice => ({ ...choice, edit: fit(choice.edit) })).filter(choice => choice.edit) })).filter(clash => clash.choices.length);
    }
    return { ...next, lost };
}
const lostNote = (lost, shown) => ("" + String(shown ? sxT("2DWVzw") : sxT("DBOOKEsW")) + " " + String(lost) + sxT("0HL5l_9SIZ6aUydl8MWVEpe-p5weQu8edSUi8gU3"));
function dropEmptied(core, reply, onCard) {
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
function addedSpan(before, after) {
    const max = Math.min(before.length, after.length);
    let head = 0;
    while (head < max && before[head] === after[head])
        head += 1;
    let tail = 0;
    while (tail < max - head && before[before.length - 1 - tail] === after[after.length - 1 - tail])
        tail += 1;
    return [head, tail];
}
async function polishItems(items, { said = [], textOf = () => '' } = {}) {
    const input = { said };
    for (const item of items) {
        if ((item.target && !item.line) || item.status !== 'proposed')
            continue;
        if (item.edit) {
            const { before, after } = item.edit;
            const [head, tail] = addedSpan(String(before), String(after));
            const fresh = after.slice(head, after.length - tail);
            if (!fresh.trim())
                continue;
            const whole = String(textOf(item.edit.part) || '');
            const at = whole.indexOf(before);
            const lead = (at >= 0 ? whole.slice(0, at) : '') + after.slice(0, head);
            const next = after.slice(0, head) + await polishIfOn('persona', fresh, { before: lead, input }) + after.slice(after.length - tail);
            if (next !== before && next.trim())
                item.edit = { ...item.edit, after: next };
        }
        else if (item.line) {
            const next = await polishIfOn('persona', item.line, { input });
            if (next.trim() && !next.includes('\n'))
                item.line = next;
        }
        else if (item.group?.items?.length) {
            const lines = (await polishIfOn('persona', item.group.items.join('\n'), { input })).split('\n');
            if (lines.length === item.group.items.length && lines.every(line => line.trim()))
                item.group = { ...item.group, items: lines };
        }
    }
}
const loadCore$1 = () => import("./assistantCrew.js?v=0.79.1");
const HUES = [['coral', 'sky', 'sage', 'lilac'], ['rose', 'honey', 'lilac', 'sage'], ['sky', 'plum', 'honey', 'coral']];
let turn = 0;
async function crewRequest({ parts, card, ask, why, came }) {
    const core = await loadCore$1();
    return {
        request: core.buildCrewRequest({ parts, card, ask, came }),
        take(raw, proposal) {
            const reply = core.parseCrewReply(raw, parts.map(part => part.id));
            const { people, lost } = core.fitCrew(reply.people, id => parts.find(part => part.id === id)?.text);
            const now = Date.now();
            const hues = HUES[turn % HUES.length];
            turn += 1;
            const idOf = (i, k) => `m${now}-${i}-${k}`;
            const count = people.reduce((sum, one) => sum + one.edits.length, 0);
            const items = people.flatMap((one, i) => {
                const run = `m${now}-${i}`;
                return [{ id: `${run}h`, who: 'xiaowa', text: '', follow: true, crew: { name: one.who, idea: one.idea, prop: one.prop, hue: hues[i % hues.length], run } },
                    ...one.edits.map((edit, k) => ({ id: idOf(i, k), who: 'xiaowa', text: '', follow: true, inCrew: true, run, rivals: one.rivals[k].map(([j, at]) => idOf(j, at)), why, ...proposal(edit) }))];
            });
            return [{ ...reply, lost }, [{ id: `x${now}`, who: 'xiaowa', text: reply.say, ...(count ? { tip: (sxT("GcApSPla") + String(count) + sxT("f_tNpSruE3lXErpBQm_ZyN5pc10QdfJd3WxHJfQczJBPhASvIxlfUy")) } : {}) }, ...items]];
        },
    };
}
const crewSaid = (crew, items) => [("" + String(crew.name) + sxT("sE7") + String(crew.idea)), ...items.map(item => ("" + String(freshText(item.edit)) + sxT("T67") + String(item.status === 'written' ? sxT("ItmAoA_yNLzJKEoA") : sxT("vvooINhS4xiVJI")) + sxT("Tz7")))].join('\n');
const freshText = ({ before, after }) => (after.startsWith(before) ? after.slice(before.length) : after).trim();
const items = Object.freeze(Object.defineProperty({
    __proto__: null,
    crewRequest,
    crewSaid,
    freshText
}, Symbol.toStringTag, { value: 'Module' }));
const CHECKS = Object.freeze([
    { tool: 'all', name: sxT("jnjqMfOkVTf"), tab: sxT("OzG2E_Fc"), about: sxT("d53GE-AZphIn-8mvxGoL6rDHX_ofe1A96GWKQLV-5cXADwP_Cosuh84KDwPVCaPdemUiKdHUmWtdNqXOVCC24Z08pHl5gsYz25ahJhhS7jtSgMCieT02uSKPjAm0yvlzTpnG-xLHhsMUoI"),
        say: sxT("81FHjwGx0QJBbpMoudcEIoCdTF2jWjPJwHV-2dGn4spr5QlgVn80MYzueUyUpAGOhbMBxWP0"), placeholder: sxT("UvWVl2sf0JCevD0gYUNfUJYf8ioYh-bVbUw") },
    { tool: 'draw', name: sxT("T8qi-2jpGfI"), tab: sxT("VxwV4qafXbKhXvdXSwy"), about: sxT("8BpODx60axW-DImf_LJWoS_jbFP0QOEjds34HB_qKfcUAzcEhj_WSJ9Ay6Yimgyp376Vh-mLGX6oPDqEeUyXZI"),
        say: sxT("fT-xu0M2gSBzfAilxIwgnRk3au2tPooLqkBH8-JY8gLOv5KDtjDXjLDbpajhBH3MFhQUtB94ehS2dseDU5XOKuus"), placeholder: sxT("-fdJiQ-IM8YmMhBxerO4RSfRWQ8-IvKRbyCvN4") },
]);
const NSFW = Object.freeze({ tool: 'nsfw', name: 'NSFW', note: sxT("n0vrfICz8yGaE8lJbP8CvJY_"), icon: 'nsfw', hue: 'plum', levels: true, about: sxT("E8x8HLTWNGnL1gQYqUmbcnbBPwfOQd0-6wvPRuDTB8_dfePwZYAPYj5JTslh5HAXnS0qk4wSQw9XsssEuPdZsBHFSo4fFZRtWw8pLJUU6gHNQQD-80wjLK8QTI36UVFFusf7RXarPMH9tjtRPcxAsTK4"),
    say: sxT("89wN-Vei5QBgxZoIb381ug4G4B83cuCzckY3Mg_A0uYBFhHof-DA4DcLVOqJU1Ltf19kXfD5stgkIYjnt3qFt-9UKN9"), placeholder: sxT("IAiFf4VypTJe2aFAwkUlF8pqdagMw4") });
const NSFW_CARD = Object.freeze({ ...NSFW, to: 'card', say: sxT("oO6B1Kzoosf-21w6xwFIs_1LyQVQNpG2xKH58928hstQuTijewkxFr6nCMpS_nDOhLMN2eRiw6rC5Q2XLD4Q6b3Z3c46X7cPWzf"), placeholder: sxT("0uBteeNP3YJ7LBevZBL3fY4nHW47drw4zWEqQ4") });
const TOOLS = Object.freeze([
    { tool: 'cheat', name: sxT("x5NKVXDT"), note: sxT("tFzsgXcve_ihhI"), icon: 'cheat', hue: 'honey', page: true, about: sxT("dUdslJhgUfZBz3SORZHf2xHtUiL8BBDzt2feAvmN306daRxQOyiKdNAy_7wF7Du3QKXs2WWGoLbM7sPRUUGOwDkQ2xYdvUvDqRQbMN8IDjJviUZ0TK4qZRvTiX0MjWf_RucuwbTM0-9mEBDzHB0W64") },
    { tool: 'version', name: sxT("6S8Ig1J7xfC"), note: sxT("oSLA8uT-XDy-qx2_"), icon: 'version', hue: 'sky', page: true, about: sxT("byTJruW_nv1KqAkZuZppRv0eiv32zLn2BLd91SDbc2kUh6sAxX2HgnrSsLjdKa9TQtr3wdIvRYmmNvprvFBuU4") },
    { tool: 'listen', name: sxT("lnxIzMlRR_2v3XVq"), note: sxT("qMJ2tJ8M9DawNHFqgKy"), icon: 'listen', hue: 'coral', listen: true, about: sxT("yQ4HVyXrbsLt2hM3hgyNK0LFxbZ5WR7u_LH4NvUaFaHn0V_TD6yCnw") },
    { tool: 'wardrobe', name: sxT("6ljkMR6aD5f"), note: sxT("y1pY5u8679q3N9zaLO8"), icon: 'wardrobe', hue: 'rose', about: sxT("852qFsSwKKtFMjC7j8CwB9fYaoxt_qNCNze0YRRPyF6OiWWW6qxx9XkLX67zLOVsT86Y0I"),
        say: sxT("EgqoeHJ9SiwYcD0Vf9XH4or0i0j4BJwL3h7FYkxkk_2NUdYjLUdZ13ofFgtPJ6FOo7u6sj38aDQ"), placeholder: sxT("Scd5aIorBkmfqUsed0KmJOVZ7sBxiZbxzFa") },
    { ...NSFW, forCard: NSFW_CARD },
    { tool: 'check', name: sxT("jnjqMfOkVTf"), note: sxT("k2xL4_wbM9t5XTohcXw"), icon: 'check', hue: 'sage', tabs: CHECKS },
    { tool: 'story', name: sxT("ngS-nK39nU4"), note: sxT("WXJAt2kinpWZE0TXm57"), icon: 'story', hue: 'coral', about: sxT("l33K1pGn4I55Q6lG0J8THlzjtaUaBf9n"), placeholder: sxT("Scf7o43iymMVXSSjRUUplpz6EhfM8UtG5Wf") },
    { tool: 'dice', name: sxT("8kLZWvSfv-f"), note: sxT("tetau72-op221mBW"), icon: 'dice', hue: 'lilac', about: sxT("E_jb6hSAnTQy6d7c7n4wBdMzr4m_HJlmc8IVv1vpo1figdaXic-GGAoljyIAeTAECn4UFy"),
        say: sxT("Ne370TdhvOApMhuV0ALvC-zDqMhTu7i2RjPErILbtbsIBPIjd8v"), placeholder: sxT("o6aSMK8K-eonzyW7eMUMStyup9aoPt7o10M4oW3V") },
    { tool: 'crew', name: sxT("si0Lf13oDBk"), note: sxT("K173B2mHkliBZtJrD27"), icon: 'crew', hue: 'sky', about: sxT("mLSEgNA_W3mc4-UyA3pEM4daPnrYFsVVswky5Q1Scbc0dp6ZLWGRY1AkXWSbqegsLTtfdlfiiZleIwAhxSb9xEcnsz7u3l1VSOGToatvOnP8XN81"),
        say: sxT("2Iw5y5l-PYSQWLB0A-d_0MkkdTNjW1LBwoDpUzwODTTAEYAJAuw_HpVN-4R1VwvA-0goCTP0"), placeholder: sxT("MiFyRvshJWMXmtr2mqtUxXRswdl5DmBDeCaiXYiNHLNIZiv0fvw") },
]);
const ASKS = Object.freeze(TOOLS.flatMap(item => item.tabs || (item.page || item.listen ? [] : [item])));
const PAGES = Object.freeze(TOOLS.filter(item => item.page));
const LISTEN = TOOLS.find(item => item.listen);
const HELPERS = [
    { title: sxT("r20yFyhBD-cKuy"), icon: 'copy', sub: sxT("LeqKkPjGJ-Vp2opRbbjE4I"), load: async () => (await import("./panel.js?v=0.79.1").then(n => n.aU)).openGuidedFor },
    { title: sxT("xNao0VELhCI"), icon: 'layout', sub: sxT("XQqYAl6HTgB99B0Y6aiDqBx6"), load: async () => (await import("./sheet9.js?v=0.79.1")).openStatusSheet },
    { title: sxT("__DUkte7"), icon: 'portrait', sub: sxT("_FgC5fcGW9DTPQZmTv8N8qpK2Rf"), load: async () => (await import("./sheet10.js?v=0.79.1")).openAvatarSheet },
    { title: sxT("MSxadR_S9v8"), icon: 'music', sub: sxT("xLnKpFm5qBOVesXfqhWnkpX_WUX46qWW"), load: async () => (await import("./sheet11.js?v=0.79.1")).openSongSheet },
    { title: sxT("M1HzdIhB1BT4dw"), icon: 'eye', sub: sxT("rBC884Yd3wj-14zzx940M7KgAkImRI"), load: async () => (await import("./sheet8.js?v=0.79.1")).openLooksSheet },
    { title: sxT("KTUX-RxplfEFJI"), icon: 'swap', sub: sxT("G8M_AiEuv7O2eHBNU4qrYSAo"), load: async () => (await import("./moveSheet.js?v=0.79.1")).openMoveSheet },
    { title: sxT("2PeadKE3iBk"), icon: 'link', sub: sxT("yZxUAL3oab099XR8VTOZrs1U"), load: async () => (await import("./linkSheet.js?v=0.79.1")).openLinkSheet },
    { title: sxT("sS2odVpkg_k"), icon: 'page', sub: sxT("HO9S6kPY2WJhDSLxwkUuH1E3k3vH-I"), load: async () => (await import("./sheet12.js?v=0.79.1")).openCopySheet },
    { title: sxT("zJ7bV4"), icon: 'slim', sub: sxT("q8g_AbEXcPUmdEk08RxFPL5C"), load: async () => (await import("./slimSheet.js?v=0.79.1")).openSlimSheet },
];
const BUTTONS = [
    ...[...ASKS, ...PAGES, LISTEN].map(({ name, about }) => ({ name, note: about, where: sxT("mKYF6_lcI8-Bg5RYQzD8VT899QlfeZG4JrPqBw") })),
    ...HELPERS.map(({ title, sub }) => ({ name: title, note: sub, where: sxT("5_xJrhfet9zDljFsPcFt0mYoCzyE1ioAbkFZeVIEXLS4RE_BG1ed2R8eLw4IkYw4MLN_t_EP") })),
];
const listeners = new Set();
const logs = new Map();
const state = { status: 'idle', chars: 0, personaId: '', personaName: '' };
let controller = null;
let core = null;
const loadCore = () => (core ??= import("./helper.js?v=0.79.1").then(n => n.m));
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
    return run ? logOf(state.personaId).filter(item => item.run === run && (item.edit || item.keys || item.group || item.line)) : [];
}
function pairItems(pair) {
    return pair ? logOf(state.personaId).filter(item => item.pair === pair && item.edit) : [];
}
const foesOf = item => (item.pair ? pairItems(item.pair).filter(other => other !== item) : (item.rivals || []).map(findItem).filter(Boolean));
const notify = () => emit();
async function refreshPersona() {
    const persona = await currentPersona();
    Object.assign(state, { personaId: persona?.id || '', personaName: persona?.name || '' });
    emit();
    return persona;
}
const said = item => (item.who === 'user' ? item.text : item.crew ? crewSaid(item.crew, runItems(item.crew.run)) : item.head ? '' : [item.text, item.conflict, item.choice, item.edit?.after, item.keys ? (sxT("379OJiFe2kg2E9I_") + String(item.keys.after.join(sxT("4qk")))) : '',
    item.group ? (sxT("LTSx-M53dEk4qw") + String(item.where) + sxT("PFu9Hw") + String(item.group.items.join(sxT("sF7")))) : '', item.line ? (sxT("4uExz3g9") + String(item.where) + sxT("PFu9Hw") + String(item.line)) : '', item.edit || item.keys || item.group || item.line ? (item.status === 'written' ? sxT("zok4pGF1qcmWTYEU8VhyWy") : sxT("vN1y_9GLM9NZE0suJQa")) : ''].filter(Boolean).join('\n'));
function entries(reply, proposal, extra = {}) {
    const now = Date.now();
    if (reply.edits.length <= 1)
        return [{ id: `x${now}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict, ...(reply.edit ? { ...proposal(reply.edit), ...extra } : {}) }];
    const run = extra.run || `r${now}`;
    return [{ id: `x${now}`, who: 'xiaowa', text: reply.say, conflict: reply.conflict },
        ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, ...extra, run, ...proposal(edit) }))];
}
const withCut = (reply, items) => Object.assign(items, { cut: !!reply?.cut, lost: reply?.lost || 0 });
async function converse(persona, log, retry, maxTokens, make) {
    Object.assign(state, { status: 'thinking', chars: 0 });
    emit();
    const own = controller = new AbortController();
    let why = '';
    const because = text => (text.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    try {
        const parts = await personaParts(persona);
        const kit = await loadCore();
        const { request, take, cardParts = [], again } = await make(parts, kit);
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
        const fit = reply => fitReply(kit, reply, id => [...cardParts, ...parts].find(part => part.id === id)?.text);
        const items = take(raw, proposal, fit);
        await polishItems(items, { said: log.filter(item => item.who === 'user').map(item => item.text), textOf: id => parts.find(part => part.id === id)?.text });
        log.push(...items);
        if (items.lost)
            log.push({ id: `n${Date.now()}l`, who: 'note', text: lostNote(items.lost, items.some(item => item.edit || item.keys || item.line)), ...retry });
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
    const before = [...log.filter(item => item.who !== 'note' && !item.inCrew && !item.refused && item !== target && !(siblings(item) && item.edit)), ...(target ? [target] : [])].map(item => ({ who: item.who, text: said(item) }));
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
            take(raw, proposal, fit) {
                const reply = dropEmptied(core, fit(core.parseSupplementReply(raw, ids)), onCard);
                const items = target?.run && reply.edit
                    ? [{ id: `x${Date.now()}`, who: 'xiaowa', text: reply.say, ...proposal(reply.edit), run: target.run, ...(target.story ? { story: target.story } : {}) }]
                    : entries(reply, proposal);
                if (reply.edits.length > 1)
                    items[0].tally = reply.edits.length;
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
    askSupplement,
    converse,
    dropProposal,
    editProposal,
    editedChange,
    entries,
    findItem,
    foesOf,
    getSupplement,
    loadCore,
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
    const { storyWindow } = await import("./helper.js?v=0.79.1").then(n => n.m);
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
    const description = plainLines(character.data?.description ?? character.description);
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
const TITLE = 'NSFW';
const COMMENT = (sxT("qfljf8J4Cp4") + String(TITLE));
const LEVELS = Object.freeze([['aesthetic', sxT("BYzSjI")], ['detailed', sxT("fhKUDy")], ['explicit', sxT("ppPXt4")]]);
const known = value => LEVELS.some(([id]) => id === value);
function getLevel() {
    const picked = readUi('nsfw');
    if (known(picked))
        return picked;
    const usual = getSettings().adultBodyMode;
    return known(usual) ? usual : 'aesthetic';
}
function setLevel(level) {
    if (known(level))
        writeUi('nsfw', level);
}
const levelName = (level = getLevel()) => LEVELS.find(([id]) => id === level)?.[1] || LEVELS[0][1];
async function askStory(ask = '') {
    if (getSupplement().status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const range = await storyRange();
    if (!range.count)
        throw new Error(sxT("oFBnxOvUGr9Ig2oLcTwjIT4c7HezINGXH47A04"));
    const log = personaLog(persona.id);
    for (const item of log)
        if (item.status === 'proposed')
            item.status = 'dropped';
    const words = String(ask || '').trim().slice(0, 1000);
    log.push({ id: `u${Date.now()}`, who: 'user', text: words ? (sxT("Lv4kG3MpPE9L2I") + String(words)) : sxT("ngS-nK39nU4") });
    const card = await cardReference(range.messages.slice(-20).map(item => item.text).join('\n')).catch(() => null);
    const { storyNsfw } = await import("./items.js?v=0.79.1");
    await converse(persona, log, { retryTool: 'story', retryAsk: words }, 4000, async (parts, core) => {
        const nsfw = await storyNsfw({ parts, level: getLevel(), persona });
        return {
            request: nsfw.ask(core.buildSupplementRequest({ parts, user: words, story: { messages: range.messages }, card })),
            take(raw, proposal, fit) {
                const reply = fit(core.parseSupplementReply(raw, parts.map(part => part.id), { story: true }));
                const now = Date.now();
                const story = { chat: range.chat, upTo: range.upTo, run: `s${now}`, more: range.rest > 0 && !reply.cut, ask: words };
                const cards = [
                    ...reply.edits.map((edit, index) => ({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, story, run: story.run, ...proposal(edit) })),
                    ...nsfw.lines(raw, `x${now}-n`, { story, run: story.run }),
                ];
                if (!cards.length && !reply.cut)
                    markStory(story.chat, story.upTo);
                return withCut(reply, [{ id: `x${now}`, who: 'xiaowa', text: reply.say, ...(cards.length ? {} : { story }) }, ...cards]);
            },
        };
    });
    return true;
}
async function nextStory(story) {
    if (getSupplement().status === 'thinking')
        return false;
    await markStory(story.chat, story.upTo);
    return askStory(story.ask);
}
const storyNote = Object.freeze(Object.defineProperty({
    __proto__: null,
    askStory,
    nextStory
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
    return { text: plainLines(entry.content), data, entry };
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
    if (!(item?.keys || item?.edit || item?.group || item?.line) || item.status !== 'proposed')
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
    if (item.line) {
        await writeLine(item);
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
function moveBook(item, book) {
    const from = item.book;
    for (const other of personaLog(item.personaId))
        if (other.status === 'proposed' && !other.target && other.book === from)
            other.book = book;
    item.book = book;
}
async function ownBook(item) {
    const part = item.keys?.part || item.edit?.part || '';
    if (part === 'desc' || !item.book || item.target)
        return true;
    const { checkShared } = await import("./sharedGuard.js?v=0.79.1");
    const book = await checkShared(item.personaId, item.book);
    if (!book)
        return false;
    if (book !== item.book) {
        moveBook(item, book);
        notify();
    }
    return true;
}
function pairPicked(item, picked) {
    for (const other of foesOf(item)) {
        if (picked && other.status === 'proposed')
            Object.assign(other, { status: 'dropped', byPair: true });
        else if (!picked && other.byPair && other.status === 'dropped' && !foesOf(other).some(one => one.status === 'written'))
            Object.assign(other, { status: 'proposed', byPair: false });
    }
}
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
async function boundBook(item) {
    if (!item.book)
        item.book = (await currentPersona())?.lorebook || '';
}
async function writeGroup(item) {
    await guarded(item, async () => {
        await samePersona(item);
        await boundBook(item);
        const { addGroup } = await import("./book.js?v=0.79.1");
        const done = await addGroup({ book: item.book, personaName: item.personaName, group: item.group });
        if (done.book !== item.book)
            moveBook(item, done.book);
        Object.assign(item, { book: done.book, where: done.title, status: 'written', undo: { at: ++order, ...done.undo } });
    });
}
async function writeLine(item) {
    await guarded(item, async () => {
        await samePersona(item);
        const write = { line: item.line, keys: item.triggers };
        let done;
        if (item.target)
            done = await (await import("./cardBook.js?v=0.79.1")).addCardLine({ who: item.target.who, ...write });
        else {
            await boundBook(item);
            done = await (await import("./book2.js?v=0.79.1")).addLine({ book: item.book, personaName: item.personaName, ...write });
            if (done.book !== item.book)
                moveBook(item, done.book);
        }
        Object.assign(item, { book: done.book, status: 'written', undo: { at: ++order, ...done.undo } });
        if (item.story)
            markStory(item.story.chat, item.story.upTo);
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
    if (item.group || item.line) {
        await guarded(item, async () => {
            await samePersona(item);
            if (item.line && item.target)
                await (await import("./cardBook.js?v=0.79.1")).removeCardLine(item.target.avatar, item.book, item.undo);
            else if (item.line)
                await (await import("./book2.js?v=0.79.1")).removeLine(item.book, item.undo);
            else
                await (await import("./book.js?v=0.79.1")).removeGroup(item.book, item.undo);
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
async function writeDropped(itemId) {
    const item = findItem(itemId);
    if (item?.status !== 'dropped' || item.byPair)
        return;
    for (const one of item.pair ? pairItems(item.pair) : [item])
        if (one.status === 'dropped')
            one.status = 'proposed';
    await writeSupplement(itemId);
}
async function writeRun(run) {
    const items = runItems(run);
    for (const item of items[0]?.inCrew ? items.reverse() : items)
        if (item.status === 'proposed' && !await writeSupplement(item.id))
            return;
}
async function undoRun(run) {
    const written = runItems(run).filter(item => item.status === 'written').sort((a, b) => b.undo.at - a.undo.at);
    for (const item of written)
        await undoSupplement(item.id);
}
const SVG_NS = 'http://www.w3.org/2000/svg';
const dot = (x, y, r) => `<circle class="sx-tool-dot" cx="${x}" cy="${y}" r="${r}"/>`;
const MARKS$1 = {
    story: '<path d="M7 4h9.500A1.800 1.800 0 0 1 18.300 5.800v12.400a1.800 1.800 0 0 1-1.800 1.800H7.200a1.700 1.700 0 0 1-1.700-1.700V5.500A1.500 1.500 0 0 1 7 4z"/><path d="M5.500 17.800a1.700 1.700 0 0 1 1.700-1.500h11.100M13.500 4v5.300l-1.500-1.200-1.500 1.200V4"/>',
    cheat: `<path d="M9.300 8.600C8.200 6.700 7.800 4.300 8.900 3.900c1.200-.4 1.900 2 2 4.500M14.700 8.600c1.100-1.900 1.500-4.300.4-4.700-1.200-.4-1.900 2-2 4.500"/><path d="M8.500 8.500h7c2.900 0 4.200 2.500 4.400 5.700.1 2.600-.9 4.100-2.400 4.100-1.400 0-2-1.200-2.900-2.300H9.400c-.9 1.100-1.500 2.300-2.900 2.300-1.500 0-2.500-1.500-2.400-4.100.2-3.200 1.500-5.700 4.400-5.700z"/><path d="M8.500 11v2.600M7.200 12.300h2.600"/>${dot(14.7, 13.3, 0.95)}${dot(16.6, 11.5, 0.95)}`,
    version: '<path d="M9.200 5.200l7.600-.6a1.700 1.700 0 0 1 1.800 1.500l.8 9.300"/><rect x="4.800" y="7.500" width="11" height="12.700" rx="2.300"/><path d="M12.900 14.600a2.700 2.700 0 1 1-.8-2.500"/><path d="M12.600 10.200v2.100h-2.100"/>',
    check: `<path d="M8.300 6.900C7.300 5 7 3.200 8 2.900c1.100-.3 1.600 1.700 1.700 3.500M12.900 6.900c1-1.900 1.300-3.700.3-4-1.100-.3-1.600 1.700-1.700 3.500"/><circle cx="10.600" cy="12.300" r="5.900"/><path d="M15 16.700l4.600 4.300" stroke-width="2"/>${dot(8.6, 12, 0.8)}${dot(12.6, 12, 0.8)}<path d="M9.900 14q.35.500.7 0 .35.500.7 0" stroke-width="1"/>`,
    wardrobe: '<path d="M12 7.400v-.9c0-.9 1.500-.9 1.500-2.200A1.500 1.500 0 0 0 10.600 4"/><path d="M9.200 7.800L5.900 9.500 3.700 13.300l2.900 1.700 1-1.300v6.600h8.800v-6.600l1 1.300 2.900-1.700-2.200-3.800-3.300-1.700c-.5 1.300-1.500 2-2.800 2s-2.300-.7-2.800-2z"/><path class="sx-tool-dot" d="M12 17.200c-1.500-1.100-2-1.900-1.800-2.700.2-.8 1.300-1 1.800 0 .5-1 1.600-.8 1.800 0 .2.800-.3 1.600-1.800 2.700z"/>',
    dice: `<path d="M11.300 6.200l6.700 3.600v7.100l-6.700 3.600-6.700-3.600V9.800z"/><path d="M4.600 9.800l6.700 3.600L18 9.800M11.300 13.400v7.100"/>${dot(11.3, 9.7, 0.9)}${dot(7.8, 15, 0.8)}${dot(14.7, 15.9, 0.8)}<path class="sx-tool-dot" d="M19.300 2.600l.6 1.600 1.600.6-1.600.6-.6 1.600-.6-1.600-1.600-.6 1.600-.6z"/>`,
    nsfw: `<path d="M12 19.600c-4.700-3.300-7.300-6.100-7.300-9.300A3.900 3.900 0 0 1 8.600 6.400c1.400 0 2.700.700 3.400 1.900.700-1.200 2-1.900 3.400-1.900a3.900 3.900 0 0 1 3.900 3.900c0 3.200-2.600 6-7.300 9.300z"/>${dot(12, 11.3, 1.15)}<path d="M12 12.300v2.300"/>`,
    crew: '<path d="M9 11.500a3 3 0 100-6 3 3 0 000 6zM3 19.200c.500-3.200 2.800-5.200 6-5.200s5.500 2 6 5.200M16 5.800a3 3 0 010 5.500M17.500 14.300c2 .700 3.200 2.400 3.500 4.900"/>',
    listen: '<path d="M4.500 15v-2.500a7.500 7.500 0 0 1 15 0V15"/><rect x="3.500" y="14" width="4" height="6.500" rx="2"/><rect x="16.500" y="14" width="4" height="6.500" rx="2"/>',
    tools: '<rect x="4.500" y="4.500" width="6" height="6" rx="1.800"/><rect x="13.500" y="4.500" width="6" height="6" rx="1.800"/><rect x="4.500" y="13.500" width="6" height="6" rx="1.800"/><path d="M16.500 13.200v6.600M13.200 16.500h6.600"/>',
};
function toolIcon(name, size = 24) {
    const node = document.createElementNS(SVG_NS, 'svg');
    const set = { viewBox: '0 0 24 24', width: String(size), height: String(size), class: 'sx-tool-icon', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };
    for (const [key, value] of Object.entries(set))
        node.setAttribute(key, value);
    node.innerHTML = MARKS$1[name] || '';
    return node;
}
let toolsCore = null;
const loadTools = () => (toolsCore ??= import("./assistantTools.js?v=0.79.1"));
async function askTool(tool, ask = '', to = '') {
    const info = ASKS.find(item => item.tool === tool);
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
    const level = tool === 'nsfw' ? getLevel() : '';
    const forCard = tool === 'nsfw' && to === 'card';
    const title = [info.name, forCard ? sxT("eZSRJiny6nGyPoqX") : '', level ? levelName(level) : ''].filter(Boolean).join(' · ');
    log.push({ id: `u${Date.now()}`, who: 'user', text: words ? ("" + String(title) + sxT("sE7") + String(words)) : title, tool });
    const card = tool === 'draw' || forCard ? null : await cardReference(`${words}\n${String(persona.description || '').slice(0, tool === 'all' ? 20000 : 2000)}`.trim()).catch(() => null);
    const why = (sxT("pKCqFFHDHuWZzw") + String(info.name));
    await converse(persona, log, { retryTool: tool, retryAsk: words, ...(forCard ? { retryTo: to } : {}) }, 8000, async (parts) => {
        if (tool === 'nsfw') {
            const { personaRequest, cardRequest } = await import("./items.js?v=0.79.1");
            const { request, take } = await (forCard ? cardRequest({ ask: words, level, persona, why }) : personaRequest({ parts, card, ask: words, level, persona, why }));
            return { request, take: raw => withCut(...take(raw)) };
        }
        if (tool === 'crew') {
            const { request, take } = await (await Promise.resolve().then(() => items)).crewRequest({ parts, card, ask: words, why, came: log.flatMap(item => (item.crew ? [item.crew.name] : [])) });
            return { request, take: (raw, proposal) => withCut(...take(raw, proposal)) };
        }
        const core = await loadTools();
        const request = core.buildToolRequest(tool, { parts, card, ask: words });
        return {
            request,
            take(raw, proposal, fit) {
                const reply = fit(core.parseToolReply(tool, raw, parts.map(part => part.id)));
                const tagged = edit => ({ ...proposal(edit), why });
                if (tool === 'all')
                    return withCut(reply, allItems(reply, tagged, keyCards(reply, parts, persona).map(item => ({ ...item, why })), request.skipped.map(name => MISSED[name === core.TOOL_NAMES.card ? 'card' : 'keys'])));
                if (tool === 'wardrobe')
                    return withCut(reply, groupItems(reply, persona, why, parts));
                if (tool === 'draw')
                    return withCut(reply, drawItems(reply, tagged));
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
const drawItems = (reply, proposal) => [lead(reply.say), ...issueCards(reply.conflicts, proposal, reply.conflicts.length > 1 ? `r${Date.now()}` : undefined)];
function keyCards(reply, parts, persona) {
    const now = Date.now();
    return reply.keys.map((item, index) => {
        const part = parts.find(one => one.id === item.part);
        return { id: `x${now}-k${index}`, who: 'xiaowa', text: '', follow: true,
            keys: { part: item.part, before: part?.keys || [], after: item.keys, why: item.why },
            where: part?.title || sxT("F5A71XBi"), book: persona.lorebook || '', personaId: persona.id, status: 'proposed' };
    });
}
const ALL_HEADS = { conflict: sxT("LSue-ojajvC"), card: sxT("F4cS5tgk69TJQFuXJ1w"), gap: sxT("gYjHSgOcgJKIjnzy1DrEUw"), cliche: sxT("OYpMDw") };
const MISSED = { card: sxT("RVFI4duSjNbwZsNvM4L1mHqKFsMpJJ_GUnGIpN2FW1p2URJV2-es7L9y"), keys: sxT("lz6yxnBch6o4eKCDdf-Qh6fpGAcpBP6yvCAYotZXlbG") };
function allItems(reply, proposal, keys, missed) {
    const now = Date.now();
    const run = `a${now}`;
    const head = (name, count) => ({ id: `h${now}-${name}`, who: 'xiaowa', text: '', head: ("" + String(name) + " \u00B7 " + String(count) + sxT("v_uSTy")), follow: true });
    const parts = Object.entries(ALL_HEADS).flatMap(([kind, name]) => {
        const list = reply.conflicts.filter(item => item.kind === kind);
        return list.length ? [head(name, list.length), ...issueCards(list, proposal, run)] : [];
    });
    return [lead(reply.say + (missed.length ? (sxT("uv4JdauNak4PUmI_") + String(missed.join(sxT("4qk"))) + sxT("4Kk")) : '')), ...parts,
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
    askTool
}, Symbol.toStringTag, { value: 'Module' }));
const markOf = (item, ...more) => h('i', { class: 'sx-chat-mark' }, toolIcon(item.icon), ...more);
const tabs = (label, list, now, pick) => h('div', { class: 'sx-chat-asktabs', attrs: { role: 'tablist', 'aria-label': label } }, list.map(([value, text]) => {
    const tab = h('button', { type: 'button', text, attrs: { role: 'tab', 'aria-selected': String(value === now) } });
    tab.addEventListener('click', () => pick(value));
    return tab;
}));
const cardOpen = () => !inGroupChat() && !!currentCardAvatar();
function storySay(range) {
    if (!range)
        return sxT("2tydKaqemrf190NU72oL4C0P");
    if (!range.count)
        return range.total ? sxT("7zb3bPO4F71krbi-hRyq8nhrotX68rRsftv") : sxT("eR9s6kC_Rxslq4eOZRyxgPqTQDuF_4");
    const where = range.from === range.to ? (sxT("Ap2uaI") + String(range.from) + sxT("v_cczw")) : (sxT("Ap2uaI") + String(range.from) + sxT("lE7") + String(range.to) + sxT("v_cczw"));
    return (sxT("T39") + String(where) + sxT("wi_hmngPntbxpgLzTfFRyUFICCBqRRrFfGlP_w_m1arsXKEK4MJJ2LY5") + String(range.rest ? (sxT("pREOu_C9mEkfzw") + String(range.rest) + sxT("8tVnwiEQjjjtW-zz7CqnhQyhkeWteCvr9dGA04")) : ''));
}
function toolsPanel({ failed, onPage, onListen, onOpen, onChange }) {
    let open = false;
    let busy = false;
    let item = null;
    let step = null;
    let range = null;
    let shownName = '';
    let alive = true;
    const entry = h('button', { type: 'button', class: 'sx-chat-tools' }, toolIcon('tools', 19), h('span', { text: sxT("si0LfpFHrc7") }), icon('down', 16));
    const strip = h('div', { class: 'sx-chat-ask', hidden: true });
    const cells = TOOLS.map(one => {
        const count = one.tool === 'story' ? h('u', { hidden: true }) : null;
        const note = h('small', { text: one.note });
        const button = h('button', { type: 'button', class: 'sx-chat-tool', dataset: { hue: one.hue, tool: one.tool } }, markOf(one, count), h('span', null, h('b', { text: one.name }), note));
        button.addEventListener('click', () => {
            if (one.listen) {
                listen(note, one.note);
                return;
            }
            set(false);
            if (one.page)
                onPage(one.tool);
            else
                choose(one, one.tabs ? one.tabs[0] : one);
        });
        return { one, button, count, note };
    });
    const grid = h('div', { class: 'sx-chat-toolgrid', hidden: true, attrs: { role: 'group', 'aria-label': sxT("si0LfpFHrc7") } }, cells.map(cell => cell.button));
    let coming = false;
    async function listen(note, text) {
        if (coming)
            return;
        coming = true;
        note.textContent = sxT("1VebFOFOOQ4");
        try {
            await onListen();
        }
        catch (error) {
            if (alive)
                failed(error);
        }
        finally {
            coming = false;
            note.textContent = text;
            if (alive)
                set(false);
        }
    }
    function set(value) {
        open = value;
        grid.hidden = !open;
        if (open)
            grid.scrollTop = grid.scrollHeight;
        entry.setAttribute('aria-expanded', String(open));
    }
    entry.addEventListener('click', () => {
        if (open) {
            set(false);
            return;
        }
        choose(null, null);
        set(true);
        paintVersion(true);
        refresh();
        onOpen();
    });
    function choose(one, way) {
        [item, step] = [one, way];
        paintStrip();
        onChange();
        if (step?.tool === 'story')
            refresh();
    }
    function paintStrip() {
        strip.hidden = !item;
        if (!item) {
            strip.replaceChildren();
            return;
        }
        strip.dataset.hue = item.hue;
        const forCard = item.forCard && cardOpen();
        shownName = getSupplement().personaName;
        const name = forCard ? tabs(sxT("2n05VI"), [[item, (sxT("Dr4") + String(shownName || sxT("ei94Dw")))], [item.forCard, sxT("eZSRJiny6nGyPoqX")]], step, way => choose(item, way))
            : item.tabs ? tabs(item.name, item.tabs.map(way => [way, way.tab]), step, way => choose(item, way)) : h('b', { text: item.name });
        const levels = step.levels ? tabs(sxT("MSo_fQn4PE8"), LEVELS, getLevel(), id => { setLevel(id); paintStrip(); }) : null;
        strip.replaceChildren(markOf(item), h('div', null, h('div', { class: 'sx-chat-askhead' }, name, iconButton('close', sxT("HAAoS6Bi"), () => choose(null, null))), levels, h('p', { text: step.tool === 'story' ? storySay(range) : step.say })));
    }
    async function refresh() {
        if (item?.forCard) {
            if (step === item.forCard && !cardOpen())
                choose(item, item);
            else
                paintStrip();
        }
        if (!open && step?.tool !== 'story')
            return;
        let next = null;
        try {
            next = await storyRange();
        }
        catch {
            next = { total: 0, count: 0, rest: 0 };
        }
        if (!alive)
            return;
        range = next;
        const { count } = cells.find(cell => cell.count);
        const fresh = range.count + range.rest;
        count.hidden = !fresh;
        count.textContent = fresh > 99 ? '99+' : String(fresh);
        count.setAttribute('aria-label', ("" + String(fresh) + sxT("27FoWk5B-u-tbw")));
        if (step?.tool === 'story') {
            paintStrip();
            onChange();
        }
    }
    function paintVersion(look) {
        const avatar = inGroupChat() ? '' : currentCardAvatar();
        const { one, note } = cells.find(cell => cell.one.tool === 'version');
        const using = avatar ? noteOf(avatar)?.name : '';
        note.textContent = using ? (sxT("6JSv-3JXhn4") + String(using) + sxT("Xqk")) : one.note;
        if (look && avatar)
            catchUp(avatar).then(found => {
                if (found && alive)
                    paintVersion(false);
            }).catch(() => { });
    }
    const run = (tool, words = '', to = '') => (tool === 'story' ? askStory(words) : askTool(tool, words, to)).catch(failed);
    set(false);
    return {
        entry, grid, strip, refresh, run,
        step: () => step,
        kept: () => (item ? [item, step] : null),
        resume(kept) {
            if (kept && !busy)
                choose(...kept);
        },
        ready: () => !!step && (step.tool !== 'story' || !!range?.count),
        start(words) { const { tool, to } = step; choose(null, null); return run(tool, words, to); },
        fold: () => {
            if (open)
                set(false);
        },
        paint(now, noPersona = false) {
            busy = now;
            for (const { one, button } of cells)
                button.disabled = busy || (noPersona && !one.page && !one.listen);
            entry.disabled = busy;
            if (busy && open)
                set(false);
            if ((busy || noPersona) && item)
                choose(null, null);
            else if (item?.forCard && shownName !== getSupplement().personaName)
                paintStrip();
        },
        dispose() { alive = false; },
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
function closedLine(item) {
    if (item.status === 'undone' || item.byPair)
        return h('p', { class: 'sx-as-meta', text: item.status === 'undone' ? sxT("a_4fV8dT") : sxT("ooCh0u89D-6FaI") });
    const use = h('button', { type: 'button', class: 'sx-as-link', text: sxT("1geYMjJXkcf"), disabled: !!item.busy });
    use.addEventListener('click', () => writeDropped(item.id));
    return h('p', { class: 'sx-as-meta' }, sxT("ooCh0u89D-6FaI"), use);
}
const editing$1 = new Set();
const lines = text => String(text || '').split('\n').map(line => line.replace(/^\s*[-*•]\s*/, '').trim()).filter(Boolean);
function groupCard(item, refresh) {
    const { group } = item;
    const where = h('small', { class: 'sx-chat-where', text: `${item.into ? sxT("fZb3Vw") : sxT("nn47dVpk4UC")} · ${item.where}` });
    const keys = h('p', { class: 'sx-as-meta sx-chat-keyline', text: (sxT("S1DkSjg9") + String(group.keys.join(sxT("4qk"))) + sxT("sUboMrRGiBk")) });
    if (editing$1.has(item.id) && item.status === 'proposed')
        return editor$1(item, where, keys, refresh);
    editing$1.delete(item.id);
    const card = h('div', { class: 'sx-as-card' }, where, h('div', { class: 'sx-chat-diff sx-chat-lines', dataset: { kind: 'add' } }, ...group.items.map(text => h('ins', { class: 'sx-chat-add', text }))), keys);
    if (item.status === 'proposed') {
        const own = h('button', { type: 'button', class: 'sx-btn', text: sxT("o1Kpps2K"), disabled: !!item.busy });
        own.addEventListener('click', () => { editing$1.add(item.id); refresh(); });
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
        card.append(closedLine(item));
    if (item.error)
        card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
    return card;
}
function editor$1(item, where, keys, refresh) {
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
        editing$1.delete(item.id);
        refresh();
    });
    cancel.addEventListener('click', () => { editing$1.delete(item.id); refresh(); });
    check();
    requestAnimationFrame(() => { fit(); area.focus(); });
    return h('div', { class: 'sx-as-card' }, where, h('small', { class: 'sx-as-meta sx-chat-keyline', text: sxT("rHdxIlpkYWI") }), area, keys, h('div', { class: 'sx-btn-row' }, cancel, save));
}
const editing = new Set();
const tidy = text => String(text || '').replace(/\s*\n+\s*/g, ' ').replace(/^\s*[-*•]\s*/, '').trim();
function lineCard(item, refresh) {
    const where = h('small', { class: 'sx-chat-where', text: `${item.into ? sxT("fZb3Vw") : sxT("nn47dVpk4UC")} · ${item.where}` });
    if (editing.has(item.id) && item.status === 'proposed')
        return editor(item, where, refresh);
    editing.delete(item.id);
    const card = h('div', { class: 'sx-as-card' }, where, h('div', { class: 'sx-chat-diff sx-chat-lines', dataset: { kind: 'add' } }, h('ins', { class: 'sx-chat-add', text: item.line })));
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
        card.append(closedLine(item));
    if (item.error)
        card.append(h('p', { class: 'sx-as-say sx-as-note', text: item.error }));
    return card;
}
function editor(item, where, refresh) {
    const area = h('textarea', { class: 'sx-field sx-as-edit', value: item.line, rows: 3, attrs: { 'aria-label': sxT("077Kij_7NDAWDMB0") } });
    const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("0zMjkzBi") });
    const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
    const fit = () => { area.style.height = 'auto'; area.style.height = `${Math.min(260, area.scrollHeight + 2)}px`; };
    const check = () => { save.disabled = !tidy(area.value) || tidy(area.value) === item.line; };
    area.addEventListener('input', () => { fit(); check(); });
    save.addEventListener('click', () => {
        const next = tidy(area.value);
        if (!next)
            return;
        Object.assign(item, { line: next, edited: true });
        editing.delete(item.id);
        refresh();
    });
    cancel.addEventListener('click', () => { editing.delete(item.id); refresh(); });
    check();
    requestAnimationFrame(() => { fit(); area.focus(); });
    return h('div', { class: 'sx-as-card' }, where, area, h('div', { class: 'sx-btn-row' }, cancel, save));
}
const F = 'style="fill:var(--sx-tint)"';
const MARKS = {
    glasses: '<circle cx="25" cy="39" r="5.200"/><circle cx="39" cy="39" r="5.200"/><path d="M30.200 38.500q1.800-1.200 3.600 0M19.800 38l-6-1.800M44.200 38l6-1.800"/>',
    beret: `<path ${F} d="M16 30C13.500 20 26 15 36 17C47 19 52 25.500 48.500 31C38 26.500 27 26.500 16 30Z"/><path d="M34.500 17l1.500-4.500"/>`,
    cap: `<path ${F} d="M16 31C16 21 23 16.500 32 16.500C41 16.500 47.500 21 48 30C37 26.500 27 27 16 31Z"/><path ${F} d="M16 31C9 31 5 33.500 3.500 36.500C10 37 16 35.500 24 28.500"/><path d="M32 16.500v-1.500"/>`,
    straw: `<path ${F} d="M5 32C14 28.500 24 17 32 15C40 17 50 28.500 59 32C44 35.500 20 35.500 5 32Z"/><path d="M19 27.500q13 4 26 0M25 21.500q7 2.500 14 0" stroke-width="1.300"/>`,
    chef: `<path ${F} d="M20 29L18.500 20C12.500 18 14.500 9.500 21.500 11C23.500 5 33 4 36 8.500C42 5.500 49.500 10 46.500 16C46 19 44.500 19.800 44 20L43.500 29C36 26.500 27 26.500 20 29Z"/><path d="M28 21v4M35.500 21v4" stroke-width="1.400"/>`,
    band: `<path ${F} d="M14.500 33.500C20 28 44 28 49.500 33.500L48 37C40 32.500 24 32.500 16 37Z"/><path ${F} d="M49 34l7 3.500-1-5.500z"/>`,
    scarf: `<path ${F} d="M11.500 46.500C20 52 44 52 52.500 46.500L53 52C44 56.500 20 56.500 11 52Z"/><path ${F} d="M41 52.500l1.500 3h6l-1.500-5z"/>`,
    tape: `<path ${F} d="M12 47.500C20 52.500 44 52.500 52 47.500L52.500 51.500C44 56 20 56 11.500 51.500Z"/><path d="M19 50.500v2.500M26 51.700v2.500M33 52v2.500M40 51.500v2.500M46.500 50.300v2.300" stroke-width="1.400"/>`,
    leaf: `<path ${F} d="M43 25C44 16 52 13 57 14C57 21 52 26.500 43 25Z"/><path d="M43 25l8-6"/>`,
    flower: `<g ${F} stroke-width="1.600"><circle cx="46" cy="21.500" r="3.200"/><circle cx="51" cy="25" r="3.200"/><circle cx="49" cy="30.500" r="3.200"/><circle cx="43" cy="30.500" r="3.200"/><circle cx="41" cy="25" r="3.200"/></g><circle class="sx-rb-dot" cx="46" cy="26.500" r="2"/>`,
};
function dressedRabbit(prop, size = 38) {
    const node = rabbitFace(size);
    node.setAttribute('viewBox', '0 0 64 57');
    node.setAttribute('height', String(size * 57 / 64));
    node.insertAdjacentHTML('beforeend', MARKS[prop] || '');
    return node;
}
const bare$1 = text => text.replace(/^\s*[-*•+]\s+/, '').replace(/\*\*/g, '').trim();
const link = (text, onClick, disabled) => h('button', { type: 'button', class: 'sx-as-link', text, disabled: !!disabled, on: { click: onClick } });
function words(item) {
    const { before, after } = item.edit;
    if (after.startsWith(before))
        return [bare$1(after.slice(before.length))];
    const { removed, added } = splitChange(before, after);
    return added.trim() ? [h('del', { text: bare$1(before) }), ' ', bare$1(after)] : [h('del', { text: bare$1(removed || before) })];
}
function lineOf(item, onEdit) {
    const { status, busy } = item;
    const written = status === 'written';
    const can = (status === 'proposed' || written) && !busy;
    const text = h('button', { type: 'button', class: 'sx-crew-text', disabled: !can, attrs: { title: can ? sxT("2ZX4usD-ssmx2Ld9") : null }, on: { click: () => onEdit(item) } }, written ? icon('check', 15) : null, h('span', null, words(item)));
    const end = written ? link(busy ? sxT("WuGfVlAm") : sxT("FkzIq4"), () => undoSupplement(item.id), busy)
        : status === 'proposed' ? link(busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), () => writeSupplement(item.id), busy)
            : foesOf(item).some(one => one.status === 'written') ? h('small', { text: sxT("5nOJJ_T-6nnwK6BZ") })
                : link(sxT("1geYMjJXkcf"), () => {
                    if (item.status === 'undone')
                        item.status = 'dropped';
                    writeDropped(item.id);
                }, busy);
    return h('div', { class: 'sx-crew-line', dataset: { state: status } }, text, end, item.error ? h('p', { class: 'sx-as-say sx-as-note', text: item.error }) : null);
}
function crewCard({ crew }, { onEdit, editor }) {
    const items = runItems(crew.run);
    const waiting = items.filter(item => item.status === 'proposed');
    const working = items.some(item => item.busy);
    const card = h('div', { class: 'sx-as-card sx-crew', dataset: { hue: crew.hue } }, h('div', { class: 'sx-crew-top' }, dressedRabbit(crew.prop), h('div', null, h('b', { text: crew.name }), crew.idea ? h('small', { text: crew.idea }) : null)), items.map(item => editor(item) || lineOf(item, onEdit)));
    if (waiting.length > 1)
        card.append(h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: working ? sxT("WuGOSPAm") : (sxT("prS5EvqZ8xKIjF_Il0-KWy") + String(waiting.length) + sxT("IhVnV3yH")), disabled: working, on: { click: () => writeRun(crew.run) } }));
    else if (!waiting.length && items.filter(item => item.status === 'written').length > 1)
        card.append(h('button', { type: 'button', class: 'sx-btn', text: working ? sxT("AeQ4MiqIOQ4") : sxT("em_zuuNlXVKsUQ2l"), disabled: working, on: { click: () => undoRun(crew.run) } }));
    return card;
}
const MAX_TEXT = 1000;
let unsent = { text: '', kept: null };
const row = (...children) => h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
const CHAT_EVENTS = ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_DELETED'];
function supplementRoom(body, foot, onPage, onLeave = () => { }) {
    body.className = 'sx-body sx-as-body';
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, value: unsent.text, placeholder: sxT("s2FLJPHSs-67uy"), attrs: { 'aria-label': sxT("1H7HKcpXQWuCXmr_tliKBI") } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    const touch = () => !!window.matchMedia?.('(pointer: coarse)').matches;
    const tools = toolsPanel({ failed: error => failed(error), onPage, onListen: listen, onOpen: () => input.blur(), onChange: paintAsk });
    const box = h('div', { class: 'sx-as-compose sx-chat-box' }, input, h('div', { class: 'sx-chat-bar' }, tools.entry, send));
    foot.replaceChildren(tools.grid, tools.strip, box);
    let shownStep = null;
    function paintAsk() {
        const step = tools.step();
        input.placeholder = step?.placeholder || sxT("s2FLJPHSs-67uy");
        input.setAttribute('aria-label', step ? ("" + String(step.name) + sxT("sE7") + String(step.placeholder)) : sxT("1H7HKcpXQWuCXmr_tliKBI"));
        if (step && step !== shownStep && !input.disabled && !touch())
            input.focus();
        shownStep = step;
        paintSend();
    }
    function paintSend() {
        const busy = getSupplement().status === 'thinking';
        const step = tools.step();
        send.dataset.stop = String(busy);
        send.dataset.ready = String(!busy && (step ? tools.ready() : !!input.value.trim()));
        send.disabled = !busy && !!step && !tools.ready();
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : step ? sxT("7ZRjTy") : sxT("yHo5yI"));
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
    }
    let shown = '';
    let live = null;
    let doing = sxT("BZqzvI");
    let frame = 0;
    let painted = -1;
    let editing = null;
    const fit = () => { input.style.height = 'auto'; input.style.height = `${Math.min(110, input.scrollHeight + 2)}px`; };
    input.addEventListener('input', () => { fit(); paintSend(); });
    input.addEventListener('focus', () => { box.dataset.typing = 'true'; tools.fold(); });
    input.addEventListener('blur', () => { delete box.dataset.typing; });
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (touch())
            return;
        event.preventDefault();
        submit();
    });
    async function listen() {
        const { listenNow } = await import("./listen.js?v=0.79.1");
        if (await listenNow(onLeave))
            return;
        const write = h('button', { type: 'button', class: 'sx-btn sx-chat-write', text: sxT("Hi8EdPpkEX9") });
        write.addEventListener('click', async () => {
            try {
                await (await import("./listen.js?v=0.79.1")).writeOne();
            }
            catch (error) {
                failed(error);
            }
        });
        const line = row(h('p', { class: 'sx-as-say', text: sxT("rNYyqQynqOB0iCMkrTp1LeCyGbSUjnxGNvGZtTLwz8eyXKCesDYkaAwfAVvLv_z0ZJGp8NsUlKnzEfMeZkXg0th0X9APRuZYJHwfjI") }), write);
        line.classList.add('sx-chat-nosong');
        body.querySelector('.sx-chat-nosong')?.remove();
        body.append(line);
        line.scrollIntoView({ block: 'nearest' });
    }
    const failed = error => body.append(row(h('p', { class: 'sx-as-say sx-as-note', text: errorText(error) })));
    const ask = (text, options) => askSupplement(text, options).catch(failed);
    function submit() {
        const text = input.value.trim();
        if (getSupplement().status === 'thinking')
            return;
        if (tools.step()) {
            if (!tools.ready())
                return;
            input.value = '';
            fit();
            tools.start(text);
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
        if (item.line)
            return lineCard(item, () => { shown = ''; paint(); });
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
            card.append(closedLine(item));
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
            card.append(closedLine(item));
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
            const all = h('button', { type: 'button', class: 'sx-btn sx-btn-primary sx-chat-all', text: working ? sxT("WuGOSPAm") : (sxT("sn7Gn-_yNLzJKjG_") + String(waiting.length) + " " + String(items.every(one => one.group || one.line) ? sxT("879") : sxT("qlC")) + sxT("Tz7")), disabled: working });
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
        const wrote = !(item.edit || item.line) || runItems(item.run).some(one => one.status === 'written');
        const next = h('button', { type: 'button', class: 'sx-btn sx-chat-all', text: wrote ? sxT("xoR10Z5mjBVV-I") : sxT("sTznD_HpzMgfIX-j2_GBooOU5f4"), disabled: busy || !!item.busy });
        next.addEventListener('click', () => { next.disabled = true; nextStory(item.story).catch(failed); });
        return next;
    }
    const crewView = item => crewCard(item, {
        onEdit(one) { one.error = ''; editing = { id: one.id, text: proposalDraft(one) }; shown = ''; paint(); },
        editor: one => (editing?.id === one.id && editable(one) ? editor(one) : null),
    });
    function entry(item, busy) {
        if (item.inCrew)
            return null;
        if (item.who === 'user')
            return h('div', { class: 'sx-as-me', text: item.text });
        if (item.who === 'note') {
            const parts = [h('p', { class: 'sx-as-say sx-as-note', text: item.text })];
            if (item.retry || item.retryTool) {
                const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: busy });
                again.addEventListener('click', () => (item.retryTool ? tools.run(item.retryTool, item.retryAsk, item.retryTo) : ask(item.retry)));
                parts.push(again);
            }
            return row(...parts);
        }
        const node = row(item.head ? h('p', { class: 'sx-chat-topic', text: item.head }) : null, item.text ? h('p', { class: 'sx-as-say', text: item.text }) : null, item.tally ? h('p', { class: 'sx-as-say sx-chat-tally', text: (sxT("vxqQBR5K9DLpqj2XxlG") + String(item.tally) + sxT("apJzlfrqacW0roJGSRBXef2clbojzy")) }) : null, item.tip ? h('p', { class: 'sx-as-say sx-chat-tally', text: item.tip }) : null, item.crew ? crewView(item) : null, item.conflict ? h('p', { class: 'sx-as-say sx-chat-clash', text: item.conflict }) : null, item.edit || item.keys || item.group || item.line ? proposal(item) : null, item.run ? runButtons(item) : null, moreStory(item, busy));
        if (item.follow)
            node.classList.add('sx-as-follow');
        if (item.crew)
            node.classList.add('sx-crew-row');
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
                live.textContent = ("" + String(doing) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        const rows = snap.personaId ? [] : [row(h('p', { class: 'sx-as-say', text: sxT("Nsrqz1WdiQV1W_P8B6NtpD9hOGI9tidGELYgcEEXHeZ6rYcfLncruWUtB2AGGL-qXUB50P5pGbfKCI") }))];
        if (snap.personaId && !snap.log.length)
            rows.push(row(h('p', { class: 'sx-as-say', text: (sxT("aFjOKjg9") + String(snap.personaName) + sxT("PAN2D4GVGIpR0bi5cElwmOx-Cux4T0jHOgJpaF06SVpEjaqqiJxMtdLM54i2GafWxs1Ys2e3YkRuauqknCxCZsbZ1ELyHSj2FRQd8qa6xTi3yyDrq6JunjxPfsZUWmdxTZymJf_c")) })));
        const entries = snap.log.map(item => entry(item, busy));
        rows.push(...entries.filter(Boolean));
        doing = [...snap.log].reverse().find(item => item.who === 'user')?.tool === 'crew' ? sxT("WuHAVu_i") : sxT("BZqzvI");
        live = busy ? h('p', { class: 'sx-as-live', text: ("" + String(doing) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(snap.chars)) + sxT("v_cnTw")), attrs: { role: 'status' } }) : null;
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
        input.disabled = !snap.personaId;
        paintSend();
    }
    const schedule = () => {
        if (!frame)
            frame = setTimeout(paint, 100);
    };
    const unwatch = watchSupplement(schedule);
    const ctx = getContext();
    const onChat = () => { tools.refresh(); };
    for (const name of CHAT_EVENTS) {
        const type = ctx?.eventTypes?.[name];
        if (type)
            try {
                ctx.eventSource?.on?.(type, onChat);
            }
            catch { }
    }
    paint();
    if (getSupplement().personaId)
        tools.resume(unsent.kept);
    fit();
    refreshPersona().then(() => {
        if (!input.disabled && !touch())
            input.focus();
    }).catch(() => { });
    return {
        dispose() {
            unsent = { text: input.value, kept: tools.kept() };
            tools.dispose();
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
const LEAST = 200;
const AFTER = 3000;
const STEP = 100;
const LONGTASK = 'longtask';
const HOME = new URL("../trouble/watch.js", import.meta.url).href.replace(/(\/third-party\/[^/]+\/).*$/, '$1');
const listens = () => typeof PerformanceObserver === 'function' && !!PerformanceObserver.supportedEntryTypes?.includes(LONGTASK);
const SPOKEN = '.sx-btn, .sx-as-link, .sx-duo-tile, .sx-seg button, .sx-nav button, .sx-tabs button, .sx-chat-tab, .sx-dock-item, .sx-set-row, .sx-chat-tool';
const LABELED = '.sx-group:not(.sx-lib-group, .sx-rule), .sx-output-rows, .sx-head, .sx-sheet-head, .sx-tabs, .sx-dock-bar, .sx-chat-head, .sx-ref, .sx-op-switch, .sx-rd-page, .sx-part-foot, .sx-compose';
const SHEETS = [sxT("yEkaQo6L"), sxT("ERm_BSCACbDfSzz6j1w"), sxT("ERjttWcHqgqIz5TXj1w"), sxT("ERVXN-xe2abFQqJCcq9"), sxT("MSxqdvOkVTf"), sxT("BBKOKjO8"), sxT("COHG82g33fKeuy"), sxT("LwqlZLCdfgrpZsnsBTa"), sxT("jNigibECPCC"), sxT("_uh5zXT1"), sxT("PYdvT4"), sxT("zyUiYDUv8VJ0XoTxy57"), sxT("x_TIZH_4"), sxT("zQub44"), sxT("G20h-n5pD-C0uy"), sxT("6ti9njpn45v"), sxT("pks9Ty"), sxT("GX9cW1P3YF_Ua4"), sxT("4QGjJfOkVTf"), sxT("ZlpB-lpkg_k"), sxT("RlnudYRQkTQ"), sxT("XhO61jVGqAG6slU1Bnm1HljjG8SsQj5l"), sxT("Vg8g4y"), sxT("hTykV4_7"), sxT("CjbihhEdDNt8DdKN"), sxT("BBKQEKDi"), sxT("Lnpn8nBE8WG"), sxT("GXPFV0oq"), sxT("lk1H4w"), sxT("VvhzutHQ-EkI8w"), sxT("yEpZYfLS"), sxT("0fWtpx6X"), sxT("yEStpx6X"), sxT("uYIrfRGzOwGUEhVJbP8tviAv")];
const bare = text => String(text || '').replace(new RegExp(sxT("vusndKGz9J29R2k-S4Ms64"), "g"), '…').replace(/\s+/g, ' ').trim().slice(0, 18);
const quote = text => (text ? (sxT("XOk") + String(text) + sxT("Xqk")) : '');
const kindOf = node => (String(node.closest('[class*="sx-"]')?.getAttribute('class') || '').split(' ').filter(name => name.startsWith('sx-')).pop() || node.tagName.toLowerCase());
function nameOf(target, typing = false) {
    if (!target?.closest?.('.sx-root, .sx-native'))
        return '';
    const node = target.closest('button, summary, select, input, textarea, label, a, [role="button"]');
    if (!node)
        return '';
    const title = target.closest('dialog.sx-sheet')?.querySelector('.sx-sheet-head h3')?.textContent || '';
    const where = SHEETS.includes(title) ? (sxT("eaNIZ3g9") + String(title) + sxT("HQj7NryH")) : '';
    const labeled = node.closest(LABELED) ? bare(node.getAttribute('aria-label')) : '';
    const words = labeled || (node.id === 'sx-symbol' ? sxT("aP8") : '') || (node.matches(SPOKEN) ? bare(node.querySelector('b')?.textContent || node.textContent) : '');
    return `${typing ? sxT("0PU") : sxT("drk")}${quote(words) || ` ${kindOf(node)}`}${where}`;
}
let last = { what: '', at: -AFTER };
let ticking = 0;
function tick(before) {
    ticking = setTimeout(() => {
        const now = performance.now();
        const late = now - before - STEP;
        if (late >= LEAST && document.visibilityState === 'visible')
            noteFreeze(late, last.what);
        ticking = 0;
        if (now - last.at < AFTER)
            tick(now);
    }, STEP);
}
function start() {
    const act = typing => event => {
        const what = nameOf(event.target, typing);
        if (!what)
            return;
        last = { what, at: performance.now() };
        if (!observer && !ticking)
            tick(last.at);
    };
    const onClick = act(false);
    const onInput = act(true);
    const ours = (file, stack) => String(file || '').startsWith(HOME) || String(stack || '').includes(HOME);
    const place = (file, line, column) => (file ? (sxT("T67") + String(String(file).split('/').pop().split('?')[0]) + ":" + String(line) + ":" + String(column) + sxT("Tz7")) : '');
    const onError = event => {
        if (ours(event.filename, event.error?.stack))
            noteError(`${event.message}${place(event.filename, event.lineno, event.colno)}`);
    };
    const onReject = event => {
        const stack = String(event.reason?.stack || '');
        if (!ours('', stack))
            return;
        const [, file, line, column] = stack.match(/([^\s(@]+?):(\d+):(\d+)/) || [];
        noteError(`${event.reason?.message || event.reason}${place(file, line, column)}`);
    };
    let observer = null;
    if (listens()) {
        observer = new PerformanceObserver(list => {
            for (const { startTime, duration } of list.getEntries()) {
                if (duration < LEAST || startTime + duration < last.at || startTime - last.at > AFTER)
                    continue;
                noteFreeze(duration, last.what);
            }
        });
        try {
            observer.observe({ entryTypes: [LONGTASK] });
        }
        catch {
            observer = null;
        }
    }
    document.addEventListener('click', onClick, true);
    document.addEventListener('input', onInput, true);
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onReject);
    return () => {
        observer?.disconnect();
        clearTimeout(ticking);
        ticking = 0;
        document.removeEventListener('click', onClick, true);
        document.removeEventListener('input', onInput, true);
        window.removeEventListener('error', onError);
        window.removeEventListener('unhandledrejection', onReject);
    };
}
let users = 0;
let stop = null;
function watchTrouble() {
    users += 1;
    stop ??= start();
    let done = false;
    return () => {
        if (done)
            return;
        done = true;
        users -= 1;
        if (!users) {
            stop?.();
            stop = null;
        }
    };
}
const BIG_KEY = 'totos_chatwin_big_v1';
const TABS = [['supplement', sxT("CVVRdvOkVTf")], ['opening', sxT("koI1fylUnUEqn4")], ['greeting', sxT("MSo9F9ORPE8")]];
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
    flow = await import("./flow2.js?v=0.79.1");
    flow.watchOpening(mood);
}
async function toggleSupplement() {
    if (open) {
        open.close();
        return;
    }
    await loadFlow();
    if (open)
        return;
    open = build(firstTab());
    mood();
}
async function showChatWindow(tab) {
    await loadFlow();
    if (open) {
        await open.show(tab, true);
        return;
    }
    open = build(tab);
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
function build(startTab) {
    const body = h('div', { class: 'sx-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const tabs = h('div', { class: 'sx-chat-tabs', attrs: { role: 'tablist' } });
    let big = readUi('chatBig', BIG_KEY) === true;
    const sizeButton = h('button', { type: 'button', class: 'sx-icon-btn' });
    const seal = h('button', { type: 'button', class: 'sx-icon-btn', title: sxT("OJu9FWEd0F8"), attrs: { 'aria-label': sxT("OJu9FWEd0F8") }, on: { click: () => openPlugin() } }, h('span', { class: 'sx-seal', text: sxT("aP8") }));
    const head = h('header', { class: 'sx-chat-head', title: sxT("uSBAuhEdAgmcrQoM") }, h('i', { class: 'sx-chat-grip', attrs: { 'aria-hidden': 'true' } }), tabs, h('span', { class: 'sx-chat-icons' }, seal, sizeButton, iconButton('minimize', sxT("QtXxJPreaAG"), () => close())));
    const node = h('section', { class: 'sx-root sx-chat-win', attrs: { 'aria-label': sxT("PYdvT4") } }, head, body, foot);
    applyTheme(node);
    document.body.append(node);
    lift(node);
    node.toggleAttribute('data-big', big);
    const movable = makeMovable(node, head, () => room.fit());
    const room = makeRoom(node);
    const unwatchTrouble = watchTrouble();
    const guard = guardWindow(node, { place() { movable.apply(); room.fit(); }, close });
    tuckBall(guard);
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
        writeUi('chatBig', big, { now: true });
        paintSize();
        movable.apply();
        room.fit();
    });
    paintSize();
    async function show(next, byUser = false) {
        if (next === tab)
            return;
        tab = next;
        if (byUser)
            lastTab = { chat: chatKey(), tab: next };
        const page = PAGES.find(item => item.tool === tab);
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
            current = supplementRoom(body, foot, page => show(page, true), () => close());
            return;
        }
        if (tab === 'cheat') {
            if (!cheats) {
                cheats = await import("./job2.js?v=0.79.1");
                cheats.watchCheat(mood);
            }
            const { cheatRoom } = await import("./page6.js?v=0.79.1");
            if (tab !== 'cheat' || !open)
                return;
            current = cheatRoom(body);
            return;
        }
        if (tab === 'version') {
            const { versionRoom } = await import("./page7.js?v=0.79.1");
            if (tab !== 'version' || !open)
                return;
            current = versionRoom(body);
            return;
        }
        if (tab === 'greeting') {
            if (!greet) {
                greet = await import("./flow3.js?v=0.79.1");
                greet.watchGreeting(mood);
            }
            const { greetingRoom } = await import("./chatTab.js?v=0.79.1");
            if (tab !== 'greeting' || !open)
                return;
            current = greetingRoom(body, foot);
            return;
        }
        const [{ openingRoom }] = await Promise.all([import("./chatTab2.js?v=0.79.1"), restoreDraft()]);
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
        try {
            current?.dispose();
        }
        catch (error) {
            console.warn(sxT("M1fIUYAwr8EhbjfENJs5RHO1TNbatLkV"), error);
        }
        document.removeEventListener('keydown', onKey);
        unwatchTrouble();
        movable.undo();
        room.undo();
        guard.undo();
        node.remove();
        tuckBall(null);
        open = null;
        seen = getSupplement().log.length;
        settleDraft();
        mood();
    }
    return { close, show };
}
const window$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    showChatWindow,
    toggleSupplement
}, Symbol.toStringTag, { value: 'Module' }));
export { story as $, ASKS as A, cardReference as B, CUT_REPLY as C, resolvedTheme as D, setLookChoice as E, setThemeChoice as F, lookChoice as G, HELPERS as H, themeChoice as I, hostTheme as J, lookLine as K, LOOKS as L, MAX_TRAIT_CHARS as M, sectionOf as N, changeView as O, PAGES as P, personaParts as Q, COMMENT as R, SPECIAL_WORLDS as S, THEME_CHOICES as T, TITLE as U, cardBooks as V, editableParts as W, extractJson as X, assistantParse as Y, cardWrite as Z, supplement as _, applyTheme as a, storyNote as a0, tools as a1, window$1 as a2, SPECIAL_RULE_SOURCES as b, MAX_RULES_CHARS as c, parseSwap as d, parseChat as e, settingLabel as f, settingOptionLabel as g, ASSISTANT_SETTINGS as h, bodyHits as i, entryPoints as j, readChatFrom as k, chatLength as l, matchBits as m, speakerNames as n, sectionKeys as o, parseQuiz as p, freshKeys as q, readReply as r, settingsGuideText as s, cleanCustomLength as t, normalizeSpecialWorld as u, buildSpecialWorldPrompt as v, watchTrouble as w, specialWorldUserLine as x, sendWhole as y, cutSuffix as z };
