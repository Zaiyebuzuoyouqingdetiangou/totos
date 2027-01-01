import { sxT } from "../textTable.js?v=0.82.0";
import { L as h, M as iconButton, c as readWorldBook, N as isMachineEntry, O as icon, e as errorText, P as replace, t as fieldValue, Q as HEADING, R as appendAll, S as growing, T as autoGrow, U as copyText, V as formatCount, W as noteFreeze } from "./idle.js?v=0.82.0";
import { e as getSettings, d as saveDraft, h as readUi, V as VERSION, w as writeUi, g as getContext, i as inGroupChat, D as DEFAULT_MODES, y as rabbitPeek, z as clamp, A as nearestEdge, B as rabbitState, C as styleVersion, n as saveSettingsNow, E as setChatBall, G as checkRabbit, H as settleDraft, t as toast, I as ensureStyle } from "./boot.js?v=0.82.0";
import { c as characterBookNames, a as currentGroup, b as currentCardAvatar, d as currentCharacter, e as characterFields, s as switchGreeting, r as readGreetings, f as cleanName, p as personHits, l as looksLikePerson, g as fitsToPlay, h as guessGender, i as characterByAvatar, n as normalizeNpcCount, N as NPC_COUNT_RANGE, j as NPC_COUNTS, w as wholeNpcText, k as getJob, m as stopRevising, o as loadOutput, q as connectionSummary, t as stopJob, u as startJob, v as watchJob, x as parseNpcs, y as npcField, z as bringBack } from "./chat.js?v=0.82.0";
import { a as applyTheme, S as SPECIAL_WORLDS, b as SPECIAL_RULE_SOURCES, M as MAX_TRAIT_CHARS, c as MAX_RULES_CHARS, w as watchTrouble } from "./ball.js?v=0.82.0";
const STEP = 100;
const SCROLLER = '.sx-pick-cloud, .sx-rd-list, dialog.sx-sheet, .sx-body';
const running = new WeakMap();
function fillList(host, items, make, { step = STEP, before = [] } = {}) {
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
const CUSTOM_LENGTH = Object.freeze({ min: 1000, max: 15000, fallback: 3000 });
const cleanLength = value => {
    const number = Math.round(Number(String(value ?? '').replace(/[^\d.]/g, '')));
    return number > 0 ? Math.min(CUSTOM_LENGTH.max, Math.max(CUSTOM_LENGTH.min, number)) : CUSTOM_LENGTH.fallback;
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
const MARK = sxT("qfljf8J4Cp4");
async function readWholePersona(persona) {
    const description = String(persona?.description || '').trim();
    const moved = [];
    if (persona?.lorebook) {
        for (const entry of (await readWorldBook(persona.lorebook)) || []) {
            if (!entry.title.startsWith(MARK) || !entry.enabled || !entry.content.trim())
                continue;
            const title = entry.title.slice(MARK.length).trim();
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
        return (await import("./groupCard.js?v=0.82.0")).readGroupReferences(empty);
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
const target$1 = Object.freeze(Object.defineProperty({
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
function pickLorePerson({ list, current = null, onPick }) {
    openSheet(sxT("ERjttWcHqgqIz5TXj1w"), close => {
        const likely = list.filter(item => item.likely);
        const books = [...new Set(list.map(item => item.book))];
        const state = { query: '', filter: likely.length ? 'likely' : 'all' };
        const search = h('input', { type: 'search', placeholder: sxT("-60rZwNA"), attrs: { 'aria-label': sxT("-60rZwNA") } });
        const filters = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("ot2VyI") } });
        const cloud = h('div', { class: 'sx-pick-cloud', attrs: { role: 'group', 'aria-label': sxT("6SJGuAn4DBk") } });
        const isCurrent = item => current && item.book === current.book && item.uid === String(current.uid) && (item.card || '') === (current.card || '');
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
            if (!shown.length)
                replace(cloud, h('p', { class: 'sx-note', text: sxT("gYVZVstD3AREULbQTmZZO4") }));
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
        const { openEntryPicker } = await import("./entryPicker.js?v=0.82.0");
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
            const { groupRows } = await import("./groupCard.js?v=0.82.0");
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
        attrs: { inputmode: 'numeric', min: String(CUSTOM_LENGTH.min), max: String(CUSTOM_LENGTH.max), step: '500', 'aria-label': sxT("1KNb9Wl22_bhhI") },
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
const openList = async () => (await import("./sheet.js?v=0.82.0").then(n => n.s)).openTemplates();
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
        input.template = (await (await import("./store2.js?v=0.82.0")).templateNow()).text;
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
        const { taskInput } = await import("./taskInput.js?v=0.82.0");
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
const TABS = [['main', sxT("XtNdv4")], ['stage', sxT("yt9Wzw")], ['library', sxT("OswWCvOkVTf")], ['history', sxT("T8TmWUSEz5U")]];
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
        const { openUpdateSheet } = await import("./sheet2.js?v=0.82.0");
        openUpdateSheet(() => {
            for (const tag of document.querySelectorAll('.sx-ver-tag'))
                painters.get(tag)?.();
            onVersion?.();
        });
    });
    painters.set(version, paintVersion);
    paintVersion();
    const head = h('header', { class: 'sx-head' }, h('h2', { text: sxT("wHEst4") }), version, h('span', { class: 'sx-head-gap' }), iconButton('shirt', sxT("yEkaQo6L"), async () => (await import("./sheet3.js?v=0.82.0")).openLookSheet()), iconButton('adjust', sxT("HL1wYw"), () => api.go('settings')), iconButton('close', sxT("8YJxKy"), () => api.close()));
    const tabs = h('nav', { class: 'sx-tabs sx-nav', attrs: { 'aria-label': sxT("rhlY2I") } }, TABS.map(([key, label]) => h('button', {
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
            const [{ openReadSheet }, { sameSource }] = await Promise.all([import("./sheet4.js?v=0.82.0"), Promise.resolve().then(() => source)]);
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
        const { clearAll, putBack } = await import("./clear.js?v=0.82.0");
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
        const { openUpdateSheet } = await import("./sheet2.js?v=0.82.0");
        openUpdateSheet(paintVersion);
    };
    const go = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sdpUV_LK") });
    go.addEventListener('click', openUpdates);
    banner.append(h('span', { text: sxT("iw-w4_Q6nV8GT5ieS1w") }), go, iconButton('close', sxT("zOD3tXfJR8NpEFeXtwI"), () => { writeUi('banner', VERSION); paintVersion(); }));
    paintVersion();
    const checkTimer = setTimeout(async () => {
        try {
            const { checkUpdate } = await import("./check.js?v=0.82.0");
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
        const { renderGuided } = await import("./view.js?v=0.82.0");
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
const BOLD = /\*\*([^*\n]+?)\*\*/g;
function pieces(text) {
    const out = [];
    let last = 0;
    for (const match of text.matchAll(BOLD)) {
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
            const { withScene } = await import("./rewriteScene.js?v=0.82.0");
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
                const { openRewrite } = await import("./rewriteScene.js?v=0.82.0");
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
                (await import("./sheet5.js?v=0.82.0")).openNpcSheet(npcList?.chosen() || [], say);
                return;
            }
            if (char) {
                (await import("./sheet6.js?v=0.82.0")).openCardSheet(getJob().output, say);
                return;
            }
            const { openWriteSheet } = await import("./sheet7.js?v=0.82.0");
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
        const { partEditor } = await import("./view2.js?v=0.82.0");
        if (gone || editing || !body.querySelector(':scope > .sx-read'))
            return;
        parts ||= partEditor({ body, foot, say, openHelper: options => api.openHelper?.(options) });
        parts.arm();
    }
    async function showClash(job) {
        try {
            const { clashCard } = await import("./card.js?v=0.82.0");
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
            setStatus((sxT("GQ4zp6qC74H3EcYJRW-Nvv_g") + String(formatCount(job.text.length)) + sxT("v_cnTw")));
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
                const { renderBehaviorTab } = await import("./view3.js?v=0.82.0");
                if (behavior)
                    return;
                behavior = renderBehaviorTab({ getProfile: () => getJob().output });
                behaviorPane.replaceChildren(behavior.status, behavior.body, behavior.foot);
            }
            behavior.repaint();
        }
        else if (key === 'status') {
            if (!statusTab) {
                const { renderStatusTab } = await import("./tab.js?v=0.82.0").then(n => n.t);
                if (statusTab)
                    return;
                statusTab = renderStatusTab({ getProfile: () => getJob().output, onLeave: () => api.close() });
                statusPane.replaceChildren(...statusTab.nodes);
            }
            statusTab.repaint();
        }
        else if (key === 'avatar') {
            if (!avatarTab) {
                const { renderAvatarTab } = await import("./view4.js?v=0.82.0");
                if (avatarTab)
                    return;
                avatarTab = renderAvatarTab({ getProfile: () => getJob().output, getTarget: () => getJob().target });
                avatarPane.replaceChildren(avatarTab.status, avatarTab.body, avatarTab.foot);
            }
            avatarTab.repaint();
        }
        else if (key === 'song') {
            if (!songTab) {
                const { renderSongTab } = await import("./view5.js?v=0.82.0").then(n => n.v);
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
                ? (await import("./helper.js?v=0.82.0").then(n => n.q)).renderAssistantPage(roomApi, { docked: true })
                : (await import("./discussView.js?v=0.82.0")).renderDiscussRoom(roomApi);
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
            const [session, discuss] = await Promise.all([import("./helper.js?v=0.82.0").then(n => n.p), import("./discuss.js?v=0.82.0")]);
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
    connection: async () => (await import("./page.js?v=0.82.0")).renderConnectionPage,
    history: async () => (await import("./page2.js?v=0.82.0")).renderHistoryPage,
    library: async () => (await import("./page3.js?v=0.82.0")).renderLibraryPage,
    relationship: async () => (await import("./page4.js?v=0.82.0")).renderRelationshipPage,
    settings: async () => (await import("./settingsPage.js?v=0.82.0")).renderSettingsPage,
    flavor: async () => (await import("./page5.js?v=0.82.0")).renderFlavorPage,
};
const TAB_PAGES = new Set(['main', 'library', 'history']);
let open = null;
let parked = null;
let quiet = null;
const openListeners = new Set();
function isPanelOpen() {
    return !!open;
}
function watchPanel(fn) {
    openListeners.add(fn);
    return () => openListeners.delete(fn);
}
function announce() {
    for (const fn of openListeners) {
        try {
            fn(!!open);
        }
        catch { }
    }
}
async function openPanel(view = 'side', page = 'main', focus = '') {
    if (quiet)
        await quiet.catch(() => { });
    if (open) {
        if (page !== 'main')
            await open.go(page);
        else
            open.setView(view);
        await open.focus(focus);
        return;
    }
    await bringBack();
    if (!open && parked) {
        open = parked;
        parked = null;
        open.unpark();
        if (page === 'main' && open.api.page() !== 'main')
            await open.go('main');
        announce();
    }
    if (open) {
        await openPanel(view, page, focus);
        return;
    }
    resetHomeMode();
    open = build(view);
    open.show();
    await open.api.go(page === 'assistant' ? 'main' : page);
    if (open)
        open.setView(view);
    if (open && page === 'assistant')
        await open.api.go('assistant');
    if (open && focus)
        await open.focus(focus);
    announce();
    import("./upgrade.js?v=0.82.0").then(module => module.upgradeBooksOnce()).catch(() => { });
    import("./chat.js?v=0.82.0").then(n => n.dy).then(module => module.sweepGoneOnce()).catch(() => { });
}
function build(view) {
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
            if (mine !== token || open !== panel)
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
                const [{ openLooksSheet }, { getLooks }] = await Promise.all([import("./sheet8.js?v=0.82.0"), import("./job.js?v=0.82.0")]);
                const { personaId, name } = getLooks();
                if (personaId)
                    openLooksSheet({ id: personaId, name });
            }
        },
        async park() {
            const { startRadio } = await import("./radio.js?v=0.82.0");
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
    if (!parked && !open) {
        quiet = (async () => {
            await bringBack();
            resetHomeMode();
            const made = build('stage');
            try {
                await made.api.showResultTab('song');
                await made.api.playTrack(id, at);
                if (!getTrack()) {
                    open = made;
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
    return open?.api || null;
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
    if (!open)
        return;
    const current = open;
    open = null;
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
let pill = null;
let frame = 0;
let pendingDone = false;
let told = '';
let helper = null;
let helperPending = false;
let helperTold = false;
let target = 'stage';
const tasks = [];
let opener = null;
function show(text, state, where) {
    target = where;
    pill.textContent = text;
    pill.dataset.state = state;
    if (pill.dataset.open === 'true')
        return;
    pill.dataset.open = 'true';
    try {
        pill.showPopover?.();
    }
    catch { }
}
function hide() {
    if (!pill || pill.dataset.open !== 'true')
        return;
    pill.dataset.open = 'false';
    try {
        pill.hidePopover?.();
    }
    catch { }
}
function helperNews(snap) {
    const last = snap.record.log[snap.record.log.length - 1];
    if (last?.t === 'ask' && last.state === 'open')
        return [sxT("LpE8PW9z39hxulu_mKs6cSz1GlcrdgAJRvgNL0tt7H4Y3y"), 'done', sxT("dhTICd8sfZ3sqA1FxakVQ184YQY8K57YS4ndpeYKoEnC6WkG")];
    if (last?.t === 'note' && last.kind === 'error')
        return [sxT("sUP7x6lOletsQf9pOOnM4FMk-KqQzeHKg-jufMwClEQ"), 'error', sxT("qJdovee60v3orLW4ZhwvLq3h2gidwUADRDGoxhTKjb8Tm4")];
    return [sxT("S_jXCzK3fvPHGQBdex39ZmjehaLPfR9_0Ps13PJW"), 'done', sxT("OCaB8odPzTgIhvei1M41yLGp1AlCQe3oOdevo-ASbna")];
}
function waitingForYou(snap) {
    const last = snap.record.log[snap.record.log.length - 1];
    return last?.t === 'ask' && last.state === 'open';
}
function showHelperNews(snap) {
    const [text, state, message] = helperNews(snap);
    if (!helperTold) {
        helperTold = true;
        toast(state === 'error' ? 'warning' : 'success', message);
    }
    show(text, state, 'assistant');
}
function paint() {
    frame = 0;
    if (!pill)
        return;
    const job = getJob();
    if (isPanelOpen()) {
        pendingDone = false;
        helperPending = false;
        for (const task of tasks)
            task.news = '';
        hide();
        return;
    }
    if (job.status === 'running') {
        pendingDone = true;
        told = '';
        show((sxT("hQ9N1LwzNS1JR5J2csgJ64") + String(formatCount(job.text.length)) + sxT("v_cnTw")), 'running', 'stage');
        return;
    }
    const snap = helper?.get();
    if (snap?.status === 'thinking') {
        show((sxT("S_jXCzK3fvPHGQBdex0oZ0Bq2yfUx8qBfSA0brmb") + String(formatCount(snap.chars)) + sxT("v_cnTw")), 'running', 'assistant');
        return;
    }
    if (helperPending && waitingForYou(snap)) {
        showHelperNews(snap);
        return;
    }
    if (pendingDone) {
        if (told !== job.status) {
            told = job.status;
            if (job.status === 'done')
                toast('success', sxT("UzuTfs243A-Ihvei1M41yLGp1AlCQe3oOdnWL-ASbna"));
            else if (job.status === 'error' || job.status === 'interrupted')
                toast('warning', sxT("KQbdlOSIAIx-H0_Dwzvr8XgVACwEjzsn6ZBxzTTPVLu-Tj9vd8v"));
        }
        if (job.status === 'done') {
            show(sxT("oUBUouxYKvvELUse2UG0wtz6w8bM-bsVd6w"), 'done', 'stage');
            return;
        }
        if (job.status === 'error') {
            show(sxT("7CbyaQBVmzh3mxLVFv03Fw1jHWTyRRxunc4sVy"), 'error', 'stage');
            return;
        }
        if (job.status === 'interrupted' || job.status === 'stopped') {
            show(sxT("7CbyaQBVmzh3mwuvfX-Q-NUDHWTyRRxunc4sVy"), 'error', 'stage');
            return;
        }
    }
    if (helperPending) {
        showHelperNews(snap);
        return;
    }
    const busy = tasks.find(task => task.busy);
    if (busy) {
        const count = busy.state().count;
        show((sxT("dOAY0R_Hhh9fzw") + String(busy.texts.busy) + String(count ? (sxT("afqVz9hR4YrZKlYq") + String(formatCount(count)) + sxT("v_cnTw")) : '…')), 'running', busy.key);
        return;
    }
    const news = tasks.find(task => task.news);
    if (news) {
        show((sxT("dOAY0R_Hhh9fzw") + String(news.news === 'ok' ? news.texts.ok : news.texts.bad) + sxT("pYoNgB89rWIPwI")), news.news === 'ok' ? 'done' : 'error', news.key);
        return;
    }
    hide();
}
function schedule(busy) {
    if (!frame)
        frame = setTimeout(paint, busy ? 500 : 0);
}
function initPill(onOpen) {
    if (pill)
        return;
    opener = onOpen;
    pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'sx-root sx-pill';
    applyTheme(pill);
    pill.setAttribute('popover', 'manual');
    pill.dataset.open = 'false';
    pill.addEventListener('click', () => {
        pendingDone = false;
        helperPending = false;
        for (const task of tasks)
            if (task.key === target)
                task.news = '';
        hide();
        onOpen(target);
    });
    document.body.append(pill);
    watchJob(job => schedule(job.status === 'running'));
    watchPanel(() => paint());
}
function trackHelper(get, watch) {
    if (helper)
        return;
    helper = { get };
    let seen = get().record.log.length;
    watch(snap => {
        const grew = snap.record.log.length !== seen;
        seen = snap.record.log.length;
        if (!isPanelOpen() && (snap.status === 'thinking' || grew)) {
            if (!helperPending)
                helperTold = false;
            helperPending = true;
        }
        schedule(snap.status === 'thinking');
    });
}
function trackTask(task) {
    if (tasks.some(item => item.key === task.key))
        return;
    const entry = { ...task, busy: !!task.state().busy, news: '' };
    tasks.push(entry);
    task.watch(() => {
        const now = task.state();
        const finished = entry.busy && !now.busy;
        entry.busy = !!now.busy;
        if (finished && typeof now.ok === 'boolean' && !task.showing()) {
            entry.news = now.ok ? 'ok' : 'bad';
            toast(now.ok ? 'success' : 'warning', ("" + String(now.ok ? task.texts.ok : task.texts.bad) + sxT("cMEpOHEdAgVnkjXK")), () => { entry.news = ''; hide(); opener?.(entry.key); });
        }
        schedule(entry.busy);
    });
}
let first = true;
async function openFromEntry(view) {
    const began = performance.now();
    await ensureStyle();
    if (first) {
        first = false;
        initPill(where => (where === 'assistant' ? openPanel('side', 'assistant')
            : ['tidy', 'looks'].includes(where) ? openPanel('side', 'library', where)
                : openPanel('stage', 'main', where === 'stage' ? '' : where)));
        if ((await bringBack()).unfinished)
            view = 'stage';
    }
    await openPanel(view);
    const cost = performance.now() - began;
    if (cost > 500)
        noteFreeze(cost, sxT("OJu9FWEd0F8"));
}
const boot = Object.freeze(Object.defineProperty({
    __proto__: null,
    openFromEntry
}, Symbol.toStringTag, { value: 'Module' }));
export { setGuided as $, isPanelOpen as A, watchPanel as B, CUSTOM_GENDER_HINT as C, renderReading as D, skippedEntriesOf as E, loadBooks as F, MAX_ENTRIES$1 as G, toEntries as H, packBooks as I, MAX_SOURCES as J, bookRow as K, templatePicked as L, MAX_INPUT_CHARS as M, pickTemplate as N, readCardReferences as O, toContext as P, compareVersions as Q, RELATIONS as R, pinnedAt as S, TARGET_OPTIONS as T, CACHE_KEY as U, SEEN_KEY as V, readPersonaIn as W, readEntriesIn as X, getGuided as Y, setOpening as Z, resetGuided as _, isCharMode as a, collectInput as a0, targetInput as a1, isOurs as a2, sameTemplate as a3, targetOfJob as a4, sceneGreeting as a5, genderText as a6, greetingPicker as a7, whoPicker as a8, templateLine as a9, ensureMemberRows as aA, versionState as aB, getTrack as aC, syncTo as aD, watchTaps as aE, openRadio as aF, openPanel as aG, CUSTOM_LENGTH as aH, cleanLength as aI, fieldLabel as aJ, lengthText as aK, optionText as aL, worldModeFor as aM, sheet as aN, whole as aO, panelRow$1 as aP, target$1 as aQ, source$1 as aR, collectInput$1 as aS, state$1 as aT, home as aU, panel as aV, boot as aW, stepNumber as aa, claimQuizJob as ab, viewOf as ac, watchGuided as ad, watchTemplate as ae, openRewriteSheet as af, REWRITE_HINT as ag, lineOf as ah, pieces as ai, visibleAt as aj, trackTask as ak, renderLines as al, plain as am, loreText as an, loreCandidates as ao, pickLorePerson as ap, readCurrentBooks as aq, trackState as ar, setTrack as as, watchTrack as at, isOn as au, renderNav as av, MAX_TARGETS as aw, removeTarget as ax, UNSET as ay, cardNow as az, specialState as b, countPicker as c, specialLabel as d, ensureCardRow as e, addTarget as f, getRelations as g, saveRelations as h, isNpcMode as i, readCurrentReferences as j, isSolo as k, templateNote as l, momaLabel as m, notifyTarget as n, openSheet as o, freshInput as p, nextInput as q, radioGroup as r, symbolKey as s, tapTwice as t, trackHelper as u, readWholePersona as v, watchTarget as w, fillList as x, CUSTOM_GENDER_MAX as y, MODE_FIELDS as z };
