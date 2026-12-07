import { sxT } from "../textTable.js?v=0.13.1";
import { rabbitPeek } from "../assistant/rabbit.js?v=0.13.1";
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
const bar = () => {
    const box = document.getElementById('send_form')?.getBoundingClientRect();
    return box && box.width > 0 && box.height > 0 ? box : null;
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
    if (ball.dataset.side !== sideNow())
        paintRabbit();
    const box = bar();
    const width = ball.offsetWidth;
    const height = ball.offsetHeight;
    if (ball.dataset.side === 'bottom') {
        ball.style.left = `${Math.round(box.left + clamp(pos.x, 0, 1) * Math.max(0, box.width - width))}px`;
        ball.style.top = `${Math.round(box.top - height + 2)}px`;
    }
    else {
        ball.style.left = ball.dataset.side === 'left' ? '0px' : `${Math.round(window.innerWidth - width)}px`;
        ball.style.top = `${Math.round(clamp(pos.y, 0.08, 0.86) * window.innerHeight)}px`;
    }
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
    opening ??= import("./window.js?v=0.13.1");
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
function follow(on) {
    const method = on ? 'addEventListener' : 'removeEventListener';
    window[method]('resize', schedule);
    window.visualViewport?.[method]('resize', schedule);
    window.visualViewport?.[method]('scroll', schedule);
    observer?.disconnect();
    observer = null;
    const form = on ? document.getElementById('send_form') : null;
    if (form && typeof ResizeObserver === 'function') {
        observer = new ResizeObserver(schedule);
        observer.observe(form);
    }
}
export function setChatBall(on) {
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
    if (!on && ball.isConnected) {
        ball.remove();
        follow(false);
    }
}
export function scheduleChatBall() {
    let done = false;
    const run = () => {
        if (done)
            return;
        done = true;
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
    setTimeout(run, 4000);
}
