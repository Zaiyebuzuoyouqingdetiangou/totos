import { sxT } from "../textTable.js?v=0.13.3";
import { rabbitPeek } from "../assistant/rabbit.js?v=0.13.3";
const KEY = 'totos';
const POS_KEY = 'totos_ball_v2';
const SIZE = 38;
const DRAG = 6;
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
export function lift(node) {
    if (typeof node.showPopover !== 'function')
        return;
    node.setAttribute('popover', 'manual');
    try {
        node.showPopover();
    }
    catch { }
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
function build() {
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
        if (start && dragged) {
            const box = bar();
            if (box && event.clientY > box.top - 80)
                pos = { ...pos, side: 'bottom', x: clamp((event.clientX - start.dx - box.left) / Math.max(1, box.width - node.offsetWidth), 0, 1) };
            else
                pos = { ...pos, side: event.clientX < window.innerWidth / 2 ? 'left' : 'right', y: clamp((event.clientY - start.dy) / Math.max(1, window.innerHeight), 0.08, 0.86) };
            save();
            paintRabbit();
            schedule();
        }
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
        openWindow();
    });
    return node;
}
async function openWindow() {
    opening ??= import("./window.js?v=0.13.3");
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
const onVisible = () => { if (document.visibilityState === 'visible')
    schedule(); };
function toTop() {
    if (!ball?.isConnected || !ball.hasAttribute('popover') || ball.dataset.press)
        return;
    try {
        if (document.querySelector('dialog:modal'))
            return;
        if (ball.matches(':popover-open'))
            ball.hidePopover();
        ball.showPopover();
    }
    catch { }
}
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
    settle = [400, 1500, 4000, 9000].map(ms => setTimeout(() => { toTop(); schedule(); }, ms));
    try {
        const ctx = globalThis.SillyTavern?.getContext?.();
        const type = ctx?.eventTypes?.CHAT_CHANGED;
        const onChat = () => { toTop(); observeBar(); schedule(); };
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
    if (!wanted || !ball || ball.isConnected)
        return;
    document.body.append(ball);
    lift(ball);
    observeBar();
    schedule();
}
export function setChatBall(on) {
    wanted = !!on;
    if (on && !ball) {
        pos = loadPos();
        ball = build();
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
    }
}
export function scheduleChatBall() {
    const run = () => {
        try {
            if (globalThis.SillyTavern?.getContext?.()?.extensionSettings?.[KEY]?.chatBall === false)
                return;
            setChatBall(true);
        }
        catch (error) {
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
