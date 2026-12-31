import { sxT } from "../textTable.js?v=0.77.0";
import { r as requestHeaders } from "./boot.js?v=0.77.0";
import { W as makeShelf } from "./chat.js?v=0.77.0";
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
const SPOKEN = new RegExp(sxT("-TZmLp4kMEhrfRvAAWisept05ErDJN02jXkIfRHe0W_IUhUpGxHr_tctHZmzTVPGhu9ddzbUGsSQbk3Mp11uEyHoX_6oxS8rXY32HPonQbGZ1PTu-ZmfHV6VIEg5C50MxTrhufGeXGbz3JvBHHONh5BWq7gNYBIzD_xkfgjgCaK8ckbX7SYsLWfzx027OSrVtMXY1egXDMCOm51j9aC7rSnfMUxfFRPnvaP_BWjqZ9qYHnmm8iiwavToPqLEV5nbo3JcZcAcqA7vyoPQZfxRh2sDuM5gRL8SKtmi6cz4KID1luiXCZXQhczVXXQmmIM35a_b6QzLQ2S6DsP328CdhMSSBIDA3WvChvQKEdcDr22n6pdH1LwyRHe6hBw7dTifwY7YeqlbOFvbdHn0rrtIwMm8RdxefcHrFeAbHO0a-48OX9cgPWZn5aVwcHC2gEVu-U6GBDzSQi35S83R"), "i");
const SPOKEN_NOTE = new RegExp(sxT("2EFvxlmjkev-o0a9Qpl_VHKnqJUgId4zgOriudlnSQeLx4bOaUMNnJ0T3uN4w9dPFV_kDpVwHWItZl6UXY9NM4i-IQWrorQ-m7KwaR5mrB96GMWm1jvzDH-fnRQ8FaDcC4PIH71bgBY5rTQtd3fmRuAOIQh3xPBcP-FhK5T0hmLGOZuCpe2XsQHZoqSngkTLOR2XpkA0h2T5sBvifWNdFeo1gh0afQ4uU6cVyUVemZsBKirTx9SKDNRNNm8eVUzz6HRB-OiNbPwYfgRJpuAColCVKY8gM3r4fmntJO8meyiwu9O_wFN6TPr8EmpvBn-GpFYvyrPjlDLq3BcXh_i3rrG8xwKO4xqLWczJ6Hc9A2xD8udWcha"), "i");
const WANT_SPOKEN = new RegExp(sxT("v7wXAEr_wT1tYCtn3bkLLu8y8jk3GA_BH5b-DDvTYf7nuqscBBlYRNom5JtTqhe8NQHe1Gg7W-i1Bn-cxKmAOHhRn3fRxofcbzCR9VkO9SfSSQBM-V80nxO-mKYcvqDVRC-ZA1XUc-Dxzfa-xljCJiVFoKc3UX7j6IWO_ApRkUKmLWcCOrwqqckDPACzy24IkF4CIulkoKYXH9TvBpMvvZRoT1sMS0hJTMHYq-cKX-hQ3aJdBPlsucp7yYqIvMlaVJmLg1tLDmEcM26L2Pzt-fonB_7xpUgv"), "i");
const REFUSE = new RegExp(sxT("E1hpIwlLlyQX6ZYIVFQCmM6o5-TFe2f5tb4wRaFz090a8Os4d6FrEuxDMR2aHVMerMIII7Mu6jo5KbXGrJDbpzccWmZw3PGr-wM0tfISpWw7njqjK6DtogL9XeMIZLvnazr9ZUugSFbC2Qg3ZuIvDvpR97I_E2YWPvJJ8r-rf8tX6n53gfDBRmD2b4CNu-_VfGr64QD2Ibbq-tyLyOT7076FUSPLxqymt8spyIEsD995EJHouzXsISHk-MAF2VKDzHvnpbUxa6bpTotBsZfvo8daDJZK89BGRqycp6iNGlRn-NjfNPDNdpcPVsPltjqrRSq7B5BOKqsb-xqsglHcrRP9fCCHRsupb7-KE2YFhphQbBDqSOpIVgC9K4Zp5UhDJKrUQeKhlgh-Csft9NzY2TJvf0kGkBKKoTHbMLC9kxHbU24uf79eA_3V2039BaZZsSHf-Ggo"), "gi");
const wantsSpoken = (direction) => WANT_SPOKEN.test(String(direction ?? "").replace(REFUSE, ""));
const dropSpoken = (value) => (SPOKEN.test(String(value ?? "")) ? String(value).split(new RegExp(sxT("NCXfz0Gu2u1piy5q"), "")).map((part) => part.trim()).filter((part) => part && !SPOKEN.test(part)).join(", ") : String(value ?? ""));
function singLyrics(value) {
    const out = [];
    for (const line of String(value ?? "").split("\n")) {
        const tag = line.match(TAG_LINE);
        if (!tag) {
            out.push(line.replace(new RegExp(sxT("-22o4ZWKWAxByAtZa6KcCRsbfPcENNzFfZKXHTFhSHtekTE6AsQg5lca9SPaX4"), "g"), (whole, inner) => (SPOKEN_NOTE.test(inner.trim()) ? "" : whole)).replace(/^\s+|\s+$/g, ""));
            continue;
        }
        if (!SPOKEN.test(tag[1])) {
            out.push(line);
            continue;
        }
        const at = tag[1].search(/[:|]|\s[-–—]\s/);
        const head = (at < 0 ? tag[1] : tag[1].slice(0, at)).replace(/\bspoken(?:[- ]word)?\b/i, "").replace(/\s+/g, " ").trim();
        if (classifySongTag(head).kind !== "section")
            continue;
        const cue = at < 0 ? "" : dropSpoken(tag[1].slice(at).replace(/^[\s:|–—-]+/, ""));
        out.push(`[${head}${cue ? `: ${cue}` : ""}]`);
    }
    return out.join("\n");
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
export { MAX_SONGS as M, dropSpoken as a, sungLines as b, listSongs as c, driftLines as d, saveSong as e, deleteSong as f, dropAudio as g, lyricSections as l, patchSong as p, readSong as r, singLyrics as s, tidyLyrics as t, uploadAudio as u, wantsSpoken as w };
