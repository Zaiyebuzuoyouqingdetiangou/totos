import { sxT } from "../textTable.js?v=0.19.0";
import { rabbitPeek } from "../assistant/rabbit.js?v=0.19.0";
import { buildBallButton } from "./ballButton.js?v=0.19.0";
import { VERSION } from "../version.js?v=0.19.0";
import { ensureStyle, styleVersion } from "../shared/styleCheck.js?v=0.19.0";
const KEY = 'totos';
const POS_KEY = 'totos_ball_v2';
const SIZE = 38;
let ball = null;
let opening = null;
let pos = null;
let mood = 'rest';
let frame = 0;
let observer = null;
let wanted = false;
let guard = null;
let settle = [];
let chatOff = null;
let last = 'off';
let missedStart = false;
let startError = '';
const isOpen = node => { try {
    return node.matches(':popover-open');
}
catch {
    return true;
} };
export function lift(node) {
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
function loadPos() {
    try {
        const saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
        if (saved && ['bottom', 'left', 'right'].includes(saved.side))
            return { side: saved.side, x: num(saved.x, 0.82), y: num(saved.y, 0.42) };
    }
    catch { }
    return { side: 'bottom', x: 0.82, y: 0.42 };
}
const num = (value, fallback) => (Number.isFinite(Number(value)) ? Number(value) : fallback);
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const viewW = () => document.documentElement.clientWidth || window.innerWidth || 0;
const viewH = () => window.innerHeight || document.documentElement.clientHeight || 0;
const bar = () => {
    const box = document.getElementById('send_form')?.getBoundingClientRect();
    return box && box.width > 0 && box.height > 0 && box.bottom > 0 && box.top < viewH() ? box : null;
};
const sideNow = () => (pos.side === 'bottom' && !bar() ? 'right' : pos.side);
function paintRabbit() {
    const side = sideNow();
    ball.dataset.side = side;
    ball.dataset.mood = mood;
    ball.replaceChildren(rabbitPeek({ size: SIZE, side, mood }));
}
function place() {
    frame = 0;
    if (!ball?.isConnected)
        return;
    const vw = viewW();
    const vh = viewH();
    if (!vw || !vh)
        return;
    if (ball.dataset.side !== sideNow())
        paintRabbit();
    const box = bar();
    const width = ball.offsetWidth;
    const height = ball.offsetHeight;
    let left;
    let top;
    if (ball.dataset.side === 'bottom') {
        left = box.left + clamp(pos.x, 0, 1) * Math.max(0, box.width - width);
        top = box.top - height + 2;
    }
    else {
        left = ball.dataset.side === 'left' ? 0 : vw - width;
        top = clamp(pos.y, 0.08, 0.86) * vh;
    }
    ball.style.left = `${Math.round(clamp(left, 0, Math.max(0, vw - width)))}px`;
    ball.style.top = `${Math.round(clamp(top, 0, Math.max(0, vh - height)))}px`;
}
const schedule = () => { if (!frame)
    frame = requestAnimationFrame(place); };
function save() {
    try {
        localStorage.setItem(POS_KEY, JSON.stringify({ side: pos.side, x: Number(pos.x.toFixed(4)), y: Number(pos.y.toFixed(4)) }));
    }
    catch { }
}
function drop(event, start) {
    const box = bar();
    if (box && event.clientY > box.top - 80)
        pos = { ...pos, side: 'bottom', x: clamp((event.clientX - start.dx - box.left) / Math.max(1, box.width - ball.offsetWidth), 0, 1) };
    else
        pos = { ...pos, side: event.clientX < window.innerWidth / 2 ? 'left' : 'right', y: clamp((event.clientY - start.dy) / Math.max(1, window.innerHeight), 0.08, 0.86) };
    save();
    paintRabbit();
    schedule();
}
async function openWindow() {
    opening ??= import("./window.js?v=0.19.0");
    try {
        const { toggleSupplement } = await opening;
        toggleSupplement(ball);
    }
    catch (error) {
        opening = null;
        console.error(sxT("0e2zSq5qDZY4cpPNdCC-ug3NqOw"), error);
        try {
            globalThis.toastr?.error?.(sxT("Fu0tlrmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"), sxT("wHEst4"));
        }
        catch { }
    }
}
export function setBallMood(next) {
    if (mood === next)
        return;
    mood = next;
    if (ball)
        paintRabbit();
}
const modalOpen = () => { try {
    return !!document.querySelector('dialog:modal');
}
catch {
    return false;
} };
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
function who(node) {
    const tag = node.tagName.toLowerCase();
    const cls = typeof node.className === 'string' ? node.className.trim().split(/\s+/)[0] : '';
    return `${tag}${node.id ? `#${node.id}` : ''}${cls ? `.${cls}` : ''}`;
}
function check() {
    if (!wanted)
        return 'off';
    if (!ball)
        return 'missing';
    if (ball.classList.contains('sx-chat-ball-on'))
        return 'ok';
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
    let code = check();
    if (code !== 'ok' && code !== 'off' && code !== 'missing') {
        if (code === 'removed' || code === 'moved') {
            document.body.append(ball);
            lift(ball);
            observeBar();
        }
        else if (code === 'style')
            ensureStyle().then(ok => { if (ok)
                heal(); });
        else
            toTop();
        place();
        code = check();
    }
    last = code;
    return code;
}
const enabled = () => globalThis.SillyTavern?.getContext?.()?.extensionSettings?.[KEY]?.chatRabbit !== false;
export function checkRabbit() {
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
export function rabbitState() {
    return { wanted, last, layer: !!ball?.hasAttribute('popover'), missedStart, startError };
}
const onVisible = () => { if (document.visibilityState === 'visible') {
    schedule();
    heal();
} };
const onFocus = event => { if (event.target?.id === 'send_textarea')
    heal(); };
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
    settle.forEach(clearTimeout);
    settle = [];
    chatOff?.();
    chatOff = null;
    if (!on) {
        observer?.disconnect();
        observer = null;
        return;
    }
    observeBar();
    settle = [400, 1500, 4000, 9000].map(ms => setTimeout(() => { place(); heal(); }, ms));
    try {
        const ctx = globalThis.SillyTavern?.getContext?.();
        const type = ctx?.eventTypes?.CHAT_CHANGED;
        const onChat = () => { observeBar(); place(); heal(); };
        if (type && typeof ctx.eventSource?.on === 'function') {
            ctx.eventSource.on(type, onChat);
            chatOff = () => { try {
                ctx.eventSource.removeListener?.(type, onChat);
            }
            catch { } };
        }
    }
    catch { }
}
function keep() {
    if (!wanted || !ball || (ball.isConnected && ball.parentNode === document.body))
        return;
    heal();
}
export function setChatBall(on) {
    wanted = !!on;
    if (on && !ball) {
        pos = loadPos();
        ball = buildBallButton({ onDrop: drop, onOpen: openWindow, onClosed: () => setTimeout(() => { if (wanted && ball?.isConnected)
                heal(); }, 0) });
        paintRabbit();
    }
    if (!ball)
        return;
    if (on && !ball.isConnected) {
        document.body.append(ball);
        lift(ball);
        follow(true);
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
        last = 'off';
    }
}
export function scheduleChatBall() {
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
