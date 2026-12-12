import { sxT } from "../textTable.js?v=0.39.0";
import { h } from "../shared/dom.js?v=0.39.0";
import { getContext } from "../host/context.js?v=0.39.0";
import { currentCardName } from "./groups.js?v=0.39.0";
const LOCKS = Object.freeze([
    { id: 'lock_persona_default', title: sxT("WXJWECQM1kV7U-NkZW7"), note: () => sxT("R6JhUIDhj29cmdmwAhFYXFDmYAM8sadeavCshELOXRUShk_9YUnFnpt6gTfhkzVPgPO4pv4vXjIwQ2FIFd-ccw") },
    { id: 'lock_persona_to_char', title: () => (sxT("1se28I") + String(currentCardName() || sxT("uXNGpMoP")) + sxT("c5TNF9_kXV1Nk6si")), note: () => sxT("0kluI3NVYM9hhjFpc64PLP_QHuVTuXq0XLRjQx_pJ8EIQdIjqxI"), needs: 'card' },
    { id: 'lock_user_name', title: sxT("NhIzpJTTs9w86cd4dB6Zrs1U"), note: () => sxT("mmWNt9BzTq52ZBNp2xkDC_hVS0Hk-4m4GLE_Js2bHVZzF4"), needs: 'chat' },
]);
const buttonOf = lock => document.getElementById(lock.id);
const text = value => (typeof value === 'function' ? value() : value);
function usable(lock) {
    if (!buttonOf(lock))
        return false;
    const ctx = getContext();
    if (lock.needs === 'chat')
        return !!ctx?.chatId || !!ctx?.getCurrentChatId?.();
    if (lock.needs === 'card')
        return !ctx?.groupId && ctx?.characterId !== undefined && ctx?.characterId !== null && ctx?.characterId !== '';
    return true;
}
export function anyLocked() {
    return LOCKS.some(lock => usable(lock) && buttonOf(lock).classList.contains('locked'));
}
export function watchLocks(onChange) {
    const nodes = LOCKS.map(buttonOf).filter(Boolean);
    if (!nodes.length || typeof MutationObserver !== 'function')
        return () => { };
    const observer = new MutationObserver(onChange);
    for (const node of nodes)
        observer.observe(node, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
}
export async function openLockSheet() {
    const { openSheet } = await import("../panel/sheet.js?v=0.39.0");
    let stop = () => { };
    openSheet(sxT("CjbihhEdDNt8DdKN"), () => {
        const rows = LOCKS.filter(usable).map(lock => {
            const input = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': text(lock.title) } });
            input.addEventListener('change', () => {
                input.checked = buttonOf(lock).classList.contains('locked');
                buttonOf(lock)?.click();
            });
            return { lock, input, node: h('label', { class: 'sx-row sx-lock-row' }, h('span', { class: 'sx-row-label' }, h('b', { text: text(lock.title) }), h('small', { text: text(lock.note) })), h('span', { class: 'sx-switch' }, input, h('span'))) };
        });
        const paint = () => { for (const row of rows)
            row.input.checked = !!buttonOf(row.lock)?.classList.contains('locked'); };
        paint();
        stop = watchLocks(paint);
        return [rows.length
                ? h('div', { class: 'sx-card' }, rows.map(row => row.node))
                : h('p', { class: 'sx-note', text: sxT("9Khye3oEkvLhGfcyU1hiho90xOp8TSJ4XCAz-6Pabna") })];
    }, { onClose: () => stop() });
}
