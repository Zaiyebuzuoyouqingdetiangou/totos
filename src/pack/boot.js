import { sxT } from "../textTable.js?v=0.88.1";
const SVG_NS = 'http://www.w3.org/2000/svg';
const W = 64;
const H = 52;
const EARS = '<path class="sx-rb-fill" d="M24 28C20 17 19 6 24.5 5.2C30 4.5 30.5 16 29.5 27"/><path class="sx-rb-fill" d="M35 27C34.5 16 36.5 6.5 42 7.5C47.5 8.5 45 18 40.5 28.5"/>'
    + '<path class="sx-rb-pink" d="M25.3 11C24.6 15 24.8 19.5 25.8 23.5M40.8 12.5C40 16 39.2 20 38.6 24" stroke-width="1.6"/>';
const PEEK = '<path class="sx-rb-fill" d="M11 50C11 34.5 20.5 26.5 32 26.5C43.5 26.5 53 34.5 53 50"/>'
    + '<path d="M18 50c0-4.2 6.5-4.2 6.5 0M39.5 50c0-4.2 6.5-4.2 6.5 0"/><path d="M21.25 47v1.4M42.75 47v1.4" stroke-width="1.3"/>';
const HEAD = '<path class="sx-rb-fill" d="M11 44C11 32.5 20.5 26.5 32 26.5C43.5 26.5 53 32.5 53 44C53 50 46 51.5 32 51.5C18 51.5 11 50 11 44Z"/>';
const FACE = '<path d="M29.2 43.4q1.4 1.5 2.8 0q1.4 1.5 2.8 0" stroke-width="1.6"/>'
    + '<ellipse class="sx-rb-blush" cx="20.5" cy="43.6" rx="2.7" ry="1.6"/><ellipse class="sx-rb-blush" cx="43.5" cy="43.6" rx="2.7" ry="1.6"/>';
