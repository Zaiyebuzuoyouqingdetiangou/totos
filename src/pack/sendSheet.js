import { sxT } from "../textTable.js?v=0.86.0";
import { N as h, X as copyText, T as replace, S as icon } from "./idle.js?v=0.86.0";
import { d as openSheet, z as tapTwice } from "./ball.js?v=0.86.0";
import { w as writeUi, h as readUi } from "./boot.js?v=0.86.0";
import { k as pendingLogin, u as unlink, m as credits, n as beginLogin, o as finishLogin, q as linkState } from "./timing.js?v=0.86.0";
import { g as genderOf, a as aboutOf, p as plainWords, s as sendSong } from "./view5.js?v=0.86.0";
import "./chat.js?v=0.86.0";
import "./store3.js?v=0.86.0";
import "./backends.js?v=0.86.0";
import "./store.js?v=0.86.0";
import "./material.js?v=0.86.0";
import "./panel.js?v=0.86.0";
import "./cost.js?v=0.86.0";
const CREATE = 'https://suno.com/create';
const copied = new Map();
function vocalHint(song) {
    if (song.voice === 'duet')
        return [sxT("YDs8KoEDRNB3oXgTs3pPM6f5mt6kTlyMhCfFM_XSnYS7RBx_FxhAzE05")];
    if (!genderOf(song))
        return [sxT("eSfpBw6HrMvXQiqF1WVsCOnw1CuAef8t80tJJ4NDzPaeHI")];
    return [sxT("SZyrfRGzOwGUEhVJbPhe7C_g"), h('b', { text: song.vocalGender === 'male' ? 'Male' : 'Female' }), (sxT("T67") + String(genderOf(song)) + sxT("Tz7"))];
}
function sunoItems(song) {
    const vocals = [song.vocalPrompt, song.vocalDescription].filter(Boolean);
    return [
        { key: 'lyrics', name: sxT("lkK1Dw"), field: 'Lyrics', text: song.lyrics },
        { key: 'style', name: sxT("k8ry2I"), field: 'Styles', text: song.stylePrompt },
        { key: 'exclude', name: sxT("HAvtvzsW"), field: 'Exclude', text: song.excludePrompt },
        { key: 'vocal', name: sxT("ei3BTI"), field: 'Vocal Gender', text: vocals[0] || '', vocals, hint: vocals.length ? vocalHint(song) : null },
        { key: 'title', name: sxT("lk21qI"), field: 'Title', text: song.title },
    ].filter(item => item.text);
}
function wholeSong(song) {
    const part = (label, text) => (text ? `${label}\n${text}` : '');
    return [part(sxT("lk21qI"), song.title), aboutOf({ name: song.owner.name, focus: song.focus, other: song.other }), part(sxT("ei3BTI"), [genderOf(song), song.vocalDescription, song.vocalPrompt].filter(Boolean).join('\n')), part(sxT("k8ry2I"), [song.styleDescription, song.stylePrompt].filter(Boolean).join('\n')), part(sxT("HAvtvzsW"), song.excludePrompt), part(sxT("lkK1Dw"), song.lyrics)].filter(Boolean).join('\n\n');
}
function copyView(song) {
    const items = sunoItems(song);
    const done = copied.get(song.id) || new Set();
    copied.set(song.id, done);
    const host = h('div', { class: 'sx-suno' });
    const note = h('p', { class: 'sx-note sx-suno-tip', text: sxT("UoO2yZ0o3c6DzGEDUn-z3osKY3p1By2RPKLrmoy-GQMRxEkcXA78FuBgg7Shl1HecLzvQK48NLjk5NQNu48"), attrs: { role: 'status', 'aria-live': 'polite' } });
    const next = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
    let whole = false;
    const waiting = () => items.find(item => !done.has(item.key));
    async function copy(key, text) {
        if (!await copyText(text)) {
            note.textContent = sxT("VSc6M1uPAIx8Pyo1ruTQ8ruc4vNJVz88xZ-0P2JY9apPzLwnd8v");
            note.dataset.kind = 'error';
            host.dataset.full = '';
            return;
        }
        note.textContent = ("" + String(items.find(item => item.key === key)?.name || sxT("JkQG2y")) + sxT("pOQr-9Y2lACBqw"));
        note.dataset.kind = '';
        if (key)
            done.add(key);
        else
            whole = true;
        paint();
    }
    next.addEventListener('click', () => {
        const item = waiting();
        if (item)
            copy(item.key, item.text);
        else {
            done.clear();
            note.textContent = sxT("ERmCYs8HCgOIzp66hmG");
            paint();
        }
    });
    function paint() {
        const ahead = waiting();
        next.textContent = ahead ? (sxT("PHSQ44") + String(done.size ? sxT("Phd9nm3uurU") : '') + String(ahead.name)) : sxT("AX1OS6P3wxj0vJtnO6BSxS6p8Ty");
        replace(host, items.map(item => {
            const ok = done.has(item.key);
            const button = h('button', { type: 'button', class: 'sx-suno-copy', attrs: { 'aria-label': (sxT("PHSQ44") + String(item.name)) }, on: { click: () => copy(item.key, item.text) } }, ok ? sxT("a_TrksBs") : [icon('copy', 16), sxT("PHSQ44")]);
            return h('div', { class: 'sx-suno-item', dataset: { state: ok ? 'done' : item === ahead ? 'next' : '', key: item.key } }, h('span', { class: 'sx-suno-mark', attrs: { 'aria-hidden': 'true' } }, ok ? icon('check', 14) : null), h('div', { class: 'sx-suno-text' }, h('div', { class: 'sx-suno-head' }, h('b', { text: item.name }), h('small', { text: item.field }), item.vocals ? (ok ? h('span', { class: 'sx-suno-ok', text: sxT("a_TrksBs") }) : null) : button), item.vocals ? [h('p', null, item.hint), item.vocals.map(text => h('button', { type: 'button', class: 'sx-suno-line', attrs: { 'aria-label': (sxT("HBo_SmUH") + String(text)) }, on: { click: () => copy(item.key, text) } }, h('span', { text }), icon('copy', 16)))]
                : h('p', { text: item.text })));
        }), h('button', { type: 'button', class: 'sx-song-link', on: { click: () => copy('', wholeSong(song)) } }, icon(whole ? 'check' : 'copy', 16), whole ? sxT("qebLHDdkKYSc16oA") : sxT("a4Y4pu8MQarysEeXDq7")));
    }
    paint();
    return [note, host, h('div', { class: 'sx-suno-foot sx-row-btns' }, h('a', { class: 'sx-btn', href: CREATE, target: '_blank', rel: 'noopener noreferrer', text: sxT("i17GNfFSOqvbuhxz4gG") }), next)];
}
const NOTES = {
    off: sxT("NJMtb4rVQUbLe-hrMnrGG15Lqpy9CVa7caxjjO_NeY5Yvh8_Ih9nYTa13rI"),
    ready: sxT("qKRq8p9aZPgS9UOwz7ttMt9FrQ-la21A8-w2qEYqE6dWQaGQnVd20ZHMvEVbi1vySETE4E9kePPOS50QJ-aY2Bus"),
    auto: sxT("Mo4zG8DIa2sz9IQWAF6gpIhmrf9xWejqa2sCUmBIg72jYLWvHb6PdKJqTBk8MkTu436-JmBD9eCfGDewr31Mu2Zu02Qd3YbUAyNxvs_i6Mc6rhaINS4HCxT9QJl96wGikMZ70WaYh0OCpxmvkDJaTnp06psvp1lXAGmB-Rq14oXB6I"),
    paste: sxT("rE0FSnJqIAir5Tq_EUAfC4U6Kb9cHFFgJn3z7Md7x2kmAw9I1szsWrOmWbYuW8kP3ph5yGwdvn43fgUPIhGcAsQjWCPuD49Mv8CQPoWeHfwIRPu_0ww1t-NUTpo59gIeRKKOGlhOjaHJ5HR9CLBtQbRTpQjZX0Ovj1PZmczr4FqmgJ3K"),
    on: sxT("9SyNS5cKx9pVqHM3USe0pDHYcRseWWyukDeBNAn7SqAn0ZiR2XlfUy"),
};
function rowsOf(song) {
    const brief = { vocal: genderOf(song) || song.vocalDescription || song.vocalPrompt, lyrics: song.lyrics.split('\n').find(line => line.trim() && !new RegExp(sxT("gS24ftoVHYNZcULLGpDsSxG8L7f"), "").test(line)) || song.lyrics };
    return sunoItems(song).map(item => h('div', { class: 'sx-send-row' }, h('b', { text: item.name }), h('span', { text: brief[item.key] || item.text })));
}
function openSunoSheet(song, { onSend } = {}) {
    let line = null;
    openSheet(sxT("uYIrfRGzOwGUEhVJbP8tviAv"), close => {
        const host = h('div', { class: 'sx-send' });
        let state = 'loading';
        let problem = '';
        let left = null;
        const paste = h('input', { type: 'text', class: 'sx-field', placeholder: sxT("XzSYpufm8G-9Xkd2Yom"), attrs: { 'aria-label': sxT("dtjyZa6J9pnodS6qU44TPe5y"), autocomplete: 'off', spellcheck: 'false', inputmode: 'url' } });
        const button = (text, onClick, { main = true, disabled = false } = {}) => h('button', { type: 'button', class: `sx-btn${main ? ' sx-btn-primary' : ''}`, text, disabled, on: { click: onClick } });
        const away = (text, href, main, onClick) => h('a', { class: `sx-btn${main ? ' sx-btn-primary' : ''}`, href, target: '_blank', rel: 'noopener noreferrer', text, on: onClick ? { click: onClick } : {} });
        const turn = copy => { writeUi('sunoCopy', copy); paint(); };
        function paint() {
            if (readUi('sunoCopy')) {
                replace(host, h('button', { type: 'button', class: 'sx-song-link', on: { click: () => turn(false) } }, icon('back', 16), sxT("S4aoR1kZPxiVJI")), copyView(song));
                return;
            }
            const login = pendingLogin();
            const busy = state === 'loading' || state === 'busy';
            const asked = state === 'waiting';
            const note = h('p', { class: 'sx-note', text: problem || (asked ? NOTES[login?.auto ? 'auto' : 'paste'] : NOTES[state] || ''), dataset: { kind: problem ? 'error' : '' }, attrs: { role: 'status', 'aria-live': 'polite' } });
            const off = h('button', { type: 'button', class: 'sx-song-link', text: sxT("-GN_Xw") });
            off.addEventListener('click', () => {
                if (tapTwice(off, sxT("FwNOqufmzgRfRguGhoa")))
                    go(async () => { await unlink(); left = null; return 'off'; });
            });
            replace(host, rowsOf(song), state === 'on' ? h('div', { class: 'sx-send-on' }, h('span', { text: left === null ? sxT("hFsPd2GzUS1JR5J2BZ6Cry") : (sxT("R1f7eTL0tkEhbS8U8swfIvUqt95Pt3uW") + String(left) + sxT("v_CPQI")) }), off) : null, note, asked ? h('div', { class: 'sx-song-paste' }, paste, button(sxT("qzZQ1GFh"), back)) : null, h('button', { type: 'button', class: 'sx-send-copy', disabled: busy, on: { click: () => turn(true) } }, sxT("077KiDdkKYk3s_0o"), icon('right', 18)), h('div', { class: 'sx-suno-foot sx-row-btns' }, state === 'on' ? button(sxT("GTm1SI_7"), send)
                : login && (state === 'ready' || asked) ? [away(sxT("i17GNfFSOqvbuhxz4gG"), 'https://suno.com', false), away(sxT("uYIrfRGzOwGUEhVJbP8GrZHk"), login.url, true, wait)]
                    : button(busy ? sxT("lkS9nVbkOQ4") : sxT("pF2zrfFSOqvbuhxz4gG"), connect, { disabled: busy })));
        }
        async function go(work) {
            const before = state;
            problem = '';
            state = 'busy';
            paint();
            try {
                state = await work();
            }
            catch (error) {
                problem = plainWords(error);
                state = error?.kind === 'gone' ? 'off' : before;
            }
            paint();
            if (state === 'on' && left === null)
                count();
        }
        async function count() {
            try {
                left = await credits();
            }
            catch (error) {
                if (error?.kind === 'gone') {
                    state = 'off';
                    problem = error.message;
                }
            }
            if (state !== 'busy')
                paint();
        }
        const connect = () => go(async () => {
            try {
                await beginLogin();
                return 'ready';
            }
            catch (error) {
                if (error?.kind === 'blocked')
                    throw Object.assign(error, { message: ("" + String(error.message) + sxT("oN0ro5ScW1be7W19RRVz2jC3DcAMqSf_uvzS-iY6bna")) });
                throw error;
            }
        });
        const finish = text => go(async () => { await finishLogin(text); paste.value = ''; line?.close(); line = null; return 'on'; });
        const back = () => finish(paste.value);
        function wait() {
            state = 'waiting';
            problem = '';
            setTimeout(paint, 0);
            if (!pendingLogin()?.auto || line || typeof BroadcastChannel !== 'function')
                return;
            line = new BroadcastChannel('totos-suno-back');
            line.addEventListener('message', event => {
                if (state === 'waiting')
                    finish(event.data);
            });
        }
        function send() { close(); onSend?.(); sendSong(song.id); }
        paint();
        linkState().then(now => { state = { on: 'on', login: 'waiting', off: 'off' }[now]; }, () => { state = 'off'; }).then(() => {
            if (state === 'waiting')
                wait();
            else
                paint();
            if (state === 'on')
                count();
        });
        return [host];
    }, { className: 'sx-suno-sheet', onClose: () => line?.close() });
}
export { openSunoSheet };
