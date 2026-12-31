import { sxT } from "../textTable.js?v=0.75.0";
import { L as h, O as icon, P as replace } from "./idle.js?v=0.75.0";
import { a as applyTheme } from "./ball.js?v=0.75.0";
import { ad as openWindow, y as rabbitPeek, ae as bar, M as viewW, J as viewH, N as modalOpen, af as hideBall, O as lift, B as rabbitState, ag as setBallMusic } from "./boot.js?v=0.75.0";
import { l as listSongs, r as readSong, a as aboutOf } from "./labels.js?v=0.75.0";
import { aB as getTrack, aC as watchTrack } from "./panel.js?v=0.75.0";
import "./chat.js?v=0.75.0";
const counted = new Map();
const NUMBERS = sxT("yutw5dZpluOmvcAPWzA3OV60OqI");
const versionName = at => (sxT("Yba") + String(NUMBERS[at] || at + 1) + sxT("oby"));
async function tracks() {
    const out = [];
    for (const item of await listSongs()) {
        let of = item.tracks;
        if (typeof of !== 'number') {
            if (!counted.has(item.key)) {
                const song = await readSong(item.key).catch(() => null);
                counted.set(item.key, song?.versions?.length || (song?.audio ? 1 : 0));
            }
            of = counted.get(item.key);
        }
        for (let at = 0; at < of; at += 1)
            out.push({ id: item.key, title: item.title, at, of, item });
    }
    return out;
}
async function whereNow(list, { id, url }) {
    const song = await readSong(id).catch(() => null);
    const at = Math.max(0, (song?.versions || []).findIndex(audio => audio.url === url));
    return list.findIndex(item => item.id === id && item.at === at);
}
const NS = 'http://www.w3.org/2000/svg';
function wire() {
    const svg = document.createElementNS(NS, 'svg');
    for (const [key, value] of Object.entries({ viewBox: '0 0 100 44', width: 100, height: 44, class: 'sx-fm-wire', fill: 'none', 'aria-hidden': 'true' }))
        svg.setAttribute(key, value);
    svg.innerHTML = '<path d="M1 25C27 29 25 1 49 5C73 9 61 39 81 39" stroke-width="2.4" stroke-linecap="round"/><rect x="80" y="34" width="12" height="9.500" rx="2.500" stroke-width="1.600"/>';
    return svg;
}
function startRadio(dialog, { onStop, onSong, play }) {
    let out = false;
    let listOpen = false;
    let busy = false;
    let alive = true;
    const key = (name, label, onClick, more = '') => h('button', { type: 'button', class: `sx-fm-key${more}`, on: { click: onClick } }, h('span', null, icon(name, 22)), h('small', { text: label }));
    const rabbit = h('button', { type: 'button', class: 'sx-fm-rabbit', attrs: { 'aria-label': sxT("VE_PpLuB") }, on: { click: () => { fold(); openWindow(); } } }, rabbitPeek({ size: 52, music: 'plain' }), wire());
    const title = h('b', { class: 'sx-fm-title' });
    const list = h('div', { class: 'sx-fm-list', hidden: true });
    const listKey = key('songs', sxT("lk1H4w"), () => { listOpen = !listOpen; paintList(); }, ' sx-fm-warm');
    const keys = h('div', { class: 'sx-fm-keys' }, key('prev', sxT("e5BQEUzz"), () => step(-1)), key('next', sxT("e-BQEUzz"), () => step(1)), h('i', { attrs: { 'aria-hidden': 'true' } }), listKey, key('power', sxT("HAB9Z6Bi"), onStop));
    const parts = [rabbit, list, title, keys];
    for (const node of parts)
        node.classList.add('sx-fm-part');
    const strip = h('div', { class: 'sx-root sx-fm-strip', hidden: true }, h('button', { type: 'button', on: { click: () => unfold() } }, icon('music', 18), h('b')), h('button', { type: 'button', attrs: { 'aria-label': sxT("HAB9Z6Bi") }, on: { click: onStop } }, icon('close', 18)));
    function mark() {
        for (const node of dialog.querySelectorAll('[data-rd]'))
            delete node.dataset.rd;
        const track = getTrack();
        if (!track)
            return;
        track.node.dataset.rd = track.embed ? 'embed' : 'own';
        for (let node = track.node.parentElement; node && node !== dialog; node = node.parentElement)
            node.dataset.rd = 'way';
        title.textContent = track.title;
        title.hidden = track.embed;
        strip.querySelector('b').textContent = track.title;
    }
    function place() {
        if (!out)
            return;
        const box = bar();
        const wide = viewW() >= 600;
        dialog.style.bottom = `${Math.max(12, box ? Math.round(viewH() - box.top) + 14 : 72)}px`;
        dialog.style.left = wide ? `${Math.round(Math.max(10, Math.min(viewW() - 410, (box ? box.right : viewW()) - 410)))}px` : '10px';
    }
    const outside = event => {
        if (!dialog.contains(event.target))
            fold();
    };
    const onKey = event => {
        if (event.key === 'Escape') {
            event.stopPropagation();
            fold();
        }
    };
    function listen(on) {
        const method = on ? 'addEventListener' : 'removeEventListener';
        document[method]('pointerdown', outside, true);
        document[method]('keydown', onKey, true);
        window[method]('resize', place);
    }
    function unfold() {
        if (out || !alive || modalOpen())
            return;
        out = true;
        hideBall(true);
        top();
        dialog.inert = false;
        delete dialog.dataset.fold;
        strip.hidden = true;
        listen(true);
        place();
    }
    function fold() {
        if (!out)
            return;
        out = false;
        listen(false);
        listOpen = false;
        paintList();
        dialog.dataset.fold = '';
        dialog.inert = true;
        hideBall(false);
        showStrip();
    }
    function top() {
        try {
            if (dialog.matches(':popover-open'))
                dialog.hidePopover();
        }
        catch { }
        lift(dialog);
    }
    function showStrip() { strip.hidden = out || rabbitState().wanted; }
    async function paintList() {
        list.hidden = !listOpen;
        listKey.setAttribute('aria-expanded', String(listOpen));
        if (!listOpen) {
            place();
            return;
        }
        const all = await tracks().catch(() => []);
        const now = await whereNow(all, getTrack() || {});
        if (!alive || !listOpen)
            return;
        replace(list, all.map((item, at) => h('button', { type: 'button', attrs: { 'aria-current': at === now ? 'true' : null }, on: { click: () => (at === now ? onSong() : go(item)) } }, at === now ? icon('music', 16) : null, h('b', { text: item.title }), h('small', { text: at === now ? sxT("efH7mnRc") : item.of > 1 ? versionName(item.at) : aboutOf(item.item) }))));
        list.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
        place();
    }
    async function go(item) {
        if (busy)
            return;
        busy = true;
        try {
            await play(item.id, item.at);
        }
        finally {
            busy = false;
        }
        if (alive && listOpen)
            paintList();
    }
    async function step(by) {
        const all = await tracks().catch(() => []);
        if (all.length < 2)
            return;
        const now = await whereNow(all, getTrack() || {});
        await go(all[(Math.max(0, now) + by + all.length) % all.length]);
    }
    dialog.append(...parts);
    dialog.classList.add('sx-fm');
    dialog.dataset.fold = '';
    dialog.inert = true;
    lift(dialog);
    mark();
    document.body.append(strip);
    applyTheme(strip);
    applyTheme(document.querySelector('.sx-chat-ball'));
    lift(strip);
    setBallMusic(unfold);
    showStrip();
    const unwatch = watchTrack(track => {
        if (!alive)
            return;
        if (track?.ended) {
            setTimeout(onStop, 0);
            return;
        }
        mark();
    });
    return {
        dispose() {
            if (!alive)
                return;
            alive = false;
            unwatch();
            listen(false);
            setBallMusic(null);
            hideBall(false);
            strip.remove();
            for (const node of parts)
                node.remove();
            for (const node of dialog.querySelectorAll('[data-rd]'))
                delete node.dataset.rd;
            try {
                if (dialog.matches(':popover-open'))
                    dialog.hidePopover();
            }
            catch { }
            dialog.removeAttribute('popover');
            dialog.classList.remove('sx-fm');
            delete dialog.dataset.fold;
            dialog.inert = false;
            dialog.style.left = '';
            dialog.style.bottom = '';
        },
    };
}
export { startRadio };
