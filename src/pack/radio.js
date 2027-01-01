import { sxT } from "../textTable.js?v=0.80.1";
import { L as h, P as replace, O as icon } from "./idle.js?v=0.80.1";
import { a as applyTheme } from "./ball.js?v=0.80.1";
import { M as viewW, O as lift, ad as watchBall, y as rabbitPeek, h as readUi, z as clamp, w as writeUi, ae as openWindow, af as bar, J as viewH, L as topEdge, N as modalOpen, ag as hideBall, B as rabbitState, ah as setBallMusic } from "./boot.js?v=0.80.1";
import { r as readSong } from "./store3.js?v=0.80.1";
import { i as songLines, j as getTiming, b as askOthers } from "./timing.js?v=0.80.1";
import { aC as getTrack, at as watchTrack, aD as syncTo, aE as watchTaps, au as isOn } from "./panel.js?v=0.80.1";
import { t as tracks, w as whereNow, v as versionName } from "./playlist.js?v=0.80.1";
import "./chat.js?v=0.80.1";
const LINGER = 1.2;
function followSong(beats, onBeat) {
    let timer = 0;
    let last = '';
    function look() {
        clearTimeout(timer);
        const clock = getTrack()?.clock;
        if (!clock)
            return;
        const now = clock.at() + 0.05;
        let at = -1;
        while (at + 1 < beats.length && beats[at + 1].start <= now)
            at += 1;
        const over = at >= 0 ? beats[at].end + LINGER : 0;
        const running = clock.running();
        const sung = at >= 0 && running && now < over;
        const mark = `${at}${sung}`;
        if (mark !== last) {
            last = mark;
            onBeat(at, sung);
        }
        if (!running || document.hidden)
            return;
        const next = Math.min(sung ? over : Infinity, beats[at + 1]?.start ?? (clock.length() || Infinity));
        if (next < Infinity)
            timer = setTimeout(look, Math.max(60, (next - now) * 1000 + 20));
    }
    const unwatch = watchTrack(look);
    document.addEventListener('visibilitychange', look);
    look();
    return () => { clearTimeout(timer); unwatch(); document.removeEventListener('visibilitychange', look); };
}
const SIZE = 12.5;
const GAP = 3.5;
const HIGH = 38;
const NS$1 = 'http://www.w3.org/2000/svg';
let ruler = null;
function widthOf(text) {
    ruler ||= document.createElement('canvas').getContext('2d');
    ruler.font = `600 ${SIZE}px "Noto Serif CJK SC", "Noto Serif SC", "Songti SC", serif`;
    return ruler.measureText(text).width + [...text].length * GAP;
}
const most = () => Math.min(236, viewW() - 110);
function splitBeat(beat, room = most()) {
    if (widthOf(beat.text) <= room)
        return [beat];
    const chars = [...beat.text];
    const half = chars.length / 2;
    let cut = Math.ceil(half);
    chars.forEach((char, i) => {
        if (new RegExp(sxT("tCdvjgYbQng4mPGLvQBFYIkQgm-mRU48RXGL-OXhG5Efx7JhpHv"), "").test(char) && Math.abs(i + 1 - half) < Math.min(Math.abs(cut - half) || half * 0.6, half * 0.6))
            cut = i + 1;
    });
    if (cut <= 0 || cut >= chars.length)
        return [beat];
    const middle = beat.start + (beat.end - beat.start) * cut / chars.length;
    return [{ ...beat, text: chars.slice(0, cut).join('').trim(), end: middle }, { ...beat, text: chars.slice(cut).join('').trim(), start: middle }].filter(item => item.text).flatMap(item => splitBeat(item, room));
}
const wave = (width, y) => `M2 ${y + 4}C${width * 0.16} ${y - 10} ${width * 0.31} ${y - 10} ${width * 0.46} ${y}C${width * 0.61} ${y + 10} ${width * 0.76} ${y + 10} ${width - 2} ${y - 2}`;
function createSinger() {
    const node = h('div', { class: 'sx-root sx-fm-sing', hidden: true, attrs: { 'aria-hidden': 'true' } });
    document.body.append(node);
    applyTheme(node);
    lift(node);
    let count = 0;
    let width = 0;
    function place() {
        if (node.hidden)
            return;
        const ball = document.querySelector('.sx-chat-ball')?.getBoundingClientRect();
        if (!ball?.width) {
            node.style.visibility = 'hidden';
            return;
        }
        node.style.visibility = '';
        const left = ball.left - width - 2 >= 4 || ball.left > viewW() - ball.right ? Math.max(4, ball.left - width - 2) : Math.min(viewW() - width - 4, ball.right + 2);
        node.style.left = `${Math.round(left)}px`;
        node.style.top = `${Math.round(Math.max(2, ball.bottom - HIGH - 4))}px`;
    }
    const unwatch = watchBall(place);
    return {
        sing(text) {
            node.hidden = !text;
            if (!text)
                return;
            width = Math.ceil(Math.max(70, widthOf(text) + 14));
            const svg = document.createElementNS(NS$1, 'svg');
            for (const [key, value] of Object.entries({ viewBox: `0 0 ${width} ${HIGH}`, width, height: HIGH }))
                svg.setAttribute(key, value);
            const id = `sx-fm-tune-${count += 1}`;
            svg.innerHTML = `<path id="${id}" d="${wave(width, 17)}" fill="none"/><path class="sx-fm-tune" d="${wave(width, 23)}"/><text><textPath href="#${id}" startOffset="5"></textPath></text>`;
            svg.querySelector('textPath').textContent = text;
            node.replaceChildren(svg);
            place();
        },
        dispose() { unwatch(); node.remove(); },
    };
}
const WIDTH = 208;
const REST = 172;
const HEAD = 66;
const NS = 'http://www.w3.org/2000/svg';
function pic(width, height, inner, name = '') {
    const node = document.createElementNS(NS, 'svg');
    for (const [key, value] of Object.entries({ width, height, viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true', ...(name ? { class: name } : {}) }))
        node.setAttribute(key, value);
    node.innerHTML = inner;
    return node;
}
function slip(x, bottom, full, back) {
    const d = full
        ? `M${x} 131V107q0-8 8-8h40q8 0 8 8V131H182q8 0 8 8V${bottom}H10V139q0-8 8-8H${x}Z`
        : `M${x} ${bottom}V107q0-8 8-8h40q8 0 8 8V${bottom}Z`;
    return `<path class="sx-fm-slip" d="${d}"/>${back ? `<path class="sx-fm-shade" d="${d}"/>` : ''}`;
}
const paw = x => `<path class="sx-fm-foot" d="M${x - 7.5} 0C${x - 8.5}-6.500 ${x + 8.5}-6.500 ${x + 7.5} 0C${x + 8.3} 8.600 ${x - 8.3} 8.600 ${x - 7.5} 0Z"/>`;
const foot = (x, side, height) => `<g transform="translate(${x} ${height - 18.6}) rotate(${side * 7})"><path class="sx-fm-foot" d="M-27 3C-28-9-15-16.500 0-16.500C15-16.500 28-9 27 3C26 13 14 16.500 0 16.500C-14 16.500-26 13-27 3Z"/><path class="sx-fm-toe" d="M-7-15.800v5.500M7-15.800v5.500"/></g>`
    + `<g class="sx-fm-pad" transform="translate(${x} ${height - 15.6}) scale(${side} 1)"><path d="M-7-5.700Q-7-7.500-5.400-6.500L4-1.200Q5.600 0 4 1.200L-5.400 6.500Q-7 7.500-7 5.700Z"/><rect x="6" y="-7" width="3.200" height="14" rx="1.600"/></g>`;
function backArt(height, listOpen) {
    const B = height - 5;
    const lip = height - 43;
    const shape = `M27 1.200C70 .4 130 .4 173 1.200C190 1.400 198.400 10 198.600 27C199.400 60 199.600 ${B - 60} 199 ${B - 28}C198.400 ${B - 8} 189 ${B} 170 ${B}C130 ${B + 1} 70 ${B + 1} 30 ${B}C11 ${B} 1.600 ${B - 8} 1.200 ${B - 28}C.6 ${B - 60} .8 60 1.400 27C1.800 10 10 1.400 27 1.200Z`;
    return pic(WIDTH, height, `<path class="sx-fm-shell" d="${shape}"/>${slip(10, lip + 8, false, listOpen)}${slip(67, lip + 8, listOpen, false)}`
        + '<path class="sx-fm-cord" d="M129-9C137 7 150-14 168-11C197-8 205 12 205 40V104Q205 114 199 114"/>', 'sx-fm-art sx-fm-part');
}
function frontArt(height) {
    const B = height - 5;
    const lip = height - 43;
    return pic(WIDTH, height, `<path class="sx-fm-gap" d="M8 ${lip - 1.5}C52 ${lip + 3} 148 ${lip + 3} 192 ${lip - 1.5}"/>`
        + `<path class="sx-fm-shell" d="M1.200 ${lip - 1}C50 ${lip + 5} 150 ${lip + 5} 199 ${lip - 1}L199 ${B - 28}C198.400 ${B - 8} 189 ${B} 170 ${B}C130 ${B + 1} 70 ${B + 1} 30 ${B}C11 ${B} 1.600 ${B - 8} 1.200 ${B - 28}Z"/>`
        + `<circle class="sx-fm-jack" cx="187" cy="114" r="6"/><rect class="sx-fm-plug" x="185" y="111.500" width="16" height="5" rx="2.500"/>${paw(86)}${paw(114)}${foot(45, -1, height)}${foot(155, 1, height)}`, 'sx-fm-art sx-fm-front sx-fm-part');
}
const bunny = () => rabbitPeek({ size: 84, music: 'plain' });
const talk = () => pic(38, 30, '<path d="M18 2.200C28.400 1.600 35.600 6.600 35.800 13.800C35.900 17 34.800 19.600 32.800 21.600C33.400 24.600 35.400 27.400 38.200 29.200C33.800 29.600 29.800 28.300 27 25.400C24.300 26.200 21.300 26.400 18.200 26.200C8.800 25.700 2.200 21.200 2.100 14C2 6.800 8.400 2.700 18 2.200Z"/><g><circle cx="11.400" cy="14.400" r="2"/><circle cx="19" cy="14.100" r="2"/><circle cx="26.600" cy="14.400" r="2"/></g>', 'sx-fm-talk');
const tuck = () => pic(10, 7, '<path d="M1.200 1.400L5 5.400L8.800 1.400"/>', 'sx-fm-tuck');
const EDGE = 'M17 4.600C62 3.600 128 5 171 4.200C179 4.200 183.600 8.500 183.800 16C184.300 37 183.200 56 183.900 72C184 80 179.500 83.800 171 83.700C128 84.500 64 83 18 84C9 84 4.400 80.500 4.300 72C3.700 52 4.700 35 4.200 16C4.300 8.800 8.500 4.700 17 4.600';
const EDGE_EAR = 'M17 4.600C62 3.600 128 5 171 4.200C179 4.200 183.600 8.500 183.800 16C184.200 32 183.500 50 183.600 66M166 83.900C118 84.300 62 83.100 18 84C9 84 4.400 80.500 4.300 72C3.700 52 4.700 35 4.200 16C4.300 8.800 8.500 4.700 17 4.600';
const edge = () => pic(188, 88, `<path class="sx-fm-edge" d="${EDGE}"/>`, 'sx-fm-over');
const earEdge = () => pic(188, 88, `<path class="sx-fm-edge" d="${EDGE_EAR}"/><path class="sx-fm-edge sx-fm-flat" d="M183.600 66C183.800 78 180.500 84 166 83.900"/>`
    + '<g class="sx-fm-ear"><path class="sx-fm-under" d="M188 68L168 88H188Z"/><path class="sx-fm-under2" d="M188 68L168 88H188Z"/><path class="sx-fm-fold" d="M187.400 68.800C182 73.300 173.200 82 168.700 87.300C168.900 82.800 169.500 78.300 170.500 74C171 71.900 172 70.900 174 70.500C178.400 69.600 183 69 187.400 68.800Z"/></g>', 'sx-fm-over');
const disc = () => pic(46, 46, '<path class="sx-fm-blob" d="M22 3.200C33.500 2.400 42.500 10 42.800 22C43 34 34.500 42.600 23 42.800C11.500 43 3.200 35 3 23.500C2.800 12 10.800 4 22 3.200Z"/><path class="sx-fm-ico sx-fm-ico-pause" d="M17 16.500L17.300 29.600M28.800 16.300L28.600 29.700"/><path class="sx-fm-ico sx-fm-ico-play" d="M18.200 15.200C22.500 17.200 27.500 20 31.200 22.900C27.600 26 22.800 28.800 18.300 30.800C17.800 26 17.800 20 18.200 15.200Z"/>');
const WAY = 'M65 52.500C78 51 92 53.600 108 52.200C124 50.900 140 53.400 173 51.900';
const way = () => pic(188, 88, `<path class="sx-fm-todo" d="${WAY}"/><path class="sx-fm-gone" d="${WAY}"/><g class="sx-fm-me"><path d="M-3.200-4.800C-5.600-10-5.400-14.600-2.900-14.800C-.6-14.900-.4-10-.8-5.800M1.200-5.800C1-10 1.800-14.400 4-14.100C6.300-13.700 5.500-9 3.600-4.700"/><path d="M-7.200 .8C-7.400-3.900-4-6.200 .1-6.200C4.200-6.200 7.300-3.800 7.200 .8C7.100 4.500 4 5.700 0 5.700C-4 5.700-7.100 4.500-7.200 .8Z"/><circle class="sx-fm-eye" cx="-2.700" cy="0" r="1.100"/><circle class="sx-fm-eye" cx="2.700" cy="0" r="1.100"/></g>`, 'sx-fm-over sx-fm-way');
const clock = seconds => { const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0; return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`; };
const TIPS = { off: sxT("KqOBCuxYQvzGL1hZDJB4XFY4kHn3-EjOI58"), wait: sxT("r88CYGF0ucEEUctN7iVcb4"), none: sxT("oJfKASHYPvvEL50lh_jpIJ5ffQC_OsFXOM8"), bad: sxT("8v42t6c3CzCaSntnydirLN6pmv4") };
const STILL = 4000;
function words(lines, { times = null, tip = '' } = {}) {
    let touched = 0;
    let now = -1;
    const rows = lines.map((line, at) => h(times ? 'button' : 'p', { ...(times ? { type: 'button', on: { click: () => { touched = 0; syncTo(times[at][0]); } } } : {}), class: `sx-fm-line${line.gap ? ' sx-fm-gap2' : ''}`, text: line.text }));
    const roll = h('div', { class: 'sx-fm-roll', dataset: { live: String(!!times) }, attrs: { tabindex: '0', 'aria-label': sxT("lkK1Dw") } }, tip ? h('p', { class: 'sx-fm-tip', text: tip }) : null, rows.length ? rows : h('p', { class: 'sx-fm-line', text: sxT("k62_Z7GLPgwf7R6shmG") }));
    const mark = () => { roll.dataset.end = String(roll.scrollTop + roll.clientHeight > roll.scrollHeight - 4); };
    roll.addEventListener('scroll', mark, { passive: true });
    for (const type of ['pointerdown', 'wheel', 'touchmove'])
        roll.addEventListener(type, () => { touched = performance.now(); }, { passive: true });
    return {
        nodes: [roll, earEdge()], ready: mark, dispose() { },
        line(at) {
            if (!times || at === now)
                return;
            rows[now]?.removeAttribute('aria-current');
            now = at;
            rows[at]?.setAttribute('aria-current', 'true');
            if (touched && performance.now() - touched < STILL)
                return;
            const row = rows[Math.max(0, at)];
            if (row)
                roll.scrollTo({ top: row.offsetTop - (roll.clientHeight - row.offsetHeight) / 2, behavior: 'smooth' });
        },
    };
}
function player(audio, title) {
    const key = h('button', { type: 'button', class: 'sx-fm-play', on: { click: () => {
                if (audio.paused || audio.ended)
                    audio.play().catch(() => { });
                else
                    audio.pause();
            } } }, disc());
    const line = way();
    const gone = line.querySelector('.sx-fm-gone');
    const me = line.querySelector('.sx-fm-me');
    const seek = h('input', { type: 'range', class: 'sx-fm-seek', attrs: { min: 0, max: 1000, step: 1, 'aria-label': sxT("dpsiMNLpKAk") } });
    const now = h('span', { class: 'sx-fm-time' });
    const total = h('span', { class: 'sx-fm-time sx-fm-total' });
    let dragging = false;
    let long = 0;
    const length = () => (Number.isFinite(audio.duration) ? audio.duration : 0);
    const draw = ratio => {
        long ||= gone.getTotalLength();
        const at = gone.getPointAtLength(long * ratio);
        gone.setAttribute('stroke-dasharray', `${long * ratio} 999`);
        me.setAttribute('transform', `translate(${at.x} ${at.y})`);
        now.textContent = clock(length() * ratio);
        total.textContent = length() ? clock(length()) : '--:--';
    };
    const paint = () => {
        if (dragging)
            return;
        const ratio = length() ? Math.min(1, audio.currentTime / length()) : 0;
        seek.value = String(Math.round(ratio * 1000));
        draw(ratio);
    };
    const state = () => { const on = !audio.paused && !audio.ended; key.dataset.on = String(on); key.setAttribute('aria-label', on ? sxT("98PW4I") : sxT("-GB4zy")); };
    seek.addEventListener('input', () => { dragging = true; draw(Number(seek.value) / 1000); });
    seek.addEventListener('change', () => {
        dragging = false;
        if (length())
            audio.currentTime = length() * Number(seek.value) / 1000;
        paint();
    });
    const heard = [...['timeupdate', 'durationchange', 'seeked'].map(type => [type, paint]), ...['play', 'pause', 'ended'].map(type => [type, state])];
    for (const [type, fn] of heard)
        audio.addEventListener(type, fn);
    return {
        nodes: [edge(), h('b', { class: 'sx-fm-name', text: title }), key, line, seek, now, total],
        ready() { paint(); state(); },
        dispose() {
            for (const [type, fn] of heard)
                audio.removeEventListener(type, fn);
        },
    };
}
function createScreen() {
    const face = h('div', { class: 'sx-fm-face sx-fm-part' });
    const nodes = [h('i', { class: 'sx-fm-sheet sx-fm-part' }), h('i', { class: 'sx-fm-stamp sx-fm-part' }), face];
    let side = null;
    return {
        nodes,
        show({ track, lines, times = null, state = '' }) {
            side?.dispose();
            const audio = track.embed ? null : track.node.querySelector('audio');
            side = lines ? words(lines, { times, tip: times || !track.embed ? '' : TIPS[state] || '' }) : audio ? player(audio, track.title) : { nodes: [edge()], ready() { }, dispose() { } };
            face.dataset.side = lines ? 'words' : audio ? 'own' : 'suno';
            replace(face, side.nodes);
            side.ready();
        },
        line(at) { side?.line?.(at); },
        dispose() { side?.dispose(); side = null; },
    };
}
const FAR = 6;
const FINGER = 14;
const SEAT = 26;
const HOLD = '.sx-fm-roll, .sx-fm-list, .sx-fm-seek, .sx-fm-play';
function loadSpot() {
    const saved = readUi('radio');
    const ok = value => Number.isFinite(value) && value >= 0 && value <= 1;
    return ok(saved?.x) && ok(saved?.up) ? { x: saved.x, up: saved.up } : null;
}
function dragRadio(node, { room, drop }) {
    let start = null;
    let moved = false;
    const down = event => {
        moved = false;
        if (event.button !== 0 || event.target.closest(HOLD))
            return;
        const box = node.getBoundingClientRect();
        start = { far: event.pointerType === 'mouse' ? FAR : FINGER, x: event.clientX, y: event.clientY, left: box.left, foot: box.bottom };
        follow(true);
    };
    const move = event => {
        if (!start)
            return;
        const [dx, dy] = [event.clientX - start.x, event.clientY - start.y];
        if (!moved && Math.hypot(dx, dy) < start.far)
            return;
        if (!moved) {
            moved = true;
            node.dataset.drag = '';
            try {
                node.setPointerCapture(event.pointerId);
            }
            catch { }
        }
        const area = room();
        start.to = { left: clamp(start.left + dx, area.left, area.right), foot: clamp(start.foot + dy, area.top, area.floor) };
        node.style.left = `${Math.round(start.to.left)}px`;
        node.style.bottom = `${Math.round(window.innerHeight - start.to.foot)}px`;
    };
    const end = () => {
        const to = start?.to;
        start = null;
        follow(false);
        delete node.dataset.drag;
        if (!to)
            return;
        const area = room();
        const spot = { x: (to.left - area.left) / Math.max(1, area.right - area.left), up: area.floor - to.foot < SEAT ? 0 : (area.floor - to.foot) / Math.max(1, area.floor - area.top) };
        const kept = { x: Number(clamp(spot.x, 0, 1).toFixed(4)), up: Number(clamp(spot.up, 0, 1).toFixed(4)) };
        writeUi('radio', kept, { now: true });
        drop(kept);
    };
    const click = event => {
        if (moved) {
            moved = false;
            event.preventDefault();
            event.stopPropagation();
        }
    };
    function follow(on) {
        const method = on ? 'addEventListener' : 'removeEventListener';
        for (const [type, fn] of [['pointermove', move], ['pointerup', end], ['pointercancel', end]])
            document[method](type, fn, true);
    }
    node.addEventListener('pointerdown', down);
    node.addEventListener('click', click, true);
    return () => { follow(false); node.removeEventListener('pointerdown', down); node.removeEventListener('click', click, true); };
}
const TALL = 348;
const SHORT = 222;
const tall = rows => Math.min(TALL, 184 + rows * 39);
function startRadio(dialog, { onStop, onSong, play }) {
    let out = false;
    let listOpen = false;
    let wordsOpen = false;
    let busy = false;
    let alive = true;
    let middle = null;
    let spot = loadSpot();
    const screen = createScreen();
    const key = (name, onClick, { text = '', label = '' } = {}) => h('button', { type: 'button', class: `sx-fm-key sx-fm-part sx-fm-${name}`, attrs: { 'aria-label': label || null }, on: { click: onClick } }, text ? h('span', { text }) : null);
    const rabbit = key('bunny', () => { fold(); openWindow(); }, { label: sxT("3W9Uf4VKYMYO-I") });
    rabbit.append(talk(), bunny());
    const wordsKey = key('words', () => { wordsOpen = !wordsOpen; paintScreen(); }, { text: sxT("lkK1Dw") });
    const listKey = key('songs', () => { listOpen = !listOpen; paintList(); }, { text: sxT("lk1H4w") });
    listKey.append(tuck());
    const list = h('div', { class: 'sx-fm-list sx-fm-part', hidden: true });
    const back = h('div', { class: 'sx-fm-back sx-fm-part' });
    const front = h('div', { class: 'sx-fm-cover sx-fm-part' });
    const parts = [back, ...screen.nodes, list, front, rabbit, wordsKey, listKey, key('off', onStop, { text: sxT("HAB9Z6Bi") }),
        key('prev', () => step(-1), { label: sxT("e5BQEUzz") }), key('next', () => step(1), { label: sxT("e-BQEUzz") })];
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
        strip.querySelector('b').textContent = track.title;
    }
    let height = 0;
    const room = () => { const floor = bar()?.top ?? viewH() - 12; return { left: 4, right: Math.max(4, viewW() - WIDTH - 4), top: Math.min(floor, topEdge() + HEAD + REST), floor }; };
    function place() {
        if (!out)
            return;
        const area = room();
        let floor = area.floor - (spot ? spot.up * (area.floor - area.top) : 0);
        const next = listOpen ? Math.round(clamp(area.floor - topEdge() - HEAD - 4, SHORT, tall(list.childElementCount))) : REST;
        floor = Math.min(area.floor, Math.max(floor, topEdge() + HEAD + next));
        if (next !== height || back.dataset.list !== String(listOpen)) {
            height = next;
            back.dataset.list = String(listOpen);
            dialog.style.setProperty('--sx-fm-h', `${height}px`);
            replace(back, backArt(height, listOpen));
            replace(front, frontArt(height));
        }
        dialog.style.bottom = `${Math.max(0, Math.round(viewH() - floor))}px`;
        dialog.style.left = `${Math.round(spot ? area.left + spot.x * (area.right - area.left) : clamp((middle ?? viewW()) - WIDTH / 2, 10, viewW() - WIDTH - 10))}px`;
    }
    let turn = 0;
    let song = null;
    let timing = { state: '' };
    let unfollow = null;
    let sung = '';
    const singer = createSinger();
    const sing = () => singer.sing(out ? '' : sung);
    const linesNow = () => timing.text?.map(text => ({ text })) || songLines(song?.lyrics);
    function paintScreen() {
        const track = getTrack();
        if (!track)
            return;
        wordsKey.setAttribute('aria-pressed', String(wordsOpen));
        screen.show({ track, lines: wordsOpen ? linesNow() : null, times: timing.lines, state: timing.state });
        screen.line(at);
    }
    let at = -1;
    async function load() {
        const track = getTrack();
        const mine = turn += 1;
        const old = () => !alive || mine !== turn;
        unfollow?.();
        [unfollow, song, timing, at, sung] = [null, null, { state: track?.embed ? 'wait' : '' }, -1, ''];
        sing();
        if (!track)
            return;
        const found = await readSong(track.id).catch(() => null);
        if (old())
            return;
        song = found;
        paintScreen();
        if (!track.embed || !song)
            return;
        const asked = getTiming(track.id, track.url);
        askOthers(track.id, track.url);
        const got = await asked;
        if (old())
            return;
        timing = got;
        if (wordsOpen)
            paintScreen();
        if (!got.lines)
            return;
        track.clock.setLength(got.length);
        const beats = linesNow().flatMap((line, i) => splitBeat({ line: i, text: line.text, start: got.lines[i][0], end: got.lines[i][1] }));
        unfollow = followSong(beats, (beat, on) => { at = beats[beat]?.line ?? -1; sung = on ? beats[beat].text : ''; screen.line(at); sing(); });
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
        const ball = document.querySelector('.sx-chat-ball')?.getBoundingClientRect();
        middle = ball?.width ? ball.left + ball.width / 2 : null;
        hideBall(true);
        top();
        dialog.inert = false;
        delete dialog.dataset.fold;
        strip.hidden = true;
        listen(true);
        place();
        watchTaps(true);
        sing();
        hint();
        if (['off', 'bad'].includes(timing.state))
            load();
    }
    function hint() {
        if (!getTrack()?.embed || isOn() || readUi('sunoTold'))
            return;
        try {
            globalThis.toastr?.info?.(sxT("LCcbisCzx9hxuc2aHo4mGwTtvsbjeacBIVMuxGLMUYwTm4"), sxT("wHEst4"));
        }
        catch { }
        writeUi('sunoTold', true);
    }
    function fold() {
        if (!out)
            return;
        if (!isOn()) {
            onStop();
            return;
        }
        out = false;
        listen(false);
        listOpen = false;
        paintList();
        dialog.dataset.fold = '';
        dialog.inert = true;
        hideBall(false);
        showStrip();
        watchTaps(false);
        sing();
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
        replace(list, all.map((item, at) => h('button', { type: 'button', attrs: { 'aria-current': at === now ? 'true' : null }, on: { click: () => (at === now ? onSong() : go(item)) } }, h('b', { text: item.title }), item.of > 1 ? h('small', { text: versionName(item.at) }) : null, at === now ? h('em', { text: sxT("yFiDVqLM") }) : null)));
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
    paintScreen();
    load();
    watchTaps(false);
    document.body.append(strip);
    applyTheme(strip);
    applyTheme(document.querySelector('.sx-chat-ball'));
    lift(strip);
    setBallMusic(unfold);
    showStrip();
    const undrag = dragRadio(dialog, { room, drop: next => { spot = next; place(); } });
    let shown = getTrack();
    const unwatch = watchTrack(track => {
        if (!alive)
            return;
        if (track?.ended) {
            setTimeout(onStop, 0);
            return;
        }
        mark();
        if (track !== shown) {
            shown = track;
            if (track?.embed)
                wordsOpen = false;
            paintScreen();
            load();
            if (!out)
                watchTaps(false);
        }
    });
    return {
        unfold,
        dispose() {
            if (!alive)
                return;
            alive = false;
            unwatch();
            unfollow?.();
            singer.dispose();
            watchTaps(true);
            screen.dispose();
            undrag();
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
            dialog.style.removeProperty('--sx-fm-h');
        },
    };
}
export { startRadio };
