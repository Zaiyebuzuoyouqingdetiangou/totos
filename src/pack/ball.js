import { sxT } from "../textTable.js?v=0.85.0";
import { N as h, O as iconButton, c as readWorldBook, P as isMachineEntry, l as loadRawWorldBook, p as plainLines, s as saveWorldBook, Q as currentPersona, e as errorText, u as listPersonas, R as writeCurrentDescription, b as bookTask, S as icon, T as replace, t as fieldValue, H as HEADING, U as appendAll, V as growing, W as autoGrow, X as copyText, Y as formatCount, Z as noteFreeze, _ as noteError, q as splitSections, $ as refreshWorldList, w as worldBookNames, a0 as createPersona, a1 as assignGroup, M as switchPersona, r as readPersona, a as writePersonaDescription, y as currentPersonaId, a2 as renamePersona, z as personaById, a3 as resolveGroup, a4 as readFacts, a5 as refreshPersonaList, a6 as removeWorldBook, C as lockPersonaToChat, a7 as revealNewest } from "./idle.js?v=0.85.0";
import { e as getSettings, d as saveDraft, h as readUi, z as clamp, A as viewH, B as topEdge, w as writeUi, C as viewW, D as modalOpen, E as lift, g as getContext, m as restoreDraft, V as VERSION, q as chatNow, f as saveSettings, i as inGroupChat, y as penOf, G as rabbitFace, a as loadPersonasModule, s as saveHostSettingsNow, H as DEFAULT_MODES, I as rabbitPeek, J as nearestEdge, L as rabbitState, M as styleVersion, n as saveSettingsNow, N as setChatBall, O as checkRabbit, P as settleDraft, Q as savePen, R as setBallMood, S as openPlugin, T as tuckBall } from "./boot.js?v=0.85.0";
import { c as cleanCustomGender, s as stripWrapping, o as objectStarts, a as objectEnd, p as parseObject, b as salvageJson, N as NPC_COUNT_RANGE, d as sendReply, f as finishKind, r as replyCut, j as joinReply, e as characterBookNames, g as currentCharacter, h as cardParts, i as cardPartText, k as ensureBackup, w as writeCardParts, t as touchCard, l as polishIfOn, m as cleanGreeting, n as penSaid, q as oldLocal, u as readJsonOr, v as updateJson, x as dropOldLocal, y as report, z as chatKey, M as MARK$2, A as listCharacters, B as undoRecord$1, C as snapPersona, D as revertIn, E as currentCardAvatar, F as noteOf, G as catchUp, H as openFloor, I as smallUndo, J as currentGroup, K as characterFields, L as switchGreeting, O as readGreetings, P as cleanName, Q as personHits, R as looksLikePerson, S as fitsToPlay, T as guessGender, U as characterByAvatar, V as normalizeNpcCount, W as NPC_COUNTS, X as wholeNpcText, Y as getJob, Z as stopRevising, _ as loadOutput, $ as connectionSummary, a0 as stopJob, a1 as startJob, a2 as watchJob, a3 as parseNpcs, a4 as npcField, a5 as bringBack, a6 as VERSE_TITLE, a7 as unfoldVerse, a8 as cleanVerse, a9 as once, aa as readJson, ab as freeBookName, ac as writeSectionsToBook, ad as rememberVerse, ae as newBookName, af as setSectionsEnabled, ag as removeSections, ah as ensureNotGenerating, ai as lineOf$2, aj as named } from "./chat.js?v=0.85.0";
const STEP$1 = 100;
const SCROLLER = '.sx-pick-cloud, .sx-rd-list, dialog.sx-sheet, .sx-body';
const running = new WeakMap();
function fillList(host, items, make, { step = STEP$1, before = [] } = {}) {
    running.get(host)?.disconnect();
    running.delete(host);
    if (items.length <= step || typeof IntersectionObserver !== 'function') {
        host.replaceChildren(...before, ...items.map(make));
        return;
    }
    const end = h('span', { class: 'sx-list-end', attrs: { 'aria-hidden': 'true' } });
    host.replaceChildren(...before, ...items.slice(0, step).map(make), end);
    let at = step;
    queueMicrotask(() => {
        if (!end.isConnected)
            return;
        const watch = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting))
                return;
            end.before(...items.slice(at, at + step).map(make));
            at += step;
            watch.unobserve(end);
            if (at < items.length)
                watch.observe(end);
            else {
                watch.disconnect();
                end.remove();
                if (running.get(host) === watch)
                    running.delete(host);
            }
        }, { root: host.closest(SCROLLER), rootMargin: '500px 0px' });
        running.set(host, watch);
        watch.observe(end);
    });
}
const THEME_CHOICES = Object.freeze([['host', sxT("2lM9gW2gpX9")], ['light', sxT("bGHvm4")], ['dark', sxT("kGHvm4")]]);
const LOOKS$1 = Object.freeze([['jin', sxT("EGF-yy")], ['lan', sxT("10Afz4")], ['hong', sxT("pMPBzcue")], ['ci', sxT("AZzttI")], ['yao', sxT("Inj04w")], ['shi', sxT("ZQqFzw")]]);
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
    return LOOKS$1.some(([key]) => key === value) ? value : 'jin';
}
function setLookChoice(value) {
    if (!LOOKS$1.some(([key]) => key === value))
        return;
    getSettings().look = value;
    saveDraft('look');
    applyThemeAll();
}
const nameOf$1 = (list, value) => list.find(([key]) => key === value)[1];
const lookLine = () => `${nameOf$1(LOOKS$1, lookChoice())} · ${nameOf$1(THEME_CHOICES, themeChoice())}`;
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
function openSheet(title, build, { onClose, action = null, canClose = null, className = '' } = {}) {
    const inner = h('div', { class: 'sx-sheet-inner' });
    const dialog = h('dialog', { class: `sx-root sx-sheet ${className}`.trim(), attrs: { 'aria-label': title } }, inner);
    applyTheme(dialog);
    const viewport = window.visualViewport;
    let tallest = window.innerHeight;
    const fit = () => {
        const narrow = !!viewport && window.innerWidth < 900;
        tallest = Math.max(tallest, window.innerHeight);
        const covered = narrow ? Math.max(0, Math.round(window.innerHeight - viewport.height - viewport.offsetTop)) : 0;
        const typing = narrow && (covered > 0 || window.innerHeight < tallest - 120);
        dialog.style.marginBottom = covered ? `${covered}px` : '';
        dialog.style.maxHeight = covered ? `${Math.max(160, Math.round(viewport.height) - 12)}px` : '';
        dialog.classList.toggle('sx-sheet-typing', typing);
        if (typing)
            dialog.style.setProperty('--sx-sheet-h', `${Math.round(viewport.height)}px`);
        else
            dialog.style.removeProperty('--sx-sheet-h');
    };
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    let closed = false;
    const close = () => {
        if (closed)
            return;
        closed = true;
        viewport?.removeEventListener('resize', fit);
        viewport?.removeEventListener('scroll', fit);
        if (dialog.open)
            dialog.close();
        dialog.remove();
        try {
            onClose?.();
        }
        catch { }
    };
    const askClose = () => {
        if (!canClose || canClose())
            close();
    };
    inner.append(h('div', { class: 'sx-sheet-head' }, h('h3', { text: title }), action, iconButton('close', sxT("8YJxKy"), askClose)));
    for (const child of build(close))
        if (child)
            inner.append(child);
    dialog.addEventListener('cancel', event => { event.preventDefault(); askClose(); });
    dialog.addEventListener('click', event => {
        if (event.target === dialog)
            askClose();
    });
    document.body.append(dialog);
    try {
        dialog.showModal();
    }
    catch {
        dialog.setAttribute('open', '');
    }
    fit();
    return { close };
}
function radioGroup(label, options, initial, onChange, { grid = false } = {}) {
    let value = initial;
    const buttons = options.map(option => {
        const button = h('button', { type: 'button', class: 'sx-radio', attrs: { role: 'radio' } }, h('span', null, h('span', { text: option.title }), option.sub ? h('small', { text: option.sub }) : null));
        button.addEventListener('click', () => { value = option.value; paint(); onChange?.(value); });
        return { option, button };
    });
    function paint() {
        for (const { option, button } of buttons)
            button.setAttribute('aria-checked', String(option.value === value));
    }
    paint();
    return {
        node: h('div', { class: `sx-radio-group${grid ? ' sx-radio-grid' : ''}`, attrs: { role: 'radiogroup', 'aria-label': label } }, buttons.map(item => item.button)),
        get value() { return value; },
    };
}
const sheet = Object.freeze(Object.defineProperty({
    __proto__: null,
    openSheet,
    radioGroup
}, Symbol.toStringTag, { value: 'Module' }));
const MODE_FIELDS = Object.freeze({
    genderMode: { label: sxT("zQub44"), options: [['female', sxT("CgC")], ['male', sxT("z3f")], ['intersex_f', sxT("-UaYLCbqk1IG1TnGOG_F_1Cw9slL9w")], ['intersex_m', sxT("E44AruBrL7zlXTNZJQa")], ['futa', sxT("JiyAJm3XT-8")], ['cuntboy', sxT("Q84AJyj-T-8")], ['custom', sxT("lJCvd_Dpq57")]] },
    healthMode: { label: sxT("-lFgFfTE_Af"), options: [['healthy', sxT("MOd7f3PzyT0Duy")], ['tragic', sxT("JMwtfEcY4_ePuy")]] },
    worldMode: {
        label: sxT("F5A71t66"),
        options: [
            ['reference', sxT("1i1Gw1L_-ZkyPoqX")], ['custom', sxT("lJCvd_Dpq57")],
            ['modern_cn', sxT("yHvMu7d-XZHr1OOl")], ['modern_hk', sxT("nGJPn_u-xCk")], ['modern_jp', sxT("nGJPnpFxxfC")], ['modern_kr', sxT("nGJPnpuRg58")], ['modern_west', sxT("nGJPnj36ZzU")],
            ['future_city', sxT("AtYqMGB08Ak")], ['cyberpunk', sxT("xlM_dgbONc7")], ['space_colony', sxT("VQjIts9zPyn2EcW4XI1rT-ZY")], ['future_zaibatsu', sxT("S6yT7Gk6zJpIZ_om61a")],
            ['western_fantasy', sxT("hsZrX4")], ['ancient_cn', sxT("UeJPnjzkhcU")], ['medieval_europe', sxT("Kwa3Gnlbnx4HlI")], ['cultivation', sxT("5iWRtw")], ['xianxia', sxT("2e9uPw")],
            ['apocalypse', sxT("BQTGP4")], ['fictional_city', sxT("GtYu9kB08Ak")],
        ],
    },
    wealthMode: { label: sxT("zPRGfM6zK6k"), options: [['poor', sxT("mZBCDswzfS1JRmnImjDCtw")], ['ordinary', sxT("utB_uaRxq57")], ['middle', sxT("BZfXnmjv_Af")], ['affluent', sxT("U8GgvDwzfS1JRE2jtLgrt4")], ['elite', sxT("8smX3ZtFTTy")]] },
    villainessMode: { label: sxT("8tllf7q0C5w"), options: [['off', sxT("8YJxKy")], ['light', sxT("isI8X4")], ['standard', sxT("rQEk4y")], ['strong', sxT("NhRDQI")]] },
    detailMode: { label: sxT("mQf0iZRFKAk"), options: [['simple', sxT("9p25Ay")], ['standard', sxT("rQEk4y")], ['detailed', sxT("ELKkY4")], ['ultra', sxT("tXqdvnBe")]] },
    outputLengthMode: { label: sxT("RlnudY3zt5k"), options: [['short', sxT("bUNhq9F3tUPkGY12eDBNdCkuVIdZxJqBCcpcqonB")], ['medium', sxT("35dhq9F3tUPEGY12eDBNdCkumIdZxJqBCcpcqonB")], ['long', sxT("AyWGtRoVOEhmmwHTG_lN7KRkMzUEEdjOhWEiUy")], ['custom', sxT("o1Kppv_A")]] },
    adultBodyMode: { label: sxT("8etSuzo-zYuFKT_8"), options: [['off', sxT("Pe9g4y")], ['aesthetic', sxT("BYzSjI")], ['detailed', sxT("fhKUDy")], ['explicit', sxT("ppPXt4")]] },
    nonHumanMode: { label: sxT("osQunjtOvuU"), options: [['off', sxT("HAAtSBjc")], ['on', sxT("aH8sDw")]] },
    analysisMode: { label: sxT("OSjCgpD5UfC"), options: [['on', sxT("7ZWOqI")], ['off', sxT("8YJxKy")]] },
});
function worldModeFor(settings, hasCharacter) {
    const modes = settings.modes;
    if (!settings.worldFollowReady) {
        if (modes.worldMode === 'modern_cn')
            modes.worldMode = 'reference';
        settings.worldFollowReady = true;
    }
    return modes.worldMode === 'reference' && !hasCharacter ? 'modern_cn' : modes.worldMode;
}
function fieldLabel(field, modes) {
    if (field === 'villainessMode' && ['male', 'intersex_m', 'cuntboy'].includes(modes?.genderMode))
        return sxT("8tLxg7q0C5w");
    return MODE_FIELDS[field]?.label || '';
}
const CUSTOM_LENGTH$1 = Object.freeze({ min: 1000, max: 15000, fallback: 3000 });
const cleanLength = value => {
    const number = Math.round(Number(String(value ?? '').replace(/[^\d.]/g, '')));
    return number > 0 ? Math.min(CUSTOM_LENGTH$1.max, Math.max(CUSTOM_LENGTH$1.min, number)) : CUSTOM_LENGTH$1.fallback;
};
const CUSTOM_GENDER_MAX = 200;
const CUSTOM_GENDER_HINT = sxT("BVaPMcACPSOv2bL_9kA0k0M5k4m-lhM-Br-cdwmcPLoo4YqpeYU0_ZlAUVZwN3Ai8XnzZ4hJX7lm9VUNwhf");
function lengthText(modes) {
    return modes?.outputLengthMode === 'custom' ? (sxT("FJ0uaI") + String(cleanLength(modes.customLength)) + sxT("v_cnTw")) : ("" + String({ short: sxT("Zr9"), medium: sxT("Ys4"), long: sxT("cHf") }[modes?.outputLengthMode] || sxT("Ys4")) + sxT("K3a"));
}
function genderText(modes, cut = 10) {
    if (!modes?.genderMode || modes.genderMode === 'female')
        return '';
    if (modes.genderMode !== 'custom')
        return optionText('genderMode', modes.genderMode);
    const own = String(modes.customGender || '').trim();
    return own ? `${own.slice(0, cut)}${own.length > cut ? '…' : ''}` : sxT("12f8-dC9uELbJ4");
}
function optionText(field, value) {
    const found = MODE_FIELDS[field]?.options.find(([key]) => key === value);
    return found ? found[1] : '';
}
const MARK$1 = sxT("qfljf8J4Cp4");
async function readWholePersona(persona) {
    const description = String(persona?.description || '').trim();
    const moved = [];
    if (persona?.lorebook) {
        for (const entry of (await readWorldBook(persona.lorebook)) || []) {
            if (!entry.title.startsWith(MARK$1) || !entry.enabled || !entry.content.trim())
                continue;
            const title = entry.title.slice(MARK$1.length).trim();
            const body = entry.content.replace(new RegExp(sxT("UVaXMPt9ffIIKZCFiZL4j6JJptne5wZnlBQe0yqclrprnCBBiRdT_dBRQ3KAdHquTXV6rK1L"), ""), '').trim();
            if (title && body && !description.includes((sxT("7Ok") + String(title) + sxT("7qk"))))
                moved.push({ title, body });
        }
    }
    const text = [description, ...moved.map(section => (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body)))].filter(Boolean).join('\n\n');
    return { text, description, moved };
}
const whole = Object.freeze(Object.defineProperty({
    __proto__: null,
    readWholePersona
}, Symbol.toStringTag, { value: 'Module' }));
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
const DRAG$1 = 6;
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
            if (Math.hypot(dx, dy) < DRAG$1)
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
function seen$2(node) {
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
        if (seen$2(node))
            return;
        place();
        if (!seen$2(node))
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
    { key: "adultBodyMode", label: sxT("8etSuzo-zYuFKT_8"), help: sxT("9EXXyBd25TlSsnUXFtB3QN_jbcggq9KSLwWSgMTdxWhx8jbfeW3JnVEabyVCE5G6Jj5bodjGzJ9ethprx_-afI"), options: [["off", sxT("Pe9g4y")], ["aesthetic", sxT("BYzSjI")], ["detailed", sxT("fhKUDy")], ["explicit", sxT("ppPXt4")]] },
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
const clean$1 = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
function normalizeSpecialWorld(input = {}, { hasReferences = false } = {}) {
    const type = String(input.specialWorld || "off");
    const spec = SPECIAL_WORLDS[type];
    if (!spec)
        return null;
    const role = spec.roles.some(([key]) => key === input.specialRole) ? input.specialRole : (spec.roles.length ? "random" : "");
    const trait = spec.traitLabel ? clean$1(input.specialTrait, MAX_TRAIT_CHARS) : "";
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
const ALWAYS$1 = new Set(['description', 'personality', 'scenario']);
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
        if (!ALWAYS$1.has(part.field) && !named && !keep.includes(id) && (light ? mine < 3 : !(mine || near)))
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
const loadCore$2 = () => import("./assistantCrew.js?v=0.85.0");
const HUES = [['coral', 'sky', 'sage', 'lilac'], ['rose', 'honey', 'lilac', 'sage'], ['sky', 'plum', 'honey', 'coral']];
let turn = 0;
async function crewRequest({ parts, card, ask, why, came }) {
    const core = await loadCore$2();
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
    { tool: 'dice', name: sxT("8kLZWvSfv-f"), note: sxT("tetau72-op221mBW"), icon: 'dice', hue: 'lilac', about: sxT("E_jb6hSAnTQy6d7c7n4wBdMzr4m_HJlmc8IVv1vpo1figdaXic-GGAoljyIAeTAECn4UFy"),
        say: sxT("Ne370TdhvOApMhuV0ALvC-zDqMhTu7i2RjPErILbtbsIBPIjd8v"), placeholder: sxT("o6aSMK8K-eonzyW7eMUMStyup9aoPt7o10M4oW3V") },
    { tool: 'story', name: sxT("ngS-nK39nU4"), note: sxT("WXJAt2kinpWZE0TXm57"), icon: 'story', hue: 'coral', about: sxT("l33K1pGn4I55Q6lG0J8THlzjtaUaBf9n"), placeholder: sxT("Scf7o43iymMVXSSjRUUplpz6EhfM8UtG5Wf") },
    { tool: 'crew', name: sxT("si0Lf13oDBk"), note: sxT("K173B2mHkliBZtJrD27"), icon: 'crew', hue: 'sky', about: sxT("mLSEgNA_W3mc4-UyA3pEM4daPnrYFsVVswky5Q1Scbc0dp6ZLWGRY1AkXWSbqegsLTtfdlfiiZleIwAhxSb9xEcnsz7u3l1VSOGToatvOnP8XN81"),
        say: sxT("2Iw5y5l-PYSQWLB0A-d_0MkkdTNjW1LBwoDpUzwODTTAEYAJAuw_HpVN-4R1VwvA-0goCTP0"), placeholder: sxT("MiFyRvshJWMXmtr2mqtUxXRswdl5DmBDeCaiXYiNHLNIZiv0fvw") },
    { tool: 'pen', name: sxT("YpX1fGbN-6k"), note: sxT("Ge2mfQiVEYQBvNc1SEQN8tq0dU4"), icon: 'pen', hue: 'coral', about: sxT("H_eQpddsEEdr6y_s86SeNvjANFW0hJym5ZW8-e6fq84iJ6T5qC1_hAZXZYhGdomaS6iAk4b-ckFkQ4BNJKyixG5RyCb0tTheYe_MxQRQfMOsQQl6gNPkQXQ1dwlXKbskPwtqGQwuoxaNQya3vZ-Doru2dIV92EQGa6jpRJdQF4C2X8PaKslvQD9iqDm"),
        placeholder: sxT("Uv_QHf0r2mMYruWXRUUplpz6EhfM8KNyJBm") },
]);
const ASKS = Object.freeze(TOOLS.flatMap(item => item.tabs || (item.page || item.listen ? [] : [item])));
const PAGES = Object.freeze(TOOLS.filter(item => item.page));
const LISTEN = TOOLS.find(item => item.listen);
const HELPERS = [
    { title: sxT("r20yFyhBD-cKuy"), icon: 'copy', sub: sxT("LeqKkPjGJ-Vp2opRbbjE4I"), load: async () => (await Promise.resolve().then(() => home)).openGuidedFor },
    { title: sxT("__DUkte7"), icon: 'portrait', sub: sxT("_FgC5fcGW9DTPQZmTv8N8qpK2Rf"), load: async () => (await import("./sheet.js?v=0.85.0")).openAvatarSheet },
    { title: sxT("M1HzdIhB1BT4dw"), icon: 'eye', sub: sxT("ntGOSkJ6TLE0H4BN6aJ-rHxw"), load: async () => (await import("./sheet2.js?v=0.85.0")).openLooksSheet },
    { title: sxT("xNao0VELhCI"), icon: 'layout', sub: sxT("XQqYAl6HTgB99B0Y6aiDqBx6"), load: async () => (await import("./sheet3.js?v=0.85.0")).openStatusSheet },
    { title: sxT("zJ7bV4"), icon: 'slim', sub: sxT("q8g_AbEXcPUmdEk08RxFPL5C"), load: async () => (await import("./slimSheet.js?v=0.85.0")).openSlimSheet },
    { title: sxT("MSxadR_S9v8"), icon: 'music', sub: sxT("xLnKpFm5qBOVesXfqhWnkpX_WUX46qWW"), load: async () => (await import("./sheet4.js?v=0.85.0")).openSongSheet },
    { title: sxT("2PeadKE3iBk"), icon: 'link', sub: sxT("yZxUAL3oab099XR8VTOZrs1U"), go: true, load: async () => (await import("./linkSheet.js?v=0.85.0")).openLinkSheet },
    { title: sxT("KTUX-RxplfEFJI"), icon: 'swap', sub: sxT("G8M_AiEuv7O2eHBNU4qrYSAo"), go: true, load: async () => (await import("./moveSheet.js?v=0.85.0")).openMoveSheet },
    { title: sxT("sS2odVpkg_k"), icon: 'page', sub: sxT("HO9S6kPY2WJhDSLxwkUuH1E3k3vH-I"), go: true, load: async () => (await import("./sheet5.js?v=0.85.0")).openCopySheet },
];
const NAME$1 = '\\p{L}[\\p{L}\\p{N}_.:-]*';
const TAG = new RegExp(`<(/?)(${NAME$1})(?:\\s[^<>]*)?(/?)>`, 'gu');
const WHOLE = new RegExp(`^${NAME$1}$`, 'u');
const MAX_NAME = 40;
const MAX_TAGS = 128;
const PLAIN$1 = new Set(('a abbr article aside audio b bdi bdo big blockquote body br button canvas center circle cite code col colgroup dd defs del dfn div dl dt em fieldset figcaption figure '
    + 'font footer form g h1 h2 h3 h4 h5 h6 head header hr html i iframe img input ins kbd label legend li line link main mark meta nav noscript ol option p path picture polygon polyline pre q rect '
    + 'rp rt ruby s samp script section select small source span strike strong style sub sup svg table tbody td textarea tfoot th thead time title tr track tt u ul use var video wbr').split(' '));
function cleanTag(value) {
    const name = String(value ?? '').trim().replace(/^<\/?|\/?>$/g, '').trim();
    return name.length <= MAX_NAME && WHOLE.test(name) ? name : '';
}
const tokensOf = text => [...text.matchAll(TAG)].map(found => ({ at: found.index, end: found.index + found[0].length, close: !!found[1], self: !!found[3], name: found[2].toLowerCase() }));
function closing(tokens, from) {
    const { name } = tokens[from];
    let depth = 0;
    let last = null;
    for (let index = from; index < tokens.length; index += 1) {
        const token = tokens[index];
        if (token.name !== name || token.self)
            continue;
        if (!token.close) {
            depth += 1;
            continue;
        }
        depth -= 1;
        last = index;
        if (!depth)
            return index;
    }
    return last;
}
function dropTags(text, names) {
    const source = String(text ?? '');
    const hide = new Set((names || []).map(name => String(name).toLowerCase()));
    if (!hide.size || !source.includes('<'))
        return source;
    const tokens = tokensOf(source);
    const met = new Set();
    let out = '';
    let from = 0;
    for (let index = 0; index < tokens.length; index += 1) {
        const token = tokens[index];
        if (!hide.has(token.name))
            continue;
        if (token.close && !met.has(token.name))
            out = '';
        else
            out += source.slice(from, token.at);
        met.add(token.name);
        from = token.end;
        if (token.close || token.self)
            continue;
        const end = closing(tokens, index);
        if (end === null)
            return out;
        from = tokens[end].end;
        index = end;
    }
    return out + source.slice(from);
}
function countTags(texts) {
    const seen = new Map();
    for (const text of texts) {
        if (typeof text !== 'string' || !text.includes('</'))
            continue;
        for (const { close, name, at, end } of tokensOf(text)) {
            if (!close || PLAIN$1.has(name) || name.length > MAX_NAME)
                continue;
            const item = seen.get(name);
            if (item)
                item.count += 1;
            else
                seen.set(name, { name: text.slice(at + 2, end - 1).trim(), count: 1 });
        }
    }
    return [...seen.values()].sort((a, b) => b.count - a.count).slice(0, MAX_TAGS);
}
function chatLength() {
    const chat = getContext()?.chat;
    return Array.isArray(chat) ? chat.length : 0;
}
function readOne(message, at, hide) {
    if (!message || message.is_system)
        return null;
    const text = cleanGreeting(dropTags(typeof message.mes === 'string' ? message.mes : '', hide));
    return text ? { at, who: message.is_user ? 'user' : 'char', name: String(message.name || '').trim(), text } : null;
}
function readChatFrom(from = 0) {
    const chat = getContext()?.chat;
    if (!Array.isArray(chat))
        return [];
    const { hide } = getSettings().sight;
    const list = [];
    for (let at = Math.max(0, Math.floor(from) || 0); at < chat.length; at += 1) {
        const item = readOne(chat[at], at, hide);
        if (item)
            list.push(item);
    }
    return list;
}
function readLastChat(count) {
    const chat = getContext()?.chat;
    if (!Array.isArray(chat))
        return [];
    const { hide } = getSettings().sight;
    const list = [];
    for (let at = chat.length - 1; at >= 0 && list.length < count; at -= 1) {
        const item = readOne(chat[at], at, hide);
        if (item)
            list.push(item);
    }
    return list.reverse();
}
function rawTexts(count) {
    const chat = getContext()?.chat;
    return Array.isArray(chat) ? chat.slice(-count).filter(message => message && !message.is_system && typeof message.mes === 'string').map(message => message.mes) : [];
}
const BACK_CHOICES = Object.freeze([0, 6, 12, 30]);
const BACK_MAX = 100;
const ALWAYS = Object.freeze(['thinking', 'UpdateVariable']);
const BODY = new Set(['content', sxT("CQypzy")]);
const SCAN = 300;
const same = (a, b) => a.toLowerCase() === b.toLowerCase();
function sightBack() {
    const back = Math.floor(Number(getSettings().sight.back));
    return Number.isFinite(back) ? Math.min(BACK_MAX, Math.max(0, back)) : 12;
}
function setBack(back, own = false) {
    Object.assign(getSettings().sight, { back: Math.min(BACK_MAX, Math.max(0, Math.floor(back) || 0)), own });
    saveDraft('sight');
}
const isOwnBack = () => !!getSettings().sight.own || !BACK_CHOICES.includes(sightBack());
const hiddenTags = () => getSettings().sight.hide.filter(name => typeof name === 'string');
function hideTag(value, on) {
    const name = cleanTag(value);
    const { sight } = getSettings();
    if (!name)
        return false;
    const rest = hiddenTags().filter(item => !same(item, name));
    if (on && rest.length >= MAX_TAGS)
        return false;
    sight.hide = on ? [...rest, name] : rest;
    saveDraft('sight');
    return true;
}
function tagRows(more = []) {
    const found = countTags(rawTexts(SCAN));
    const hide = hiddenTags();
    const known = ['think', 'updatevarible'];
    const names = [...ALWAYS];
    for (const name of [...found.map(item => item.name), ...hide.filter(item => !known.includes(item.toLowerCase())), ...more])
        if (!names.some(item => same(item, name)))
            names.push(name);
    const rows = names.map(name => ({ name, count: found.find(item => same(item.name, name))?.count || 0, on: hide.some(item => same(item, name)), body: BODY.has(name.toLowerCase()) }));
    return [...rows.filter(row => !row.body), ...rows.filter(row => row.body)];
}
const sightNow = () => { const back = sightBack(); return back ? readLastChat(back) : []; };
async function recentStory() {
    await restoreDraft();
    return sightNow();
}
async function sightSay() {
    const back = sightBack();
    if (!back)
        return { where: sxT("rEbAoNBJFevOnYNG-uwiwT7n6NrGd__9m54"), size: '' };
    const list = sightNow();
    const { recentWindow } = await import("./helper.js?v=0.85.0").then(n => n.q);
    const sent = recentWindow(list);
    if (!sent.length)
        return { where: sxT("sTAD5emVH_ffZ98JN-sPCajSyTf"), size: '' };
    const from = list[list.length - sent.length].at + 1;
    const to = list[list.length - 1].at + 1;
    const chars = sent.reduce((sum, item) => sum + item.text.length, 0);
    return { where: (sxT("sTAD5emVH_FwXYhq96NGo4Jxtaf") + String(from === to ? to : ("" + String(from) + sxT("lE7") + String(to))) + sxT("v_cczw") + String(sent.length < list.length ? sxT("zN23tA7MvajFzEsXS1w") : '')), size: (sxT("FJ0uaI") + String(chars.toLocaleString('en-US')) + sxT("v_cnTw")) };
}
const BUTTONS = [
    ...[...ASKS, ...PAGES, LISTEN].map(({ name, about }) => ({ name, note: about, where: sxT("mKYF6_lcI8-Bg5RYQzD8VT899QlfeZG4JrPqBw") })),
    { name: sxT("pKCqFH-6JXtWoI"), note: sxT("Th3Y1ShL5b5O1hOE9ScTyTxNuwKASgkdcXpZJnQfF0RIGEi-Dq53F4"), where: sxT("mmWNtIJOFM2rklNfZhopsYFw14WA0ckANSJJJ7LwDagvCw") },
    ...HELPERS.map(({ title, sub, go }) => ({ name: title, note: sub, where: (sxT("ylBFsOc-jQdaqVFKisi8V5f00WWsdGFkMXAFsQv0KTBT1yYRNgPWUy") + String(go ? sxT("Nt4cd3b9J-9") : sxT("wC4Uf4VKEBcbiI")) + sxT("PF62yy")) })),
];
const listeners$4 = new Set();
const logs = new Map();
const state$2 = { status: 'idle', chars: 0, personaId: '', personaName: '' };
let controller = null;
let core = null;
const loadCore$1 = () => (core ??= import("./helper.js?v=0.85.0").then(n => n.q));
function getSupplement() {
    return { ...state$2, log: logs.get(state$2.personaId) || [] };
}
function watchSupplement(fn) {
    listeners$4.add(fn);
    return () => listeners$4.delete(fn);
}
function emit$2() {
    for (const fn of listeners$4) {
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
    return logOf(state$2.personaId).find(entry => entry.id === itemId);
}
function runItems(run) {
    return run ? logOf(state$2.personaId).filter(item => item.run === run && (item.edit || item.keys || item.group || item.line)) : [];
}
const penItems = run => logOf(state$2.personaId).filter(item => item.inPen && item.run === run);
function moveLog(from, { id, name, book }) {
    const log = logOf(from);
    logs.set(from, []);
    logs.set(id, log);
    for (const item of log)
        if (item.personaId === from)
            Object.assign(item, { personaId: id, ...(item.book && !item.target ? { book: book || '' } : {}) });
    if (state$2.personaId === from)
        Object.assign(state$2, { personaId: id, personaName: name || state$2.personaName });
    emit$2();
}
function pairItems(pair) {
    return pair ? logOf(state$2.personaId).filter(item => item.pair === pair && item.edit) : [];
}
const foesOf = item => (item.pair ? pairItems(item.pair).filter(other => other !== item) : (item.rivals || []).map(findItem).filter(Boolean));
const notify = () => emit$2();
async function refreshPersona() {
    const persona = await currentPersona();
    Object.assign(state$2, { personaId: persona?.id || '', personaName: persona?.name || '' });
    emit$2();
    return persona;
}
const said = item => (item.who === 'user' ? item.text : item.crew ? crewSaid(item.crew, runItems(item.crew.run)) : item.pen ? penSaid(item.pen, penItems(item.pen.run)) : item.head ? '' : [item.text, item.conflict, item.choice, item.edit?.after, item.keys ? (sxT("379OJiFe2kg2E9I_") + String(item.keys.after.join(sxT("4qk")))) : '',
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
    Object.assign(state$2, { status: 'thinking', chars: 0 });
    emit$2();
    const own = controller = new AbortController();
    let why = '';
    const because = text => (text.includes(sxT("SpPyJsi-dYEAU6oA")) ? cutSuffix(why) : '');
    try {
        const parts = await personaParts(persona);
        const kit = await loadCore$1();
        const { request, take, cardParts = [], again } = await make(parts, kit);
        const send = asked => sendWhole({
            system: asked.systemPrompt, user: asked.userPrompt, maxTokens, signal: own.signal, helper: true,
            onText(textSoFar) { state$2.chars = textSoFar.length; emit$2(); },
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
        const items = await take(raw, proposal, fit);
        await polishItems(items, { said: log.filter(item => item.who === 'user').map(item => item.text), textOf: id => parts.find(part => part.id === id)?.text });
        log.push(...items);
        if (items.lost)
            log.push({ id: `n${Date.now()}l`, who: 'note', text: lostNote(items.lost, items.some(item => item.edit || item.keys || item.line)), ...retry });
        if (items.cut)
            log.push({ id: `n${Date.now()}`, who: 'note', text: (await Promise.resolve().then(() => assistantParse)).CUT_NOTE + cutSuffix(why), ...retry });
        if (items.tail)
            log.push({ id: `n${Date.now()}t`, who: 'note', text: items.tail, ...retry });
        if (request.left)
            log.push({ id: `n${Date.now()}p`, who: 'note', follow: true, text: (sxT("9K8L6a_cb20Vl7Qx8wSvpyCpzTagyiHK5IN0b-Pe6Na") + String(request.left) + sxT("afTRaCuzjYYGD3XK")) });
    }
    catch (error) {
        const said = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
        log.push({ id: `n${Date.now()}`, who: 'note', text: own.signal.aborted ? sxT("pNMkdOK68t4") : said + because(said), ...(own.signal.aborted ? {} : retry) });
    }
    finally {
        if (controller === own)
            controller = null;
        Object.assign(state$2, { status: 'idle', chars: 0 });
        emit$2();
    }
}
async function askSupplement(text, { about = '' } = {}) {
    const words = String(text || '').trim();
    if (!words || state$2.status === 'thinking')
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
    const before = [...log.filter(item => item.who !== 'note' && !item.inCrew && !item.inPen && !item.refused && item !== target && !(siblings(item) && item.edit)), ...(target ? [target] : [])].map(item => ({ who: item.who, text: said(item) }));
    for (const item of log)
        if (item.status === 'proposed' && !siblings(item))
            item.status = 'dropped';
    log.push({ id: `u${Date.now()}`, who: 'user', text: words, ...(named ? { named: true } : {}), ...(change ? { change: true } : {}) });
    const hint = [words, ...before.slice(-4).map(item => item.text)].join('\n');
    let unread = '';
    const keep = [target, ...lastRound].filter(item => item?.target && item.edit).map(item => item.edit.part);
    const onCard = await cardEditParts(hint, { skipBook: persona.lorebook || '', words, light: !wide, keep }).catch(error => { unread = errorText(error, sxT("WiJ7-Vzkhv8")); return null; });
    const recent = await recentStory().catch(() => []);
    await converse(persona, log, { retry: words }, 4000, (parts, core) => {
        const ids = [...parts.map(part => part.id), ...(onCard?.parts.map(part => part.id) || [])];
        const build = more => core.buildSupplementRequest({ parts, user: words, log: before, recent, tools: BUTTONS, ...(onCard ? { card: { name: onCard.name }, cardParts: onCard.parts.map(({ id, title, text }) => ({ id, title, text })) } : {}), ...more });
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
    const item = logOf(state$2.personaId).find(entry => entry.id === itemId);
    if (item?.status !== 'proposed' || item.busy)
        return false;
    const next = editedChange(item.edit, added);
    if (!next)
        return false;
    Object.assign(item, { edit: next, edited: true, error: '' });
    emit$2();
    return true;
}
function dropProposal(itemId) {
    const item = logOf(state$2.personaId).find(entry => entry.id === itemId);
    if (item?.status === 'proposed') {
        item.status = 'dropped';
        emit$2();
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
    loadCore: loadCore$1,
    moveLog,
    notify,
    pairItems,
    penItems,
    personaLog,
    proposalDraft,
    refreshPersona,
    runItems,
    stopSupplement,
    watchSupplement,
    withCut
}, Symbol.toStringTag, { value: 'Module' }));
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
    await restoreDraft();
    const chat = chatKey();
    const total = chatLength();
    const mark = Number((await marks())[chat]?.at);
    const start = Number.isInteger(mark) && mark <= total ? mark : Math.max(0, total - FIRST);
    const all = readChatFrom(start);
    const { storyWindow } = await import("./helper.js?v=0.85.0").then(n => n.q);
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
    const usual = getSettings().modes?.adultBodyMode;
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
    const { storyNsfw } = await import("./items.js?v=0.85.0");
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
function plain$1(term, longest) {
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
                    if (plain$1(term, 6) && !FIELD.test(term) && !PHRASE.test(term))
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
        if (plain$1(term, 6) && !SPEECH.test(term))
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
    return comment.startsWith(MARK$2) ? comment.slice(MARK$2.length) : '';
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
const undoRecord = (before, after) => ({ ...undoRecord$1(before, after), at: ++order });
async function guarded$1(item, run) {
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
    await guarded$1(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore$1();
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
    const { checkShared } = await import("./sharedGuard.js?v=0.85.0");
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
    await guarded$1(item, async () => {
        await swapKeys(item, item.keys.before, item.keys.after);
        Object.assign(item, { status: 'written', undo: { at: ++order } });
    });
}
async function boundBook(item) {
    if (!item.book)
        item.book = (await currentPersona())?.lorebook || '';
}
async function writeGroup(item) {
    await guarded$1(item, async () => {
        await samePersona(item);
        await boundBook(item);
        const { addGroup } = await import("./book.js?v=0.85.0");
        const done = await addGroup({ book: item.book, personaName: item.personaName, group: item.group });
        if (done.book !== item.book)
            moveBook(item, done.book);
        Object.assign(item, { book: done.book, where: done.title, status: 'written', undo: { at: ++order, ...done.undo } });
    });
}
async function writeLine(item) {
    await guarded$1(item, async () => {
        await samePersona(item);
        const write = { line: item.line, keys: item.triggers };
        let done;
        if (item.target)
            done = await (await import("./cardBook.js?v=0.85.0")).addCardLine({ who: item.target.who, ...write });
        else {
            await boundBook(item);
            done = await (await import("./book2.js?v=0.85.0")).addLine({ book: item.book, personaName: item.personaName, ...write });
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
    await guarded$1(item, async () => {
        await samePersona(item);
        const { applySupplement } = await loadCore$1();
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
        await guarded$1(item, async () => { await swapKeys(item, item.keys.after, item.keys.before); item.status = 'undone'; });
        return;
    }
    if (item.group || item.line) {
        await guarded$1(item, async () => {
            await samePersona(item);
            if (item.line && item.target)
                await (await import("./cardBook.js?v=0.85.0")).removeCardLine(item.target.avatar, item.book, item.undo);
            else if (item.line)
                await (await import("./book2.js?v=0.85.0")).removeLine(item.book, item.undo);
            else
                await (await import("./book.js?v=0.85.0")).removeGroup(item.book, item.undo);
            item.status = 'undone';
        });
        return;
    }
    await guarded$1(item, async () => {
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
const SVG_NS$1 = 'http://www.w3.org/2000/svg';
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
    pen: '<path d="M14.300 4.700l4.200 4.200-8.700 8.700-4.900.700.700-4.900z"/><path d="M12.200 6.800l4.200 4.200M13.500 19.800h6"/>',
    listen: '<path d="M4.500 15v-2.500a7.500 7.500 0 0 1 15 0V15"/><rect x="3.500" y="14" width="4" height="6.500" rx="2"/><rect x="16.500" y="14" width="4" height="6.500" rx="2"/>',
    tools: '<rect x="4.500" y="4.500" width="6" height="6" rx="1.800"/><rect x="13.500" y="4.500" width="6" height="6" rx="1.800"/><rect x="4.500" y="13.500" width="6" height="6" rx="1.800"/><path d="M16.500 13.200v6.600M13.200 16.500h6.600"/>',
};
function toolIcon(name, size = 24) {
    const node = document.createElementNS(SVG_NS$1, 'svg');
    const set = { viewBox: '0 0 24 24', width: String(size), height: String(size), class: 'sx-tool-icon', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };
    for (const [key, value] of Object.entries(set))
        node.setAttribute(key, value);
    node.innerHTML = MARKS$1[name] || '';
    return node;
}
const coverUrl = avatar => `/thumbnail?type=avatar&file=${encodeURIComponent(avatar)}`;
function cover(avatar, name) {
    const box = h('span', { class: 'sx-pen-cover', attrs: { 'aria-hidden': 'true' } });
    const letter = () => { box.dataset.letter = 'true'; box.replaceChildren([...String(name || '').trim()][0] || sxT("bga")); };
    if (!avatar) {
        letter();
        return box;
    }
    const image = h('img', { alt: '', src: coverUrl(avatar), attrs: { draggable: 'false' } });
    image.addEventListener('error', letter);
    box.append(image);
    return box;
}
const HOW = { lore: sxT("Np__1WtXaXj6XAp_IrEE4I"), card: sxT("ZjW4BobuaXj6XAp_IrEE4I") };
let seen$1 = { chat: '', busy: false, who: null, how: '', she: false, list: [], reason: '' };
async function look(onChange) {
    const chat = chatNow();
    seen$1 = { chat, busy: true, who: null, how: '', she: false, list: [], reason: '' };
    try {
        const { whoHolds } = await import("./who.js?v=0.85.0");
        seen$1 = { chat, busy: false, ...await whoHolds() };
    }
    catch (error) {
        seen$1 = { ...seen$1, busy: false, reason: errorText(error) };
    }
    if (chatNow() === chat)
        onChange();
}
const penReady = () => seen$1.chat === chatNow() && !seen$1.busy && !!seen$1.who;
const penDoing = () => (penReady() ? ("" + String(seen$1.who.name) + sxT("BZTPzy")) : sxT("BZTPzy"));
async function change(onChange) {
    const [{ pickWho }] = await Promise.all([import("./pick.js?v=0.85.0")]);
    pickWho(seen$1, () => look(onChange));
}
function memory(ta) {
    const say = on => (on ? (sxT("GffiFCgBvBGraI") + String(ta) + sxT("UkYVua6xnoU")) : ("" + String(ta) + sxT("gNl45PzXPsmV9dBrLKTNZFMA")));
    const on = getSettings().penRemember !== false;
    const note = h('small', { text: say(on) });
    const input = h('input', { type: 'checkbox', checked: on, attrs: { role: 'switch', 'aria-label': ("" + String(ta) + sxT("WzW5NgwnCgx9X_D3Ao7")) } });
    input.addEventListener('change', () => { getSettings().penRemember = input.checked; saveSettings(); note.textContent = say(input.checked); });
    return h('label', { class: 'sx-pen-memory' }, h('span', null, ("" + String(ta) + sxT("WzW5NgwnCgx9X_D3Ao7")), note), h('span', { class: 'sx-switch' }, input, h('span')));
}
function penStrip(onChange, failed) {
    if (seen$1.chat !== chatNow())
        look(onChange);
    const { who, how, she, busy, reason, list } = seen$1;
    const ta = she ? sxT("uPC") : sxT("jD4");
    const link = (text, run) => h('button', { type: 'button', text, on: { click: run } });
    const other = list.length > 1 || (!busy && !who && !inGroupChat() && currentCardAvatar()) ? link(sxT("C8w7P4"), () => change(onChange).catch(failed)) : null;
    const line = h('div', { class: 'sx-pen-who' }, busy ? h('span', { text: sxT("AeQ48fOkOQ4") }) : who ? [h('span', null, sxT("qpKgY4"), h('b', { text: who.name })), HOW[how] ? h('small', { text: HOW[how] }) : null] : h('span', { text: reason || sxT("WcDAmdcGR-14QA5rX_-73IzKqVf") }), other);
    const { done } = penOf();
    const past = done.length ? h('div', { class: 'sx-pen-who' }, h('small', { text: (sxT("sTAD5emVH_ffZ01YOBBVC_Dgtaf") + String(done.length) + sxT("v_uSTy")) }), link(sxT("stTjtw"), async () => { const { showDone } = await import("./items2.js?v=0.85.0"); showDone(getSupplement().personaId); })) : null;
    const places = sightBack() ? sxT("26Woff2BdW8lkYOwx94igN6jp9gxGw") : sxT("2Qp_-LcOpNNdkxoA");
    return { mark: cover(inGroupChat() ? '' : currentCardAvatar(), who?.name || ''), lines: [line, past, who ? memory(ta) : null].filter(Boolean), say: ("" + String(places) + sxT("ZgClDw") + String(ta) + sxT("Va0kvE4qhQxo0uwJ0N6ZM6Ys9zUFLzwMIMKhEC-Nxf38mBAcroK63e3cDXNYA4")) };
}
const forgetPen = () => { seen$1 = { ...seen$1, chat: '' }; };
let toolsCore = null;
const loadTools = () => (toolsCore ??= import("./assistantTools.js?v=0.85.0"));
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
    log.push({ id: `u${Date.now()}`, who: 'user', text: words ? ("" + String(title) + sxT("sE7") + String(words)) : title, tool, ...(tool === 'pen' ? { doing: penDoing() } : {}) });
    const card = tool === 'draw' || tool === 'pen' || forCard ? null : await cardReference(`${words}\n${String(persona.description || '').slice(0, tool === 'all' ? 20000 : 2000)}`.trim()).catch(() => null);
    const why = (sxT("pKCqFFHDHuWZzw") + String(info.name));
    await converse(persona, log, { retryTool: tool, retryAsk: words, ...(forCard ? { retryTo: to } : {}) }, 8000, async (parts) => {
        if (tool === 'nsfw') {
            const { personaRequest, cardRequest } = await import("./items.js?v=0.85.0");
            const { request, take } = await (forCard ? cardRequest({ ask: words, level, persona, why }) : personaRequest({ parts, card, ask: words, level, persona, why }));
            return { request, take: raw => withCut(...take(raw)) };
        }
        if (tool === 'crew') {
            const { request, take } = await (await Promise.resolve().then(() => items)).crewRequest({ parts, card, ask: words, why, came: log.flatMap(item => (item.crew ? [item.crew.name] : [])) });
            return { request, take: (raw, proposal) => withCut(...take(raw, proposal)) };
        }
        if (tool === 'pen') {
            const { request, take } = await (await import("./items2.js?v=0.85.0")).penRequest({ persona, ask: words });
            return { request, take: async (raw) => withCut(...await take(raw)) };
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
function toolsPanel({ failed, onPage, onListen, onOpen, onChange, onToggle = () => { } }) {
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
        onToggle(open);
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
        if (way?.tool === 'pen')
            forgetPen();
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
        const pen = step.tool === 'pen' ? penStrip(() => {
            if (alive && step?.tool === 'pen') {
                paintStrip();
                onChange();
            }
        }, failed) : null;
        const levels = step.levels ? tabs(sxT("MSo_fQn4PE8"), LEVELS, getLevel(), id => { setLevel(id); paintStrip(); }) : null;
        strip.replaceChildren(pen?.mark || markOf(item), h('div', null, h('div', { class: 'sx-chat-askhead' }, name, iconButton('close', sxT("HAAoS6Bi"), () => choose(null, null))), levels, pen?.lines, h('p', { text: step.tool === 'story' ? storySay(range) : pen?.say || step.say })));
    }
    async function refresh() {
        if (item?.forCard) {
            if (step === item.forCard && !cardOpen())
                choose(item, item);
            else
                paintStrip();
        }
        if (step?.tool === 'pen') {
            forgetPen();
            paintStrip();
            onChange();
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
        ready: () => !!step && (step.tool !== 'story' || !!range?.count) && (step.tool !== 'pen' || penReady()),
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
const tidy$1 = text => String(text || '').replace(/\s*\n+\s*/g, ' ').replace(/^\s*[-*•]\s*/, '').trim();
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
    const check = () => { save.disabled = !tidy$1(area.value) || tidy$1(area.value) === item.line; };
    area.addEventListener('input', () => { fit(); check(); });
    save.addEventListener('click', () => {
        const next = tidy$1(area.value);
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
const link$1 = (text, onClick, disabled) => h('button', { type: 'button', class: 'sx-as-link', text, disabled: !!disabled, on: { click: onClick } });
function words(item) {
    const { before, after } = item.edit;
    if (after.startsWith(before))
        return [bare$1(after.slice(before.length))];
    const { removed, added } = splitChange(before, after);
    return added.trim() ? [h('del', { text: bare$1(before) }), ' ', bare$1(after)] : [h('del', { text: bare$1(removed || before) })];
}
function lineOf$1(item, onEdit) {
    const { status, busy } = item;
    const written = status === 'written';
    const can = (status === 'proposed' || written) && !busy;
    const text = h('button', { type: 'button', class: 'sx-crew-text', disabled: !can, attrs: { title: can ? sxT("2ZX4usD-ssmx2Ld9") : null }, on: { click: () => onEdit(item) } }, written ? icon('check', 15) : null, h('span', null, words(item)));
    const end = written ? link$1(busy ? sxT("WuGfVlAm") : sxT("FkzIq4"), () => undoSupplement(item.id), busy)
        : status === 'proposed' ? link$1(busy ? sxT("WuGOSPAm") : sxT("BBKxzdSP"), () => writeSupplement(item.id), busy)
            : foesOf(item).some(one => one.status === 'written') ? h('small', { text: sxT("5nOJJ_T-6nnwK6BZ") })
                : link$1(sxT("1geYMjJXkcf"), () => {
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
    const card = h('div', { class: 'sx-as-card sx-crew', dataset: { hue: crew.hue } }, h('div', { class: 'sx-crew-top' }, dressedRabbit(crew.prop), h('div', null, h('b', { text: crew.name }), crew.idea ? h('small', { text: crew.idea }) : null)), items.map(item => editor(item) || lineOf$1(item, onEdit)));
    if (waiting.length > 1)
        card.append(h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: working ? sxT("WuGOSPAm") : (sxT("prS5EvqZ8xKIjF_Il0-KWy") + String(waiting.length) + sxT("IhVnV3yH")), disabled: working, on: { click: () => writeRun(crew.run) } }));
    else if (!waiting.length && items.filter(item => item.status === 'written').length > 1)
        card.append(h('button', { type: 'button', class: 'sx-btn', text: working ? sxT("AeQ4MiqIOQ4") : sxT("em_zuuNlXVKsUQ2l"), disabled: working, on: { click: () => undoRun(crew.run) } }));
    return card;
}
const LOST = sxT("0EZclfWNeKYWM-fXYNIoXTlzbIjBRnPmKH3u5wv3ho-0cTqFklQ_C1Nga6zVdIY-VNv-p4");
const LATER = sxT("78ItVvKEuQgRm-r4XQp0Oak29NJIeeGKOC9YckS_H8neUgZkgDjPtKF5C91Mh1DPmKw");
const areaOf = target => (target.kind === 'desc' || target.kind === 'own' ? 'persona' : target.kind === 'floor' ? 'floor' : 'card');
const keyOf$1 = target => JSON.stringify([target.kind, target.uid ?? target.field ?? target.at ?? '', target.book || '']);
async function open$2(target) {
    if (target.kind === 'floor')
        return openFloor(target.at);
    if (target.kind === 'desc')
        return { text: String((await currentPersona())?.description || ''), save: writeCurrentDescription };
    if (target.kind === 'own') {
        const book = (await currentPersona())?.lorebook || '';
        const data = book ? await loadRawWorldBook(book) : null;
        const entry = data?.entries?.[target.uid];
        if (!entry)
            throw new Error(sxT("xb3E9l6DSU8wps3ac_u3vjT8O-FUgQUJwu0erAv9O3MYvJvvQalgK4CK3rI"));
        const text = plainLines(entry.content);
        return { text, async save(next) {
                const keys = freshKeys(entry, { before: text, after: next, skip: speakerNames() });
                if (keys)
                    entry.key = keys;
                entry.content = next;
                await saveWorldBook(book, data);
            } };
    }
    await sameCard(target);
    const part = await readCardPart(target);
    return { text: part.text, save: next => writeCardPart(target, part, next) };
}
function within(text, from, change) {
    if (from > 0 && from < text.length) {
        const head = text.slice(0, from);
        const tail = change(text.slice(from));
        if (tail)
            return { ...tail, steps: tail.steps.map(step => head + step) };
    }
    return change(text);
}
async function plan(changes, make) {
    const groups = new Map();
    for (const change of changes) {
        const key = keyOf$1(change.target);
        if (!groups.has(key))
            groups.set(key, { target: change.target, changes: [] });
        groups.get(key).changes.push(change);
    }
    const ready = [];
    for (const { target, changes: list } of groups.values()) {
        const now = await open$2(target);
        const texts = make(now.text, list);
        if (now.can && !now.can(texts))
            throw new Error(LOST);
        ready.push({ target, before: now.text, texts });
    }
    return ready;
}
async function store(ready) {
    const saved = [];
    try {
        for (const one of ready) {
            const now = await open$2(one.target);
            if (now.text !== one.before)
                throw new Error(LOST);
            saved.push(one);
            await now.save(one.texts.at(-1) ?? one.before, one.texts);
        }
    }
    catch (error) {
        for (const one of saved.reverse()) {
            try {
                const now = await open$2(one.target);
                if (now.text === one.texts.at(-1))
                    await now.save(one.before, [...one.texts.slice(0, -1).reverse(), one.before]);
            }
            catch { }
        }
        throw error;
    }
}
function writeAll(core, changes, { dry = false } = {}) {
    return bookTask(async () => {
        let said = { was: '', now: '' };
        const ready = await plan(changes, (before, list) => {
            const texts = [];
            let text = before;
            let mine = null;
            for (const { target, edit, main } of list) {
                const done = within(text, target.from || 0, piece => {
                    if (main)
                        return core.writeCharEdit(piece, edit);
                    const next = core.writeFollow(piece, edit);
                    return next === null ? null : { steps: [next] };
                });
                if (!done)
                    throw new Error(LOST);
                if (main) {
                    said = { was: done.was, now: done.now };
                    mine = edit;
                }
                texts.push(...done.steps);
                text = texts.at(-1);
            }
            if (mine)
                said.now = core.saidNow(text, mine) || said.now;
            return texts;
        });
        if (!dry)
            await store(ready);
        return { ...said, undo: ready.map(({ target, before, texts }) => ({ target, steps: texts.map((text, at) => smallUndo(undoRecord$1(at ? texts[at - 1] : before, text))) })) };
    });
}
function undoAll(undo) {
    return bookTask(async () => {
        const ready = await plan(undo.map(one => ({ target: one.target, steps: one.steps })), (before, list) => {
            const texts = [];
            for (const { steps } of list)
                for (const step of [...steps].reverse()) {
                    const text = revertIn(texts.at(-1) ?? before, step);
                    if (text === null)
                        throw new Error(LATER);
                    texts.push(text);
                }
            return texts;
        });
        await store(ready);
    });
}
const isCard = (connection, cardId) => connection?.type === 'character' && (cardId === undefined || connection.id === cardId);
function powerUser() {
    const power = getContext()?.powerUserSettings;
    return power && typeof power === 'object' ? power : null;
}
function linkedCards(personaId) {
    const connections = powerUser()?.persona_descriptions?.[personaId]?.connections;
    return Array.isArray(connections) ? connections.filter(connection => isCard(connection)).map(connection => String(connection.id)) : [];
}
function personasLinkedTo(cardId) {
    const all = powerUser()?.persona_descriptions || {};
    return Object.keys(all).filter(id => Array.isArray(all[id]?.connections) && all[id].connections.some(connection => isCard(connection, cardId)));
}
async function announce$1(ids) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.PERSONA_UPDATED;
    for (const id of ids)
        if (type)
            try {
                await ctx.eventSource?.emit?.(type, id);
            }
            catch { }
    try {
        (await loadPersonasModule())?.updatePersonaConnectionsAvatarList?.();
    }
    catch { }
}
async function setLinkedCards(personaId, cardIds) {
    const power = powerUser();
    if (!power?.personas || !(personaId in power.personas))
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    power.persona_descriptions ||= {};
    const descriptor = power.persona_descriptions[personaId] ||= { description: '', position: 0, depth: 2, role: 0, lorebook: '', title: '' };
    const want = [...new Set(cardIds.map(String).filter(Boolean))];
    const before = linkedCards(personaId);
    const added = want.filter(id => !before.includes(id));
    const removed = before.filter(id => !want.includes(id));
    if (!added.length && !removed.length)
        return { added, removed, taken: [] };
    const others = (Array.isArray(descriptor.connections) ? descriptor.connections : []).filter(connection => !isCard(connection));
    descriptor.connections = [...others, ...want.map(id => ({ type: 'character', id }))];
    const taken = [];
    const touched = new Set([personaId]);
    if (!power.persona_allow_multi_connections) {
        for (const [otherId, other] of Object.entries(power.persona_descriptions)) {
            if (otherId === personaId || !Array.isArray(other?.connections))
                continue;
            for (const card of added) {
                if (!other.connections.some(connection => isCard(connection, card)))
                    continue;
                other.connections = other.connections.filter(connection => !isCard(connection, card));
                taken.push({ card, from: String(power.personas?.[otherId] || '') });
                touched.add(otherId);
            }
        }
    }
    const saved = await saveHostSettingsNow();
    await announce$1(touched);
    if (!saved)
        throw new Error(sxT("7eYmTZyHRCGvCmqKPIGM_Dgk0LzqsrGeIBEob1W3KAbITKY2bODXqSn_boHod5GXC7bzKnCq6fCcyVOyM7DCIhX3LnVugUYOyJ7fjI"));
    return { added, removed, taken };
}
function linkCard(personaId, cardId) {
    return setLinkedCards(personaId, [...linkedCards(personaId), cardId]);
}
const personaLinks = Object.freeze(Object.defineProperty({
    __proto__: null,
    linkCard,
    linkedCards,
    personasLinkedTo,
    setLinkedCards
}, Symbol.toStringTag, { value: 'Module' }));
const UNSET = 'unset';
const RELATIONS = Object.freeze([
    [UNSET, sxT("1BtWBVVfM9DPX-5rOyylOSpuXYw")], ['stranger', sxT("Zodl1B_i")], ['acquaintance', sxT("xvXjJVg9j5uxO4")], ['friend', sxT("sQqj4w")], ['colleague', sxT("1Z_d5s9zPyn2E6ezNX3NYF-G")], ['classmate', sxT("PZA8Tw")],
    ['family', sxT("nhy7P4")], ['partner', sxT("LQC7P4")], ['spouse', sxT("Xq2YBfFSBqz4uJ6Cs2G")], ['former', sxT("lHbrP4")], ['rival', sxT("SH1jv4")], ['custom', sxT("lJCvdKbd_57")],
]);
const MAX_TARGETS = 12;
const RELATION_KEYS = new Set(RELATIONS.map(([key]) => key));
function getRelations(cardKey) {
    const settings = getSettings();
    if (!settings.relationships || typeof settings.relationships !== 'object')
        settings.relationships = {};
    const bag = settings.relationships[cardKey] ||= { includeNpcs: false, rows: [] };
    if (!Array.isArray(bag.rows))
        bag.rows = [];
    if (!bag.unsetReady) {
        for (const row of bag.rows)
            if (row.type === 'char' && row.relation === 'stranger' && !row.notes)
                row.relation = UNSET;
        bag.unsetReady = true;
    }
    return bag;
}
function saveRelations() {
    saveDraft('relationships');
}
function ensureCardRow(cardKey, charName) {
    const bag = getRelations(cardKey);
    const own = bag.rows.find(row => row.type === 'char');
    if (own)
        own.name = charName;
    else
        bag.rows.unshift({ type: 'char', name: charName, relation: UNSET, custom: '', notes: '', origin: '' });
    return bag;
}
function ensureMemberRows(cardKey, names) {
    const bag = getRelations(cardKey);
    const old = new Map(bag.rows.filter(row => row.type === 'char').map(row => [row.name, row]));
    const own = names.map(name => old.get(name) || { type: 'char', name, relation: UNSET, custom: '', notes: '', origin: '' });
    bag.rows = [...own, ...bag.rows.filter(row => row.type !== 'char' && !names.includes(row.name))];
    return bag;
}
function addTarget(cardKey, { name, origin = '' }) {
    const bag = getRelations(cardKey);
    const clean = String(name || '').trim().slice(0, 40);
    if (!clean)
        return sxT("RadQJ5_y5ZWj1jXK");
    if (bag.rows.some(row => row.name === clean))
        return (sxT("XOk") + String(clean) + sxT("vB74pGF1FAfjr0ik8VhZO4"));
    if (bag.rows.length >= MAX_TARGETS)
        return (sxT("G6eokPla") + String(MAX_TARGETS) + sxT("27fJGfhyd1aBqw"));
    bag.rows.push({ type: 'npc', name: clean, relation: 'acquaintance', custom: '', notes: '', origin });
    saveRelations();
    return '';
}
function removeTarget(cardKey, name) {
    const bag = getRelations(cardKey);
    bag.rows = bag.rows.filter(row => row.type === 'char' || row.name !== name);
    saveRelations();
}
function countActive(cardKey) {
    return getRelations(cardKey).rows.filter(row => row.relation !== UNSET).length;
}
function toContext(cardKey, sources) {
    if (!cardKey || !sources?.length)
        return {};
    const bag = getRelations(cardKey);
    const cardNames = new Set(sources.filter(source => source.kind === 'character').map(source => source.character?.name || source.name));
    const relationships = [];
    for (const row of bag.rows) {
        if (row.relation === UNSET || !RELATION_KEYS.has(row.relation) || !row.name)
            continue;
        if (row.type === 'char' && !cardNames.has(row.name))
            continue;
        const custom = row.relation === 'custom' ? String(row.custom || '').trim().slice(0, 1000) : '';
        if (row.relation === 'custom' && !custom)
            throw new Error((sxT("XOk") + String(row.name) + sxT("q5un_QEXiWOhNKBSuqepj1NP8rx30DM0oPIZJvWltbmTm4")));
        relationships.push({ targetType: row.type === 'char' ? 'char' : 'npc', targetName: row.name, relation: row.relation, customRelation: custom, notes: String(row.notes || '').trim().slice(0, 2000) });
    }
    if (!relationships.length && !bag.includeNpcs)
        return {};
    return { includeWorldbookNpcs: !!bag.includeNpcs, relationships };
}
function compareVersions(a, b) {
    const parse = value => String(value || '').split('.').map(part => parseInt(part, 10) || 0);
    const [left, right] = [parse(a), parse(b)];
    for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
        const delta = (left[index] || 0) - (right[index] || 0);
        if (delta)
            return delta;
    }
    return 0;
}
const CACHE_KEY = 'totos_update_v1';
const SEEN_KEY = 'totos_seen_version_v1';
function pinnedAt() {
    const pinned = readUi('pinned');
    return pinned?.at === VERSION ? pinned : null;
}
function versionState() {
    const check = readUi('update', CACHE_KEY);
    let seen = readUi('seen', SEEN_KEY);
    if (!seen) {
        writeUi('seen', VERSION);
        seen = VERSION;
    }
    return { available: check?.version === VERSION && !!check.available, updated: compareVersions(VERSION, seen) > 0 };
}
const MAX_SOURCES = 6;
const SOURCE_ENTRIES = 1000;
const MAX_ENTRIES$1 = SOURCE_ENTRIES * (MAX_SOURCES - 1);
const KEEP_MS = 20000;
const kept = new Map();
const KEEP_MOST = 8;
let keptTimer = 0;
let listening = false;
function forget() {
    kept.clear();
    clearTimeout(keptTimer);
}
function watchBooks() {
    if (listening)
        return;
    listening = true;
    const ctx = getContext();
    const type = ctx?.eventTypes?.WORLDINFO_UPDATED;
    if (type)
        try {
            ctx.eventSource?.on?.(type, forget);
        }
        catch { }
}
async function loadBooks(character, { chat = true } = {}) {
    const names = await characterBookNames(character, { chat });
    const key = `${character.avatar}|${chat}|${names.map(item => item.name).join('|')}`;
    if (kept.has(key))
        return kept.get(key);
    watchBooks();
    if (kept.size >= KEEP_MOST)
        kept.clear();
    const reading = readBooks(names);
    kept.set(key, reading);
    try {
        await reading;
    }
    catch (error) {
        if (kept.get(key) === reading)
            kept.delete(key);
        throw error;
    }
    clearTimeout(keptTimer);
    keptTimer = setTimeout(forget, KEEP_MS);
    return reading;
}
async function readBooks(names) {
    const books = [];
    for (const { name, origin } of names) {
        const entries = (await readWorldBook(name))?.filter(entry => !isMachineEntry(entry.title));
        if (entries)
            books.push({ name, origin, entries: entries.slice(0, MAX_ENTRIES$1) });
    }
    return books;
}
function cardNow() {
    const group = currentGroup();
    if (group)
        return { charName: group.name, cardKey: `group:${group.id}`, group: true };
    const avatar = currentCardAvatar();
    if (!avatar)
        return null;
    const ctx = getContext();
    return { charName: String(ctx.characters[ctx.characterId]?.name || '').trim() || sxT("OiHndS257TQ"), cardKey: avatar, group: false };
}
function toEntries(entries, skipped) {
    return entries.filter(entry => !skipped.has(String(entry.uid))).map(entry => ({
        title: entry.title.slice(0, 500),
        content: entry.content,
        keys: entry.keys.slice(0, 100).map(key => key.slice(0, 500)),
        constant: entry.constant,
        enabled: entry.enabled,
    }));
}
function packBooks(books, room, merged) {
    const source = (name, entries) => ({ kind: 'worldbook', name, fileName: name, entries, warnings: [] });
    if (books.length <= room && books.every(book => book.entries.length <= SOURCE_ENTRIES))
        return books.map(book => source(book.name, book.entries));
    const all = books.flatMap(book => book.entries).filter(entry => entry.enabled);
    const out = [];
    for (let at = 0; at < all.length && out.length < room; at += SOURCE_ENTRIES)
        out.push(source(out.length ? ("" + String(merged) + sxT("T67") + String(out.length + 1) + sxT("Tz7")) : merged, all.slice(at, at + SOURCE_ENTRIES)));
    return out;
}
async function readCurrentReferences() {
    const empty = reason => ({ available: false, reason, charName: '', cardKey: '', books: [], sources: [] });
    if (inGroupChat())
        return (await import("./groupCard.js?v=0.85.0")).readGroupReferences(empty);
    const character = await currentCharacter();
    if (!character)
        return empty(sxT("sDo7V9qe8DRoeIqwq-w2vdDl"));
    const reference = getSettings().reference;
    const skippedBooks = Array.isArray(reference.skippedBooks) ? reference.skippedBooks : [];
    const fields = characterFields(character);
    const charName = fields.name || sxT("OiHndS257TQ");
    const sources = [{ kind: 'character', name: charName, fileName: String(character.avatar || charName), entries: [], warnings: [], character: fields }];
    const books = [];
    const wanted = [];
    for (const book of await loadBooks(character)) {
        const live = book.entries.filter(entry => entry.enabled);
        const skipped = new Set(skippedEntriesOf(book.name));
        const used = !skippedBooks.includes(book.name);
        const usedCount = live.filter(entry => !skipped.has(String(entry.uid))).length;
        books.push({ name: book.name, origin: book.origin, count: live.length, usedCount, used, entries: live.map(entry => ({ uid: String(entry.uid), title: entry.title, constant: entry.constant })) });
        if (used && usedCount)
            wanted.push({ name: book.name, entries: toEntries(book.entries, skipped) });
    }
    sources.push(...packBooks(wanted, MAX_SOURCES - sources.length, ("" + String(charName) + sxT("9GB2n1tXqBk"))));
    return { available: true, reason: '', charName, cardKey: String(character.avatar || charName), books, sources };
}
async function readCurrentBooks() {
    if (inGroupChat())
        return { available: false, reason: sxT("AYzJrc2pVIXgdagsFG72yeOdxsmf9acNRhs0e7D5efi20B45IhT2Kuo8XQhlBbUi"), card: null, books: [] };
    const character = await currentCharacter();
    if (!character)
        return { available: false, reason: sxT("sDo7V9qe8DRoeIqwq-w2vdDl"), card: null, books: [] };
    const fields = characterFields(character);
    const name = fields.name || sxT("OiHndS257TQ");
    const text = [fields.description, fields.personality, fields.scenario].map(part => part.trim()).filter(Boolean).join('\n\n').replace(/\{\{char\}\}/gi, name);
    return { available: true, reason: '', card: { name, avatar: String(character.avatar || name), text }, books: (await loadBooks(character)).map(book => ({ name: book.name, entries: book.entries })) };
}
function skippedEntriesOf(bookName) {
    const map = getSettings().reference.skippedEntries;
    const list = map && typeof map === 'object' ? map[bookName] : null;
    return Array.isArray(list) ? list.map(String) : [];
}
const PAGE = 10;
const SWIPE = 48;
const greetingBody = item => (item.title ? item.text.split('\n').filter(line => line.trim()).slice(1).join('\n') : item.text).trim();
const body = greetingBody;
const oneLine = item => `${item.title ? `${item.title} · ` : ''}${body(item).replace(/\s+/g, ' ').slice(0, 80)}`;
function onSwipe(target, run) {
    let start = null;
    target.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'mouse')
            start = { x: event.clientX, y: event.clientY };
    });
    target.addEventListener('pointercancel', () => { start = null; });
    target.addEventListener('pointerup', event => {
        if (!start)
            return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        start = null;
        if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5)
            run(dx < 0 ? 1 : -1);
    });
}
function greetingPicker({ list, index = null, current = null, onChange = () => { }, onMode = () => { } }) {
    let pos = Math.max(0, list.findIndex(item => item.index === index));
    let mode = 'read';
    let group = Math.floor(pos / PAGE);
    const node = h('div', { class: 'sx-op-pick' });
    const using = item => (item.index === current ? h('span', { class: 'sx-op-tag', text: sxT("yFiIZgDR") }) : null);
    function go(next) {
        pos = (next + list.length) % list.length;
        group = Math.floor(pos / PAGE);
        setMode('read');
        onChange(list[pos].index);
    }
    function setMode(next) {
        mode = next;
        paint();
        onMode(mode);
    }
    function readView() {
        const item = list[pos];
        const many = list.length > 1;
        const arrow = (name, label, step) => {
            const button = h('button', { type: 'button', class: 'sx-op-arrow', disabled: !many, attrs: { 'aria-label': label } }, icon(name, 18));
            button.addEventListener('click', () => go(pos + step));
            return button;
        };
        const text = h('p', { class: 'sx-op-text', text: body(item) || item.text });
        if (many)
            onSwipe(text, step => go(pos + step));
        return [
            h('div', { class: 'sx-op-nav' }, arrow('back', sxT("e5BQE1o1"), -1), h('div', { class: 'sx-op-count' }, h('small', { text: (sxT("Ap2uaI") + String(pos + 1) + sxT("27fCZq_He_Ifzw") + String(list.length) + sxT("v_cczw")) }, using(item)), item.title ? h('b', { text: item.title }) : null), arrow('right', sxT("e-BQE1o1"), 1)),
            text,
        ];
    }
    function listView() {
        const groups = Math.ceil(list.length / PAGE);
        const back = h('button', { type: 'button', class: 'sx-op-back' }, icon('back', 16), sxT("1h7r4w"));
        back.addEventListener('click', () => setMode('read'));
        const chips = groups > 1 ? h('div', { class: 'sx-op-groups' }, Array.from({ length: groups }, (_, at) => {
            const chip = h('button', { type: 'button', class: 'sx-op-chip', text: `${at * PAGE + 1}–${Math.min(list.length, (at + 1) * PAGE)}`, attrs: { 'aria-pressed': String(at === group) } });
            chip.addEventListener('click', () => { group = at; paint(); });
            return chip;
        })) : null;
        const rows = list.slice(group * PAGE, group * PAGE + PAGE).map((item, offset) => {
            const at = group * PAGE + offset;
            const row = h('button', { type: 'button', class: 'sx-op-row', attrs: { 'aria-current': at === pos ? 'true' : null } }, h('small', { text: (sxT("Ap2uaI") + String(at + 1) + sxT("v_cczw")) }, using(item)), h('span', { text: oneLine(item) }));
            row.addEventListener('click', () => go(at));
            return row;
        });
        const turn = (text, step) => {
            const button = h('button', { type: 'button', class: 'sx-btn', text, disabled: group + step < 0 || group + step >= groups });
            button.addEventListener('click', () => { group += step; paint(); });
            return button;
        };
        return [
            h('div', { class: 'sx-op-listhead' }, back, h('b', { text: sxT("ujX4u4usUHA8y2_V") }), h('small', { text: (sxT("8HiuaI") + String(list.length) + sxT("v_cczw")) })),
            chips,
            h('div', { class: 'sx-op-rows' }, rows),
            groups > 1 ? h('div', { class: 'sx-op-pager' }, turn(sxT("mLfxZPYp0_nFaI"), -1), turn(sxT("pRE2-jZv_H9Drw"), 1)) : null,
        ];
    }
    function paint() {
        node.dataset.mode = mode;
        node.replaceChildren(...(mode === 'read' ? readView() : listView()).filter(Boolean));
        const chip = node.querySelector('.sx-op-chip[aria-pressed="true"]');
        if (chip)
            chip.parentElement.scrollLeft = Math.max(0, chip.offsetLeft - chip.parentElement.offsetLeft - 24);
    }
    paint();
    return {
        node,
        index: () => list[pos].index,
        setCurrent(index) { current = index; paint(); },
        showList: () => { group = Math.floor(pos / PAGE); setMode('list'); },
        random() {
            if (list.length < 2)
                return;
            let next = pos;
            while (next === pos)
                next = Math.floor(Math.random() * list.length);
            go(next);
        },
    };
}
function pickerTools(picker, info, onUsed = () => { }) {
    const many = info.list.length > 1;
    const list = h('button', { type: 'button', class: 'sx-btn', text: sxT("5JPHXw"), disabled: !many });
    list.addEventListener('click', () => picker.showList());
    const dice = h('button', { type: 'button', class: 'sx-btn', disabled: !many }, icon('dice', 18), sxT("0Lvhngpk4UC"));
    dice.addEventListener('click', () => picker.random());
    const use = info.fresh ? h('button', { type: 'button', class: 'sx-btn sx-op-use' }) : null;
    function refresh() {
        if (!use)
            return;
        const using = picker.index() === info.current;
        use.disabled = using;
        use.replaceChildren(icon('check', 16), using ? sxT("yFiIZgDR") : sxT("WCROzMo1"));
        use.title = using ? sxT("BO8r847-1yz1y-nH3-EZgq6AVrXo-I") : sxT("l39ZNsY5RqZ5Qbw_RY1m3is6ZetV_Khr");
    }
    use?.addEventListener('click', async () => {
        const index = picker.index();
        use.disabled = true;
        try {
            if (await switchGreeting(index)) {
                info.current = index;
                picker.setCurrent(index);
                onUsed(index);
            }
            else
                globalThis.toastr?.warning?.(sxT("mmWNt9BzTqUqtYuCeU-Tn8E-OVJyzaHBS3b168sOGjCTm4"), sxT("wHEst4"));
        }
        catch (error) {
            globalThis.toastr?.error?.(errorText(error), sxT("wHEst4"));
        }
        refresh();
    });
    refresh();
    return { node: h('div', { class: 'sx-op-tools' }, list, dice, use), refresh };
}
const FOLLOW_FIELDS = Object.freeze(['wealthMode', 'healthMode', 'nonHumanMode']);
function setOpening(on, { index = null, char = '', chatAt = null } = {}) {
    const settings = getSettings();
    const opening = settings.opening;
    const modes = settings.modes;
    const before = JSON.stringify(opening);
    if (on && !opening.on) {
        opening.saved = Object.fromEntries(FOLLOW_FIELDS.map(key => [key, modes[key]]));
        for (const key of FOLLOW_FIELDS)
            modes[key] = 'scene';
    }
    if (!on && opening.on) {
        for (const key of FOLLOW_FIELDS)
            if (modes[key] === 'scene')
                modes[key] = modeBefore(key);
        opening.saved = null;
    }
    opening.on = !!on;
    if (on)
        Object.assign(opening, { index, char, chatAt });
    if (JSON.stringify(opening) !== before)
        saveDraft('opening', 'modes');
}
function dropScene(input) {
    return input.opening ? input : { ...input, ...Object.fromEntries(FOLLOW_FIELDS.filter(key => input[key] === 'scene').map(key => [key, modeBefore(key)])) };
}
const modeBefore = key => getSettings().opening.saved?.[key] || DEFAULT_MODES[key];
async function turnOpeningOn() {
    const info = await readGreetings();
    const settings = getSettings();
    settings.reference.enabled = true;
    saveDraft('reference');
    setOpening(true, { index: info?.current ?? info?.list[0]?.index ?? null, char: info?.avatar || '', chatAt: info?.current ?? null });
}
function chosenFrom(info, settings) {
    const opening = settings.opening;
    const mine = opening.char === info.avatar && (opening.chatAt ?? null) === (info.current ?? null)
        ? info.list.find(item => item.index === opening.index) : null;
    return mine || info.list.find(item => item.index === info.current) || info.list[0] || null;
}
async function panelOpening() {
    const settings = getSettings();
    if (!settings.opening.on)
        return null;
    const info = await readGreetings();
    const chosen = info ? chosenFrom(info, settings) : null;
    return chosen ? { text: chosen.raw } : null;
}
async function renderOpeningRow(onChange) {
    const settings = getSettings();
    const info = await readGreetings();
    if (!info?.list.length)
        return null;
    const toggle = h('input', { type: 'checkbox', checked: settings.opening.on, attrs: { 'aria-label': sxT("koI1fylUnUEqn4") } });
    toggle.addEventListener('change', () => {
        const chosen = chosenFrom(info, settings);
        setOpening(toggle.checked, { index: chosen?.index ?? null, char: info.avatar, chatAt: info.current ?? null });
        onChange();
    });
    const head = h('label', { class: 'sx-op-switch' }, h('span', { class: 'sx-op-switch-text' }, h('span', { text: sxT("koI1fylUnUEqn4") }), h('small', { text: (sxT("0gQH1f1si35h2v3fxFu8V5f0d1m6jlbwx_lIJf4iSqAiZo5O2wPByy") + String(info.list.length) + sxT("v_cczw")) })), h('span', { class: 'sx-switch' }, toggle, h('span')));
    if (!settings.opening.on)
        return h('div', { class: 'sx-op-panel' }, head);
    const remember = index => setOpening(true, { index, char: info.avatar, chatAt: info.current ?? null });
    let tools = null;
    const picker = greetingPicker({ list: info.list, index: chosenFrom(info, settings)?.index, current: info.current,
        onChange: index => { remember(index); tools?.refresh(); } });
    tools = pickerTools(picker, info, remember);
    remember(picker.index());
    return h('div', { class: 'sx-op-panel' }, head, picker.node, tools.node, h('small', { class: 'sx-op-follow', text: sxT("iycseTaYtPZeNTNNFHsxskNlZxQ1fm_HV04qXqRLmVYKlX794U4Q5mCVQOOMgac_j2LwiDqP3rJ2tLrHRUNAgEGkukQQLIexvIiVQjsdwJ5Fe6pvC0Bu0TipiJz9hfCvG67dypKe9n292wiRumpo1UB4sTC-405CfplfK4") }));
}
const panelRow$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    FOLLOW_FIELDS,
    dropScene,
    modeBefore,
    panelOpening,
    renderOpeningRow,
    setOpening,
    turnOpeningOn
}, Symbol.toStringTag, { value: 'Module' }));
const TARGET_LABEL = sxT("BBKOKjO8");
const TARGET_OPTIONS = Object.freeze([['user', sxT("FdFLfWyzwIniTfBZg-uWABJ8")], ['char', sxT("GBFzfWIzwIniTIqwq-w2vdJ8")], ['npc', sxT("MS2vfNoVM9VIvh5EEfOdOyq0XYw")]]);
const isCharMode = modes => modes?.targetMode === 'char';
const isNpcMode = modes => modes?.targetMode === 'npc';
const momaLabel = modes => (isCharMode(modes) ? sxT("EY4rfWGzL4G1EiXJbPJ2T_Xk") : sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"));
const npcInput = count => ({ target: 'npc', count, greeting: false, opening: null, relationshipContext: {} });
function targetInput(modes) {
    if (isNpcMode(modes))
        return npcInput(modes.npcCount);
    return isCharMode(modes) ? { target: 'char', greeting: modes.charGreeting !== false, opening: null } : {};
}
const symbolKey = modes => (isNpcMode(modes) ? 'npcSymbol' : 'symbol');
const listeners$3 = new Set();
function watchTarget(fn) {
    listeners$3.add(fn);
    return () => listeners$3.delete(fn);
}
function notifyTarget(from = '') {
    for (const fn of [...listeners$3]) {
        try {
            fn(from);
        }
        catch { }
    }
}
function targetOfJob(job) {
    if (job?.target === 'npc')
        return npcInput(job.count);
    return job?.target === 'char' ? { target: 'char', greeting: !!job.greeting, opening: null } : { target: 'user', greeting: false };
}
const target = Object.freeze(Object.defineProperty({
    __proto__: null,
    TARGET_LABEL,
    TARGET_OPTIONS,
    isCharMode,
    isNpcMode,
    momaLabel,
    notifyTarget,
    symbolKey,
    targetInput,
    targetOfJob,
    watchTarget
}, Symbol.toStringTag, { value: 'Module' }));
async function loreCandidates(keep = () => true) {
    const info = await readCurrentBooks();
    if (!info.available)
        return { available: false, reason: info.reason, list: [] };
    const list = info.card?.text ? [{ name: info.card.name, book: '', uid: '', card: info.card.avatar, likely: true }] : [];
    for (const book of info.books) {
        const seen = new Set();
        for (const entry of book.entries) {
            const name = cleanName(entry.title);
            if (entry.enabled === false || !name || seen.has(name) || !String(entry.content || '').trim() || !keep(entry.content))
                continue;
            seen.add(name);
            list.push({ name, book: book.name, uid: String(entry.uid), likely: looksLikePerson(entry), hits: personHits(entry), ...(name === info.card?.name ? { same: true } : {}) });
        }
    }
    if (!list.length)
        return { available: false, reason: sxT("hDB26SUT6ni37vPHhj3Veu9_7m4ds8YdJOdCB-MMKz-Fx2kG"), list };
    return { available: true, reason: '', list };
}
async function loreText({ book, uid, card = '' }) {
    const info = await readCurrentBooks();
    if (card) {
        if (info.card?.avatar === card && info.card.text)
            return info.card.text;
        throw new Error(info.available ? sxT("1HMkIbNVYM3s3gJGv_aI-Rblpu6Q2688ZLfw7AszPpqev1vGd8v") : info.reason);
    }
    const entry = info.books.find(item => item.name === book)?.entries.find(item => String(item.uid) === String(uid));
    const text = String(entry?.content || '').trim();
    if (!text)
        throw new Error(info.available ? (sxT("4Y-GgqRkhn4") + String(book) + sxT("1tywQJgbW51wYaCJWEA-CiK0qVf")) : info.reason);
    return text;
}
function pickLorePerson({ list, current = null, onPick, free = false }) {
    openSheet(sxT("ERjttWcHqgqIz5TXj1w"), close => {
        const likely = list.filter(item => item.likely);
        const books = [...new Set(list.map(item => item.book))];
        const state = { query: '', filter: likely.length ? 'likely' : 'all' };
        const search = h('input', { type: 'search', placeholder: sxT("-60rZwNA"), attrs: { 'aria-label': sxT("-60rZwNA") } });
        const filters = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
        const cloud = h('div', { class: 'sx-pick-cloud', attrs: { role: 'group', 'aria-label': sxT("6SJGuAn4DBk") } });
        const isCurrent = item => current && item.book === current.book && item.uid === String(current.uid) && (item.card || '') === (current.card || '') && (!free || item.name === current.name);
        function paint() {
            const options = [['likely', sxT("DiaunK67pF8"), likely.length], ['all', sxT("uZJLyI"), list.length], ...(books.filter(Boolean).length > 1 ? books.filter(Boolean).map(book => [`book:${book}`, book, list.filter(item => item.book === book).length]) : [])];
            replace(filters, options.filter(([key, , count]) => key === 'all' || count > 0).map(([key, label, count]) => h('button', {
                type: 'button', class: 'sx-lib-chip', text: `${label} ${count}`, attrs: { 'aria-pressed': String(state.filter === key) },
                on: { click: () => { state.filter = key; paint(); } },
            })));
            const query = state.query.trim().toLowerCase();
            const shown = list.filter(item => {
                if (query)
                    return item.name.toLowerCase().includes(query);
                if (state.filter === 'likely')
                    return item.likely || isCurrent(item);
                if (state.filter.startsWith('book:'))
                    return item.book === state.filter.slice(5);
                return true;
            });
            const typed = state.query.trim().slice(0, 20);
            if (!shown.length)
                replace(cloud, h('p', { class: 'sx-note', text: sxT("gYVZVstD3AREULbQTmZZO4") }), free && typed ? h('button', { type: 'button', class: 'sx-lib-chip sx-pick', text: (sxT("9BsI1rg9") + String(typed) + sxT("Xqk")), on: { click: () => { close(); onPick({ name: typed, book: '', uid: '' }); } } }) : null);
            else
                fillList(cloud, shown, item => h('button', {
                    type: 'button', class: 'sx-lib-chip sx-pick', attrs: { 'aria-pressed': String(!!isCurrent(item)), title: item.card ? sxT("C1xSB1oP") : item.book },
                    on: { click: () => { close(); onPick(item); } },
                }, isCurrent(item) ? icon('check', 14) : null, h('span', { text: item.name }), item.card ? h('small', { class: 'sx-pick-tag', text: sxT("C1xSB1oP") }) : null));
        }
        let timer = 0;
        search.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => { state.query = search.value; paint(); }, 140);
        });
        paint();
        return [h('label', { class: 'sx-lib-search' }, icon('search', 18), search), filters, cloud, h('p', { class: 'sx-note', text: sxT("IovGBU7mt9EnSiuahmG") })];
    });
}
const NOT_FIT = sxT("9K8L6a_ch6woc7YSuIZQK0Ag7GvSzSJ4XCvEC_1Wbna");
const inside = who => (who.name && who.name !== who.title ? who.name : '');
const SEX = { female: sxT("CgC"), male: sxT("z3f") };
async function playInput(who) {
    if (!who?.uid)
        throw new Error(sxT("WZGmma3Xs9xxcviDU4XnY_Dl"));
    const name = String(who.name || '').trim();
    if (!name)
        throw new Error(sxT("BUujivcyYurA_3JGExZKez6uH90F_4"));
    const text = await loreText(who);
    if (!fitsToPlay(text, inside({ ...who, name })))
        throw new Error(NOT_FIT);
    return { name, text, book: who.book, title: who.title, gender: guessGender(text, inside({ ...who, name })) };
}
function excerpt(text, sex) {
    const flat = text.replace(/[*#>`]+/g, '').replace(/\s*\n\s*/g, ' ').trim();
    const head = flat.length > 90 ? `${flat.slice(0, 90)}…` : flat;
    return sex && !new RegExp(sxT("AcF-hhMYrvzkL1hZmnArXdDWRAltv-I02ev"), "i").test(head) ? `${sex} · ${head}` : head;
}
function whoPicker({ who, onChange }) {
    let now = who?.uid ? { ...who } : null;
    const label = h('b');
    const from = h('small');
    const open = h('button', { type: 'button', class: 'sx-own-pick sx-play-pick', attrs: { 'aria-label': sxT("fzSCj3O8") } }, h('span', null, label, from), icon('right', 18));
    const name = h('input', { class: 'sx-field', maxLength: 40, attrs: { 'aria-label': sxT("d6GUs0UvHbDYNReXtxw") } });
    const said = h('p', { class: 'sx-play-said' });
    const hint = h('small', { class: 'sx-op-follow', text: sxT("Ej0WciDnAdYypzWCsU4fZue8G_GB4wIjcBEZ4Ci_MZbNEGvSqrEzvZwd3rI") });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const more = h('div', { class: 'sx-stack' }, h('label', { class: 'sx-play-name' }, h('span', { text: sxT("PHAnTw") }), name), said, hint);
    let turn = 0;
    async function paint() {
        label.textContent = now ? now.title : sxT("Xia154bkb9ouJvBS6XRpYjln");
        from.textContent = now ? now.book : '';
        more.hidden = !now;
        note.textContent = '';
        if (!now)
            return;
        if (document.activeElement !== name)
            name.value = now.name;
        const mine = ++turn;
        try {
            const text = await loreText(now);
            if (mine !== turn)
                return;
            said.textContent = excerpt(text, SEX[guessGender(text, inside(now))]);
            if (!fitsToPlay(text, inside(now)))
                note.textContent = NOT_FIT;
        }
        catch (error) {
            if (mine === turn) {
                said.textContent = '';
                note.textContent = errorText(error);
            }
        }
    }
    open.addEventListener('click', async () => {
        open.disabled = true;
        note.textContent = '';
        try {
            const found = await loreCandidates(content => fitsToPlay(content));
            const list = found.list.filter(item => !item.card);
            if (!list.length)
                throw new Error(found.available ? sxT("yKO98NL8EZaYrOoBmzjfg1ZBUJQM826Gftv") : found.reason);
            pickLorePerson({ list, current: now, onPick(item) {
                    now = { book: item.book, uid: item.uid, title: item.name, name: item.name };
                    name.value = item.name;
                    onChange({ ...now });
                    paint();
                } });
        }
        catch (error) {
            note.textContent = errorText(error);
        }
        open.disabled = false;
    });
    name.addEventListener('input', () => {
        if (!now)
            return;
        now.name = name.value.trim();
        onChange({ ...now });
    });
    name.addEventListener('change', paint);
    paint();
    return h('div', { class: 'sx-stack sx-play' }, open, note, more);
}
const BUDGET = 96000;
const MAX_ENTRIES = 1000;
const MAX_BOOKS = 5;
const sizeOf = entry => entry.title.length + entry.content.length + entry.keys.join('').length + 80;
async function readCardReferences(avatar, { chat = false, budget = BUDGET, about = '' } = {}) {
    const character = await characterByAvatar(avatar);
    if (!character)
        return null;
    const fields = characterFields(character);
    const charName = fields.name || sxT("yLZvm4");
    const sources = [{ kind: 'character', name: charName, fileName: String(character.avatar || charName), entries: [], warnings: [], character: fields }];
    let room = budget - JSON.stringify(fields).length;
    let dropped = 0;
    const skippedBooks = getSettings().reference.skippedBooks || [];
    for (const { name } of await characterBookNames(character, { chat })) {
        if (skippedBooks.includes(name) || sources.length > MAX_BOOKS)
            continue;
        const skipped = new Set(skippedEntriesOf(name));
        const live = ((await readWorldBook(name)) || []).slice(0, MAX_ENTRIES)
            .filter(entry => entry.enabled && entry.content.trim() && !skipped.has(String(entry.uid)) && !isMachineEntry(entry.title));
        const kept = new Set();
        const rank = item => (about && (item.title.includes(about) || item.content.includes(about)) ? 0 : item.constant ? 1 : 2);
        for (const entry of [0, 1, 2].flatMap(level => live.filter(item => rank(item) === level))) {
            const size = sizeOf(entry);
            if (size > room) {
                dropped += 1;
                continue;
            }
            room -= size;
            kept.add(entry);
        }
        const entries = live.filter(entry => kept.has(entry)).map(entry => ({
            title: entry.title.slice(0, 500), content: entry.content, keys: entry.keys.slice(0, 100).map(key => key.slice(0, 500)), constant: entry.constant, enabled: true,
        }));
        if (entries.length)
            sources.push({ kind: 'worldbook', name, fileName: name, entries, warnings: [] });
    }
    return { charName, cardKey: String(character.avatar || charName), sources, dropped };
}
async function playCard(playAs, { tell = false } = {}) {
    const read = await readCardReferences(playAs.card, { chat: playAs.card === currentCardAvatar(), about: playAs.name });
    if (!read)
        throw new Error(sxT("o0mYVU12rsYfm8OQKs8dhIVUzIg8s50PL-d1onahomMn0mbO9wgfUy"));
    if (tell && read.dropped)
        globalThis.toastr?.info?.((sxT("XOk") + String(read.charName) + sxT("1tK8K-Pp2fusvhxAE4WTSozAtaf") + String(read.dropped) + sxT("k_F7juRRr3O8dEk0Zo6Mv_Bl") + String(playAs.name) + sxT("c5q7wTSyjYt9D3XK")), sxT("wHEst4"));
    return { charReferences: read.sources, relationshipContext: toContext(read.cardKey, read.sources) };
}
async function playFields(who) {
    const { gender, ...play } = await playInput(who);
    const playAs = { ...play, card: currentCardAvatar() };
    return { playAs, ...(await playCard(playAs, { tell: true })), worldMode: 'reference', ...(gender ? { genderMode: gender } : {}) };
}
const source$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    playCard,
    playFields
}, Symbol.toStringTag, { value: 'Module' }));
const playOn = (settings = getSettings()) => settings.play.on && settings.reference.enabled && !isCharMode(settings.modes) && !isNpcMode(settings.modes) && !inGroupChat();
const whoHere = settings => (settings.play.char && settings.play.char === currentCardAvatar() ? settings.play.who : null);
const panelPlay = () => playFields(whoHere(getSettings()));
function renderPlayRow(onChange) {
    const settings = getSettings();
    const toggle = h('input', { type: 'checkbox', checked: settings.play.on, attrs: { 'aria-label': sxT("5TOo-5vSlf_Duy") } });
    toggle.addEventListener('change', () => { settings.play.on = toggle.checked; saveDraft('play'); onChange(); });
    const head = h('label', { class: 'sx-op-switch' }, h('span', { class: 'sx-op-switch-text' }, h('span', { text: sxT("5TOo-5vSlf_Duy") }), h('small', { text: sxT("acSuiB5T4JItwYBxQzDaGIvDst7rTimuX48JKy") })), h('span', { class: 'sx-switch' }, toggle, h('span')));
    if (!settings.play.on)
        return h('div', { class: 'sx-op-panel' }, head);
    return h('div', { class: 'sx-op-panel' }, head, whoPicker({ who: whoHere(settings), onChange(who) { Object.assign(settings.play, { char: currentCardAvatar(), who }); saveDraft('play'); } }), h('small', { class: 'sx-op-follow', text: sxT("39wAW5RnQcV2VvNm0fQNlAsS-fm2H48RAz3tmdw99_uitpn3hVGYZJvd5x4") }));
}
const panelRow = Object.freeze(Object.defineProperty({
    __proto__: null,
    panelPlay,
    playOn,
    renderPlayRow
}, Symbol.toStringTag, { value: 'Module' }));
function bookRow(book, onChange) {
    const settings = getSettings();
    const box = h('input', { type: 'checkbox', checked: book.used });
    box.addEventListener('change', () => {
        const skipped = new Set(settings.reference.skippedBooks);
        if (box.checked)
            skipped.delete(book.name);
        else
            skipped.add(book.name);
        settings.reference.skippedBooks = [...skipped];
        saveDraft('reference');
        onChange();
    });
    const pick = h('button', { type: 'button', class: 'sx-check-more', disabled: !book.used || !book.count, attrs: { 'aria-label': ("" + String(book.name) + sxT("Qeypr0H1vaV9XZdeIyy")) } }, h('span', { text: book.usedCount === book.count ? ("" + String(book.count) + sxT("v_cczw")) : ("" + String(book.usedCount) + " / " + String(book.count) + sxT("v_cczw")) }), icon('right', 14));
    pick.addEventListener('click', async () => {
        const { openEntryPicker } = await import("./entryPicker.js?v=0.85.0");
        openEntryPicker(book, onChange);
    });
    return h('div', { class: 'sx-check' }, h('label', null, box, h('span', { text: book.name })), pick);
}
function renderReferenceCard(onLoaded) {
    const settings = getSettings();
    const card = h('div', { class: 'sx-card' });
    let alive = true;
    const mine = h('div', { style: { display: 'contents' } });
    const retarget = () => { mine.hidden = isCharMode(settings.modes) || isNpcMode(settings.modes); };
    const switchOf = (on, label = sxT("ftAXFML_-ZkyPoqX")) => {
        const toggle = h('input', { type: 'checkbox', checked: on, attrs: { 'aria-label': label } });
        toggle.addEventListener('change', () => { settings.reference.enabled = toggle.checked; saveDraft('reference'); paint(); });
        return h('span', { class: 'sx-switch' }, toggle, h('span'));
    };
    function paintNow() {
        const now = cardNow();
        if (!now)
            return;
        const title = now.group ? sxT("4hI0vnTTs9xDWRpQU4TqStm3") : sxT("ftAXFML_-ZkyPoqX");
        card.replaceChildren(h('label', { class: 'sx-ref' }, h('span', { class: 'sx-ref-avatar', text: now.group ? sxT("nb7") : now.charName.slice(0, 1), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-ref-text' }, h('span', { text: title }), h('small', { text: settings.reference.enabled ? ("" + String(now.charName) + sxT("kiKHfvuVp6gQNsa6g6AT8mK0QDf")) : now.charName })), switchOf(settings.reference.enabled, title)));
    }
    let turn = 0;
    async function paint() {
        const round = ++turn;
        let info;
        try {
            info = await readCurrentReferences();
        }
        catch (error) {
            const line = card.querySelector('.sx-ref-text small');
            if (alive && round === turn && line)
                line.textContent = (sxT("Np__1WtXAC4TXAp_Ir5MWy") + String(errorText(error)));
            return;
        }
        if (!alive || round !== turn)
            return;
        onLoaded(info);
        if (!info.available) {
            card.replaceChildren(h('div', { class: 'sx-ref' }, h('span', { class: 'sx-ref-avatar', text: sxT("mSC"), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-ref-text' }, h('span', { text: sxT("ftAXFML_-ZkyPoqX") }), h('small', { text: info.reason }))));
            return;
        }
        if (info.group) {
            const { groupRows } = await import("./groupCard.js?v=0.85.0");
            if (alive && round === turn)
                replace(card, groupRows(info, paint));
            return;
        }
        const on = settings.reference.enabled;
        const usedBooks = info.books.filter(book => book.used).length;
        const summary = info.books.length ? (sxT("72LdvGh9nHtlcZSLg6AT8mK0taf") + String(usedBooks) + sxT("v_uozw")) : sxT("C1xSB1oP");
        replace(card, h('label', { class: 'sx-ref' }, h('span', { class: 'sx-ref-avatar', text: info.charName.slice(0, 1) || sxT("mSC"), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-ref-text' }, h('span', { text: sxT("ftAXFML_-ZkyPoqX") }), h('small', { text: on ? `${info.charName} · ${summary}` : info.charName })), switchOf(on)), on && info.books.map(book => bookRow(book, paint)));
        if (on) {
            const row = await renderOpeningRow(paint);
            if (!alive || round !== turn)
                return;
            replace(mine, [row, info.books.some(book => book.count) ? renderPlayRow(paint) : null]);
            retarget();
            card.append(mine);
        }
    }
    const refresh = () => { paintNow(); paint(); };
    refresh();
    return { node: card, retarget, refresh, dispose() { alive = false; } };
}
const TRAIT_HINTS = { abo: sxT("AemA1meL5EpzjPtqppZ10LnjVSG3QkxT"), sentinel: sxT("AemQt7eLiur62ltqppZ10LnjVSG3QkxT"), beast: sxT("76Z6ItInGtNpTdxfQRi-cNr5EWf") };
function specialState() {
    const settings = getSettings();
    const s = settings.special && typeof settings.special === 'object' ? settings.special : (settings.special = {});
    if (typeof s.on !== 'boolean')
        s.on = false;
    if (!SPECIAL_WORLDS[s.type])
        s.type = 'abo';
    if (!s.roles || typeof s.roles !== 'object')
        s.roles = {};
    if (!s.traits || typeof s.traits !== 'object')
        s.traits = {};
    if (!SPECIAL_RULE_SOURCES.some(([key]) => key === s.source))
        s.source = 'common';
    if (typeof s.rulesText !== 'string')
        s.rulesText = '';
    return s;
}
function specialPayload(s = specialState()) {
    if (!s.on)
        return { specialWorld: 'off' };
    return {
        specialWorld: s.type,
        specialRole: s.roles[s.type] || 'random',
        specialTrait: String(s.traits[s.type] || '').trim(),
        specialRules: s.source,
        specialRulesText: s.source === 'own' ? s.rulesText.trim() : '',
    };
}
function specialLabel(s = specialState()) {
    if (!s.on)
        return '';
    const spec = SPECIAL_WORLDS[s.type];
    const role = spec.roles.find(([key]) => key === s.roles[s.type] && key !== 'random');
    return [spec.label, role?.[1]].filter(Boolean).join(' · ');
}
function chips(options, current, label, pick) {
    return h('div', { class: 'sx-opt-chips', attrs: { role: 'radiogroup', 'aria-label': label } }, options.map(([value, text]) => h('button', {
        type: 'button', class: 'sx-opt-chip', text,
        attrs: { role: 'radio', 'aria-checked': value === current ? 'true' : 'false' },
        on: { click: () => pick(value) },
    })));
}
function renderSpecialWorld({ hasCharacter, onChange }) {
    const s = specialState();
    const root = h('div', { class: 'sx-special' });
    function changed() { saveDraft('special'); paint(); onChange(); }
    function sourceOptions() {
        return SPECIAL_RULE_SOURCES.filter(([key]) => (key !== 'reference' || hasCharacter) && (key !== 'common' || s.type !== 'custom'));
    }
    function paint() {
        const toggle = h('input', { type: 'checkbox', checked: s.on, attrs: { 'aria-label': sxT("9x0pR2g33f1B-4") } });
        toggle.addEventListener('change', () => { s.on = toggle.checked; changed(); });
        const head = h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("9x0pR2g33f1B-4") }), h('span', { class: 'sx-switch' }, toggle, h('span')));
        if (!s.on) {
            root.replaceChildren(head);
            return;
        }
        const spec = SPECIAL_WORLDS[s.type];
        const sources = sourceOptions();
        if (!sources.some(([key]) => key === s.source))
            s.source = sources.some(([key]) => key === 'common') ? 'common' : 'own';
        const body = h('div', { class: 'sx-special-body' }, chips(Object.entries(SPECIAL_WORLDS).map(([key, item]) => [key, item.label]), s.type, sxT("9x0pR2g33f1B-4"), value => { s.type = value; changed(); }));
        if (spec.roles.length) {
            body.append(h('div', { class: 'sx-special-label', text: spec.roleLabel }), chips(spec.roles, s.roles[s.type] || 'random', spec.roleLabel, value => { s.roles[s.type] = value; changed(); }));
        }
        if (spec.traitLabel) {
            const trait = h('input', { type: 'text', class: 'sx-field', maxLength: MAX_TRAIT_CHARS, value: s.traits[s.type] || '', placeholder: TRAIT_HINTS[s.type] || '', attrs: { 'aria-label': spec.traitLabel } });
            trait.addEventListener('input', () => { s.traits[s.type] = trait.value; saveDraft('special'); });
            body.append(h('div', { class: 'sx-special-label', text: spec.traitLabel }), trait);
        }
        body.append(h('div', { class: 'sx-special-label', text: sxT("ePk_fHe5u5Q") }), chips(sources, s.source, sxT("ePk_fHe5u5Q"), value => { s.source = value; changed(); }));
        if (s.source === 'own') {
            const rules = h('textarea', { class: 'sx-field', rows: 4, maxLength: MAX_RULES_CHARS, value: s.rulesText, placeholder: sxT("SH1mdyid6nnCPUWi"), attrs: { 'aria-label': sxT("wosWP-mmLDiWUsOsE27") } });
            rules.addEventListener('input', () => { s.rulesText = rules.value; saveDraft('special'); });
            body.append(rules);
        }
        root.replaceChildren(head, body);
    }
    paint();
    return root;
}
const isSolo = modes => normalizeNpcCount(modes?.npcCount) === 1;
function countPicker(modes, onChange, { unit = '', small = false, label = sxT("UZiaP4") } = {}) {
    const { min, max } = NPC_COUNT_RANGE;
    const count = () => normalizeNpcCount(modes.npcCount);
    const isOwn = () => !!modes.npcOwn || !NPC_COUNTS.includes(count());
    const presets = NPC_COUNTS.map(value => h('button', { type: 'button', text: `${value}${unit}` }));
    const custom = h('button', { type: 'button', text: sxT("o1Kppv_A") });
    const input = h('input', {
        type: 'number', class: 'sx-field sx-num',
        attrs: { inputmode: 'numeric', min: String(min), max: String(max), step: '1', 'aria-label': (sxT("MSO7drOki3U") + String(min) + sxT("lE7") + String(max) + sxT("Tz7")) },
    });
    const own = h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: (sxT("MSO7drOki3U") + String(min) + sxT("lE7") + String(max) + sxT("Tz7")) }), input);
    function paint() {
        presets.forEach((button, index) => button.setAttribute('aria-pressed', String(!isOwn() && count() === NPC_COUNTS[index])));
        custom.setAttribute('aria-pressed', String(isOwn()));
        own.hidden = !isOwn();
        input.value = String(count());
    }
    const set = (value, on) => { modes.npcCount = value; modes.npcOwn = on; saveDraft('modes'); paint(); onChange(); };
    presets.forEach((button, index) => button.addEventListener('click', () => set(NPC_COUNTS[index], false)));
    custom.addEventListener('click', () => {
        if (!isOwn())
            set(count(), true);
    });
    input.addEventListener('change', () => {
        const wanted = Math.floor(Number(input.value));
        set(input.value.trim() && Number.isFinite(wanted) ? Math.min(max, Math.max(min, wanted)) : count(), true);
    });
    paint();
    return { seg: h('div', { class: small ? 'sx-seg sx-seg-small' : 'sx-seg', attrs: { role: 'group', 'aria-label': label } }, presets, custom), own };
}
function selectRow(field, modes, onChange, { disabledValues = [], shown = modes[field], note = '' } = {}) {
    const spec = MODE_FIELDS[field];
    const label = fieldLabel(field, modes);
    const scene = getSettings().opening.on && !isCharMode(modes) && !inGroupChat() && FOLLOW_FIELDS.includes(field) ? [['scene', sxT("0LB9F9ORPE8")]] : [];
    const select = h('select', { attrs: { 'aria-label': label } }, [...scene, ...spec.options].map(([value, label]) => h('option', { value, text: label, disabled: disabledValues.includes(value) })));
    select.value = shown === 'scene' && !scene.length ? modeBefore(field) : shown;
    select.addEventListener('change', () => { modes[field] = select.value; saveDraft('modes'); onChange(); });
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label' }, label, note ? h('small', { text: note }) : null), select);
}
function targetRow(modes, onChange) {
    const select = h('select', { attrs: { 'aria-label': TARGET_LABEL } }, TARGET_OPTIONS.map(([value, label]) => h('option', { value, text: label })));
    select.value = isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user';
    select.addEventListener('change', () => { modes.targetMode = select.value; saveDraft('modes'); onChange(); notifyTarget('main'); });
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: TARGET_LABEL }), select);
}
function countRows(modes, onChange) {
    const { seg, own } = countPicker(modes, () => { onChange(); notifyTarget('main'); }, { small: true });
    return [h('div', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("UZiaP4") }), seg), own];
}
function switchRow(label, checked, onToggle) {
    const input = h('input', { type: 'checkbox', checked, attrs: { 'aria-label': label } });
    input.addEventListener('change', () => onToggle(input.checked));
    return h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: label }), h('span', { class: 'sx-switch' }, input, h('span')));
}
function group(title, open, body) {
    const meta = h('span', { class: 'sx-group-meta' });
    const details = h('details', { class: 'sx-card sx-group', open }, h('summary', null, h('span', { class: 'sx-group-title', text: title }), meta, icon('right', 16)), body);
    return { details, meta };
}
function renderModeGroups({ hasCharacter, onTarget }) {
    const settings = getSettings();
    const modes = settings.modes;
    const world = () => worldModeFor(settings, hasCharacter);
    const personaBody = h('div');
    const persona = group(sxT("HYfi8fTE_Af"), true, personaBody);
    const customWorld = h('textarea', {
        class: 'sx-field', rows: 3, value: modes.customWorld || '', maxLength: 12000,
        placeholder: sxT("XfJn1nvoY6HbKckwL8VbPPpq_2JITcgu4sBzeAuO9fKEOp_thIAyrF6n4fmhkskTMD8cW_kPaaIj5qtGsfHafI"),
        attrs: { 'aria-label': sxT("C1s4tVMjC9tDzpikH5v") },
    });
    customWorld.addEventListener('input', () => { modes.customWorld = customWorld.value; saveDraft('modes'); });
    const customGender = h('textarea', {
        class: 'sx-field', rows: 2, value: modes.customGender || '', maxLength: CUSTOM_GENDER_MAX,
        placeholder: CUSTOM_GENDER_HINT, attrs: { 'aria-label': sxT("BitGJAbd3ZVrEP0x") },
    });
    customGender.addEventListener('input', () => { modes.customGender = customGender.value; saveDraft('modes'); paintMeta(); });
    const worldRows = () => [
        selectRow('worldMode', modes, paint, { disabledValues: hasCharacter ? [] : ['reference'], shown: world() }),
        ...(world() === 'custom' ? [h('div', { class: 'sx-row sx-row-block' }, customWorld)] : []),
    ];
    const retarget = () => { paint(); onTarget?.(); };
    function paint() {
        if (isNpcMode(modes)) {
            personaBody.replaceChildren(targetRow(modes, retarget), ...countRows(modes, paintMeta), ...worldRows());
            paintMeta();
            return;
        }
        personaBody.replaceChildren(targetRow(modes, retarget), ...(isCharMode(modes) ? [switchRow(sxT("Om3zEzjCgBN8k4OyVD_74I"), modes.charGreeting !== false, on => { modes.charGreeting = on; saveDraft('modes'); })] : []), selectRow('genderMode', modes, paint), ...(modes.genderMode === 'custom' ? [h('div', { class: 'sx-row sx-row-block' }, customGender)] : []), renderSpecialWorld({ hasCharacter, onChange: paintMeta }), selectRow('healthMode', modes, paint), ...(modes.healthMode === 'tragic'
            ? [switchRow(sxT("ivwQ6dD_IDRZ3LKW7w09MFt3LQyj9y"), modes.traumaMode === 'on', on => { modes.traumaMode = on ? 'on' : 'off'; saveDraft('modes'); })]
            : []), selectRow('adultBodyMode', modes, paint), ...worldRows(), selectRow('wealthMode', modes, paint), selectRow('villainessMode', modes, paint), switchRow(momaLabel(modes), modes.momaMode === 'on', on => { modes.momaMode = on ? 'on' : 'off'; saveDraft('modes'); }));
        if (modes.healthMode !== 'tragic')
            modes.traumaMode = 'off';
        paintMeta();
    }
    function paintMeta() {
        persona.meta.textContent = isNpcMode(modes) ? (sxT("nQXodyGz1N2SR2w-aMMJ64") + String(normalizeNpcCount(modes.npcCount)) + sxT("v_uaP4")) : [isCharMode(modes) ? sxT("SpPIzIlR0d2X3TXq") : '', genderText(modes), specialLabel()].filter(Boolean).join(' · ');
    }
    paint();
    return { nodes: [persona.details] };
}
function outputText() {
    const { modes } = getSettings();
    return [optionText('detailMode', modes.detailMode), lengthText(modes)].join('·');
}
function openOutputSheet(onChange) {
    const { modes } = getSettings();
    const customLength = h('input', {
        type: 'number', class: 'sx-field sx-num', value: String(cleanLength(modes.customLength)),
        attrs: { inputmode: 'numeric', min: String(CUSTOM_LENGTH$1.min), max: String(CUSTOM_LENGTH$1.max), step: '500', 'aria-label': sxT("1KNb9Wl22_bhhI") },
    });
    customLength.addEventListener('change', () => { modes.customLength = cleanLength(customLength.value); customLength.value = String(modes.customLength); saveDraft('modes'); onChange(); });
    const rows = h('div', { class: 'sx-card sx-output-rows' });
    const paint = () => {
        rows.replaceChildren(row('detailMode', sxT("E1IGBkG6M9YVtfTaeyw")), row('outputLengthMode', sxT("gTZBGehSyBq1G4")), ...(modes.outputLengthMode === 'custom' ? [h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("1KNb9Wl22_bhhI") }), customLength)] : []), row('nonHumanMode', sxT("pKFtCx3YcGm2AuNjd0KmJOVZhe2Z4W6GKAv")), row('analysisMode', sxT("FGdCcskX_G292cCLGtIO9FkGmhshKy-VS4nFOCZ802YFxpNx")));
    };
    const changed = () => { paint(); onChange(); };
    const row = (field, note) => selectRow(field, modes, changed, { note });
    paint();
    openSheet(sxT("RlnudYRQkTQ"), () => [rows], { onClose() { customLength.dispatchEvent(new Event('change')); } });
}
function templatePicked() {
    const { id, name } = getSettings().template;
    return id ? { id: String(id), name: String(name || '') || sxT("jNigibECPCC") } : null;
}
const listeners$2 = new Set();
function watchTemplate(fn) {
    listeners$2.add(fn);
    return () => listeners$2.delete(fn);
}
function pickTemplate(item) {
    getSettings().template = { id: item?.id || '', name: item?.name || '' };
    saveDraft('template');
    for (const fn of listeners$2) {
        try {
            fn();
        }
        catch { }
    }
}
function templateNote() {
    const picked = isNpcMode(getSettings().modes) ? null : templatePicked();
    return picked ? (sxT("C8orIyrOhn4") + String(picked.name) + sxT("Xqk")) : '';
}
const tile = (name, open) => {
    const note = h('small');
    const node = h('button', { type: 'button', class: 'sx-duo-tile' }, h('b', { text: name }), note, icon('right', 16));
    node.addEventListener('click', open);
    return { node, set(words, on) { note.textContent = words; node.dataset.on = String(!!on); } };
};
const openList = async () => (await import("./sheet6.js?v=0.85.0").then(n => n.s)).openTemplates();
function duoRow({ output }) {
    const left = tile(sxT("RlnudYRQkTQ"), output.open);
    const right = tile(sxT("jNigibECPCC"), openList);
    const node = h('div', { class: 'sx-duo' }, left.node, right.node);
    function paint() {
        left.set(output.text());
        const picked = templatePicked();
        right.set(picked?.name || sxT("Pe0Lty"), !!picked);
    }
    paint();
    return { node, paint, dispose: watchTemplate(paint) };
}
function templateLine() {
    const note = templateNote();
    if (!note)
        return null;
    const change = h('button', { type: 'button', class: 'sx-as-link', text: sxT("8mm") });
    change.addEventListener('click', openList);
    return h('p', { class: 'sx-tpl-line' }, h('span', { text: ("" + String(note) + sxT("0PU")) }), change);
}
async function collectInput({ forceReference = false, play = true, template = !isNpcMode(getSettings().modes) } = {}) {
    const settings = getSettings();
    let sources = [];
    let relationshipContext = {};
    if (settings.reference.enabled || forceReference) {
        const info = await readCurrentReferences();
        sources = info.sources;
        relationshipContext = toContext(info.cardKey, sources);
    }
    const modes = { ...settings.modes, worldMode: worldModeFor(settings, sources.length > 0) };
    const opening = sources.length && !forceReference ? await panelOpening() : null;
    const input = { symbol: String(settings.symbol || '').trim(), ...modes, ...specialPayload(), charReferences: sources, relationshipContext, opening };
    if (play && !forceReference && sources.length && playOn(settings))
        Object.assign(input, await (await Promise.resolve().then(() => panelRow)).panelPlay());
    if (template && settings.template.id)
        input.template = (await (await import("./store2.js?v=0.85.0")).templateNow()).text;
    return dropScene(input);
}
async function freshInput(options) {
    const settings = getSettings();
    const input = dropScene({ ...(await collectInput(options)), ...targetInput(settings.modes) });
    return isNpcMode(settings.modes) ? { ...input, symbol: String(settings.npcSymbol || '').trim() } : input;
}
const sameTemplate = (kind, job) => kind === 'continue' && !!job.startedAt;
async function nextInput(kind, job) {
    const same = sameTemplate(kind, job);
    const filler = kind === 'continue' ? sxT("zYtT27jescj4VNrvnaEItw") : '';
    if (job.task) {
        const { taskInput } = await import("./taskInput.js?v=0.85.0");
        const { input } = await taskInput(job.task, job.output);
        return { ...input, symbol: filler, previousOutput: job.output };
    }
    const input = await collectInput({ forceReference: !!job.carry, play: false, template: !same && job.target !== 'npc' });
    if (job.carry?.playAs)
        Object.assign(input, await (await Promise.resolve().then(() => source$1)).playCard(job.carry.playAs));
    const symbol = job.revising ? filler : job.carry ? job.carry.symbol : (job.symbol || input.symbol);
    const next = { ...input, ...(job.carry || { opening: null, playAs: null }), ...targetOfJob(job), symbol, previousOutput: job.output, ...(same ? { template: job.template } : {}) };
    if (job.target === 'npc')
        Object.assign(next, { symbol: job.symbol || '', previousOutput: kind === 'continue' ? wholeNpcText(job.output) : job.output });
    return dropScene(next);
}
const collectInput$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    collectInput,
    freshInput,
    nextInput,
    sameTemplate
}, Symbol.toStringTag, { value: 'Module' }));
const MAX_INPUT_CHARS = 12000;
const listeners$1 = new Set();
const blank = () => ({
    step: 'source', source: '', who: null, greeting: null, scene: '', extra: '', personaId: '', change: 'adapt', adaptScene: false,
    card: '', last: '', startedAt: 0, quizSince: 0, used: '', usedSay: '', madeId: '', madeOf: '',
});
let state = blank();
const QUIZ_KEEPS = 12 * 60 * 60 * 1000;
const getGuided = () => ({ ...state });
function keep() {
    const settings = getSettings();
    const { madeId, madeOf, ...rest } = state;
    const started = !state.used && (state.step !== 'source' || state.startedAt || state.quizSince);
    if (!started && !settings.steps)
        return;
    settings.steps = started ? rest : null;
    saveDraft('steps');
}
function resumeGuided() {
    const { steps } = getSettings();
    if (!steps || typeof steps !== 'object' || state.step !== 'source' || state.startedAt || state.quizSince)
        return;
    const base = blank();
    state = { ...base, ...Object.fromEntries(Object.keys(base).filter(key => key in steps).map(key => [key, steps[key]])) };
    if (state.quizSince && Date.now() - state.quizSince > QUIZ_KEEPS)
        state = blank();
}
function watchGuided(fn) {
    listeners$1.add(fn);
    return () => listeners$1.delete(fn);
}
function emit$1() {
    const snap = getGuided();
    for (const fn of listeners$1) {
        try {
            fn(snap);
        }
        catch { }
    }
}
function setGuided(patch) {
    Object.assign(state, patch);
    keep();
    emit$1();
}
function resetGuided(patch = {}) {
    state = { ...blank(), ...patch };
    keep();
    emit$1();
}
function sceneGreeting(snap = state) {
    if (snap.last === 'opening')
        return snap.greeting;
    if (snap.last === 'adapt' && snap.scene)
        return snap.greeting;
    return null;
}
const isOurs = (job = getJob()) => !!state.startedAt && job.startedAt === state.startedAt;
function claimQuizJob(job = getJob()) {
    if (!state.quizSince || job.kind !== 'generate' || !job.startedAt || job.startedAt < state.quizSince)
        return false;
    Object.assign(state, { startedAt: job.startedAt, quizSince: 0, last: 'quiz' });
    keep();
    return true;
}
function viewOf(snap = state, job = getJob()) {
    if (snap.used)
        return 'used';
    if (snap.quizSince)
        return 'quiz';
    if (snap.startedAt && job.startedAt === snap.startedAt) {
        if (job.status === 'running')
            return 'writing';
        if (job.status === 'error')
            return 'failed';
        if (job.status === 'idle' || !String(job.output || '').trim())
            return snap.step;
        return 'done';
    }
    return snap.step;
}
function stepNumber(view) {
    if (view === 'source')
        return 1;
    if (['say', 'opening', 'play', 'pick', 'change', 'quiz'].includes(view))
        return 2;
    return 3;
}
const state$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    claimQuizJob,
    getGuided,
    isOurs,
    resetGuided,
    resumeGuided,
    sceneGreeting,
    setGuided,
    stepNumber,
    viewOf,
    watchGuided
}, Symbol.toStringTag, { value: 'Module' }));
const MODES$1 = [['step', sxT("rH-qIRF6qUC")], ['full', sxT("o1KpprJ8")]];
let mode = 'full';
function homeMode() {
    return mode;
}
function setHomeMode(next) {
    mode = next === 'step' ? 'step' : 'full';
}
function resetHomeMode() {
    mode = getGuided().step === 'writing' && getJob().status === 'running' ? 'step' : 'full';
}
function modeSwitch(onChange) {
    const buttons = MODES$1.map(([key, label]) => {
        const button = h('button', { type: 'button', text: label });
        button.addEventListener('click', () => {
            if (homeMode() === key)
                return;
            setHomeMode(key);
            paint();
            onChange(key);
        });
        return { key, button };
    });
    const paint = () => {
        for (const { key, button } of buttons)
            button.setAttribute('aria-pressed', String(homeMode() === key));
    };
    paint();
    return h('div', { class: 'sx-home-mode' }, h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("cFts6XPY9-C9w4") } }, buttons.map(item => item.button)));
}
async function openGuidedFor(persona, { api } = {}) {
    await api?.ready?.();
    setHomeMode('step');
    resetGuided({ step: 'change', source: 'existing', personaId: persona.id, change: 'adapt', card: currentCardAvatar() });
    await api?.go('main');
}
const home = Object.freeze(Object.defineProperty({
    __proto__: null,
    homeMode,
    modeSwitch,
    openGuidedFor,
    resetHomeMode,
    setHomeMode
}, Symbol.toStringTag, { value: 'Module' }));
const TABS$1 = [['main', sxT("XtNdv4")], ['stage', sxT("yt9Wzw")], ['library', sxT("OswWCvOkVTf")], ['history', sxT("T8TmWUSEz5U")]];
const painters = new WeakMap();
function renderNav(api, current, { onVersion } = {}) {
    const version = h('button', { type: 'button', class: 'sx-ver-tag', attrs: { 'aria-label': sxT("GX9cW1P3YF_Ua4") } });
    function paintVersion() {
        const state = versionState();
        const label = state.available ? sxT("PpQaMXJ7xfC") : state.updated ? sxT("k1yk0k5Bl_WjhI") : VERSION;
        version.replaceChildren(...(state.available ? [h('i', { class: 'sx-ver-dot' }), label] : [label]));
        version.dataset.hot = String(state.available || state.updated);
        version.title = state.available ? sxT("2G2bjyr5PsjuT0dn6T0gqj5T") : (sxT("SC_9Vgla") + String(VERSION));
    }
    version.addEventListener('click', async () => {
        const { openUpdateSheet } = await import("./sheet7.js?v=0.85.0");
        openUpdateSheet(() => {
            for (const tag of document.querySelectorAll('.sx-ver-tag'))
                painters.get(tag)?.();
            onVersion?.();
        });
    });
    painters.set(version, paintVersion);
    paintVersion();
    const head = h('header', { class: 'sx-head' }, h('h2', { text: sxT("wHEst4") }), version, h('span', { class: 'sx-head-gap' }), iconButton('shirt', sxT("yEkaQo6L"), async () => (await import("./sheet8.js?v=0.85.0")).openLookSheet()), iconButton('adjust', sxT("HL1wYw"), () => api.go('settings')), iconButton('close', sxT("8YJxKy"), () => api.close()));
    const tabs = h('nav', { class: 'sx-tabs sx-nav', attrs: { 'aria-label': sxT("rhlY2I") } }, TABS$1.map(([key, label]) => h('button', {
        type: 'button',
        text: label,
        class: key === 'stage' ? 'sx-only-narrow' : null,
        attrs: { 'aria-current': key === current ? 'page' : null },
        on: { click: () => (key === 'stage' ? api.showStage() : api.page?.() === key ? api.showSide() : api.go(key)) },
    })));
    return { nodes: [head, tabs], paintVersion };
}
const ARMED = new WeakMap();
function tapTwice(button, armedText, ms = 5000) {
    if (!button)
        return true;
    const armed = ARMED.get(button);
    if (armed) {
        clearTimeout(armed.timer);
        ARMED.delete(button);
        button.textContent = armed.text;
        button.removeAttribute('data-sx-armed');
        return true;
    }
    const text = button.textContent;
    const timer = setTimeout(() => {
        ARMED.delete(button);
        if (button.getAttribute('data-sx-armed') === 'true') {
            button.textContent = text;
            button.removeAttribute('data-sx-armed');
        }
    }, ms);
    ARMED.set(button, { text, timer });
    button.textContent = armedText;
    button.setAttribute('data-sx-armed', 'true');
    return false;
}
function homeRow({ say, cardKey, onRead, onChange }) {
    const read = h('button', { type: 'button', class: 'sx-btn' });
    const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("7p-u9ZBgTcI") });
    const node = h('div', { class: 'sx-two' }, read, clear);
    read.addEventListener('click', async () => {
        say('');
        if (getJob().revising) {
            stopRevising();
            return;
        }
        try {
            const [{ openReadSheet }, { sameSource }] = await Promise.all([import("./sheet9.js?v=0.85.0"), Promise.resolve().then(() => source)]);
            openReadSheet(({ text, source }) => {
                const before = getJob().source;
                if (!loadOutput(text, { revise: true, source })) {
                    say(sxT("D6SxauvwrSA0ZG4zmRIpkI0yJjT6Y_IcPik6hgU3"), 'error');
                    return;
                }
                if (before && !sameSource(before, source)) {
                    getSettings().reviseDraft = '';
                    saveDraft('reviseDraft');
                }
                onRead();
            });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    });
    clear.addEventListener('click', async () => {
        if (getJob().status === 'running') {
            say(sxT("FjqJ5EYVOP41qIIKFilfR7S-_SZaXgLo"), 'error');
            return;
        }
        if (!tapTwice(clear, sxT("5prpO0i-mkcg_WWZ")))
            return;
        const { clearAll, putBack } = await import("./clear.js?v=0.85.0");
        const before = clearAll(cardKey());
        if (!before)
            return;
        const paint = () => { notifyTarget('clear'); onChange(); };
        paint();
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") });
        undo.addEventListener('click', () => {
            if (!tapTwice(undo, sxT("5prpO0i-mk6sUQ2l")))
                return;
            putBack(before);
            paint();
            say(sxT("MjX_aZWV3kF9D3XK"), 'ok');
        });
        say(sxT("MI8nbZc7NWJliMjzeMpKGS6j8gsF_4"), 'ok', undo);
    });
    return {
        node,
        paint(revising, forOthers) {
            read.textContent = revising ? sxT("vt5YVftX9rvV2xqD_9VnrI") : sxT("yEIGBK8mHbVuUH_ebqU");
            read.hidden = !revising && forOthers;
        },
    };
}
async function readPersonaIn(persona) {
    const { text } = await readWholePersona(persona);
    return { text, source: { kind: 'persona', id: persona.id, name: persona.name || sxT("WEHjZbW4"), title: persona.title || '' } };
}
const shortName = text => fieldValue(text, sxT("yYS1qI")).split(new RegExp(sxT("spVatFTVi2gnmoM2-jo-ZTRQVFEbTCLdwLrwe4"), ""))[0].slice(0, 16);
function readEntriesIn(book, entries) {
    const text = entries.map(({ title, content }) => {
        const body = content.trim();
        return entries.length === 1 || body.split('\n').some(line => HEADING.test(line)) ? body : (sxT("zcLPSbkDCn4") + String(title.replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').trim() || sxT("HLy9Tw")) + sxT("4FumaI") + String(body));
    }).join('\n\n');
    const [first] = entries;
    return { text, source: { kind: 'lore', book, uid: entries.length === 1 ? first.uid : null, title: first.title, name: shortName(text) } };
}
function sourceText(source) {
    if (!source)
        return '';
    if (source.kind === 'persona')
        return [source.name, source.title].filter(Boolean).join(' · ');
    return [source.name || source.title, (sxT("4Y-GgqRkhn4") + String(source.book) + sxT("Xqk"))].filter(Boolean).join(' · ');
}
const keyOf = source => (source ? [source.kind, source.id || source.book, source.uid ?? source.title].join('|') : '');
const sameSource = (a, b) => keyOf(a) === keyOf(b);
const source = Object.freeze(Object.defineProperty({
    __proto__: null,
    readEntriesIn,
    readPersonaIn,
    sameSource,
    sourceText
}, Symbol.toStringTag, { value: 'Module' }));
const BANNER_KEY = 'totos_update_banner_v1';
function renderMainPage(api) {
    const settings = getSettings();
    let alive = true;
    let footer = null;
    const body = h('div', { class: 'sx-body' });
    const groupsHost = h('div', { class: 'sx-stack' });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const say = (text, kind = 'error', act = null) => { note.dataset.kind = kind; note.replaceChildren(...(text ? [text] : []), ...(act ? [act] : [])); };
    const relationMeta = h('small');
    const relation = h('button', { type: 'button', class: 'sx-card sx-link-row', hidden: true, on: { click: () => api.go('relationship') } }, h('span', { text: sxT("cQkLuQe-6neOKi0E") }), relationMeta, icon('right', 16));
    const now = cardNow();
    let cardKey = now?.cardKey || '';
    let referenceOn = !!now && settings.reference.enabled;
    const paintRelation = () => {
        relation.hidden = !referenceOn || isNpcMode(settings.modes);
        const active = referenceOn ? countActive(cardKey) : 0;
        relationMeta.textContent = active ? ("" + String(active) + sxT("z-LBnk6F42y")) : '';
    };
    let groupsFor = '';
    function paintGroups(force = false) {
        const key = `${referenceOn}|${settings.opening.on}|${cardKey.startsWith('group:')}`;
        if (!force && key === groupsFor)
            return;
        groupsFor = key;
        groupsHost.replaceChildren(...renderModeGroups({ hasCharacter: referenceOn, onTarget: retarget }).nodes);
    }
    const forOthers = () => isNpcMode(settings.modes) || isCharMode(settings.modes);
    const leaveRevising = (job = getJob()) => {
        if (!job.revising || job.status === 'running' || !forOthers())
            return false;
        stopRevising();
        return true;
    };
    const retarget = () => {
        paintRelation();
        reference.retarget();
        shownMode = null;
        if (!leaveRevising())
            paintFoot();
    };
    const reference = renderReferenceCard(info => {
        referenceOn = info.available && settings.reference.enabled;
        cardKey = info.cardKey;
        paintGroups();
        paintRelation();
        shownMode = null;
        paintFoot();
    });
    paintGroups();
    paintRelation();
    let cardStale = false;
    const onChat = () => {
        if (homeMode() === 'step')
            cardStale = true;
        else
            reference.refresh();
    };
    const ctx = getContext();
    const chatType = ctx?.eventTypes?.CHAT_CHANGED;
    if (chatType)
        try {
            ctx.eventSource?.on?.(chatType, onChat);
        }
        catch { }
    const unwatchTarget = watchTarget(from => {
        if (from === 'main' || !alive)
            return;
        paintGroups(true);
        retarget();
    });
    const row = homeRow({
        say, cardKey: () => cardKey,
        onRead() { paintMode(getJob(), true); symbol.focus(); },
        onChange() { reference.refresh(); paintMode(getJob(), true); paintFoot(); },
    });
    const banner = h('div', { class: 'sx-update-bar', attrs: { role: 'status' } });
    function paintVersion() {
        nav.paintVersion();
        banner.hidden = !versionState().available || readUi('banner', BANNER_KEY) === VERSION;
        paintFooter();
    }
    const nav = renderNav(api, 'main', { onVersion: paintVersion });
    const openUpdates = async () => {
        const { openUpdateSheet } = await import("./sheet7.js?v=0.85.0");
        openUpdateSheet(paintVersion);
    };
    const go = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sdpUV_LK") });
    go.addEventListener('click', openUpdates);
    banner.append(h('span', { text: sxT("iw-w4_Q6nV8GT5ieS1w") }), go, iconButton('close', sxT("zOD3tXfJR8NpEFeXtwI"), () => { writeUi('banner', VERSION); paintVersion(); }));
    paintVersion();
    const checkTimer = setTimeout(async () => {
        try {
            const { checkUpdate } = await import("./check.js?v=0.85.0");
            await checkUpdate();
            paintVersion();
        }
        catch { }
    }, 4000);
    const fullBody = h('div', { class: 'sx-contents' }, reference.node, relation, groupsHost, row.node);
    const stepBody = h('div', { class: 'sx-contents' });
    appendAll(body, [modeSwitch(() => paintHome()), fullBody, stepBody]);
    const duo = duoRow({ output: { text: outputText, open: () => openOutputSheet(() => duo.paint()) } });
    const symbol = h('textarea', { id: 'sx-symbol', rows: window.innerHeight < 620 ? 2 : 3, maxLength: MAX_INPUT_CHARS });
    symbol.addEventListener('input', () => growing(symbol));
    const label = h('label', { class: 'sx-compose-label', htmlFor: 'sx-symbol' });
    const nowLine = h('span', { class: 'sx-now-line' });
    const npc = () => isNpcMode(settings.modes);
    const draftKey = () => (getJob().revising ? 'reviseDraft' : npc() ? 'npcSymbol' : 'symbol');
    symbol.addEventListener('input', () => { settings[draftKey()] = symbol.value; saveDraft(draftKey()); });
    let shownMode = null;
    const byOpening = () => settings.opening.on && settings.reference.enabled && settings.modes.targetMode !== 'char' && !npc();
    function paintMode(job, force = false) {
        const many = npc() && !job.revising;
        const mode = `${job.revising}|${byOpening()}|${playOn(settings)}|${many}|${forOthers()}`;
        if (shownMode === mode && !force)
            return;
        shownMode = mode;
        box.dataset.long = String(job.revising || many);
        label.textContent = job.revising ? sxT("pJLeWxJkLUa") : many ? sxT("21Bn5Tfmljjl7bSZj1w") : sxT("aP8");
        symbol.placeholder = job.revising ? sxT("Is4ymG5PiYgyyF_Klw0I_yomtfKaEnNGKhNvS-DQwB7Tkfe8RRZgXz05") : many ? sxT("yxb2XMOo4ZzPFFCif_ODAwgksYh4Phh7w6aUu8sI8VWyxHvh2qlyW9_0DyqtkXqxhLMaDeq_YUs4LfHUp0vICPEHJfqPXxlY-HQ") : playOn(settings) ? sxT("TVEcxhm4-e1UAS48hG_Zk_7i9fJB0uUB2At8kR29R-2jfZCxMXvCfeDmsECzuI") : byOpening() ? sxT("tjxfVTOIP8LuoMqyHnhhbWGF5xZq0aaNmMS2xWeaLJYVw2jtRZlnT2nUNDhBL63nbbQ") : sxT("AQZHCxmK0mkDNJlSFsSy9d8Tm2p8KePh6GBtYvVTKzfr3-Wi");
        symbol.value = settings[draftKey()] || '';
        autoGrow(symbol);
        nowLine.textContent = job.revising && job.source ? (sxT("6JSv-96xurU") + String(sourceText(job.source))) : '';
        row.paint(job.revising, forOthers());
    }
    const connection = h('button', { type: 'button', class: 'sx-conn', on: { click: () => api.go('connection') } });
    const action = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
    const box = h('div', { class: 'sx-compose-box' }, h('div', { class: 'sx-compose-top' }, label, nowLine), symbol, h('div', { class: 'sx-compose-row' }, connection, action));
    box.addEventListener('click', event => {
        if (event.target === box)
            symbol.focus();
    });
    function paintFoot(job = getJob()) {
        const summary = connectionSummary();
        connection.textContent = summary.ready ? `${summary.label}${summary.model ? ' · ' + summary.model : ''}` : ("" + String(summary.label) + sxT("kiKHfvuVAUQpUrQPzOhIicogGTI"));
        connection.dataset.ready = String(summary.ready);
        duo.node.hidden = isNpcMode(settings.modes);
        duo.paint();
        paintMode(job);
        action.textContent = job.status === 'running' ? sxT("xZcCBw") : job.revising ? sxT("PpJEJ3OkLUa") : sxT("XtNdv4");
    }
    action.addEventListener('click', async () => {
        if (getJob().status === 'running') {
            stopJob();
            return;
        }
        say('');
        leaveRevising();
        const job = getJob();
        const many = npc() && !job.revising;
        if (!symbol.value.trim() && !many && (job.revising || !(byOpening() || playOn(settings)))) {
            say(job.revising ? sxT("23eSSFjChU1VpmKRVrVZO4") : sxT("zsqFkEqCv7OkdEZntopuauDl"));
            symbol.focus();
            return;
        }
        action.disabled = true;
        try {
            const input = await collectInput({ play: !job.revising });
            if (job.revising)
                await startJob('rewrite', { ...input, symbol: '', previousOutput: job.output, rewriteInstruction: symbol.value.trim() });
            else
                await startJob('generate', { ...dropScene({ ...input, ...targetInput(settings.modes) }), ...(many ? { symbol: symbol.value.trim() } : {}) });
            api.showStage();
        }
        catch (error) {
            say(errorText(error));
        }
        finally {
            action.disabled = false;
        }
    });
    let footKey = '';
    const unwatch = watchJob(job => {
        const key = `${job.status}|${job.revising}`;
        if (key === footKey)
            return;
        footKey = key;
        if (!leaveRevising(job))
            paintFoot(job);
    });
    if (!leaveRevising())
        paintFoot();
    const fullFoot = h('div', { class: 'sx-contents sx-compose' }, duo.node, box, note);
    const stepFoot = h('div', { class: 'sx-contents' });
    let guided = null;
    let stepFootUsed = false;
    let loading = 0;
    function paintFooter() {
        if (footer)
            footer.hidden = homeMode() === 'step' && !stepFootUsed && banner.hidden;
    }
    async function paintHome() {
        const step = homeMode() === 'step';
        fullBody.hidden = step;
        fullFoot.hidden = step;
        stepBody.hidden = !step;
        stepFoot.hidden = !step;
        if (!step) {
            loading += 1;
            guided?.dispose();
            guided = null;
            stepBody.replaceChildren();
            stepFoot.replaceChildren();
            stepFootUsed = false;
            if (cardStale) {
                cardStale = false;
                reference.refresh();
            }
            shownMode = null;
            paintFoot();
        }
        paintFooter();
        if (!step || guided)
            return;
        const mine = ++loading;
        const { renderGuided } = await import("./view.js?v=0.85.0");
        if (mine !== loading || !alive)
            return;
        guided = renderGuided(api, { body: stepBody, foot: stepFoot, onFoot: used => { stepFootUsed = used; paintFooter(); } });
    }
    footer = h('footer', { class: 'sx-foot' }, banner, fullFoot, stepFoot);
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, nav.nodes, body, footer);
    paintHome();
    return { node, dispose() {
            alive = false;
            guided?.dispose();
            unwatch();
            unwatchTarget();
            duo.dispose();
            reference.dispose();
            clearTimeout(checkTimer);
            if (chatType)
                try {
                    ctx.eventSource?.removeListener?.(chatType, onChat);
                }
                catch { }
        } };
}
const plain = text => String(text ?? '').replace(/\r\n?/g, '\n');
const RULE = /^(?:-{3,}|\*{3,}|_{3,})$/;
const ITEM = new RegExp(sxT("1ysMtC4eQBe3T6VWUq9ehqgdoInHTxDR28raczgQ7llOiZMrZrNB9IbxK2g4SHkcY1YobCgt43Q"), "");
const SUB = /^(\s*(#{1,6})\s+)\S/;
function lineOf(raw) {
    const to = raw.trimEnd().length;
    if (!to)
        return { kind: 'blank', from: 0, to: 0 };
    const title = raw.match(HEADING)?.[1];
    if (title !== undefined)
        return { kind: 'section', from: 0, to, title };
    const from = raw.length - raw.trimStart().length;
    const item = raw.match(ITEM);
    if (item)
        return { kind: 'item', from: item[1].length, to };
    if (RULE.test(raw.trim()))
        return { kind: 'rule', from, to };
    const sub = raw.match(SUB);
    if (sub)
        return { kind: 'sub', from: sub[1].length, to, level: sub[2].length };
    return { kind: 'text', from, to, indented: from >= 2 };
}
const BOLD$1 = /\*\*([^*\n]+?)\*\*/g;
function pieces(text) {
    const out = [];
    let last = 0;
    for (const match of text.matchAll(BOLD$1)) {
        if (match.index > last)
            out.push({ text: text.slice(last, match.index), bold: false });
        out.push({ text: match[1], bold: true });
        last = match.index + match[0].length;
    }
    if (last < text.length)
        out.push({ text: text.slice(last), bold: false });
    return out;
}
function visibleAt(raw) {
    const { from, to } = lineOf(raw);
    const out = [];
    let at = from;
    for (const piece of pieces(raw.slice(from, to))) {
        if (piece.bold)
            at += 2;
        for (let i = 0; i < piece.text.length; i += 1)
            out.push(at + i);
        at += piece.text.length + (piece.bold ? 2 : 0);
    }
    out.push(out.length ? out[out.length - 1] + 1 : to);
    return out;
}
const inline = text => pieces(text).map(piece => (piece.bold ? h('b', { text: piece.text }) : piece.text));
function renderLines(lines) {
    const nodes = [];
    let list = null;
    let gap = false;
    let paragraph = null;
    const endList = () => { list = null; gap = false; };
    for (const { raw, at } of lines) {
        const line = lineOf(raw);
        const make = (tag, props) => h(tag, { ...props, dataset: { line: at } }, inline(raw.slice(line.from, line.to)));
        if (line.kind === 'blank') {
            paragraph = null;
            gap = !!list;
            continue;
        }
        if (line.kind === 'item') {
            paragraph = null;
            if (!list || gap) {
                list = h('ul');
                nodes.push(list);
                gap = false;
            }
            list.append(make('li'));
            continue;
        }
        if (line.kind === 'text' && line.indented && list && gap) {
            list.lastChild.append(make('p'));
            gap = false;
            continue;
        }
        endList();
        if (line.kind === 'text') {
            if (!paragraph) {
                paragraph = h('p');
                nodes.push(paragraph);
            }
            paragraph.append(make('span', { class: 'sx-ln' }));
            continue;
        }
        paragraph = null;
        nodes.push(line.kind === 'sub' ? make('h4') : h('hr', { dataset: { line: at } }));
    }
    return nodes;
}
function renderReading(text) {
    const root = h('div', { class: 'sx-read' });
    let head = null;
    let lines = [];
    const flush = () => {
        const nodes = head?.title === sxT("VqYU-B5QkvXq-I") ? [] : renderLines(lines);
        if (nodes.length || (head && head.title !== sxT("VqYU-B5QkvXq-I")))
            root.append(h('section', null, head ? h('h3', { text: (sxT("7Ok") + String(head.title) + sxT("7qk")), dataset: { line: head.at } }) : null, nodes));
        lines = [];
    };
    plain(text).split('\n').forEach((raw, at) => {
        const { kind, title } = lineOf(raw);
        if (kind !== 'section') {
            lines.push({ raw, at });
            return;
        }
        flush();
        head = { title, at };
    });
    flush();
    return root;
}
function openMoreMenu({ getOutput, startEditing, say, continueWriting }) {
    openSheet(sxT("pks9Ty"), close => {
        const has = !!getOutput().trim();
        const copy = h('button', { type: 'button', class: 'sx-btn', text: sxT("sS2odKJgpCa"), disabled: !has });
        copy.addEventListener('click', async () => {
            const ok = await copyText(getOutput());
            close();
            say(ok ? sxT("pNWnf7R98t4") : sxT("bgf_00KR9urSbaeLPF_5mj10vuBxCu7UEFkRi-sAjYbMYcU7WhgM_eI23rI"), ok ? 'ok' : 'error');
        });
        const edit = h('button', { type: 'button', class: 'sx-btn', text: sxT("4QGjJRj6pCa"), disabled: !has });
        edit.addEventListener('click', () => { close(); startEditing(); });
        const more = h('button', { type: 'button', class: 'sx-btn', text: sxT("8GuUkUbLAAlV3nNdET36zlhD"), disabled: !has });
        more.addEventListener('click', () => { close(); continueWriting(); });
        return [h('div', { class: 'sx-menu' }, copy, edit, more)];
    });
}
function openRewriteSheet(onConfirm, { placeholder = REWRITE_HINT, top = null, canBeEmpty = () => false, value = '', rows = 4 } = {}) {
    openSheet(sxT("Vg8g4y"), close => {
        const input = h('textarea', {
            class: 'sx-field', rows, maxLength: MAX_INPUT_CHARS,
            placeholder, value,
            attrs: { 'aria-label': sxT("rlgwMA_5Qvy") },
        });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' } });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("ren-fYBg_57") });
        confirm.addEventListener('click', () => {
            if (!input.value.trim() && !canBeEmpty()) {
                note.textContent = sxT("23eSSFjChU1VpmKRVrVZO4");
                input.focus();
                return;
            }
            close();
            onConfirm(input.value.trim());
        });
        const above = top ? top(input) : null;
        if (!above && !value)
            setTimeout(() => input.focus(), 50);
        return [above, input, note, confirm];
    });
}
const REWRITE_HINT = sxT("-T3gbtkVPJLuBGBB1LmsYX9ZhcS5PwWl44dw3GOde60wqfnfcSqB5AQCZjhVSmJ_OkxJ4YCNCXwnbYouPcqlpdus");
function renderNpcList(output, onChange) {
    const people = parseNpcs(output);
    const off = new Set();
    const ready = npc => npc.complete && !!npc.name;
    const chosen = () => people.filter((npc, index) => ready(npc) && !off.has(index));
    const cards = people.map((npc, index) => {
        const box = h('input', { type: 'checkbox', checked: ready(npc), disabled: !ready(npc), attrs: { 'aria-label': (sxT("oZ228I") + String(npc.name || sxT("Fp9EdPzWzcf")) + sxT("Xqk")) } });
        box.addEventListener('change', () => {
            if (box.checked)
                off.delete(index);
            else
                off.add(index);
            onChange(chosen().length);
        });
        const body = h('div', { class: 'sx-npc-body', hidden: true }, npc.fields.map(field => h('p', null, field.label ? h('b', { text: ("" + String(field.label) + sxT("sE7")) }) : null, field.text)));
        const open = h('button', { type: 'button', class: 'sx-npc-open', attrs: { 'aria-expanded': 'false' } }, h('span', { class: 'sx-npc-name' }, h('b', null, npc.name || sxT("Fp9EdPzWzcf"), npc.complete ? null : h('em', { text: sxT("4z7OSz0A") })), h('small', { text: npcField(npc, sxT("ZNY99JEpXC4")) })), icon('down', 18));
        const card = h('div', { class: 'sx-npc', dataset: { open: 'false' } }, h('div', { class: 'sx-npc-head' }, h('label', { class: 'sx-check sx-npc-check' }, box), open), body);
        const toggle = show => { body.hidden = !show; card.dataset.open = String(show); open.setAttribute('aria-expanded', String(show)); };
        open.addEventListener('click', () => toggle(body.hidden));
        return card;
    });
    onChange(chosen().length);
    const unfinished = people.some(npc => !npc.complete);
    if (!cards.length)
        return { node: h('pre', { class: 'sx-stream', text: output }), chosen, unfinished };
    return { node: h('div', { class: 'sx-npc-list' }, cards), chosen, unfinished };
}
const STATUS_TEXT = {
    stopped: sxT("Sv88hSiIc127TeNevdbQgngyTeRgcCOxftv"),
    interrupted: sxT("-7_cFxrAaZatO596b9MeACi8MpnPL_VCoCpKT89V0W8ctbej10tGVYaFUb2vWv4-GbsZQI28aDQ"),
};
function renderResultPage(api) {
    const title = h('h2', { text: sxT("T8TmWSjQ5fC") });
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let stream = null;
    let streamText = null;
    let streamed = '';
    let shownOutput = null;
    let shownStatus = '';
    let editing = null;
    let frame = 0;
    let notice = { text: '', kind: '' };
    let shownNotice = null;
    let footKey = '';
    let parts = null;
    let shownRun = 0;
    let gone = false;
    let npcList = null;
    let npcPicked = 0;
    const say = (text, kind = '', act = null) => { notice = { text, kind, act }; paint(getJob()); };
    async function run(kind, extra = {}, scene = undefined) {
        notice = { text: '', kind: '' };
        try {
            const input = { ...(await nextInput(kind, getJob())), ...extra };
            if (scene === undefined) {
                await startJob(kind, input);
                return;
            }
            const { withScene } = await import("./rewriteScene.js?v=0.85.0");
            await startJob(kind, await withScene(input, scene), { scene: scene ? { text: scene.text } : null });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    function paintFoot(job) {
        const key = `${job.status}|${!!job.output.trim()}|${!!editing}|${job.target}|${npcPicked}|${!!npcList?.unfinished}`;
        if (key === footKey)
            return;
        footKey = key;
        if (editing) {
            const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("2ZHUfnqpLUa") });
            save.addEventListener('click', () => { const text = editing.value; editing = null; shownOutput = null; loadOutput(text, { symbol: job.symbol, task: getJob().task, edited: true }); });
            const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
            cancel.addEventListener('click', () => { editing = null; shownOutput = null; paint(getJob()); });
            foot.replaceChildren(h('div', { class: 'sx-row-btns' }, cancel, save));
            return;
        }
        if (job.status === 'running') {
            const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("oelsI0rXCfQ") });
            stop.addEventListener('click', () => stopJob());
            const background = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("sNrad0rXCfQ") });
            background.addEventListener('click', () => api.close());
            foot.replaceChildren(h('div', { class: 'sx-row-btns' }, stop, background));
            return;
        }
        const has = !!job.output.trim();
        const cutOff = job.status === 'stopped' || job.status === 'interrupted' || (job.target === 'npc' && !!npcList?.unfinished);
        const next = cutOff ? h('button', { type: 'button', class: 'sx-btn', text: sxT("U8Ft3DrXCfQ"), disabled: !has }) : null;
        next?.addEventListener('click', () => run('continue'));
        const npc = job.target === 'npc';
        const rewrite = h('button', { type: 'button', class: 'sx-btn', text: npc ? sxT("Vg8g4y") : sxT("8nqJnZBg_57"), disabled: !has });
        rewrite.addEventListener('click', async () => {
            if (npc) {
                openRewriteSheet(instruction => run('rewrite', { rewriteInstruction: instruction }), { placeholder: sxT("ic9JV0EchETiLYNRa3N62uAR9AMZHCewYDQD_kDeKnYCD8_Wq0CQ_Bt5rOAAgjpRSaS2ep7ucB4I0HoofclsBe0yOPrLIw") });
                return;
            }
            try {
                const { openRewrite } = await import("./rewriteScene.js?v=0.85.0");
                await openRewrite((instruction, scene) => run('rewrite', { rewriteInstruction: instruction }, scene));
            }
            catch (error) {
                say(errorText(error), 'error');
            }
        });
        const char = job.target === 'char';
        const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: npc ? (sxT("Sp7hdlT--n07D3G_") + String(npcPicked) + sxT("IhDWEjyH")) : char ? sxT("_uh5zXT1") : sxT("MSxqdvOkVTf"), disabled: !has || (npc && !npcPicked) });
        write.addEventListener('click', async () => {
            if (npc) {
                (await import("./sheet10.js?v=0.85.0")).openNpcSheet(npcList?.chosen() || [], say);
                return;
            }
            if (char) {
                (await import("./sheet11.js?v=0.85.0")).openCardSheet(getJob().output, say);
                return;
            }
            const { openWriteSheet } = await import("./sheet12.js?v=0.85.0");
            openWriteSheet(getJob().output, say, getJob().task, getJob().source);
        });
        foot.replaceChildren(h('div', { class: 'sx-row-btns' }, next, rewrite, write));
    }
    function paintBody(job) {
        if (editing)
            return;
        if (job.status === 'running') {
            if (!stream) {
                stream = h('pre', { class: 'sx-stream' });
                streamText = document.createTextNode('');
                stream.append(streamText);
                streamed = '';
                body.replaceChildren(stream);
                shownOutput = null;
            }
            const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 80;
            if (job.output.startsWith(streamed))
                streamText.appendData(job.output.slice(streamed.length));
            else
                streamText.data = job.output;
            streamed = job.output;
            if (nearBottom)
                body.scrollTop = body.scrollHeight;
            return;
        }
        stream = null;
        streamText = null;
        streamed = '';
        if (shownOutput === job.output)
            return;
        shownOutput = job.output;
        if (!job.output.trim()) {
            body.replaceChildren(h('p', { class: 'sx-empty', text: sxT("2mpR2f5wUfPrV7kdOYGp9BdntmEWplLo") }));
            return;
        }
        npcList = job.target === 'npc' ? renderNpcList(job.output, count => { npcPicked = count; paintFoot(getJob()); }) : null;
        const old = npcList ? null : body.querySelector(':scope > .sx-read');
        if (old && shownRun === job.startedAt)
            old.replaceWith(renderReading(job.output));
        else {
            body.replaceChildren(npcList ? npcList.node : renderReading(job.output));
            if (shownStatus === 'running')
                body.scrollTop = 0;
        }
        shownRun = job.startedAt;
        if (job.startedAt && job.target === 'user')
            showClash(job);
        if (!npcList)
            armParts();
    }
    async function armParts() {
        const { partEditor } = await import("./view2.js?v=0.85.0");
        if (gone || editing || !body.querySelector(':scope > .sx-read'))
            return;
        parts ||= partEditor({ body, foot, say, openHelper: options => api.openHelper?.(options) });
        parts.arm();
    }
    async function showClash(job) {
        try {
            const { clashCard } = await import("./card.js?v=0.85.0");
            const card = clashCard(job, instruction => run('rewrite', { rewriteInstruction: instruction }));
            if (editing || shownOutput !== job.output)
                return;
            const read = body.querySelector(':scope > .sx-read');
            const had = body.querySelector('.sx-clash');
            const at = read.getBoundingClientRect().top;
            had?.remove();
            if (card)
                body.prepend(card);
            if (had && body.scrollTop)
                body.scrollTop += read.getBoundingClientRect().top - at;
        }
        catch { }
    }
    function setStatus(text, kind = '', act = null) {
        if (shownNotice?.text === text && shownNotice.act === act) {
            status.dataset.kind = kind;
            return;
        }
        shownNotice = { text, act };
        status.dataset.kind = kind;
        status.replaceChildren(...(text ? [text] : []), ...(act ? [act] : []));
    }
    function paint(job) {
        frame = 0;
        if (job.target === 'npc')
            title.textContent = 'NPC';
        else if (job.status !== 'running' || shownStatus !== 'running' || title.textContent === sxT("T8TmWSjQ5fC"))
            title.textContent = fieldValue(job.output, sxT("yYS1qI")) || sxT("T8TmWSjQ5fC");
        if (job.status === 'running' || editing)
            parts?.leave({ gone: true });
        if (job.status === 'running')
            setStatus(("" + String(job.round ? sxT("hv3i5dcpMc1fIAVEGUGH6LncgqG") : sxT("yFiIZf2r")) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(job.text.length)) + sxT("v_cnTw")));
        else if (job.status === 'error')
            setStatus(job.error, 'error');
        else if (notice.text)
            setStatus(notice.text, notice.kind, notice.act);
        else if (job.status === 'done' && job.output.trim() && !editing && job.target !== 'npc')
            setStatus(sxT("hadh57-G5uOVesaEwDFMfAehlbTdBfYt"), 'hint');
        else
            setStatus([STATUS_TEXT[job.status], job.status === 'interrupted' ? job.error : ''].filter(Boolean).join(' '));
        paintBody(job);
        paintFoot(job);
        for (const tab of tabs)
            tab.button.hidden = tab.key !== 'persona' && job.target !== 'user' && !(['avatar', 'song'].includes(tab.key) && job.target === 'char');
        tabs[0].button.textContent = job.target === 'npc' ? sxT("MSxJfAn4DBk") : sxT("CQypzy");
        shownStatus = job.status;
    }
    const unwatch = watchJob(job => {
        if (job.output !== shownOutput)
            notice = { text: '', kind: '' };
        if (job.status !== 'running') {
            clearTimeout(frame);
            paint(job);
            if (behavior && !behaviorPane.hidden)
                behavior.repaint();
            if (statusTab && !statusPane.hidden)
                statusTab.repaint();
            return;
        }
        if (!frame)
            frame = setTimeout(() => paint(getJob()), shownStatus === 'running' ? 200 : 0);
    });
    function startEditing() {
        const job = getJob();
        if (job.status === 'running' || !job.output.trim())
            return;
        editing = h('textarea', { class: 'sx-field sx-edit', value: job.output, attrs: { 'aria-label': sxT("4QGjJRj6pCa"), spellcheck: 'false' } });
        body.replaceChildren(editing);
        paint(job);
        editing.focus();
    }
    const personaPane = h('div', { style: { display: 'contents' } }, status, body, foot);
    const behaviorPane = h('div', { style: { display: 'contents' }, hidden: true });
    const statusPane = h('div', { style: { display: 'contents' }, hidden: true });
    const avatarPane = h('div', { style: { display: 'contents' }, hidden: true });
    const songPane = h('div', { style: { display: 'contents' }, hidden: true });
    let behavior = null;
    let statusTab = null;
    let avatarTab = null;
    let songTab = null;
    const tabs = [['persona', sxT("CQypzy")], ['behavior', sxT("JxoYBMBi")], ['status', sxT("rU_tDbeU")], ['avatar', sxT("tZpK4I")], ['song', sxT("muZnziu2")]].map(([key, label]) => {
        const button = h('button', { type: 'button', text: label, attrs: { role: 'tab', 'aria-selected': String(key === 'persona') } });
        button.addEventListener('click', () => showTab(key));
        return { key, button };
    });
    async function showTab(key) {
        for (const tab of tabs)
            tab.button.setAttribute('aria-selected', String(tab.key === key));
        personaPane.hidden = key !== 'persona';
        behaviorPane.hidden = key !== 'behavior';
        statusPane.hidden = key !== 'status';
        avatarPane.hidden = key !== 'avatar';
        songPane.hidden = key !== 'song';
        if (key === 'behavior') {
            if (!behavior) {
                const { renderBehaviorTab } = await import("./view3.js?v=0.85.0");
                if (behavior)
                    return;
                behavior = renderBehaviorTab({ getProfile: () => getJob().output });
                behaviorPane.replaceChildren(behavior.status, behavior.body, behavior.foot);
            }
            behavior.repaint();
        }
        else if (key === 'status') {
            if (!statusTab) {
                const { renderStatusTab } = await import("./tab.js?v=0.85.0").then(n => n.t);
                if (statusTab)
                    return;
                statusTab = renderStatusTab({ getProfile: () => getJob().output, onLeave: () => api.close() });
                statusPane.replaceChildren(...statusTab.nodes);
            }
            statusTab.repaint();
        }
        else if (key === 'avatar') {
            if (!avatarTab) {
                const { renderAvatarTab } = await import("./view4.js?v=0.85.0");
                if (avatarTab)
                    return;
                avatarTab = renderAvatarTab({ getProfile: () => getJob().output, getTarget: () => getJob().target });
                avatarPane.replaceChildren(avatarTab.status, avatarTab.body, avatarTab.foot);
            }
            avatarTab.repaint();
        }
        else if (key === 'song') {
            if (!songTab) {
                const { renderSongTab } = await import("./view5.js?v=0.85.0").then(n => n.v);
                if (songTab)
                    return;
                songTab = renderSongTab({ getProfile: () => getJob().output, getTarget: () => getJob().target });
                songPane.replaceChildren(songTab.status, songTab.body, songTab.foot);
            }
            songTab.repaint();
        }
    }
    api.statusFor = async (persona) => { await showTab('status'); statusTab?.setPersona(persona); };
    api.avatarFor = async (persona) => { await showTab('avatar'); avatarTab?.setPersona(persona); };
    api.songFor = async (persona) => { await showTab('song'); songTab?.setPersona(persona); };
    api.showMadeSong = () => songTab?.showMade();
    api.holdSong = () => songTab?.hold();
    api.playTrack = (id, at) => songTab?.playTrack(id, at);
    api.showResultTab = async (key) => {
        await showTab(key === 'cardbar' ? 'status' : key);
        if (key === 'cardbar')
            await statusTab?.show('card');
    };
    const openMore = () => openMoreMenu({ getOutput: () => getJob().output, startEditing, say, continueWriting: () => run('continue') });
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('div', { class: 'sx-contents sx-only-narrow' }, renderNav(api, 'stage').nodes), h('header', { class: 'sx-head sx-only-wide' }, title, iconButton('more', sxT("QrjHUbrJO6JzqbbOetw8hvYBLSAd4_Z1"), openMore), iconButton('close', sxT("8YJxKy"), () => api.close())), h('div', { class: 'sx-tabs', attrs: { role: 'tablist' } }, tabs.map(tab => tab.button), iconButton('more', sxT("QrjHUbrJO6JzqbbOetw8hvYBLSAd4_Z1"), openMore, 'sx-only-narrow sx-tabs-end')), personaPane, behaviorPane, statusPane, avatarPane, songPane);
    paint(getJob());
    return { node, dispose() { unwatch(); behavior?.dispose(); statusTab?.dispose(); avatarTab?.dispose(); songTab?.dispose(); clearTimeout(frame); gone = true; parts?.dispose(); } };
}
const KEY$1 = 'totos_fab_y_v1';
const DRAG = 6;
const MOODS = { busy: 'think', news: 'news' };
function createFab({ host, onOpen }) {
    const node = h('button', { type: 'button', class: 'sx-fab', attrs: { 'aria-label': sxT("PYdvT4"), title: sxT("PYdvT4") } });
    let y = Number(readUi('fabY', KEY$1));
    if (!(y > 0 && y < 1))
        y = 0.62;
    let side = readUi('fabSide') === 'left' ? 'left' : 'right';
    let mood = 'rest';
    const paint = () => { node.dataset.side = side; node.replaceChildren(rabbitPeek({ side, size: 32, mood })); };
    const place = () => { Object.assign(node.style, { top: `${(y * 100).toFixed(2)}%`, left: '', right: '' }); };
    paint();
    place();
    let start = null;
    let dragged = false;
    node.addEventListener('pointerdown', event => {
        if (event.button !== 0)
            return;
        start = { x: event.clientX, y: event.clientY, left: node.offsetLeft, top: node.offsetTop };
        dragged = false;
        node.setPointerCapture?.(event.pointerId);
    });
    node.addEventListener('pointermove', event => {
        if (!start)
            return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        if (!dragged && Math.hypot(dx, dy) < DRAG)
            return;
        dragged = true;
        const height = host.clientHeight || 1;
        y = clamp(start.top + dy, 56, height - node.offsetHeight - 72) / height;
        place();
        Object.assign(node.style, { left: `${Math.round(clamp(start.left + dx, 0, host.clientWidth - node.offsetWidth))}px`, right: 'auto' });
    });
    const end = () => {
        if (start && dragged) {
            side = nearestEdge({ x: node.offsetLeft + node.offsetWidth / 2, y: 0 }, { left: 0, right: host.clientWidth });
            writeUi('fabY', Number(y.toFixed(4)), { now: true });
            writeUi('fabSide', side, { now: true });
            paint();
            place();
        }
        start = null;
    };
    node.addEventListener('pointerup', end);
    node.addEventListener('pointercancel', end);
    node.addEventListener('click', event => {
        if (dragged) {
            dragged = false;
            event.preventDefault();
            return;
        }
        onOpen();
    });
    return {
        node,
        setDot(state) {
            mood = MOODS[state] || 'rest';
            paint();
            node.title = state === 'busy' ? sxT("si0LfjJR9C4") : state === 'news' ? sxT("pKCqFMhvq1Yk-I") : sxT("PYdvT4");
        },
        show(on) { node.hidden = !on; },
    };
}
const REASONS = {
    missing: sxT("4zsND3_i"), removed: sxT("7xDwbPIxjiQEZnewrO2fS3S-gnAnDeG4-nyAWAFh"), moved: sxT("cZzi_f5w0d2zsaQXvtocfB06uQSuQUZP"),
    closed: sxT("330EjG27EAHAkgBWIrE5BI"), style: sxT("X1fgNMAjBPLPPtN5Swy"), hidden: sxT("9EfcPuw3Dt8lEY_eS1w"), empty: sxT("Fp0cgQOgqUC"), offscreen: sxT("S6k8tSw0w9jDQYRiS1w"),
};
function rabbitProblem() {
    const state = rabbitState();
    if (!state.wanted && !state.startError)
        return '';
    const covered = state.last.startsWith('covered:') ? (sxT("DaWjHIOD_Nt0k3ZK") + String(state.last.slice(8)) + sxT("sUb2g1rppBk")) : '';
    const parts = [
        state.startError ? (sxT("lJOGJtT7TYVZ4aI_") + String(state.startError.slice(0, 80))) : '',
        state.missedStart ? sxT("3u7xb4G4neVtykiU3p1nDpT_d3z1Bj8HtPJjo5Fh") : '',
        covered || REASONS[state.last] || '',
    ].filter(Boolean);
    if (!parts.length)
        return '';
    const ios = /OS (\d+)_(\d+)[_ ].*like Mac OS X/.exec(navigator.userAgent || '');
    const where = [ios ? `iOS ${ios[1]}.${ios[2]}` : '', state.layer ? sxT("Jl5UXI") : sxT("Sh79Tw"), (sxT("3FLPpgla") + String(styleVersion() || sxT("kaf")))].filter(Boolean).join(' · ');
    return ("" + String(parts.join(sxT("sF7"))) + sxT("T67") + String(where) + sxT("Tz7"));
}
const KEY = 'totos_dock_v1';
const MODES = [['float', sxT("X6V0jvNd")], ['split', sxT("rhlKXI")], ['full', sxT("JkYY2I")]];
const ROOMS = [['chat', sxT("L_21Ejej")], ['discuss', sxT("D9FS-hEdXSt8DdKN")]];
const MIN_H = 0.3;
const MAX_H = 0.9;
function loadPrefs() {
    const saved = readUi('dock', KEY);
    const prefs = { mode: 'float', h: 0.55, room: 'chat' };
    if (saved && typeof saved === 'object') {
        if (MODES.some(([key]) => key === saved.mode))
            prefs.mode = saved.mode;
        if (saved.h >= MIN_H && saved.h <= MAX_H)
            prefs.h = saved.h;
        if (ROOMS.some(([key]) => key === saved.room))
            prefs.room = saved.room;
    }
    return prefs;
}
function createDock({ dialog, shell, panelApi }) {
    const prefs = loadPrefs();
    const save = () => writeUi('dock', { mode: prefs.mode, h: Number(prefs.h.toFixed(3)), room: prefs.room }, { now: true });
    const content = h('div', { class: 'sx-dock-content' });
    const tabs = h('div', { class: 'sx-dock-tabs', attrs: { role: 'tablist', 'aria-label': sxT("PYdvT4") } });
    const modeButton = iconButton('more', sxT("qMaoXrQcs71fY6eoPWf"), () => toggleMenu());
    const menu = h('div', { class: 'sx-dock-menu', hidden: true, attrs: { role: 'menu' } });
    const grip = h('div', { class: 'sx-dock-grip', attrs: { 'aria-hidden': 'true' } }, h('span'));
    const bar = h('div', { class: 'sx-dock-bar' }, grip, tabs, modeButton, iconButton('minimize', sxT("QtXxJPreaAG"), () => close()), menu);
    const dock = h('section', { class: 'sx-dock', attrs: { 'aria-label': sxT("PYdvT4") } }, bar, content);
    const fab = createFab({ host: dialog, onOpen: () => open() });
    dialog.append(dock, fab.node);
    dialog.style.setProperty('--sx-dock-h', `${(prefs.h * 100).toFixed(1)}%`);
    dialog.dataset.dock = 'closed';
    let rooms = {};
    let current = '';
    let watchers = [];
    let modules = null;
    const roomApi = {
        go: name => (name === 'main' ? close() : panelApi.go(name)),
        close: () => panelApi.close(),
        showStage: () => panelApi.showStage(),
        host: dialog,
        panel: panelApi,
    };
    function paintTabs() {
        tabs.replaceChildren(...ROOMS.map(([key, label]) => {
            const tab = h('button', { type: 'button', text: label, attrs: { role: 'tab', 'aria-selected': String(key === current) } });
            tab.addEventListener('click', () => showRoom(key));
            return tab;
        }));
    }
    async function showRoom(key) {
        current = key;
        prefs.room = key;
        save();
        paintTabs();
        if (!rooms[key]) {
            rooms[key] = key === 'chat'
                ? (await import("./helper.js?v=0.85.0").then(n => n.w)).renderAssistantPage(roomApi, { docked: true })
                : (await import("./discussView.js?v=0.85.0")).renderDiscussRoom(roomApi);
            if (current !== key || dialog.dataset.dock === 'closed')
                return;
        }
        content.replaceChildren(rooms[key].node);
    }
    function rabbitRow() {
        const on = getSettings().chatRabbit !== false;
        const input = h('input', { attrs: { type: 'checkbox', role: 'switch', 'aria-label': sxT("CFvqYNCA68x9XELOl24") } });
        input.checked = on;
        input.addEventListener('change', () => {
            getSettings().chatRabbit = input.checked;
            saveSettingsNow();
            setChatBall(input.checked);
            paintMenu();
        });
        const row = h('label', { class: 'sx-dock-item sx-dock-item-sep sx-dock-switch' }, icon('chat', 18), h('span', { text: sxT("CFvqYNCA68x9XELOl24") }), h('span', { class: 'sx-switch' }, input, h('span')));
        const problem = on ? rabbitProblem() : '';
        return [row, problem ? h('p', { class: 'sx-dock-note', text: (sxT("sfw7ovImz8KlDVsW_dhT0JlfLJ0KOb2-ery") + String(problem)) }) : null];
    }
    function paintMenu() {
        menu.replaceChildren(...rabbitRow().filter(Boolean));
        menu.prepend(...MODES.map(([key, label]) => {
            const item = h('button', { type: 'button', class: 'sx-dock-item', attrs: { role: 'menuitemradio', 'aria-checked': String(key === prefs.mode) } }, icon(`dock-${key}`, 18), h('span', { text: label }), key === prefs.mode ? icon('check', 16) : null);
            item.addEventListener('click', () => { prefs.mode = key; save(); dialog.dataset.dock = key; toggleMenu(false); });
            return item;
        }));
    }
    function toggleMenu(force) {
        const next = typeof force === 'boolean' ? force : menu.hidden;
        if (next)
            paintMenu();
        menu.hidden = !next;
        modeButton.setAttribute('aria-expanded', String(next));
    }
    dock.addEventListener('click', event => {
        if (!menu.hidden && !menu.contains(event.target) && !modeButton.contains(event.target))
            toggleMenu(false);
    });
    let drag = null;
    bar.addEventListener('pointerdown', event => {
        if (event.button !== 0 || event.target.closest('button, .sx-dock-menu') || prefs.mode === 'full')
            return;
        if (prefs.mode === 'split' && window.innerWidth >= 900)
            return;
        drag = { box: dialog.getBoundingClientRect() };
        bar.setPointerCapture?.(event.pointerId);
    });
    bar.addEventListener('pointermove', event => {
        if (!drag)
            return;
        const { box } = drag;
        prefs.h = Math.min(MAX_H, Math.max(MIN_H, (box.bottom - event.clientY) / box.height));
        dialog.style.setProperty('--sx-dock-h', `${(prefs.h * 100).toFixed(1)}%`);
    });
    const endDrag = () => {
        if (drag) {
            drag = null;
            save();
        }
    };
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
    function watchWhileClosed() {
        if (!modules)
            return;
        let busyBefore = false;
        const check = () => {
            const busy = modules.session.getAssistant().status === 'thinking' || modules.discuss.getDiscuss().status === 'thinking';
            if (busy)
                fab.setDot('busy');
            else if (busyBefore)
                fab.setDot('news');
            busyBefore = busy;
        };
        watchers = [modules.session.watchAssistant(check), modules.discuss.watchDiscuss(check)];
        check();
    }
    function unwatch() {
        for (const stop of watchers)
            stop();
        watchers = [];
    }
    async function open({ room, quote, quiz } = {}) {
        unwatch();
        fab.setDot('');
        fab.show(false);
        dialog.dataset.dock = prefs.mode;
        if (!modules) {
            const [session, discuss] = await Promise.all([import("./helper.js?v=0.85.0").then(n => n.v), import("./discuss.js?v=0.85.0")]);
            modules = { session, discuss };
        }
        const viewingResult = window.innerWidth < 900 && shell.dataset.view === 'stage' && !modules.discuss.cannotDiscuss();
        const next = quote ? 'discuss' : room || (viewingResult ? 'discuss' : prefs.room);
        await showRoom(next);
        if (quote && rooms.discuss) {
            rooms.discuss.setQuote(quote);
            rooms.discuss.focus();
        }
        if (quiz && next === 'chat' && rooms.chat)
            await rooms.chat.quiz(quiz);
    }
    function close() {
        if (dialog.dataset.dock === 'closed')
            return;
        toggleMenu(false);
        dialog.dataset.dock = 'closed';
        for (const room of Object.values(rooms))
            room.dispose?.();
        rooms = {};
        content.replaceChildren();
        fab.show(true);
        watchWhileClosed();
    }
    return {
        open,
        close,
        isOpen: () => dialog.dataset.dock !== 'closed',
        dispose() {
            unwatch();
            for (const room of Object.values(rooms))
                room.dispose?.();
            rooms = {};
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
const SHEETS = [sxT("yEkaQo6L"), sxT("ERm_BSCACbDfSzz6j1w"), sxT("ERjttWcHqgqIz5TXj1w"), sxT("ERVXN-xe2abFQqJCcq9"), sxT("MSxqdvOkVTf"), sxT("BBKOKjO8"), sxT("COHG82g33fKeuy"), sxT("LwqlZLCdfgrpZsnsBTa"), sxT("jNigibECPCC"), sxT("_uh5zXT1"), sxT("PYdvT4"), sxT("zyUiYDUv8VJ0XoTxy57"), sxT("x_TIZH_4"), sxT("zQub44"), sxT("G20h-n5pD-C0uy"), sxT("6ti9njpn45v"), sxT("pks9Ty"), sxT("GX9cW1P3YF_Ua4"), sxT("4QGjJfOkVTf"), sxT("ZlpB-lpkg_k"), sxT("RlnudYRQkTQ"), sxT("XhO61jVGqAG6slU1Bnm1HljjG8SsQj5l"), sxT("Vg8g4y"), sxT("hTykV4_7"), sxT("CjbihhEdDNt8DdKN"), sxT("BBKQEKDi"), sxT("Lnpn8nBE8WG"), sxT("GXPFV0oq"), sxT("lk1H4w"), sxT("VvhzutHQ-EkI8w"), sxT("yEpZYfLS"), sxT("0fWtpx6X"), sxT("yEStpx6X"), sxT("uYIrfRGzOwGUEhVJbP8tviAv"), sxT("pKCqFH-6JXtWoI")];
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
const LAG = 350;
function createClock() {
    let base = 0;
    let since = 0;
    let length = 0;
    const at = () => { const now = since ? base + Math.max(0, performance.now() - since) / 1000 : base; return length ? now % length : now; };
    return {
        at,
        running: () => !!since,
        length: () => length,
        press() {
            if (since) {
                base = at();
                since = 0;
            }
            else
                since = performance.now() + LAG;
        },
        set(seconds) { base = Math.max(0, seconds); since = performance.now(); },
        setLength(seconds) { length = Number(seconds) > 0 ? Number(seconds) : 0; },
    };
}
let track = null;
const listeners = new Set();
const emit = () => {
    for (const fn of listeners) {
        try {
            fn(track);
        }
        catch { }
    }
};
let held = false;
let tabbed = 0;
const SLOW = 8000;
const GIVE = 320;
function focused() {
    if (!track?.embed || document.activeElement !== track.node) {
        held = false;
        return;
    }
    if (held || performance.now() - tabbed < 500)
        return;
    held = true;
    const mine = track;
    if (track.node.dataset.ready || performance.now() - track.since > SLOW) {
        track.clock.press();
        track.on = true;
        emit();
    }
    setTimeout(() => {
        if (track !== mine || document.activeElement !== mine.node)
            return;
        try {
            mine.node.blur();
            window.focus();
        }
        catch { }
        focused();
    }, GIVE);
}
const onKey = event => {
    if (event.key === 'Tab')
        tabbed = performance.now();
};
let eye = 0;
function watchTaps(on) { clearInterval(eye); eye = on && track?.embed ? setInterval(focused, 300) : 0; }
const watch = on => {
    const method = on ? 'addEventListener' : 'removeEventListener';
    window[method]('blur', later);
    document[method]('pointerdown', focused, true);
    document[method]('keydown', onKey, true);
};
const later = () => setTimeout(focused, 0);
function setTrack(next) {
    const keep = !!track?.on && !!next?.carry;
    watch(!!next?.embed);
    track = next ? { ...next, on: keep, clock: next.embed ? createClock() : null, since: performance.now() } : null;
    held = false;
    watchTaps(!!next?.embed);
    emit();
}
function trackState({ playing, ended }) {
    if (!track)
        return;
    if (playing && !track.on) {
        track.on = true;
        track.ended = false;
        emit();
    }
    if (ended && track.on) {
        track.on = false;
        track.ended = true;
        emit();
    }
}
const getTrack = () => track;
function syncTo(seconds) {
    if (!track?.clock)
        return;
    track.clock.set(seconds);
    track.on = true;
    emit();
}
const isOn = () => { focused(); return !!track?.on; };
function watchTrack(fn) { listeners.add(fn); return () => listeners.delete(fn); }
const SIDE_PAGES = {
    main: async () => renderMainPage,
    connection: async () => (await import("./page.js?v=0.85.0")).renderConnectionPage,
    history: async () => (await import("./page2.js?v=0.85.0")).renderHistoryPage,
    library: async () => (await import("./page3.js?v=0.85.0")).renderLibraryPage,
    relationship: async () => (await import("./page4.js?v=0.85.0")).renderRelationshipPage,
    settings: async () => (await import("./settingsPage.js?v=0.85.0")).renderSettingsPage,
    flavor: async () => (await import("./page5.js?v=0.85.0")).renderFlavorPage,
};
const TAB_PAGES = new Set(['main', 'library', 'history']);
let open$1 = null;
let parked = null;
let quiet = null;
const openListeners = new Set();
function isPanelOpen() {
    return !!open$1;
}
function watchPanel(fn) {
    openListeners.add(fn);
    return () => openListeners.delete(fn);
}
function announce() {
    for (const fn of openListeners) {
        try {
            fn(!!open$1);
        }
        catch { }
    }
}
async function openPanel(view = 'side', page = 'main', focus = '') {
    if (quiet)
        await quiet.catch(() => { });
    if (open$1) {
        if (page !== 'main')
            await open$1.go(page);
        else
            open$1.setView(view);
        await open$1.focus(focus);
        return;
    }
    await bringBack();
    if (!open$1 && parked) {
        open$1 = parked;
        parked = null;
        open$1.unpark();
        if (page === 'main' && open$1.api.page() !== 'main')
            await open$1.go('main');
        announce();
    }
    if (open$1) {
        await openPanel(view, page, focus);
        return;
    }
    resetHomeMode();
    open$1 = build$1(view);
    open$1.show();
    await open$1.api.go(page === 'assistant' ? 'main' : page);
    if (open$1)
        open$1.setView(view);
    if (open$1 && page === 'assistant')
        await open$1.api.go('assistant');
    if (open$1 && focus)
        await open$1.focus(focus);
    announce();
    import("./upgrade.js?v=0.85.0").then(module => module.upgradeBooksOnce()).catch(() => { });
    import("./chat.js?v=0.85.0").then(n => n.dM).then(module => module.sweepGoneOnce()).catch(() => { });
}
function build$1(view) {
    const side = h('section', { class: 'sx-pane sx-side', attrs: { 'aria-label': sxT("HLy9Tw") } });
    const stage = h('section', { class: 'sx-pane sx-stage', attrs: { 'aria-label': sxT("T8TmWSjQ5fC") } });
    const shell = h('div', { class: 'sx-shell', dataset: { view } }, side, stage);
    const dialog = h('dialog', { class: 'sx-root sx-panel', attrs: { 'aria-label': sxT("wHEst4") } }, shell);
    applyTheme(dialog);
    let sidePage = null;
    let token = 0;
    let lastTab = 'main';
    let current = '';
    let previous = '';
    const api = {
        async go(name) {
            if (name === 'assistant') {
                await dock.open();
                return;
            }
            const mine = ++token;
            const render = await (SIDE_PAGES[name] || SIDE_PAGES.main)();
            if (mine !== token || open$1 !== panel)
                return;
            sidePage?.dispose?.();
            sidePage = render(api);
            side.replaceChildren(sidePage.node);
            shell.dataset.view = 'side';
            const known = SIDE_PAGES[name] ? name : 'main';
            if (known !== current) {
                previous = current;
                current = known;
            }
            if (TAB_PAGES.has(known))
                lastTab = known;
        },
        back() { return api.go((current === 'connection' && previous === 'settings') || current === 'flavor' ? 'settings' : lastTab); },
        page: () => current,
        showStage() { shell.dataset.view = 'stage'; },
        showSide() { shell.dataset.view = 'side'; },
        close() { closePanel(); },
        openHelper: options => dock.open(options),
        closeHelper: () => dock.close(),
        host: dialog,
    };
    const viewport = window.visualViewport;
    let small = null;
    const fit = () => {
        if (small)
            return;
        const whole = !viewport || window.innerWidth >= 900;
        const height = whole ? '' : `${Math.round(viewport.height)}px`;
        const top = whole ? '' : `${Math.round(viewport.offsetTop)}px`;
        if (dialog.style.height !== height)
            dialog.style.height = height;
        if (dialog.style.top !== top)
            dialog.style.top = top;
    };
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    dialog.addEventListener('scroll', () => {
        if (dialog.scrollTop || dialog.scrollLeft)
            dialog.scrollTo(0, 0);
    });
    const refit = () => setTimeout(fit, 350);
    dialog.addEventListener('focusout', refit);
    const unwatchTrouble = watchTrouble();
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        if (dock.isOpen())
            dock.close();
        else
            closePanel();
    });
    const dock = createDock({ dialog, shell, panelApi: api });
    const panel = {
        api,
        show() {
            try {
                dialog.showModal();
            }
            catch {
                dialog.setAttribute('open', '');
            }
            fit();
        },
        setView(next) { shell.dataset.view = next; },
        go: name => api.go(name),
        async focus(key) {
            if (key === 'status' || key === 'cardbar' || key === 'behavior' || key === 'avatar' || key === 'song') {
                api.showStage();
                await api.showResultTab?.(key);
            }
            else if (key === 'suno') {
                api.showStage();
                await api.showResultTab?.('song');
                await api.showMadeSong?.();
            }
            else if (key === 'tidy')
                await api.openTidy?.();
            else if (key === 'looks') {
                const [{ openLooksSheet }, { getLooks }] = await Promise.all([import("./sheet2.js?v=0.85.0"), import("./job.js?v=0.85.0")]);
                const { personaId, name } = getLooks();
                if (personaId)
                    openLooksSheet({ id: personaId, name });
            }
        },
        async park() {
            const { startRadio } = await import("./radio.js?v=0.85.0");
            if (parked !== this || small)
                return;
            dock.close();
            api.holdSong?.();
            dialog.style.height = '';
            dialog.style.top = '';
            small = { dispose() { } };
            if (dialog.open)
                dialog.close();
            small = startRadio(dialog, { onStop: stopRadio, onSong: () => openPanel('stage', 'main', 'song'), play: api.playTrack });
        },
        unfold() { small?.unfold?.(); },
        unpark() {
            small?.dispose();
            small = null;
            applyTheme(dialog);
            panel.show();
        },
        destroy() {
            small?.dispose();
            unwatchTrouble();
            viewport?.removeEventListener('resize', fit);
            viewport?.removeEventListener('scroll', fit);
            dialog.removeEventListener('focusout', refit);
            sidePage?.dispose?.();
            stagePage.dispose();
            dock.dispose();
            if (dialog.open)
                dialog.close();
            dialog.remove();
        },
    };
    document.body.append(dialog);
    const stagePage = renderResultPage(api);
    stage.replaceChildren(stagePage.node);
    return panel;
}
async function openRadio({ id, at }, beforeOut) {
    if (quiet) {
        await quiet;
        return;
    }
    if (!parked && !open$1) {
        quiet = (async () => {
            await bringBack();
            resetHomeMode();
            const made = build$1('stage');
            try {
                await made.api.showResultTab('song');
                await made.api.playTrack(id, at);
                if (!getTrack()) {
                    open$1 = made;
                    made.show();
                    await made.api.go('main');
                    made.setView('stage');
                    announce();
                    return;
                }
                parked = made;
                await made.park();
            }
            catch (error) {
                if (parked === made)
                    parked = null;
                made.destroy();
                throw error;
            }
        })();
        try {
            await quiet;
        }
        finally {
            quiet = null;
        }
    }
    if (!parked)
        return;
    beforeOut?.();
    parked.unfold();
}
function panelApi() {
    return open$1?.api || null;
}
function stopRadio() {
    const current = parked;
    parked = null;
    current?.destroy();
    try {
        checkRabbit();
    }
    catch { }
}
function closePanel() {
    if (!open$1)
        return;
    const current = open$1;
    open$1 = null;
    if (isOn()) {
        parked = current;
        current.park().catch(error => { console.warn(sxT("M1fIUYAwr8Ehb5azwDdIgzBC2Nb6kmVr"), error); stopRadio(); });
    }
    else
        current.destroy();
    settleDraft();
    announce();
    try {
        checkRabbit();
    }
    catch { }
}
const panel = Object.freeze(Object.defineProperty({
    __proto__: null,
    closePanel,
    isPanelOpen,
    openPanel,
    openRadio,
    panelApi,
    stopRadio,
    watchPanel
}, Symbol.toStringTag, { value: 'Module' }));
const AVATAR_TITLE = sxT("VqYU-B5QkvXq-I");
const AVATAR_FORMATS = Object.freeze(["nai5-natural", "nai45-tags"]);
function normalizeAvatarFormat(value) {
    return AVATAR_FORMATS.includes(value) ? value : "";
}
const PORTRAIT = sxT("HT-nHd3J9hKvLPpQCyz1IJyoYmLxX3vF7iCObUSX3lCjO-H_KC_x3RUJD5VeJC-nP2CK57MMdUkzv55BO9PoDYaKOwSjafJ3rVmQ33Cv5KmOpMXv8vChiVxgBU3zpt9r5Y4iQF-QYAoycPXE2BNGC5xWUqPEGsFxmEWFtf1kCoJsVIWL_exgiYWZBEPoVT7BeE0Ya_x6BgXpuy");
const MOMENT = sxT("LA2xVyM2pzsHWaYHQXo4nTYHAOTGiy05VJXbdpfASKDEisD8atB7Qly-MrSOySS1LJQldR_i8yc4Fihx91mNtMAbUpB5AIYWig6MPDJYhVzZWb8i2Dv5o25Hfek5vJi9Z0UdjZRK1-05uC0-fWTHOHpVWX7FwkSBIyjPHjbKlXkTs8FdZx9mrRt61PcDSWo1W_9CDmLab5K67zi8qCyjz18B9doWWcOEhorde_i8O5OVJDBpBp-uTEGcjRWjq3FtQ4zorQzs63VOMj9KZUCivPYoCZd-DVqsM9k6Ya6GZFC6rWeWSd_v4S1YiiMVOM_qvI3TWO-IZKdPce0OojQ4ZCy0vWWQN3C3ETk");
const LOOKS = sxT("BzT8OKOJ0tgufSqNdqFIyhrcYFQ2h59NAsBN-YluFot-37DT3E43OVo3bUr02I97nkCoGlCzPFOhA5e3K20x6aDaG2dxxxTyXANHRcct-zhCtj_Cwvqf79r3sSeqKEXiZAmhrSO7yQvf-ut12iRALXyaVMk5CynfrsCFKdSsw1ztZAaBv0xHLPq-dE6aP3GKgpCsNQz29TozAg1OyA9CrUcxJzIc7tQVr-YFD8FA2LE_CVCRX1M8uZxFelZSjSi5cxZ7eNPhUMXjJlxn5L9SDWOTF9gYlmjIyc0Rb17Tj_JkmW9RpBt4S6JJO4-5l9luu7emVD0KHsp04zM1xiRcXIC1dK0h9scELf96pTMNTb2ztHPDjvy90CFjOP3vH6l6hQwyQn5yUv5lRFKyxugafi6awuav0zEoMnzbklRg21d_8iqh");
const PLACE = sxT("rKfcbkIrQ4w55QGhTzyuSwtHMAqk18FhJIGoPl0BfXtKx0rpQnerrRtQvDhGubOPk1cSJC1aoRco8ljaU9pV317tniFTzBsL7fpSmEweOHZm2ywGwAbI3OLDWZ6XYyOuwwmoozHsU97CLGEODsoxMeORG_NhJmQE");
const ORDER = sxT("bNEC8iCZM3Do88SaCxXsNj4Ob4R_XSdJ1hFLaXzPc5C2t4QE2tsL6KI0ZYoWpQVkuJZ4P6y7aza2uenjkHbKJzxDPLSQhODHz0BJoxmsoxo5ZrM2IBfDtPZ_IJaACz_tQllgjsHsVXE5HEibVQQdpTizBUERS6rgpc028AvJAhi9WrucaXr-tFRp9y7f3WnTM97MOQUQhbco49NScmvRgC-cCytwxlomfhj32U8g0_FW8cHoFfhRhgF_Z3iewT-QbJlBOTfIhW1G-B0XWe0wYJhd4KX_NyU9Qpf47NoMPYmtvYl567XrIIw8klsyQHjurt2ZNtl9Iz929qBHlSj47PvkhRR7FgAHV5ArN50HvZbbu14ko8XPsLv9dU4ksBIG9H-hnSWnD8nT0BIyb906evcxhpa9MLkFxVW2RUCNuFB2gga94EwYGJzYL61ywMxRIcwkLGYA2Phd4cIhD2FHTELak-eCsLAaghoYdgqjzXds6e3cSwN8iTGHTaOdqezuiSOTXM0ylvzVlI");
const NATURAL = (sxT("HPmMaH448t5YMWkuzN9bpccDo4ckNrIxSYKXHX6hShQ7PDz6QDtv5lZa1wLxUy") + String(PORTRAIT) + sxT("4Kk") + String(MOMENT) + sxT("4Kk") + String(LOOKS) + sxT("4Kk") + String(PLACE) + sxT("wgZS5ERJOWSuAv41WyIEk1Ho1GpR-JCI4Yj1dHDbxSalbXrNm4C2CON3hiOR74dl_hzgs8B0pqRQHNCGD6-kQudt4-ekLAGu3mSHshz4jMYOYWEM550YyNCfpjooUTC5IuxeuVa-py2eKo0Rj64gzsw_QjolswgiCTWilgkcZyr2RcYT70I6znzOPXiimTtv879SgED_jeMBVSTRHOOwjiTDJ5H_DqNeKd63VjobANJug8WRMmOZtZ9bIauMus8Qjt5VtRPytpBYEuJO68wp5-PUaXME_tv4ddCAmMO01Bpnyf8OAD2DzHOYoO47bXImYJeoEgMliSzbGI") + String(ORDER) + sxT("rlcK-Ozm2HdXlcLfpbCHsoqpi5byToeq2gkicYXQbllwtuUS1KyLUVXuQhRO8Cy-Amc1TpW6aDQ"));
const TAGS = (sxT("nOHyJ68ViPWuEw_nvaUsYB37BPoNq1F8QpNfRb3hhKHf4FNdPPCLZwoawhlr7rXA_FX166N83mP3DDXkwBUQbd1b") + String(ORDER) + sxT("hXjt6YXjw_IL2I") + String(PORTRAIT) + sxT("4Kk") + String(MOMENT) + sxT("4Kk") + String(LOOKS) + sxT("4Kk") + String(PLACE) + sxT("bhrtyX3dqRWd2JZuvTGPSYiyV3XUmUnQNxVwX5avS9bGN0GOtm1HozIGGSvWSS7jpTQFuGeIdZHHBgShfFSATbimv0OTlFao5uTPaVYZs5ejXbe2TfFnf4_CbtHRCBHTbnIdyQLFgeFcmP_UfBSTRcK-FZaIiX_VhS_Co3m1ydlAwOxhGeAG4WWpjx39I4"));
const avatarRule = (format) => (normalizeAvatarFormat(format) === "nai45-tags" ? TAGS : NATURAL);
const placeOf = (analysisMode) => (analysisMode === "off" ? sxT("-sHD1a-qOFF1e7OO0H37izYBF8SIQPp6") : sxT("lV3zJR-2zCXJWyibOUdE-_mxtYdI4JO7PCOfL5JniYGYv10FBVCFpcMxXJBjAjlA2dXLO6m5lxC1aFTcuprApSM9"));
function buildAvatarPromptSection(format, analysisMode = "on") {
    if (!normalizeAvatarFormat(format))
        return "";
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY2jy6jTzqCogvLZq_oj-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9h_zqb") + String(placeOf(analysisMode)) + sxT("jOmqzifQcaTzMnVfL70Q_GSKInD-B4VLHSHwVcCkC4JWiueqLjAcRvfbyCWZkTUfMLixkub4xlbbI2LBCnK4ccuTFJARne0RMRiZwQ1McYi_ZZM_7SBYoEfIU0Q") + String(avatarRule(format)) + sxT("OyCx18Y4XV3e8KQ-AUwP6HMHJqxHXsVSf-1ppJ5d4EfiSLqWaCLAES_SHHa3_uIWkMWcTG05guNHCzJLpaQrAIaankdcF6GIScdWSYmzf6TEzw"));
}
function avatarUserLine(format, kind = "generate", analysisMode = "on") {
    if (!normalizeAvatarFormat(format))
        return "";
    const head = (sxT("M6enmgDX") + String(placeOf(analysisMode)) + sxT("B12286K3tvPGGN12WjBBkr_KBDWKzsVravp5o5_l"));
    const middle = kind === "continue" ? sxT("WqVJVixsZjr8KPWY0euX561UYIyB5PARuKOpuiaLikBRcA0mV6M9Mw") : kind === "rewrite" ? sxT("WOmEDo7Fi1TTr5OFumD9VVxKuoUSZ16fL5FpuJ0ZilEaWXSzq11sFI") : "";
    return ("" + String(head) + String(middle) + sxT("Eo6ioZOaw-DzjgeZN5QUDgD8G_Go1H8B-d-UBCLWa31ixSmhOgMf9pOIgsI"));
}
const strip = (line) => line.replace(/^\s*(?:[-*•+>]\s*)+/, "").replace(/\*\*|__|`/g, "").trim();
function parseAvatarPrompt(body, format = "nai5-natural") {
    const lines = String(body ?? "").replace(/\r\n?/g, "\n").replace(/^```[\w-]*$/gm, "").split("\n").map(strip).filter(Boolean);
    const tags = [];
    const nl = [];
    let inTags = false;
    for (const line of lines) {
        const tagLine = line.match(new RegExp(sxT("Kt95-RIOhYbgthSY_wdkz9sXIkAQk_uDSj61gdgQjvf5H_66FXiqeHkKxrD11v4qbFvvVCkdI82X_iZ4P8zo6QZ_Kozyfw"), "i"));
        if (tagLine) {
            inTags = true;
            if (tagLine[1].trim())
                tags.push(tagLine[1].trim());
            continue;
        }
        if (inTags && !/\p{Script=Han}/u.test(line)) {
            tags.push(line);
            continue;
        }
        nl.push(line.replace(new RegExp(sxT("1ysMtiveiuemct6jfKgcXZtRsyeHWTgyuwGGE-gQLXFEXfHrg3YUGgtxFo0srcCcLxNgbuhtujQ"), ""), ""));
    }
    const words = tags.join(", ").replace(new RegExp(sxT("X67"), "g"), ",").split(",").map((word) => word.trim()).filter(Boolean);
    if (normalizeAvatarFormat(format) === "nai45-tags") {
        if (!words.length && nl.length)
            return { nl: "", tags: nl.join(", ").replace(new RegExp(sxT("X67"), "g"), ", ").trim() };
        return { nl: "", tags: words.join(", ") };
    }
    return { nl: nl.join("").trim(), tags: words.join(", ") };
}
function avatarSectionOf(text) {
    const source = String(text ?? "").replace(/\r\n?/g, "\n");
    const match = source.match(new RegExp(sxT("VJYsRuvM4AsNfnROfRMgDdh3j3s3XpY1NIcIliNyddgt4gEAXQ2XsJLMZbFlaxN-jHm_xouN3yuVQwvMxPK4D1PRTUklvZAEQ7gS9yTFZcv87e_9srhreTxdkn7WSW0es_-jPY-nB-bk1TJKXoIwoeKCLr5JmQcVInYVAqgyVDYbZME7-dFuiCTSIxDdUwUgn9XYMv-q-vnU8LLZnLu5VxGBbuZPj4lP9DG2u0Z_xBNtJjOsZo7BYfV-hJsjgwwhf6OcWsfYCUaM94RIeksEm1TMd5yu21r7Lt-M3I"), ""));
    if (!match)
        return "";
    return [match[1], match[2]].filter((part) => part && part.trim()).join("\n").trim();
}
const SYSTEM = (format) => (sxT("di_UcstlOGtxDElOUqnd7Wku_2XPxn44q02Nb05BkPNMFTjJA47gEBL3yRY9-u1iMgMmNxQo0hFZG3EklaNL_r_ORxHl0wVhmGkTtOyJELYeMyGQTIcwTz6Aq8j85XdrugVYb6Drn0X0r6A1OuSieh4SjNsiBcNEsFcoVq60UAri-InP7H4H9dBdmPFvE2ztqGmb-Lrc5iPE0yHySgw2YhSdRlapxIheK9BprVzbC-XqfeY7Qv-519IYM0IroK2I276X28ZayWA3MQba8mJIeOaMeRnGjgKXc48CXxA_VXwIFfJSc7lHcuP993kzAcoRaoX8qI2e7wvaddaT") + String(avatarRule(format)) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
const CHAR_SYSTEM = (format) => (sxT("IsspAhwQk8kPKsm5IH6FVc8SeQfibNL2yMkWfI1e3T_3Uc8p-MHwg-SPkuNkIgEecZHYN6ft5sSSbZqMGM1b3lDEkpPUKeTP8aJEKpMvKCfGe5Xwx_ypHDFVgzgdCZsM4o7BuGIeQVnF3CaB_ZO9hS0Wr7g8YBmzV8QQp0RgimKtcpEX7SY4LgkzXsKPPqlU1a8v-LB8-wufHc-jImCtrSbf9fxKFRZnJa7him4AzTfuDUJFy-hltoA9dlhWn9-uQe0oGmdR6ko63DuW7tB5sWiDC15RRLmS1tmC6iJ4R4D3BMgz9Ui4zraghfjug7_wpm_i6tELA2SLDs53j8Cgh3LN38Q0qkpeeGydRPb0aaHir8Hj7RtP4qZSWSno29dCAYr9eQDs5r21SEvGTfbv994Ius8NAQHEi-750dTaP8V5uMTOiTknHRB0QHCj2qyvXtu-ASNQ9TNhagMe") + String(avatarRule(format).replaceAll("{{user}}", "{{char}}")) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
const LORE_SYSTEM = (format) => (sxT("pUEzvlWMpUp__hz5qYglucJug7WdLRefReEXeM5GnHbmGnC8eL_TOvIYOApjQLGTv_fvBjm76iiG5A_0YoquOcEfwHBK_64ZQRf4hR2m8JFFzp9g8IiISBQsPZlSA5hik151qHI1fObk9iItnY5l0cFUzZxGXVR8CAC1KJm17z-OvGXN9naEsn7lQ-OWUmAGbpgWposM0U8eP4sSEO6nxc2FLDiaU1R0XF697LSCLnSmE88PR06qezR5rk797lzzZnQJGFFFyxEyDxKUs85KqOfEhkhlmcIhcKdaNIO8Ovcz9-QcH98G3AaYvdyturdPgkahwOzr4ZjZafPfr7HlayfUvbeYM4nD-nfXhW-xJPl2Eyf8XswDdYLmwU4wahiW2vEFiKj0Otcky1bZixPwPLV7MjGIQH98G1Gy5Kf-7b8NmElOqi1V7yIzOVahE9ULugqjueiV7RbyO3hBsHbocyACa1aginDFuAYUCEZabJYJh7vMq5_NH6ktJIZPZPXFjRumpyRRTusr-V2KbFJmne78y4CDG7uv5yAhLdf0229gTpBARb36CgWRoDpY5wFmiGo75fZl") + String(avatarRule(format).replaceAll("{{user}}", sxT("uXNWE__i"))) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
function buildAvatarPromptRequest({ persona = {}, format = "nai5-natural", target = "user" } = {}) {
    const text = String(persona?.text || "").trim();
    if (!text)
        throw new Error(sxT("nmwF0Ydh9BmihEnNruwsckKxW7FljFunQVwMs_TYhszyrJ5yd8v"));
    const data = { persona: { name: String(persona?.name || "").trim().slice(0, 60), text: text.slice(0, 20000) } };
    if (target === "lore" && !data.persona.name)
        throw new Error(sxT("S5L3iFeV45JvhPyHuZEJyDyp0XtfXL3uE_SEOXasbna"));
    const system = target === "char" ? CHAR_SYSTEM : target === "lore" ? LORE_SYSTEM : SYSTEM;
    return { systemPrompt: system(normalizeAvatarFormat(format) || "nai5-natural"), userPrompt: JSON.stringify(data), maxOutputTokens: 1600 };
}
function parseAvatarPromptReply(raw, format = "nai5-natural") {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
    const result = parseAvatarPrompt(avatarSectionOf(text) || text, format);
    if (!result.tags && !result.nl)
        throw new Error(sxT("qJdoveRRdqCtN72ZYRF3oEqKXYzyzh4YqLu0GhdQ5mGTm4"));
    return result;
}
const WARDROBE_TITLE = sxT("Cs5_tw");
const CLOTHING = new RegExp(sxT("xYMAXe0k2eDVwus4mU_kQ2-EIAKTyBLf3ZHzyImtdM13l0xFybCEG9PK4XtozIe6lWX22QK1Rukd4taBbp0unieyFLj3rVfK6j2eIxqZ_x7wiV9GH2QfWa4T1LMkvGdK-TO-IXjYKBBOuStUq1Mktw"), "");
const OTHER = new RegExp(sxT("jb29gE_IoHXKQVq3mWq6XsQOdg8jM1sETYuNKKRaKepAG0OULyprLKFZ2pu9id8QLy1aZxWC_b4VHMXgbirjmYoiOYKnQGWE71BbHAqD4J0osCPD9H2Va-b_oC_Wd7TWIwn1kafuwwxo2xYqMSpXxoOMSVP8DlkZeQ7SLtiTTDnINEKBKWIrxjdi8uWO25MH9wD0J3KoL-sM8Lq1PuXkFKInZl64B8NSlCYgS1nREoljZCWJdnB5oF8wBXLWPlzmIgubzBANx_o7lV2Y_hSRwylrjUvDxI9KZGDYp6ias8TEOV2IcUPat37tmLE8oXV0Ww_6UmzS1z2lbuaCvorN5FFKh0Xbx4"), "");
const HASHES = /^ {0,3}(#{1,6})[ \t]*(.+?)[ \t]*#*[ \t]*$/;
const BOLD = new RegExp(sxT("fsJRE1n8ts76vlFlVzOvPV2F3hitKH3EOIPsZiS_UdztLEUzenrwQ60hsQa6kfjPdQRxs_5YrJXP_zZfGzoC2aeZc_nFwrfkHW9zjj10C_kwS_MOQ8JFM8T-c3Gt9-dlFCAM3_jlh0bQtif34ut4OTMwldFYTZtDvlUG7F6LqDZANTrPZjZDTExq7-7XtSPQir2sBAppKZQQkbiCk6eVDiDO1Xzax-weJ4zyBJZ3aw0Knzi660_cncW8iLm"), "");
const PLAIN = new RegExp(sxT("NgYD2dKdqODDw1X6pf8Shl78HgbbQI3aWb4tuJVJKRLRhtqs874uneB050QEyWsnDbAbDMI9Wv-1x9EhWmEWKBwQmcAa_WsMxprwhwhtQzTt_XXq4qwSry5VJUjv9JqTFmiC9rv9UA0V2xquNgp83_SyeVo_xX_oUfVNE4"), "");
const tidy = label => label.replace(/\*\*/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').replace(new RegExp(sxT("JFPGOPkzyi23RVC-11M664"), ""), '').trim();
function labelOf(line) {
    let match = line.match(HASHES);
    if (match)
        return { label: tidy(match[2]), level: match[1].length };
    match = line.match(BOLD);
    if (match && (match[3] || match[4] || !match[5].trim()))
        return { label: tidy(match[2]), level: match[1] ? 8 : 7 };
    match = line.match(PLAIN);
    if (match)
        return { label: tidy(match[1]), level: 7 };
    return null;
}
const squeeze = lines => lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
function carveWardrobe(body) {
    const keep = [];
    const wardrobe = [];
    let start = 0;
    for (const line of String(body || '').replace(/\r\n?/g, '\n').split('\n')) {
        const found = labelOf(line);
        if (found) {
            if (CLOTHING.test(found.label))
                start = start ? Math.min(start, found.level) : found.level;
            else if (start && (found.level < start || OTHER.test(found.label)))
                start = 0;
        }
        (start ? wardrobe : keep).push(line);
    }
    const text = squeeze(wardrobe);
    if (text.split('\n').length < 2 && !new RegExp(sxT("0Bf5xlvzhwGBEiPJlg8A8h2g"), "").test(text))
        return { keep: String(body || '').trim(), wardrobe: '' };
    return { keep: squeeze(keep), wardrobe: text };
}
const CORE_TITLES = Object.freeze([sxT("ZNY99OjuNfI"), sxT("4N2v-RKn42y"), sxT("zQuTBI")]);
const SKIP_TITLES = Object.freeze([sxT("OSjCgpD5UfC"), VERSE_TITLE, AVATAR_TITLE]);
function withWardrobe(sections) {
    const out = [];
    for (const section of sections) {
        if (section.title !== sxT("4N2v-RKn42y")) {
            out.push(section);
            continue;
        }
        const { keep, wardrobe } = carveWardrobe(section.body);
        out.push(wardrobe ? { ...section, body: keep } : section);
        if (wardrobe)
            out.push({ title: WARDROBE_TITLE, body: wardrobe });
    }
    return out;
}
function joinSections(sections) {
    return sections.map(section => (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body))).join('\n\n').trim();
}
const personaName = text => fieldValue(text, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40);
function planWrite(output, { skip = [] } = {}) {
    const name = personaName(output);
    const avoid = [...skip, name];
    const all = splitSections(unfoldVerse(output));
    const verse = cleanVerse(all.find(section => section.title === VERSE_TITLE && section.body)?.body);
    const whole = all.filter(section => section.title && section.body && !SKIP_TITLES.includes(section.title));
    const sections = withWardrobe(whole);
    const core = sections.filter(section => CORE_TITLES.includes(section.title));
    const rest = sections.filter(section => !CORE_TITLES.includes(section.title))
        .map(section => ({ ...section, keys: sectionKeys(section.title, section.body, { skip: avoid }) }));
    return {
        name,
        verse,
        core,
        rest,
        fullText: joinSections(whole) || String(output || '').trim(),
        coreText: joinSections(core),
    };
}
function planSlim(description, { skip = [] } = {}) {
    const leaves = section => !!section.title && !!section.body && !CORE_TITLES.includes(section.title) && !SKIP_TITLES.includes(section.title);
    const avoid = [...skip, personaName(description)];
    const sections = withWardrobe(splitSections(description));
    const rest = sections.filter(leaves).map(section => ({ ...section, keys: sectionKeys(section.title, section.body, { skip: avoid }) }));
    const keep = sections.filter(section => !leaves(section));
    const keepText = keep.map(section => (section.title ? (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body)).trim() : section.body)).filter(Boolean).join('\n\n').trim();
    return { rest, keepText, canSplit: rest.length > 0 && keep.some(section => CORE_TITLES.includes(section.title)) };
}
const split = Object.freeze(Object.defineProperty({
    __proto__: null,
    CORE_TITLES,
    personaName,
    planSlim,
    planWrite
}, Symbol.toStringTag, { value: 'Module' }));
const NAME = 'backups';
const MAX_BACKUPS = 3;
const MAX_CHARS = 60000;
const clean = list => (Array.isArray(list) ? list.filter(item => item && typeof item.id === 'string') : []);
const newest = list => list.sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0)).slice(0, MAX_BACKUPS);
const leftover = () => clean(getSettings().backups);
const moveOld = once(async () => {
    const settings = getSettings();
    if (!Array.isArray(settings.backups))
        return;
    const old = leftover();
    if (old.length) {
        await updateJson(NAME, current => {
            const byId = new Map();
            for (const item of [...old, ...clean(current)]) {
                const before = byId.get(item.id);
                if (!before || (Number(item.at) || 0) >= (Number(before.at) || 0))
                    byId.set(item.id, item);
            }
            return newest([...byId.values()]);
        });
        if (!clean(await readJson(NAME)).length)
            return;
    }
    delete settings.backups;
    saveSettings();
});
async function list() {
    await moveOld();
    try {
        const saved = clean(await readJson(NAME));
        return saved.length ? saved : leftover();
    }
    catch (error) {
        report(error);
        return leftover();
    }
}
async function addBackup({ id, name, description }, extra = {}) {
    if (!String(description || '').trim())
        return false;
    await moveOld();
    const entry = { id, name, description: String(description).slice(0, MAX_CHARS), at: Date.now(), ...extra };
    try {
        await updateJson(NAME, current => [entry, ...clean(current).filter(item => item.id !== id)].slice(0, MAX_BACKUPS));
        return true;
    }
    catch (error) {
        report(error);
        return false;
    }
}
async function noteBackup(id, extra) {
    await moveOld();
    try {
        await updateJson(NAME, current => {
            const saved = clean(current);
            const backup = saved.find(item => item.id === id);
            if (!backup)
                return undefined;
            Object.assign(backup, extra);
            return saved;
        });
    }
    catch (error) {
        report(error);
    }
}
async function backupFor(id) {
    return (await list()).find(item => item.id === id) || null;
}
async function dropBackup(id) {
    await moveOld();
    try {
        await updateJson(NAME, current => {
            const saved = clean(current);
            const kept = saved.filter(item => item.id !== id);
            if (kept.length === saved.length)
                return undefined;
            return kept.length ? kept : null;
        });
    }
    catch (error) {
        report(error);
    }
}
let listTimer = 0;
function refreshWorldListLater(bookName) {
    const run = () => {
        clearTimeout(listTimer);
        listTimer = setTimeout(() => { refreshWorldList(bookName); }, 2500);
    };
    if (!isPanelOpen()) {
        run();
        return;
    }
    const stop = watchPanel(open => {
        if (!open) {
            stop();
            run();
        }
    });
}
async function writeIntoBook(bookName, write) {
    const listed = worldBookNames().includes(bookName);
    const result = await write();
    if (!listed)
        refreshWorldListLater(bookName);
    return result;
}
async function playAfter(output, personaId) {
    try {
        return await (await import("./chat.js?v=0.85.0").then(n => n.dU)).linkAfterWrite(output, personaId);
    }
    catch {
        return '';
    }
}
async function avatarAfter(output, personaId, isNew) {
    try {
        const { afterWrite } = await import("./apply2.js?v=0.85.0");
        return await afterWrite({ output, personaId, isNew });
    }
    catch {
        return '';
    }
}
async function linkAfter(personaId, linkTo) {
    if (!linkTo?.avatar)
        return '';
    try {
        const { taken } = await linkCard(personaId, linkTo.avatar);
        const from = [...new Set(taken.map(item => item.from).filter(Boolean))];
        return (sxT("pYxLGMP5qxw4qw") + String(linkTo.name) + sxT("zLzWECQM5JYQN5NkZW7") + String(from.length ? (sxT("uMEcJwBsYsBWkEiV") + String(from.map(name => (sxT("XOk") + String(name) + sxT("Xqk"))).join('')) + sxT("pNItMPpnijU")) : ''));
    }
    catch (error) {
        return (sxT("uMERLnFRYsAoK3ZK") + String(linkTo.name) + sxT("HQDTEmUH") + String(errorText(error)) + sxT("Tz7"));
    }
}
async function writePersona({ output, target, mode, switchTo, personaId = '', group = '', linkTo = null, keepBook = false, rename = false, made = null }) {
    const wantsSplit = mode === 'split';
    const plan = planWrite(output, wantsSplit ? { skip: speakerNames() } : {});
    const split = wantsSplit && plan.core.length > 0 && plan.rest.length > 0;
    const description = split ? plan.coreText : plan.fullText;
    if (!description.trim())
        throw new Error(sxT("8vXbjyM985KpY--PX_fYOpz1qVf"));
    if (target === 'new') {
        const name = plan.name || sxT("76I2E_Fc");
        let book = '';
        if (split) {
            book = freeBookName(name, plan.verse);
            await writeIntoBook(book, () => writeSectionsToBook(book, plan.rest));
        }
        const groupName = group || (getSettings().reference.enabled ? String((await currentCharacter())?.name || '').trim() : '');
        const id = await createPersona({ name, description, lorebook: book, onReady: newId => {
                if (groupName)
                    assignGroup(newId, groupName);
            } });
        rememberVerse(id, plan.verse);
        if (made)
            Object.assign(made, { id, name });
        const switched = switchTo ? await switchPersona(id) : false;
        const linked = await linkAfter(id, linkTo);
        const face = `${await avatarAfter(output, id, true)}${await playAfter(output, id)}`;
        return (sxT("Itjyap25oNtCPjZK") + String(name) + sxT("Xqk") + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + String(switched ? sxT("zNKuNK9g777TsRjTjW9") : '') + String(linked) + String(face) + sxT("4Kk"));
    }
    const persona = target === 'persona' ? await readPersona(personaId) : await currentPersona();
    if (!persona)
        throw new Error(target === 'persona' ? sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5") : sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    await snapPersona(persona.id, sxT("MSxqdvOkVTf"), { force: true });
    let book = '';
    if (split) {
        book = persona.lorebook || newBookName({ ...persona, name: persona.name || plan.name }, plan.verse);
        await writeIntoBook(book, () => writeSectionsToBook(book, plan.rest));
    }
    await addBackup(persona);
    await writePersonaDescription(persona.id, description, { lorebook: book });
    rememberVerse(persona.id, plan.verse);
    let retired = 0;
    if (!split && !keepBook && persona.lorebook) {
        try {
            const uids = await setSectionsEnabled(persona.lorebook, false);
            retired = uids.length;
            if (retired)
                await noteBackup(persona.id, { retired: { book: persona.lorebook, uids } });
        }
        catch {
            retired = -1;
        }
    }
    const renamedFrom = target === 'current' || rename ? await followName(persona, plan.name) : '';
    const linked = await linkAfter(persona.id, linkTo);
    const where = persona.id === await currentPersonaId() ? sxT("OiHndUOkVTf") : sxT("ei94Dw");
    const old = retired > 0 ? (sxT("pYw3GgAu-AC4qw") + String(persona.lorebook) + sxT("zLA9pB7mrjmGTjSZxlG") + String(retired) + sxT("27dKhfVDRd99w4")) : retired < 0 ? (sxT("pYw3GgAu-AC4qw") + String(persona.lorebook) + sxT("_WCAWDFDn5m_DTs1sUT7QcsSDRKuHeGWcaxhmC_t1aJzp3-72mFsUumKPyf")) : '';
    const renamed = renamedFrom ? (sxT("pYw_dsMyrAC4qw") + String(renamedFrom) + sxT("plfNWo5tlAC4qw") + String(plan.name) + sxT("Xqk")) : '';
    const face = `${await avatarAfter(output, persona.id, false)}${await playAfter(output, persona.id)}`;
    return (sxT("a_4OSXTr") + String(where) + sxT("XOk") + String(renamedFrom ? plan.name : persona.name) + sxT("Xqk") + String(renamed) + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + String(old) + String(linked) + String(face) + sxT("4Kk"));
}
async function followName(persona, name) {
    const before = personaName(persona.description);
    if (!name || !before || name === before || persona.name !== before)
        return '';
    try {
        if (!await renamePersona(persona.id, name))
            return '';
    }
    catch {
        return '';
    }
    await noteBackup(persona.id, { renamedFrom: before });
    return before;
}
async function undoInfo() {
    const persona = await currentPersona();
    const backup = persona ? await backupFor(persona.id) : null;
    return backup ? { persona, backup } : null;
}
async function undoWriteOf(personaId) {
    const backup = await backupFor(personaId);
    const persona = personaById(personaId);
    if (!backup || !persona)
        throw new Error(sxT("8vXbjyM985K7smX4X_dtxE60qVf"));
    await snapPersona(personaId, sxT("fnrS-_6gq57"));
    await writePersonaDescription(personaId, backup.description);
    if (backup.retired)
        try {
            await setSectionsEnabled(backup.retired.book, true, backup.retired.uids);
        }
        catch { }
    if (backup.added)
        try {
            await removeSections(backup.added.book, backup.added.titles);
        }
        catch { }
    let renamedBack = false;
    if (backup.renamedFrom)
        try {
            renamedBack = await renamePersona(personaId, backup.renamedFrom);
        }
        catch { }
    await dropBackup(personaId);
    return (sxT("a_4TDjg9") + String(renamedBack ? backup.renamedFrom : persona.name) + sxT("sUaIgZrb9WU") + String(renamedBack ? sxT("Yu0rZwNA") : '') + sxT("C8OIq4") + String(backup.added ? sxT("zJ7bV4") : sxT("WHhh4y")) + sxT("nO0V0IMXWdQBqw"));
}
async function undoLastWrite() {
    const info = await undoInfo();
    if (!info)
        throw new Error(sxT("8vXbjyM985K7smX4X_dtxE60qVf"));
    return undoWriteOf(info.persona.id);
}
const write = Object.freeze(Object.defineProperty({
    __proto__: null,
    refreshWorldListLater,
    undoInfo,
    undoLastWrite,
    undoWriteOf,
    writeIntoBook,
    writePersona
}, Symbol.toStringTag, { value: 'Module' }));
const made = new Set();
function freeCopyName(book, mark) {
    const taken = new Set([...worldBookNames(), ...made]);
    const base = ("" + String(book) + sxT("T67") + String(mark) + sxT("Tz7"));
    if (!taken.has(base))
        return base;
    for (let n = 2; n < 100; n += 1)
        if (!taken.has(("" + String(book) + sxT("T67") + String(mark) + " " + String(n) + sxT("Tz7"))))
            return ("" + String(book) + sxT("T67") + String(mark) + " " + String(n) + sxT("Tz7"));
    return ("" + String(book) + sxT("T67") + String(mark) + " " + String(Date.now()) + sxT("Tz7"));
}
async function copyBook(book, mark = sxT("cYLozw")) {
    const data = await loadRawWorldBook(book);
    if (!data)
        throw new Error((sxT("4Y-GgqRkhn4") + String(book) + sxT("ceizbx8jbM9_UFZRZRyxgArX-32F_4")));
    const name = freeCopyName(book, mark);
    await saveWorldBook(name, JSON.parse(JSON.stringify(data)));
    made.add(name);
    refreshWorldListLater(name);
    return name;
}
async function saveNewBook(book, data) {
    const taken = new Set([...worldBookNames(), ...made]);
    let name = book;
    for (let n = 2; taken.has(name); n += 1)
        name = ("" + String(book) + sxT("T67") + String(n) + sxT("Tz7"));
    await saveWorldBook(name, data);
    made.add(name);
    refreshWorldListLater(name);
    return name;
}
async function sharedWith(personaId, book) {
    if (!book)
        return [];
    const current = await currentPersona();
    return listPersonas()
        .map(persona => (persona.id === current?.id ? current : persona))
        .filter(persona => persona.id !== personaId && persona.lorebook === book)
        .map(persona => persona.name || sxT("WEHjZbW4"));
}
async function splitBook(personaId, book) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const name = await copyBook(book);
    await writePersonaDescription(personaId, persona.description, { lorebook: name });
    return name;
}
async function ownStatus(from, to, book) {
    try {
        const { recordOf, readLooks } = await import("./chat.js?v=0.85.0").then(n => n.dQ);
        const record = recordOf(from);
        const saved = record ? await readLooks(book) : null;
        if (!saved)
            return;
        const { installStatus, setStatusOn } = await import("./install.js?v=0.85.0");
        await installStatus({ personaId: to, plan: saved.plan, looks: saved.looks, look: record.look, tod: record.tod, store: record.store });
        if (!record.on)
            await setStatusOn(to, false);
    }
    catch (error) {
        console.warn(sxT("spVJc3-qBFh3maLwWvyw0nUNGZUsg0yEHB9PpI"), error);
    }
}
async function duplicatePersona(id, { mark = sxT("cYLozw") } = {}) {
    const persona = await readPersona(id);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const book = persona.lorebook ? await copyBook(persona.lorebook, mark) : '';
    const group = resolveGroup(persona, readFacts());
    const title = !persona.title ? mark : mark !== sxT("cYLozw") && persona.title.split(' · ').includes(mark) ? persona.title : `${persona.title} · ${mark}`;
    const newId = await createPersona({ name: persona.name, description: persona.description, title, lorebook: book, avatarFrom: id, place: persona.place, onReady: fresh => {
            if (group)
                assignGroup(fresh, group);
        } });
    if (book)
        await ownStatus(id, newId, book);
    const { linkOf, setLink } = await import("./chat.js?v=0.85.0").then(n => n.dU);
    if (linkOf(id))
        await setLink(newId, linkOf(id));
    try {
        await refreshPersonaList(newId);
    }
    catch { }
    return { id: newId, name: persona.name, title, book };
}
const LEFT = sxT("m3b7U7FzUtABzOqNe50sHkg104qIeg8SzR0RPcovwkpAYrRtQ083PXpUU39E6V0YmKw");
async function discard({ id, book }) {
    const { done } = await (await import("./idle.js?v=0.85.0").then(n => n.aU)).deletePersonas([id]);
    if (done.length && book)
        await removeWorldBook(book).catch(() => false);
}
async function ownCopy(by, chat) {
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    if (penOf().copy?.id === persona.id)
        return null;
    const made = await duplicatePersona(persona.id, { mark: ("" + String(by) + sxT("0zRAzFsW")) });
    if (chatNow() !== chat) {
        await discard(made);
        throw new Error(LEFT);
    }
    const meta = getContext().chatMetadata;
    const lock = typeof meta?.persona === 'string' ? meta.persona : '';
    const moved = await switchPersona(made.id).catch(() => false);
    if (!moved || await currentPersonaId() !== made.id) {
        await discard(made);
        throw new Error(sxT("6hr1D2gl2JXRma3a_siCsdxqcXjzqCOz0napnpaN17HvIwiDQwPfUy"));
    }
    if (chatNow() !== chat) {
        await switchPersona(persona.id);
        await discard(made);
        throw new Error(LEFT);
    }
    await lockPersonaToChat();
    getSettings().penCopies[made.id] = persona.id;
    await saveSettingsNow();
    await savePen(state => { state.copy = { id: made.id, from: persona.id, lock }; });
    moveLog(persona.id, made);
    return made;
}
const plainBook = async (book) => {
    const data = book ? await loadRawWorldBook(book) : null;
    return JSON.stringify(Object.entries(data?.entries || {}).filter(([, entry]) => !new RegExp(sxT("F9fMVsZ1Qf_Zzw"), "").test(String(entry?.comment || ''))).sort(([a], [b]) => Number(a) - Number(b)).map(([uid, { content, key, disable, constant }]) => [uid, content, key, !!disable, !!constant]));
};
async function sameShape(a, b) {
    return String(a.description).trim() === String(b.description).trim() && !!a.lorebook === !!b.lorebook && await plainBook(a.lorebook) === await plainBook(b.lorebook);
}
async function dropCopy() {
    const { copy, done } = penOf();
    if (!copy || done.some(item => item.areas.includes('persona')) || await currentPersonaId() !== copy.id)
        return false;
    const [mine, old] = [await readPersona(copy.id), personaById(copy.from)];
    if (!mine || !old || !await sameShape(mine, old))
        return false;
    const ctx = getContext();
    delete ctx.chatMetadata.persona;
    if (!await switchPersona(copy.from)) {
        ctx.chatMetadata.persona = copy.id;
        return false;
    }
    if (copy.lock === copy.from)
        await lockPersonaToChat();
    else if (copy.lock && personaById(copy.lock))
        ctx.chatMetadata.persona = copy.lock;
    delete getSettings().penCopies[copy.id];
    await saveSettingsNow();
    await savePen(state => { state.copy = null; });
    moveLog(copy.id, { id: old.id, name: old.name, book: old.lorebook });
    await discard({ id: copy.id, book: mine.lorebook });
    return true;
}
const loadCore = () => import("./assistantCharEdit.js?v=0.85.0");
const live = () => import("./boot.js?v=0.85.0").then(n => n.ar).then(module => module.goLive()).then(module => module.tell());
const changesOf = stroke => [{ target: stroke.target, edit: { before: stroke.before, after: stroke.after, grow: stroke.grow, head: stroke.head }, main: true }, ...stroke.follow.map(one => ({ target: one.target, edit: { before: one.before, after: one.after } }))];
const fits = async (stroke) => writeAll(await loadCore(), changesOf(stroke), { dry: true }).then(() => true, () => false);
const recordOf = (item, { was, now, undo }, version) => ({ id: item.id, by: item.by, she: !!item.she, was, now, ...(version ? { version } : {}), areas: [...new Set([areaOf(item.stroke.target), ...undo.map(one => areaOf(one.target))])], undo, stroke: item.stroke, show: item.show });
async function guarded(item, run) {
    if (item.busy)
        return false;
    Object.assign(item, { busy: true, error: '' });
    notify();
    let ok = true;
    try {
        await run();
    }
    catch (error) {
        ok = false;
        item.error = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
    }
    item.busy = false;
    notify();
    return ok;
}
const here = item => {
    if (chatNow() !== item.chat)
        throw new Error(sxT("meT6Zhj-aSLn_aLvAEkzjPidRcYCc19xjnj1Vo6eS5TUqBDgzo3uv0Y5"));
};
async function agree(id) {
    const item = findItem(id);
    if (!item?.stroke || item.status === 'written')
        return true;
    return guarded(item, async () => {
        here(item);
        await ensureNotGenerating();
        const core = await loadCore();
        const changes = changesOf(item.stroke);
        const areas = new Set(changes.map(change => areaOf(change.target)));
        await writeAll(core, changes, { dry: true });
        if (areas.has('persona')) {
            const made = await ownCopy(item.by, item.chat);
            if (made)
                item.kept = [made.name, made.title].filter(Boolean).join(' · ');
            await snapPersona(await currentPersonaId(), sxT("YpX1fGbN-6k"));
        }
        const version = areas.has('card') ? (await (await import("./chat.js?v=0.85.0").then(n => n.dK)).forkForChat(currentCardAvatar(), ("" + String(item.by) + sxT("0zRAzFsW")))).id : '';
        here(item);
        const done = await writeAll(core, changes);
        await savePen(state => { state.done = [...state.done.filter(one => one.id !== item.id), recordOf(item, done, version)]; });
        Object.assign(item, { status: 'written', now: done.now });
        await live();
    });
}
function refuse(id) {
    const item = findItem(id);
    if (!item?.stroke || item.status !== 'open' || item.busy)
        return;
    Object.assign(item, { status: 'denied', error: '' });
    notify();
}
async function takeBack(id) {
    const item = findItem(id);
    if (!item?.stroke || item.status !== 'written')
        return true;
    return guarded(item, async () => {
        here(item);
        await ensureNotGenerating();
        const mine = penOf().done.find(one => one.id === item.id);
        if (!mine)
            throw new Error(sxT("78ItVTjVUefOSyJnDLOohHg-sRczB6kKuWOtHQNQjZI2SgZkgDjPtKF5C91Mh1DPmKw"));
        if (mine.areas.includes('persona') && penOf().copy?.id !== await currentPersonaId())
            throw new Error((sxT("WT44QfvA9DbFz5LH8aG") + String(mine.by) + sxT("GigasHOuC3KzxdPhkYmQASoRKHjRMJ7ib3_W5_a9kNuX0xkDQ0SojvFcUjaAs3Ui")));
        await undoAll(mine.undo);
        const { done } = await savePen(state => { state.done = state.done.filter(one => one.id !== item.id); });
        Object.assign(item, { status: 'open', kept: '' });
        await live();
        if (mine.areas.includes('persona'))
            await dropCopy();
        if (mine.areas.includes('card') && !done.some(one => one.areas.includes('card'))) {
            const { CHAT_KEY, dropOnly } = await import("./chat.js?v=0.85.0").then(n => n.dK);
            const { getContext } = await import("./boot.js?v=0.85.0").then(n => n.ao);
            await dropOnly(currentCardAvatar(), getContext().chatMetadata[CHAT_KEY]).catch(() => { });
        }
    });
}
async function agreeAll(run) {
    const late = item => (areaOf(item.stroke.target) === 'persona' ? 0 : areaOf(item.stroke.target) === 'card' ? 1 : 2);
    for (const item of penItems(run).filter(one => one.status === 'open').sort((a, b) => late(a) - late(b)))
        await agree(item.id);
}
async function takeAllBack(run) {
    const order = penOf().done.map(one => one.id);
    for (const item of penItems(run).filter(one => one.status === 'written').sort((a, b) => order.indexOf(b.id) - order.indexOf(a.id)))
        await takeBack(item.id);
}
const SVG_NS = 'http://www.w3.org/2000/svg';
function stroke(box, path) {
    const node = document.createElementNS(SVG_NS, 'svg');
    for (const [key, value] of Object.entries({ viewBox: box, preserveAspectRatio: 'none', 'aria-hidden': 'true' }))
        node.setAttribute(key, value);
    const line = document.createElementNS(SVG_NS, 'path');
    line.setAttribute('d', path);
    node.append(line);
    return node;
}
const slash = () => stroke('0 0 16 20', 'M14.5 1.5C10 7 6 13 1.5 18.5');
const caret = () => stroke('0 0 10 8', 'M1 7.2L5 1.2 9 7');
const MARK = {
    same: piece => piece.old,
    swap: piece => h('span', { class: 'sx-pen-swap' }, h('del', { text: piece.old }), slash(), h('ins', { text: piece.now })),
    add: piece => h('span', { class: 'sx-pen-add' }, caret(), h('ins', { text: piece.now })),
    cut: piece => h('span', { class: 'sx-pen-cut' }, h('del', { text: piece.old }), slash()),
};
const grown = show => (show.grow ? h('span', { class: 'sx-pen-grow', text: show.grow }) : null);
function sentence(item) {
    const { show, status } = item;
    const line = (...children) => h('p', { class: 'sx-pen-text' }, children);
    if (status === 'denied')
        return line(lineOf$2(show, 'old').trimStart());
    if (status === 'written') {
        const now = named(item.now, true);
        if (now && !show.lead.startsWith('…') && !show.tail.endsWith('…') && !now.startsWith((lineOf$2(show) + show.grow).trim()))
            return line(now);
        return line(show.lead.trimStart(), show.pieces.map(piece => (piece.kind === 'same' ? piece.old : piece.now ? h('b', { text: piece.now }) : null)), show.tail, show.grow);
    }
    return line(show.lead.trimStart(), show.pieces.map(piece => MARK[piece.kind](piece)), show.tail, grown(show));
}
function follows(item, repaint) {
    const { follow } = item.show;
    if (!follow.length || item.status === 'denied')
        return null;
    const toggle = h('button', { type: 'button', class: 'sx-pen-more', attrs: { 'aria-expanded': String(!!item.open) }, on: { click: () => { item.open = !item.open; repaint(); } } }, h('span', { text: item.open ? (sxT("zUJ10_cklfUfzw") + String(follow.length) + sxT("v_6h4w")) : (sxT("uxNqVgla") + String(follow.length) + sxT("27-L-_400fZaJI")) }), icon(item.open ? 'down' : 'right', 13));
    if (!item.open)
        return toggle;
    return [toggle, h('div', { class: 'sx-pen-also' }, follow.map(one => h('p', null, one.where !== item.stroke.where ? h('small', { text: one.where }) : null, one.pieces.map(piece => (piece.kind === 'same' ? piece.old : [piece.old ? h('del', { text: piece.old }) : null, piece.now ? h('ins', { text: piece.now }) : null])))))];
}
const link = (text, run, disabled, kind) => h('button', { type: 'button', text, disabled: !!disabled, dataset: kind ? { kind } : {}, on: { click: run } });
function foot(item, ta) {
    const { stroke: { note, deny }, status, busy } = item;
    const say = text => h('p', { class: 'sx-pen-note', text });
    if (status === 'written')
        return [h('p', { class: 'sx-pen-okay' }, icon('check', 15), h('span', { text: (sxT("gs7") + String(ta) + sxT("O_YwxyV9HdapUYx8yODgx_ip9M4")) })), h('span', { class: 'sx-pen-acts' }, link(busy ? sxT("WuGfVlAm") : sxT("FkzIq4"), () => takeBack(item.id), busy))];
    if (status === 'denied')
        return [say(deny || note), h('span', { class: 'sx-pen-acts' }, link(busy ? sxT("WuGOSPAm") : (sxT("I8kWnVYt5_U") + String(ta)), () => agree(item.id), busy))];
    return [say(note), h('span', { class: 'sx-pen-acts' }, link(sxT("HAzOKD2K"), () => refuse(item.id), busy), link(busy ? sxT("WuGOSPAm") : (sxT("gs7") + String(ta)), () => agree(item.id), busy, 'yes'))];
}
const row$1 = (item, ta, repaint) => h('div', { class: 'sx-pen-item', dataset: { state: item.status } }, h('small', { class: 'sx-pen-where', text: item.stroke.where }), sentence(item), follows(item, repaint), item.stroke.heavy && item.status === 'open' ? h('small', { class: 'sx-pen-where', text: ("" + String(ta) + sxT("WQgGQUEXAAlSnjolaXRpYZMU")) }) : null, h('div', { class: 'sx-pen-foot' }, foot(item, ta)), item.kept ? h('p', { class: 'sx-pen-kept', text: (sxT("edMjFdcypdR21XOzr2dCFO6usm0M_4") + String(item.kept) + sxT("qR__6PqDdSNqkYJzdCUbmJtNAUKiBiOyhi1IPV0mycXC2nB3sOOA7sY5")) }) : null, item.error ? h('p', { class: 'sx-as-say sx-as-note', text: item.error }) : null);
function penCard({ pen }, repaint) {
    const ta = pen.she ? sxT("uPC") : sxT("jD4");
    const items = penItems(pen.run);
    const working = items.some(item => item.busy);
    const open = items.filter(item => item.status === 'open');
    const written = items.filter(item => item.status === 'written');
    const say = pen.say ? (sxT("XOk") + String(pen.say) + sxT("Xqk")) : items.length ? ("" + String(ta) + sxT("SZ1UALzXuGnZHqpQxOBaZ0-O")) : '';
    const card = h('div', { class: 'sx-as-card sx-pen', dataset: { hue: 'coral' } }, h('div', { class: 'sx-pen-top' }, cover(pen.avatar, pen.by), h('div', null, h('b', { text: pen.by }), say ? h('small', { text: say }) : null)), items.map(item => row$1(item, ta, repaint)), items.length ? null : h('p', { class: 'sx-pen-none', text: ("" + String(ta) + sxT("2FFwSDPpW9VIvhx8Vv8-uGtSqVf")) }), pen.left ? h('div', { class: 'sx-pen-item', dataset: { state: 'left' } }, h('p', { class: 'sx-pen-text', text: pen.left.text }), pen.left.note ? h('div', { class: 'sx-pen-foot' }, h('p', { class: 'sx-pen-note', text: pen.left.note })) : null) : null, pen.lost ? h('p', { class: 'sx-pen-none', text: (sxT("uxNqVgla") + String(pen.lost) + sxT("dvyl1tRS_oYM9PZ_LHDC_-Ur7UjVGJXXuDCm2U83sU1fFBGdMw71EgqjRrlxXbUi")) }) : null);
    const wide = (text, run, main) => h('button', { type: 'button', class: `sx-btn${main ? ' sx-btn-primary' : ''} sx-chat-all`, text, disabled: working, on: { click: run } });
    if (open.length > 1)
        return [card, wide(working ? sxT("WuGOSPAm") : (sxT("ZgCMPw") + String(ta) + sxT("T67") + String(open.length) + sxT("IhDvkryH")), () => agreeAll(pen.run), true)];
    if (!open.length && written.length > 1)
        return [card, wide(working ? sxT("AeQ4MiqIOQ4") : sxT("lTmfV8dT"), () => takeAllBack(pen.run))];
    return [card];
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
    const tools = toolsPanel({ failed: error => failed(error), onPage, onListen: listen, onOpen: () => input.blur(), onChange: paintAsk,
        onToggle(on) { body.classList.toggle('sx-chat-aside', on && body.clientHeight < 150); } });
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
        const { listenNow } = await import("./listen.js?v=0.85.0");
        if (await listenNow(onLeave))
            return;
        const write = h('button', { type: 'button', class: 'sx-btn sx-chat-write', text: sxT("Hi8EdPpkEX9") });
        write.addEventListener('click', async () => {
            try {
                await (await import("./listen.js?v=0.85.0")).writeOne();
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
        if (item.inCrew || item.inPen)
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
        const node = row(item.head ? h('p', { class: 'sx-chat-topic', text: item.head }) : null, item.text ? h('p', { class: 'sx-as-say', text: item.text }) : null, item.tally ? h('p', { class: 'sx-as-say sx-chat-tally', text: (sxT("vxqQBR5K9DLpqj2XxlG") + String(item.tally) + sxT("apJzlfrqacW0roJGSRBXef2clbojzy")) }) : null, item.tip ? h('p', { class: 'sx-as-say sx-chat-tally', text: item.tip }) : null, item.crew ? crewView(item) : null, item.pen ? penCard(item, () => { shown = ''; paint(); }) : null, item.conflict ? h('p', { class: 'sx-as-say sx-chat-clash', text: item.conflict }) : null, item.edit || item.keys || item.group || item.line ? proposal(item) : null, item.run ? runButtons(item) : null, moreStory(item, busy));
        if (item.follow)
            node.classList.add('sx-as-follow');
        if (item.crew || item.pen)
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
        const asked = [...snap.log].reverse().find(item => item.who === 'user');
        doing = asked?.doing || (asked?.tool === 'crew' ? sxT("WuHAVu_i") : sxT("BZqzvI"));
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
const BIG_KEY = 'totos_chatwin_big_v1';
const TABS = [['supplement', sxT("CVVRdvOkVTf")], ['greeting', sxT("MSo9F9ORPE8")]];
let open = null;
let seen = 0;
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
    const moods = [own, greet?.greetingMood() || 'rest', cheats?.cheatMood() || 'rest'];
    setBallMood(moods.includes('think') ? 'think' : moods.includes('news') ? 'news' : 'rest');
}
watchSupplement(mood);
function toggleSupplement() {
    if (open) {
        open.close();
        return;
    }
    open = build(firstTab());
    mood();
}
async function showChatWindow(tab) {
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
    if (getSupplement().log.length > seen)
        return 'supplement';
    if (lastTab.chat && lastTab.chat === chatKey())
        return lastTab.tab;
    return 'supplement';
}
function build(startTab) {
    const body = h('div', { class: 'sx-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const tabs = h('div', { class: 'sx-chat-tabs', attrs: { role: 'tablist' } });
    let big = readUi('chatBig', BIG_KEY) === true;
    const sizeButton = h('button', { type: 'button', class: 'sx-icon-btn' });
    const seal = h('button', { type: 'button', class: 'sx-icon-btn', title: sxT("OJu9FWEd0F8"), attrs: { 'aria-label': sxT("OJu9FWEd0F8") }, on: { click: () => openPlugin() } }, h('span', { class: 'sx-seal', text: sxT("aP8") }));
    const head = h('header', { class: 'sx-chat-head', title: sxT("uSBAuhEdAgmcrQoM") }, h('i', { class: 'sx-chat-grip', attrs: { 'aria-hidden': 'true' } }), tabs, h('span', { class: 'sx-chat-icons' }, seal, iconButton('adjust', sxT("pKCqFH-6JXtWoI"), () => import("./sheet13.js?v=0.85.0").then(module => module.openSightSheet())), sizeButton, iconButton('minimize', sxT("QtXxJPreaAG"), () => close())));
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
                cheats = await import("./job2.js?v=0.85.0");
                cheats.watchCheat(mood);
            }
            const { cheatRoom } = await import("./page6.js?v=0.85.0");
            if (tab !== 'cheat' || !open)
                return;
            current = cheatRoom(body);
            return;
        }
        if (tab === 'version') {
            const { versionRoom } = await import("./page7.js?v=0.85.0");
            if (tab !== 'version' || !open)
                return;
            current = versionRoom(body);
            return;
        }
        if (!greet) {
            greet = await import("./flow2.js?v=0.85.0");
            greet.watchGreeting(mood);
        }
        const { greetingRoom } = await import("./chatTab.js?v=0.85.0");
        if (tab !== 'greeting' || !open)
            return;
        current = greetingRoom(body, foot);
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
export { speakerNames as $, ASKS as A, readCurrentReferences as B, CUT_REPLY as C, ASSISTANT_SETTINGS as D, isSolo as E, templateNote as F, freshInput as G, HELPERS as H, nextInput as I, matchBits as J, bodyHits as K, entryPoints as L, MAX_INPUT_CHARS as M, sightNow as N, watchTarget as O, PAGES as P, readWholePersona as Q, RELATIONS as R, SPECIAL_WORLDS as S, TARGET_OPTIONS as T, fillList as U, CUSTOM_GENDER_HINT as V, CUSTOM_GENDER_MAX as W, MODE_FIELDS as X, writeIntoBook as Y, renderReading as Z, freshKeys as _, applyTheme as a, targetInput as a$, cleanCustomLength as a0, normalizeSpecialWorld as a1, normalizeAvatarFormat as a2, buildSpecialWorldPrompt as a3, buildAvatarPromptSection as a4, specialWorldUserLine as a5, avatarUserLine as a6, AVATAR_TITLE as a7, sendWhole as a8, cutSuffix as a9, toEntries as aA, packBooks as aB, MAX_SOURCES as aC, bookRow as aD, templatePicked as aE, pickTemplate as aF, readCardReferences as aG, toContext as aH, compareVersions as aI, pinnedAt as aJ, CACHE_KEY as aK, SEEN_KEY as aL, LOOKS$1 as aM, resolvedTheme as aN, setLookChoice as aO, THEME_CHOICES as aP, setThemeChoice as aQ, lookChoice as aR, themeChoice as aS, hostTheme as aT, readPersonaIn as aU, readEntriesIn as aV, getGuided as aW, setOpening as aX, resetGuided as aY, setGuided as aZ, collectInput as a_, cardReference as aa, changeView as ab, personaParts as ac, linkedCards as ad, setLinkedCards as ae, duplicatePersona as af, COMMENT as ag, TITLE as ah, cardBooks as ai, readChatFrom as aj, chatLength as ak, editableParts as al, sharedWith as am, splitBook as an, readCurrentBooks as ao, readLastChat as ap, loreText as aq, skippedEntriesOf as ar, pickLorePerson as as, windowOf as at, recentStory as au, fits as av, personaLog as aw, notify as ax, loadBooks as ay, MAX_ENTRIES$1 as az, isNpcMode as b, CUSTOM_LENGTH$1 as b$, isOurs as b0, sameTemplate as b1, targetOfJob as b2, sceneGreeting as b3, genderText as b4, greetingPicker as b5, whoPicker as b6, templateLine as b7, stepNumber as b8, claimQuizJob as b9, isOn as bA, renderNav as bB, MAX_TARGETS as bC, removeTarget as bD, UNSET as bE, cardNow as bF, ensureMemberRows as bG, lookLine as bH, versionState as bI, sectionOf as bJ, getTrack as bK, syncTo as bL, watchTaps as bM, openRadio as bN, BACK_CHOICES as bO, setBack as bP, sightBack as bQ, BACK_MAX as bR, isOwnBack as bS, tagRows as bT, hideTag as bU, cleanTag as bV, sightSay as bW, planSlim as bX, addBackup as bY, saveNewBook as bZ, extractJson as b_, viewOf as ba, watchGuided as bb, watchTemplate as bc, openRewriteSheet as bd, REWRITE_HINT as be, planWrite as bf, sectionKeys as bg, personasLinkedTo as bh, backupFor as bi, undoWriteOf as bj, undoInfo as bk, undoLastWrite as bl, writePersona as bm, lineOf as bn, pieces as bo, visibleAt as bp, renderLines as bq, plain as br, avatarSectionOf as bs, parseAvatarPrompt as bt, buildAvatarPromptRequest as bu, parseAvatarPromptReply as bv, loreCandidates as bw, trackState as bx, setTrack as by, watchTrack as bz, isCharMode as c, cleanLength as c0, fieldLabel as c1, lengthText as c2, optionText as c3, worldModeFor as c4, sheet as c5, whole as c6, assistantParse as c7, cardWrite as c8, supplement as c9, story as ca, storyNote as cb, tools as cc, personaLinks as cd, panelRow$1 as ce, target as cf, source$1 as cg, collectInput$1 as ch, state$1 as ci, home as cj, panel as ck, split as cl, write as cm, window$1 as cn, openSheet as d, countPicker as e, radioGroup as f, parseSwap as g, parseChat as h, isPanelOpen as i, settingLabel as j, symbolKey as k, settingOptionLabel as l, momaLabel as m, notifyTarget as n, openPanel as o, parseQuiz as p, specialState as q, readReply as r, settingsGuideText as s, specialLabel as t, ensureCardRow as u, addTarget as v, watchPanel as w, getRelations as x, saveRelations as y, tapTwice as z };
