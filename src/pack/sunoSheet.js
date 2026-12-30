import { sxT } from "../textTable.js?v=0.72.3";
import { L as h, U as copyText, P as replace, O as icon } from "./idle.js?v=0.72.3";
import { o as openSheet } from "./panel.js?v=0.72.3";
import { g as genderOf, a as aboutOf } from "./view5.js?v=0.72.3";
import "./boot.js?v=0.72.3";
import "./chat.js?v=0.72.3";
import "./ball.js?v=0.72.3";
import "./backends.js?v=0.72.3";
import "./store.js?v=0.72.3";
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
function openSunoSheet(song) {
    const items = sunoItems(song);
    const done = copied.get(song.id) || new Set();
    copied.set(song.id, done);
    openSheet(sxT("uYIrfRGzOwGUEhVJbP8tviAv"), () => {
        const host = h('div', { class: 'sx-suno' });
        const note = h('p', { class: 'sx-note sx-suno-tip', text: sxT("UoO2yZ0o3c6DzGEDUn-z3osKY3p1By2RPKLrmoy-GQMRxEkcXA78FuBgg7Shl1HecLzvQK48NLjk5NQNu48"), attrs: { role: 'status', 'aria-live': 'polite' } });
        const next = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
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
            }), h('button', { type: 'button', class: 'sx-song-link', on: { click: () => copy('', wholeSong(song)) } }, icon('copy', 16), sxT("a4Y4pu8MQarysEeXDq7")));
        }
        paint();
        const link = h('button', { type: 'button', class: 'sx-song-link', on: { click: async () => (await import("./sheet14.js?v=0.72.3")).openLinkSheet() } }, icon('link', 16), sxT("HO0tLdD_5DId3hyuQP4oqrKEvk20zy"));
        return [note, link, host, h('div', { class: 'sx-suno-foot sx-row-btns' }, h('a', { class: 'sx-btn', href: CREATE, target: '_blank', rel: 'noopener noreferrer', text: sxT("i17GNfFSOqvbuhxz4gG") }), next)];
    }, { className: 'sx-suno-sheet' });
}
export { openSunoSheet, sunoItems, wholeSong };
