import { sxT } from "../textTable.js?v=0.12.1";
import { h, icon } from "../shared/dom.js?v=0.12.1";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.12.1";
const OPEN_KEY = 'totos_native_current_open_v1';
let host = null;
let head = null;
let toggle = null;
let list = null;
function paint() {
    const open = readLocal(OPEN_KEY) === true;
    host.classList.toggle('sx-native-cur-folded', !open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.replaceChildren(open ? sxT("t8YtVy") : sxT("OHd_Xw"), icon('down', 16));
}
function onPick(event) {
    if (!toggle || !toggle.getClientRects().length)
        return;
    const row = event.target instanceof Element ? event.target.closest('.avatar-container[data-avatar-id]') : null;
    if (!row || event.target.closest('button, a, input, .sx-native-head'))
        return;
    if (readLocal(OPEN_KEY) !== true) {
        writeLocal(OPEN_KEY, true);
        paint();
    }
    setTimeout(() => head?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 80);
}
export function startCurrentTop() {
    if (host)
        return;
    const block = document.getElementById('persona-management-block');
    const current = block?.querySelector('.persona_management_right_column > .persona_management_current_persona');
    const title = current?.querySelector(':scope > .standoutHeader');
    if (!block?.querySelector(':scope > .persona_management_left_column') || !title || !current.querySelector(':scope > #persona_controls'))
        return;
    host = block;
    head = title;
    toggle = h('button', { type: 'button', class: 'sx-native sx-native-cur-toggle' });
    toggle.addEventListener('click', () => { writeLocal(OPEN_KEY, readLocal(OPEN_KEY) !== true); paint(); });
    head.classList.add('sx-native-cur-head');
    head.append(toggle);
    host.classList.add('sx-native-top');
    list = document.getElementById('user_avatar_block');
    list?.addEventListener('click', onPick);
    paint();
}
export function stopCurrentTop() {
    if (!host)
        return;
    list?.removeEventListener('click', onPick);
    list = null;
    toggle.remove();
    head.classList.remove('sx-native-cur-head');
    host.classList.remove('sx-native-top', 'sx-native-cur-folded');
    host = null;
    head = null;
    toggle = null;
}
