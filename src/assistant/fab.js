import { sxT } from "../textTable.js?v=0.18.1";
import { h } from "../shared/dom.js?v=0.18.1";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.18.1";
import { rabbitPeek } from "./rabbit.js?v=0.18.1";
const KEY = 'totos_fab_y_v1';
const DRAG = 6;
export function createFab({ host, onOpen }) {
    const node = h('button', { type: 'button', class: 'sx-fab', attrs: { 'aria-label': sxT("PYdvT4"), title: sxT("PYdvT4") } }, rabbitPeek({ side: 'right', size: 34 }));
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
        setDot(state) {
            const mood = state === 'busy' ? 'think' : state === 'news' ? 'news' : 'rest';
            node.replaceChildren(rabbitPeek({ side: 'right', size: 34, mood }));
            node.title = state === 'busy' ? sxT("si0LfjJR9C4") : state === 'news' ? sxT("pKCqFMhvq1Yk-I") : sxT("PYdvT4");
        },
        show(on) { node.hidden = !on; },
    };
}
