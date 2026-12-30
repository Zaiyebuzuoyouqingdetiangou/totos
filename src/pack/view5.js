import { sxT } from "../textTable.js?v=0.72.1";
import { z as personaById, t as fieldValue, q as splitSections, r as readPersona, X as currentPersona, L as h, e as errorText, O as icon, P as replace, U as copyText, V as formatCount } from "./idle.js?v=0.72.1";
import { r as requestHeaders, h as readUi, w as writeUi, e as getSettings } from "./boot.js?v=0.72.1";
import { d as drawAvatar, b as backendName } from "./backends.js?v=0.72.1";
import { W as makeShelf, bF as rememberedVerse, k as getJob, Y as sendChat } from "./chat.js?v=0.72.1";
import { writtenTo, keyOf, keyOfName, keyForLore } from "./store.js?v=0.72.1";
import { an as loreText, ao as loreCandidates, o as openSheet, r as radioGroup, ap as pickLorePerson, ak as trackTask } from "./panel.js?v=0.72.1";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.72.1";
const MAX_SONGS = 200;
const songs = makeShelf('song', MAX_SONGS);
const listSongs = () => songs.list();
const readSong = id => songs.get(id);
const saveSong = song => songs.save(song.id, song, { at: song.at, title: song.title, name: song.owner.name, focus: song.focus, other: song.other, keys: song.owner.keys });
async function patchSong(id, change) {
    const song = await readSong(id);
    if (!song)
        throw new Error(sxT("prp9QIR0kfZm2xOE8VhZO4"));
    const next = { ...song, ...change };
    if (!await saveSong(next))
        throw new Error(sxT("6bCnUp4nsRZE13WuoL47fRJj5GSAPVLo"));
    return next;
}
const AUDIO_TYPES = /\.(mp3|m4a|aac|wav|ogg|opus|flac|webm|mp4)$/i;
const AUDIO_MOST = 60 * 1024 * 1024;
async function call(url, body) {
    return fetch(url, { method: 'POST', headers: { ...requestHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}
async function uploadAudio(id, file) {
    const ext = AUDIO_TYPES.exec(file?.name || '')?.[1]?.toLowerCase();
    if (!ext)
        throw new Error(sxT("E_0EXHpphNKKPhm3ZTbuwK806vAQuGFbCBbWqyA1fMJQPZZazrGxm2zJxL-B6J-TMRZ6FQQ-opUK4SaXo1tx6bU3Q8pvJ-WwWzf"));
    if (file.size > AUDIO_MOST)
        throw new Error(sxT("Vwt26CBZWKYXGByQYnXMeNmB0U1G2NUYsueXcbOVr9kGXTbFM_ZgfRWgLFhL0YYky8w-p4"));
    const data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || '').replace(/^[^,]*,/, ''));
        reader.onerror = () => reject(new Error(sxT("K3H5ECtXOoAx28zN7VhZO4")));
        reader.readAsDataURL(file);
    });
    if (!data)
        throw new Error(sxT("prZ8ECzGidYLklpb8aZZO4"));
    const name = `totos-songaudio-${id}-${Date.now().toString(36)}.${ext}`;
    const response = await call('/api/files/upload', { name, data });
    if (!response.ok)
        throw new Error((sxT("mS28hhjdGPj9XbG_") + String(response.status) + sxT("sRWU8I")));
    return `/user/files/${name}`;
}
async function dropAudio(audio) {
    if (audio?.kind !== 'file' || !audio.url.startsWith('/user/files/totos-songaudio-'))
        return;
    try {
        await call('/api/files/delete', { path: audio.url });
    }
    catch (error) {
        console.warn(sxT("M1fIUYAwr8EhbZv7BnjS6rt0lS2Bt-Zq"), error);
    }
}
async function deleteSong(id) {
    const song = await readSong(id).catch(() => null);
    if (!await songs.remove(id))
        throw new Error(sxT("8vXUk0ZaW9mlEqAPlRiBL4FXqVf"));
    await dropAudio(song?.audio);
}
const personaKey = id => `u:${id}`;
const plain = name => String(name || '').split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim();
const named = (text, user, char) => String(text || '').replace(/\{\{user\}\}/gi, user || sxT("SHyPzy")).replace(/\{\{char\}\}/gi, char || sxT("SHyPzy")).replace(/<user>/gi, user || sxT("SHyPzy")).replace(/<char>/gi, char || sxT("SHyPzy"));
const LEFT_OUT = new Set([sxT("VqYU-B5QkvXq-I"), 'NSFW']);
function resultWho(output, target) {
    if (!String(output || '').trim() || target === 'npc')
        return null;
    const side = target === 'char' ? 'char' : 'user';
    const written = side === 'user' ? writtenTo({ personaId: '' }, output, id => !!personaById(id)) : '';
    const name = plain(fieldValue(output, sxT("yYS1qI"))) || personaById(written)?.name || sxT("uXNWE__i");
    const kept = splitSections(output).filter(item => !LEFT_OUT.has(item.title)).map(item => (item.title ? (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)) : item.body)).join('\n\n');
    return { kind: 'result', name, label: sxT("B1L-W5vS41hKuy"), side, keys: [keyOf(output), ...(written ? [personaKey(written)] : [])],
        text: async (other) => (side === 'user' ? named(kept, name, other) : named(kept, other, name)) };
}
function personaWho({ id, name }, label = '') {
    const own = personaById(id)?.name || name || sxT("uXNWE__i");
    const verse = rememberedVerse(id);
    return { kind: 'persona', id, name: plain(own), label: label || sxT("QrrsHSny6nn8DdKN"), side: 'user', keys: [personaKey(id), ...(verse ? [keyOfName(plain(own), verse)] : [])], text: other => personaText(id, plain(own), other) };
}
async function personaText(id, name, other) {
    const persona = await readPersona(id);
    if (!persona)
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    const { readWholePersona } = await import("./panel.js?v=0.72.1").then(n => n.aG);
    const { description, moved } = await readWholePersona(persona);
    const text = [description, ...moved.filter(item => !LEFT_OUT.has(item.title)).map(item => (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)))].filter(Boolean).join('\n\n');
    return named(text, name, other);
}
async function currentWho() {
    const persona = await currentPersona();
    return persona ? personaWho(persona, sxT("7i-G8aSa6nn8DdKN")) : null;
}
const loreWho = item => ({ kind: 'lore', item, name: plain(item.name), label: item.card ? sxT("C1xSB1oP") : (sxT("4Y-GgqRkhn4") + String(item.book) + sxT("Xqk")), side: 'char', keys: [keyForLore(item)], text: async (other) => named(await loreText(item), other, plain(item.name)) });
async function defaultOther(who) {
    if (who.side === 'char')
        return currentWho();
    const { available, list } = await loreCandidates();
    const first = available ? list.find(item => item.card) || list.find(item => item.likely) : null;
    return first ? loreWho(first) : null;
}
const isAbout = (entry, who) => !!who && (entry.keys || []).some(key => who.keys.includes(key));
const LANGUAGES = Object.freeze([['zh', sxT("Ae9pzy")], ['ja', sxT("EGtxDw")], ['en', sxT("k0bxDw")], ['ko', sxT("_gqxDw")], ['custom', sxT("o1Kppv2r")]]);
const focusOptions = (who, other) => [
    { value: 'self', title: ("" + String(who) + sxT("_LJAXy")), sub: sxT("h5dteeNPxkPNfBevZBLbVqmdet77dXgieoErpI") },
    ...(other ? [{ value: 'other', title: ("" + String(who) + sxT("gCn7NzsW") + String(other)), sub: ("" + String(other) + sxT("Nl9") + String(who) + sxT("fJUvnm0PveNeD0Ln")) }, { value: 'both', title: ("" + String(who) + sxT("MlG") + String(other)), sub: sxT("PqmTBj7mlrDaZrSZpMw") }] : []),
];
const voiceOptions = (who, other) => [
    { value: 'solo', title: ("" + String(who) + sxT("5pLAqy")), sub: sxT("Up5skgOcG-Xp2opRlVhQQw") },
    ...(other ? [{ value: 'duet', title: sxT("14aJGGl3mdmE84"), sub: ("" + String(who) + sxT("MlG") + String(other) + sxT("bFKG4FG-rWzIzSj4lTU")) }] : []),
    { value: 'narrator', title: sxT("NoZKJh-68ACE84"), sub: sxT("UGPiZAisF5pX28qJGrj2BI") },
];
function aboutOf({ name, focus, other }) {
    if (focus === 'other' && other)
        return (sxT("0PU") + String(name) + sxT("gCn7NzsW") + String(other));
    return focus === 'both' && other ? (sxT("0PU") + String(name) + sxT("MlG") + String(other)) : (sxT("0PU") + String(name) + sxT("_LJAXy"));
}
const genderOf = song => ({ male: sxT("tttBTI"), female: sxT("8YpBTI") })[song.vocalGender] || '';
const coverOf = song => song.image?.path || song.image?.dataUrl || song.audio?.cover || '';
let draft = '';
const languageName = pref => (pref.language === 'custom' ? pref.customLanguage || sxT("o1Kppv2r") : LANGUAGES.find(([key]) => key === pref.language)?.[1] || sxT("Ae9pzy"));
function readPrefs() {
    const kept = readUi('song') || {};
    return {
        language: LANGUAGES.some(([key]) => key === kept.language) ? kept.language : 'zh', customLanguage: String(kept.customLanguage || '').slice(0, 40),
        voice: ['solo', 'duet', 'narrator'].includes(kept.voice) ? kept.voice : 'solo', focus: ['self', 'other', 'both'].includes(kept.focus) ? kept.focus : 'self',
    };
}
function effective(pref, other) {
    return { ...pref, focus: other ? pref.focus : 'self', voice: other || pref.voice !== 'duet' ? pref.voice : 'solo' };
}
function choose(title, options, current, onPick) {
    openSheet(title, close => [radioGroup(title, options, current, value => { close(); onPick(value); }).node]);
}
function chooseLanguage(pref, onPick) {
    openSheet(sxT("Lnpn8nBE8WG"), close => {
        const own = h('input', { type: 'text', class: 'sx-field', value: pref.customLanguage, maxLength: 40, placeholder: sxT("Sp7F-LJH6nH-y4Li"), attrs: { 'aria-label': sxT("Sp7F-LJH6nH-y4Li") } });
        const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk") });
        const box = h('div', { class: 'sx-song-own', hidden: pref.language !== 'custom' }, own, use);
        const done = () => {
            const name = own.value.trim();
            if (!name) {
                own.focus();
                return;
            }
            close();
            onPick({ language: 'custom', customLanguage: name });
        };
        use.addEventListener('click', done);
        own.addEventListener('keydown', event => {
            if (event.key === 'Enter' && !event.isComposing) {
                event.preventDefault();
                done();
            }
        });
        const group = radioGroup(sxT("Lnpn8nBE8WG"), LANGUAGES.map(([value, title]) => ({ value, title })), pref.language, value => {
            if (value === 'custom') {
                box.hidden = false;
                own.focus();
                return;
            }
            close();
            onPick({ language: value });
        }, { grid: true });
        return [group.node, box];
    });
}
function createForm({ onWho, onOther, onChange, say }) {
    const pref = readPrefs();
    const direction = h('textarea', { class: 'sx-field sx-song-want', rows: 4, maxLength: 1000, placeholder: sxT("nQX2Eiru9rAm2Jj_dgij54"), value: draft, attrs: { id: 'sx-song-want' }, on: { input: () => { draft = direction.value; } } });
    const rows = h('div', { class: 'sx-card sx-song-rows' });
    const node = h('div', { class: 'sx-song-form' }, rows, h('label', { class: 'sx-song-label', htmlFor: 'sx-song-want', text: sxT("1Hr1vfqZhfGVPkRZ_39y5w") }), direction);
    const keep = change => { Object.assign(pref, change); writeUi('song', { ...pref }); onChange(); };
    async function fromCard(onPick, current) {
        const found = await loreCandidates();
        if (!found.available) {
            say(found.reason.replace(sxT("SVLcgAn4DBk"), sxT("SVaEdAn4DBk")), 'error');
            return;
        }
        pickLorePerson({ list: found.list, current, onPick: item => onPick(loreWho(item)) });
    }
    async function pickWho(who) {
        try {
            const job = getJob();
            const now = await currentWho();
            const options = [resultWho(job.output, job.target), now, who?.kind === 'persona' && who.id !== now?.id ? personaWho({ id: who.id }) : null].filter(Boolean);
            openSheet(sxT("BBKOKjO8"), close => {
                const row = (title, sub, checked, onClick) => {
                    const button = h('button', { type: 'button', class: 'sx-radio', attrs: { role: 'radio', 'aria-checked': String(checked) } }, h('span', null, h('span', { text: title }), h('small', { text: sub })));
                    button.addEventListener('click', () => { close(); onClick(); });
                    return button;
                };
                const same = option => who?.kind === option.kind && (option.kind !== 'persona' || who.id === option.id);
                return [h('div', { class: 'sx-radio-group', attrs: { role: 'radiogroup', 'aria-label': sxT("BBKOKjO8") } }, options.map(option => row(option.name, option.label, same(option), () => onWho(option))), row(who?.kind === 'lore' ? who.name : sxT("6SJGuAn4DBk"), who?.kind === 'lore' ? ("" + String(who.label) + sxT("k_dof09zWlHad2EJrRbxYUln")) : sxT("0qqBdJoTCAAWbqxfqCYvhlCbs5KBsdnZwCzYHP1ZZdf"), who?.kind === 'lore', () => { fromCard(onWho, who?.item); }))];
            });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    function paint({ who, other, busy }) {
        const now = effective(pref, other);
        const focus = who ? focusOptions(who.name, other?.name) : [];
        const voice = who ? voiceOptions(who.name, other?.name) : [];
        const row = (label, value, sub, onClick) => h('button', { type: 'button', class: 'sx-song-row', disabled: busy, on: { click: onClick } }, h('span', { text: label }), h('b', null, value, sub ? h('small', { text: sub }) : null), icon('right', 16));
        const picked = (options, value) => options.find(option => option.value === value) || options[0];
        const partner = who && other && who.side === 'user' && (now.focus !== 'self' || now.voice === 'duet');
        replace(rows, row(sxT("BBKOKjO8"), who?.name || sxT("qpi9njOkDBk"), '', () => pickWho(who)), who ? row(sxT("BBKQEKDi"), picked(focus, now.focus).title, picked(focus, now.focus).sub, () => (focus.length > 1 ? choose(sxT("BBKQEKDi"), focus, now.focus, value => keep({ focus: value })) : say(sxT("pPAS6Y44Eifmo6-phGEZMllVOwRFRfQiqTVDDW6hMhQhkrzFMXz8fVoiQqTYA4")))) : null, partner ? row(sxT("gZB5VI"), other.name, '', () => { fromCard(onOther, other.item); }) : null, row(sxT("Lnpn8nBE8WG"), languageName(pref), '', () => chooseLanguage(pref, keep)), who ? row(sxT("GXPFV0oq"), picked(voice, now.voice).title, '', () => choose(sxT("GXPFV0oq"), voice, now.voice, value => keep(value === 'duet' && now.focus === 'self' ? { voice: value, focus: 'both' } : { voice: value }))) : null);
        direction.disabled = busy;
        if (direction.value !== draft)
            direction.value = draft;
    }
    return { node, paint, values: other => ({ ...effective(pref, other), direction: direction.value.trim() }), clear() { direction.value = ''; draft = ''; } };
}
const SECTION_TAG = /^(Intro|Verse(?:\s+\d+)?|(?:Pre[- ]|Post[- ]|Final )?Chorus(?:\s+\d+)?|Bridge(?:\s+\d+)?|Outro|Instrumental|Interlude|Break|Solo|Hook)(?:\s*[-–—:|,]\s*(.+))?$/i;
const DRESSED_TAG = /^((?:[A-Za-z]+\s+){1,3})(Intro|Outro|Interlude|Break|Solo|Bridge|Hook|Build|Drop)(?:\s*[-–—:|,]\s*(.+))?$/i;
const VOCAL_TAG = new RegExp(sxT("zYiFZfPN6klH29gB737m2aep1wvXe2W-tLz6JEDMC9ptQFbIxi8OVYmVF-z6h1g603HFP0rs3rbP_xj35FxRv6_Leo7LvBzB4L30gCr1sSkolaEDeomuoyrxewnpNxLVMyVlGbCk29ZzqxhAQiTFDgqSq_erAC5zOKGKxeq0QRDbrtzrm0OXAT6C7VAHkVMEA57_g_r6-qATzv4UUeJvuyOAACfjj2vu4xmCYL9a7Oxm0Wy_BSj2WN3gJTWr5LQmZY6wsq6zaKPou6SFEMglbaetyxn9G04skZaKEnFsOGAiBXkqYEBJtDHlpjDXj8ZU4zZUAIqpZFEBYax6CCKO-IOAf__yuUOyLjmsewt_hsM4WUNx6OT5lW1x07_zMXN0ASP0UBeR563XDE4U8tyyB4PHbjJJfdLkgJlYIqDHCZjuk2lo8lL71w9u_UttJjrr4wegEV8-O0r1pDymqrSC2aeNWXCvEB7QCjK0TtXcGYeDVIjxK3xeJM91sLYHHpKXo0-AW4xhvu7nPaFakIINnQrVnlYH5j_iFbOCJek2Xw84rh1Y4YfWHxHfYV-1tIdiUsXtuhCsBVVVaaqb2An9r4wd1guaidoE8j2SsfJmnS01vQYK_zgA43KvDw24VF9RWrtVMXW8zTvWiFeJJGJiV6ahQffyZcMoKCC-hZjNmABJ3rMZyqjTGDrRB5gtVvoqXVa5bZgSeruc1SyDSczdv3USi1sUlskkjv4xwdt3RrzLUrQVekcxkD41_ySBTn3afOgqX_cpSwYSc0eoQaABAIodszgkdZGFW_zfu1hEeIc2Cmc3fFGGnok_8VJieMBXQ1H5mQ5Q6GlJUhw-qI2E7zXHzJORK3HiPkEfOONNgREB7fUD4Em81Ma-py-afw"), "i");
const TAG_LINE = /^\s*\[([^\]\n]+)\]\s*$/;
function classifySongTag(value) {
    const tag = String(value ?? "").trim();
    if (/^End$/i.test(tag))
        return { kind: "end", section: tag, cue: "" };
    const section = tag.match(SECTION_TAG);
    if (section)
        return { kind: "section", section: section[1], cue: section[2] || "" };
    const dressed = tag.match(DRESSED_TAG);
    if (dressed)
        return { kind: "section", section: dressed[2], cue: [dressed[1].trim(), dressed[3] || ""].filter(Boolean).join(", ") };
    return VOCAL_TAG.test(tag) ? { kind: "vocal", section: "", cue: tag } : { kind: "other", section: tag, cue: "" };
}
function tidyLyrics(value) {
    const out = [];
    for (const raw of String(value ?? "").replace(/\r\n?/g, "\n").split("\n")) {
        const line = raw.replace(/[ \t]+$/, "");
        const tag = line.match(TAG_LINE);
        if (tag && classifySongTag(tag[1]).kind !== "vocal" && out.length && out.at(-1) !== "")
            out.push("");
        if (line === "" && (!out.length || out.at(-1) === ""))
            continue;
        out.push(line);
    }
    return out.join("\n").trim();
}
const sungLines = (lyrics) => String(lyrics ?? "").split("\n").map((line) => line.trim()).filter((line) => line && !TAG_LINE.test(line));
const LABELS = [[/^Final Chorus$/i, sxT("STyEdY-6FuF4lI")], [/^Pre[- ]Chorus/i, sxT("tolgSK05")], [/^Post[- ]Chorus/i, sxT("H_ggSK05")], [/^Chorus/i, sxT("cYl2Bw")], [/^Verse/i, sxT("NNg2Bw")], [/^Bridge/i, sxT("6GUYBw")], [/^Intro$/i, sxT("lHlKTy")], [/^Outro$/i, sxT("YhFBTI")], [/^Hook$/i, sxT("7xJBpHTP")]];
function lyricSections(lyrics) {
    const sections = [];
    let current = { title: "", lines: [] };
    const push = () => {
        if (current.lines.some((line) => line.trim()))
            sections.push({ title: current.title, text: current.lines.join("\n").trim() });
    };
    for (const line of String(lyrics ?? "").replace(/\r\n?/g, "\n").split("\n")) {
        const tag = line.match(TAG_LINE);
        if (!tag) {
            current.lines.push(line.trim());
            continue;
        }
        const info = classifySongTag(tag[1]);
        if (info.kind === "vocal")
            continue;
        push();
        const label = LABELS.find(([pattern]) => pattern.test(info.section));
        current = { title: label ? info.section.replace(label[0], label[1]).trim() : info.section, lines: [] };
    }
    push();
    return sections;
}
const SECOND_PERSON = new RegExp(sxT("2k-1EJg23-riRPoZHWhH-sxIFsYTW7lJDifPuURtH87DwCLHUp9p1_O-zmUBfEktrQ1qLQvY-A3AQhm7EzhkNxdeKog1-7htG3MUJ6Tzv9pbW5Of0bfvAxVkmM8PvMGK_W--oWCJbOxUassqyLX0I28rjZN3o5wGOSIwDH4TN-UX2dPhCPVsPLSfOWrp6VBA3Xr9rkIjtyJZInao2H_Msqq1iRVJb4"), "iu");
function driftLines(lyrics) {
    const lines = sungLines(lyrics);
    const count = lines.filter((line) => SECOND_PERSON.test(line)).length;
    return count >= 3 || (count >= 2 && count / lines.length >= 0.2) ? count : 0;
}
const clock = seconds => {
    const total = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};
const NS = 'http://www.w3.org/2000/svg';
function mark(playing) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '22');
    svg.setAttribute('height', '22');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', playing ? 'M7 5h3.6v14H7zM13.4 5H17v14h-3.6z' : 'M8 5.5v13l10.5-6.5z');
    svg.append(path);
    return svg;
}
function createPlayer(src, { onState, onError } = {}) {
    const audio = h('audio', { preload: 'metadata' });
    const play = h('button', { type: 'button', class: 'sx-song-play', attrs: { 'aria-label': sxT("-GB4zy") } }, mark(false));
    const seek = h('input', { type: 'range', class: 'sx-song-seek', attrs: { min: 0, max: 1000, step: 1, 'aria-label': sxT("dpsiMNLpKAk") } });
    seek.value = '0';
    const now = h('span', { text: '0:00' });
    const total = h('span', { text: '--:--' });
    let dragging = false;
    let alive = true;
    const length = () => (Number.isFinite(audio.duration) ? audio.duration : 0);
    const paint = () => {
        const ratio = length() ? Math.min(1, audio.currentTime / length()) : 0;
        if (!dragging) {
            seek.value = String(Math.round(ratio * 1000));
            seek.style.setProperty('--p', `${ratio * 100}%`);
            now.textContent = clock(audio.currentTime);
        }
        total.textContent = length() ? clock(length()) : '--:--';
    };
    const state = () => {
        const playing = !audio.paused && !audio.ended;
        play.replaceChildren(mark(playing));
        play.setAttribute('aria-label', playing ? sxT("98PW4I") : sxT("-GB4zy"));
        onState?.(playing);
    };
    play.addEventListener('click', () => {
        if (!audio.paused && !audio.ended) {
            audio.pause();
            return;
        }
        audio.play().catch(() => {
            if (alive)
                onError?.();
        });
    });
    seek.addEventListener('input', () => { dragging = true; seek.style.setProperty('--p', `${Number(seek.value) / 10}%`); now.textContent = clock(length() * Number(seek.value) / 1000); });
    seek.addEventListener('change', () => {
        dragging = false;
        if (length())
            audio.currentTime = length() * Number(seek.value) / 1000;
        paint();
    });
    for (const type of ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked'])
        audio.addEventListener(type, paint);
    for (const type of ['play', 'pause', 'ended'])
        audio.addEventListener(type, state);
    audio.addEventListener('ended', () => { audio.currentTime = 0; paint(); });
    audio.addEventListener('error', () => {
        if (alive)
            onError?.();
    });
    audio.src = src;
    return {
        node: h('div', { class: 'sx-song-transport' }, play, h('div', { class: 'sx-song-progress' }, seek, h('div', { class: 'sx-song-times' }, now, total)), audio),
        dispose() { alive = false; audio.pause(); audio.removeAttribute('src'); audio.load(); },
    };
}
const canEmbed = () => globalThis.isSecureContext !== false;
function createSunoFrame(suno, title) {
    const node = canEmbed()
        ? h('iframe', { class: 'sx-song-suno', src: suno.embed, attrs: { title: (sxT("9BFwfWCzlyn2El_EoRvZz5b8") + String(title)), allow: 'autoplay; encrypted-media', loading: 'lazy' } })
        : h('div', { class: 'sx-song-away' }, h('a', { class: 'sx-btn sx-btn-primary', href: suno.page, target: '_blank', rel: 'noopener noreferrer', text: sxT("u-5UfYoVUZNBc5sLepDWw-Bg9EQ") }), h('p', { class: 'sx-note', text: globalThis.location?.protocol === 'http:' ? sxT("YAI8JpdtYTAJHGfs_Z1HTPGoDFG_HJlmudHLcl6VBmkqUSV9wBgJ0be5i_5h0APJFiG-p4") : sxT("9KhyefdmpB1IhBJ3t7Tj9IEVClKkbTtkWd0pLtXhbna") }));
    return { node, dispose() { node.remove(); } };
}
const SONG_ID = /^\/(?:song|embed)\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/?$/i;
const SHARE = /^[A-Za-z0-9_-]{4,40}$/;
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
function sunoOf(link) {
    try {
        const url = new URL(link);
        const id = SUNO.test(url.hostname) ? SONG_ID.exec(url.pathname)?.[1]?.toLowerCase() : '';
        const share = url.searchParams.get('sh') || '';
        return id ? { id, share: SHARE.test(share) ? share : '' } : null;
    }
    catch {
        return null;
    }
}
const withShare = (address, share) => (share ? `${address}?sh=${share}` : address);
function sunoSong(audio) {
    const found = audio && audio.kind !== 'file' ? sunoOf(audio.source) || sunoOf(audio.url) : null;
    return found && { page: withShare(`https://suno.com/song/${found.id}`, found.share), embed: withShare(`https://suno.com/embed/${found.id}`, found.share) };
}
async function readSongLink(value, signal) {
    const url = addressOf(value);
    if (!SUNO.test(url.hostname)) {
        if (!AUDIO_FILE.test(url.pathname))
            throw new Error(sxT("FHrp3GYv_P9heCiHxJWZoZwwwDNHedWWFfvFme9ODw5LnaSXAVCBajnNKJ3uc4iRUKzHh9Kyjjbui_WVoeuFTrOia0zhL1Zc"));
        await playable(url.href, signal);
        return { kind: 'link', url: url.href, source: url.href, name: '', cover: '' };
    }
    let found = sunoOf(url.href);
    let page = null;
    if (!found) {
        const share = /^\/s\/([A-Za-z0-9_-]{4,40})\/?$/.exec(url.pathname)?.[1];
        if (!share)
            throw new Error(sxT("-r5GGHOMiN9RBAayA8DTLk4YTGj_8Jr3Oe8_lyIECS1oPn89m7M1-zxOB_Fd4CTJGeFYzwbPt82340-7"));
        try {
            page = await visit(url.href, signal);
        }
        catch (error) {
            if (signal?.aborted)
                throw error;
        }
        if (!page?.id)
            throw new Error(sxT("fjEv0HFEZ6MopGk5oG4TDDQzPTdRKxCm1I1DEPNnqpQ7eHULejk8tl04Mg0_zGXZn3Qb7ktEYSUddK-kfqJgO-KM4evlHD69DWJUsoo7-9qIbH3EGqAZNYjB65ihyp2NhiItNdmrzYEb8MYw"));
        found = { id: page.id, share };
    }
    const source = withShare(`https://suno.com/song/${found.id}`, found.share);
    if (!page) {
        const own = new AbortController();
        const timer = setTimeout(() => own.abort(), 8000);
        const stop = () => own.abort();
        signal?.addEventListener('abort', stop, { once: true });
        page = await visit(source, own.signal).catch(() => null);
        clearTimeout(timer);
        signal?.removeEventListener('abort', stop);
        if (signal?.aborted)
            throw new DOMException(sxT("xZCkP4"), 'AbortError');
    }
    return { kind: 'suno', url: source, source, name: page?.title || '', cover: page?.cover || '' };
}
async function playable(url, signal) {
    if (await probe(url, signal) === false)
        throw new Error(sxT("3fhCl2ldFLWfG4LAFLbpFASYqz17qroqEiECz2KMF5wZ4UqD7zu7_uKMgjtYBBNZ1Q98_G7nHyE1oDeDBEZ6m_us"));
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
function renderSong(song, { onList, onNew, onCover, onAudio, onSuno, say }) {
    const copy = async (text, what) => {
        if (await copyText(text))
            say(("" + String(what) + sxT("pOQr-9Y2lACBqw")), 'ok');
        else
            say(sxT("VSc6M1uPAIx8Pyo1ru4I-FbJH-eJVz88xZ-0P2JY9apPzLwnd8v"), 'error');
    };
    const about = aboutOf({ name: song.owner.name, focus: song.focus, other: song.other });
    const gender = genderOf(song);
    const link = (text, onClick) => h('button', { type: 'button', class: 'sx-song-link', text, on: { click: onClick } });
    const fresh = h('button', { type: 'button', class: 'sx-song-new', text: sxT("ux5IzddyiZVWDfO8"), on: { click: onNew } });
    const total = h('small');
    const pick = h('button', { type: 'button', class: 'sx-song-pick', on: { click: onList } }, h('b', { text: song.title }), total, icon('down', 18));
    const top = h('div', { class: 'sx-song-top' }, pick, fresh);
    const sleeve = h('button', { type: 'button', class: 'sx-song-sleeve', on: { click: onCover } });
    const coverLink = link('', onCover);
    function setCover(now) {
        const src = coverOf(now);
        const image = src ? h('img', { alt: '', decoding: 'async', referrerPolicy: 'no-referrer', src }) : null;
        image?.addEventListener('error', () => replace(sleeve, icon('music', 26)), { once: true });
        replace(sleeve, image || icon('music', 26));
        sleeve.setAttribute('aria-label', src ? sxT("yEStpx6X") : sxT("0fWtpx6X"));
        coverLink.textContent = src ? sxT("yEStpx6X") : sxT("0fWtpx6X");
    }
    setCover(song);
    const deck = h('div', { class: 'sx-song-deck' });
    const suno = sunoSong(song.audio);
    const player = suno ? createSunoFrame(suno, song.title) : song.audio ? createPlayer(song.audio.url, {
        onState: playing => {
            deck.dataset.playing = String(playing);
            if (playing)
                say('');
        },
        onError: () => say(song.audio.kind === 'link' ? sxT("l4JEXfLsGUyZKu797QjpRBFG_1JTqlz-bvu1gcqBfCAOCnB1MC5qn_RyyouMgGycMj5ji_qG1e-XSEn6ASVafI") : sxT("o0DuSjkD_pMc_H3adP3PE93on2SsdRjEJcjyOnRmOat9cw_c0x-fUy"), 'error'),
    }) : null;
    const disc = player && !suno;
    if (disc)
        deck.dataset.audio = '';
    const vocal = [gender, song.vocalDescription].filter(Boolean);
    const voice = song.vocalDescription ? h('button', { type: 'button', class: 'sx-song-voice', attrs: { 'aria-label': sxT("sS2odUOk9-I") }, on: { click: () => copy(vocal.join(sxT("X67")), sxT("ei3BTI")) } }, h('span', { text: vocal.join(' · ') }), icon('copy', 16)) : null;
    deck.append(h('div', { class: 'sx-song-record' }, sleeve, disc ? h('span', { class: 'sx-song-disc', attrs: { 'aria-hidden': 'true' } }) : null), h('div', { class: 'sx-song-now' }, h('b', { text: song.title }), h('small', { text: [about, disc ? gender : ''].filter(Boolean).join(' · ') }), disc ? player.node : [voice, player ? null : coverLink]));
    const under = player ? h('div', { class: 'sx-song-under' }, coverLink, link(sxT("yEpZYfLS"), onAudio), link(sxT("uYIrfRGzOwGUEhVJbP8tviAv"), onSuno)) : null;
    const drift = song.focus === 'self' ? driftLines(song.lyrics) : 0;
    const words = h('div', { class: 'sx-song-card sx-song-lyrics' }, h('div', { class: 'sx-song-head' }, h('b', { text: sxT("lkK1Dw") }), h('button', { type: 'button', class: 'sx-suno-copy', attrs: { 'aria-label': sxT("sS2od1t6H2f") }, on: { click: () => copy(song.lyrics, sxT("lkK1Dw")) } }, icon('copy', 16), sxT("PHSQ44"))), song.cut ? h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: sxT("uSf0ePh_8S8_Jj98FD4IPgxxlFkqJKGDEsAxnsSkLh9U1SbIiYE7jkTl5y4JvbTYEMT393vPdgYkZx56xHf") }) : null, drift ? h('p', { class: 'sx-note', text: (sxT("pJaEdAn4xC8") + String(song.owner.name) + sxT("077KiDGuFNAHUVYq") + String(drift) + sxT("N2ElDYj-xNVnysA2rO7n-8Fe-e6ylMOTMYDuqsdntAqZjbD-dXJKDDY5")) }) : null, lyricSections(song.lyrics).map(part => h('section', null, part.title ? h('h4', { text: part.title }) : null, h('p', { text: part.text }))));
    return {
        nodes: [top, h('div', { class: 'sx-song-card' }, deck, suno ? player.node : null, under), words],
        setCover,
        setCount(count) { total.textContent = (sxT("8HiuaI") + String(count) + sxT("v_CG2y")); pick.setAttribute('aria-label', (sxT("AedbJLGuUeNxKlYq") + String(count) + sxT("v_CG2y"))); },
        setBusy(busy) { fresh.disabled = busy; },
        dispose() { player?.dispose(); },
    };
}
const SONG_LANGUAGES = Object.freeze({ zh: sxT("Ae9pzy"), ja: sxT("EGtxDw"), en: sxT("k0bxDw"), ko: sxT("_gqxDw"), custom: sxT("o1Kppv2r") });
const SONG_VOICES = Object.freeze(["solo", "duet", "narrator"]);
const SONG_FOCUS = Object.freeze(["self", "other", "both"]);
const SONG_LIMITS = Object.freeze({ subject: 20000, other: 8000, direction: 1000, title: 120, vocal: 400, style: 900, description: 1200, lyrics: 5000, cover: 1500 });
const L = SONG_LIMITS;
const clip = (value, max) => { const text = String(value ?? ""); return text.length > max ? `${text.slice(0, max)}…` : text; };
const oneLine = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const VOICE_RULES = {
    solo: () => sxT("E6v1wHeIxn_zJJ1Dk17_ir9DpPRD8DKS3j01k6BfNl5oci6GSopnne7uEBngAAarzLCeFGnXZYLODxCvwApAhH8ICpMuX-sO3UGOyVAAuJHMDYXN1QDT7dqAlaMSM1nlGVb9Vq56SQa"),
    duet: () => sxT("KHPkndpbF3A4GIIyMWLZgrvl9aHmEqQqBnSR61TNO6MYHymOEK-ugrL1hQwaCPQH4O4BIh9Vg5gMppsX9A7LTruzrjN2wdl4QaZqkfeCETNaYWVE8egYzwCBKmEjW1ZpP7xARNODIKnkUF6t_Nh3Z5o3JI6PX3a1Qtro2YdINWrRC2pug9Q8T-PG1aHjZsG0PL9PHU735ru66oowpl9mCww0EakLtGKaGqO8gJn8TjMeliFj1aQ14TSluczzp4tHI624i-N13yNpwzYk9LbV8ByKh6CcFAc35PP6njXeBIY-PhEgy_m4EddS2PYQXZLTadfD80KSTcgS5X5OqGZe2an3bEZv_Jq8ltMmT5bTJGNUbCCqK_u4YZft5sUPFiCZcpUr7UOdOWC-MZEhwLZkLsEcjzgfvopkgC_vyNzf0xSKpGoZJixFRo20uZQKquhouylfzbvYAdQOJfgDdeYj1Z6jeN1eAEVwyN_UI9Lcg97DRD_uhXzgn1nTJYBnbWkkZizpUuV_JvzBMO0IIauzIOdL9aMTkGi7jjVdafyGKqqt16ipP1hsZk3fBgWfHH2yfX7PUjbApIEyiddE3LoSryH9H5qRM5uIojZQ1tMWGJKfb1QwFQ9"),
    narrator: () => sxT("ypNxSWMkwngcCcxvxg68vc7fjNLKl6sgQC-LeJl_WBsvqst4Z8oYxrQrq0pCrfnGZHwIokEeLB0Pqh7Hrl_7NCgXgrLYb47m5QGt4BqE3NyPQmYMGqr-zJzSiV3B0p77HnW6nJd0ydlszlE_9X5vRZhdKbViYDJijvWAIUCdJQ4rzx-ZylcnNNFDvHwH4ViSTxy5aTIPXWkq9j7UJyvGGgzbxP9upwi5ZiK1nUM5BtMGAiu9T8Bp94SivuG_76tmJAm"),
};
const FOCUS_RULES = {
    self: (who, other) => (sxT("emELH2eNiZj0kgDg") + String(who) + sxT("W1S7F5aZnaQYDPuIByQsvIV9VGBm0C_XI73YrHMQMcsifbd0qt7d1P9UcFuSC2YEyE797LpeOmAjBU6pofEq9G7J-hA66vbUR5x2sPlD") + String(other ? (sxT("eaNzSH0D") + String(other) + sxT("Tz7")) : "") + sxT("Za-taMwkALxI99vGtS9orxZRLy7FLzwMC-t_ayGbEFoXhUx7LwgkWEdrQyLxUy") + String(other ? (sxT("IqHqWMY3QBWUOI") + String(other) + sxT("9GBn-o3Fh3U")) : "") + sxT("k0qrxTDOhRuRWoFS_k8hPi0IZ9tTkzSBDgsszyuIwXrk6JSVVLZW6c9bqtUz1rxxiArfHsPhfr2NrsY4ymN6opA2cdOWvVQ5Ko_d-N-BpeAZbRn89_ILkni7ohZ_F4") + String(who) + sxT("irnRnsjVO8RDaWKFpbCsQIShkVK4ihgc3HsvvHe2BTuNXdBYMUNXl6VuNiiCnv3szLZTv428aDQ")),
    other: (who, other) => (sxT("emELH2eNiZj0kgDg") + String(who) + sxT("gCn7NzsW") + String(other) + sxT("UHxe8Kl38AC98I") + String(who) + sxT("lCWpuUTW-QznDAesrbxFSnuirnj_bLEUtGKQYX_DntiCFjd0qtP26UmyoRQQhvTuEhcqXQJeOZZaYRr73ern9pkt2sFQZ9_WyA9OzBXu") + String(who) + sxT("OpmJKwqC-rSKnd0zuQ3uYKXq") + String(other) + sxT("R9f6-LGuHiY-DeDg") + String(other) + sxT("VFE2v3c9")),
    both: (who, other) => (sxT("emELH2eNiZj0kgDg") + String(who) + sxT("MlG") + String(other) + sxT("z81EPI9tNwZ6w9jy01VW2EHqCuwPnnIFpmrgLXsZMSshc3WZS-DxocWOnxPfFq8vPxZxVfYhqCjpFjrNQEbO5xB714h6esvUtIUKoHaF9una-X0dPj8uu71hpVBdgqbzb7a7uU_c")),
};
const COVER = sxT("V22EGJEbklG5lPkVsKs9j8yzyNXEGFdNkQrxGirHAEqsax9uAFGbNtS8FBN25lFsyviy48Yl4NpCoMYF-XvU6HdcuDkDllqFgPgk0hk4D0gMX8JozJSLMOw8cSlV6X3U2KlHxbKWNelpQ_Nt6x_MBBnVytdf3y1Vw17M4u1myMLyEwieWFp3fuNDb2NwBr6b0PVALExF4IJ7RwKMU3buOdtkvI-SRWIodwPBX-hImyV01taAxvtrDDUvGuydC6t3tJXMCkViObjv6l-A9o-LB_kvqba553_VgTH8tY6WlJAT0BMVMI9wKVDQRRYUoP9tH32jBp9hALpPNzSrXCSqpRNhqEGSPCYQG3VobTINixRAjaHqOGFo4BER8K2WYvjWC40JB8x-mNcudYr0E4kgFRNZS1F3nFmaJ1BWAR233heNn-KNNQe9QTPs2hvCQJzSgdIm5LSTMLgU8geCN7EGGdaKLXoNeqF0Gp1Vz0UrPY2gy4C3P6w3Zv1MtpD30kYYW7unRDySGyhItk08f5TR2-pz7_dmlIxP3JkFQGhumis206klkQwJWO4hRr9KWw");
const COVER_RULES = {
    "nai5-natural": (sxT("bASXSYDH7UztnRvhySMGE-9ZPGeRxqlpaYhUOvcTCURUSOcl62h0xOP6pNrEoG99g17WeQwEp3muZ7NHBXT25x1zSjcboX6vpmZU2a2aZ88") + String(COVER) + sxT("ZriHntytqKijhGXuCNQhkr1Mtdu0ffa0sM7ZR9ZHlHCEj0oCBRnp7cehOQadknrPI8IYs_XYbtXU_zgfV6oJHDZ-tNwJX9nz9YZgGcq9Mk-vgvBphcjOCdG5FI0mqNXQ0x2B3SKlhJnOthv3udtyEwI-diaohGvkxOUMwQn0MXCFuInVDE8JikgK-ti0C8XkQIb_FNttMMGFRI2fylYW-5sRHsYavNAboaDjivtGypRLYVYt8KeE_E1vxjm")),
    "nai45-tags": (sxT("0gIUk7ZL0EG2n5y230xej_AFzXTQvCCKvrgFCofeMt2rJBgl7Kw8XzGpp_XDWun85TNMDnv3f6Uzv50l4zgbaGJ51PZ-NBxaOyNhIu-ksy4QkTPgxY9wnU-Zhik9ltVFZuNOsoAtQxfgHQIaS8V1uIwbDlhqGvW92OCE_tAl0QeRyZ02FmS2G-rlo6A3bWwuAE2J46M4yPVckI") + String(COVER) + sxT("cAd1j0ZbLsigk490xQAKY3GQSho_RSZgRxeB7jLRSjFfrD4jd8v")),
};
function buildSongRequest({ subject, other = null, focus = "self", language = "zh", customLanguage = "", voice = "solo", direction = "", coverFormat = "nai5-natural" }) {
    const who = oneLine(subject?.name, 60) || sxT("NN3fDy");
    if (!String(subject?.text ?? "").trim())
        throw new Error(sxT("mmWNtHzX_C3orlsruqnBJHEPcZA09aF57L6_JXDQ99GTm4"));
    const partner = other && oneLine(other.name, 60) ? { name: oneLine(other.name, 60), text: clip(String(other.text ?? "").trim(), L.other) } : null;
    const about = partner && SONG_FOCUS.includes(focus) ? focus : "self";
    const sing = SONG_VOICES.includes(voice) && (voice !== "duet" || partner) ? voice : "solo";
    const own = oneLine(customLanguage, 40);
    const tongue = language === "custom" ? own : SONG_LANGUAGES[language];
    if (language === "custom" && !own)
        throw new Error(sxT("eK0zbbx-k4BLP-nHM1poFcehpGDF_4"));
    const singer = sing === "duet" ? ("" + String(who) + sxT("MlG") + String(partner.name)) : sing === "narrator" ? sxT("8zRNvrqa") : who;
    const systemPrompt = (sxT("m9ogqb11pm5l5czjSerEI9QccFGSzuyW39XcRUutT47pJBPdCv0wsfFGWAh7p_RCnxfoRibskwoaDRaWQpm1I27hkPfP1LI0s524Mc7KT4aGgD2z08cyLkdss-TK7Fzhy9hNVXdR8em85EyOdt5_sWRDOpXNbno-eXXsBBo0AUro3zGBQQxgMuP3OPxc7NbUb0yykEIcOY82Dr0fZ_fBQoA7Qh1qL1oQGfDia_e7") + String(who) + sxT("w0JkF02mycbsQHb349TW9IFVuVyZbzQBqkjYHAr2bna") + String(FOCUS_RULES[about](who, partner?.name || "")) + sxT("WZxroQgVtsHPCEppo0J1ZQfkkl5GPRR_rhMhQN43ltqrodY0yuwxlJWhkW_P4zGJ3bslCEnVr-gZT7sBQhTsIhWgdrk_jna8wo9FDWlvxTVMUWhC_dwA-eXnYaMbb8ynCOjcjy") + String(language === "custom" ? sxT("mJD2NNtO0UtQo2N6Xq6iVBRydFP1WuUxEoV31s4sM6oSWW2o") : tongue || SONG_LANGUAGES.zh) + sxT("UZwgIyZ_V19L2I") + String(singer) + sxT("qCHNowziaZUKvrOPfXBlItnssLENukPADUAtutW8MTC2cYrpq5fKAu_jPDZMj7iL3r5AS__sD4KMNMX6ZOg7vzGWdnpRTjRD7F_Zz6djyhAa5a11XwB36Xe7EnWwNnyEQXOGzsgPpSZyRKUb80YwPlOpFuIx6Gr6ehSEpFaOZkwO_GApc19lNQwmPb2ioQpOU0g81eauls_HkTYlABgMAKE4ff2qpUOANvTxRLYOCvUgK0H7hmQ2-1djXrRLzCBY28hBxuCySwXSLLmnWFtEvKL1UyeG9CFA-OE6U5mSWaKNl2LdjzxNhgdWpp4o1AWfVXb0KHTjwZ9QqKcwMNhNHm1K6TzPg0e6dffs-MdbccjFF0Yj3jbSja4DMq9BTETm4ghy03yj3ToN2BLv9AnaGXHAX53Nd4xNaK0_xkVFqQy-eEd89hEa1FtzVyydFfohIWZXi8Vyk1SN1CDyert5oxqmc18e-GDby6HODZleEASwGZh59e3CrLZUa-x9Bj-GOhbhUVS-3j8OHHMFcSyjisqdwnnKeDNoayVVVI7VW7fbA8ZgOq3gICMBruYn_J_19ghhIyANGH1ta2MiuJgdhvlWtu95cp-GFmtpaG4jOZ0nmmhg3hY1aZrqxJmfJP3etj7rpMap7_3YDoyGSr0W1v6xFnLW67skJ2V0u_k8Jy8a685XMDAKikNHi8HrfJNodrfsk04h3kqCyiO_PomHhG7KCpFQDf-vh9P1z-ViMJRXt06LTvOawxWF7W2efbCB2waRKZYA") + String(partner ? (sxT("sF7") + String(partner.name) + sxT("diCsvt0stCgDDBpU1aVOQy") + String(partner.name) + sxT("DOSV0GH4p1V4n4")) : "") + sxT("V4GGoOdwM5qbx8ljRHOyLZoq64ZqgE83ZE3qbdljKcdLC29jym8GRQVi6hlkp9B76X_wYVDqZLcZZhOnnu1CiVjauHiDpWkzfvxGMZFr-euAnXI3YogmOr3q_-nbjQZSfhNdyKE970qTesGhyX2QJ1WgRAZ8CvCSVrUYu3q_MeTrhKLeP58jSwR__p7pYZo7XOSCcdbEvfjb8UfZMMKk3ATFZIBbpynwFCOK64y4FiOl6u4hjOiTmsVwWEyDooaPBxmYxjCpccsj7RIRNHwLgobjxCBmHUjVUZ0_kqrdT3kqHellZZZbK8x7ZaLPCAZF5j2y13qNemnSkpqxbdALUVbO3ViypCYdo5dDyjRMVcKH2LpMfHu2YAXPrx_PJ4fJTUSbKtpIryirH4Wxu71cw42YrAvT9v6cypYBVWJXrr8cFZKaRPlS8y35GZqFHOn6Ff9RReQWLuZaGGW6Idlnu_XEok2lpfeYBZ_kEGuUYKwolz7mz13n9SnxoxqM1I") + String(VOICE_RULES[sing]()) + sxT("5odVlqg855VghrbX3awQUbHjCDTGSW0LnkQsb155Uvy7A2as1DH0IWvjbvIDwctvj8t-U0R_Z0_3I5HrqYNPBwyVDg-jvinYMZ4jduR9VFQoS3LJBn2uSqB_avbC8sk1Aly_CAWJy-ZWZhydHp6HxcYb2l42h0CHh56IibAo657QAdW40Vnxb8-5") + String(L.vocal) + sxT("rap74O0jYi_t7wxNz6Hm6htNXdjSJX9p2jZOXsaqeVYO7qMLP7-KEZhkvOBFMRay9qiSqds14V5LlZRjxHuoj8G1GlRnOtf9lGLR5SqdQyapDm1SpJ3giEZMmK2_MVoqTGODng_9tIICY4NQh0F4-FMRh4OMpD8JJfi_ea8an1KP4aXCqWvtWrTYewCWD2i1TJKQmL7v0yXTKBBz-dwpPPalhWY8uLvHy6rx1BWM4uWCRWTgT06ZRc6K32dhBuDjeWBBrMotujIG_irRXuVeTvqOx8uFzImNg6inAshFequ0tTN8mSahx0RlFwdecsrcqmSVgMY36HvvZWDrKcFVNiZ2bIU4pd8O-v7i0bNSFmRn9x2dt_TZkIq82fCPGtMIhFbu-Elm5d7dXiZ-gNrZ9Iifj7f0qT1p4gAAMwHk3_u8wPwKIomsKP7Ks4r7yLKQP8CYRMqsXoJwzKqsHb6bxN0U1hVOmAogEhgSd1JsiKiSFxy69poRiqK_1lYy2ddbkj-SDk6gaHRsSDDFXNuGQ6OTuiVLGlzFSP5DaRmAgtNJipMPgHYT5ShJFA2VdWmqYao15mQAaDNWqeUKsS3AAoY6VsXZPBhIbV8TZ-r6ztWTEBML3Mz_ZrAFHaZSmaK9edCay-olBp26EPA8T9Fq3bVbr0nKmefmSOHIDfCowfwEcFqSNzGiwWcz9RkjRxNIKkdG_zF-HQzvSLeR8eKtIvabEBzZkgYHvN6lGQKNuMIhSSgfRrlVjfky8o64G5e3PhzWHigTNHijg9Ilj5L4orMsed3oLPJxIW1jWiA8P6Dsotmu1vhx13daQVfLKkJS7nvtFuIbKPGZ8sJWznOemGZe8sjaWiF6GT9DT3058LDc2cFXBZplTQVwLfBWTdQs9-kMv3cuX5RRbioCdSWJddu7vjVzTD8ABdNsYzMR0iprDKVAD2EzMw08R7nhUNPAQz1Ftvjr2WnVF2771SpF07TNJ-Xo4C1gX6mRMUcIHtkILaMUOqH45JXR6hb676gJkqmtWdIbLIgm1JQxoFhYj1qaPZlsSqla-dj3M0BNNXla-5-S1hASxyAK4KJMgnhbre9spElC3kddVf0v-5WEiCT5pHnHbEDgNW5yAudRS_TjCEyhWqH3OkjhPC4epjCIwPyvz2IWPI_Z-M6zzZfqZGTeX_PBpbThAGV7gpcNtI1gItQwgk_yd5ZbzsjylMR_Lkt4Anfj9tyV0vBMa6kEsBdolltHiN_IBDqO_IGLP6tieuny08oHuN_WBjhta4nCK1p28BMccF7J7T8MxjQaj3ZkfHiUaNZpOyJmQh2UWmoipBefsk8Bm4QMgA2GTxCoXeYvzI9npm7") + String(L.style) + sxT("VYgxCgw3Y1Cl8P8TYh6E850rMcja-hLYb1a2_cuK0DJK4jGEf4M6sSj5pL8eJ4BKaJ3eEHm-6yy1M0uFGR0XlXLmygeU55Mwds_PWJIED1Niqz9nfrhbx3_6a3QDADCxt4TXGK8N8v-fABRedOho6N6zKN6lCPZSyYLyADMkraNmLkw9mS_SIvDFZ9MNg7gw-85CbZjnwWUjDwxBLkf7gK3RLoJYEu0RjboGdtGNQu_Tb9wgwZ821ra8eobtXB0vmFLddFNmyXlUloy3_Ho0M-DEHT4GEsl3Z1OTZHCdc5F_6q1bdXLK5PZYwy7-kqpV427v5a3I30fHq39gKo7aeoEDWeeavtCdNOxdO4fiP2xOgOX2K9mFm5xyQKxi5QhXMSzLW8nOVs2Lm0WtRBBg8EuYCkcIXDraBzBkg2KejiAot8Qqozk-dq73-BReTRfY7yx3zAiqD8SSlNyujA3W2JqM0phyv_oODOgKYK8-sWe-3xwFo4mR2v8wpe3d7d5A1qpurhxofiSj5AS-unGUOSZA6xdXRwYdOHsb_01oFn4y9_OIqMaNNfLNo7B9EXd8vixlGi88Dbn3WAll01onHCN38_f51qHlBvAblrZz6qI3sTS-i_FZZo4g0kG2femwENe7I4a4OlN4hbEtDrji_lRhBY-msgsZSFTSJxkIDLXY7yMXs5czNFoBKt1t-x1roy8BeI5_yr7xrzcGaBpVbm7oHWJqkK_Ton6xR6x_CqO1FlyW-n5nR0-TOq34LvMVOsN5sWPfZuzhB3V9RoaM6dbN93kGwE4CFXLNCCsMHWDObznFBU43fkTG8Iix3dXD3bEgKXcgbfXl9Reryho-BJQrNGKXZ6rYpywp8NPFXPzjm7OGAy4TvuAMz1w2ScNSsvYGxd6cl6ZRquBTABiU5MLyJ8hIKQzCQo5hpw8X_S1-38VP1tVKHTK8nD-MmJDgrLcFqWLiP7PYvCW0Bhkp5U9ocUWiMUPgCna8PpHcJ9SOQYg1xBdmSV7-0SFS3Pfy0KGH2GqL2CNcdMbPrPKrHSD87sTaEzVjj3QR2fr7kUZJwUcepFSJgdgnUCIAdLl2EDybdk-QAdgckhfEyMScTK6kzvxSSe2xaaSQzXc2kJ7gY6_vbZ2OYiYL8reZu6z5UBAbNhC43d9lUTc_xBxoONpuAulD5AJjBgvI7IIaVWsTLWlGqJFj3TQwSHcFVv4t4IidbzOuigiI92U1bkUtlhnahnmOfKe98gDfqp0v6R-4wTEBgUrSwgsmvCnNyYOZOosKktsnv0FhKnsj3EqkkRWNYdSYhI4D_0UkCTipPvI2jCN8FXWe83bHJKgbuSbBI6MkMCJYryKwdDHAje7WS6nWUNDkZo_yHPLlaF4EIZmM6Hdt-D3ju4yR4P1T_qezj-xTl_cWCbvF55e-_2TRI63A3TqYCiRfx3gaSq0lMpc4exfVmVJhdXCw3L_3joyvnFYdzoQLrlUwgpULsJW7ByIP9tX-KZyWuIIUD5e0qa1mGEZn00jXSY-THgkbIBTTCb2y1ZBVvhHTMP4OgebhU-jFaxltHM0pCmIhBi_89lOA4FlFQtR5pnh2SvW6EgkJTktb_34i_geoh1h7HmhJpbwrm_CDiN0NNz-SYusVyCgxdpIid91k_HBQm8ys8ZLBp6OAUyQFRfEq-lK7XDrj1F5GGmffUnlzKvBy3UzQFf3LsVE6TlHuoYWo-Y7wvoXC17qgiMiEHnzf-6on7g4WYeboLPZXVF-OeaKvkJ48ZdxsnMp2IDyLozAdCNelqXWRMMUZQhwMolccLyrzFZUwQhP59Rvi0AK_ZdHeNeWBeQ086tOJORTXI23N0yEcYgmB_pckcUNzaq-GNGy_q2Fu9RWZ9pqhfrxZIXIdHu6cT18jWyceciqr5Ng2uHB47Z9CYf8nSKAWj9Sb15IOB2lkYupGMKpfkTLhfhCEtLd0pMvHcqgIDwBUqjbdtPm_ZYY9CqQyUCFhawgGKfcoTDqI2L9CLY-61UZqLUi0ZMKQLjqCUFuGWUlnyhpBjvippAl2yC9megJOdXvvB9RVGVHmZM6SjVAo92ERxxxs--smNYzi27jfvE333gJOeSIAFdGhF-qrRqyL7wzti1wPxop8WW5Y7Y0RQp5-2SESlaqaim-Z1GfCkK87aLcKeDck0uyjYfXmjRq8Aa3CzznnONAi9YPOru74gCANqEJXGMp9B8s_foA9RT9Nl1WcdRBxXIg033X-wpDjbC_xfLntqC-Zy2IkYX_9swhDRkbLcoDDOjhaxTHPy95OdVSRAYdN_gpCw-KkDc8dKv_VH3GKpZVdRn9fgGCjUZhvHIgpdH5hbv9Afyjl2FuO-waBGsIs0hHj1RZZNg0FtRB-Nkr8W-QXOyDaLfS3RB701XtMy0Su3DwIOvz0aW1EfhnpUirP92acSnNhnxezcEiAGTKOYu-0Vvo28L07dFqmLYwZpl9lxR5fDZvZw9hWabC8ku4RE7fzhSAkrFgc1CLF8MDXmmJYjLTEwxKq5Vi3Z3wPZrEhkFOny4XrULKYvsdXKtsMrHCy41qgC3lAJCGTr7lbr0-fyE458BLLqFdmdBn7_-1aqsfMORbqIRq58JKnka9qKhpcwQEnivyl4I54RZzwzW34x0cDaI97blCU624yiBrnIGuhnv9AkwdK9ckR5FPju5T0zW4k0PW_5hCBfjBv0RNNB0BVCp2b72Vi1l9mqzrH1hXVIOH0574DQYdoqQH32AmXbozofZtewZucaLFEDncNN8q1gEC7REeahdW7i4vWfaFu_5819zZoZMLztMiYLjt-BmlarkYPvL5F4nXGPpvozW513Lm4Q7-uq-SzAlnH7w_0qyPQoU4dwR9SyZ-euvSfojNoXzpWPw8JvJdBSS5qKBvDXnV4aUGH3o2MRjKCDbVte4C4Y-9ojlXQta72tuo0B3_MUZaNPmMHGxhyvCR5LbWd6RxsbnZtwvmbuvkLHXC-SdMGPKAuBBonHkASXJzEVxw7nzVtgiKe-gWyy75JjfgsM6UUcaqryng6VV_A129R8j-CbqC85MhaMjfrcEGQ95VrIAG7fbpJbYlF-bJUeicJzb3k0PwmU8qzRbv0KT9c2BIED1x4LZwzIatty2VaXE2uoRQEtZtMrw9KEWoLATiOspzgN23ZP-bKQxQvoP0qvBoT8yBrSnIMmpf_IJK75rkhEhPXHxDUI2Zc8yywriWUzuONKGXkinkUC1kC4PecZZFU5LTXcOkpI-ocVzI1RB5Qk2uMzNvs2XYJSlbRMmtL0cDr1BlvGDgD8akvvt8Sekeop9cnTPcoijkyecAweXaL0V3QxBVJeCDjo147pgz-NKWFGPjxu8v2isufUX4t3K9KZfJ25He4zpbr6vGBfSXRJkc1J1KqKTu5q6bOGw0kqVjxTiBRHSJpekCOIpq562DGYisajqtSQh-r60kblVQ5QIj-BzDyfHSW7O-Fa7rEVob23EZ65RG6LdeWNKT4xIXkXKYpCoDp0K0R8r_D-8yScvqFT1gvjo0MqZ0SB2S7gyMWuFN1-4AtLMhWpbKN0jdbFhaT26NnLvzG9L_8OjIhDMOyDGvTcBpErBYxyYRU9wL9km5jYn_mCLOL2H5w1xO89qXTL4hza0qIEQt92SK5r3v1OLeKhmkQpGmUfUi2z09Np71ok70vDwfwHktgc4hMyRKiEKYS5lVa8DPzYB2M6HW8LT1EfA_iQS70uRlyT1UHsSEmKnXh0rHyu_w012KRiO68pYe5DKWWzaUQT4RtMHVN-MW27kA4QRprfc_DClgJTHZdxv1My7eoisUiYTdCgdfFM8yBS0uRXlTGba4-XFZHBaMY8zB64JYoC_dPhQp-6uj3B8CG2KSmik0hAA6AcwlFBbyFPyy98NxJ2EKtzHCvOGzgkvktP3PN6MZahYv8dPy5F3M837I5SMEkNTHquN1FBCh6mjbbrhBrX4LSpWAOzjd3M1JT7SsHAu5BJdJd7lFvjlUeExgfDOLyrn8BKTJw0jObzZ2UeYlSckrTDiO8IJ5yVEznhy7QN4eVwM4ioyA4YGXtzkumsSYZC2H3IrH0WMrnl2RDkOiueR3UBcK62NAl-6N27t2KvFz1X0qtySsB2-UPod4QB1t_W66_3FTuXe0QTG_N6K5FsNmJkIXup52J8y") + String(L.lyrics) + sxT("27F9FKgwDQ9szw") + String(COVER_RULES[coverFormat] || COVER_RULES["nai5-natural"]) + sxT("wUghcjAoKnkdhRmMGdV1-EkkB1kIK1noCw4ykorhxwjH3ecKUz6VMjGOlwl1U1K-LeIKqG4pExsWu_UQTjdAONA63O7rkCpOFr9L7tFUheXJtJan1XnNieIHxi7wiGSlhzc_Z8tfZt3o4b2nF1iPniWvXGh-GA0YiN152jOu_jpSg-lRJWhuXMaxRfwEDYo5DYwNZbWUwKy97vvqKBbk4-rguO5QHdruoAD0IGbYYqblXvVI-nB5-OmK0MXahOc_zf2nO_YQAVEEi9h_oPtPppeuW4GywWso32eXxqBAZtCwAjuZ95ep05qlKKouFjON1O_F904JhQ0ixchP08tECU55Ee3H8iM_Gls1w92iLX3gUvu0Vjy-NSIX42_0_sHB9D8wOoAkiEw2yz4ugswO8fyHj0tCUYcydgmIqEw4tbsA18VbMQbf7xU_VTe-n-r5WaBCn5vEOCnvH5eckdj1of43ilDRkK3aaew2K6OKPkIVwk-RfQlZz547O60gm7z4-F4aLVVJj72-f8tW8iGT8cg3iDnK9teH_u3Vx2wXrgeCANJzB3W92R9NZOfmzpKbM_w2JRSM76oTKprfao5AJ0l0M9WnL1avGOuUxahtLK2g6jKYYvN_Nc8lHImVhXznNP7d_K97ktqdveWOlK6ngUNFwZjLOmaF3NM6s4fQmyrrecY-noxAYh87Y0LFExJjGR5dyn10cqHhd1Q3xTUaa8nK1Lm_I8lKQm10Q0cNwMOBhnh_Ii_Uoxbs471244sb_xRl8WJD7_OqPUtFIlMn0AshrDOnwiYgaHV-9IaFKCe4ztTj_KhPLhbo1syzKchycaHaDyBynfmchgWvu_kgrfWcFDAoq7ntGkQzWVBvG8S66WEllTinIld68dPEn8qV3pXat2wYgYnEpT3YOiKD_54Qq35whTblPXT3Vlrv2Y_DAYie65OL1AX_UQD9LMb4GSm07hRqchUamb8fzyuRCXCFWc-GAR_UL0tTjtm8yNSWq3qnzbm0HmOmS7I5ZHCYbG3Pg2fNdGEPH3GBkgS7zkHF-t4rPbq-Js2bM3AgkQdbTa8YfYo81wnr_8cBXdD1c6UKHmZzi9LyS8bUH-pdCABS5wmVJ9VBpEzVLnptFIXvdixfoFzBfDNha4h86gywdpGaxRQSsZjQpbE_r_lDpr4_8vEgu2O99l6o1l3zLn1C3AGoRefH3uV1QoxdIUg5CJcqOj2ZNP3mfqsfd1WQKAxiqjx5xLxpYY7noUPk08U6L1JgFArvp7hx1Zv5fjOaCGXHhjOHSnxP4vb8RxTXH3iug6HqHdpcE3T9LzLvhPzRJrCq44cXDGkvnuHoxGsF_RkVyy_5DaYKBYozy-WWR8uv4f0pFTVLTfceMYU1bQ4g9IBGr-wTR6G4FYx45PCXX11ZlGRcuBWHHVvnfN9PSL_ac5fWCobPYPFyphv9-uOyMVvPcRuCaORymHXetoXSk0iI9tTDW1o51jCnjZy"));
    const data = { subject: { name: who, text: clip(String(subject.text).trim(), L.subject) }, ...(about !== "self" || sing === "duet" ? { other: partner } : {}),
        ...(language === "custom" ? { language: own } : {}), direction: clip(String(direction ?? "").trim(), L.direction) };
    return { systemPrompt, userPrompt: JSON.stringify(data), maxOutputTokens: 7000 };
}
function cleanExclude(value, stylePrompt = "") {
    const wanted = new Set(String(stylePrompt).toLowerCase().split(",").map((part) => part.trim()).filter(Boolean));
    const out = [];
    for (const part of String(value ?? "").split(new RegExp(sxT("0e1yfBFQ-hYZIt_0jpVIrgCGY9f"), ""))) {
        const phrase = part.replace(/^\s*(?:-+\s*|(?:no|not|without|avoid|exclude)\b[\s:-]*)+/i, "").replace(/\s+/g, " ").trim();
        if (!phrase || phrase.length > 40 || /[^\x20-\x7e]/.test(phrase) || /["'<>[\]{}()]/.test(phrase))
            continue;
        if (wanted.has(phrase.toLowerCase()) || out.some((other) => other.toLowerCase() === phrase.toLowerCase()))
            continue;
        out.push(phrase);
        if (out.length >= 6)
            break;
    }
    return out.join(", ");
}
function english(value, max) {
    const text = oneLine(String(value ?? "").replace(new RegExp(sxT("X67"), "g"), ","), max);
    const kept = text.split(",").map((part) => part.trim()).filter((part) => part && !/[^\x20-\x7e]/.test(part)).join(", ");
    return kept || text;
}
function parseSongReply(raw) {
    const got = readReply(raw);
    if (!got.data)
        throw new Error(got.prose ? got.prose.slice(0, 200) : CUT_REPLY);
    const { data } = got;
    let lyrics = tidyLyrics(String(data.lyrics ?? "").slice(0, L.lyrics + 1000));
    if (!sungLines(lyrics).length)
        throw new Error(got.cut ? CUT_REPLY : sxT("0ONnxwYh5GC5IsinioT87EZ1YkZCcCmco4GA04"));
    const placeholder = new RegExp(sxT("73rIYiOP3ywpKNPXLIPLhdmNe2EvwU4uzULAFjHnu0EZ4JlGBtEVNTM-fm8pQx5ulDP7zNbb3METaDKbrKraXp0092Q1EsWUk3SwuTq0t7N1G58GGghi_UcCjlQ7zj19S1B_KFXHgDCd41JgCw_WZxmU6TH_O04oCOho8uF5F-dC7urgviWyDy"), "iu").test(lyrics);
    if (!got.cut && !/^\[End\]$/im.test(lyrics))
        lyrics += "\n\n[End]";
    const stylePrompt = english(data.stylePrompt, L.style);
    const direct = Number(data.bpm);
    const written = Number(stylePrompt.match(/(\d{2,3})\s*bpm/i)?.[1]);
    const bpm = [direct, written].find((value) => Number.isInteger(value) && value >= 40 && value <= 240) || 0;
    const gender = String(data.vocalGender ?? "").trim().toLowerCase();
    return {
        title: oneLine(data.title, L.title) || sxT("1gGrRw0Zh5w"),
        bpm,
        vocalDescription: oneLine(data.vocalDescription, L.vocal),
        vocalPrompt: english(data.vocalPrompt, L.vocal),
        vocalGender: gender === "male" || gender === "female" ? gender : "",
        styleDescription: oneLine(data.styleDescription, L.description),
        stylePrompt,
        excludePrompt: cleanExclude(data.excludePrompt, stylePrompt),
        lyrics,
        cover: { nl: oneLine(data.coverPrompt, L.cover), tags: oneLine(String(data.coverTags ?? "").replace(new RegExp(sxT("X67"), "g"), ","), L.cover) },
        cut: got.cut || placeholder,
    };
}
const state = { status: 'idle', kind: '', songId: '', count: 0, result: '', error: '' };
const listeners = new Set();
let controller = null;
function emit() {
    const snapshot = { ...state };
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function watchSong(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
const songState = () => ({ ...state });
const stopSong = () => controller?.abort();
async function run(status, songId, task) {
    if (state.status !== 'idle')
        throw new Error(state.status === 'drawing' ? sxT("7Am7h-hYHxwp4FZRqIdJGTK3i32F_4") : sxT("FjqJ5EYVovPF1RINfRx407T3Jp7WYVLo"));
    controller = new AbortController();
    Object.assign(state, { status, kind: status, songId, count: 0, result: '', error: '' });
    emit();
    try {
        await task(controller.signal);
        state.result = 'ok';
    }
    catch (error) {
        state.result = controller.signal.aborted ? '' : 'bad';
        state.error = controller.signal.aborted ? '' : errorText(error);
    }
    finally {
        controller = null;
        state.status = 'idle';
        emit();
    }
    return state.result === 'ok';
}
function writeSong({ who, other, focus, voice, language, customLanguage, direction }) {
    return run('writing', '', async (signal) => {
        if ((await listSongs()).length >= MAX_SONGS)
            throw new Error((sxT("pNRH3V6Owe4") + String(MAX_SONGS) + sxT("EX-gvwcz1frVeqyygH3nf3bgCp7VtlLo")));
        const partner = other && (focus !== 'self' || voice === 'duet') ? { name: other.name, text: await other.text(who.name) } : other ? { name: other.name, text: '' } : null;
        const request = buildSongRequest({ subject: { name: who.name, text: await who.text(other?.name || '') }, other: partner, focus, voice, language, customLanguage, direction, coverFormat: getSettings().image.format });
        const raw = await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal, onText: text => { state.count = text.length; emit(); } });
        const song = parseSongReply(raw);
        const at = Date.now();
        const id = `s${at.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
        if (!await saveSong({ ...song, id, at, owner: { name: who.name, keys: who.keys }, other: partner && (focus !== 'self' || voice === 'duet') ? partner.name : '', focus, voice, language: language === 'custom' ? customLanguage : language, image: null, audio: null }))
            throw new Error(sxT("veqtRV2veTMBP1jnv_aWw0jxl1dCr3K_eClI2iNNi8FNQgvwd8v"));
        state.songId = id;
    });
}
function drawCover(id, cover) {
    const { backend, format } = getSettings().image;
    return run('drawing', id, async (signal) => {
        const url = await drawAvatar({ backend, prompt: cover, format, signal, folder: sxT("OSjCgVEe4XC") });
        await patchSong(id, { cover, image: /^data:/i.test(url) ? { path: '', dataUrl: url } : { path: url, dataUrl: '' } });
    });
}
const drawing = () => state.kind === 'drawing';
trackTask({
    key: 'song',
    texts: { get busy() { return drawing() ? sxT("rSgsc3JRL6a") : sxT("Z6iIZf2r"); }, get ok() { return drawing() ? sxT("SO6Ouyxun_TNuy") : sxT("LnkEd4z-pBk"); }, get bad() { return drawing() ? sxT("SO6OupZPkCyCby") : sxT("LnkrRu6gCfQ"); } },
    state: () => ({ busy: state.status !== 'idle', ok: state.result ? state.result === 'ok' : undefined, count: state.status === 'writing' ? state.count : 0 }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-song-body')?.offsetParent,
});
let working = null;
const addedText = audio => (!audio ? sxT("Ib6wLt0XukE9D3XK") : !sunoSong(audio) ? sxT("5U9PAkYw4A1fITc0t-0yCyJUqVf") : canEmbed() ? sxT("FDI_vSu8lHXlQVX67vT8pNUhh-8ckMnrLMiOopET5P7C5_Q7ZTJReqXTP6aK8zCLxjuxncMZfs8KCI") : sxT("jWZG8jHvlACBqw"));
function renderSongTab({ getProfile, getTarget = () => 'user' }) {
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-song-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let notice = { text: '', kind: '' };
    let alive = true;
    let seq = 0;
    let back = working;
    let who = back?.who || null;
    let picked = !!back;
    let other = back?.other || null;
    let stay = '';
    let list = [];
    let song = null;
    let page = null;
    const say = (text, kind = '') => { notice = { text, kind }; paintStatus(); };
    const busy = () => songState().status !== 'idle';
    const form = createForm({
        onWho: next => { who = next; picked = true; settle(true); },
        onOther: next => { other = next; paint(); },
        onChange: () => paint(),
        say,
    });
    function dropPage() { page?.dispose(); page = null; }
    async function show(id) {
        const mine = ++seq;
        try {
            const next = id ? await readSong(id) : null;
            if (mine !== seq || !alive)
                return;
            if (id && !next)
                say(sxT("prp9QIR0kfZm2xOE8VhZO4"), 'error');
            dropPage();
            song = next;
            paint();
            body.scrollTop = 0;
        }
        catch (error) {
            if (alive)
                say(errorText(error), 'error');
        }
    }
    async function settle(keepForm = false) {
        const mine = ++seq;
        try {
            const before = who;
            if (!picked)
                who = resultWho(getProfile(), getTarget()) || await currentWho();
            if (before && !isAbout(before, who))
                stay = '';
            const resumed = back;
            const next = resumed ? resumed.other : who ? await defaultOther(who).catch(() => null) : null;
            const songs = await listSongs().catch(error => { say(errorText(error), 'error'); return []; });
            if (mine !== seq || !alive)
                return;
            other = next;
            list = songs;
            if (resumed) {
                back = null;
                const state = songState();
                if (state.status === 'idle')
                    working = null;
                if (state.result === 'bad')
                    say(state.error, 'error');
                if (state.songId) {
                    await show(state.songId);
                    return;
                }
                keepForm = true;
            }
            const still = song && list.some(item => item.key === song.id) && (song.id === stay || isAbout(song.owner, who));
            const newest = keepForm ? null : list.find(item => isAbout(item, who));
            if (still && !keepForm) {
                paint();
                return;
            }
            if (newest) {
                await show(newest.key);
                return;
            }
            dropPage();
            song = null;
            paint();
        }
        catch (error) {
            if (alive)
                say(errorText(error), 'error');
        }
    }
    const updated = next => {
        if (!alive)
            return;
        const player = song?.audio?.url !== next.audio?.url;
        song = next;
        if (player)
            dropPage();
        paint();
    };
    const sheets = () => import("./sheets.js?v=0.72.1");
    const suno = async () => (await import("./sunoSheet.js?v=0.72.1")).openSunoSheet(song);
    const audio = async () => (await sheets()).openAudioSheet(song, next => { say(addedText(next.audio), 'ok'); updated(next); });
    const cover = async () => {
        if (busy()) {
            say(sxT("WzulmdVpl1mLvCxsqU8XOKr6qVf"));
            return;
        }
        (await sheets()).openCoverSheet(song, { onStart: () => { working = { who, other }; notice = { text: '', kind: '' }; paintStatus(); }, onDone: updated });
    };
    const openList = async () => {
        try {
            await (await sheets()).openSongList({ who, current: song?.id || '', onPick: id => { notice = { text: '', kind: '' }; stay = id; show(id); }, onDeleted: async (id) => {
                    list = list.filter(item => item.key !== id);
                    if (song?.id !== id) {
                        paint();
                        return;
                    }
                    await show(list.find(item => isAbout(item, who))?.key || '');
                } });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    };
    function startNew() { notice = { text: '', kind: '' }; seq += 1; dropPage(); song = null; paint(); body.scrollTop = 0; }
    async function write() {
        notice = { text: '', kind: '' };
        if (!busy())
            working = { who, other };
        try {
            if (await writeSong({ who, other, ...form.values(other) }))
                form.clear();
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    function paintStatus() {
        const state = songState();
        status.dataset.kind = '';
        if (state.status === 'writing')
            status.textContent = (sxT("6JSv-d6gYff") + String(state.count ? (sxT("afqVz9hR4YrZKlYq") + String(formatCount(state.count)) + sxT("v_cnTw")) : '…'));
        else if (state.status === 'drawing')
            status.textContent = (sxT("BZTLty") + String(backendName(getSettings().image.backend)) + sxT("Y8T3FO2ROQ4"));
        else if (notice.text) {
            status.textContent = notice.text;
            status.dataset.kind = notice.kind;
        }
        else
            status.textContent = '';
    }
    function paintFoot() {
        const button = (text, onClick, primary = false, disabled = false) => h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text, disabled, on: { click: onClick } });
        const row = (...buttons) => { foot.hidden = !buttons.length; foot.replaceChildren(...(buttons.length ? [h('div', { class: 'sx-row-btns' }, buttons)] : [])); };
        if (busy())
            row(button(sxT("xZujP4"), stopSong));
        else if (!song)
            row(list.length ? button(sxT("2NBad1t6z5v"), openList) : null, button(sxT("BB2QEUzz"), write, true, !who));
        else if (song.audio)
            row();
        else
            row(button(sxT("VvhzutHQ-EkI8w"), audio), button(sxT("uYIrfRGzOwGUEhVJbP8tviAv"), suno, true));
    }
    function paint() {
        paintStatus();
        paintFoot();
        if (!song) {
            form.paint({ who, other, busy: songState().status === 'writing' });
            if (form.node.parentNode !== body)
                replace(body, form.node);
            return;
        }
        if (!page) {
            page = renderSong(song, { onList: openList, onNew: startNew, onCover: cover, onAudio: audio, onSuno: suno, say });
            replace(body, page.nodes);
        }
        else
            page.setCover(song);
        page.setCount(list.length);
        page.setBusy(songState().status === 'writing');
    }
    let last = songState().status;
    const unwatch = watchSong(async (state) => {
        if (!alive)
            return;
        const finished = last !== 'idle' && state.status === 'idle';
        last = state.status;
        if (!finished) {
            if (state.count)
                paintStatus();
            else
                paint();
            return;
        }
        const done = working;
        working = null;
        if (state.result === 'bad')
            say(state.error, 'error');
        if (state.result !== 'ok') {
            paint();
            return;
        }
        try {
            list = await listSongs();
        }
        catch { }
        if (!alive)
            return;
        if (state.kind === 'writing') {
            if (done && !isAbout(done.who, who)) {
                say((sxT("XOk") + String(done.who.name) + sxT("Dw-jVIczm6ksXFQ-fRoRFQ_bepzWplLo")), 'ok');
            }
            else {
                await show(state.songId);
                return;
            }
        }
        if (song?.id === state.songId) {
            const next = await readSong(state.songId).catch(() => null);
            if (next && alive) {
                song = next;
            }
        }
        paint();
    });
    return {
        status, body, foot,
        repaint() { notice = { text: '', kind: '' }; settle(!song && form.node.isConnected); },
        setPersona(persona) {
            notice = { text: '', kind: '' };
            back = null;
            if (persona?.id) {
                who = personaWho(persona);
                picked = true;
                stay = '';
                dropPage();
                song = null;
            }
            settle();
        },
        dispose() { alive = false; unwatch(); dropPage(); },
    };
}
const view = Object.freeze(Object.defineProperty({
    __proto__: null,
    renderSongTab
}, Symbol.toStringTag, { value: 'Module' }));
export { aboutOf as a, dropAudio as b, readSongLink as c, deleteSong as d, playable as e, drawCover as f, genderOf as g, isAbout as i, listSongs as l, patchSong as p, readSong as r, uploadAudio as u, view as v };
