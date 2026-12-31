import { sxT } from "../textTable.js?v=0.74.0";
import { r as requestHeaders } from "./boot.js?v=0.74.0";
import { W as makeShelf } from "./chat.js?v=0.74.0";
const MAX_SONGS = 200;
const songs = makeShelf('song', MAX_SONGS);
const listSongs = () => songs.list();
const readSong = id => songs.get(id);
const saveSong = song => songs.save(song.id, song, { at: song.at, title: song.title, name: song.owner.name, focus: song.focus, other: song.other, keys: song.owner.keys, tracks: song.versions?.length || (song.audio ? 1 : 0) });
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
    for (const audio of [song?.audio, ...(song?.versions || [])])
        await dropAudio(audio);
}
const LANGUAGES = Object.freeze([['zh', sxT("Ae9pzy")], ['ja', sxT("EGtxDw")], ['en', sxT("k0bxDw")], ['ko', sxT("_gqxDw")], ['custom', sxT("o1Kppv2r")]]);
const focusOptions = (who, other) => [
    { value: 'self', title: ("" + String(who) + sxT("_LJAXy")), sub: sxT("UvM6hRj7L8Dgrbw7dEmplZ-fmHf4cq3wBum") },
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
export { LANGUAGES as L, MAX_SONGS as M, aboutOf as a, dropAudio as b, coverOf as c, deleteSong as d, focusOptions as f, genderOf as g, listSongs as l, patchSong as p, readSong as r, saveSong as s, uploadAudio as u, voiceOptions as v };
