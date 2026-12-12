import { sxT } from "../textTable.js?v=0.39.0";
import { h, icon } from "../shared/dom.js?v=0.39.0";
import { readUi, writeUi } from "../storage/uiState.js?v=0.39.0";
import { currentPersona } from "../host/personas.js?v=0.39.0";
import { personaAvatarUrl } from "../host/personaAdmin.js?v=0.39.0";
import { personaSummary } from "./summary.js?v=0.39.0";
import { cardMap } from "./nativeFilter.js?v=0.39.0";
import { anyLocked, watchLocks, openLockSheet } from "./nativeLocks.js?v=0.39.0";
const OPEN_KEY = 'totos_native_current_open_v1';
let host = null;
let card = null;
let parts = null;
let list = null;
let ticket = 0;
let unwatchLocks = () => { };
function setEditing(open) {
    writeUi('currentOpen', open);
    host.classList.toggle('sx-native-editing', open);
    parts.fold.hidden = !open;
    parts.more.setAttribute('aria-expanded', String(open));
}
function paintLocks() {
    if (!parts)
        return;
    const on = anyLocked();
    parts.lock.dataset.on = String(on);
    parts.lock.setAttribute('aria-label', on ? sxT("A7OGk7123C-k7IOyna5yWy") : sxT("7gQ9Tw"));
}
function openLore() {
    const globe = document.getElementById('persona_lore_button');
    if (!globe)
        return;
    try {
        globe.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    }
    catch { }
    globe.click();
}
function showNative() {
    if (!host)
        return;
    setEditing(true);
    host.querySelector('.persona_management_current_persona')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
async function openMore() {
    const id = parts.face?.dataset.id;
    if (!id)
        return;
    const { openNativeMenu } = await import("./nativeMenu.js?v=0.39.0");
    await openNativeMenu(id, { onNative: showNative });
}
async function edit() {
    try {
        const { openPersonaEditor } = await import("../personaEdit/sheet.js?v=0.39.0");
        await openPersonaEditor({ onNative: showNative });
    }
    catch (error) {
        console.error(sxT("M1fIUYAwr8EhbmQuYDw1HljjlS1ErgcE"), error);
        try {
            globalThis.toastr?.error?.(error?.message || sxT("PYIKpZzXgUjor8bWfW0j6_hVzHzY0Ac35ikO-xilTSGTm4"), sxT("wHEst4"));
        }
        catch { }
    }
}
export async function paintCurrent() {
    if (!card)
        return;
    const mine = ++ticket;
    const persona = await currentPersona().catch(() => null);
    if (mine !== ticket || !card)
        return;
    card.hidden = !persona;
    if (!persona)
        return;
    paintLocks();
    const name = persona.name || sxT("uMERL0_s5ZWj1jf_");
    parts.initial.textContent = Array.from(name)[0] || '';
    if (parts.face.dataset.id !== persona.id) {
        parts.face.dataset.id = persona.id;
        parts.img.hidden = false;
        parts.img.src = personaAvatarUrl(persona.id);
    }
    parts.name.textContent = name;
    const summary = personaSummary(persona.id, persona.description);
    const group = cardMap().get(persona.id);
    parts.sum.textContent = summary || sxT("vvooINhSr6HUdI");
    parts.sum.classList.toggle('sx-native-dim', !summary);
    parts.group.textContent = group ? ` · ${group}` : '';
}
async function readAll() {
    const persona = await currentPersona().catch(() => null);
    if (!persona)
        return;
    const [{ openSheet }, { renderReading }] = await Promise.all([import("../panel/sheet.js?v=0.39.0"), import("../result/readingView.js?v=0.39.0")]);
    const text = String(persona.description || '').trim();
    openSheet(persona.name || sxT("ei94Dw"), () => [text ? renderReading(text) : h('p', { class: 'sx-note', text: sxT("sTAD53VpBX9kUX5S7fKq66egqVf") })]);
}
async function askHelper() {
    try {
        const { showChatWindow } = await import("../chatBall/window.js?v=0.39.0");
        await showChatWindow('supplement');
    }
    catch (error) {
        console.error(sxT("0e2zSq5qDZY4cpPNdCC-ug3NqOw"), error);
        try {
            globalThis.toastr?.error?.(sxT("Fu0tlrmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"), sxT("wHEst4"));
        }
        catch { }
    }
}
function onPick(event) {
    const row = event.target instanceof Element ? event.target.closest('.avatar-container[data-avatar-id]') : null;
    if (!row || event.target.closest('button, a, input'))
        return;
    setTimeout(() => {
        paintCurrent();
        if (card?.getClientRects().length)
            card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }, 80);
}
export function startCurrentTop() {
    if (host)
        return;
    const block = document.getElementById('persona-management-block');
    const current = block?.querySelector('.persona_management_right_column > .persona_management_current_persona');
    if (!block?.querySelector(':scope > .persona_management_left_column') || !current?.querySelector(':scope > #persona_controls'))
        return;
    host = block;
    const img = h('img', { attrs: { alt: '', loading: 'lazy' } });
    img.addEventListener('error', () => { img.hidden = true; });
    const initial = h('span', { attrs: { 'aria-hidden': 'true' } });
    parts = {
        img, initial,
        face: h('span', { class: 'sx-native-face' }, initial, img),
        name: h('b'),
        sum: h('span', { class: 'sx-native-card-sum' }),
        group: h('span', { class: 'sx-native-card-group' }),
        fold: h('button', { type: 'button', class: 'sx-native-fold', text: sxT("E8poAKdCFnAznfDfU4qrPgkG"), hidden: true }),
    };
    const action = (name, label, run) => {
        const node = h('button', { type: 'button', class: 'sx-native-btn sx-native-act' }, icon(name, 18), h('span', { text: label }));
        node.addEventListener('click', run);
        return node;
    };
    parts.lock = action('lock', sxT("7gQ9Tw"), openLockSheet);
    parts.more = action('more', sxT("pks9Ty"), openMore);
    parts.more.setAttribute('aria-label', sxT("UBFT83kRjzc0nc9YRG42TT01LKGIntIZuZLxYVI9blk00jcnklNjhhOy2FgtGk5__V3Xey"));
    const buttons = [action('pencil', sxT("qJI-Vw"), edit), action('page', sxT("efHISzNK"), readAll), action('spark', sxT("si0LfKd_t57"), askHelper),
        action('globe', sxT("F5A71XBi"), openLore), parts.lock, parts.more];
    parts.fold.addEventListener('click', () => setEditing(false));
    card = h('section', { class: 'sx-native sx-native-card', attrs: { 'aria-label': sxT("7i-G8aSa6nn8DdKN") } }, parts.face, h('div', { class: 'sx-native-card-main' }, h('div', { class: 'sx-native-card-name' }, parts.name, h('span', { class: 'sx-native-tag', text: sxT("yFiIZgDR") })), h('div', { class: 'sx-native-card-line' }, parts.sum, parts.group)), h('div', { class: 'sx-native-card-actions' }, buttons), parts.fold);
    host.prepend(card);
    host.classList.add('sx-native-top');
    setEditing(readUi('currentOpen', OPEN_KEY) === true);
    list = document.getElementById('user_avatar_block');
    list?.addEventListener('click', onPick);
    unwatchLocks = watchLocks(paintLocks);
    paintCurrent();
}
export function stopCurrentTop() {
    if (!host)
        return;
    list?.removeEventListener('click', onPick);
    list = null;
    unwatchLocks();
    unwatchLocks = () => { };
    card?.remove();
    host.classList.remove('sx-native-top', 'sx-native-editing');
    host = null;
    card = null;
    parts = null;
}
