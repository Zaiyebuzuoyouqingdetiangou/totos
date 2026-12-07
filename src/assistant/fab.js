import { sxT } from "../textTable.js?v=0.11.0";
import { h } from "../shared/dom.js?v=0.11.0";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.11.0";
import { rabbitPeek } from "./rabbit.js?v=0.11.0";
const KEY = 'totos_fab_y_v1';
const DRAG = 6;
export function createFab({ host, onOpen }) {
    const dot = h('i', { class: 'sx-fab-dot' });
    const node = h('button', { type: 'button', class: 'sx-fab', attrs: { 'aria-label': sxT("PYdvT4"), title: sxT("PYdvT4") } }, rabbitPeek(2.5), dot);
    let y = Number(readLocal(KEY));
    if (!(y > 0 && y < 1))
        y = 0.62;
    const place = () => { node.style.top = `${(y * 100).toFixed(2)}%`; };
    place();
    let start = null;
    let dragged = false;
    node.addEventListener('pointerdown', event => {
        if (event.button !== 0)
            return;
        start = { y: event.clientY, top: node.offsetTop };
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
        const height = host.clientHeight || 1;
        const top = Math.min(height - node.offsetHeight - 72, Math.max(56, start.top + dy));
        y = top / height;
        place();
    });
    const end = () => {
        if (start && dragged)
            writeLocal(KEY, Number(y.toFixed(4)));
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
        setDot(state) { dot.dataset.state = state || ''; node.title = state === 'busy' ? sxT("si0LfjJR9C4") : state === 'news' ? sxT("pKCqFMhvq1Yk-I") : sxT("PYdvT4"); },
        show(on) { node.hidden = !on; },
    };
}
