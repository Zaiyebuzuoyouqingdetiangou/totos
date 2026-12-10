import { sxT } from "../textTable.js?v=0.24.0";
const DRAG = 6;
export function buildBallButton({ onDrop, onOpen, onClosed }) {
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
    node.addEventListener('toggle', event => { if (event.newState === 'closed')
        onClosed(); });
    return node;
}
