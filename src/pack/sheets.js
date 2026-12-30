import { sxT } from "../textTable.js?v=0.72.0";
import { L as h, P as replace, e as errorText, S as growing, T as autoGrow } from "./idle.js?v=0.72.0";
import { o as openSheet, x as fillList, t as tapTwice } from "./panel.js?v=0.72.0";
import { r as requestHeaders, e as getSettings } from "./boot.js?v=0.72.0";
import { a as backendStatus, b as backendName } from "./backends.js?v=0.72.0";
import { l as listSongs, i as isAbout, a as aboutOf, d as deleteSong, r as readSong, p as patchSong, b as dropAudio, u as uploadAudio, c as drawCover } from "./view5.js?v=0.72.0";
import "./chat.js?v=0.72.0";
import "./ball.js?v=0.72.0";
import "./store.js?v=0.72.0";
const SONG_ID = /^\/(?:song|embed)\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/i;
const SUNO = /^(?:(?:www|app)\.)?suno\.(?:com|ai)$/i;
const AUDIO_FILE = /\.(?:mp3|m4a|aac|wav|ogg|opus|flac|webm|mp4)$/i;
function addressOf(value) {
    const found = String(value || '').trim().match(new RegExp(sxT("G46E93mdqFVVFw8xgw8XQNiEyrgdKWO6UaM5Ybgia61Y-7kPbd84dH76wF8aBwlI_Ww"), "i"))?.[0] || (/^(?:www\.)?suno\.com\//i.test(String(value || '').trim()) ? `https://${String(value).trim()}` : '');
    let url;
    try {
        url = new URL(found);
    }
    catch {
        throw new Error(sxT("78Mr4mdpjZszmfuP40b674Ac-r0oKIn6yaMvYwHim7KStxpfZtX2mOJBcSx0FMDPmKw"));
    }
    if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname))
        throw new Error(sxT("B12xCEK3hUs5GAM2SDAtdhXRSjo5rTwk-DHiJgU3"));
    return url;
}
function readSunoPage(html) {
    const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
    const meta = name => (doc.querySelector(`meta[property="${name}"], meta[name="${name}"]`)?.getAttribute('content') || '').replace(/\s+/g, ' ').trim();
    const heading = (doc.querySelector('title')?.textContent || '').replace(/\s+/g, ' ').replace(/\s*\|\s*Suno\s*$/i, '').trim();
    const credit = heading.match(/^(.*\S)\s+by\s+(.+)$/);
    const id = [meta('og:url'), doc.querySelector('link[rel="canonical"]')?.getAttribute('href') || ''].map(link => {
        try {
            return SONG_ID.exec(new URL(link).pathname)?.[1] || '';
        }
        catch {
            return '';
        }
    }).find(Boolean) || '';
    let cover = '';
    try {
        const url = new URL(meta('og:image'));
        if (url.protocol === 'https:' && /(?:^|\.)suno\.(?:ai|com)$/i.test(url.hostname))
            cover = url.href;
    }
    catch { }
    const title = meta('og:title').replace(/\s*\|\s*Suno\s*$/i, '');
    return { id: id.toLowerCase(), title: (credit && (!title || title === heading) ? credit[1] : title || heading).slice(0, 120), artist: (credit?.[2] || '').slice(0, 80), cover };
}
async function visit(url, signal) {
    const response = await fetch('/api/search/visit', { method: 'POST', headers: { ...requestHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify({ url, html: false }), signal });
    if (!response.ok)
        throw new Error((sxT("K3H5ElOcA11x2bbw9NXKWy") + String(response.status) + sxT("sRWU8I")));
    return readSunoPage(await response.text());
}
async function readSongLink(value, signal) {
    const url = addressOf(value);
    if (!SUNO.test(url.hostname)) {
        if (!AUDIO_FILE.test(url.pathname))
            throw new Error(sxT("FHrp3GYv_P9heCiHxJWZoZwwwDNHedWWFfvFme9ODw5LnaSXAVCBajnNKJ3uc4iRUKzHh9Kyjjbui_WVoeuFTrOia0zhL1Zc"));
        return { urls: [url.href], source: url.href, name: '', artist: '', cover: '' };
    }
    let id = SONG_ID.exec(url.pathname)?.[1]?.toLowerCase() || '';
    let page = null;
    if (!id) {
        if (!/^\/s\/[A-Za-z0-9_-]{4,40}\/?$/.test(url.pathname))
            throw new Error(sxT("-r5GGHOMiN9RBAayA8DTLk4YTGj_8Jr3Oe8_lyIECS1oPn89m7M1-zxOB_Fd4CTJGeFYzwbPt82340-7"));
        try {
            page = await visit(url.href, signal);
        }
        catch (error) {
            if (signal?.aborted)
                throw error;
        }
        id = page?.id || '';
        if (!id)
            throw new Error(sxT("fjEv0HFEZ6MopGk5oG4TDDQzPTdRKxCm1I1DEPNnqpQ7eHULejk8tl04Mg0_zGXZn3Qb7ktEYSUddK-kfqJgO-KM4evlHD69DWJUsoo7-9qIbH3EGqAZNYjB65ihyp2NhiItNdmrzYEb8MYw"));
    }
    const source = `https://suno.com/song/${id}`;
    if (!page) {
        const own = new AbortController();
        const timer = setTimeout(() => own.abort(), 8000);
        const stop = () => own.abort();
        signal?.addEventListener('abort', stop, { once: true });
        page = await visit(source, own.signal).catch(() => null);
        clearTimeout(timer);
        signal?.removeEventListener('abort', stop);
    }
    return { urls: [`https://cdn1.suno.ai/${id}.mp4`, `https://cdn1.suno.ai/${id}.mp3`], source, name: page?.title || '', artist: page?.artist || '', cover: page?.cover || '' };
}
async function playable(urls, signal) {
    let maybe = '';
    for (const url of urls) {
        const heard = await probe(url, signal);
        if (heard === true)
            return url;
        if (heard === null)
            maybe ||= url;
    }
    if (maybe)
        return maybe;
    throw new Error(sxT("deod4-fPnMhg3pkQb3JGYveRpIuxlskLRPKWuhE3DUg422a7d7G6gtBhizmLRa0Gzx4wQ21UsTDa1wtF0R7XPLTQfkehqhnlcJPy5BRPXjLwIzYpwZ1sfIIQdIfCV6c7vB0_PvdQpBA7IgZjAaHxG3kQacImUI"));
}
function probe(url, signal) {
    return new Promise((resolve, reject) => {
        const audio = new Audio();
        audio.preload = 'metadata';
        const finish = (ok, error) => {
            clearTimeout(timer);
            signal?.removeEventListener('abort', stop);
            audio.onloadedmetadata = null;
            audio.onerror = null;
            audio.removeAttribute('src');
            audio.load();
            if (error)
                reject(error);
            else
                resolve(ok);
        };
        const stop = () => finish(false, new DOMException(sxT("xZCkP4"), 'AbortError'));
        const timer = setTimeout(() => finish(null), 10000);
        signal?.addEventListener('abort', stop, { once: true });
        audio.onloadedmetadata = () => finish(true);
        audio.onerror = () => finish(false);
        audio.src = url;
        audio.load();
    });
}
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
                const before = (await readSong(song.id))?.audio;
                const next = await patchSong(song.id, { audio: made });
                if (before && before.url !== made?.url)
                    await dropAudio(before);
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
        const add = () => work(sxT("L1I4Qna81n1Dkti0ojG"), async (signal) => {
            const found = await readSongLink(link.value, signal);
            return { kind: 'link', url: await playable(found.urls, signal), source: found.source, name: found.name, cover: found.cover };
        });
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
                        await playable([url], signal);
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
