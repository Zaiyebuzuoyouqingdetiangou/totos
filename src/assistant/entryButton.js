import { sxT } from "../textTable.js?v=0.8.4";
import { h } from "../shared/dom.js?v=0.8.4";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.8.4";
import { rabbitPeek } from "./rabbit.js?v=0.8.4";
const SEEN_KEY = 'totos_helper_seen_v1';
export function helperButton(onOpen) {
    const say = h('span', { class: 'sx-helper-say' });
    const button = h('button', { type: 'button', class: 'sx-helper', attrs: { 'aria-label': sxT("x2WPpLuB") } }, say, rabbitPeek());
    const paint = () => {
        const first = readLocal(SEEN_KEY) !== true;
        button.dataset.first = String(first);
        say.textContent = first ? sxT("1el4KOe6ebdodpelik0EEAZr") : sxT("x2WPpLuB");
    };
    button.addEventListener('click', () => {
        if (button.dataset.first === 'true') {
            writeLocal(SEEN_KEY, true);
            paint();
        }
        onOpen();
    });
    paint();
    return button;
}
