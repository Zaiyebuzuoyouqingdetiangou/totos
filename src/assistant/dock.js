import { sxT } from "../textTable.js?v=0.22.0";
import { h, icon, iconButton } from "../shared/dom.js?v=0.22.0";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.22.0";
import { createFab } from "./fab.js?v=0.22.0";
import { getSettings, saveSettingsNow } from "../settings.js?v=0.22.0";
import { setChatBall } from "../chatBall/start.js?v=0.22.0";
import { rabbitProblem } from "../chatBall/status.js?v=0.22.0";
const KEY = 'totos_dock_v1';
const MODES = [['float', sxT("X6V0jvNd")], ['split', sxT("rhlKXI")], ['full', sxT("JkYY2I")]];
const ROOMS = [['chat', sxT("L_21Ejej")], ['discuss', sxT("D9FS-hEdXSt8DdKN")]];
const MIN_H = 0.3;
const MAX_H = 0.9;
function loadPrefs() {
    const saved = readLocal(KEY);
    const prefs = { mode: 'float', h: 0.55, room: 'chat' };
    if (saved && typeof saved === 'object') {
        if (MODES.some(([key]) => key === saved.mode))
            prefs.mode = saved.mode;
        if (saved.h >= MIN_H && saved.h <= MAX_H)
            prefs.h = saved.h;
        if (ROOMS.some(([key]) => key === saved.room))
            prefs.room = saved.room;
    }
    return prefs;
}
export function createDock({ dialog, shell, panelApi }) {
    const prefs = loadPrefs();
    const save = () => writeLocal(KEY, { mode: prefs.mode, h: Number(prefs.h.toFixed(3)), room: prefs.room });
    const content = h('div', { class: 'sx-dock-content' });
    const tabs = h('div', { class: 'sx-dock-tabs', attrs: { role: 'tablist', 'aria-label': sxT("PYdvT4") } });
    const modeButton = iconButton('more', sxT("qMaoXrQcs71fY6eoPWf"), () => toggleMenu());
    const menu = h('div', { class: 'sx-dock-menu', hidden: true, attrs: { role: 'menu' } });
    const grip = h('div', { class: 'sx-dock-grip', attrs: { 'aria-hidden': 'true' } }, h('span'));
    const bar = h('div', { class: 'sx-dock-bar' }, grip, tabs, modeButton, iconButton('minimize', sxT("QtXxJPreaAG"), () => close()), menu);
    const dock = h('section', { class: 'sx-dock', attrs: { 'aria-label': sxT("PYdvT4") } }, bar, content);
    const fab = createFab({ host: dialog, onOpen: () => open() });
    dialog.append(dock, fab.node);
    dialog.style.setProperty('--sx-dock-h', `${(prefs.h * 100).toFixed(1)}%`);
    dialog.dataset.dock = 'closed';
    let rooms = {};
    let current = '';
    let watchers = [];
    let modules = null;
    const roomApi = {
        go: name => (name === 'main' ? close() : panelApi.go(name)),
        close: () => panelApi.close(),
        showStage: () => panelApi.showStage(),
        host: dialog,
    };
    function paintTabs() {
        tabs.replaceChildren(...ROOMS.map(([key, label]) => {
            const tab = h('button', { type: 'button', text: label, attrs: { role: 'tab', 'aria-selected': String(key === current) } });
            tab.addEventListener('click', () => showRoom(key));
            return tab;
        }));
    }
    async function showRoom(key) {
        current = key;
        prefs.room = key;
        save();
        paintTabs();
        if (!rooms[key]) {
            rooms[key] = key === 'chat'
                ? (await import("./page.js?v=0.22.0")).renderAssistantPage(roomApi, { docked: true })
                : (await import("./discussView.js?v=0.22.0")).renderDiscussRoom(roomApi);
            if (current !== key || dialog.dataset.dock === 'closed')
                return;
        }
        content.replaceChildren(rooms[key].node);
    }
    function rabbitRow() {
        const on = getSettings().chatRabbit !== false;
        const input = h('input', { attrs: { type: 'checkbox', role: 'switch', 'aria-label': sxT("CFvqYNCA68x9XELOl24") } });
        input.checked = on;
        input.addEventListener('change', () => {
            getSettings().chatRabbit = input.checked;
            saveSettingsNow();
            setChatBall(input.checked);
            paintMenu();
        });
        const row = h('label', { class: 'sx-dock-item sx-dock-item-sep sx-dock-switch' }, icon('chat', 18), h('span', { text: sxT("CFvqYNCA68x9XELOl24") }), h('span', { class: 'sx-switch' }, input, h('span')));
        const problem = on ? rabbitProblem() : '';
        return [row, problem ? h('p', { class: 'sx-dock-note', text: (sxT("sfw7ovImz8KlDVsW_dhT0JlfLJ0KOb2-ery") + String(problem)) }) : null];
    }
    function paintMenu() {
        menu.replaceChildren(...rabbitRow().filter(Boolean));
        menu.prepend(...MODES.map(([key, label]) => {
            const item = h('button', { type: 'button', class: 'sx-dock-item', attrs: { role: 'menuitemradio', 'aria-checked': String(key === prefs.mode) } }, icon(`dock-${key}`, 18), h('span', { text: label }), key === prefs.mode ? icon('check', 16) : null);
            item.addEventListener('click', () => { prefs.mode = key; save(); dialog.dataset.dock = key; toggleMenu(false); });
            return item;
        }));
    }
    function toggleMenu(force) {
        const next = typeof force === 'boolean' ? force : menu.hidden;
        if (next)
            paintMenu();
        menu.hidden = !next;
        modeButton.setAttribute('aria-expanded', String(next));
    }
    dock.addEventListener('click', event => { if (!menu.hidden && !menu.contains(event.target) && !modeButton.contains(event.target))
        toggleMenu(false); });
    let drag = null;
    bar.addEventListener('pointerdown', event => {
        if (event.button !== 0 || event.target.closest('button, .sx-dock-menu') || prefs.mode === 'full')
            return;
        if (prefs.mode === 'split' && window.innerWidth >= 900)
            return;
        drag = { box: dialog.getBoundingClientRect() };
        bar.setPointerCapture?.(event.pointerId);
    });
    bar.addEventListener('pointermove', event => {
        if (!drag)
            return;
        const { box } = drag;
        prefs.h = Math.min(MAX_H, Math.max(MIN_H, (box.bottom - event.clientY) / box.height));
        dialog.style.setProperty('--sx-dock-h', `${(prefs.h * 100).toFixed(1)}%`);
    });
    const endDrag = () => { if (drag) {
        drag = null;
        save();
    } };
    bar.addEventListener('pointerup', endDrag);
    bar.addEventListener('pointercancel', endDrag);
    function watchWhileClosed() {
        if (!modules)
            return;
        let busyBefore = false;
        const check = () => {
            const busy = modules.session.getAssistant().status === 'thinking' || modules.discuss.getDiscuss().status === 'thinking';
            if (busy)
                fab.setDot('busy');
            else if (busyBefore)
                fab.setDot('news');
            busyBefore = busy;
        };
        watchers = [modules.session.watchAssistant(check), modules.discuss.watchDiscuss(check)];
        check();
    }
    function unwatch() {
        for (const stop of watchers)
            stop();
        watchers = [];
    }
    async function open({ room, quote, quiz } = {}) {
        unwatch();
        fab.setDot('');
        fab.show(false);
        dialog.dataset.dock = prefs.mode;
        if (!modules) {
            const [session, discuss] = await Promise.all([import("./session.js?v=0.22.0"), import("./discuss.js?v=0.22.0")]);
            modules = { session, discuss };
        }
        const viewingResult = window.innerWidth < 900 && shell.dataset.view === 'stage' && !modules.discuss.cannotDiscuss();
        const next = quote ? 'discuss' : room || (viewingResult ? 'discuss' : prefs.room);
        await showRoom(next);
        if (quote && rooms.discuss) {
            rooms.discuss.setQuote(quote);
            rooms.discuss.focus();
        }
        if (quiz && next === 'chat' && rooms.chat)
            await rooms.chat.quiz(quiz);
    }
    function close() {
        if (dialog.dataset.dock === 'closed')
            return;
        toggleMenu(false);
        dialog.dataset.dock = 'closed';
        for (const room of Object.values(rooms))
            room.dispose?.();
        rooms = {};
        content.replaceChildren();
        fab.show(true);
        watchWhileClosed();
    }
    return {
        open,
        close,
        isOpen: () => dialog.dataset.dock !== 'closed',
        dispose() { unwatch(); for (const room of Object.values(rooms))
            room.dispose?.(); rooms = {}; },
    };
}
