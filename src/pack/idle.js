import { sxT } from "../textTable.js?v=0.88.0";
import { g as getContext, l as loadWorldInfoModule, r as requestHeaders, K as KEEP_KEY, i as inGroupChat, a as loadPersonasModule, s as saveHostSettingsNow, b as saveHostSettings, c as loadScriptModule, d as saveDraft, e as getSettings, f as saveSettings, t as toast, w as writeUi, h as readUi } from "./boot.js?v=0.88.0";
const MOST = 40;
const freezes = [];
const errors = [];
function clean$1(text) {
    return String(text ?? '')
        .replace(/https?:\/\/\S+/g, sxT("PIHj3MpRijU"))
        .replace(new RegExp(sxT("wx6T1C1yzRXkv_RvTQDD5icHv3GW6ysRitgtsdiAtnwKfDyjWZz4xd-GWcdAf9DF53JsWvK4LaVDAgZa7MPIhKKRgR1zo-bdri9-8oeC0uTbzw"), "g"), quoted => `${quoted[0]}…${quoted[quoted.length - 1]}`)
        .replace(/[A-Za-z0-9_-]{24,}/g, '…')
        .replace(/\s+/g, ' ').trim().slice(0, 160);
}
const push = (list, item) => {
    list.push(item);
    if (list.length > MOST)
        list.shift();
};
function noteFreeze(ms, what) {
    push(freezes, { ms: Math.round(ms), what: String(what || ''), at: Date.now() });
}
function noteError(text) {
    const words = clean$1(text);
    if (!words)
        return;
    const last = errors[errors.length - 1];
    if (last?.text === words)
        last.at = Date.now();
    else
        push(errors, { text: words, at: Date.now() });
}
const readTrouble = () => ({ freezes: freezes.map(item => ({ ...item })), errors: errors.map(item => ({ ...item })) });
const plainLines = value => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n') : '');
function formatCount(n) {
    return Math.max(0, Math.round(Number(n) || 0)).toLocaleString('en-US');
}
function errorText(error, fallback = sxT("B5VrtLPpW9mlEqAPlRiBL4FXqVf")) {
    let current = error;
    let text = '';
    for (let depth = 0; current && depth < 4; depth += 1) {
        const message = typeof current === 'string' ? current : current?.message;
        if (message && !/^API request failed$/i.test(String(message)))
            text = String(message);
        current = current?.cause;
    }
    noteError(text || fallback);
    return (text || fallback).slice(0, 600);
}
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    }
    catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
        ([...document.querySelectorAll('dialog[open]')].at(-1) || document.body).append(area);
        area.select();
        let ok = false;
        try {
            ok = document.execCommand('copy');
        }
        catch {
            ok = false;
        }
        area.remove();
        return ok;
    }
}
function reloadBookPage(name) {
    try {
        getContext()?.reloadWorldInfoEditor?.(name, false);
    }
    catch { }
}
function worldBookNames() {
    try {
        const names = getContext()?.getWorldInfoNames?.();
        return Array.isArray(names) ? names : [];
    }
    catch {
        return [];
    }
}
const isMachineEntry = title => new RegExp(sxT("1yshrCj2epykT6VWUq9ehtFROjaILn-VQ-vnPQeIJ7LsijLVy1N4293MKW0MSdycyY-WqZ1turQ"), "").test(String(title || ''));
async function readWorldBook(name) {
    const ctx = getContext();
    if (!name || typeof ctx?.loadWorldInfo !== 'function')
        return null;
    let data;
    try {
        data = await ctx.loadWorldInfo(name);
    }
    catch {
        return null;
    }
    const entries = data?.entries && typeof data.entries === 'object' ? Object.values(data.entries) : null;
    if (!entries)
        return null;
    return entries
        .filter(entry => entry && typeof entry === 'object')
        .sort((a, b) => (Number(a.displayIndex ?? a.uid) || 0) - (Number(b.displayIndex ?? b.uid) || 0))
        .map(entry => {
        const keys = Array.isArray(entry.key) ? entry.key.filter(key => typeof key === 'string' && key.trim()) : [];
        return {
            uid: entry.uid,
            title: String(entry.comment || keys[0] || (sxT("yzn01Vla") + String(entry.uid ?? ''))).trim(),
            content: plainLines(entry.content),
            keys,
            constant: entry.constant === true,
            enabled: entry.disable !== true,
        };
    });
}
async function loadRawWorldBook(name) {
    const ctx = getContext();
    if (!name || typeof ctx?.loadWorldInfo !== 'function')
        return null;
    const exists = worldBookNames().includes(name);
    let data = null;
    try {
        data = await ctx.loadWorldInfo(name);
    }
    catch {
        if (exists)
            throw new Error((sxT("4Y-GgqRkhn4") + String(name) + sxT("G7l_kAH-8n30GtMoZMHo-3mj5CDGHXLkwoVn24fkRoMeEs-39PCNeYDOG6CcytwNDLK0gTP0")));
        return null;
    }
    const ok = data && typeof data === 'object' && data.entries && typeof data.entries === 'object';
    if (!ok && exists)
        throw new Error((sxT("4Y-GgqRkhn4") + String(name) + sxT("G7l_kAH-8n30GtMoZMHo-3mj5CDGHXLkwoVn24fkRoMeEs-39PCNeYDOG6CcytwNDLK0gTP0")));
    return ok ? data : null;
}
let queue = Promise.resolve();
function bookTask(task) {
    const run = queue.then(task, task);
    queue = run.catch(() => { });
    return run;
}
async function saveWorldBook(name, data) {
    const ctx = getContext();
    if (typeof ctx?.saveWorldInfo !== 'function')
        throw new Error(sxT("LJMFB3dCnE_ZTjorZ4LixuFHU7DdehPB7L63JAu1dsUTm4"));
    await ctx.saveWorldInfo(name, data, true);
    reloadBookPage(name);
}
async function refreshWorldList(name, { sure = true } = {}) {
    try {
        await listBook(name, sure);
    }
    catch { }
    try {
        getContext()?.reloadWorldInfoEditor?.(name, false);
    }
    catch { }
}
async function listBook(name, sure) {
    if (!name)
        return;
    const module = await loadWorldInfoModule();
    const names = module?.world_names;
    if (!Array.isArray(names))
        return;
    if (!names.includes(name)) {
        const data = await getContext()?.loadWorldInfo?.(name);
        if (!data || typeof data.entries !== 'object' || data.entries === null)
            return;
        if (!sure && !Object.keys(data.entries).length && Object.keys(data).every(key => key === 'entries'))
            return;
        names.push(name);
    }
    const index = String(names.indexOf(name));
    const has = select => [...select.options].some(option => option.textContent.trim() === name);
    const global = document.getElementById('world_info');
    if (global && !has(global)) {
        const option = new Option(name, index);
        option.selected = Array.isArray(module.selected_world_info) && module.selected_world_info.includes(name);
        global.append(option);
    }
    const editor = document.getElementById('world_editor_select');
    if (editor && !has(editor))
        editor.append(new Option(name, index));
}
function nextEntryUid(data) {
    const used = Object.keys(data.entries).map(Number).filter(Number.isInteger);
    return used.length ? Math.max(...used) + 1 : 0;
}
async function removeWorldBook(name) {
    const response = await fetch('/api/worldinfo/delete', { method: 'POST', headers: requestHeaders(), body: JSON.stringify({ name }) });
    if (!response.ok)
        return false;
    const module = await loadWorldInfoModule();
    try {
        module?.worldInfoCache?.delete?.(name);
    }
    catch { }
    const names = module?.world_names;
    const at = Array.isArray(names) ? names.indexOf(name) : -1;
    if (at >= 0 && at === names.length - 1) {
        names.pop();
        for (const id of ['world_info', 'world_editor_select'])
            document.getElementById(id)?.querySelector(`option[value="${at}"]`)?.remove();
    }
    return true;
}
const SVG_NS = 'http://www.w3.org/2000/svg';
function h(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props)
        applyProps(node, props);
    appendAll(node, children);
    return node;
}
function applyProps(node, props) {
    for (const [key, value] of Object.entries(props)) {
        if (value === null || value === undefined || value === false)
            continue;
        if (key === 'class') {
            node.className = String(value);
        }
        else if (key === 'text') {
            node.textContent = String(value);
        }
        else if (key === 'dataset') {
            Object.assign(node.dataset, value);
        }
        else if (key === 'style') {
            Object.assign(node.style, value);
        }
        else if (key === 'on') {
            for (const [name, fn] of Object.entries(value)) {
                if (fn)
                    node.addEventListener(name, fn);
            }
        }
        else if (key === 'attrs') {
            for (const [name, v] of Object.entries(value)) {
                if (v !== null && v !== undefined && v !== false)
                    node.setAttribute(name, String(v));
            }
        }
        else {
            node[key] = value;
        }
    }
}
function appendAll(parent, children) {
    for (const child of children.flat(Infinity)) {
        if (child === null || child === undefined || child === false || child === '')
            continue;
        parent.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return parent;
}
function revealNewest(body, newest, stick) {
    const bottom = Math.max(0, body.scrollHeight - body.clientHeight);
    if (newest?.isConnected) {
        const top = newest.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 8;
        body.scrollTop = Math.min(bottom, Math.max(0, Math.round(top)));
    }
    else if (stick)
        body.scrollTop = bottom;
}
function replace(parent, ...children) {
    parent.replaceChildren();
    return appendAll(parent, children);
}
const grownAt = new WeakMap();
function autoGrow(area) {
    grownAt.set(area, area.value.length);
    area.style.height = 'auto';
    area.style.height = area.scrollHeight > area.clientHeight ? `${area.scrollHeight + 2}px` : '';
}
function growing(area) {
    const before = grownAt.get(area);
    if (before === undefined || area.value.length < before) {
        autoGrow(area);
        return;
    }
    grownAt.set(area, area.value.length);
    if (area.scrollHeight > area.clientHeight)
        area.style.height = `${area.scrollHeight + 2}px`;
}
const ICONS = {
    close: 'M6 6l12 12M18 6L6 18',
    back: 'M15 6l-6 6 6 6',
    down: 'M6 9l6 6 6-6',
    right: 'M9 6l6 6-6 6',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    clock: 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 7.500V12l3 2',
    people: 'M9 5.300a3.200 3.200 0 100 6.400 3.200 3.200 0 000-6.400zM3 19c.600-3.200 3-5 6-5s5.400 1.800 6 5M16 5.600a3 3 0 010 5.800M18 14.500c1.700.700 2.700 2.300 3 4.500',
    plug: 'M9 3v5M15 3v5M6.500 8h11v3.500a5.500 5.500 0 01-11 0zM12 17v4',
    check: 'M5 12.500l4.500 4.500L19 7.500',
    stop: 'M7 7h10v10H7z',
    search: 'M11 4.500a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM16 16l4 4',
    up: 'M12 19V5M6 11l6-6 6 6',
    minimize: 'M6 12h12',
    chat: 'M5 5h14v10H9l-4 4z',
    layout: 'M4 5h16v14H4zM4 13h16',
    'dock-float': 'M4 4h16v16H4zM7 12h10v5H7z',
    'dock-split': 'M4 4h16v16H4zM4 12h16',
    'dock-full': 'M4 4h16v16H4z',
    expand: 'M14 4h6v6M10 20H4v-6M20 4l-6.500 6.500M4 20l6.500-6.500',
    shrink: 'M20 10h-6V4M4 14h6v6M14 10l6-6M10 14l-6 6',
    dice: 'M5 5h14v14H5zM9 9h.01M15 15h.01M15 9h.01M9 15h.01M12 12h.01',
    adjust: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
    shirt: 'M9 4.5l-5.500 2.700 1.700 4.200 2.300-.8v8.900h9v-8.900l2.300.8 1.700-4.200L15 4.500a3 3 0 01-6 0z',
    slim: 'M5 7h14M5 12h10M5 17h6',
    swap: 'M7 8h11l-3-3M17 16H6l3 3',
    copy: 'M9 9h10v10H9zM5 15V5h10',
    prev: 'M18 6.5v11L9.5 12zM6.5 6.5v11',
    next: 'M6 6.5v11l8.5-5.5zM17.5 6.5v11',
    songs: 'M4 7h11M4 12h11M4 17h7M18.5 17.5V8l2.5 1.5M18.5 17.5a1.8 1.8 0 10-3.6 0 1.8 1.8 0 003.6 0',
    power: 'M12 4v8M7.5 6.8a7 7 0 109 0',
    music: 'M9 18V6l11-2v12M6.5 15.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.5 13.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
    link: 'M10 14a4 4 0 005.660 0l3-3a4 4 0 00-5.660-5.660l-1 1M14 10a4 4 0 00-5.660 0l-3 3a4 4 0 005.660 5.660l1-1',
    camera: 'M4 8h3.2l1.8-2.5h6L16.8 8H20v11H4zM12 10.5a3 3 0 100 6 3 3 0 000-6z',
    eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.2a2.8 2.8 0 100 5.6 2.8 2.8 0 000-5.6z',
    portrait: 'M5 3.5h14v17H5zM12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM8 17.5c.6-2.2 2-3.3 4-3.3s3.4 1.1 4 3.3',
    book: 'M6.5 4.5H18v15H7.75a1.25 1.25 0 01-1.25-1.25zM6.5 18.25A1.25 1.25 0 017.75 17H18',
    pencil: 'M4.5 19.5h4l10-10-4-4-10 10zM13 7l4 4',
    page: 'M6 3.5h8.5L18 7v13.5H6zM9 11h6M9 14.5h6M9 18h3.5',
    spark: 'M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6zM18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z',
    globe: 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM3.5 12h17M12 3.5c2.300 2.400 3.400 5.200 3.400 8.500S14.300 18.100 12 20.500M12 3.500C9.700 5.900 8.600 8.700 8.600 12s1.100 6.100 3.400 8.500',
    lock: 'M6.5 10.5h11v9h-11zM9 10.5V8a3 3 0 016 0v2.5',
    unlock: 'M6.5 10.5h11v9h-11zM9 10.5V7.500a3 3 0 015.700-1.300',
    image: 'M6 5h12a2.5 2.5 0 012.5 2.5v9A2.5 2.5 0 0118 19H6a2.5 2.5 0 01-2.5-2.5v-9A2.5 2.5 0 016 5zM9 8.4a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2zM5 17l4.5-4.5 3.5 3.5 2.5-2.5 3.5 3.5',
};
function icon(name, size = 20) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', name === 'more' ? '2.8' : '1.6');
    if (name === 'dice')
        svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', ICONS[name] || '');
    svg.append(path);
    return svg;
}
function iconButton(name, label, onClick, extraClass = '') {
    return h('button', { type: 'button', class: `sx-icon-btn ${extraClass}`.trim(), attrs: { 'aria-label': label, title: label }, on: { click: onClick } }, icon(name));
}
const str = value => (typeof value === 'string' ? value : '');
const plainText = value => str(value).replace(/\r\n?/g, '\n').trim();
const MACRO = /\{\{[^{}]*\}\}|<(?:USER|BOT|CHAR)>/gi;
const MIN_FIXED = 12;
function loose(pattern, text) {
    const parts = pattern.split(MACRO);
    if (parts.length < 2 || parts.join('').length < MIN_FIXED)
        return false;
    const head = parts[0];
    const tail = parts[parts.length - 1];
    if (text.length < head.length + tail.length || !text.startsWith(head) || !text.endsWith(tail))
        return false;
    const end = text.length - tail.length;
    let at = head.length;
    for (const part of parts.slice(1, -1)) {
        const found = text.indexOf(part, at);
        if (found < 0 || found + part.length > end)
            return false;
        at = found + part.length;
    }
    return true;
}
const samePlain = (a, b) => !!a && !!b && (a === b || loose(a, b) || loose(b, a));
const sameGreeting = (a, b) => samePlain(plainText(a), plainText(b));
const hasSwipes = first => Array.isArray(first?.swipes) && first.swipes.length > 0;
const swipeNow = first => (hasSwipes(first) ? Math.min(Math.max(Math.floor(Number(first.swipe_id)) || 0, 0), first.swipes.length - 1) : 0);
const swipeTexts = first => (hasSwipes(first) ? first.swipes : [first?.mes]).map(plainText);
const swipeInfo = message => ({ send_date: message.send_date, gen_started: undefined, gen_finished: undefined, extra: {} });
function addSwipe(first, text, before = 0) {
    if (!hasSwipes(first)) {
        first.swipes = [str(first.mes)];
        first.swipe_info = [{ ...swipeInfo(first), extra: { ...(first.extra || {}) } }];
        first.swipe_id = 0;
    }
    if (!Array.isArray(first.swipe_info))
        first.swipe_info = [];
    while (first.swipe_info.length < first.swipes.length)
        first.swipe_info.push(swipeInfo(first));
    const now = swipeNow(first);
    const at = Math.max(0, first.swipes.length - Math.max(0, before));
    first.swipes.splice(at, 0, text);
    first.swipe_info.splice(at, 0, swipeInfo(first));
    first.swipe_id = now >= at ? now + 1 : now;
    return at;
}
function showSwipe(first, at) {
    if (!hasSwipes(first) || typeof first.swipes[at] !== 'string')
        return;
    first.swipe_id = at;
    first.mes = first.swipes[at];
    const info = Array.isArray(first.swipe_info) ? first.swipe_info[at] : null;
    if (info?.extra && typeof info.extra === 'object')
        first.extra = { ...info.extra };
}
function greetingRecord(ctx) {
    const raw = ctx?.chatMetadata?.[KEEP_KEY];
    if (!raw || typeof raw !== 'object')
        return null;
    return { keep: str(raw.keep), extras: Array.isArray(raw.extras) ? raw.extras.filter(item => typeof item === 'string' && item.trim()) : [] };
}
const extraGreetings = ctx => greetingRecord(ctx)?.extras.length || 0;
function keepGreeting(ctx, first, extras = null) {
    if (!ctx?.chatMetadata || !first)
        return false;
    const before = greetingRecord(ctx);
    const record = { keep: str(hasSwipes(first) ? first.swipes[swipeNow(first)] : first.mes), extras: extras ? extras(before?.extras || []) : before?.extras || [] };
    ctx.chatMetadata[KEEP_KEY] = record;
    return !before || before.keep !== record.keep || before.extras.length !== record.extras.length || before.extras.some((text, index) => text !== record.extras[index]);
}
const fresh = ctx => {
    const first = Array.isArray(ctx?.chat) && ctx.chat.length === 1 ? ctx.chat[0] : null;
    return first && !first.is_user && !first.is_system && !inGroupChat() ? first : null;
};
function rememberGreeting() {
    const ctx = getContext();
    const first = fresh(ctx);
    if (first && hasSwipes(first))
        keepGreeting(ctx, first);
}
function restoreGreeting(ctx, first) {
    const record = greetingRecord(ctx);
    if (!record || fresh(ctx) !== first)
        return false;
    const where = text => swipeTexts(first).findIndex(item => samePlain(item, plainText(text)));
    record.extras = record.extras.filter(text => where(text) < 0);
    for (const text of record.extras)
        addSwipe(first, text);
    const at = record.keep ? where(record.keep) : -1;
    if (at >= 0 && at !== swipeNow(first))
        showSwipe(first, at);
    ctx.chatMetadata[KEEP_KEY] = record;
    return true;
}
const greetingSwipes = Object.freeze(Object.defineProperty({
    __proto__: null,
    addSwipe,
    extraGreetings,
    greetingRecord,
    hasSwipes,
    keepGreeting,
    plainText,
    rememberGreeting,
    restoreGreeting,
    sameGreeting,
    samePlain,
    showSwipe,
    swipeNow,
    swipeTexts
}, Symbol.toStringTag, { value: 'Module' }));
function powerUser$1() {
    const power = getContext()?.powerUserSettings;
    return power && typeof power === 'object' ? power : null;
}
async function currentPersonaId() {
    const module = await loadPersonasModule();
    if (typeof module?.user_avatar === 'string' && module.user_avatar)
        return module.user_avatar;
    const selected = document.querySelector('#user_avatar_block .avatar-container.selected');
    const fromList = selected?.getAttribute('data-avatar-id') || selected?.getAttribute('imgfile');
    if (fromList)
        return fromList;
    const power = powerUser$1();
    const name = getContext()?.name1;
    const matches = Object.entries(power?.personas || {}).filter(([, value]) => value === name);
    if (matches.length === 1)
        return matches[0][0];
    const exact = matches.find(([id]) => power.persona_descriptions?.[id]?.description === power.persona_description);
    return exact ? exact[0] : '';
}
function describe(id, power) {
    const descriptor = power.persona_descriptions?.[id] || {};
    return {
        id,
        name: String(power.personas?.[id] || ''),
        description: String(descriptor.description || ''),
        title: String(descriptor.title || ''),
        lorebook: String(descriptor.lorebook || ''),
        connections: Array.isArray(descriptor.connections) ? descriptor.connections : [],
        place: { position: Number(descriptor.position) || 0, depth: Number(descriptor.depth ?? 2), role: Number(descriptor.role) || 0 },
    };
}
async function currentPersona() {
    const power = powerUser$1();
    if (!power)
        return null;
    const id = await currentPersonaId();
    if (!id)
        return null;
    const persona = describe(id, power);
    if (typeof power.persona_description === 'string')
        persona.description = power.persona_description;
    if (typeof power.persona_description_lorebook === 'string')
        persona.lorebook = power.persona_description_lorebook;
    if (!persona.name)
        persona.name = String(getContext()?.name1 || '');
    return persona;
}
const personaAvatarUrl$1 = id => (id ? `User Avatars/${encodeURIComponent(id)}` : '');
function listPersonas() {
    const power = powerUser$1();
    if (!power)
        return [];
    return Object.keys(power.personas || {}).map(id => describe(id, power));
}
function personaById(id) {
    const power = powerUser$1();
    return power?.personas && id in power.personas ? describe(id, power) : null;
}
async function readPersona(id) {
    const current = await currentPersona();
    return current?.id === id ? current : personaById(id);
}
async function emitUpdated(id) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.PERSONA_UPDATED;
    if (type)
        try {
            await ctx.eventSource?.emit?.(type, id);
        }
        catch { }
}
function descriptorOf(power, id) {
    power.persona_descriptions ||= {};
    return power.persona_descriptions[id] ||= {
        description: '',
        position: power.persona_description_position ?? 0,
        depth: power.persona_description_depth ?? 2,
        role: power.persona_description_role ?? 0,
        lorebook: power.persona_description_lorebook || '',
        title: '',
    };
}
function landed(id, description) {
    const power = powerUser$1();
    return power?.persona_description === description && power?.persona_descriptions?.[id]?.description === description;
}
async function writeCurrentDescription(description, { lorebook } = {}) {
    const id = await currentPersonaId();
    if (!powerUser$1() || !id)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const field = document.getElementById('persona_description');
    let viaHost = false;
    if (field) {
        field.value = description;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        viaHost = landed(id, description);
    }
    const power = powerUser$1();
    const descriptor = descriptorOf(power, id);
    if (!viaHost) {
        power.persona_description = description;
        descriptor.description = description;
        if (field)
            field.value = description;
        for (const node of document.querySelectorAll('#user_avatar_block .avatar-container')) {
            if (node.getAttribute('data-avatar-id') !== id)
                continue;
            const target = node.querySelector('.ch_description');
            if (target)
                target.textContent = description || '';
        }
    }
    const bind = typeof lorebook === 'string' && lorebook && descriptor.lorebook !== lorebook;
    if (bind) {
        power.persona_description_lorebook = lorebook;
        descriptor.lorebook = lorebook;
        document.getElementById('persona_lore_button')?.classList.toggle('world_set', true);
    }
    const saved = await saveHostSettingsNow();
    if (!viaHost || bind)
        await emitUpdated(id);
    if (!landed(id, description))
        throw new Error(sxT("JLEeCLHPcSwzymRbiTu0gwjeTE-Jfk_Vyb-pJRchFBS4MU7D1TvyenCNjh1eoHXNm6ydO_5bO8jhwlGZtlksWERUJz1-FkG67fLHVsw4Ea9"));
    if (!saved)
        throw new Error(sxT("_tmCJ1gDdhjJKa3bz_iYT6tmAqFxjJobI344aChNJ7tFZvfEmKcCfP5fuJjZbIG8XUKpLG1OP2maQkwIADQ20XTMlvZFPQG6lR_HVsw4Ea9"));
    return id;
}
async function writePersonaDescription(id, description, { lorebook } = {}) {
    if (id && id === await currentPersonaId())
        return writeCurrentDescription(description, { lorebook });
    const power = powerUser$1();
    if (!power?.personas || !(id in power.personas))
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    power.persona_descriptions ||= {};
    const descriptor = power.persona_descriptions[id] ||= { description: '', position: 0, depth: 2, role: 0, lorebook: '', title: '' };
    descriptor.description = description;
    if (typeof lorebook === 'string' && lorebook)
        descriptor.lorebook = lorebook;
    for (const node of document.querySelectorAll('#user_avatar_block .avatar-container')) {
        if (node.getAttribute('data-avatar-id') !== id)
            continue;
        const target = node.querySelector('.ch_description');
        if (target)
            target.textContent = description || '';
    }
    const saved = await saveHostSettingsNow();
    await emitUpdated(id);
    if (!saved)
        throw new Error(sxT("_tmCJ1gDdhjJKa3bz_iYT6tmAqFxjJobI344aChNJ7tFZvfEmKcCfP5fuJjZbIG8XUKpLG1OP2maQkwIADQ20XTMlvZFPQG6lR_HVsw4Ea9"));
    return id;
}
async function writePersonaDescriptions(next) {
    const current = await currentPersonaId();
    const power = powerUser$1();
    if (!power?.personas)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    let others = 0;
    for (const [id, description] of next) {
        if (id === current || !(id in power.personas))
            continue;
        power.persona_descriptions ||= {};
        const descriptor = power.persona_descriptions[id] ||= { description: '', position: 0, depth: 2, role: 0, lorebook: '', title: '' };
        descriptor.description = description;
        const row = [...document.querySelectorAll('#user_avatar_block .avatar-container')].find(node => node.getAttribute('data-avatar-id') === id);
        const target = row?.querySelector('.ch_description');
        if (target)
            target.textContent = description || '';
        others += 1;
    }
    if (others && !await saveHostSettingsNow())
        throw new Error(sxT("J8uIOToTnk8Gp-GSn47StUV0bjNqdRZt5AACHJ4b8IOvHvBVBmApgLqiup3--8fGylxCfgA6oxqR_Rkd65v4LbRuNbr111Zc"));
    for (const id of next.keys())
        if (id !== current && id in power.personas)
            await emitUpdated(id);
    if (current && next.has(current))
        await writeCurrentDescription(next.get(current));
}
async function bindCurrentLorebook(lorebook) {
    const id = await currentPersonaId();
    const power = powerUser$1();
    if (!power || !id)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    power.persona_description_lorebook = lorebook;
    descriptorOf(power, id).lorebook = lorebook;
    document.getElementById('persona_lore_button')?.classList.toggle('world_set', !!lorebook);
    const saved = await saveHostSettingsNow();
    await emitUpdated(id);
    if (!saved)
        throw new Error(sxT("7VdcOxiiVpKu8qLBJfssbaaN9XubJzdILJ3phn_bUPGr668cC-hbiBH1Btj3nftvpw273zLdH3NZFRJ0JgEv43v4KN9"));
}
async function createPersona({ name, description, title = '', lorebook = '', onReady = null, avatarFrom = '', avatar = null, place = null }) {
    const power = powerUser$1();
    if (!power)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    const id = `${Date.now()}-${String(name).replace(/[^a-zA-Z0-9]/g, '') || 'persona'}.png`;
    const module = await loadPersonasModule();
    await uploadAvatar(id, avatarFrom, avatar);
    if (typeof module?.initPersona === 'function') {
        await module.initPersona(id, name, description, title, { lorebook, ...place });
        if (place && power.persona_descriptions?.[id])
            Object.assign(power.persona_descriptions[id], place);
    }
    else {
        power.personas ||= {};
        power.persona_descriptions ||= {};
        power.personas[id] = name;
        power.persona_descriptions[id] = { description, position: 0, depth: 2, role: 0, ...place, lorebook, title };
        saveHostSettings();
    }
    try {
        onReady?.(id);
    }
    catch { }
    await saveHostSettingsNow();
    try {
        await module?.getUserAvatars?.(true, id);
    }
    catch { }
    return id;
}
async function uploadAvatar(id, from = '', given = null) {
    const script = await loadScriptModule();
    const fallback = script?.default_user_avatar || 'img/user-default.png';
    let blob = given;
    if (from && !blob)
        try {
            const response = await fetch(personaAvatarUrl$1(from), { cache: 'no-cache' });
            if (response.ok)
                blob = await response.blob();
        }
        catch {
            blob = null;
        }
    blob ||= await (await fetch(fallback)).blob();
    const form = new FormData();
    form.append('avatar', new File([blob], 'avatar.png', { type: given?.type || 'image/png' }));
    form.append('overwrite_name', id);
    const headers = { ...requestHeaders() };
    for (const key of Object.keys(headers))
        if (key.toLowerCase() === 'content-type')
            delete headers[key];
    const response = await fetch('/api/avatars/upload', { method: 'POST', headers, cache: 'no-cache', body: form });
    if (!response.ok)
        throw new Error(sxT("deQitHusnxXPQYu2wTubJ_qsu0FyzcVBzHVoO9s819vTm4"));
}
async function switchPersona(id) {
    const module = await loadPersonasModule();
    if (typeof module?.setUserAvatar !== 'function')
        return false;
    try {
        rememberGreeting();
    }
    catch { }
    await module.setUserAvatar(id, { toastPersonaNameChange: false });
    return true;
}
async function lockPersonaToChat() {
    const module = await loadPersonasModule();
    try {
        if (typeof module?.setPersonaLockState === 'function') {
            await module.setPersonaLockState(true, 'chat');
            return true;
        }
    }
    catch { }
    const ctx = getContext();
    const avatar = module?.user_avatar;
    if (!ctx?.chatMetadata || !avatar)
        return false;
    ctx.chatMetadata.persona = avatar;
    await ctx.saveMetadata?.();
    return true;
}
const personas = Object.freeze(Object.defineProperty({
    __proto__: null,
    bindCurrentLorebook,
    createPersona,
    currentPersona,
    currentPersonaId,
    listPersonas,
    lockPersonaToChat,
    personaAvatarUrl: personaAvatarUrl$1,
    personaById,
    readPersona,
    switchPersona,
    writeCurrentDescription,
    writePersonaDescription,
    writePersonaDescriptions
}, Symbol.toStringTag, { value: 'Module' }));
function powerUser() {
    const power = getContext()?.powerUserSettings;
    return power && typeof power === 'object' ? power : null;
}
async function emit(name, payload) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.[name];
    if (type)
        try {
            await ctx.eventSource?.emit?.(type, payload);
        }
        catch { }
}
function personaAvatarUrl(id) {
    return `/thumbnail?type=persona&file=${encodeURIComponent(id)}`;
}
async function personasFilter() {
    const module = await loadPersonasModule();
    const filter = module?.personasFilter;
    return filter && typeof filter === 'object' ? filter : null;
}
async function refreshPersonaList(focusId = '') {
    const module = await loadPersonasModule();
    if (typeof module?.getUserAvatars !== 'function')
        return false;
    try {
        await module.getUserAvatars(true, focusId);
    }
    catch {
        return false;
    }
    return true;
}
async function setPersonaTitle(id, title) {
    const descriptor = powerUser()?.persona_descriptions?.[id];
    if (!descriptor)
        throw new Error(sxT("uSfFMLVCOPK_8OrDcJQRqYG__MQtlQY5Xa2fltbNdRaDKz6BwN8Ut4w_6MRT7urRhA-pHzktGPMkZ8I-xHf"));
    const clean = String(title || '').trim();
    if (clean)
        descriptor.title = clean;
    else
        delete descriptor.title;
    await saveHostSettingsNow();
    await emit('PERSONA_UPDATED', id);
}
async function renamePersona(id, name) {
    const power = powerUser();
    const clean = String(name || '').trim();
    if (!power?.personas || !(id in power.personas))
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    const oldName = String(power.personas[id] || '');
    if (!clean || clean === oldName)
        return false;
    power.personas[id] = clean;
    if (id === await currentPersonaId()) {
        const script = await loadScriptModule();
        try {
            script?.setUserName?.(clean, { toastPersonaNameChange: false });
        }
        catch { }
    }
    await saveHostSettingsNow();
    await emit('PERSONA_RENAMED', { avatarId: id, oldName, newName: clean });
    await refreshPersonaList(id);
    return true;
}
async function deletePersona(id) {
    if (!powerUser() || !id)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    if (id === await currentPersonaId())
        throw new Error(sxT("YnMnbzFDsxIby8Dom_w79KWPQvk2HN9rECDLr7rw92RsY99XpaZBUOmZ3rI"));
    const { done } = await deletePersonas([id]);
    if (!done.length)
        throw new Error(sxT("ReHVvuHNizjHzbWuoLT70CDeCprZ5VLo"));
    return done[0].name;
}
async function deletePersonas(ids, onEach) {
    const power = powerUser();
    if (!power)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    const current = await currentPersonaId();
    const done = [];
    const failed = [];
    for (const id of [...new Set(ids)].filter(Boolean)) {
        let ok = id !== current;
        if (ok) {
            try {
                ok = (await fetch('/api/avatars/delete', { method: 'POST', headers: requestHeaders(), body: JSON.stringify({ avatar: id }) })).ok;
            }
            catch {
                ok = false;
            }
        }
        if (ok) {
            done.push({ id, name: String(power.personas?.[id] || '') });
            if (power.personas)
                delete power.personas[id];
            if (power.persona_descriptions)
                delete power.persona_descriptions[id];
            if (power.default_persona === id)
                power.default_persona = null;
        }
        else
            failed.push(id);
        onEach?.(done.length + failed.length);
    }
    if (!done.length)
        return { done, failed };
    await saveHostSettingsNow();
    const ctx = getContext();
    if (done.some(item => item.id === ctx?.chatMetadata?.persona)) {
        delete ctx.chatMetadata.persona;
        try {
            await ctx.saveMetadata?.();
        }
        catch { }
    }
    for (const item of done)
        await emit('PERSONA_DELETED', { avatarId: item.id, name: item.name });
    return { done, failed };
}
const personaAdmin = Object.freeze(Object.defineProperty({
    __proto__: null,
    deletePersona,
    deletePersonas,
    personaAvatarUrl,
    personasFilter,
    refreshPersonaList,
    renamePersona,
    setPersonaTitle
}, Symbol.toStringTag, { value: 'Module' }));
const HEADING = new RegExp(sxT("w0mbzz81FuDHRjCJqbki7BI98dLXnkQVrhpnY4ATRZlAhdfqATHP8_aca2akApqQJ4exoStUaNY5dYKvrLcjA3NoZIweJash-98lVFPpA9_4E8Umpcwytx_FQ6qFvjZufMrKv-1w9wGIxYZAqrkwTsvDuRlfqCx4EfygHsb3U9AAZwf0c7guz_RXzupOkkO9LXN2U7UhTcql4nJ68-rqYq58p874EsX3BW4"), "");
function splitSections(text) {
    const sections = [];
    let current = { title: '', lines: [] };
    for (const line of String(text || '').replace(/\r\n?/g, '\n').split('\n')) {
        const match = line.match(HEADING);
        if (match) {
            if (current.title || current.lines.join('').trim())
                sections.push(current);
            current = { title: match[1], lines: [] };
        }
        else {
            current.lines.push(line);
        }
    }
    if (current.title || current.lines.join('').trim())
        sections.push(current);
    return sections.map(section => ({ title: section.title, body: section.lines.join('\n').trim() }));
}
const SIDE_BY_SIDE = new RegExp(sxT("HnN3RiGMQ-sexuFOVoMTtJP3ZiZTX_xXy4ullieySugP40pA7G1qscoMPIQsqxe-Rd3Xr9dSpjLi6ovMKRGjHRijwpCnkuxZrDOYssZYA8Gk7Fxko4NxeqN_9fz_SIPmSVxaPQSCRt4uvyvlEVJxo31oGvlpmNTk7IBRAA2toycVZnkogJ65iicsRZTBUlqYbWLcMYuRzn9uzaLZFdEnW0yBt0Zm0gPPVDG3u0g_XuY60T3sZo7tYHH-ZqEHmyvh1rOnKW7YnadrVIrIeksSmmuM2-yaqP67QJ-M3I"), "");
function fieldValue(text, label) {
    const base = splitSections(text).find(section => section.title === sxT("ZNY99OjuNfI"));
    const want = label.replace(/\s/g, '');
    for (const raw of (base ? base.body : String(text || '')).split('\n')) {
        const line = raw.replace(/^\s*(?:[-*•+]\s+)?/, '').replace(/\*\*/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').trim();
        const first = line.search(new RegExp(sxT("xcL_r9wDAS4"), ""));
        if (first > 0 && line.slice(0, first).replace(/\s/g, '') === want)
            return line.slice(first + 1).split(SIDE_BY_SIDE)[0].trim();
        for (const piece of line.split(SIDE_BY_SIDE).slice(1)) {
            const at = piece.search(new RegExp(sxT("xcL_r9wDAS4"), ""));
            if (at > 0 && piece.slice(0, at).replace(/\s/g, '') === want)
                return piece.slice(at + 1).trim();
        }
    }
    return '';
}
function summaryLine(text) {
    const pick = (...labels) => {
        for (const label of labels) {
            const value = fieldValue(text, label);
            if (value)
                return value;
        }
        return '';
    };
    const parts = [pick(sxT("zQub44")), pick(sxT("JZ9S1w")), pick(sxT("6zv2BUFSBqz4ulrX9Xw"), sxT("lDu9P4"), sxT("ds3XP4"))].filter(Boolean);
    return parts.map(part => part.split(new RegExp(sxT("0BfnxLazN5bnE6XncQ3Z8hNg"), ""))[0].trim().slice(0, 16)).filter(Boolean).join(' · ');
}
const cache = new Map();
const MAX_CACHE = 400;
const PREVIEW = 80;
const FIELDS = [[sxT("zQub44")], [sxT("JZ9S1w")], [sxT("nvfnGRTHCxcKuy"), sxT("lDu9P4"), sxT("ds3XP4")]];
const clean = raw => raw.replace(/^[\s#>*\-•·+]+/, '').replace(/\*\*|__/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').trim();
function looseSummary(text) {
    const found = [];
    for (const raw of text.split(new RegExp(sxT("Jrzs6J6SxqvCu882vPG"), ""))) {
        const line = clean(raw);
        const at = line.search(new RegExp(sxT("xcL_r9wDAS4"), ""));
        if (at <= 0)
            continue;
        const label = line.slice(0, at).replace(/\s/g, '');
        const value = line.slice(at + 1).trim();
        if (!value)
            continue;
        FIELDS.forEach((names, index) => {
            if (!found[index] && names.includes(label))
                found[index] = value;
        });
    }
    const parts = found.filter(Boolean).map(value => value.split(new RegExp(sxT("0BfnxLazN5bnE6XncQ3Z8hNg"), ""))[0].trim().slice(0, 16)).filter(Boolean);
    return parts.length >= 2 ? parts.join(' · ') : '';
}
const isHeading = (raw, line) => /^\s*#/.test(raw) || (line.length <= 12 && !new RegExp(sxT("lkjTKPZuCiAr_C3RRFZee40XwZ1V2QYm7dH_cxjVN7pSU1zFjkVH4KZnbZHlNOOVlIjyj4"), "").test(line.replace(new RegExp(sxT("Csi5w48CGBQsoh43pWbbACxIyQVQN5IhNYw_uo_ID18TP_x9w0nCmjd07b-66iXTMOZVRYU-TJEOvUMUwMtvSTQ3J8pIJH_wGBf"), ""), '')));
function preview(text) {
    const lines = String(text || '').split('\n').map(raw => ({ raw, line: clean(raw) })).filter(item => item.line);
    const body = lines.filter((item, index) => !(isHeading(item.raw, item.line) && index < lines.length - 1));
    let out = '';
    for (const { line } of body.length ? body : lines) {
        out = out ? `${out} ${line}` : line;
        if (out.length >= PREVIEW)
            break;
    }
    return out.length > PREVIEW ? `${out.slice(0, PREVIEW)}…` : out;
}
function personaSummary(id, description) {
    const text = String(description || '');
    const hit = cache.get(id);
    if (hit && hit.text === text)
        return hit.line;
    const line = text.trim() ? (summaryLine(text) || looseSummary(text) || preview(text)) : '';
    if (cache.size >= MAX_CACHE)
        cache.clear();
    cache.set(id, { text, line });
    return line;
}
const LONG_PERSONA = 3000;
function isLongPersona(persona) {
    return String(persona?.description || '').trim().length > LONG_PERSONA;
}
const UNGROUPED = '';
const UNGROUPED_LABEL = sxT("FpgDF9p945v");
const UNTAGGED_LABEL = sxT("Fp0FMg3uPzf");
const TAG_MAX = 12;
const TAGS_EACH = 8;
const cleanTag = value => String(value ?? '').replace(new RegExp(sxT("8jvkOcnNs2zFocgzvPG"), "g"), '').replace(/\s+/g, ' ').trim().slice(0, TAG_MAX);
const cleanTags = list => [...new Set((Array.isArray(list) ? list : []).map(cleanTag).filter(Boolean))].slice(0, TAGS_EACH);
function splitLegacyGroups(groups, tags, cardNames) {
    const next = { groups: {}, tags: { ...tags } };
    for (const [id, raw] of Object.entries(groups)) {
        const name = String(raw ?? '').trim();
        if (!name || cardNames.has(name))
            next.groups[id] = name;
        else
            next.tags[id] = cleanTags([...(Array.isArray(next.tags[id]) ? next.tags[id] : []), name]);
    }
    return next;
}
function hostNames(ctx = getContext()) {
    const cardNames = new Map();
    for (const card of ctx?.characters || []) {
        if (card?.avatar && card?.name)
            cardNames.set(card.avatar, String(card.name).trim());
    }
    const chatGroupNames = new Map();
    for (const group of ctx?.groups || []) {
        if (group?.id !== undefined && group?.name)
            chatGroupNames.set(String(group.id), String(group.name).trim());
    }
    return { cardNames, chatGroupNames };
}
function migrate(lib) {
    if (Object.values(lib.groups).some(name => String(name ?? '').trim())) {
        const ctx = getContext();
        if (!Array.isArray(ctx?.characters) || !ctx.characters.length)
            return;
        const { cardNames, chatGroupNames } = hostNames(ctx);
        Object.assign(lib, splitLegacyGroups(lib.groups, lib.tags, new Set([...cardNames.values(), ...chatGroupNames.values()])));
    }
    lib.v = 2;
    saveDraft('library');
}
function library() {
    const lib = getSettings().library;
    for (const key of ['groups', 'tags'])
        if (!lib[key] || typeof lib[key] !== 'object' || Array.isArray(lib[key]))
            lib[key] = {};
    for (const key of ['collapsed', 'collapsedTags'])
        if (!Array.isArray(lib[key]))
            lib[key] = [];
    if (lib.v !== 2)
        migrate(lib);
    return lib;
}
function resolveGroup(persona, facts) {
    const mine = facts.assigned[persona.id];
    if (typeof mine === 'string')
        return mine.trim();
    for (const link of persona.connections || []) {
        const name = link?.type === 'character' ? facts.cardNames.get(link.id) : link?.type === 'group' ? facts.chatGroupNames.get(String(link.id)) : '';
        if (name)
            return name;
    }
    const title = String(persona.title || '');
    if (title.length >= 2) {
        const hit = facts.known.find(name => title.includes(name));
        if (hit)
            return hit;
    }
    return UNGROUPED;
}
function lastChats(ctx = getContext()) {
    const map = new Map();
    for (const item of [...(ctx?.characters || []), ...(ctx?.groups || [])]) {
        const name = String(item?.name || '').trim();
        if (name)
            map.set(name, Math.max(map.get(name) || 0, Number(item.date_last_chat) || 0));
    }
    return map;
}
const bornAt = id => { const time = Number(/^(\d{13})(?!\d)/.exec(String(id))?.[1]); return time > 1.5e12 && time < Date.now() + 864e5 ? time : 0; };
function sortRecent(personas, facts = readFacts()) {
    const chats = lastChats();
    const at = new Map(personas.map(persona => [persona.id, Math.max(chats.get(resolveGroup(persona, facts)) || 0, bornAt(persona.id))]));
    return [...personas].sort((a, b) => at.get(b.id) - at.get(a.id) || byName(a, b));
}
function readFacts() {
    const assigned = library().groups;
    const { cardNames, chatGroupNames } = hostNames();
    const names = new Set([...Object.values(assigned), ...cardNames.values()].map(name => String(name || '').trim()).filter(name => name.length >= 2));
    return { assigned, cardNames, chatGroupNames, known: [...names].sort((a, b) => b.length - a.length) };
}
function currentCardName() {
    const ctx = getContext();
    if (!ctx)
        return '';
    if (ctx.groupId)
        return String((ctx.groups || []).find(group => String(group?.id) === String(ctx.groupId))?.name || '').trim();
    const id = ctx.characterId;
    if (id === undefined || id === null || id === '')
        return '';
    return String(ctx.characters?.[id]?.name || '').trim();
}
function compareGroups(a, b) {
    if (a === b)
        return 0;
    if (a === UNGROUPED)
        return 1;
    if (b === UNGROUPED)
        return -1;
    return a.localeCompare(b, 'zh-Hans-CN');
}
const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN') || String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN');
const toGroups = (buckets, none) => [...buckets.keys()].sort(compareGroups).map(name => ({ name, label: name || none, items: buckets.get(name).sort(byName) }));
function put(buckets, name, item) {
    if (!buckets.has(name))
        buckets.set(name, []);
    buckets.get(name).push(item);
}
function buildGroups(personas, facts = readFacts()) {
    const buckets = new Map();
    for (const persona of personas)
        put(buckets, resolveGroup(persona, facts), persona);
    return toGroups(buckets, UNGROUPED_LABEL);
}
function buildTagGroups(personas, tagsFor = persona => tagsOf(persona.id)) {
    const buckets = new Map();
    for (const persona of personas) {
        const tags = tagsFor(persona);
        for (const name of tags.length ? tags : [UNGROUPED])
            put(buckets, name, persona);
    }
    return toGroups(buckets, UNTAGGED_LABEL);
}
function assignGroup(id, name) {
    library().groups[id] = String(name || '').trim().slice(0, 40);
    saveDraft('library');
}
function tagsOf(id) {
    const list = library().tags[id];
    return Array.isArray(list) ? list.filter(tag => typeof tag === 'string' && tag) : [];
}
function setTags(id, tags) {
    const lib = library();
    const clean = cleanTags(tags);
    if (clean.length)
        lib.tags[id] = clean;
    else
        delete lib.tags[id];
    saveDraft('library');
    return clean;
}
function tagSizes(ids) {
    const sizes = new Map();
    for (const id of ids)
        for (const tag of tagsOf(id))
            sizes.set(tag, (sizes.get(tag) || 0) + 1);
    return new Map([...sizes].sort((a, b) => compareGroups(a[0], b[0])));
}
function primaryTags(ids) {
    const sizes = tagSizes(ids);
    const order = [...sizes.keys()];
    const map = new Map();
    for (const id of ids) {
        const tags = tagsOf(id).filter(tag => sizes.has(tag));
        map.set(id, tags.sort((a, b) => sizes.get(b) - sizes.get(a) || order.indexOf(a) - order.indexOf(b))[0] || UNGROUPED);
    }
    return map;
}
function applyMany({ cards = [], tags = [] }) {
    const lib = library();
    const ids = [...new Set([...cards, ...tags].map(item => item.id))];
    const before = ids.map(id => [id, id in lib.groups ? lib.groups[id] : undefined, Array.isArray(lib.tags[id]) ? [...lib.tags[id]] : undefined]);
    for (const { id, group } of cards)
        lib.groups[id] = String(group || '').trim().slice(0, 40);
    for (const { id, tag } of tags)
        lib.tags[id] = cleanTags([...(Array.isArray(lib.tags[id]) ? lib.tags[id] : []), tag]);
    saveDraft('library');
    return () => {
        const now = library();
        for (const [id, group, list] of before) {
            if (group === undefined)
                delete now.groups[id];
            else
                now.groups[id] = group;
            if (list === undefined)
                delete now.tags[id];
            else
                now.tags[id] = list;
        }
        saveDraft('library');
    };
}
function forgetPersona(id) {
    const lib = library();
    const { playAs } = getSettings();
    if (!(id in lib.groups) && !(id in lib.tags) && !(id in playAs))
        return;
    delete lib.groups[id];
    delete lib.tags[id];
    delete playAs[id];
    saveDraft('library');
    saveSettings();
}
const WAYS = ['card', 'tag', 'flat'];
function viewBy() {
    const { by } = library();
    return WAYS.includes(by) ? by : 'card';
}
function setViewBy(by) {
    library().by = WAYS.includes(by) ? by : 'card';
    saveDraft('library');
}
const pagesWidened = () => library().widened === true;
function markPagesWidened() {
    library().widened = true;
    saveDraft('library');
}
const folded = by => library()[by === 'tag' ? 'collapsedTags' : 'collapsed'];
function isCollapsed(name, by = 'card') {
    return folded(by).includes(name);
}
function toggleCollapsed(name, by = 'card') {
    const list = folded(by);
    const at = list.indexOf(name);
    if (at >= 0)
        list.splice(at, 1);
    else
        list.push(name);
    saveDraft('library');
    return at < 0;
}
function nativeEnabled() {
    return library().native !== false;
}
function setNativeEnabled(on) {
    library().native = !!on;
    saveDraft('library');
}
const WAITS = [300, 600, 1200];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function loreName() {
    const power = getContext()?.powerUserSettings;
    return typeof power?.persona_description_lorebook === 'string' ? power.persona_description_lorebook : '';
}
let refreshing = null;
const tried = new Set();
async function ensureListed(name = loreName()) {
    if (!name)
        return false;
    if (worldBookNames().includes(name))
        return true;
    if (tried.has(name) && !refreshing)
        return false;
    tried.add(name);
    refreshing ||= refreshWorldList(name, { sure: false }).finally(() => { refreshing = null; });
    await refreshing;
    return worldBookNames().includes(name);
}
const shown = node => !!node?.isConnected && node.getClientRects().length > 0;
function selectedName() {
    const select = document.getElementById('world_editor_select');
    return select?.isConnected ? String(select.selectedOptions?.[0]?.textContent || '').trim() : '';
}
async function openBook(name) {
    const module = await loadWorldInfoModule();
    if (typeof module?.openWorldInfoEditor === 'function') {
        module.openWorldInfoEditor(name);
        return;
    }
    const select = document.getElementById('world_editor_select');
    const option = [...(select?.options || [])].find(item => item.textContent.trim() === name);
    if (!option)
        return;
    const $ = globalThis.jQuery;
    if ($)
        $(select).val(option.value).trigger('change');
    else {
        select.value = option.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }
}
async function checkLoreOpened() {
    const name = loreName();
    if (!name)
        return;
    if (!(await ensureListed(name))) {
        toast('warning', (sxT("sTAD53VpBX9K4OHIg6AT8mK0Tlf") + String(name) + sxT("T4lZJytryrx-eBDWJVXyosQG8aWHoOJ2or5gFK2kZd6dI6hQVfSA4mmwB4rlyxi1D1DiJLRf18bkC2FoZ9jv43kvKN9")));
        return;
    }
    let relisted = false;
    for (const wait of WAITS) {
        await sleep(wait);
        if (selectedName() === name)
            return;
        const select = document.getElementById('world_editor_select');
        if (!shown(document.getElementById('WorldInfo')) || !select?.isConnected)
            continue;
        if (!relisted && ![...select.options].some(option => option.textContent.trim() === name)) {
            relisted = true;
            await refreshWorldList(name, { sure: false });
        }
        await openBook(name);
    }
}
const nativeLore = Object.freeze(Object.defineProperty({
    __proto__: null,
    checkLoreOpened,
    ensureListed
}, Symbol.toStringTag, { value: 'Module' }));
const STAMP = '(\\d{4})-(\\d{1,2})-(\\d{1,2})\\s?@\\s?(\\d{1,2})h\\s?(\\d{1,2})m\\s?(\\d{1,2})s(?:\\s?\\d{1,3}ms)?';
const stripExt = name => String(name ?? '').replace(/\.jsonl$/i, '');
const two = value => String(value).padStart(2, '0');
const dayOf = (found, clock) => ("" + String(Number(found[2])) + sxT("IhD4Vgla") + String(Number(found[3])) + sxT("v_6hzy") + String(clock ? ` ${two(found[4])}:${two(found[5])}${clock > 1 ? `:${two(found[6])}` : ''} ` : ''));
function read(fileName, clock, labels) {
    const name = stripExt(fileName).trim();
    if (!name)
        return { title: sxT("0xUR7d8dw7M9XpqzOTv"), named: false };
    const label = labels?.[name];
    if (typeof label === 'string' && label)
        return { title: label, named: true };
    const plain = title => ({ title, named: false });
    const branch = name.match(/^(.+) - Branch #(\d+)$/);
    if (branch) {
        const base = read(branch[1], clock, labels);
        return { title: ("" + String(base.title) + sxT("afqVz9hREYZzUlYq") + String(Number(branch[2]))), named: base.named };
    }
    const split = name.match(new RegExp(`^Branch #\\d+ - ${STAMP}$`));
    if (split)
        return plain(("" + String(dayOf(split, clock)) + sxT("7N6udqFOpF8")));
    const checkpoint = name.match(new RegExp(`^Checkpoint #\\d+ - ${STAMP}$`));
    if (checkpoint)
        return plain(("" + String(dayOf(checkpoint, clock)) + sxT("9Gz9IJFODE4")));
    const imported = name.match(new RegExp(`^(?:.* - )?${STAMP} imported(?: \\(\\d+\\))?$`));
    if (imported)
        return plain(("" + String(dayOf(imported, clock)) + sxT("luhFSzsW")));
    const made = name.match(new RegExp(`^(?:.* - )?${STAMP}$`));
    if (made)
        return plain(("" + String(dayOf(made, clock)) + sxT("7ZISt4")));
    return { title: name, named: true };
}
const branchTitle = (fileName, clock = 0, labels = undefined) => read(fileName, clock, labels).title;
const hasName = (fileName, labels = undefined) => read(fileName, 0, labels).named;
function branchTitles(names, labels = undefined) {
    const titles = new Map(names.map(name => [name, branchTitle(name, 0, labels)]));
    for (const clock of [1, 2]) {
        const times = new Map();
        for (const title of titles.values())
            times.set(title, (times.get(title) || 0) + 1);
        for (const [name, title] of titles)
            if (times.get(title) > 1)
                titles.set(name, branchTitle(name, clock, labels));
    }
    return titles;
}
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
function parseStamp(value) {
    if (typeof value === 'number')
        return Number.isFinite(value) ? value : NaN;
    const text = String(value ?? '').trim();
    if (!text)
        return NaN;
    if (/^\d{10,}(?:\.\d+)?$/.test(text))
        return Number(text);
    const old = text.match(/^([A-Za-z]+) (\d{1,2}), (\d{4}) (\d{1,2}):(\d{2})\s*([ap]m)$/i);
    if (old) {
        const month = MONTHS.indexOf(old[1].toLowerCase());
        if (month === -1)
            return NaN;
        const hour = (Number(old[4]) % 12) + (old[6].toLowerCase() === 'pm' ? 12 : 0);
        return new Date(Number(old[3]), month, Number(old[2]), hour, Number(old[5])).getTime();
    }
    const human = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s?@\s?(\d{1,2})h\s?(\d{1,2})m\s?(\d{1,2})s/);
    if (human)
        return new Date(Number(human[1]), Number(human[2]) - 1, Number(human[3]), Number(human[4]), Number(human[5]), Number(human[6])).getTime();
    return Date.parse(text);
}
const midnight = time => { const date = new Date(time); date.setHours(0, 0, 0, 0); return date.getTime(); };
function whenText(stamp, now = Date.now()) {
    const time = parseStamp(stamp);
    if (!Number.isFinite(time))
        return '';
    if (Math.abs(now - time) < 10 * 60 * 1000)
        return sxT("ThL944");
    const days = Math.round((midnight(now) - midnight(time)) / 86400000);
    if (days <= 0)
        return sxT("Di0lTy");
    if (days === 1)
        return sxT("BkslTy");
    if (days < 7)
        return ("" + String(days) + sxT("IhDRkqWs"));
    if (days < 14)
        return sxT("sigLqI");
    const date = new Date(time);
    const short = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return date.getFullYear() === new Date(now).getFullYear() ? short : `${date.getFullYear()}-${short}`;
}
const PER_CARD = 60;
const TOTAL = 800;
const LABEL_MAX = 40;
const plain = value => !!value && typeof value === 'object' && !Array.isArray(value);
const own = (bag, key) => Object.prototype.hasOwnProperty.call(bag, key);
function bag(key) {
    const store = getSettings().branches;
    if (!plain(store[key]))
        store[key] = {};
    return store[key];
}
const seen = () => bag('seen');
const labels = () => bag('names');
const bags = () => [seen(), labels()];
const copyOf = (all, card) => (plain(all[card]) ? Object.fromEntries(Object.entries(all[card]).filter(([, value]) => typeof value === 'string' && value)) : {});
const seenOf = card => copyOf(seen(), card);
const labelsOf = card => copyOf(labels(), card);
function setLabel(card, chat, text) {
    if (!card || !chat)
        return false;
    const all = labels();
    const before = copyOf(all, card)[chat] || '';
    const name = String(text ?? '').replace(/\s+/g, ' ').trim().slice(0, LABEL_MAX).trim();
    const want = name === branchTitle(chat) ? '' : name;
    if (want === before)
        return false;
    const mine = copyOf(all, card);
    if (want)
        mine[chat] = want;
    else
        delete mine[chat];
    if (Object.keys(mine).length)
        all[card] = mine;
    else
        delete all[card];
    saveSettings();
    return true;
}
function trim(all) {
    let total = 0;
    for (const card of Object.keys(all)) {
        if (!plain(all[card])) {
            delete all[card];
            continue;
        }
        const names = Object.keys(all[card]);
        for (const name of names.slice(0, Math.max(0, names.length - PER_CARD)))
            delete all[card][name];
        total += Math.min(names.length, PER_CARD);
    }
    for (const card of Object.keys(all)) {
        if (total <= TOTAL)
            break;
        total -= Object.keys(all[card]).length;
        delete all[card];
    }
}
function remember(card, chat, persona) {
    if (!card || !chat || typeof persona !== 'string' || !persona)
        return false;
    const all = seen();
    if (plain(all[card]) && own(all[card], chat) && all[card][chat] === persona)
        return false;
    const mine = plain(all[card]) ? { ...all[card] } : {};
    delete mine[chat];
    mine[chat] = persona;
    delete all[card];
    all[card] = mine;
    trim(all);
    saveSettings();
    return true;
}
function rememberMany(card, pairs) {
    let changed = 0;
    for (const [chat, persona] of pairs)
        if (remember(card, chat, persona))
            changed += 1;
    return changed;
}
function renameBranch(card, from, to) {
    if (!to || from === to)
        return false;
    let changed = false;
    for (const all of bags()) {
        if (!plain(all[card]) || !own(all[card], from))
            continue;
        const drop = all === labels() && hasName(to);
        const next = {};
        for (const [name, value] of Object.entries(all[card])) {
            if (name === to || (drop && name === from))
                continue;
            next[name === from ? to : name] = value;
        }
        if (Object.keys(next).length)
            all[card] = next;
        else
            delete all[card];
        changed = true;
    }
    if (changed)
        saveSettings();
    return changed;
}
function renameCard(from, to) {
    if (!from || !to || from === to)
        return false;
    let changed = false;
    for (const all of bags()) {
        if (!plain(all[from]))
            continue;
        all[to] = { ...(plain(all[to]) ? all[to] : {}), ...all[from] };
        delete all[from];
        changed = true;
    }
    if (changed)
        saveSettings();
    return changed;
}
function forgetCard(card) {
    let changed = false;
    for (const all of card ? bags() : [])
        if (own(all, card)) {
            delete all[card];
            changed = true;
        }
    if (changed)
        saveSettings();
    return changed;
}
function forgetBranch(chat, card = '', groupsOnly = false) {
    let changed = false;
    for (const all of bags()) {
        for (const key of card ? [card] : Object.keys(all)) {
            if (groupsOnly && !key.startsWith('group:'))
                continue;
            if (!plain(all[key]) || !own(all[key], chat))
                continue;
            delete all[key][chat];
            if (!Object.keys(all[key]).length)
                delete all[key];
            changed = true;
        }
    }
    if (changed)
        saveSettings();
    return changed;
}
function pruneBranches(card, names) {
    const all = seen();
    if (!plain(all[card]))
        return false;
    const keep = new Set(names);
    const gone = Object.keys(all[card]).filter(name => !keep.has(name));
    for (const name of gone)
        delete all[card][name];
    if (!Object.keys(all[card]).length)
        delete all[card];
    if (gone.length)
        saveSettings();
    return gone.length > 0;
}
function forgetPersonas(ids) {
    const gone = new Set(ids);
    const all = seen();
    let count = 0;
    for (const card of Object.keys(all)) {
        if (!plain(all[card])) {
            delete all[card];
            continue;
        }
        for (const [name, id] of Object.entries(all[card]))
            if (gone.has(id)) {
                delete all[card][name];
                count += 1;
            }
        if (!Object.keys(all[card]).length)
            delete all[card];
    }
    return count;
}
function branchesByPersona(card, now, names) {
    const mine = seenOf(card);
    if (now?.chat && now.persona)
        mine[now.chat] = now.persona;
    const titles = branchTitles([...new Set([...(Array.isArray(names) ? names : []), ...Object.keys(mine)])], labelsOf(card));
    const map = new Map();
    for (const [chat, id] of Object.entries(mine)) {
        if (!map.has(id))
            map.set(id, []);
        map.get(id).push(titles.get(chat));
    }
    return map;
}
const KEY = 'totos_group';
let hooked = null;
let active = null;
let scope = 'card';
let known$1 = null;
function strangerCame(cards, showing) {
    const fresh = known$1 ? [...cards.keys()].filter(id => !known$1.has(id)) : [];
    known$1 = new Set(cards.keys());
    const lost = fresh.find(id => (cards.get(id) ?? '') !== showing);
    return lost === undefined ? null : cards.get(lost) ?? '';
}
function scopeNow() {
    return scope;
}
function setScope(value) {
    scope = value === 'all' || value === 'branch' ? value : 'card';
}
const searching = () => !!String(globalThis.document?.getElementById('persona_search_bar')?.value || '').trim();
function branchScope() {
    return scope === 'branch' && !searching() && !!currentCardName();
}
function scopedCard(cards = cardMap()) {
    if (scope !== 'card' || searching())
        return null;
    const name = currentCardName();
    if (!name)
        return null;
    for (const card of cards.values())
        if (card === name)
            return name;
    return null;
}
function activeGroup() {
    return active;
}
function setActiveGroup(name) {
    active = name;
}
const showingAll = cards => active === null && !searching() && !branchScope() && scopedCard(cards) === null;
function showingFolders(cards = cardMap()) {
    return viewBy() !== 'flat' && showingAll(cards);
}
function showingFlat(cards = cardMap()) {
    return viewBy() === 'flat' && showingAll(cards);
}
function cardMap() {
    const facts = readFacts();
    const map = new Map();
    for (const persona of listPersonas())
        map.set(persona.id, resolveGroup(persona, facts));
    return map;
}
function groupMap() {
    return viewBy() === 'tag' ? primaryTags(listPersonas().map(persona => persona.id)) : cardMap();
}
function groupSizes(map = groupMap()) {
    const sizes = new Map();
    if (viewBy() !== 'tag') {
        for (const name of map.values())
            sizes.set(name, (sizes.get(name) || 0) + 1);
        return sizes;
    }
    const ids = [...map.keys()];
    for (const [tag, count] of tagSizes(ids))
        sizes.set(tag, count);
    const bare = ids.filter(id => !tagsOf(id).length).length;
    if (bare)
        sizes.set('', bare);
    return sizes;
}
function arrange(ids, map, first = '') {
    const buckets = new Map();
    for (const id of ids) {
        const name = map.get(id) ?? '';
        if (!buckets.has(name))
            buckets.set(name, []);
        buckets.get(name).push(id);
    }
    const out = [];
    const order = (a, b) => (first && a === first ? -1 : first && b === first ? 1 : compareGroups(a, b));
    for (const name of [...buckets.keys()].sort(order))
        out.push(...buckets.get(name));
    return out;
}
function recentIds(ids) {
    const left = new Set(ids);
    return [...sortRecent(listPersonas()).map(persona => persona.id).filter(id => left.delete(id)), ...left];
}
function filterStep(ids) {
    if (!Array.isArray(ids))
        return ids;
    let map = groupMap();
    const cards = viewBy() === 'tag' ? cardMap() : map;
    const showing = scopedCard(cards) ?? (viewBy() === 'card' && active !== null ? active : undefined);
    const lost = strangerCame(cards, showing);
    if (lost !== null && !searching()) {
        scope = 'all';
        if (viewBy() === 'tag') {
            setViewBy('card');
            map = cards;
        }
        active = viewBy() === 'flat' ? null : lost;
    }
    if (branchScope())
        return [];
    const mine = scopedCard(cards);
    if (mine !== null)
        return ids.filter(id => (cards.get(id) ?? '') === mine);
    if (showingFolders(cards))
        return [];
    const first = viewBy() === 'tag' ? '' : currentCardName();
    const inGroup = viewBy() === 'tag' ? id => (active ? tagsOf(id).includes(active) : !tagsOf(id).length) : id => (map.get(id) ?? '') === active;
    const out = active === null ? ids.slice() : ids.filter(inGroup);
    if (active !== null)
        return out;
    const flat = viewBy() === 'flat';
    if (flat && searching())
        return out;
    Object.defineProperty(out, 'sort', {
        configurable: true, writable: true, enumerable: false,
        value(compare) {
            Array.prototype.sort.call(this, compare);
            const next = flat ? recentIds(Array.from(this)) : arrange(Array.from(this), map, first);
            this.length = 0;
            for (const id of next)
                this.push(id);
            return this;
        },
    });
    return out;
}
async function hookFilter() {
    if (hooked)
        return true;
    const filter = await personasFilter();
    if (!filter?.filterFunctions || typeof filter.filterFunctions !== 'object' || typeof filter.applyFilters !== 'function')
        return false;
    filter.filterFunctions[KEY] = filterStep;
    hooked = filter;
    return true;
}
function unhookFilter() {
    if (hooked?.filterFunctions)
        delete hooked.filterFunctions[KEY];
    hooked = null;
    active = null;
    scope = 'card';
    known$1 = null;
}
function cardKeyNow(ctx = getContext()) {
    if (!ctx)
        return '';
    if (ctx.groupId)
        return `group:${ctx.groupId}`;
    const avatar = ctx.characters?.[ctx.characterId]?.avatar;
    return typeof avatar === 'string' ? avatar : '';
}
function chatNow(ctx = getContext()) {
    try {
        const id = ctx?.getCurrentChatId?.();
        return typeof id === 'string' ? stripExt(id) : '';
    }
    catch {
        return '';
    }
}
function cardNow() {
    const ctx = getContext();
    if (!ctx || ctx.groupId)
        return null;
    const card = ctx.characters?.[ctx.characterId];
    if (typeof card?.avatar !== 'string' || !card.avatar)
        return null;
    return { avatar: card.avatar, name: String(card.name || ''), chat: chatNow(ctx) };
}
let known = { key: '', card: '', names: null };
function chatList(data) {
    if (Array.isArray(data))
        return data;
    return data && typeof data === 'object' && !data.error ? Object.values(data) : null;
}
function setBranchNames(card, names) {
    const whole = !card.chat || names.includes(card.chat);
    const before = known.card === card.avatar && known.names ? known.names : [];
    known = { key: `${card.avatar}|${card.chat}`, card: card.avatar, names: whole ? names : [...new Set([...before, ...names, card.chat])] };
    if (whole)
        pruneBranches(card.avatar, names);
}
function branchNames(onReady) {
    const card = cardNow();
    if (!card)
        return null;
    const key = `${card.avatar}|${card.chat}`;
    if (known.key === key)
        return known.names;
    known = { key, card: card.avatar, names: known.card === card.avatar ? known.names : null };
    fetch('/api/characters/chats', { method: 'POST', headers: requestHeaders(), cache: 'no-cache', body: JSON.stringify({ avatar_url: card.avatar, simple: true }) })
        .then(response => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
        .then(data => {
        const list = chatList(data);
        if (known.key !== key || !list)
            return;
        setBranchNames(card, list.map(item => stripExt(item?.file_name)).filter(Boolean));
        onReady?.();
    })
        .catch(() => { });
    return known.names;
}
function knownBranchNames() {
    const card = cardNow();
    return card && known.card === card.avatar ? known.names : null;
}
function forgetBranchNames() {
    known = { ...known, key: '' };
}
const LINE = 'sx-native-branchline';
function pageOpen(node) {
    const page = node.closest('.drawer-content');
    return page ? page.classList.contains('openDrawer') : node.getClientRects().length > 0;
}
function createBranchGlue(block, repaint) {
    let tab = null;
    let wanted = false;
    let coming = null;
    return {
        count() {
            const names = pageOpen(block) ? branchNames(repaint) : knownBranchNames();
            return names?.length || 0;
        },
        again() {
            forgetBranchNames();
            tab?.again();
        },
        show(on) {
            wanted = on;
            if (tab) {
                tab.show(on);
                return;
            }
            if (!on || coming)
                return;
            coming = import("./nativeTab.js?v=0.88.0").then(module => {
                tab = module.createBranchTab();
                block.before(tab.node);
                tab.show(wanted);
            }).catch(error => { coming = null; console.warn(sxT("aCcKvArZc7hxulxopK0ixuCk8eRURXQ8NbHxuvJttPq3Ry"), error); });
        },
        lines(rows, on) {
            const card = on ? cardNow() : null;
            const ctx = getContext();
            const lock = ctx?.chatMetadata?.persona;
            const locked = typeof lock === 'string' && !!lock && Object.prototype.hasOwnProperty.call(ctx?.powerUserSettings?.personas || {}, lock);
            const using = locked ? lock : block.querySelector(':scope > .avatar-container.selected[data-avatar-id]')?.getAttribute('data-avatar-id') || '';
            const used = card ? branchesByPersona(card.avatar, card.chat && using ? { chat: card.chat, persona: using } : undefined, knownBranchNames()) : new Map();
            for (const row of rows) {
                const holder = row.querySelector('.character_select_container') || row;
                const names = used.get(row.getAttribute('data-avatar-id'));
                let line = holder.querySelector(`:scope > .${LINE}`);
                if (!names?.length) {
                    line?.remove();
                    continue;
                }
                if (!line) {
                    line = h('div', { class: LINE });
                    holder.append(line);
                }
                line.textContent = (sxT("n__gV7UH") + String(names.join(sxT("4qk"))));
            }
        },
        stop() {
            wanted = false;
            tab?.remove();
            tab = null;
            for (const line of block.querySelectorAll(`.${LINE}`))
                line.remove();
        },
    };
}
function createScopeSwitch(repaint, onShown) {
    const card = h('button', { type: 'button' });
    const branch = h('button', { type: 'button', hidden: true });
    const all = h('button', { type: 'button' });
    const node = h('div', { class: 'sx-native sx-native-seg sx-native-scope', hidden: true, attrs: { role: 'group', 'aria-label': sxT("5KgJdNx38Au2-I") } }, card, branch, all);
    const go = value => {
        if (scopeNow() === value)
            return;
        setScope(value);
        setActiveGroup(null);
        refreshPersonaList().then(repaint, repaint);
    };
    card.addEventListener('click', () => go('card'));
    branch.addEventListener('click', () => go('branch'));
    all.addEventListener('click', () => go('all'));
    let visible = false;
    let stale = false;
    let last = currentCardName();
    const reset = () => {
        if (!stale && scopeNow() === 'card')
            return;
        stale = false;
        setScope('card');
        setActiveGroup(null);
        refreshPersonaList().then(repaint, repaint);
    };
    const onChat = () => {
        const now = currentCardName();
        if (now === last)
            return;
        last = now;
        stale = true;
        if (visible)
            reset();
    };
    const ctx = getContext();
    const chatChanged = ctx?.eventTypes?.CHAT_CHANGED;
    if (chatChanged)
        try {
            ctx.eventSource?.on?.(chatChanged, onChat);
        }
        catch { }
    const page = document.getElementById('PersonaManagement') || document.getElementById('persona-management-block');
    let seen = false;
    const watcher = page && typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
        const now = entries.some(entry => entry.isIntersecting);
        if (now && !visible) {
            reset();
            if (onShown && seen) {
                try {
                    onShown();
                }
                catch { }
                repaint();
            }
        }
        visible = now;
        seen = true;
    }) : null;
    watcher?.observe(page);
    return {
        node,
        paint({ mine, total, branches, shown }) {
            node.hidden = !shown;
            if (scopeNow() === 'branch' && branches < 2) {
                setScope('card');
                queueMicrotask(() => refreshPersonaList().then(repaint, repaint));
            }
            const now = scopeNow();
            card.hidden = mine === 0;
            branch.hidden = branches < 2;
            card.textContent = (sxT("1Ve7FRE3we4") + String(mine));
            branch.textContent = (sxT("n__gVPla") + String(branches));
            all.textContent = (sxT("2uKINlla") + String(total));
            card.setAttribute('aria-pressed', String(now === 'card' && mine > 0));
            branch.setAttribute('aria-pressed', String(now === 'branch'));
            all.setAttribute('aria-pressed', String(now === 'all' || (now === 'card' && mine === 0)));
        },
        stop() {
            watcher?.disconnect();
            if (chatChanged)
                try {
                    ctx.eventSource?.removeListener?.(chatChanged, onChat);
                }
                catch { }
            node.remove();
        },
    };
}
const LOCKS = Object.freeze([
    { id: 'lock_persona_default', title: sxT("WXJWECQM1kV7U-NkZW7"), note: () => sxT("R6JhUIDhj29cmdmwAhFYXFDmYAM8sadeavCshELOXRUShk_9YUnFnpt6gTfhkzVPgPO4pv4vXjIwQ2FIFd-ccw") },
    { id: 'lock_persona_to_char', title: () => (sxT("1se28I") + String(currentCardName() || sxT("uXNGpMoP")) + sxT("c5TNF9_kXV1Nk6si")), note: () => sxT("0kluI3NVYM9hhjFpc64PLP_QHuVTuXq0XLRjQx_pJ8EIQdIjqxI"), needs: 'card' },
    { id: 'lock_user_name', title: sxT("NhIzpJTTs9w86cd4dB6Zrs1U"), note: () => sxT("mmWNt9BzTq52ZBNp2xkDC_hVS0Hk-4m4GLE_Js2bHVZzF4"), needs: 'chat' },
]);
const buttonOf = lock => document.getElementById(lock.id);
const text = value => (typeof value === 'function' ? value() : value);
function usable(lock) {
    if (!buttonOf(lock))
        return false;
    const ctx = getContext();
    if (lock.needs === 'chat')
        return !!ctx?.chatId || !!ctx?.getCurrentChatId?.();
    if (lock.needs === 'card')
        return !ctx?.groupId && ctx?.characterId !== undefined && ctx?.characterId !== null && ctx?.characterId !== '';
    return true;
}
function anyLocked() {
    return LOCKS.some(lock => usable(lock) && buttonOf(lock).classList.contains('locked'));
}
function watchLocks(onChange) {
    const nodes = LOCKS.map(buttonOf).filter(Boolean);
    if (!nodes.length || typeof MutationObserver !== 'function')
        return () => { };
    const observer = new MutationObserver(onChange);
    for (const node of nodes)
        observer.observe(node, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
}
async function openLockSheet() {
    const { openSheet } = await import("./ball.js?v=0.88.0").then(n => n.c5);
    let stop = () => { };
    openSheet(sxT("CjbihhEdDNt8DdKN"), () => {
        const rows = LOCKS.filter(usable).map(lock => {
            const input = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': text(lock.title) } });
            input.addEventListener('change', () => {
                input.checked = buttonOf(lock).classList.contains('locked');
                buttonOf(lock)?.click();
            });
            return { lock, input, node: h('label', { class: 'sx-row sx-lock-row' }, h('span', { class: 'sx-row-label' }, h('b', { text: text(lock.title) }), h('small', { text: text(lock.note) })), h('span', { class: 'sx-switch' }, input, h('span'))) };
        });
        const paint = () => {
            for (const row of rows)
                row.input.checked = !!buttonOf(row.lock)?.classList.contains('locked');
        };
        paint();
        stop = watchLocks(paint);
        return [rows.length
                ? h('div', { class: 'sx-card' }, rows.map(row => row.node))
                : h('p', { class: 'sx-note', text: sxT("9Khye3oEkvLhGfcyU1hiho90xOp8TSJ4XCAz-6Pabna") })];
    }, { onClose: () => stop() });
}
const OPEN_KEY = 'totos_native_current_open_v1';
let host = null;
let card = null;
let parts = null;
let list = null;
let ticket = 0;
let unwatchLocks = () => { };
function setEditing(open) {
    writeUi('currentOpen', open);
    host.classList.toggle('sx-native-editing', open);
    parts.fold.hidden = !open;
    parts.more.setAttribute('aria-expanded', String(open));
}
function paintLocks() {
    if (!parts)
        return;
    const on = anyLocked();
    parts.lock.dataset.on = String(on);
    parts.lock.setAttribute('aria-label', on ? sxT("A7OGk7123C-k7IOyna5yWy") : sxT("7gQ9Tw"));
}
function openLore() {
    const globe = document.getElementById('persona_lore_button');
    if (!globe)
        return;
    try {
        globe.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    }
    catch { }
    globe.click();
}
function showNative() {
    if (!host)
        return;
    setEditing(true);
    host.querySelector('.persona_management_current_persona')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
async function openMore() {
    const id = parts.face?.dataset.id;
    if (!id)
        return;
    const { openNativeMenu } = await import("./nativeMenu.js?v=0.88.0");
    await openNativeMenu(id, { onNative: showNative });
}
async function edit() {
    try {
        const { openPersonaEditor } = await import("../personaEdit/sheet.js?v=0.88.0");
        await openPersonaEditor({ onNative: showNative });
    }
    catch (error) {
        console.error(sxT("M1fIUYAwr8EhbmQuYDw1HljjlS1ErgcE"), error);
        try {
            globalThis.toastr?.error?.(error?.message || sxT("PYIKpZzXgUjor8bWfW0j6_hVzHzY0Ac35ikO-xilTSGTm4"), sxT("wHEst4"));
        }
        catch { }
    }
}
async function paintCurrent() {
    if (!card)
        return;
    const mine = ++ticket;
    const persona = await currentPersona().catch(() => null);
    if (mine !== ticket || !card)
        return;
    card.hidden = !persona;
    if (!persona)
        return;
    paintLocks();
    const name = persona.name || sxT("uMERL0_s5ZWj1jf_");
    parts.initial.textContent = Array.from(name)[0] || '';
    if (parts.face.dataset.id !== persona.id) {
        parts.face.dataset.id = persona.id;
        parts.img.hidden = false;
        parts.img.src = personaAvatarUrl(persona.id);
    }
    parts.name.textContent = name;
    const summary = personaSummary(persona.id, persona.description);
    const group = cardMap().get(persona.id);
    parts.sum.textContent = summary || sxT("vvooINhSr6HUdI");
    parts.sum.classList.toggle('sx-native-dim', !summary);
    parts.group.textContent = group ? ` · ${group}` : '';
}
async function readAll() {
    const id = parts.face?.dataset.id;
    if (!id)
        return;
    const { openSearchRead } = await import("./readSheet.js?v=0.88.0");
    const search = document.getElementById('persona_search_bar');
    await openSearchRead(id, { query: String(search?.value || '').trim(), onClose: () => {
            if (search?.value.trim())
                search.dispatchEvent(new Event('input', { bubbles: true }));
        } });
}
async function askHelper() {
    try {
        const { showChatWindow } = await import("./ball.js?v=0.88.0").then(n => n.cn);
        await showChatWindow('supplement');
    }
    catch (error) {
        console.error(sxT("0e2zSq5qDZY4cpPNdCC-ug3NqOw"), error);
        try {
            globalThis.toastr?.error?.(sxT("Fu0tlrmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"), sxT("wHEst4"));
        }
        catch { }
    }
}
function onPick(event) {
    const row = event.target instanceof Element ? event.target.closest('.avatar-container[data-avatar-id]') : null;
    if (!row || event.target.closest('button, a, input'))
        return;
    setTimeout(() => {
        paintCurrent();
        if (card?.getClientRects().length)
            card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, 80);
}
function startCurrentTop() {
    if (host)
        return;
    const block = document.getElementById('persona-management-block');
    const current = block?.querySelector('.persona_management_right_column > .persona_management_current_persona');
    if (!block?.querySelector(':scope > .persona_management_left_column') || !current?.querySelector(':scope > #persona_controls'))
        return;
    host = block;
    const img = h('img', { attrs: { alt: '', loading: 'lazy' } });
    img.addEventListener('error', () => { img.hidden = true; });
    const initial = h('span', { attrs: { 'aria-hidden': 'true' } });
    parts = {
        img, initial,
        face: h('span', { class: 'sx-native-face' }, initial, img),
        name: h('b'),
        sum: h('span', { class: 'sx-native-card-sum' }),
        group: h('span', { class: 'sx-native-card-group' }),
        fold: h('button', { type: 'button', class: 'sx-native-fold', text: sxT("E8poAKdCFnAznfDfU4qrPgkG"), hidden: true }),
    };
    const action = (name, label, run) => {
        const node = h('button', { type: 'button', class: 'sx-native-btn sx-native-act' }, icon(name, 18), h('span', { text: label }));
        node.addEventListener('click', run);
        return node;
    };
    parts.lock = action('lock', sxT("7gQ9Tw"), openLockSheet);
    parts.more = action('more', sxT("pks9Ty"), openMore);
    parts.more.setAttribute('aria-label', sxT("UBFT83kRjzc0nc9YRG42TT01LKGIntIZuZLxYVI9blk00jcnklNjhhOy2FgtGk5__V3Xey"));
    const buttons = [action('pencil', sxT("qJI-Vw"), edit), action('page', sxT("efHISzNK"), readAll), action('spark', sxT("si0LfKd_t57"), askHelper),
        action('globe', sxT("F5A71XBi"), openLore), parts.lock, parts.more];
    parts.fold.addEventListener('click', () => setEditing(false));
    card = h('section', { class: 'sx-native sx-native-card', attrs: { 'aria-label': sxT("7i-G8aSa6nn8DdKN") } }, parts.face, h('div', { class: 'sx-native-card-main' }, h('div', { class: 'sx-native-card-name' }, parts.name, h('span', { class: 'sx-native-tag', text: sxT("yFiIZgDR") })), h('div', { class: 'sx-native-card-line' }, parts.sum, parts.group)), h('div', { class: 'sx-native-card-actions' }, buttons), parts.fold);
    host.prepend(card);
    host.classList.add('sx-native-top');
    setEditing(readUi('currentOpen', OPEN_KEY) === true);
    list = document.getElementById('user_avatar_block');
    list?.addEventListener('click', onPick);
    unwatchLocks = watchLocks(paintLocks);
    paintCurrent();
}
function stopCurrentTop() {
    if (!host)
        return;
    list?.removeEventListener('click', onPick);
    list = null;
    unwatchLocks();
    unwatchLocks = () => { };
    card?.remove();
    host.classList.remove('sx-native-top', 'sx-native-editing');
    host = null;
    card = null;
    parts = null;
}
const WORDS = { card: sxT("sGxc4w"), tag: sxT("ezSAmod-"), flat: sxT("HABBSpse") };
const FACES = 3;
const noneLabel = () => (viewBy() === 'tag' ? UNTAGGED_LABEL : UNGROUPED_LABEL);
function createFolders(repaint) {
    const back = h('button', { type: 'button', class: 'sx-native sx-native-back', hidden: true });
    const list = h('div', { class: 'sx-native sx-native-folders', hidden: true });
    const redraw = () => refreshPersonaList().then(repaint, repaint);
    const open = name => { setActiveGroup(name); redraw(); };
    back.addEventListener('click', () => open(null));
    function modes(by, ways) {
        return h('div', { class: 'sx-native-seg', attrs: { role: 'group', 'aria-label': sxT("PpJ9n1JkJAQ") } }, Object.entries(WORDS).filter(([key]) => ways.includes(key)).map(([key, text]) => {
            const node = h('button', { type: 'button', text, attrs: { 'aria-pressed': String(key === by) } });
            node.addEventListener('click', () => {
                if (key === viewBy())
                    return;
                setViewBy(key);
                setActiveGroup(null);
                redraw();
            });
            return node;
        }));
    }
    function row(name, ids, mine) {
        const faces = h('span', { class: 'sx-native-faces', attrs: { 'aria-hidden': 'true' } }, ids.slice(0, FACES).map(id => h('img', { src: personaAvatarUrl(id), alt: '', loading: 'lazy', decoding: 'async' })));
        const label = name || noneLabel();
        const node = h('button', { type: 'button', class: `sx-native-folder${mine ? ' sx-native-folder-mine' : ''}${name ? '' : ' sx-native-folder-none'}`, attrs: { 'aria-label': ("" + String(label) + sxT("X67") + String(ids.length) + sxT("z-LBnUOkVTf")) } }, faces, h('span', { class: 'sx-native-folder-name', text: label }), h('small', { text: String(ids.length) }), icon('right', 16));
        node.addEventListener('click', () => open(name));
        return node;
    }
    return {
        back,
        list,
        paint({ state, groups, ways }) {
            list.hidden = state !== 'folders' && state !== 'flat';
            back.hidden = state !== 'inside';
            if (state === 'inside') {
                const name = activeGroup();
                const count = groups.get(name)?.length || 0;
                back.replaceChildren(icon('back', 16), h('span', { text: sxT("uZJLyI") }), h('b', { text: name || noneLabel() }), h('small', { text: String(count) }));
                back.setAttribute('aria-label', (sxT("HC4CiSl-OARxi0tFJ2COMtz02LsM_4") + String(name || noneLabel()) + sxT("PFu2Hw") + String(count) + sxT("IhDWEjyH")));
            }
            if (state === 'flat')
                list.replaceChildren(h('div', { class: 'sx-native-ways' }, modes('flat', ways), h('small', { text: sxT("BXxp_ePSmt19X5NiQTI") })));
            if (state !== 'folders')
                return;
            const here = viewBy() === 'tag' ? '' : currentCardName();
            const names = [...groups.keys()].sort((a, b) => (here && a === here ? -1 : here && b === here ? 1 : compareGroups(a, b)));
            const rows = h('div', { class: 'sx-native-folder-list', attrs: { role: 'list' } }, names.map(name => row(name, groups.get(name), !!here && name === here)));
            if (ways.length > 1)
                list.replaceChildren(modes(viewBy(), ways), rows);
            else
                list.replaceChildren(rows);
        },
        remove() {
            back.remove();
            list.remove();
        },
    };
}
const ROW$1 = '.avatar-container[data-avatar-id]';
function createPick(block, redraw) {
    let picking = false;
    const picked = new Set();
    const button = h('button', { type: 'button', class: 'sx-native sx-native-multi', attrs: { 'aria-pressed': 'false', 'aria-label': sxT("10tkBrrJFFmsXHwy3Na1Hljj5GZJ_bcy") } }, icon('check', 16), sxT("ThSVyI"));
    const bar = h('div', { class: 'sx-native sx-native-pickbar', hidden: true, attrs: { role: 'region', 'aria-label': sxT("ThSVyI") } });
    const rows = () => [...block.querySelectorAll(`:scope > ${ROW$1}`)];
    const free = row => !row.classList.contains('selected');
    function set(on) {
        picking = on;
        picked.clear();
        button.setAttribute('aria-pressed', String(on));
        block.classList.toggle('sx-native-picking', on);
        redraw();
    }
    function onClick(event) {
        if (!picking)
            return;
        const row = event.target.closest?.(ROW$1);
        if (!row || row.parentElement !== block)
            return;
        event.preventDefault();
        event.stopPropagation();
        if (!free(row))
            return;
        const id = row.getAttribute('data-avatar-id');
        if (picked.has(id))
            picked.delete(id);
        else
            picked.add(id);
        redraw();
    }
    block.addEventListener('click', onClick, true);
    button.addEventListener('click', () => set(!picking));
    async function remove() {
        const all = new Map(listPersonas().map(persona => [persona.id, persona]));
        const chosen = [...picked].map(id => all.get(id)).filter(Boolean);
        const { confirmBulkDelete } = await import("./bulkDelete.js?v=0.88.0");
        confirmBulkDelete(chosen, { onDone(message) { set(false); toast('success', message); } });
    }
    function paintBar() {
        bar.hidden = !picking;
        if (!picking) {
            bar.replaceChildren();
            return;
        }
        const page = rows().filter(free);
        const allOn = page.length > 0 && page.every(row => picked.has(row.getAttribute('data-avatar-id')));
        const all = h('button', { type: 'button', class: 'sx-native-pickall', text: allOn ? sxT("2u2rEjK7") : sxT("IqGScB89D-6pHw"), disabled: !page.length });
        all.addEventListener('click', () => {
            for (const row of page) {
                const id = row.getAttribute('data-avatar-id');
                if (allOn)
                    picked.delete(id);
                else
                    picked.add(id);
            }
            redraw();
        });
        const cancel = h('button', { type: 'button', class: 'sx-native-pickbtn', text: sxT("KhwDAy"), on: { click: () => set(false) } });
        const go = h('button', { type: 'button', class: 'sx-native-pickbtn sx-native-pickgo', text: picked.size ? (sxT("Iu5fYVla") + String(picked.size) + sxT("v_uaP4")) : sxT("vZliK4"), disabled: !picked.size, on: { click: remove } });
        bar.replaceChildren(h('span', { class: 'sx-native-pickcount' }, sxT("a_TqNlla"), h('b', { text: String(picked.size) }), sxT("v_uaP4")), all, cancel, go);
    }
    return {
        button,
        bar,
        paintRow(row) {
            const id = row.getAttribute('data-avatar-id');
            let box = row.querySelector(':scope > .sx-native-pick');
            if (!picking) {
                box?.remove();
                delete row.dataset.sxPicked;
                return;
            }
            if (!box) {
                box = h('span', { class: 'sx-native sx-native-pick', attrs: { 'aria-hidden': 'true' } });
                row.append(box);
            }
            const on = picked.has(id) && free(row);
            row.dataset.sxPicked = String(on);
            row.setAttribute('aria-checked', String(on));
            box.dataset.off = String(!free(row));
            box.replaceChildren(on ? icon('check', 16) : '');
        },
        paintBar() {
            const alive = new Set(listPersonas().map(persona => persona.id));
            for (const id of picked)
                if (!alive.has(id))
                    picked.delete(id);
            paintBar();
        },
        stop() {
            block.removeEventListener('click', onClick, true);
            block.classList.remove('sx-native-picking');
            for (const row of block.querySelectorAll(`:scope > ${ROW$1}`)) {
                row.querySelector(':scope > .sx-native-pick')?.remove();
                delete row.dataset.sxPicked;
                row.removeAttribute('aria-checked');
            }
            button.remove();
            bar.remove();
        },
    };
}
function createNativeSearch(block, { cardScope, mount }) {
    const input = document.getElementById('persona_search_bar');
    const bar = h('div', { class: 'sx-native sx-native-find', hidden: true, attrs: { role: 'region', 'aria-label': sxT("6JkMMYNgcfw") } });
    mount(bar);
    let word = '';
    let found = new Map();
    let done = null;
    let card = null;
    let timer = 0;
    let ticket = 0;
    function rows() { return [...block.querySelectorAll(':scope > .avatar-container[data-avatar-id]')]; }
    function paintRow(row) {
        const line = row.querySelector(':scope .sx-native-summary');
        const item = word && found.get(row.getAttribute('data-avatar-id'));
        if (!line)
            return;
        if (!item) {
            if (line.dataset.sxFind) {
                delete line.dataset.sxFind;
                line.textContent = line.dataset.sxPlain || '';
            }
            return;
        }
        if (!line.dataset.sxFind)
            line.dataset.sxPlain = line.textContent;
        line.dataset.sxFind = 'true';
        line.replaceChildren(item.first.before, h('mark', { class: 'sx-native sx-native-mark', text: item.first.hit }), item.first.after, h('b', { class: 'sx-native sx-native-findn', text: (" " + String(item.count) + sxT("v_uSTy")) }));
    }
    function paintBar() {
        const items = [...found.values()];
        bar.hidden = !word || (!items.length && !done && !card);
        if (bar.hidden) {
            bar.replaceChildren();
            return;
        }
        const total = items.reduce((sum, item) => sum + item.count, 0);
        const go = items.length ? h('button', { type: 'button', class: 'sx-native-pickbtn', text: sxT("ceOvu8rw4vv") }) : null;
        go?.addEventListener('click', async () => {
            const query = word;
            const { openReplaceSheet, doneLine } = await import("./replaceSheet.js?v=0.88.0");
            openReplaceSheet(items, query, {
                only: cardScope(),
                async onDone(result) {
                    done = doneLine(result, query, async (message) => { done = h('span', { class: 'sx-native-findmsg', attrs: { role: 'status' }, text: message }); await refreshPersonaList(); run(); });
                    await refreshPersonaList();
                    run();
                },
            });
        });
        bar.replaceChildren(...[
            items.length ? h('span', { class: 'sx-native-findsum' }, sxT("7iFPaSnyMQZoKgYq"), h('b', { text: String(items.length) }), sxT("27fJGGl3JXQzqw"), h('b', { text: String(total) }), (sxT("IhDvkrg9") + String(word) + sxT("Xqk"))) : null,
            go, done, cardLine()
        ].filter(Boolean));
    }
    function cardLine() {
        if (!card)
            return null;
        const query = word;
        const look = h('button', { type: 'button', class: 'sx-native-pickbtn', text: sxT("stTjtw") });
        look.addEventListener('click', async () => {
            const { openCardRead } = await import("./cardRead.js?v=0.88.0");
            await openCardRead({ query, onClose: run });
        });
        return h('span', { class: 'sx-native-findcard' }, h('span', null, (sxT("KP1LiKE3hn4") + String(card.character.name || sxT("WEHjZbW4")) + sxT("pl-5cLX3mEkfzw")), h('b', { text: String(card.count) }), (sxT("IhDvkrg9") + String(query) + sxT("Xqk"))), look);
    }
    async function run() {
        const next = String(input?.value || '').trim();
        const mine = ++ticket;
        if (next !== word)
            done = null;
        word = next;
        if (!next) {
            found = new Map();
            card = null;
        }
        else {
            const { searchPersonas, searchCard } = await import("./gather.js?v=0.88.0");
            const list = await searchPersonas(listPersonas(), next);
            const inCard = await searchCard(next).catch(() => null);
            if (mine !== ticket)
                return;
            found = new Map(list.map(item => [item.persona.id, item]));
            card = inCard;
        }
        for (const row of rows())
            paintRow(row);
        paintBar();
    }
    const onInput = () => { clearTimeout(timer); timer = setTimeout(run, 300); };
    input?.addEventListener('input', onInput);
    if (input?.value.trim())
        run();
    return {
        paintRow,
        stop() {
            clearTimeout(timer);
            ticket += 1;
            input?.removeEventListener('input', onInput);
            for (const row of rows()) {
                word = '';
                paintRow(row);
            }
            bar.remove();
        },
    };
}
const ENOUGH = 25;
function widenPages(total) {
    if (pagesWidened())
        return;
    const select = document.querySelector('#persona_pagination_container .J-paginationjs-size-select');
    const now = Number.parseInt(select?.value, 10);
    if (!(now > 0) || total <= now)
        return;
    if (now < ENOUGH) {
        const wanted = [...select.options].find(option => Number.parseInt(option.value, 10) === ENOUGH);
        if (!wanted)
            return;
        select.value = wanted.value;
    }
    markPagesWidened();
    if (now < ENOUGH)
        select.dispatchEvent(new Event('change', { bubbles: true }));
}
const ROW = ':scope > .avatar-container[data-avatar-id]';
let block = null;
let observer = null;
let folders = null;
let scopeSwitch = null;
let pick = null;
let finder = null;
let branches = null;
let gridParked = false;
let bar = null;
let extras = [];
let grouped = false;
let typing = 0;
function caption(name, mine) {
    const text = name || (viewBy() === 'tag' ? UNTAGGED_LABEL : UNGROUPED_LABEL);
    return h('div', { class: `sx-native sx-native-cap${mine ? ' sx-native-cap-mine' : ''}`, attrs: { title: text } }, h('span', { text: mine ? (sxT("em5Iiwu2mdKb3PYq") + String(text)) : text }));
}
function parkGrid(park) {
    if (park && block.classList.contains('gridView')) {
        block.classList.remove('gridView');
        gridParked = true;
    }
    else if (!park && gridParked) {
        block.classList.add('gridView');
        gridParked = false;
    }
}
function folderGroups(ids, map) {
    const groups = new Map();
    const add = (name, id) => {
        if (!groups.has(name))
            groups.set(name, []);
        groups.get(name).push(id);
    };
    for (const id of ids) {
        if (viewBy() !== 'tag') {
            add(map.get(id) ?? UNGROUPED, id);
            continue;
        }
        const tags = tagsOf(id);
        if (!tags.length)
            add('', id);
        for (const tag of tags)
            add(tag, id);
    }
    return groups;
}
function setSummary(row, text) {
    const holder = row.querySelector('.character_select_container') || row;
    let line = holder.querySelector(':scope > .sx-native-summary');
    if (!line) {
        line = h('div', { class: 'sx-native-summary' });
        const description = holder.querySelector(':scope > .ch_description');
        if (description)
            description.after(line);
        else
            holder.append(line);
    }
    line.textContent = text || block.getAttribute('no_desc_text') || '';
    delete line.dataset.sxFind;
    line.classList.toggle('text_muted', !text);
}
function setOwner(row, name) {
    let line = row.querySelector('.sx-native-owner');
    if (!name) {
        line?.remove();
        return;
    }
    if (!line) {
        line = h('div', { class: 'sx-native-owner' });
        row.querySelector('.sx-native-summary')?.after(line);
    }
    line.textContent = name;
}
function setMore(row, persona) {
    if (row.querySelector(':scope > .sx-native-more'))
        return;
    const button = h('button', { type: 'button', class: 'sx-native sx-native-more', attrs: { 'aria-label': ("" + String(persona?.name || sxT("1VeBnUOkVTf")) + sxT("WOVcpHck8-EQrYFsCPQv1p12PDSzmp623je26SaLeaqfVwWpKW-gA4")) } }, icon('more', 18));
    button.addEventListener('click', async (event) => {
        event.stopPropagation();
        event.preventDefault();
        const { openNativeMenu } = await import("./nativeMenu.js?v=0.88.0");
        await openNativeMenu(row.getAttribute('data-avatar-id'));
    });
    row.append(button);
}
function paintPager() {
    const pager = document.getElementById('persona_pagination_container');
    if (!pager)
        return;
    const prev = pager.querySelector('.paginationjs-prev');
    const next = pager.querySelector('.paginationjs-next');
    pager.classList.toggle('sx-native-onepage', !!prev && !!next && prev.classList.contains('disabled') && next.classList.contains('disabled'));
}
function decorate() {
    if (!block)
        return;
    const personas = new Map(listPersonas().map(persona => [persona.id, persona]));
    const ids = [...personas.keys()];
    if (grouped && viewBy() === 'tag' && !tagSizes(ids).size) {
        setViewBy('card');
        setActiveGroup(null);
        refreshPersonaList();
        return;
    }
    const map = groupMap();
    const sizes = groupSizes(map);
    if (grouped && activeGroup() !== null && !sizes.has(activeGroup())) {
        setActiveGroup(null);
        refreshPersonaList();
        return;
    }
    for (const old of block.querySelectorAll('.sx-native-cap'))
        old.remove();
    for (const old of block.querySelectorAll('.sx-native-first'))
        old.classList.remove('sx-native-first');
    const rows = [...block.querySelectorAll(ROW)];
    const cards = cardMap();
    const here = grouped ? currentCardName() : '';
    const mineCount = here ? [...cards.values()].filter(name => name === here).length : 0;
    const scoped = grouped && scopedCard(cards) !== null;
    const searching = !!String(document.getElementById('persona_search_bar')?.value || '').trim();
    const onFolders = grouped && showingFolders(cards);
    const onFlat = grouped && showingFlat(cards);
    const flat = grouped && viewBy() === 'flat';
    const inside = grouped && !scoped && activeGroup() !== null;
    const chats = grouped ? branches?.count() ?? 0 : 0;
    const onBranches = grouped && chats >= 2 && branchScope();
    scopeSwitch?.paint({ mine: mineCount, total: personas.size, branches: chats, shown: (mineCount > 0 || chats >= 2) && !searching });
    branches?.show(onBranches);
    branches?.lines(rows, scoped || (inside && !!here && activeGroup() === here));
    block.classList.toggle('sx-native-mine', scoped || inside);
    block.classList.toggle('sx-native-flat', onFlat);
    bar?.classList.toggle('sx-native-mine', grouped && !searching);
    parkGrid(grouped && !searching);
    for (const row of rows) {
        const persona = personas.get(row.getAttribute('data-avatar-id'));
        setSummary(row, persona ? personaSummary(persona.id, persona.description) : '');
        setOwner(row, flat && (onFlat || searching) ? cards.get(row.getAttribute('data-avatar-id')) : '');
        if (persona)
            setMore(row, persona);
        pick?.paintRow(row);
        finder?.paintRow(row);
    }
    if (grouped) {
        folders.paint({
            state: onBranches ? 'none' : onFlat ? 'flat' : onFolders ? 'folders' : inside ? 'inside' : 'none',
            groups: folderGroups(ids, map),
            ways: ids.length > 1 ? ['card', ...(tagSizes(ids).size ? ['tag'] : []), 'flat'] : ['card'],
        });
        const order = rows.map(row => map.get(row.getAttribute('data-avatar-id')) ?? UNGROUPED);
        const tidy = order.every((name, index) => index === 0 || name === order[index - 1] || !order.slice(0, index).includes(name));
        if (tidy && !flat && new Set(map.values()).size > 1 && activeGroup() === null && !scoped) {
            rows.forEach((row, index) => {
                if (index !== 0 && order[index] === order[index - 1])
                    return;
                row.classList.add('sx-native-first');
                row.append(caption(order[index], viewBy() !== 'tag' && !!here && order[index] === here));
            });
        }
    }
    paintPager();
    paintCurrent();
    pick?.paintBar();
    observer?.takeRecords();
    if (onFlat)
        widenPages(ids.length);
}
function onDescriptionInput() {
    clearTimeout(typing);
    typing = setTimeout(() => {
        const row = block?.querySelector(':scope > .avatar-container.selected[data-avatar-id]');
        const field = document.getElementById('persona_description');
        if (row && field) {
            setSummary(row, personaSummary(row.getAttribute('data-avatar-id'), field.value));
            observer?.takeRecords();
        }
        paintCurrent();
    }, 600);
}
function listen(method) {
    const ctx = getContext();
    for (const name of ['PERSONA_UPDATED', 'PERSONA_CHANGED']) {
        const type = ctx?.eventTypes?.[name];
        if (type)
            try {
                ctx.eventSource?.[method]?.(type, decorate);
            }
            catch { }
    }
}
function mountControls() {
    folders = createFolders(decorate);
    scopeSwitch = createScopeSwitch(decorate, () => branches?.again());
    const search = document.getElementById('persona_search_bar');
    const row = search?.parentElement;
    if (row && row !== block.parentElement && row.contains(document.getElementById('persona_sort_order'))) {
        bar = row;
        const gap = h('div', { class: 'sx-native-break', attrs: { 'aria-hidden': 'true' } });
        bar.classList.add('sx-native-bar');
        bar.append(gap, scopeSwitch.node, pick.button);
        extras = [gap];
    }
    else {
        const holder = h('div', { class: 'sx-native sx-native-groupbar' }, scopeSwitch.node, pick.button);
        block.before(holder);
        extras = [holder];
    }
    block.before(folders.back, folders.list);
}
async function startNative() {
    if (block || !nativeEnabled())
        return;
    const target = document.getElementById('user_avatar_block');
    if (!target)
        return;
    block = target;
    grouped = await hookFilter();
    block.classList.add('sx-native-on');
    pick = createPick(block, decorate);
    block.after(pick.bar);
    finder = createNativeSearch(block, { cardScope: () => (scopeNow() === 'card' ? currentCardName() || null : null), mount: node => block.before(node) });
    branches = createBranchGlue(block, decorate);
    if (grouped)
        mountControls();
    else {
        const holder = h('div', { class: 'sx-native sx-native-groupbar' }, pick.button);
        block.before(holder);
        extras = [holder];
    }
    observer = new MutationObserver(decorate);
    observer.observe(block, { childList: true });
    document.getElementById('persona_description')?.addEventListener('input', onDescriptionInput);
    listen('on');
    startCurrentTop();
    if (!await refreshPersonaList())
        decorate();
}
async function stopNative() {
    if (!block)
        return;
    observer?.disconnect();
    observer = null;
    clearTimeout(typing);
    document.getElementById('persona_description')?.removeEventListener('input', onDescriptionInput);
    listen('removeListener');
    unhookFilter();
    stopCurrentTop();
    folders?.remove();
    folders = null;
    scopeSwitch?.stop();
    scopeSwitch = null;
    pick?.stop();
    pick = null;
    finder?.stop();
    finder = null;
    branches?.stop();
    branches = null;
    parkGrid(false);
    for (const node of extras)
        node.remove();
    extras = [];
    bar?.classList.remove('sx-native-bar', 'sx-native-mine');
    bar = null;
    document.getElementById('persona_pagination_container')?.classList.remove('sx-native-onepage');
    for (const node of block.querySelectorAll('.sx-native-cap, .sx-native-summary, .sx-native-owner, .sx-native-more'))
        node.remove();
    for (const node of block.querySelectorAll('.sx-native-first'))
        node.classList.remove('sx-native-first');
    block.classList.remove('sx-native-on', 'sx-native-mine', 'sx-native-flat');
    block = null;
    grouped = false;
    await refreshPersonaList();
}
const native = Object.freeze(Object.defineProperty({
    __proto__: null,
    startNative,
    stopNative
}, Symbol.toStringTag, { value: 'Module' }));
export { refreshWorldList as $, cardKeyNow as A, chatNow as B, lockPersonaToChat as C, remember as D, forgetBranchNames as E, stripExt as F, renameBranch as G, HEADING as H, chatList as I, forgetBranch as J, renameCard as K, forgetCard as L, switchPersona as M, h as N, iconButton as O, isMachineEntry as P, currentPersona as Q, writeCurrentDescription as R, icon as S, replace as T, appendAll as U, growing as V, autoGrow as W, copyText as X, formatCount as Y, noteFreeze as Z, noteError as _, writePersonaDescription as a, createPersona as a0, assignGroup as a1, renamePersona as a2, resolveGroup as a3, readFacts as a4, refreshPersonaList as a5, removeWorldBook as a6, revealNewest as a7, setPersonaTitle as a8, personaAvatarUrl as a9, sortRecent as aA, buildGroups as aB, setViewBy as aC, isCollapsed as aD, toggleCollapsed as aE, nativeEnabled as aF, setNativeEnabled as aG, currentCardName as aH, tagSizes as aI, TAGS_EACH as aJ, TAG_MAX as aK, cleanTag as aL, setTags as aM, deletePersona as aN, sameGreeting as aO, greetingRecord as aP, applyMany as aQ, readTrouble as aR, greetingSwipes as aS, personas as aT, personaAdmin as aU, nativeLore as aV, native as aW, personaSummary as aa, bindCurrentLorebook as ab, personaAvatarUrl$1 as ac, seenOf as ad, labelsOf as ae, branchTitles as af, hasName as ag, whenText as ah, cardNow as ai, parseStamp as aj, rememberMany as ak, setBranchNames as al, LABEL_MAX as am, pageOpen as an, setLabel as ao, writePersonaDescriptions as ap, UNGROUPED_LABEL as aq, deletePersonas as ar, tagsOf as as, summaryLine as at, reloadBookPage as au, UNTAGGED_LABEL as av, viewBy as aw, isLongPersona as ax, buildTagGroups as ay, UNGROUPED as az, bookTask as b, readWorldBook as c, swipeTexts as d, errorText as e, samePlain as f, plainText as g, hasSwipes as h, addSwipe as i, extraGreetings as j, swipeNow as k, loadRawWorldBook as l, showSwipe as m, nextEntryUid as n, keepGreeting as o, plainLines as p, splitSections as q, readPersona as r, saveWorldBook as s, fieldValue as t, listPersonas as u, forgetPersonas as v, worldBookNames as w, forgetPersona as x, currentPersonaId as y, personaById as z };
