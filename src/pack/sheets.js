import { sxT } from "../textTable.js?v=0.84.0";
import { N as h, T as replace, e as errorText, V as growing, W as autoGrow } from "./idle.js?v=0.84.0";
import { d as openSheet, U as fillList, z as tapTwice } from "./ball.js?v=0.84.0";
import { e as getSettings } from "./boot.js?v=0.84.0";
import { a as backendStatus, b as backendName } from "./backends.js?v=0.84.0";
import { i as isAbout, a as aboutOf, d as drawCover } from "./view5.js?v=0.84.0";
import { l as listSongs, d as deleteSong, r as readSong, p as patchSong, a as dropAudio, u as uploadAudio } from "./store3.js?v=0.84.0";
import { r as readSongLink, p as playable } from "./timing.js?v=0.84.0";
import "./chat.js?v=0.84.0";
import "./store.js?v=0.84.0";
import "./material.js?v=0.84.0";
import "./panel.js?v=0.84.0";
import "./cost.js?v=0.84.0";
const day = at => { const date = new Date(at); return ("" + String(date.getMonth() + 1) + sxT("Ta9") + String(date.getDate()) + sxT("p7f")); };
async function openSongList({ who, current, onPick, onDeleted }) {
    let list = await listSongs();
    openSheet(sxT("lk1H4w"), close => {
        const host = h('div', { class: 'sx-song-list' });
        const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        function paint() {
            const mine = list.filter(item => isAbout(item, who));
            const shown = [...mine, ...list.filter(item => !mine.includes(item))];
            replace(host);
            if (!shown.length) {
                host.append(h('p', { class: 'sx-note', text: sxT("vvooIXhv3FQBqw") }));
                return;
            }
            fillList(host, shown, item => {
                const open = h('button', { type: 'button', class: 'sx-song-item', attrs: { 'aria-current': item.key === current ? 'true' : null }, on: { click: () => { close(); onPick(item.key); } } }, h('b', { text: item.title }), h('small', { text: `${aboutOf(item)} · ${day(item.at)}` }));
                const remove = h('button', { type: 'button', class: 'sx-song-del', text: sxT("vZliK4"), attrs: { 'aria-label': (sxT("Iu5fYjg9") + String(item.title) + sxT("Xqk")) } });
                remove.addEventListener('click', async () => {
                    if (!tapTwice(remove, sxT("0Sw60lpkwUf")))
                        return;
                    remove.disabled = true;
                    try {
                        await deleteSong(item.key);
                        list = list.filter(other => other.key !== item.key);
                        onDeleted(item.key);
                        paint();
                    }
                    catch (error) {
                        note.textContent = errorText(error);
                        remove.disabled = false;
                    }
                });
                return h('div', { class: 'sx-song-line' }, open, remove);
            });
        }
        paint();
        return [host, note];
    });
}
function openAudioSheet(song, onDone) {
    let own = null;
    openSheet(song.audio ? sxT("yEpZYfLS") : sxT("VvhzutHQ-EkI8w"), close => {
        const link = h('input', { type: 'url', class: 'sx-field', placeholder: sxT("ED8rfRGzOwGUEhVJbPiFEaH7"), attrs: { 'aria-label': sxT("ijz668bSuqz4uoOJ2q9"), autocomplete: 'off', spellcheck: 'false', inputmode: 'url' } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("gERxzMT1") });
        const file = h('input', { type: 'file', accept: 'audio/*,video/mp4,.mp3,.m4a,.wav,.ogg,.flac,.mp4', hidden: true });
        const pick = h('button', { type: 'button', class: 'sx-btn', text: sxT("k6-4uSk1l61Suy"), on: { click: () => file.click() } });
        const drop = song.audio ? h('button', { type: 'button', class: 'sx-song-link', text: sxT("zODn5XYjGgWxZ9FbS1w") }) : null;
        const note = h('p', { class: 'sx-note', text: sxT("dZaYIASRPyTAgEfi8WWq46vmaML4KvJd9XRYJn0ZKanh-5rrPxAfUy"), attrs: { role: 'status', 'aria-live': 'polite' } });
        const say = (text, bad = false) => { note.textContent = text; note.dataset.kind = bad ? 'error' : ''; };
        async function work(text, make) {
            if (own)
                return;
            own = new AbortController();
            for (const button of [go, pick, drop])
                if (button)
                    button.disabled = true;
            say(text);
            let made = null;
            try {
                made = await make(own.signal);
                const { audio: before, versions } = await readSong(song.id) || {};
                const next = await patchSong(song.id, { audio: made, versions: null });
                for (const old of [before, ...(versions || [])])
                    if (old && old.url !== made?.url)
                        await dropAudio(old);
                close();
                onDone(next);
            }
            catch (error) {
                if (made)
                    await dropAudio(made);
                if (own?.signal.aborted)
                    return;
                say(errorText(error), true);
                for (const button of [go, pick, drop])
                    if (button)
                        button.disabled = false;
            }
            finally {
                own = null;
            }
        }
        const add = () => work(sxT("L1I4Qna81n1Dkti0ojG"), signal => readSongLink(link.value, signal));
        go.addEventListener('click', add);
        link.addEventListener('keydown', event => {
            if (event.key === 'Enter' && !event.isComposing) {
                event.preventDefault();
                add();
            }
        });
        file.addEventListener('change', () => {
            const chosen = file.files?.[0];
            file.value = '';
            if (chosen)
                work(sxT("L1I4QHvR1ty2SrKaojG"), async (signal) => {
                    const url = await uploadAudio(song.id, chosen);
                    const audio = { kind: 'file', url, source: '', name: chosen.name.slice(0, 80), cover: '' };
                    try {
                        await playable(url, signal);
                    }
                    catch {
                        await dropAudio(audio);
                        throw new Error(sxT("81eOoPf4U85jK8sU8xYcVnyuWLWY4kG43PLeMgU3"));
                    }
                    return audio;
                });
        });
        drop?.addEventListener('click', () => {
            if (tapTwice(drop, sxT("FwNOqufmzgRfRWL-pq9")))
                work(sxT("W24hdUXtaEGerw"), async () => null);
        });
        return [h('div', { class: 'sx-song-paste' }, link, go), pick, file, note, drop];
    }, { onClose: () => own?.abort() });
}
function openCoverSheet(song, { onDone, onStart }) {
    openSheet(song.image ? sxT("yEStpx6X") : sxT("0fWtpx6X"), close => {
        const { backend, format } = getSettings().image;
        const status = backendStatus(backend);
        const tagsOnly = format === 'nai45-tags';
        const nl = h('textarea', { class: 'sx-field', rows: 4, value: song.cover?.nl || '', attrs: { 'aria-label': sxT("ohLWGLkuVSt3Ubf_") } });
        const tags = h('textarea', { class: 'sx-field sx-av-tags', rows: 3, value: song.cover?.tags || '', attrs: { 'aria-label': sxT("6iW_xLku4Dp3Ubf_"), spellcheck: 'false', autocapitalize: 'off' } });
        for (const area of [nl, tags])
            area.addEventListener('input', () => growing(area));
        const note = h('p', { class: 'sx-note', text: status.ready ? (sxT("Nbf") + String(backendName(backend)) + sxT("QupvyB2C1aR1tz2zdeB5uDPmECbDG5Erdjy")) : status.text, dataset: { kind: status.ready ? '' : 'error' }, attrs: { role: 'status' } });
        const draw = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: song.image ? sxT("DDocgPpkw-U") : sxT("0fWQEVLY"), disabled: !status.ready });
        draw.addEventListener('click', () => {
            const cover = { nl: nl.value.trim(), tags: tags.value.trim() };
            if (!(tagsOnly ? cover.tags : cover.nl || cover.tags)) {
                note.textContent = sxT("Gqee-wxudTkBqw");
                note.dataset.kind = 'error';
                return;
            }
            close();
            onStart(drawCover(song.id, cover));
        });
        const drop = song.image ? h('button', { type: 'button', class: 'sx-song-link', text: song.audio?.cover ? sxT("L_vvBJS_DLIj3hmuhV4wFJz0OJuA3y") : sxT("pwL2JxZVdTSNuy") }) : null;
        drop?.addEventListener('click', async () => {
            drop.disabled = true;
            try {
                const next = await patchSong(song.id, { image: null });
                close();
                onDone(next);
            }
            catch (error) {
                note.textContent = errorText(error);
                note.dataset.kind = 'error';
                drop.disabled = false;
            }
        });
        requestAnimationFrame(() => { autoGrow(nl); autoGrow(tags); });
        return [tagsOnly ? null : h('label', { class: 'sx-av-label' }, h('span', { text: sxT("NtYCKw") }), nl), h('label', { class: 'sx-av-label' }, h('span', { text: sxT("rQ54Nw") }), tags), note, draw, drop];
    });
}
export { openAudioSheet, openCoverSheet, openSongList };