const EYES = {
    rest: '<circle class="sx-rb-dot" cx="25" cy="39" r="2.1"/><circle class="sx-rb-dot" cx="39" cy="39" r="2.1"/>',
    think: '<path d="M22.6 39.2q2.4 2 4.8 0M36.6 39.2q2.4 2 4.8 0"/>',
    news: '<path d="M22.6 40q2.4-2.6 4.8 0M36.6 40q2.4-2.6 4.8 0"/>',
};
const BUBBLE = {
    think: '<rect class="sx-rb-fill" x="49" y="4" width="14" height="11" rx="5.5" stroke-width="1.6"/><circle class="sx-rb-dot" cx="52.6" cy="9.6" r="1.1"/><circle class="sx-rb-dot" cx="56" cy="9.6" r="1.1"/><circle class="sx-rb-dot" cx="59.4" cy="9.6" r="1.1"/>',
    news: '<rect class="sx-rb-fill" x="49" y="4" width="14" height="11" rx="5.5" stroke-width="1.6"/><path d="M56 6.8v3.4M56 12.4h.01" stroke-width="1.8"/>',
};
const HEADPHONES = '<path class="sx-rb-band" d="M11.5 37C11.5 25.5 20 20.8 32 20.8C44 20.8 52.5 25.5 52.5 37" stroke-width="3.2"/><rect class="sx-rb-cup" x="6.5" y="34" width="8" height="13" rx="4" stroke-width="1.6"/><rect class="sx-rb-cup" x="49.5" y="34" width="8" height="13" rx="4" stroke-width="1.6"/>';
const NOTE = '<path class="sx-rb-note" d="M54.5 17V7.5l6-1.5v9" stroke-width="1.8"/><circle class="sx-rb-note-dot" cx="52.7" cy="17.2" r="2"/><circle class="sx-rb-note-dot" cx="58.7" cy="15.2" r="2"/>';
function svg(inner, { width, height, viewBox = `0 0 ${W} ${H}`, label = '' }) {
    const node = document.createElementNS(SVG_NS, 'svg');
    node.setAttribute('viewBox', viewBox);
    node.setAttribute('width', String(width));
    node.setAttribute('height', String(height));
    node.setAttribute('class', 'sx-rabbit');
    node.setAttribute('fill', 'none');
    node.setAttribute('stroke', 'currentColor');
    node.setAttribute('stroke-width', '2');
    node.setAttribute('stroke-linecap', 'round');
    node.setAttribute('stroke-linejoin', 'round');
    if (label) {
        node.setAttribute('role', 'img');
        node.setAttribute('aria-label', label);
    }
    else
        node.setAttribute('aria-hidden', 'true');
    node.innerHTML = inner;
    return node;
}
const body = (mood, shape, bubble = true) => EARS + shape + (EYES[mood] || EYES.rest) + FACE + (bubble ? BUBBLE[mood] || '' : '');
function rabbitFace(size = 26) {
    return svg(body('rest', HEAD), { width: size, height: size * H / W });
}
function rabbitPeek({ size = 40, side = 'bottom', mood = 'rest', music = false } = {}) {
    const head = body(music === true && mood === 'rest' ? 'news' : mood, PEEK, false) + (music ? HEADPHONES : '');
    const mark = BUBBLE[mood] || (music === true ? NOTE : '');
    if (side === 'bottom')
        return svg(head + mark, { width: size, height: size * H / W });
    if (side === 'top')
        return svg(`<g transform="rotate(180 ${W / 2} ${H / 2})">${head}</g>${mark ? `<g transform="translate(0 ${H - 19})">${mark}</g>` : ''}`, { width: size, height: size * H / W });
    const right = side === 'right';
    const turn = right ? `translate(0 ${W}) rotate(-90)` : `translate(${H} 0) rotate(90)`;
    const bubble = mark ? `<g transform="translate(${right ? -48 : -12} ${right ? -3 : -4})">${mark}</g>` : '';
    return svg(`<g transform="${turn}">${head}</g>${bubble}`, { width: size * H / W, height: size, viewBox: `0 0 ${H} ${W}` });
}
function rabbitSurvey(ticks = 0, size = 56) {
    const done = Math.max(0, Math.min(3, ticks));
    const rows = [0, 1, 2].map(index => {
        const y = 60 + index * 9;
        const box = `<rect x="16" y="${y - 3.2}" width="6.4" height="6.4" rx="1.4" stroke-width="1.5"/>`;
        const tick = index < done ? `<path class="sx-rb-pink" d="M17.4 ${y}l1.6 1.7 3.2-3.6" stroke-width="1.7"/>` : '';
        return `${box}${tick}<path d="M26 ${y}h${index === 1 ? 14 : 20}" stroke-width="1.5"/>`;
    }).join('');
    const board = '<rect x="9" y="50" width="46" height="40" rx="4"/><rect x="26" y="46.5" width="12" height="6" rx="2" stroke-width="1.6"/>';
    return svg(body('rest', PEEK) + board + rows, { width: size, height: size * 92 / W, viewBox: `0 0 ${W} 92`, label: sxT("PYdvT4") });
}
const DRAG = 6;
function buildBallButton({ onDrop, onOpen, onClosed }) {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'sx-root sx-chat-ball';
    node.setAttribute('aria-label', sxT("1YClSrA2b8QlnQssBoxnYj7f"));
    node.title = sxT("1YClSrA2b8QlnQssBoxnYj7f");
    let start = null;
    let dragged = false;
    node.addEventListener('pointerdown', event => {
        if (event.button !== 0)
            return;
        const box = node.getBoundingClientRect();
        start = { x: event.clientX, y: event.clientY, dx: event.clientX - box.left, dy: event.clientY - box.top };
        dragged = false;
        node.dataset.press = 'true';
        node.setPointerCapture?.(event.pointerId);
    });
    node.addEventListener('pointermove', event => {
        if (!start)
            return;
        if (!dragged && Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG)
            return;
        dragged = true;
        node.dataset.drag = 'true';
        node.style.left = `${Math.round(event.clientX - start.dx)}px`;
        node.style.top = `${Math.round(event.clientY - start.dy)}px`;
    });
    const end = event => {
        if (start && dragged)
            onDrop(event, start);
        delete node.dataset.drag;
        delete node.dataset.press;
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
    node.addEventListener('toggle', event => {
        if (event.newState === 'closed')
            onClosed();
    });
    return node;
}
const VERSION = '0.88.1';
const WAIT_MS = 4000;
let pending$1 = null;
function styleVersion() {
    try {
        return getComputedStyle(document.documentElement).getPropertyValue('--sx-style-version').replace(/["'\s]/g, '');
    }
    catch {
        return '';
    }
}
function ownSheets(fresh) {
    const target = new URL(fresh.href).pathname;
    return [...document.querySelectorAll('link[rel~="stylesheet"]')]
        .filter(link => link !== fresh && (() => {
        try {
            return new URL(link.href, location.href).pathname === target;
        }
        catch {
            return false;
        }
    })());
}
function ensureStyle() {
    if (styleVersion() === VERSION)
        return Promise.resolve(true);
    if (pending$1)
        return pending$1;
    pending$1 = new Promise(resolve => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.dataset.sxStyle = VERSION;
        link.href = new URL(`../../style.css?v=${VERSION}&fresh=${Date.now().toString(36)}`, new URL("../shared/styleCheck.js", import.meta.url).href).href;
        let done = false;
        const finish = ok => {
            if (done)
                return;
            done = true;
            clearTimeout(timer);
            if (ok)
                for (const old of ownSheets(link))
                    old.disabled = true;
            else {
                link.remove();
                pending$1 = null;
            }
            resolve(ok && styleVersion() === VERSION);
        };
        const timer = setTimeout(() => finish(styleVersion() === VERSION), WAIT_MS);
        link.addEventListener('load', () => finish(true));
        link.addEventListener('error', () => finish(false));
        document.head.append(link);
    });
    return pending$1;
}
const KEY$6 = 'totos';
const fresh$1 = new Set();
function bag() {
    try {
        const store = globalThis.SillyTavern?.getContext?.()?.extensionSettings;
        if (!store)
            return null;
        if (!store[KEY$6] || typeof store[KEY$6] !== 'object')
            store[KEY$6] = {};
        const settings = store[KEY$6];
        if (!settings.ui || typeof settings.ui !== 'object' || Array.isArray(settings.ui))
            settings.ui = {};
        return settings.ui;
    }
    catch {
        return null;
    }
}
const later$2 = () => { Promise.resolve().then(() => settings).then(settings => settings.saveDraft('ui')).catch(() => { }); };
let timer = 0;
function soon() {
    clearTimeout(timer);
    timer = setTimeout(() => { Promise.resolve().then(() => context).then(host => host.saveHostSettingsNow()).catch(later$2); }, 120);
}
function dropOld(oldKey) {
    try {
        globalThis.localStorage?.removeItem(oldKey);
    }
    catch { }
}
function readUi(name, oldKey = '') {
    const ui = bag();
    if (ui && ui[name] !== undefined) {
        if (oldKey && !fresh$1.has(name))
            dropOld(oldKey);
        return ui[name];
    }
    if (!oldKey)
        return undefined;
    let value;
    try {
        const raw = globalThis.localStorage?.getItem(oldKey);
        if (raw === null || raw === undefined)
            return undefined;
        value = JSON.parse(raw);
    }
    catch {
        return undefined;
    }
    if (ui) {
        ui[name] = value;
        fresh$1.add(name);
        later$2();
    }
    return value;
}
function writeUi(name, value, { now = false } = {}) {
    const ui = bag();
    if (!ui || (ui[name] !== undefined && JSON.stringify(ui[name]) === JSON.stringify(value)))
        return;
    ui[name] = value;
    if (now) {
        try {
            const own = globalThis.SillyTavern.getContext().extensionSettings[KEY$6];
            own.drafted = { ...own.drafted, ui: Date.now() };
        }
        catch { }
    }
    (now ? soon : later$2)();
}
const clamp = (value, low, high) => Math.min(Math.max(low, high), Math.max(low, value));
function nearestEdge(at, area) {
    const gaps = { bottom: area.bottom - at.y, left: at.x - area.left, right: area.right - at.x, top: at.y - area.top };
    let best = '';
    for (const [side, gap] of Object.entries(gaps))
        if (Number.isFinite(gap) && (!best || Math.max(0, gap) < Math.max(0, gaps[best])))
            best = side;
    return best || 'right';
}
function topEdge() {
    const box = document.getElementById('top-settings-holder')?.getBoundingClientRect() || document.getElementById('top-bar')?.getBoundingClientRect();
    return box && box.height > 0 && box.top < 24 && box.bottom < 120 && box.width > window.innerWidth / 3 ? Math.round(box.bottom) : 0;
}
const NEAR = 24;
const WIDE = 90;
const LOOK = 90;
const NATIVE = '#chat, .mes, .mes_block, .mes_text, .mes_reasoning, .mes_reasoning_details, .mes_media_wrapper, .swipe_left, .swipeRightBlock, .ch_name, .mesAvatarWrapper';
const SOLID = new Set(['IMG', 'CANVAS', 'VIDEO']);
function solid(colour) {
    if (!colour || colour === 'transparent')
        return 0;
    const alpha = /[,/]\s*([\d.]+)(%?)\s*\)$/.exec(colour);
    return alpha && (colour.includes('/') || colour.startsWith('rgba')) ? Number(alpha[1]) / (alpha[2] ? 100 : 1) : 1;
}
const viewOf = node => node.ownerDocument?.defaultView;
function under(node) {
    for (let at = node.parentElement; at; at = at.parentElement) {
        const colour = viewOf(at).getComputedStyle(at).backgroundColor;
        if (solid(colour) > 0.5)
            return colour;
    }
    return '';
}
function framed(node) {
    if (SOLID.has(node.tagName))
        return true;
    const style = viewOf(node).getComputedStyle(node);
    if (style.visibility === 'hidden' || Number(style.opacity) < 0.05)
        return false;
    if (parseFloat(style.borderTopWidth) > 0 && !['none', 'hidden'].includes(style.borderTopStyle) && solid(style.borderTopColor) > 0.06)
        return true;
    if (style.backgroundImage !== 'none')
        return true;
    if (style.boxShadow !== 'none' && (style.boxShadow.match(/(?:rgba?|color|oklch|oklab|hsla?)\([^)]*\)/g) || []).some(colour => solid(colour) > 0.04))
        return true;
    return solid(style.backgroundColor) > 0.04 && style.backgroundColor !== under(node);
}
function boxOf(node) {
    let { left, top, width, height } = node.getBoundingClientRect();
    for (let frame = viewOf(node)?.frameElement; frame; frame = viewOf(frame)?.frameElement) {
        const out = frame.getBoundingClientRect();
        const scale = frame.offsetWidth ? out.width / frame.offsetWidth : 1;
        left = out.left + (frame.clientLeft + left) * scale;
        top = out.top + (frame.clientTop + top) * scale;
        width *= scale;
        height *= scale;
    }
    return { left, top, width, height, right: left + width, bottom: top + height };
}
function inside(node) {
    if (node.tagName === 'IFRAME') {
        try {
            return node.contentDocument?.body ? [node.contentDocument.body] : null;
        }
        catch {
            return null;
        }
    }
    return [...(node.shadowRoot?.children || []), ...node.children];
}
function frames(root) {
    const line = [root];
    const found = [];
    for (let i = 0; line.length && i < LOOK; i += 1) {
        const node = line.shift();
        if (node.nodeType !== 1 || /^(STYLE|SCRIPT|LINK|TEMPLATE)$/.test(node.tagName))
            continue;
        const box = boxOf(node);
        const deeper = inside(node);
        if (box.width >= WIDE && box.height >= 22 && (deeper === null || framed(node)))
            found.push(node);
        else
            line.unshift(...(deeper || []));
    }
    return found;
}
const nth = (root, n) => { const list = frames(root); return list[n] || list[0] || null; };
const alive = node => !!node?.isConnected && !!viewOf(node) && node.getClientRects().length > 0 && (!viewOf(node).frameElement || viewOf(node).frameElement.isConnected);
function blockOf(node) {
    if (!node?.closest?.('#chat') || node.matches(NATIVE))
        return null;
    let at = node;
    while (at.parentElement && !at.parentElement.matches(NATIVE))
        at = at.parentElement;
    return at.parentElement ? at : null;
}
function kindOf(block) {
    const name = [...block.classList].find(item => !/\d/.test(item));
    const mark = [...block.attributes].map(item => item.name).find(item => item.startsWith('data-') && !/\d/.test(item));
    const plain = /^(div|span|p|section|article)$/i.test(block.localName);
    if (!name && !mark && plain)
        return '';
    return `${block.localName}${name ? `.${CSS.escape(name)}` : mark ? `[${mark}]` : ''}`;
}
const same = kind => {
    try {
        return kind ? [...document.querySelectorAll(`#chat ${kind}`)] : [];
    }
    catch {
        return [];
    }
};
const mates = (list, block) => { const message = block.closest('.mes'); return message ? list.filter(item => item.closest('.mes') === message) : [block]; };
function boxUnder({ left, top, width, height }) {
    const middle = left + width / 2;
    const feet = top + height;
    let best = null;
    const seen = new Set();
    for (let y = feet - 18; y <= feet + NEAR; y += 6) {
        for (const node of document.elementsFromPoint?.(middle, y) || []) {
            const block = blockOf(node);
            if (!block || seen.has(block))
                continue;
            seen.add(block);
            frames(block).forEach((frame, nth) => {
                const box = boxOf(frame);
                const gap = Math.abs(box.top - feet);
                if (gap <= NEAR && middle >= box.left && middle <= box.right && (!best || gap < best.gap))
                    best = { block, nth, kind: kindOf(block), gap, box };
            });
        }
    }
    if (best)
        best.seq = best.kind ? Math.max(0, mates(same(best.kind), best.block).indexOf(best.block)) : 0;
    return best;
}
function createPerch(changed) {
    let kind = '';
    let at = 0;
    let seq = 0;
    let block = null;
    let frame = null;
    let count = 0;
    let timer = 0;
    let news = null;
    let size = null;
    const all = () => same(kind);
    function newest() {
        const list = all();
        const last = list.reverse().find(item => frames(item).length);
        if (!last)
            return null;
        const group = mates(list.reverse(), last);
        return group[seq] && frames(group[seq]).length ? group[seq] : last;
    }
    function look() {
        timer = 0;
        const list = all();
        if (!block?.isConnected || list.length > count)
            use(newest());
        count = list.length;
        changed();
    }
    const later = () => {
        if (!timer)
            timer = setTimeout(look, 500);
    };
    function use(next) {
        if (next === block)
            return;
        size?.disconnect();
        block = next;
        frame = null;
        if (!block || typeof ResizeObserver !== 'function')
            return;
        size = new ResizeObserver(() => { frame = null; changed(); });
        size.observe(block);
        const message = block.closest('.mes');
        if (message)
            size.observe(message);
    }
    const tapped = () => {
        for (const ms of [60, 420])
            setTimeout(() => { frame = null; changed(); }, ms);
    };
    function listen(on) {
        const method = on ? 'addEventListener' : 'removeEventListener';
        document[method]('scroll', changed, { capture: true, passive: true });
        document[method]('click', tapped, true);
        news?.disconnect();
        news = null;
        if (!on || typeof MutationObserver !== 'function')
            return;
        news = new MutationObserver(later);
        const chat = document.getElementById('chat');
        if (chat)
            news.observe(chat, { childList: true, subtree: true });
    }
    return {
        sit(next, { nth: which = 0, seq: order = 0, block: now = null } = {}) { kind = next; at = which; seq = order; frame = null; count = all().length; listen(true); use((now?.isConnected && now) || newest()); },
        leave() { kind = ''; use(null); size?.disconnect(); clearTimeout(timer); timer = 0; listen(false); },
        again() {
            if (kind) {
                block = null;
                count = 0;
                look();
            }
        },
        spot({ top, bottom, x, ball, width, height }) {
            if (!block?.isConnected)
                return null;
            if (!alive(frame))
                frame = nth(block, at);
            if (!frame)
                return null;
            const box = boxOf(frame);
            if (box.top - height < top || box.top > bottom - 8)
                return null;
            const left = box.left + Math.min(1, Math.max(0, x)) * Math.max(0, box.width - width);
            const hit = (document.elementsFromPoint?.(left + width / 2, box.top + 6) || []).find(node => node !== ball && !ball.contains(node));
            if (hit && !block.contains(hit) && !hit.contains(block))
                return null;
            return { left, top: box.top - height + 2 };
        },
    };
}
const POS_KEY = 'totos_ball_v2';
const SIDES = ['bottom', 'left', 'right', 'top'];
const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
const viewW = () => document.documentElement.clientWidth || window.innerWidth || 0;
const viewH = () => window.innerHeight || document.documentElement.clientHeight || 0;
function loadPos() {
    const saved = readUi('ball', POS_KEY);
    if (saved && SIDES.includes(saved.side))
        return { side: saved.side, x: num(saved.x, 0.82), y: num(saved.y, 0.42) };
    if (saved?.side === 'box' && typeof saved.on === 'string' && saved.on)
        return { side: 'box', x: num(saved.x, 0.82), y: num(saved.y, 0.42), on: saved.on, nth: num(saved.nth, 0), seq: num(saved.seq, 0), at: num(saved.at, 0.8) };
    return { side: 'bottom', x: 0.82, y: 0.42 };
}
function bar() {
    const box = document.getElementById('send_form')?.getBoundingClientRect();
    return box && box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < viewH() ? box : null;
}
function dropPos(pos, { left, top, width, height }) {
    const box = bar();
    const side = nearestEdge({ x: left + width / 2, y: top + height / 2 }, { left: 0, right: viewW(), top: topEdge(), ...(box ? { bottom: box.top } : {}) });
    const under = boxUnder({ left, top, width, height });
    if (under && (!box || under.gap <= Math.abs(box.top - top - height))) {
        const at = clamp((left - under.box.left) / Math.max(1, under.box.width - width), 0, 1);
        if (under.kind)
            writeUi('ball', { side: 'box', x: Number(num(pos.x, 0.82).toFixed(4)), y: Number(num(pos.y, 0.42).toFixed(4)), on: under.kind, nth: under.nth, seq: under.seq, at: Number(at.toFixed(4)) }, { now: true });
        return { side: 'box', x: pos.x, y: pos.y, on: under.kind, nth: under.nth, seq: under.seq, at, block: under.block };
    }
    const next = { x: pos.x, y: pos.y, side };
    if (side === 'bottom')
        next.x = clamp((left - box.left) / Math.max(1, box.width - width), 0, 1);
    else if (side === 'top')
        next.x = clamp(left / Math.max(1, viewW() - width), 0, 1);
    else
        next.y = clamp(top / Math.max(1, viewH()), 0, 1);
    writeUi('ball', { side, x: Number(next.x.toFixed(4)), y: Number(next.y.toFixed(4)) }, { now: true });
    return next;
}
function spotFor(pos, side, { width, height }) {
    const box = bar();
    const under = topEdge();
    let left = side === 'left' ? 0 : viewW() - width;
    let top = clamp(pos.y * viewH(), under, (box ? box.top : viewH()) - height);
    if (side === 'bottom') {
        left = box.left + clamp(pos.x, 0, 1) * Math.max(0, box.width - width);
        top = box.top - height + 2;
    }
    else if (side === 'top') {
        left = clamp(pos.x, 0, 1) * (viewW() - width);
        top = under - 2;
    }
    return { left: Math.round(clamp(left, 0, viewW() - width)), top: Math.round(clamp(top, 0, viewH() - height)) };
}
const isOpen = node => {
    try {
        return node.matches(':popover-open');
    }
    catch {
        return true;
    }
};
function lift(node) {
    if (typeof node.showPopover !== 'function')
        return;
    node.setAttribute('popover', 'manual');
    try {
        node.showPopover();
    }
    catch { }
    if (!isOpen(node))
        node.removeAttribute('popover');
}
function who(node) {
    const tag = node.tagName.toLowerCase();
    const cls = typeof node.className === 'string' ? node.className.trim().split(/\s+/)[0] : '';
    return `${tag}${node.id ? `#${node.id}` : ''}${cls ? `.${cls}` : ''}`;
}
const KEY$5 = 'totos';
const SIZE = 38;
const AWAY = 'sx-chat-ball-on';
let ball = null;
let shell = null;
let opening = null;
let pos = null;
let mood = 'rest';
let music = null;
let radioOut = false;
let frame = 0;
let observer = null;
let wanted = false;
let guard = null;
let settle$1 = [];
let chatOff = null;
let last = 'off';
let missedStart = false;
let startError = '';
const sideNow = () => (pos.side !== 'bottom' && pos.side !== 'box' ? pos.side : bar() ? 'bottom' : 'right');
const perch = createPerch(() => schedule());
const follows = () => {
    if (pos.side === 'box')
        perch.sit(pos.on, pos);
    else
        perch.leave();
};
function paintRabbit(side = sideNow()) {
    ball.dataset.side = side;
    ball.dataset.mood = mood;
    ball.replaceChildren(rabbitPeek({ size: SIZE, side, mood, music: !!music }));
}
function place() {
    frame = 0;
    if (!ball?.isConnected || ball.classList.contains(AWAY))
        return;
    const vw = viewW();
    const vh = viewH();
    if (!vw || !vh)
        return;
    if (pos.side === 'box' && !ball.dataset.drag) {
        const on = perch.spot({ top: topEdge(), bottom: bar()?.top ?? vh, x: pos.at, ball, width: ball.offsetWidth, height: ball.offsetHeight });
        if (on) {
            if (ball.dataset.side !== 'bottom')
                paintRabbit('bottom');
            put(on);
            return;
        }
    }
    if (ball.dataset.drag)
        return;
    if (ball.dataset.side !== sideNow())
        paintRabbit();
    put(spotFor(pos, ball.dataset.side, { width: ball.offsetWidth, height: ball.offsetHeight }));
}
const put = ({ left, top }) => { ball.style.left = `${Math.round(left)}px`; ball.style.top = `${Math.round(top)}px`; moved(); };
const movers = new Set();
const moved = () => {
    for (const fn of movers)
        fn();
};
function watchBall(fn) { movers.add(fn); return () => movers.delete(fn); }
const schedule = () => {
    if (!frame)
        frame = requestAnimationFrame(place);
};
function drop(event, start) {
    pos = dropPos(pos, { left: event.clientX - start.dx, top: event.clientY - start.dy, width: ball.offsetWidth, height: ball.offsetHeight });
    follows();
    paintRabbit();
    schedule();
}
async function openWindow() {
    opening ??= import("./ball.js?v=0.88.1").then(n => n.cn);
    try {
        const { toggleSupplement } = await opening;
        await toggleSupplement();
    }
    catch (error) {
        opening = null;
        if (!document.querySelector('.sx-chat-win'))
            tuckBall(null);
        console.error(sxT("0e2zSq5qDZY4cpPNdCC-ug3NqOw"), error);
        try {
            globalThis.toastr?.error?.(sxT("Fu0tlrmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"), sxT("wHEst4"));
        }
        catch { }
    }
}
function setBallMood(next) {
    if (mood === next)
        return;
    mood = next;
    if (ball) {
        paintRabbit();
        schedule();
    }
}
function setBallMusic(open) {
    music = open;
    if (!ball)
        return;
    ball.title = open ? sxT("GfcmpEgo2FgfITc0WUNkCE05A2y") : sxT("1YClSrA2b8QlnQssBoxnYj7f");
    ball.setAttribute('aria-label', ball.title);
    paintRabbit();
}
function hideBall(on) {
    radioOut = on;
    ball?.classList.toggle(AWAY, on || !!shell);
    moved();
    if (!on && !shell) {
        place();
        heal();
    }
}
const tapBall = () => (music && mood !== 'news' ? music() : openWindow());
const modalOpen = () => {
    try {
        return !!document.querySelector('dialog:modal');
    }
    catch {
        return false;
    }
};
function toTop() {
    if (!ball?.isConnected || !ball.hasAttribute('popover') || ball.dataset.press || modalOpen())
        return;
    try {
        if (isOpen(ball))
            ball.hidePopover();
        ball.showPopover();
    }
    catch { }
    if (!isOpen(ball))
        ball.removeAttribute('popover');
}
function check() {
    if (!wanted)
        return 'off';
    if (!ball)
        return 'missing';
    if (!ball.isConnected)
        return 'removed';
    if (ball.parentNode !== document.body)
        return 'moved';
    if (ball.hasAttribute('popover') && !isOpen(ball))
        return 'closed';
    if (styleVersion() !== VERSION)
        return 'style';
    const style = getComputedStyle(ball);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.05)
        return 'hidden';
    const box = ball.getBoundingClientRect();
    if (box.width < 8 || box.height < 8)
        return 'empty';
    if (box.right < 8 || box.bottom < 8 || box.left > viewW() - 8 || box.top > viewH() - 8)
        return 'offscreen';
    if (modalOpen())
        return 'ok';
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height * 0.6);
    if (hit && hit !== ball && !ball.contains(hit))
        return `covered:${who(hit)}`;
    return 'ok';
}
function heal() {
    if (shell) {
        shell.heal();
        if (shell) {
            last = 'ok';
            return last;
        }
    }
    if (radioOut) {
        last = 'ok';
        return last;
    }
    let code = check();
    if (code !== 'ok' && code !== 'off' && code !== 'missing') {
        if (code === 'removed' || code === 'moved') {
            document.body.append(ball);
            lift(ball);
            observeBar();
        }
        else if (code === 'style')
            ensureStyle().then(ok => {
                if (ok)
                    heal();
            });
        else
            toTop();
        place();
        code = check();
    }
    last = code;
    return code;
}
const enabled = () => globalThis.SillyTavern?.getContext?.()?.extensionSettings?.[KEY$5]?.chatRabbit !== false;
function tuckBall(next) {
    shell = next;
    ball?.classList.toggle(AWAY, !!next || radioOut);
    moved();
    if (next || radioOut)
        return;
    place();
    heal();
}
function checkRabbit() {
    if (!wanted && enabled()) {
        missedStart = true;
        try {
            setChatBall(true);
        }
        catch (error) {
            startError = String(error?.message || error);
        }
    }
    return heal();
}
function rabbitState() {
    return { wanted, last, layer: !!ball?.hasAttribute('popover'), missedStart, startError };
}
const onVisible = () => {
    if (document.visibilityState === 'visible') {
        schedule();
        heal();
    }
};
const onFocus = event => {
    if (event.target?.id === 'send_textarea')
        heal();
};
function observeBar() {
    observer?.disconnect();
    observer = null;
    if (typeof ResizeObserver !== 'function')
        return;
    observer = new ResizeObserver(schedule);
    for (const id of ['send_form', 'form_sheld', 'sheld']) {
        const node = document.getElementById(id);
        if (node)
            observer.observe(node, { box: 'border-box' });
    }
    observer.observe(document.documentElement);
}
function follow(on) {
    const method = on ? 'addEventListener' : 'removeEventListener';
    window[method]('resize', schedule);
    window[method]('orientationchange', schedule);
    window[method]('pageshow', schedule);
    document[method]('visibilitychange', onVisible);
    document[method]('focusin', onFocus);
    window.visualViewport?.[method]('resize', schedule);
    window.visualViewport?.[method]('scroll', schedule);
    settle$1.forEach(clearTimeout);
    settle$1 = [];
    chatOff?.();
    chatOff = null;
    if (!on) {
        observer?.disconnect();
        observer = null;
        return;
    }
    observeBar();
    settle$1 = [400, 1500, 4000, 9000].map(ms => setTimeout(() => { place(); heal(); }, ms));
    try {
        const ctx = globalThis.SillyTavern?.getContext?.();
        const type = ctx?.eventTypes?.CHAT_CHANGED;
        const onChat = () => { observeBar(); perch.again(); place(); heal(); };
        if (type && typeof ctx.eventSource?.on === 'function') {
            ctx.eventSource.on(type, onChat);
            chatOff = () => {
                try {
                    ctx.eventSource.removeListener?.(type, onChat);
                }
                catch { }
            };
        }
    }
    catch { }
}
function keep() {
    if (!wanted || !ball || shell || (ball.isConnected && ball.parentNode === document.body))
        return;
    heal();
}
function setChatBall(on) {
    wanted = !!on;
    if (on && !ball) {
        pos = loadPos();
        ball = buildBallButton({ onDrop: drop, onOpen: tapBall, onClosed: () => setTimeout(() => {
                if (wanted && ball?.isConnected)
                    heal();
            }, 0) });
        ball.classList.toggle(AWAY, !!shell || radioOut);
        if (music)
            setBallMusic(music);
        paintRabbit();
    }
    if (!ball)
        return;
    if (on && !ball.isConnected) {
        document.body.append(ball);
        lift(ball);
        follow(true);
        follows();
        schedule();
    }
    if (on && !guard && typeof MutationObserver === 'function') {
        guard = new MutationObserver(keep);
        guard.observe(document.body, { childList: true });
    }
    if (!on) {
        guard?.disconnect();
        guard = null;
        if (ball.isConnected)
            ball.remove();
        follow(false);
        perch.leave();
        last = 'off';
    }
}
function scheduleChatBall() {
    const run = () => {
        try {
            if (!enabled())
                return;
            setChatBall(true);
        }
        catch (error) {
            startError = String(error?.message || error);
            console.warn(sxT("khlelIwxLfPHGvJ2fMHD1AtDhVD77JQakttEJg6h"), error);
        }
    };
    try {
        const ctx = globalThis.SillyTavern?.getContext?.();
        const ready = ctx?.eventTypes?.APP_READY;
        if (ready)
            ctx.eventSource?.once?.(ready, run);
    }
    catch { }
    for (const ms of [1500, 4000, 10000])
        setTimeout(run, ms);
}
const ENTRY_ID = 'totos_wand_entry';
const INFLIGHT_URL = '/user/files/totos-inflight.json';
const OLD_INFLIGHT_KEY = 'totos_inflight_v1';
let loading = null;
let label = null;
let unfinished = false;
let peeked = false;
let opened = false;
async function openPlugin(view = 'side') {
    try {
        checkRabbit();
    }
    catch { }
    loading ??= import("./panel.js?v=0.88.1").then(n => n.b);
    try {
        const { openFromEntry } = await loading;
        await openFromEntry(view);
    }
    catch (error) {
        loading = null;
        console.error(sxT("0e2zSq5qDZY4c5yqEAG-ug3NqOw"), error);
        try {
            globalThis.toastr?.error?.(sxT("DTY78bmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"), sxT("wHEst4"));
        }
        catch { }
    }
}
function peekUnfinished() {
    if (peeked)
        return;
    peeked = true;
    try {
        unfinished = !!localStorage.getItem(OLD_INFLIGHT_KEY);
    }
    catch { }
    const show = () => {
        if (unfinished && label && !opened)
            label.textContent = sxT("QfZaxUbqnw5S_aFAy2duMJtqlj20zy");
    };
    show();
    let headers = {};
    try {
        headers = globalThis.SillyTavern?.getContext?.()?.getRequestHeaders?.() || {};
    }
    catch { }
    fetch('/api/files/verify', { method: 'POST', headers: { ...headers, 'Content-Type': 'application/json' }, body: JSON.stringify({ urls: [INFLIGHT_URL] }) })
        .then(response => (response.ok ? response.json() : {}))
        .then(found => (found?.[INFLIGHT_URL] === false ? '' : fetch(`${INFLIGHT_URL}?t=${Date.now()}`, { cache: 'no-store', credentials: 'same-origin' }).then(response => (response.ok ? response.text() : ''))))
        .then(text => {
        let record = null;
        try {
            record = JSON.parse(text);
        }
        catch { }
        if (typeof record?.output === 'string' && record.output.trim())
            unfinished = true;
        show();
    })
        .catch(() => { });
}
function buildWandEntry() {
    const entry = document.createElement('div');
    entry.id = ENTRY_ID;
    entry.className = 'list-group-item flex-container flexGap5';
    entry.setAttribute('role', 'button');
    entry.tabIndex = 0;
    const iconHolder = document.createElement('span');
    iconHolder.className = 'extensionsMenuExtensionButton';
    iconHolder.setAttribute('aria-hidden', 'true');
    iconHolder.innerHTML = '<svg viewBox="0 0 32 32" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 16C4 2 11 1 14 14M18 14C20 1 27 2 23 16M9 16c-7 11 3 15 9 14s13-8 5-14c-4-3-10-3-14 0Z"/><path d="M12 22h1m6 0h1m-6 4 2 1 2-1"/></svg>';
    label = document.createElement('span');
    label.textContent = sxT("wHEst4");
    entry.append(iconHolder, label);
    entry.addEventListener('click', () => {
        label.textContent = sxT("wHEst4");
        openPlugin(unfinished && !opened ? 'stage' : 'side');
        opened = true;
    });
    entry.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ')
            return;
        event.preventDefault();
        if (!event.repeat)
            entry.click();
    });
    return entry;
}
function mountEntry() {
    const wand = buildWandEntry();
    const place = () => {
        const menu = document.getElementById('extensionsMenu');
        if (menu && !wand.isConnected)
            menu.append(wand);
        return !!menu;
    };
    let tries = 0;
    const retry = () => {
        if (!place() && (tries += 1) < 20)
            setTimeout(retry, 500);
    };
    retry();
    document.addEventListener('click', event => {
        if (!event.target?.closest?.('#extensionsMenuButton'))
            return;
        place();
        peekUnfinished();
    }, true);
}
let personasModule;
let worldInfoModule;
let scriptModule;
let regexModule;
function loadPersonasModule() {
    personasModule ??= import("../../../../../personas.js").catch(() => null);
    return personasModule;
}
function loadWorldInfoModule() {
    worldInfoModule ??= import("../../../../../world-info.js").catch(() => null);
    return worldInfoModule;
}
function loadRegexModule() {
    regexModule ??= import("../../../../regex/engine.js").catch(() => null);
    return regexModule;
}
let reasoningModule;
function loadReasoningModule() {
    reasoningModule ??= import("../../../../../reasoning.js").catch(() => null);
    return reasoningModule;
}
let utilsModule;
function loadUtilsModule() {
    utilsModule ??= import("../../../../../utils.js").catch(() => null);
    return utilsModule;
}
let customProvidersModule;
function loadCustomProvidersModule() {
    customProvidersModule ??= import("../../../../../custom-providers.js").catch(() => null);
    return customProvidersModule;
}
let secretsModule;
function loadSecretsModule() {
    secretsModule ??= import("../../../../../secrets.js").catch(() => null);
    return secretsModule;
}
function loadScriptModule() {
    scriptModule ??= import("../../../../../../script.js").catch(() => null);
    return scriptModule;
}
function getContext() {
    try {
        return globalThis.SillyTavern?.getContext?.() || null;
    }
    catch {
        return null;
    }
}
async function countTokens(text) {
    try {
        const count = await getContext()?.getTokenCountAsync?.(String(text || ''));
        return Number.isFinite(count) ? count : null;
    }
    catch {
        return null;
    }
}
function saveHostSettings() {
    try {
        getContext()?.saveSettingsDebounced?.();
    }
    catch { }
}
async function saveHostSettingsNow() {
    try {
        const script = await loadScriptModule();
        if (typeof script?.saveSettings === 'function')
            return (await script.saveSettings()) !== false;
    }
    catch { }
    saveHostSettings();
    return true;
}
function requestHeaders() {
    const headers = getContext()?.getRequestHeaders?.();
    return headers && typeof headers === 'object' ? headers : { 'Content-Type': 'application/json' };
}
function toast(kind, message, onClick) {
    try {
        globalThis.toastr?.[kind]?.(String(message), sxT("wHEst4"), onClick ? { onclick: onClick, timeOut: 8000 } : undefined);
    }
    catch { }
}
function inGroupChat() {
    const ctx = getContext();
    return !!ctx?.groupId;
}
const context = Object.freeze(Object.defineProperty({
    __proto__: null,
    countTokens,
    getContext,
    inGroupChat,
    requestHeaders,
    saveHostSettings,
    saveHostSettingsNow,
    toast
}, Symbol.toStringTag, { value: 'Module' }));
const KEEP_KEY = 'totos_greeting';
const loaded = new WeakSet();
const firstOf = ctx => (Array.isArray(ctx?.chat) && ctx.chat.length ? ctx.chat[0] : null);
function look$2() {
    const first = firstOf(getContext());
    if (first && typeof first === 'object')
        loaded.add(first);
}
async function onReceived$1(id, type) {
    if (type !== 'first_message')
        return;
    const ctx = getContext();
    const first = firstOf(ctx);
    if (!first || typeof first !== 'object' || loaded.has(first))
        return;
    loaded.add(first);
    if (!ctx.chatMetadata?.[KEEP_KEY])
        return;
    try {
        (await import("./idle.js?v=0.88.1").then(n => n.aS)).restoreGreeting(ctx, first);
    }
    catch (error) {
        console.error(sxT("M1fIUYAwr8Ehbjw_RY1m3LNoyNbyQf1K"), error);
    }
}
function onSwiped(id) {
    if (Number(id) !== 0)
        return;
    const ctx = getContext();
    const record = ctx?.chatMetadata?.[KEEP_KEY];
    const first = firstOf(ctx);
    if (!record || typeof record !== 'object' || !Array.isArray(first?.swipes))
        return;
    const text = first.swipes[Number(first.swipe_id) || 0];
    if (typeof text === 'string')
        record.keep = text;
}
let watching$2 = false;
function watchFirstMessage() {
    const ctx = getContext();
    const source = ctx?.eventSource;
    const types = ctx?.eventTypes;
    if (watching$2 || typeof source?.on !== 'function' || !types?.MESSAGE_RECEIVED)
        return;
    watching$2 = true;
    look$2();
    if (types.CHAT_CHANGED) {
        source.on(types.CHAT_CHANGED, look$2);
        try {
            source.makeFirst?.(types.CHAT_CHANGED, look$2);
        }
        catch { }
    }
    source.on(types.MESSAGE_RECEIVED, onReceived$1);
    if (types.MESSAGE_SWIPED)
        source.on(types.MESSAGE_SWIPED, onSwiped);
}
const KEY$4 = 'totos';
const LORE_BUTTON = '#persona_lore_button';
function watchPersonaLore() {
    let lore = null;
    const load = () => (lore ||= import("./idle.js?v=0.88.1").then(n => n.aV));
    document.addEventListener('pointerdown', event => {
        if (!event.target?.closest?.(LORE_BUTTON))
            return;
        load().then(module => module.ensureListed()).catch(() => { });
    }, true);
    document.addEventListener('click', event => {
        if (event.shiftKey || event.altKey || !event.target?.closest?.(LORE_BUTTON))
            return;
        load().then(module => module.checkLoreOpened()).catch(() => { });
    }, true);
}
function watchPersonaGone() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const type = ctx?.eventTypes?.PERSONA_DELETED;
    if (!type || typeof ctx.eventSource?.on !== 'function')
        return;
    let waiting = [];
    let timer = 0;
    ctx.eventSource.on(type, payload => {
        const id = payload?.avatarId;
        if (typeof id !== 'string' || !id)
            return;
        waiting.push(id);
        clearTimeout(timer);
        timer = setTimeout(() => {
            const ids = waiting;
            waiting = [];
            import("./chat.js?v=0.88.1").then(n => n.dS).then(module => module.forgetGone(ids)).catch(error => console.warn(sxT("Zu1XCX8gnUQsoDlAUPo5eMa_8beN5TMvS4nEEYyckCrohSbZ"), error));
        }, 60);
    });
}
function scheduleNative() {
    let done = false;
    const run = () => {
        if (done)
            return;
        done = true;
        const idle = window.requestIdleCallback || (fn => setTimeout(fn, 800));
        idle(async () => {
            try {
                const ctx = globalThis.SillyTavern?.getContext?.();
                if (ctx?.extensionSettings?.[KEY$4]?.library?.native === false)
                    return;
                if (!document.getElementById('user_avatar_block'))
                    return;
                const { startNative } = await import("./idle.js?v=0.88.1").then(n => n.aW);
                await startNative();
            }
            catch (error) {
                console.warn(sxT("7J3F8yDgFNtsQnxmU63SVz5Ui_xCQeqCk5v0acHdldf"), error);
            }
        });
    };
    try {
        const ctx = globalThis.SillyTavern?.getContext?.();
        const ready = ctx?.eventTypes?.APP_READY;
        if (ready)
            ctx.eventSource?.once?.(ready, run);
    }
    catch { }
    setTimeout(run, 6000);
}
let started$3 = false;
let checkedOld = false;
const ctx = () => globalThis.SillyTavern?.getContext?.() || null;
const records = () => ctx()?.extensionSettings?.totos?.statusBars || {};
function foldOlder() {
    const all = [...document.querySelectorAll('#chat [data-sxcode] > details')];
    for (const details of all.slice(0, -1))
        details.open = false;
}
const styleId = code => `totos-sxcss-${code}`;
function applyStyle(code, css, stamp) {
    let node = document.getElementById(styleId(code));
    if (!node) {
        node = document.createElement('style');
        node.id = styleId(code);
        document.head.append(node);
    }
    node.textContent = css;
    node.dataset.stamp = String(stamp ?? '');
}
function dropStyle(code) {
    document.getElementById(styleId(code))?.remove();
}
function loadStyles() {
    for (const record of Object.values(records())) {
        if (!record?.code || !record.style || document.getElementById(styleId(record.code))?.dataset.stamp === String(record.style))
            continue;
        fetch(`/user/files/totos-sxcss-${record.code}.json?v=${record.style}`)
            .then(response => (response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`))))
            .then(data => {
            if (!data?.css)
                throw new Error(sxT("OiMAiwpnV8e8ZFiV"));
            applyStyle(record.code, String(data.css), record.style);
        })
            .catch(() => import("./install.js?v=0.88.1").then(module => module.rebuildStyle(record.code)).catch(error => console.warn(sxT("spVJc3-qBFh3mJ2ynCdhRNmB3hCseLyEiyQPpI"), error)));
    }
}
function flipTod(box, code) {
    const night = (box.querySelector(':scope > details')?.getAttribute('data-night') || '') === '' ? sxT("PlC") : '';
    for (const details of document.querySelectorAll(`#chat [data-sxcode="${code}"] > details`))
        details.setAttribute('data-night', night);
    import("./chat.js?v=0.88.1").then(n => n.dX).then(module => module.pickTod(code, night ? 'night' : 'day')).catch(error => console.warn(sxT("NtJE8xlQULRZ3x6Za20Z3SuhZagNHy"), error));
}
const each = (scope, selector, run) => {
    for (const node of scope.querySelectorAll(selector))
        run(node);
};
function sxNav(target, find = '[data-sxcode]') {
    const hit = target?.closest?.('[data-sxto],[data-sxopen],[data-sxback]');
    const box = hit?.closest(find);
    if (!box)
        return false;
    each(box, '[data-sxin][data-sxon]', node => node.removeAttribute('data-sxon'));
    each(box, '[data-sxoff]:not([data-sxpg])', node => node.removeAttribute('data-sxoff'));
    if (hit.hasAttribute('data-sxto')) {
        const page = hit.getAttribute('data-sxto');
        if (![...box.querySelectorAll('[data-sxpg]')].some(node => node.getAttribute('data-sxpg') === page))
            return true;
        each(box, '[data-sxpg]', node => { const on = node.getAttribute('data-sxpg') === page; node.toggleAttribute('data-sxon', on); node.toggleAttribute('data-sxoff', !on); });
        each(box, '[data-sxto]', node => node.toggleAttribute('data-sxon', node.getAttribute('data-sxto') === page));
    }
    else if (hit.hasAttribute('data-sxopen')) {
        const name = hit.getAttribute('data-sxopen');
        const layer = [...box.querySelectorAll('[data-sxin]')].find(node => node.getAttribute('data-sxin') === name);
        if (!layer)
            return true;
        layer.setAttribute('data-sxon', '');
        if (getComputedStyle(layer).position !== 'absolute')
            for (const beside of layer.parentElement?.children || [])
                if (beside !== layer && !beside.hasAttribute('data-sxin'))
                    beside.setAttribute('data-sxoff', '');
    }
    return true;
}
function openOlder(target) {
    const box = target?.closest('summary') && !target.closest('[data-sxlook]') ? target.closest('[data-sxcode]:not([data-sxseen])') : null;
    const id = Number(box?.closest('.mes')?.getAttribute('mesid'));
    if (box && Number.isInteger(id))
        import("./chat.js?v=0.88.1").then(n => n.dY).then(module => module.markOpened(id, box.getAttribute('data-sxcode'))).catch(error => console.warn(sxT("spVJc3-qBFh3mCTLnBlR6T4c7HezIsyEhI9PpI"), error));
}
function onClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (sxNav(target)) {
        const page = target.closest('[data-sxto]')?.getAttribute('data-sxto');
        if (page)
            each(target.closest('[data-sxcode]'), `[data-sxto="${page}"] > [class$="-newdot"]`, node => node.remove());
        return;
    }
    openOlder(target);
    const tod = target?.closest('[data-sxtod]');
    const dot = tod ? null : target?.closest('[data-sxlook]');
    const box = (tod || dot)?.closest('[data-sxcode]');
    if (!box)
        return;
    event.preventDefault();
    event.stopPropagation();
    const code = box.getAttribute('data-sxcode');
    if (tod) {
        flipTod(box, code);
        return;
    }
    const look = Number(dot.getAttribute('data-sxlook'));
    import("./chat.js?v=0.88.1").then(n => n.dX).then(module => module.pickLook(code, look)).catch(error => console.warn(sxT("NtJE8xlQULRZ3LOfxR4b9ZJURso5eI"), error));
}
const mesOf = id => document.querySelector(`#chat .mes[mesid="${id}"] .mes_text`);
const settle = (id, options) => import("./chat.js?v=0.88.1").then(n => n.dY).then(module => module.settle(id, options)).catch(error => console.warn(sxT("NtJE8xlQULRZ3LOfxR4b9ZJUkPB5eI"), error));
function fresh(messageId) {
    const id = Number(messageId);
    const chat = ctx()?.chat || [];
    return id === chat.length - 1 && !!chat[id] && !chat[id].is_user && new RegExp(sxT("xfTCzRlRDBKap3BR"), "").test(chat[id].mes || '');
}
function onReceived(messageId, type) {
    if (type !== 'first_message' && fresh(messageId))
        return settle(Number(messageId), { fresh: true, more: ['continue', 'append', 'appendFinal'].includes(type) });
}
function onRendered(messageId) {
    foldOlder();
    if (fresh(messageId))
        return settle(Number(messageId));
}
let again = 0;
function onChanged(messageId) {
    clearTimeout(again);
    again = setTimeout(() => {
        if (fresh(messageId) && mesOf(Number(messageId))?.querySelector('[data-sxcode]:not([data-sxseen])'))
            settle(Number(messageId));
    }, 500);
}
async function onChatChanged() {
    if (!checkedOld) {
        checkedOld = true;
        await import("./chat.js?v=0.88.1").then(n => n.dW).then(store => store.hasOldInstalls() && import("./install.js?v=0.88.1").then(install => install.upgradeOldInstalls()))
            .catch(error => console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error));
    }
    const box = [...document.querySelectorAll('#chat [data-sxcode]')].at(-1);
    const id = Number(box?.closest('.mes')?.getAttribute('mesid'));
    if (box && Number.isInteger(id))
        await settle(id);
}
function startStatusBars() {
    if (Object.values(records()).some(record => record?.store === 'mvu'))
        import("./chat.js?v=0.88.1").then(n => n.dZ).then(module => module.startMvuStatus()).catch(error => console.warn(sxT("spVJc3-qBFh3mJ2ynCdhRNmBuG1sJDyEiyQPpI"), error));
    if (started$3 || !Object.keys(records()).length)
        return;
    const context = ctx();
    const source = context?.eventSource;
    const types = context?.eventTypes;
    if (typeof source?.on !== 'function' || !types)
        return;
    started$3 = true;
    loadStyles();
    document.addEventListener('click', onClick, true);
    if (types.MESSAGE_RECEIVED)
        source.on(types.MESSAGE_RECEIVED, onReceived);
    for (const type of [types.MESSAGE_SWIPED, types.MESSAGE_UPDATED])
        if (type)
            source.on(type, onChanged);
    if (types.CHARACTER_MESSAGE_RENDERED)
        source.on(types.CHARACTER_MESSAGE_RENDERED, onRendered);
    if (types.CHAT_CHANGED)
        source.on(types.CHAT_CHANGED, onChatChanged);
}
let pending = null;
let watching$1 = false;
function watchCardDelete() {
    const ctx = getContext();
    if (watching$1 || !ctx)
        return;
    watching$1 = true;
    document.addEventListener('click', event => {
        if (!event.target?.closest?.('#delete_button'))
            return;
        const now = getContext();
        const avatar = now?.characters?.[now.characterId]?.avatar;
        pending = null;
        if (avatar)
            offer(avatar);
    }, true);
    const types = ctx.eventTypes;
    if (types?.CHARACTER_DELETED)
        ctx.eventSource?.on?.(types.CHARACTER_DELETED, async (payload) => {
            const mine = pending;
            pending = null;
            if (!mine?.box.checked || payload?.character?.avatar !== mine.avatar)
                return;
            try {
                const { removeBackup } = await import("./chat.js?v=0.88.1").then(n => n.dN);
                const { dropVersions } = await import("./chat.js?v=0.88.1").then(n => n.dP);
                await removeBackup(mine.avatar);
                await dropVersions(mine.avatar);
            }
            catch { }
        });
}
async function offer(avatar) {
    const { hasBackup } = await import("./chat.js?v=0.88.1").then(n => n.dN);
    if (!await hasBackup(avatar))
        return;
    const { noteOf } = await import("./chat.js?v=0.88.1").then(n => n.dP);
    const add = native => {
        const host = native.closest('label') || native;
        if (host.parentElement?.querySelector('.sx-del-backup'))
            return;
        const box = document.createElement('input');
        box.type = 'checkbox';
        const label = document.createElement('label');
        label.className = 'checkbox_label sx-del-backup';
        const text = document.createElement('span');
        text.textContent = (sxT("xv3_wkA3ZHLaW6Nmc6bz8y9gykKwIm9ghMMypI") + String(noteOf(avatar) ? sxT("Yug42V01") : ''));
        label.append(box, text);
        host.after(label);
        pending = { avatar, box };
    };
    const found = document.getElementById('del_char_checkbox');
    if (found) {
        add(found);
        return;
    }
    const observer = new MutationObserver(() => {
        const native = document.getElementById('del_char_checkbox');
        if (native) {
            observer.disconnect();
            add(native);
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 3000);
}
let watching = false;
function watchNativeEdits() {
    if (watching)
        return;
    watching = true;
    document.addEventListener('focusin', event => {
        const target = event.target;
        if (!(target instanceof HTMLTextAreaElement))
            return;
        if (target.id === 'persona_description') {
            snapLater(async (host) => [await host.currentPersonaId()], sxT("74OSpsVMDkNN_TdwbqU"));
            return;
        }
        if (target.name !== 'content' || !target.closest('#world_popup_entries_list'))
            return;
        const book = String(document.querySelector('#world_editor_select option:checked')?.textContent || '').trim();
        if (!book)
            return;
        snapLater(async (host) => host.listPersonas().filter(persona => persona.lorebook === book).map(persona => persona.id), sxT("ScdBQL7d9A2fT-M8OyK93EFjATk"));
    }, true);
}
async function snapLater(ids, why) {
    try {
        const list = (await ids(await import("./idle.js?v=0.88.1").then(n => n.aT))).filter(Boolean);
        if (!list.length)
            return;
        const { snapPersonas } = await import("./chat.js?v=0.88.1").then(n => n.dL);
        await snapPersonas(list, why);
    }
    catch { }
}
let started$2 = false;
function startPlayAs() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const links = ctx?.extensionSettings?.totos?.playAs;
    if (started$2 || !links || !Object.keys(links).length)
        return;
    const type = ctx.eventTypes?.WORLDINFO_ENTRIES_LOADED;
    if (!type || typeof ctx.eventSource?.on !== 'function')
        return;
    started$2 = true;
    ctx.eventSource.on(type, async (lore) => {
        try {
            (await import("./chat.js?v=0.88.1").then(n => n.d$)).hideOwn(lore, await (await import("./idle.js?v=0.88.1").then(n => n.aT)).currentPersonaId());
        }
        catch (error) {
            console.warn(sxT("Zu1XCX8gnUQso2xBF8iWMbh5EJEnKScmXOdA1sYS-oDG8SbZ"), error);
        }
    });
}
const FREE = 'totos_free';
function avatarIdFrom(src) {
    const text = String(src ?? '');
    if (!text)
        return '';
    const type = text.match(/[?&]type=([^&#]+)/);
    if (type && type[1] !== 'persona')
        return '';
    const query = text.match(/[?&]file=([^&#]+)/);
    const raw = query ? query[1].replace(/\+/g, ' ') : (type ? '' : text.split(/[?#]/)[0].split('/').pop());
    try {
        return decodeURIComponent(raw || '');
    }
    catch {
        return raw || '';
    }
}
function personaFromMessage(message, personas) {
    if (!message || message.is_user !== true || message.is_system === true)
        return '';
    const list = Array.isArray(personas) ? personas : [];
    const id = avatarIdFrom(message.force_avatar);
    if (id && list.some(persona => persona.id === id))
        return id;
    if (id)
        return '';
    const name = String(message.name ?? '').trim();
    const same = name ? list.filter(persona => persona.name === name) : [];
    return same.length === 1 ? same[0].id : '';
}
function lastSpeaker(chat, personas) {
    if (!Array.isArray(chat))
        return '';
    for (let index = chat.length - 1; index >= 0; index -= 1) {
        if (chat[index]?.is_user !== true)
            continue;
        const id = personaFromMessage(chat[index], personas);
        if (id)
            return id;
    }
    return '';
}
const KEY$3 = 'totos';
let started$1 = false;
let entered = '';
let ahead = false;
const later$1 = name => (...args) => { import("./chat.js?v=0.88.1").then(n => n.e0).then(module => module[name](...args)).catch(error => console.warn(sxT("wJfbJ12EYfvELjSn0c89uTUnHiGhl9NHdBm"), error)); };
const note = later$1('onSeen');
function look$1() {
    const ctx = globalThis.SillyTavern.getContext();
    const power = ctx.powerUserSettings;
    const meta = ctx.chatMetadata;
    const card = ctx.groupId ? `group:${ctx.groupId}` : ctx.characters?.[ctx.characterId]?.avatar;
    const chat = String(ctx.getCurrentChatId?.() ?? '').replace(/\.jsonl$/i, '');
    if (!power || !meta || typeof meta !== 'object' || typeof card !== 'string' || !card || !chat)
        return null;
    const has = id => typeof id === 'string' && !!id && Object.prototype.hasOwnProperty.call(power.personas || {}, id);
    const noted = ctx.extensionSettings?.[KEY$3]?.branches?.seen?.[card]?.[chat];
    return { ctx, power, meta, card, chat, has, noted, lock: has(meta.persona) ? meta.persona : '' };
}
function whoIn(at) {
    if (at.lock)
        return at.lock;
    return lastSpeaker(at.ctx.chat, Object.entries(at.power.personas || {}).map(([id, name]) => ({ id, name }))) || (at.has(at.noted) ? at.noted : '');
}
const save = at => (at.ctx.saveMetadataDebounced || at.ctx.saveMetadata)?.call(at.ctx);
function onEnter$3() {
    try {
        const at = look$1();
        const key = at ? `${at.card}|${at.chat}` : '';
        const fresh = key !== entered;
        entered = key;
        if (!at)
            return;
        const id = whoIn(at);
        if (!id)
            return;
        if (!at.lock && !at.meta[FREE] && fresh && ahead && at.power.persona_auto_lock) {
            at.meta.persona = id;
            save(at);
        }
        if (id !== at.noted)
            note(at.card, at.chat, id);
    }
    catch (error) {
        console.warn(sxT("wJfbJ12EYfvELjSn0c89uTlfOgkhl9K8dBm"), error);
    }
}
function onLock(info) {
    try {
        const at = look$1();
        if (!at)
            return;
        if (at.lock) {
            if (at.meta[FREE]) {
                delete at.meta[FREE];
                save(at);
            }
            if (at.lock !== at.noted)
                note(at.card, at.chat, at.lock);
        }
        else if (info?.type === 'chat' && !at.meta.persona && !at.meta[FREE]) {
            at.meta[FREE] = true;
            save(at);
        }
    }
    catch { }
}
function startBranches() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const types = ctx?.eventTypes;
    const bus = ctx?.eventSource;
    if (started$1 || !types || typeof bus?.on !== 'function')
        return;
    started$1 = true;
    for (const [type, name] of [['MESSAGE_SENT', 'onMessageSent'], ['CHAT_RENAMED', 'onChatRenamed'], ['CHAT_DELETED', 'onChatDeleted'],
        ['GROUP_CHAT_DELETED', 'onGroupChatDeleted'], ['CHARACTER_RENAMED', 'onCardRenamed'], ['CHARACTER_DELETED', 'onCardDeleted']]) {
        if (types[type])
            bus.on(types[type], later$1(name));
    }
    for (const type of ['PERSONA_LOCK_CHANGED', 'PERSONA_CHANGED'])
        if (types[type])
            bus.on(types[type], onLock);
    globalThis.document?.getElementById('lock_user_name')?.addEventListener('click', () => setTimeout(() => onLock({ type: 'chat' }), 0));
    try {
        const at = look$1();
        entered = at ? `${at.card}|${at.chat}` : '';
    }
    catch { }
    if (!types.CHAT_CHANGED)
        return;
    ahead = typeof bus.makeFirst === 'function';
    if (ahead)
        bus.makeFirst(types.CHAT_CHANGED, onEnter$3);
    else
        bus.on(types.CHAT_CHANGED, onEnter$3);
}
const KEY$2 = 'totosCheats';
const arr = value => (Array.isArray(value) ? value.filter(item => item && typeof item === 'object') : []);
const marks = value => (value && typeof value === 'object' && !Array.isArray(value) ? { ...value } : {});
function cheatsOf(meta = getContext()?.chatMetadata) {
    const own = meta?.[KEY$2];
    return { on: arr(own?.on), locks: arr(own?.locks), once: arr(own?.once), at: marks(own?.at) };
}
async function saveCheats(change) {
    const ctx = getContext();
    if (!ctx?.chatMetadata)
        throw new Error(sxT("CpIzpuRRBLmq3ENsA-JSBBDl"));
    const next = cheatsOf(ctx.chatMetadata);
    change(next);
    if (next.on.length || next.locks.length || next.once.length || Object.keys(next.at).length) {
        if (!Object.keys(next.at).length)
            delete next.at;
        ctx.chatMetadata[KEY$2] = next;
    }
    else
        delete ctx.chatMetadata[KEY$2];
    await ctx.saveMetadata?.();
    return next;
}
function chatNow() {
    const ctx = getContext();
    let chat = '';
    try {
        chat = String(ctx?.getCurrentChatId?.() || ctx?.chatId || '');
    }
    catch { }
    return chat ? `${ctx.groupId ? `group:${ctx.groupId}` : ctx.characters?.[ctx.characterId]?.avatar || ''}|${chat}` : '';
}
function notStarted() {
    const chat = getContext()?.chat;
    return Array.isArray(chat) && chat.length > 0 && !chat.some(message => message?.is_user);
}
let live$1 = null;
const goLive$1 = () => (live$1 ??= import("./chat.js?v=0.88.1").then(n => n.e1).then(module => { module.startLive(); return module; }).catch(error => { live$1 = null; throw error; }));
function onEnter$2() {
    if (live$1 || !getContext()?.chatMetadata?.[KEY$2])
        return;
    goLive$1().then(module => module.enter()).catch(error => console.warn(sxT("M1fIUYAwr8EhbZGdRkZRFLNolnYx_VVf"), error));
}
function startCheats() {
    const ctx = getContext();
    if (!ctx?.eventTypes?.CHAT_CHANGED || typeof ctx.eventSource?.on !== 'function')
        return;
    ctx.eventSource.on(ctx.eventTypes.CHAT_CHANGED, onEnter$2);
    onEnter$2();
}
const start$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    goLive: goLive$1,
    startCheats
}, Symbol.toStringTag, { value: 'Module' }));
const SETTINGS_KEY = 'totos';
const DEFAULT_MODES = Object.freeze({
    genderMode: 'female',
    customGender: '',
    healthMode: 'healthy',
    traumaMode: 'off',
    momaMode: 'off',
    villainessMode: 'off',
    worldMode: 'reference',
    customWorld: '',
    wealthMode: 'middle',
    detailMode: 'standard',
    outputLengthMode: 'medium',
    customLength: 3000,
    targetMode: 'user',
    charGreeting: true,
    npcCount: 5,
    npcOwn: false,
    adultBodyMode: 'aesthetic',
    nonHumanMode: 'off',
    analysisMode: 'on',
});
const DEFAULTS = Object.freeze({
    connection: { source: 'current', profileId: '', model: '', manualUrl: '', manualKey: '', manualModel: '', stream: true, antiAuditMode: 'tool_a', antiTruncation: false,
        params: { effort: '', maxOutput: 0, temperature: '', excluded: [], extra: '' }, helper: { on: false, profileId: '' } },
    modes: DEFAULT_MODES,
    special: { on: false, type: 'abo', roles: {}, traits: {}, source: 'common', rulesText: '' },
    assistant: { handsOff: false, tastes: [], picks: [], picksOff: {} },
    symbol: '',
    reviseDraft: '',
    npcSymbol: '',
    template: { id: '', name: '' },
    reference: { enabled: true, skippedBooks: [], skippedEntries: {}, skippedMembers: {} },
    relationships: {},
    write: { target: 'current', mode: 'split', switchTo: true },
    cardSave: { where: 'card', when: 'key' },
    bookUpgrade: 0,
    verses: {},
    library: { native: true, groups: {}, tags: {}, by: 'card', collapsed: [], collapsedTags: [] },
    sight: { back: 12, own: false, hide: ['thinking', 'think', 'UpdateVariable', 'UpdateVarible'] },
    chatRabbit: true,
    guided: { link: true, newChat: true },
    opening: { on: false, index: null, char: '', chatAt: null, saved: null },
    play: { on: false, char: '', who: null },
    playAs: {},
    theme: 'host',
    look: 'jin',
    image: { backend: 'baibai', format: 'nai5-natural' },
    clash: { on: true },
    statusBars: {},
    statusGone: [],
    flavor: { on: true, rules: {} },
    branches: { seen: {}, names: {} },
    pickRoll: false,
    cardVersions: {},
    penCopies: {},
    penRemember: true,
    penFloor: false,
    ui: {},
    steps: null,
    drafted: {},
});
function clone(value) {
    return JSON.parse(JSON.stringify(value));
}
const defaultOf = key => clone(DEFAULTS[key]);
const isPlain = value => !!value && typeof value === 'object' && !Array.isArray(value);
const fits = (value, base) => (isPlain(base) ? isPlain(value) : Array.isArray(base) ? Array.isArray(value) : true);
function getSettings() {
    const store = getContext()?.extensionSettings;
    if (!store)
        return clone(DEFAULTS);
    if (!isPlain(store[SETTINGS_KEY]))
        store[SETTINGS_KEY] = {};
    const settings = store[SETTINGS_KEY];
    delete settings.chatBall;
    for (const [key, value] of Object.entries(DEFAULTS)) {
        if (settings[key] === undefined || settings[key] === null || !fits(settings[key], value))
            settings[key] = clone(value);
        else if (isPlain(value)) {
            for (const [inner, innerValue] of Object.entries(value)) {
                const now = settings[key][inner];
                if (now === undefined || (now !== null && !fits(now, innerValue)))
                    settings[key][inner] = clone(innerValue);
            }
        }
    }
    return settings;
}
function saveSettings() {
    saveHostSettings();
}
let draft = null;
const loadDraft = () => (draft ??= import("./chat.js?v=0.88.1").then(n => n.e2).catch(error => { draft = null; throw error; }));
function saveDraft(...keys) {
    const { drafted } = getSettings();
    const now = Date.now();
    for (const key of keys)
        drafted[key] = Math.max(now, (Number(drafted[key]) || 0) + 1);
    loadDraft().then(module => module.touchDraft(keys)).catch(error => { console.warn(sxT("tCdqM-0MCDhWk7tXFz7Ww0qhiviLVzTneCL_2ljNBn9oz28uO-m"), error); saveSettings(); });
}
const restoreDraft = () => loadDraft().then(module => module.restoreDraft()).catch(() => false);
function settleDraft() {
    draft?.then(module => module.settle()).catch(() => { });
}
function saveSettingsNow() {
    return saveHostSettingsNow();
}
const settings = Object.freeze(Object.defineProperty({
    __proto__: null,
    DEFAULT_MODES,
    SETTINGS_KEY,
    VERSION,
    defaultOf,
    getSettings,
    restoreDraft,
    saveDraft,
    saveSettings,
    saveSettingsNow,
    settleDraft
}, Symbol.toStringTag, { value: 'Module' }));
const pickingRolls = () => getSettings().pickRoll === true;
async function setPickingRolls(on) {
    getSettings().pickRoll = !!on;
    saveSettings();
    const { startWatch, stopWatch } = await import("./chat.js?v=0.88.1").then(n => n.e3);
    if (on)
        startWatch();
    else
        stopWatch();
}
function startPickRoll() {
    if (!getContext() || !pickingRolls())
        return;
    import("./chat.js?v=0.88.1").then(n => n.e3).then(({ startWatch }) => startWatch()).catch(error => console.warn(sxT("spVJc3-qBFh3mJn8EAq_h6I3fZ2G00mXrBkPpI"), error));
}
const KEY$1 = 'totos';
const CHAT_KEY = 'totosCard';
let started = false;
function look() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const avatar = ctx?.groupId ? '' : ctx?.characters?.[ctx.characterId]?.avatar;
    const note = avatar ? ctx.extensionSettings?.[KEY$1]?.cardVersions?.[avatar] : null;
    return note && typeof note === 'object' && typeof ctx.chatMetadata === 'object' && ctx.chatMetadata ? { ctx, avatar, note } : null;
}
const later = name => (...args) => { import("./chat.js?v=0.88.1").then(n => n.e4).then(module => module[name](...args)).catch(error => console.warn(sxT("M1fIUYAwr8Ehb1a2BnVq9u_JlSKK_lVf"), error)); };
function onSent() {
    const at = look();
    if (!at || at.note.perChat || at.note.only || at.ctx.chatMetadata[CHAT_KEY] === String(at.note.id || ''))
        return;
    at.ctx.chatMetadata[CHAT_KEY] = String(at.note.id || '');
    (at.ctx.saveMetadataDebounced || at.ctx.saveMetadata)?.call(at.ctx);
}
function onEnter$1() {
    const at = look();
    if ((at?.note.perChat || at?.note.only) && at.ctx.chatMetadata[CHAT_KEY] !== String(at.note.id || ''))
        later('onEnter')();
}
function startCardVersions() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const types = ctx?.eventTypes;
    if (started || !types || typeof ctx.eventSource?.on !== 'function')
        return;
    started = true;
    for (const [type, run] of [['MESSAGE_SENT', onSent], ['CHAT_CHANGED', onEnter$1], ['CHARACTER_RENAMED', later('onCardRenamed')]])
        if (types[type])
            ctx.eventSource.on(types[type], run);
}
const KEY = 'totosPen';
const plain = value => !!value && typeof value === 'object' && !Array.isArray(value);
function penOf(meta = getContext()?.chatMetadata) {
    const own = meta?.[KEY];
    return { who: plain(own?.who) && own.who.name ? { ...own.who } : null, copy: plain(own?.copy) && own.copy.id ? { ...own.copy } : null, done: (Array.isArray(own?.done) ? own.done : []).filter(item => plain(item) && item.id) };
}
async function savePen(change) {
    const ctx = getContext();
    if (!ctx?.chatMetadata)
        throw new Error(sxT("CpIzpuRRBLmq3ENsA-JSBBDl"));
    const next = penOf(ctx.chatMetadata);
    change(next);
    if (next.who || next.copy || next.done.length)
        ctx.chatMetadata[KEY] = next;
    else
        delete ctx.chatMetadata[KEY];
    await ctx.saveMetadata?.();
    return next;
}
let live = null;
const goLive = () => (live ??= import("./chat.js?v=0.88.1").then(n => n.e5).then(module => { module.startLive(); return module; }).catch(error => { live = null; throw error; }));
const copies = () => { const own = getContext()?.extensionSettings?.totos?.penCopies; return own && typeof own === 'object' && Object.keys(own).length ? own : null; };
const home = name => (...args) => {
    if (copies())
        import("./chat.js?v=0.88.1").then(n => n.e6).then(module => module[name](...args)).catch(error => console.warn(sxT("7J3F8yDgFNtsQ-U4QqfZZHktqQAWsRWrRdP3lWhhvCQ"), error));
};
const goHome = home('goHome');
const onPicked = home('onPicked');
const passed = new Map();
const SOON = 6000;
function onPersona(id) {
    if (!copies()?.[id] || getContext()?.chatMetadata?.persona === id)
        return;
    (Date.now() - (passed.get(id) || 0) < SOON ? goHome : onPicked)(id);
}
function onEnter() {
    const lock = getContext()?.chatMetadata?.persona;
    if (copies()?.[lock])
        passed.set(lock, Date.now());
    if (!live && penOf().done.length)
        goLive().then(module => module.tell()).catch(error => console.warn(sxT("wJfbJ12EYfvELDsukCRhC9XCLJ9i8BTndBm"), error));
    goHome();
}
function startCharEdit() {
    const ctx = getContext();
    const types = ctx?.eventTypes;
    if (!types?.CHAT_CHANGED || typeof ctx.eventSource?.on !== 'function')
        return;
    ctx.eventSource.on(types.CHAT_CHANGED, onEnter);
    if (types.PERSONA_CHANGED)
        ctx.eventSource.on(types.PERSONA_CHANGED, onPersona);
    onEnter();
}
const start = Object.freeze(Object.defineProperty({
    __proto__: null,
    goLive,
    startCharEdit
}, Symbol.toStringTag, { value: 'Module' }));
export { watchPersonaLore as $, penOf as A, clamp as B, viewH as C, topEdge as D, viewW as E, FREE as F, modalOpen as G, lift as H, rabbitFace as I, DEFAULT_MODES as J, KEEP_KEY as K, rabbitPeek as L, nearestEdge as M, rabbitState as N, styleVersion as O, setChatBall as P, checkRabbit as Q, settleDraft as R, savePen as S, setBallMood as T, openPlugin as U, VERSION as V, tuckBall as W, ensureStyle as X, rabbitSurvey as Y, mountEntry as Z, scheduleNative as _, loadPersonasModule as a, scheduleChatBall as a0, watchFirstMessage as a1, startStatusBars as a2, watchCardDelete as a3, watchNativeEdits as a4, watchPersonaGone as a5, startBranches as a6, startCheats as a7, startPickRoll as a8, startCardVersions as a9, startCharEdit as aa, applyStyle as ab, foldOlder as ac, dropStyle as ad, lastSpeaker as ae, countTokens as af, defaultOf as ag, sxNav as ah, watchBall as ai, openWindow as aj, bar as ak, hideBall as al, setBallMusic as am, pickingRolls as an, setPickingRolls as ao, loadUtilsModule as ap, context as aq, start$1 as ar, settings as as, start as at, saveHostSettings as b, loadScriptModule as c, saveDraft as d, getSettings as e, saveSettings as f, getContext as g, readUi as h, inGroupChat as i, loadReasoningModule as j, loadCustomProvidersModule as k, loadWorldInfoModule as l, loadSecretsModule as m, loadRegexModule as n, restoreDraft as o, saveSettingsNow as p, startPlayAs as q, requestHeaders as r, saveHostSettingsNow as s, toast as t, personaFromMessage as u, chatNow as v, writeUi as w, cheatsOf as x, notStarted as y, saveCheats as z };
