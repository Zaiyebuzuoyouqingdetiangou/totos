import { sxT } from "../textTable.js?v=0.14.0";
import { h, icon, iconButton } from "../shared/dom.js?v=0.14.0";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.14.0";
import { lift, setBallMood } from "./start.js?v=0.14.0";
import { makeRoom } from "./room.js?v=0.14.0";
import { getSupplement, watchSupplement } from "./supplement.js?v=0.14.0";
import { supplementRoom } from "./supplementView.js?v=0.14.0";
import { isFreshChat, chatKey } from "../host/greetings.js?v=0.14.0";
const BIG_KEY = 'totos_chatwin_big_v1';
const TABS = [['supplement', sxT("CVVRdvOkVTf")], ['opening', sxT("koI1fylUnUEqn4")]];
let open = null;
let seen = 0;
let flow = null;
let lastTab = { chat: '', tab: '' };
function mood() {
    const snap = getSupplement();
    if (snap.log.length < seen)
        seen = snap.log.length;
    if (open) {
        seen = snap.log.length;
        setBallMood('rest');
        return;
    }
    const own = snap.status === 'thinking' ? 'think' : snap.log.length > seen ? 'news' : 'rest';
    const other = flow?.openingMood() || 'rest';
    setBallMood([own, other].includes('think') ? 'think' : [own, other].includes('news') ? 'news' : 'rest');
}
watchSupplement(mood);
async function loadFlow() {
    if (flow)
        return;
    flow = await import("../opening/flow.js?v=0.14.0");
    flow.watchOpening(mood);
}
export async function toggleSupplement(ball) {
    if (open) {
        open.close();
        return;
    }
    await loadFlow();
    if (open)
        return;
    open = build(ball, firstTab());
    mood();
}
export async function showChatWindow(tab) {
    await loadFlow();
    if (open) {
        await open.show(tab, true);
        return;
    }
    open = build(document.querySelector('.sx-chat-ball'), tab);
    mood();
}
function firstTab() {
    if (flow?.openingMood() === 'news')
        return 'opening';
    if (getSupplement().log.length > seen)
        return 'supplement';
    if (lastTab.chat && lastTab.chat === chatKey())
        return lastTab.tab;
    return isFreshChat() ? 'opening' : 'supplement';
}
function build(ball, startTab) {
    const body = h('div', { class: 'sx-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const tabs = h('div', { class: 'sx-chat-tabs', attrs: { role: 'tablist' } });
    let big = readLocal(BIG_KEY, false) === true;
    const sizeButton = h('button', { type: 'button', class: 'sx-icon-btn' });
    const node = h('section', { class: 'sx-root sx-chat-win', attrs: { 'aria-label': sxT("PYdvT4") } }, h('header', { class: 'sx-chat-head' }, h('b', { text: sxT("PYdvT4") }), tabs, h('span', { class: 'sx-head-gap' }), sizeButton, iconButton('minimize', sxT("QtXxJPreaAG"), () => close())), body, foot);
    document.body.append(node);
    lift(node);
    const room = makeRoom(node);
    ball?.classList.add('sx-chat-ball-on');
    let tab = '';
    let current = null;
    function paintSize() {
        node.toggleAttribute('data-big', big);
        sizeButton.replaceChildren(icon(big ? 'shrink' : 'expand'));
        const label = big ? sxT("AkeHFlreE6G") : sxT("NtTXfPreE6G");
        sizeButton.setAttribute('aria-label', label);
        sizeButton.title = label;
    }
    sizeButton.addEventListener('click', () => {
        big = !big;
        writeLocal(BIG_KEY, big);
        paintSize();
        room.fit();
    });
    paintSize();
    async function show(next, byUser = false) {
        if (next === tab)
            return;
        tab = next;
        if (byUser)
            lastTab = { chat: chatKey(), tab: next };
        tabs.replaceChildren(...TABS.map(([key, label]) => {
            const button = h('button', { type: 'button', class: 'sx-chat-tab', text: label, attrs: { role: 'tab', 'aria-selected': String(key === tab) } });
            button.addEventListener('click', () => show(key, true));
            return button;
        }));
        current?.dispose();
        current = null;
        body.replaceChildren();
        foot.replaceChildren();
        if (tab === 'supplement') {
            current = supplementRoom(body, foot);
            return;
        }
        const { openingRoom } = await import("../opening/chatTab.js?v=0.14.0");
        if (tab !== 'opening' || !open)
            return;
        current = openingRoom(body, foot);
    }
    show(startTab);
    const onKey = event => { if (event.key === 'Escape' && open)
        close(); };
    document.addEventListener('keydown', onKey);
    function close() {
        current?.dispose();
        document.removeEventListener('keydown', onKey);
        room.undo();
        node.remove();
        ball?.classList.remove('sx-chat-ball-on');
        open = null;
        seen = getSupplement().log.length;
        mood();
    }
    return { close, show };
}
