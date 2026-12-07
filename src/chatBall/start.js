import { sxT } from "../textTable.js?v=0.11.0";
import { rabbitPeek } from "../assistant/rabbit.js?v=0.11.0";
const KEY = 'totos';
const POS_KEY = 'totos_ball_y_v1';
const DRAG = 6;
let ball = null;
let opening = null;
export function lift(node) {
    if (typeof node.showPopover !== 'function')
        return;
    node.setAttribute('popover', 'manual');
    try {
        node.showPopover();
    }
    catch { }
}
function readY() {
    try {
        const y = Number(localStorage.getItem(POS_KEY));
        return y > 0 && y < 1 ? y : 0.42;
    }
    catch {
        return 0.42;
    }
}
function build() {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'sx-root sx-chat-ball';
    node.setAttribute('aria-label', sxT("1YClSrA2b8QlnQssBoxnYj7f"));
    node.title = sxT("1YClSrA2b8QlnQssBoxnYj7f");
    node.append(rabbitPeek(2.5));
    let y = readY();
    const place = () => { node.style.top = `${(y * 100).toFixed(2)}%`; };
    place();
    let start = null;
    let dragged = false;
    node.addEventListener('pointerdown', event => {
        if (event.button !== 0)
            return;
        start = { y: event.clientY, top: node.getBoundingClientRect().top };
        dragged = false;
        node.setPointerCapture?.(event.pointerId);
    });
    node.addEventListener('pointermove', event => {
        if (!start)
            return;
        const dy = event.clientY - start.y;
        if (!dragged && Math.abs(dy) < DRAG)
            return;
        dragged = true;
        const height = window.innerHeight || 1;
        y = Math.min(height - 120, Math.max(60, start.top + dy)) / height;
        place();
    });
    const end = () => {
        if (start && dragged) {
            try {
                localStorage.setItem(POS_KEY, String(Number(y.toFixed(4))));
            }
            catch { }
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
        openWindow();
    });
    return node;
}
async function openWindow() {
    opening ??= import("./window.js?v=0.11.0");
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
export function setChatBall(on) {
    if (on && !ball)
        ball = build();
    if (!ball)
        return;
    if (on && !ball.isConnected) {
        document.body.append(ball);
        lift(ball);
    }
    if (!on)
        ball.remove();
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
