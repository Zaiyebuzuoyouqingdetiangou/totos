import { sxT } from "../textTable.js?v=0.76.0";
import { z as personaById, t as fieldValue, q as splitSections, r as readPersona, X as currentPersona, L as h, e as errorText, O as icon, P as replace, U as copyText, V as formatCount } from "./idle.js?v=0.76.0";
import { e as getSettings, h as readUi, w as writeUi, r as requestHeaders, V as VERSION } from "./boot.js?v=0.76.0";
import { d as drawAvatar, b as backendName } from "./backends.js?v=0.76.0";
import { L as LANGUAGES, f as focusOptions, v as voiceOptions, a as aboutOf, g as genderOf, c as coverOf, r as readSong, p as patchSong, l as listSongs, M as MAX_SONGS, s as saveSong } from "./labels.js?v=0.76.0";
import { bF as rememberedVerse, k as getJob, aq as readJson, a3 as writeJson, Y as sendChat } from "./chat.js?v=0.76.0";
import { writtenTo, keyOf, keyOfName, keyForLore } from "./store.js?v=0.76.0";
import { an as loreText, aq as readCurrentBooks, E as skippedEntriesOf, ao as loreCandidates, o as openSheet, r as radioGroup, ap as pickLorePerson, ar as trackState, ak as trackTask, as as setTrack, at as isOn } from "./panel.js?v=0.76.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.76.0";
const ROOM = 12000;
const LEFT_OUT$1 = new RegExp(sxT("Ak01Vj-2HFPWWaZHAXoanT-HB7ZKzc5tG6SoEarkiGMd3K1LsAa9ed6RRW5eAP9E8EVuElla-Vu-odiNwLYLuO0r9L15CQDKt44OiBch-rCMOZ_x_tyQqwAv29oAfOB6OcaJF6J_VWgjTA2ueAiSKkUbqx8IVsdjKPImkCfWA4kEum7UP9Q_OlqFFX03WLk2kRJ53afvwpkixYHLxY3P2rKpHPPSmtDTqmzlNZM-te4xNCACbsxxIm359aiPCL7Lo9Dm8WG0_oAMC7t4UfCBvPlohhdHDVJsH7kzYi8udH6oc966wSPI6AYZQE_l6ggl3pI2Sg0dnjl0tm14GxBtpWQXW6ctZYykKgU"), "i");
const INTIMATE = /NSFW/i;
const namesOf = name => [...new Set([name, ...String(name).split(new RegExp(sxT("0BFpfMGzRyenKcXpaj8B8Cog"), ""))])].map(part => part.trim()).filter(part => part.length >= 2);
function entriesAbout(books, { name, own = null, isCard = false, room = ROOM }) {
    const names = namesOf(name);
    const says = text => names.some(part => String(text).toLowerCase().includes(part.toLowerCase())) || (isCard && /\{\{char\}\}|<char>/i.test(text));
    const found = [[], []];
    for (const book of books)
        for (const entry of book.entries) {
            const content = String(entry.content || '').trim();
            if (!entry.enabled || !content || (own && own.book === book.name && String(own.uid) === String(entry.uid)) || INTIMATE.test(entry.title) || LEFT_OUT$1.test(`${entry.title}\n${content}`))
                continue;
            if (says(entry.title) || (entry.keys || []).some(says))
                found[0].push({ title: entry.title, content });
            else if (says(content))
                found[1].push({ title: entry.title, content });
        }
    let left = room;
    return found.flat().filter(entry => {
        const size = entry.title.length + entry.content.length;
        if (size > left)
            return false;
        left -= size;
        return true;
    });
}
async function loreMaterial(item, name) {
    const own = await loreText(item);
    const { books } = await readCurrentBooks();
    const skipped = getSettings().reference.skippedBooks || [];
    const used = books.filter(book => !skipped.includes(book.name)).map(book => { const off = new Set(skippedEntriesOf(book.name)); return { name: book.name, entries: book.entries.filter(entry => !off.has(String(entry.uid))) }; });
    const more = entriesAbout(used, { name, own: item.card ? null : { book: item.book, uid: item.uid }, isCard: !!item.card });
    return [own, ...more.map(entry => (entry.title ? `## ${entry.title}\n${entry.content}` : entry.content))].join('\n\n');
}
const personaKey = id => `u:${id}`;
const plain$1 = name => String(name || '').split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim();
const named = (text, user, char) => String(text || '').replace(/\{\{user\}\}/gi, user || sxT("SHyPzy")).replace(/\{\{char\}\}/gi, char || sxT("SHyPzy")).replace(/<user>/gi, user || sxT("SHyPzy")).replace(/<char>/gi, char || sxT("SHyPzy"));
const LEFT_OUT = new Set([sxT("VqYU-B5QkvXq-I"), 'NSFW']);
function resultWho(output, target) {
    if (!String(output || '').trim() || target === 'npc')
        return null;
    const side = target === 'char' ? 'char' : 'user';
    const written = side === 'user' ? writtenTo({ personaId: '' }, output, id => !!personaById(id)) : '';
    const name = plain$1(fieldValue(output, sxT("yYS1qI"))) || personaById(written)?.name || sxT("uXNWE__i");
    const kept = splitSections(output).filter(item => !LEFT_OUT.has(item.title)).map(item => (item.title ? (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)) : item.body)).join('\n\n');
    return { kind: 'result', name, label: sxT("B1L-W5vS41hKuy"), side, keys: [keyOf(output), ...(written ? [personaKey(written)] : [])],
        text: async (other) => (side === 'user' ? named(kept, name, other) : named(kept, other, name)) };
}
function personaWho({ id, name }, label = '') {
    const own = personaById(id)?.name || name || sxT("uXNWE__i");
    const verse = rememberedVerse(id);
    return { kind: 'persona', id, name: plain$1(own), label: label || sxT("QrrsHSny6nn8DdKN"), side: 'user', keys: [personaKey(id), ...(verse ? [keyOfName(plain$1(own), verse)] : [])], text: other => personaText(id, plain$1(own), other) };
}
async function personaText(id, name, other) {
    const persona = await readPersona(id);
    if (!persona)
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    const { readWholePersona } = await import("./panel.js?v=0.76.0").then(n => n.aL);
    const { description, moved } = await readWholePersona(persona);
    const text = [description, ...moved.filter(item => !LEFT_OUT.has(item.title)).map(item => (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)))].filter(Boolean).join('\n\n');
    return named(text, name, other);
}
async function currentWho() {
    const persona = await currentPersona();
    return persona ? personaWho(persona, sxT("7i-G8aSa6nn8DdKN")) : null;
}
const loreWho = item => ({ kind: 'lore', item, name: plain$1(item.name), label: item.card ? sxT("C1xSB1oP") : (sxT("4Y-GgqRkhn4") + String(item.book) + sxT("Xqk")), side: 'char', keys: [keyForLore(item)], text: async (other) => named(await loreMaterial(item, plain$1(item.name)), other, plain$1(item.name)) });
async function defaultOther(who) {
    if (who.side === 'char')
        return currentWho();
    const { available, list } = await loreCandidates();
    const first = available ? list.find(item => item.card) || list.find(item => item.likely) : null;
    return first ? loreWho(first) : null;
}
const isAbout = (entry, who) => !!who && (entry.keys || []).some(key => who.keys.includes(key));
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
        const row = (label, value, onClick) => h('button', { type: 'button', class: 'sx-song-row', disabled: busy, on: { click: onClick } }, h('span', { text: label }), h('b', { text: value }), icon('right', 16));
        const picked = (options, value) => options.find(option => option.value === value) || options[0];
        const partner = who && other && who.side === 'user' && (now.focus !== 'self' || now.voice === 'duet');
        replace(rows, row(sxT("BBKOKjO8"), who?.name || sxT("qpi9njOkDBk"), () => pickWho(who)), who ? row(sxT("BBKQEKDi"), picked(focus, now.focus).title, () => (focus.length > 1 ? choose(sxT("BBKQEKDi"), focus, now.focus, value => keep({ focus: value })) : say(sxT("pPAS6Y44Eifmo6-phGEZMllVOwRFRfQiqTVDDW6hMhQhkrzFMXz8fVoiQqTYA4")))) : null, partner ? row(sxT("gZB5VI"), other.name, () => { fromCard(onOther, other.item); }) : null, row(sxT("Lnpn8nBE8WG"), languageName(pref), () => chooseLanguage(pref, keep)), who ? row(sxT("GXPFV0oq"), picked(voice, now.voice).title, () => choose(sxT("GXPFV0oq"), voice, now.voice, value => keep(value === 'duet' && now.focus === 'self' ? { voice: value, focus: 'both' } : { voice: value }))) : null);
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
        onState?.(playing, audio.ended);
    };
    const start = () => audio.play().catch(error => {
        if (alive && error?.name !== 'NotAllowedError' && error?.name !== 'AbortError')
            onError?.();
    });
    play.addEventListener('click', () => {
        if (!audio.paused && !audio.ended)
            audio.pause();
        else
            start();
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
        play: start,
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
function renderSong(song, { onList, onNew, onCover, onAudio, onSuno, onVersion, say }) {
    const tick = button => {
        const mark = button.querySelector('svg');
        if (button.dataset.ticked || !mark)
            return;
        button.dataset.ticked = '1';
        const done = icon('check', 16);
        mark.replaceWith(done);
        setTimeout(() => { done.replaceWith(mark); delete button.dataset.ticked; }, 2000);
    };
    const copy = async (text, what, button) => {
        if (!await copyText(text)) {
            say(sxT("VSc6M1uPAIx8Pyo1ru4I-FbJH-eJVz88xZ-0P2JY9apPzLwnd8v"), 'error');
            return;
        }
        say(("" + String(what) + sxT("pOQr-9Y2lACBqw")), 'ok');
        tick(button);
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
        onState: (playing, ended) => {
            deck.dataset.playing = String(playing);
            if (playing)
                say('');
            trackState({ playing, ended });
        },
        onError: () => say(song.audio.kind === 'link' ? sxT("l4JEXfLsGUyZKu797QjpRBFG_1JTqlz-bvu1gcqBfCAOCnB1MC5qn_RyyouMgGycMj5ji_qG1e-XSEn6ASVafI") : sxT("o0DuSjkD_pMc_H3adP3PE93on2SsdRjEJcjyOnRmOat9cw_c0x-fUy"), 'error'),
    }) : null;
    const disc = player && !suno;
    if (disc)
        deck.dataset.audio = '';
    const vocal = [gender, song.vocalDescription].filter(Boolean);
    const voice = song.vocalDescription ? h('button', { type: 'button', class: 'sx-song-voice', attrs: { 'aria-label': sxT("sS2odUOk9-I") }, on: { click: event => copy(vocal.join(sxT("X67")), sxT("ei3BTI"), event.currentTarget) } }, h('span', { text: vocal.join(' · ') }), icon('copy', 16)) : null;
    deck.append(h('div', { class: 'sx-song-record' }, sleeve, disc ? h('span', { class: 'sx-song-disc', attrs: { 'aria-hidden': 'true' } }) : null), h('div', { class: 'sx-song-now' }, h('b', { text: song.title }), h('small', { text: [about, disc ? gender : ''].filter(Boolean).join(' · ') }), disc ? player.node : [voice, player ? null : coverLink]));
    const under = player ? h('div', { class: 'sx-song-under' }, coverLink, link(sxT("yEpZYfLS"), onAudio), link(sxT("uYIrfRGzOwGUEhVJbP8tviAv"), onSuno), suno && canEmbed() ? h('a', { class: 'sx-song-link', href: suno.page, target: '_blank', rel: 'noopener noreferrer', text: sxT("RGYodKCzSi2lRDf-KxMbQ4") }) : null) : null;
    const wait = h('div', { class: 'sx-song-wait', hidden: true, attrs: { role: 'status' } }, icon('music', 20), h('div', null, h('b', { text: sxT("hFsPd2GzUS1JRD671L_Mt4") }), h('small', { text: sxT("HUpFiB-0VQbfGIswQzD87VvGVkiAdqm2_5qFpy") })));
    const versions = h('div', { class: 'sx-song-vers', attrs: { role: 'group', 'aria-label': sxT("BerB-lpkNFQ") } });
    const setVersions = next => {
        versions.hidden = !(next.versions?.length > 1);
        replace(versions, versions.hidden ? null : next.versions.map((audio, at) => h('button', { type: 'button', text: (sxT("Yba") + String(sxT("yutw5dZpluOmvcAPWzA3OV60OqI")[at] || at + 1) + sxT("oby")), attrs: { 'aria-pressed': String(audio.url === song.audio?.url) }, on: { click: () => {
                    if (audio.url !== song.audio?.url)
                        onVersion(audio);
                } } })));
    };
    setVersions(song);
    const drift = song.focus === 'self' ? driftLines(song.lyrics) : 0;
    const words = h('div', { class: 'sx-song-card sx-song-lyrics' }, h('div', { class: 'sx-song-head' }, h('b', { text: sxT("lkK1Dw") }), h('button', { type: 'button', class: 'sx-suno-copy', attrs: { 'aria-label': sxT("sS2od1t6H2f") }, on: { click: event => copy(song.lyrics, sxT("lkK1Dw"), event.currentTarget) } }, icon('copy', 16), sxT("PHSQ44"))), song.cut ? h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: sxT("uSf0ePh_8S8_Jj98FD4IPgxxlFkqJKGDEsAxnsSkLh9U1SbIiYE7jkTl5y4JvbTYEMT393vPdgYkZx56xHf") }) : null, drift ? h('p', { class: 'sx-note', text: (sxT("pJaEdAn4xC8") + String(song.owner.name) + sxT("077KiDGuFNAHUVYq") + String(drift) + sxT("N2ElDYj-xNVnysA2rO7n-8Fe-e6ylMOTMYDuqsdntAqZjbD-dXJKDDY5")) }) : null, lyricSections(song.lyrics).map(part => h('section', null, part.title ? h('h4', { text: part.title }) : null, h('p', { text: part.text }))));
    return {
        nodes: [top, h('div', { class: 'sx-song-card' }, deck, versions, suno ? player.node : null, wait, under), words],
        setCover,
        setCount(count) { total.textContent = (sxT("8HiuaI") + String(count) + sxT("v_CG2y")); pick.setAttribute('aria-label', (sxT("AedbJLGuUeNxKlYq") + String(count) + sxT("v_CG2y"))); },
        setBusy(busy) { fresh.disabled = busy; },
        setVersions,
        track: player && (!suno || canEmbed()) ? { id: song.id, title: song.title, url: song.audio.url, embed: !!suno, node: player.node, play: player.play } : null,
        setMaking(making) { wait.hidden = !making; },
        dispose() { player?.dispose(); },
    };
}
const WAIT = 25000;
class LinkError extends Error {
    constructor(message, kind = 'refused', status = 0) { super(message); this.kind = kind; this.status = status; }
}
function isSuno(address) {
    try {
        const url = new URL(address);
        return url.protocol === 'https:' && /(?:^|\.)suno\.com$/.test(url.hostname) && !url.username;
    }
    catch {
        return false;
    }
}
const scrub = text => String(text || '').replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/[A-Za-z0-9_\-.~+/=]{28,}/g, '…').replace(/\s+/g, ' ').trim().slice(0, 140);
function wordsOf(text) {
    let data = null;
    try {
        data = JSON.parse(text);
    }
    catch {
        return scrub(text);
    }
    const found = [data?.error_description, data?.error?.message, data?.error, data?.detail, data?.message, data].find(value => value && (typeof value === 'string' || value === data));
    return scrub(typeof found === 'string' ? found : JSON.stringify(found));
}
const NO_PROXY = /CORS proxy is disabled/i;
async function timed(address, { wait = WAIT, until, ...init }, signal) {
    const own = new AbortController();
    const stop = () => own.abort();
    signal?.addEventListener('abort', stop, { once: true });
    if (signal?.aborted)
        stop();
    let late = false;
    const timer = setTimeout(() => { late = true; stop(); }, wait);
    try {
        const response = await fetch(address, { ...init, signal: own.signal });
        return { status: response.status, ok: response.ok, headers: response.headers, text: await readAll(response, until) };
    }
    catch (error) {
        if (late)
            throw new LinkError(sxT("6NnmECKoDut8SyjQBDkNky"), 'late');
        throw error;
    }
    finally {
        clearTimeout(timer);
        signal?.removeEventListener('abort', stop);
    }
}
async function readAll(response, until) {
    if (!until || !response.body?.getReader)
        return response.text();
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let text = '';
    for (;;) {
        const { done, value } = await reader.read();
        if (done)
            return text;
        text += decoder.decode(value, { stream: true });
        if (until(text)) {
            reader.cancel().catch(() => { });
            return text;
        }
    }
}
function createNet({ signal, roads: known = {} } = {}) {
    const roads = new Map(Object.entries(known));
    const direct = (address, init) => timed(address, { ...init, mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer' }, signal);
    async function relay(address, init) {
        const answer = await timed(`/proxy/${address}`, { ...init, headers: { ...requestHeaders(), ...init.headers } }, signal);
        if (NO_PROXY.test(answer.text))
            throw new LinkError(sxT("LT5PW5fkD-itFDNvVzbjUf_goBPEidLfqXwOPItMOCIb2eRKCTda72Tk"), 'blocked');
        return answer;
    }
    async function send(address, { once = false, ...init } = {}) {
        if (!isSuno(address))
            throw new LinkError(sxT("mmWNtM3i8OP_zju7ya-0NtUQH1Ix20u4X7q5jOeejmhuhy"), 'odd');
        const { host } = new URL(address);
        const road = roads.get(host);
        if (road === 'relay') {
            try {
                return await relay(address, init);
            }
            catch (error) {
                if (signal?.aborted || error instanceof LinkError)
                    throw error;
                throw new LinkError(sxT("RaxC1CVGOPXiBkHdFNLnkpX_WUX46qWW"), 'blocked');
            }
        }
        try {
            const answer = await direct(address, init);
            roads.set(host, 'direct');
            return answer;
        }
        catch (error) {
            if (signal?.aborted || error instanceof LinkError)
                throw error;
            if (road === 'direct' || once)
                throw new LinkError(sxT("7AU0kb194A1fIsa6RFB_OAO_p4w"), 'blocked');
        }
        let answer;
        try {
            answer = await relay(address, init);
        }
        catch (error) {
            if (signal?.aborted || error instanceof LinkError)
                throw error;
            throw new LinkError(sxT("LT5PW5fkD-itFDNvVzbjUf_goBPEidLfqXwCyoLL2z9YqB2YA4k7X4K4"), 'blocked');
        }
        if ([404, 405].includes(answer.status) && !roads.has(host))
            throw new LinkError(sxT("yBtuIvBRqwXqgZ3aSSz1ZM4jSWI-SisO0napnjgb3jVvIwiDLKSTx4"), 'blocked', answer.status);
        roads.set(host, 'relay');
        return answer;
    }
    return { send, roadOf: address => roads.get(new URL(address).host) || '', roads: () => Object.fromEntries(roads) };
}
function primes(count) {
    const out = [];
    for (let n = 2; out.length < count; n += 1)
        if (out.every(p => n % p))
            out.push(n);
    return out;
}
const fraction = value => ((value - Math.floor(value)) * 4294967296) | 0;
const PRIMES = primes(64);
const K = PRIMES.map(p => fraction(Math.cbrt(p)));
const START = PRIMES.slice(0, 8).map(p => fraction(Math.sqrt(p)));
const turn = (x, n) => (x >>> n) | (x << (32 - n));
function sha256(text) {
    const input = new TextEncoder().encode(text);
    const size = Math.ceil((input.length + 9) / 64) * 64;
    const data = new Uint8Array(size);
    data.set(input);
    data[input.length] = 128;
    const view = new DataView(data.buffer);
    view.setUint32(size - 4, input.length * 8);
    const hash = [...START];
    const w = new Int32Array(64);
    for (let at = 0; at < size; at += 64) {
        for (let i = 0; i < 16; i += 1)
            w[i] = view.getInt32(at + i * 4);
        for (let i = 16; i < 64; i += 1) {
            const a = w[i - 15];
            const b = w[i - 2];
            w[i] = (w[i - 16] + (turn(a, 7) ^ turn(a, 18) ^ (a >>> 3)) + w[i - 7] + (turn(b, 17) ^ turn(b, 19) ^ (b >>> 10))) | 0;
        }
        let [a, b, c, d, e, f, g, h] = hash;
        for (let i = 0; i < 64; i += 1) {
            const one = (h + (turn(e, 6) ^ turn(e, 11) ^ turn(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
            const two = ((turn(a, 2) ^ turn(a, 13) ^ turn(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
            [h, g, f, e, d, c, b, a] = [g, f, e, (d + one) | 0, c, b, a, (one + two) | 0];
        }
        [a, b, c, d, e, f, g, h].forEach((value, i) => { hash[i] = (hash[i] + value) | 0; });
    }
    const out = new Uint8Array(32);
    hash.forEach((value, i) => new DataView(out.buffer).setInt32(i * 4, value));
    return out;
}
const url64 = bytes => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const secret = () => url64(crypto.getRandomValues(new Uint8Array(32)));
const challengeOf = verifier => url64(sha256(verifier));
const RESOURCE = 'https://api.suno.com/mcp';
const SCOPE = 'api:v0 profile:read library:read credits:spend offline_access';
const NOWHERE = 'http://localhost:43117/suno';
const json = text => {
    try {
        return JSON.parse(text);
    }
    catch {
        return null;
    }
};
function good(answer, what) {
    if (!answer.ok)
        throw new LinkError(("" + String(what) + sxT("T67") + String(answer.status) + sxT("Tz7") + String(wordsOf(answer.text) ? (sxT("sE7") + String(wordsOf(answer.text))) : '')), 'refused', answer.status);
    const data = json(answer.text);
    if (!data || typeof data !== 'object')
        throw new LinkError(("" + String(what) + sxT("t2kfZCqZscj4V4E8SP8Zrw")), 'odd');
    return data;
}
const inTT = () => !!globalThis.__TAURITAVERN_HOST__ || !!globalThis.__TAURI_INTERNALS__ || globalThis.location?.protocol === 'tauri:' || globalThis.location?.hostname === 'tauri.localhost';
function returnAddress() {
    const { protocol, hostname } = globalThis.location;
    const home = !inTT() && (protocol === 'https:' || (protocol === 'http:' && ['localhost', '127.0.0.1', '[::1]'].includes(hostname)));
    return home ? new URL('./back.html', new URL("../sunoLink/auth.js", import.meta.url).href).href.split('?')[0] : NOWHERE;
}
async function discover(net) {
    const about = good(await net.send('https://api.suno.com/.well-known/oauth-protected-resource/mcp'), sxT("QtJJBiB_yDRZ3lz23IpRMatA7G2RHI"));
    const issuer = (about.authorization_servers || []).find(isSuno);
    if (!issuer)
        throw new LinkError(sxT("vuEnJ4ripUoefDCtcWcI9MtViVyDbv9BqkmXoUMirAQ"), 'odd');
    const { origin, pathname } = new URL(issuer);
    const doors = good(await net.send(`${origin}/.well-known/oauth-authorization-server${pathname.replace(/\/$/, '')}`), sxT("QtJJBiB_yDRZ3lz23IpRMatAj3X-gy"));
    for (const key of ['authorization_endpoint', 'token_endpoint', 'registration_endpoint'])
        if (!isSuno(doors[key]))
            throw new LinkError(sxT("Hmm9EZUFOd0VK9aEBNaQiddYuHiuQ1cj"), 'odd');
    return doors;
}
async function register(net, doors, back = returnAddress()) {
    const ask = to => net.send(doors.registration_endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ client_name: 'Suxiang for SillyTavern', redirect_uris: [to], grant_types: ['authorization_code', 'refresh_token'], response_types: ['code'], token_endpoint_auth_method: 'none', scope: SCOPE }),
    });
    let to = back;
    let answer = await ask(to);
    if ([400, 422].includes(answer.status) && to !== NOWHERE) {
        to = NOWHERE;
        answer = await ask(to);
    }
    const { client_id: client } = good(answer, sxT("9BFwfWCzlyn2E6_lVcmGrjUf"));
    if (!client)
        throw new LinkError(sxT("dtDbBCEXAAl10oDZOTOrPRMm"), 'odd');
    return { client: String(client), back: to };
}
function startLogin(doors, { client, back }) {
    const verifier = secret();
    const state = secret();
    const url = new URL(doors.authorization_endpoint);
    for (const [key, value] of Object.entries({ response_type: 'code', client_id: client, redirect_uri: back, code_challenge: challengeOf(verifier), code_challenge_method: 'S256', state, scope: SCOPE, resource: RESOURCE }))
        url.searchParams.set(key, value);
    return { url: url.href, verifier, state, client, back, auto: back !== NOWHERE };
}
function readReturn(text, login) {
    const found = String(text || '').trim();
    const query = found.includes('?') ? found.slice(found.indexOf('?') + 1).split('#')[0] : found;
    const params = new URLSearchParams(query.replace(/\s+/g, ''));
    if (params.get('error'))
        throw new LinkError(params.get('error') === 'access_denied' ? sxT("iveGt-TV7FiHmalTRNfVctXVsS_Adv4cJxaT2w") : (sxT("ijz668bSuqz4uops6ka") + String(wordsOf(params.get('error_description') || params.get('error')))));
    const code = params.get('code');
    if (!code)
        throw new LinkError(sxT("-rUncc0o28d_KfQFZNo-fh9ATGVl-UGxwA3NhEEz7AMEcEXSoQL1NzZkMv5YyDdJDU1Ts96ydgEOPW0M"), 'odd');
    if (params.get('state') !== login.state)
        throw new LinkError(sxT("VwtVliNzcOYQ9H4g58r-QlgUPqxN_qOi9teMv1ICLPSiG40o-GDo5r1nBGHDjgX_7NmIp4"), 'odd');
    return code;
}
async function form(net, address, fields) {
    const json = net.roadOf(address) === 'relay' && !inTT();
    return net.send(address, { method: 'POST', once: true, headers: { 'Content-Type': json ? 'application/json' : 'application/x-www-form-urlencoded', Accept: 'application/json' }, body: json ? JSON.stringify(fields) : new URLSearchParams(fields).toString() });
}
function passOf(data, before = '') {
    if (!data.access_token)
        throw new LinkError(sxT("mSy5bri1SP2dPtzN"), 'odd');
    return { access: String(data.access_token), refresh: String(data.refresh_token || before), until: Date.now() + (Number(data.expires_in) || 3600) * 1000 };
}
async function exchange(net, doors, login, code) {
    return passOf(good(await form(net, doors.token_endpoint, { grant_type: 'authorization_code', code, redirect_uri: login.back, client_id: login.client, code_verifier: login.verifier, resource: RESOURCE }), sxT("9e2nfQ0VShY4c15SadBaR0iIKv4")));
}
async function renew(net, address, { client, refresh }) {
    return passOf(good(await form(net, address, { grant_type: 'refresh_token', refresh_token: refresh, client_id: client, resource: RESOURCE }), sxT("hFsPd2GzUS1JRSbXA78aTI")), refresh);
}
async function revoke(net, address, client, token) {
    if (!token || !isSuno(address))
        return;
    try {
        await form(net, address, { token, client_id: client });
    }
    catch { }
}
const PROTOCOL = '2025-06-18';
function messageOf(text, id) {
    const tries = [text, ...text.split(/\r?\n\r?\n/).map(part => part.split(/\r?\n/).filter(line => line.startsWith('data:')).map(line => line.slice(5).trim()).join('\n'))];
    for (const piece of tries) {
        if (!piece)
            continue;
        try {
            const found = [JSON.parse(piece)].flat().find(item => item?.id === id);
            if (found)
                return found;
        }
        catch { }
    }
    return null;
}
function createClient(net, token) {
    let count = 0;
    let session = '';
    let protocol = '';
    async function post(message, wait) {
        const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', Authorization: `Bearer ${token}` };
        if (session)
            headers['Mcp-Session-Id'] = session;
        if (protocol)
            headers['MCP-Protocol-Version'] = protocol;
        const answer = await net.send(RESOURCE, { method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', ...message }), until: message.id ? text => !!messageOf(text, message.id) : undefined, ...(wait ? { wait } : {}) });
        if (!answer.ok)
            throw new LinkError(`${answer.status}${wordsOf(answer.text) ? (sxT("sE7") + String(wordsOf(answer.text))) : ''}`, 'refused', answer.status);
        session ||= answer.headers.get('mcp-session-id') || '';
        return answer;
    }
    async function ask(method, params, wait) {
        const id = count += 1;
        const { text } = await post({ id, method, params }, wait);
        const message = messageOf(text, id);
        if (!message)
            throw new LinkError(sxT("pILf4DkHH9RHXFuXHKf"), 'odd');
        if (message.error)
            throw new LinkError(wordsOf(JSON.stringify(message)), 'refused');
        return message.result || {};
    }
    return {
        async open() {
            const hello = await ask('initialize', { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: 'suxiang', version: VERSION } });
            protocol = hello.protocolVersion || PROTOCOL;
            await post({ method: 'notifications/initialized' });
        },
        async tools() {
            const list = [];
            let cursor;
            for (let page = 0; page < 5; page += 1) {
                const result = await ask('tools/list', cursor ? { cursor } : {});
                list.push(...(result.tools || []));
                cursor = result.nextCursor;
                if (!cursor)
                    break;
            }
            return list;
        },
        async use(name, args = {}, wait = 0) {
            const result = await ask('tools/call', { name, arguments: args }, wait);
            const text = (result.content || []).map(item => item?.text || '').join('\n');
            if (result.isError)
                throw new LinkError(wordsOf(text) || sxT("Fp3w8dr3I-8"), 'refused', Number(/\b([45]\d\d)\b/.exec(text)?.[1]) || 0);
            return result.structuredContent || (() => {
                try {
                    return JSON.parse(text);
                }
                catch {
                    return text;
                }
            })();
        },
    };
}
const plain = item => String(item?.name).replace(/[.\-/]/g, '_');
function toolOf(tools, ...words) {
    const tool = tools.find(item => new RegExp(`${words.join('_?')}$`, 'i').test(plain(item)));
    return tool ? { name: tool.name, takes: key => !!tool.inputSchema?.properties?.[key] } : null;
}
function creditsLeft(data) {
    const seen = [];
    (function walk(value, path) {
        if (seen.length > 200 || !value || typeof value !== 'object')
            return;
        for (const [key, next] of Object.entries(value)) {
            const at = `${path}.${key}`.toLowerCase();
            if (typeof next === 'number')
                seen.push([at, next]);
            else
                walk(next, at);
        }
    })(data, '');
    const pick = seen.find(([at]) => /credit/.test(at) && /(?:remaining|left|balance|available)/.test(at));
    return pick ? pick[1] : null;
}
const FILE = 'sunolink';
const LOGIN_KEEPS = 15 * 60 * 1000;
const GONE = sxT("pu1gNNqO3CQsoUPH40rdImM5yYJbK2EEGuVOVKmJwBzDiWkG");
let saved;
let net = null;
let live = null;
let renewing = null;
async function read() {
    if (saved === undefined)
        saved = await readJson(FILE);
    net ||= createNet({ roads: saved?.roads });
    return saved;
}
async function keep(next) {
    saved = next;
    live = null;
    return writeJson(FILE, next);
}
async function linkState() {
    const now = await read();
    if (now?.access)
        return 'on';
    return now?.login && Date.now() - now.at < LOGIN_KEEPS ? 'login' : 'off';
}
const pendingLogin = () => (saved?.login ? { url: saved.login.url, auto: saved.login.auto } : null);
async function beginLogin() {
    await read();
    net = createNet();
    const doors = await discover(net);
    const login = startLogin(doors, await register(net, doors));
    await keep({ login, doors: { token: doors.token_endpoint, revoke: doors.revocation_endpoint || '' }, roads: net.roads(), at: Date.now() });
    return pendingLogin();
}
async function finishLogin(text) {
    const now = await read();
    if (!now?.login)
        throw new LinkError(sxT("81eih8Cxankp5aBvlByUEpyutnGZNPZqwhquhgU3"), 'odd');
    const code = readReturn(text, now.login);
    const pass = await exchange(net, { token_endpoint: now.doors.token }, now.login, code);
    if (!await keep({ client: now.login.client, ...pass, ...now.doors, roads: net.roads() }))
        throw new LinkError(sxT("j7WetGEXYh0jz3u7wTcFC1sP9SgSamF5qLu0GhdQ5mGTm4"), 'odd');
}
async function unlink() {
    const now = await read();
    await keep(null);
    if (now?.access)
        for (const token of new Set([now.refresh, now.access]))
            await revoke(net, now.revoke, now.client, token);
}
async function fresh(force = '') {
    const now = await read();
    if (!now?.access)
        throw new LinkError(sxT("sozEVX9kMA14cUDL5nVIr9aGqVf"), 'gone');
    if (now.access !== force && now.until > Date.now() + 60000)
        return now.access;
    renewing ||= (async () => {
        try {
            if (!now.refresh)
                throw new LinkError(GONE, 'gone');
            const pass = await renew(net, now.token, now);
            await keep({ ...now, ...pass, roads: net.roads() });
            return pass.access;
        }
        catch (error) {
            if (error.kind !== 'gone' && ![400, 401, 403].includes(error.status))
                throw error;
            await keep(null);
            throw new LinkError(GONE, 'gone');
        }
        finally {
            renewing = null;
        }
    })();
    return renewing;
}
async function talk(access) {
    if (live?.access !== access) {
        const client = createClient(net, access);
        await client.open();
        live = { access, client, tools: await client.tools() };
    }
    return live;
}
async function withSuno(work) {
    const access = await fresh();
    try {
        return await work(await talk(access));
    }
    catch (error) {
        if (error.status === 401)
            return work(await talk(await fresh(access)));
        if (error.status === 404 && live) {
            live = null;
            return work(await talk(access));
        }
        throw error;
    }
}
const credits = () => withSuno(async ({ client, tools }) => {
    const tool = toolOf(tools, 'account', 'usage');
    return tool ? creditsLeft(await client.use(tool.name)) : null;
});
const MOST = 12 * 60 * 1000;
const RESEND = 60 * 60 * 1000;
const LONG = 75000;
const jobs = new Set();
const listeners$1 = new Set();
let last = { id: '', ok: undefined };
const emit$1 = change => {
    for (const fn of listeners$1) {
        try {
            fn(change);
        }
        catch { }
    }
};
const isMaking = id => jobs.has(id);
function watchMaking(fn) { listeners$1.add(fn); return () => listeners$1.delete(fn); }
const lastMade = () => last.id;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
function songArgs(song, takes, simple = false) {
    const style = [song.stylePrompt, song.vocalPrompt && !song.stylePrompt.includes(song.vocalPrompt) ? song.vocalPrompt : ''].filter(Boolean);
    const gender = song.voice !== 'duet' && ['male', 'female'].includes(song.vocalGender) ? song.vocalGender : '';
    const apart = key => !simple && takes(key);
    if (gender && !apart('vocal_gender') && !new RegExp(`\\b${gender}\\b`, 'i').test(style.join(' ')))
        style.push(`${gender} vocal`);
    if (song.excludePrompt && !apart('negative_style'))
        style.push(`avoid: ${song.excludePrompt}`);
    return {
        lyrics: song.lyrics, title: song.title, ...(style.length ? { style: style.join(', ') } : {}),
        ...(gender && apart('vocal_gender') ? { vocal_gender: gender } : {}),
        ...(song.excludePrompt && apart('negative_style') ? { negative_style: song.excludePrompt } : {}),
    };
}
function layer(data, names, depth = 0) {
    if (!data || typeof data !== 'object' || depth > 4)
        return null;
    if (names.some(name => data[name]))
        return data;
    for (const next of Object.values(data)) {
        const found = layer(next, names, depth + 1);
        if (found)
            return found;
    }
    return null;
}
function idsOf(data) {
    const found = layer(data, ['clip_ids', 'clips', 'ids', 'id', 'audio_id']);
    const list = found ? found.clip_ids || found.clips?.map(item => item?.id || item) || found.ids || [found.id || found.audio_id] : [];
    const ids = [list].flat().filter(id => typeof id === 'string' && id);
    return [...new Set(ids.length ? ids : JSON.stringify(data ?? '').match(UUID) || [])].slice(0, 4);
}
function clipsOf(data, ids, title) {
    const top = layer(data, ['clips', 'status']);
    const list = [top?.clips || top || []].flat().filter(item => item && typeof item === 'object');
    return ids.map((id, at) => {
        const clip = list.find(item => (item.id || item.audio_id) === id) || (ids.length === 1 ? list[at] : null) || {};
        const page = [clip.song_url, clip.share_url, clip.url, `https://suno.com/song/${id}`].find(address => sunoOf(address)) || '';
        const cover = Object.entries(clip).find(([key, value]) => /image|cover/i.test(key) && typeof value === 'string' && /^https:\/\/(?:[\w-]+\.)*suno\.(?:ai|com)\//i.test(value))?.[1] || '';
        return { id, status: clip.error && !clip.status ? '' : String(clip.status || ''), audio: page ? { kind: 'suno', url: page, source: page, name: String(clip.title || title).slice(0, 120), cover } : null };
    });
}
function plainWords(error) {
    if (!(error instanceof LinkError))
        return errorText(error);
    if (error.kind !== 'refused')
        return error.message;
    const text = error.message;
    if (error.status === 402 || /insufficient.{0,20}credit|not enough credit|out of credit/i.test(text))
        return sxT("R1f7eTL0tkEhbE4lqp-pRfSykJ9GBgLo");
    if (/insufficient_scope|scope/i.test(text))
        return sxT("nquDsIUk2YzLeIonQdUJ_RBK6yG84xfgc8dqA5_79dcPIqG7lehdZhUY3rI");
    if (error.status === 429 || /rate limit|too many/i.test(text))
        return sxT("pu1gNNqO3CQsoZ7LamSeOvkBLJ5c6dwzhXtZEc1P1cKL9okG");
    if (/moderat|policy|copyright|not allowed/i.test(text))
        return (sxT("nquDsIUk2YzLeIon1cxcYvJAG_ePH1fvcawbAK_NuGOsYnhrIR3F_sHHMtC") + String(text));
    return (sxT("R1f7eTL0tkEhb5azpYdJICPBcJFi5Dj6") + String(text));
}
const lost = error => ['blocked', 'late'].includes(error?.kind) || [429, 500, 502, 503, 504].includes(error?.status);
async function create(song, making) {
    return withSuno(async ({ client, tools }) => {
        const tool = toolOf(tools, 'audio', 'create');
        if (!tool)
            throw new LinkError(sxT("Rsv_6JqBR-oxyv6Z8zKlCRk8xEF7nz8S7Xz5k-Hhr5KKfF8HudDNfyo7jMLYA4"), 'odd');
        const keyed = tool.takes('idempotency_key');
        const send = async (simple) => {
            const args = { ...songArgs(song, tool.takes, simple), ...(keyed ? { idempotency_key: `${making.key}${simple ? '-s' : ''}` } : {}) };
            for (let tries = 1;; tries += 1) {
                try {
                    return await client.use(tool.name, args, LONG);
                }
                catch (error) {
                    if (!lost(error))
                        throw error;
                    if (!keyed)
                        throw new LinkError(sxT("PMh7ab4VN4_cW_DDPNw6wma8zOdm4b-5ONl0bAk_NkndaoIkC2W20_Naxie2XAjCyHCc_RH_ehpKFm0cp54rBuus"), 'odd');
                    if (tries >= 4)
                        throw error;
                    await sleep(3000 * tries);
                }
            }
        };
        let data;
        try {
            data = await send(false);
        }
        catch (error) {
            const plain = songArgs(song, tool.takes, true);
            if (error.kind !== 'refused' || !(error.status === 403 || /advanced|negative_style|vocal_gender/i.test(error.message)) || JSON.stringify(plain) === JSON.stringify(songArgs(song, tool.takes)))
                throw error;
            try {
                data = await send(true);
            }
            catch (again) {
                throw again.kind === 'refused' ? error : again;
            }
        }
        const ids = idsOf(data);
        if (!ids.length)
            throw new LinkError(sxT("WtmWvV0flHXlQpeF2NxQIuKAxv85q_sGHwQHLzR2r0-zrXseLknhUw0OOZBsZ2SAQ11_LBHQ13fKCI"), 'odd');
        return ids;
    });
}
const settled = clip => ['complete', 'error'].includes(clip.status);
async function waitFor(song, ids, until) {
    let clips = [];
    let misses = 0;
    while (Date.now() < until) {
        const began = Date.now();
        try {
            clips = await withSuno(async ({ client, tools }) => {
                const tool = toolOf(tools, 'audio', 'wait');
                if (tool?.takes('ids'))
                    return clipsOf(await client.use(tool.name, { ids, until: 'complete' }, LONG), ids, song.title);
                const one = toolOf(tools, 'audio', 'retrieve');
                if (!one)
                    throw new LinkError(sxT("_GuScpwqcQyeFq5zq7Zu9G79JQY1WlTTslyAde2L8NjZbokG"), 'odd');
                const found = [];
                for (const id of ids)
                    found.push(...clipsOf(await client.use(one.name, { id }), [id], song.title));
                return found;
            });
            misses = 0;
            if (clips.every(settled))
                return clips;
        }
        catch (error) {
            misses += 1;
            if (!lost(error) || misses > 20)
                throw error;
        }
        await sleep(Math.max(1000, 6000 - (Date.now() - began)));
    }
    return clips.map(clip => (clip.status === 'streaming' ? { ...clip, status: 'complete' } : clip));
}
async function run$1(id, making) {
    if (jobs.has(id))
        return;
    jobs.add(id);
    emit$1({ id });
    let ok = false;
    let error = '';
    try {
        const song = await readSong(id);
        if (!song)
            throw new Error(sxT("prp9QIR0kfZm2xOE8VhZO4"));
        if (!making.ids.length) {
            making = { ...making, ids: await create(song, making) };
            await patchSong(id, { making });
        }
        const clips = await waitFor(song, making.ids, Math.max(making.at + MOST, Date.now() + 2 * 60 * 1000));
        const good = clips.filter(clip => clip.status === 'complete' && clip.audio).map(clip => clip.audio);
        if (!good.length) {
            if (clips.length && clips.every(clip => clip.status === 'error'))
                throw new LinkError(sxT("pu1gNNqO3CQso_xKQmCH-3h5oaMc6eZxhuKREBYE3oiTWWkG"), 'odd');
            throw Object.assign(new LinkError(sxT("bkmFB2Hu731t_OAuThNKqjlilgvAOp3rvSLCYtw0ZxkRHA46uKoH31kLxUb1Fa-5XQ9-p4"), 'late'), { keep: true });
        }
        const now = await readSong(id);
        const before = now?.versions?.length ? now.versions : now?.audio ? [now.audio] : [];
        await patchSong(id, { making: null, audio: good[0], versions: [...before.filter(item => !good.some(next => next.url === item.url)), ...good] });
        ok = true;
    }
    catch (caught) {
        error = plainWords(caught);
        if (!caught.keep && !lost(caught) && !(caught.kind === 'gone' && making.ids.length))
            await patchSong(id, { making: null }).catch(() => { });
    }
    finally {
        jobs.delete(id);
        last = { id, ok };
        emit$1({ id, ok, error });
    }
}
async function sendSong(id) {
    if (jobs.has(id))
        return;
    const at = Date.now();
    let making = { key: `suxiang-${id}-${at.toString(36)}`, at, ids: [] };
    try {
        const before = (await readSong(id))?.making;
        if (before && at - before.at < RESEND)
            making = { ...before, at, ids: before.ids || [] };
        await patchSong(id, { making });
    }
    catch (error) {
        emit$1({ id, ok: false, error: errorText(error) });
        return;
    }
    await run$1(id, making);
}
function resumeSong(song) {
    const making = song?.making;
    if (!making || jobs.has(song.id))
        return;
    if (!making.ids?.length && Date.now() - making.at > RESEND) {
        patchSong(song.id, { making: null }).catch(() => { });
        return;
    }
    run$1(song.id, { ...making, ids: making.ids || [] });
}
trackTask({
    key: 'suno',
    texts: { busy: sxT("hFsPd2GzUS1JR2Kk-DWjPy"), ok: sxT("9e2nfQ0VShY4cKxmK5haO36KIya"), bad: sxT("9e2nfQ0VShY4c1msvRQ-ugqkro9") },
    state: () => ({ busy: jobs.size > 0, ok: last.ok }),
    watch: fn => { listeners$1.add(fn); },
    showing: () => { const body = document.querySelector('dialog.sx-panel[open] .sx-song-body'); return !!body?.offsetParent && body.dataset.song === last.id; },
});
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
    self: (who, other) => (sxT("emELH2eNiZj0kgDg") + String(who) + sxT("W1S7F5aZnaQYDPuIByQsvIV9VGBm0C_XI73YrHMQMcsifbd0qt7d1P9UcFuSC2YEyE797LpeOmAjBU6pofEq9G7J-hA66vbUR5x2sPlD") + String(other ? (sxT("eaNzSH0D") + String(other) + sxT("Tz7")) : "") + sxT("Za-taMwkALxI99vGtS9orxZRLy7FLzwMC-t_ayGbEFoXhUx7LwgkWEdrQyLxUy") + String(other ? (sxT("IqHqWMY3QBWUOI") + String(other) + sxT("9GBn-o3Fh3U")) : "") + sxT("JpZ5Rlt7BwYz25PTzn5mVGQbCTyfGkUnibUg_PD1PVKsf0_g0PvrLIpwq-4oPGPcM3w5tntkrcJ6ELeRmd97Kf8FhBjw_saDdaVXW70m64kkYzf-E3hhJgDA634GPAWbhiRfrBMa23LnbXYw")),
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
    const systemPrompt = (sxT("m9ogqb11pm5l5czjSerEI9QccFGSzuyW39XcRUutT47pJBPdCv0wsfFGWAh7p_RCnxfoRibskwoaDRaWQpm1I27hkPfP1LI0s524Mc7KT4aGgD2z08cyLkdss-TK7Fzhy9hNVXdR8em85EyOdt5_sWRDOpXNbno-eXXsBBo0AUro3zGBQQxgMuP3OPxc7NbUb0yykEIcOY82Dr0fZ_fBQoA7Qh1qL1oQGfDia_e7") + String(who) + sxT("w0JkF02mycbsQHb349TW9IFVuVyZbzQBqkjYHAr2bna") + String(FOCUS_RULES[about](who, partner?.name || "")) + sxT("WZxroQgVtsHPCEppo0J1ZQfkkl5GPRR_rhMhQN43ltqrodY0yuwxlJWhkW_P4zGJ3bslCEnVr-gZT7sBQhTsIhWgdrk_jna8wo9FDWlvxTVMUWhC_dwA-eXnYaMbb8ynCOjcjy") + String(language === "custom" ? sxT("mJD2NNtO0UtQo2N6Xq6iVBRydFP1WuUxEoV31s4sM6oSWW2o") : tongue || SONG_LANGUAGES.zh) + sxT("UZwgIyZ_V19L2I") + String(singer) + sxT("uJmiInmbKH1UwhQr0Vh-KwiKVUGiHpzj8C3ZcRRb4wpyQ1BU_3-4dre4uB8pgP5j2_j14mfbSCMm-kuCwkC0SRGfWLtKINThbe4-a3G4rcuIwGCxa4vmDkCsJMErNDUiwyVfPgxgZVc41_1Zdf3r9C92h2seExg4t5eXKU6CiGY-UeuHS_91JUruJWt3Z0GLULRDDs-AyUSNIGmi7kn6c9Bt7vnTUwpFkMVxdJCvcYcsdH8RQhVQ0CfA_SIWwQzijdEaNiMtfxzxs22tpiS0iym7AN02K1T0SzgTE1zgoh_Me_ziYNHEi5Qocf9IbQHbIjbgBo8-56KscVYygpNVZNrgnfO3sT3-4_mvTC8z4m6EX2-ZwpT4zCSONlK9gUD-_r3Egar9NilEKcXxnfsVWF-ULueoWH5jO1LHHc1v2fKTioV_lTHGD1-0mjFEXVAFrsXe1l8xtZU3XnupwYQ1f8MySOb06Q8MqSu31uUB6wqyKe--fsxY0lENTUtebYkuXj01LeH_cjCqqlJw-rrO0Za2ulay_HY_h622Z6qLRmqbV4RroyfwUmS03lGLETw5rABnpibil3dAf4unzNc48w") + String(partner ? (sxT("sF7") + String(partner.name) + sxT("diCsvt0stCgDDBpU1aVOQy") + String(partner.name) + sxT("DOSV0GH4p1V4n4")) : "") + sxT("V4GGoOdwM5qbx8ljRHOyLZoq64ZqgE83ZE3qbdljKcdLC29jym8GRQVi6hlkp9B76X_wYVDqZLcZZhOnnu1CiVjauHiDpWkzfvxGMZFr-euAnXI3YogmOr3q_-nbjQZSfhNdyKE970qTesGhyX2QJ1WgRAZ8CvCSVrUYu3q_MeTrhKLeP58jSwR__p7pYZo7XOSCcdbEvfjb8UfZMMKk3ATFZIBbpynwFCOK64y4FiOl6u4hjOiTmsVwWEyDooaPBxmYxjCpccsj7RIRNHwLgobjxCBmHUjVUZ0_kqrdT3kqHellZZZbK8x7ZaLPCAZF5j2y13qNemnSkpqxbdALUVbO3ViypCYdo5dDyjRMVcKH2LpMfHu2YAXPrx_PJ4fJTUSbKtpIryirH4Wxu71cw42YrAvT9v6cypYBVWJXrr8cFZKaRPlS8y35GZqFHOn6Ff9RReQWLuZaGGW6Idlnu_XEok2lpfeYBZ_kEGuUYKwolz7mz13n9SnxoxqM1I") + String(VOICE_RULES[sing]()) + sxT("5odVlqg855VghrbX3awQUbHjCDTGSW0LnkQsb155Uvy7A2as1DH0IWvjbvIDwctvj8t-U0R_Z0_3I5HrqYNPBwyVDg-jvinYMZ4jduR9VFQoS3LJBn2uSqB_avbC8sk1Aly_CAWJy-ZWZhydHp6HxcYb2l42h0CHh56IibAo657QAdW40Vnxb8-5") + String(L.vocal) + sxT("-qx2zXSqmVWvesevp8DtUsXE-0HQh29iuvffMyrsI5U5jfwnoNLcDTAkSnJki03ARQm6J1d5tdnCD7XXw_U9pScQ-2IVZqjjZps4gpLkRaXwR0INW7_gu0V1ZTUCpM2SuVXedNKJ1kvvvcbFmL7dw7gjZDnpMYtHqfboV7_JI_MwPfpawSHyyHjg202pw1e_19zXZ5BTuT6Xh9UthpWS3e9ogYSgYLyqfySmWM2UmsjidpoEY9cD5RXouXexrMybSqcIidOQmV4h0FkpT1Lt4MwPqqgTE0j6z_BOap3kWReJq8w5oMk9Vyko_kMbXgybrePVkLS7UsGVvgdX70i1FrJ1DTdG1U05421vP0Y_aI3OmNYUkwBq7nOdyfYhl2HbPxqhRMkEsAqIBJou2HgIe0Lz0b5Xa7t7eyPhuzYYlPhCdxcW4RmldFosRdm8tpQdo3HihQVUA9uuYcIEOEJTAXIK1PBkT-Ij8M3hIvEfnzSJnzQGx87A5NAThw2VvG37RLYLUAKMrDetNtOI1cjjd6E77G_-lZeyaaXdRe8Oba9uQmL_l_Pn4cxACSNGhPaR4SkkbUa0LNwcCqNT3eiuJ1ZruGVRfnrOzFWb3iw0Bf_-kc2xfLEmb1fM2yKzMBH1DNvbwlqbsRzF8sry38wsJ1xckaNK510eUqPZsbFjV-7V8rAKcJAPv-iPZSHP_P4vQ2pUXNPuiNp2_dLk5ChXEVWGvWpvcnvAhFTE_-897y4s-erzyVD4Je4dEWhJbK2zINPD2dPfb3SH5tXEiJaHqMump_WwzVSCfvgsv23px8rw1mYlzkwmT4SZfzjRW3gF98aeCY5Jdkx-727ylGlTgX_IFHXZyLsc2YLqGRoJ3DubVpYcOvzXPqEpL-_h8uCGHUjEwJ9pukAgAIo-2LTp3-pDlWbJx1YMuj2ydzIx_ymX3wII7dtL9kAEF8ZBKq49eEtSo9JyJAdbh1ESHh6_IU3ye_maiBJ5Yw2nI0Zel8D7r6e-hsXGwGAfCcA7NAi1Bj_ANZ2CGfJiBq4QlU4D8VC5jJWa_NL6NuZe2tjnwrA1-iZWq1ioINPnTMk-MD_f1LTCfKLqoTenPTip6R8ukTl0QYtKXRAGZivjPSdwJ6Bukfq-2wZsvALnEfTzMfyOGOMqwiHub_RDV4fX_p6g9mP-QJOmdqhRE6Oaf-khexFRQTr629t3pekAGRfXq2VfIGlpeWzaCtNgQLNFlvt_LUPUXbQ") + String(L.style) + sxT("fLIG-iAM3JxkOZKrqKwX7vGdBY3aOTVrCioSYqmvO1Q6o25fCOK9nIr6ed-ZjllkMt35F1GUFCkRdD0FmKOmAK_U-Jw9H5ymR5gTTr4Fw7l6g-NzE8NDU05vNiw9Zi4X9p-mUYTdbj8-8blltf6VGDsWPob-iY-BOULoWsqosZQyH2leVsHDhUlDvKxvdj0ltAdRAfpm7c0PtP1PG5x9WUUwWQOBBsgLJiDhOs71INWoBTKxK19fIm7onY8Quwn6_g3j37cvGeliGr6NpfNlYCfBfSkNYaIwr6KlrZPmwqt-9lYE7GHLKkmRNWJiN7GqYqmnIc4aN8T6Q652Frwf2axnPS4D1BcfqwmdgCFNvINWin7UhEXlqh6VOBXxnExQlS15sZ6GMHP24z7fPmE2bxTp3pY-Y3Bpr5E5D2rcmbUdemMJcsadeVgM-wBwhz5fEdydhtqiqX9qR8zLYiZ9VoQg2W9rQG5WHB9DXr-ZEPxq2qVSj0TEmrYjUAanFOzy8gbBNGCnzf1ruhJmEB8lo3q3lKUTpwosALjrJlUovJe63wGriXg_OVo0wqPnxpVPVX-mDHgW_rJnG4LiHXb98k2_dt-kqYPqAULsMIRj0pi3_a-dE0FZoJEJJ27HotVsWz-rvEjzXno33Sbk6YVb_ACJhAZ2CIyBf0q08AZHoYPBJuYidxS-eozzFFNwF-6rhN5bEUc40eH7KazfEROfNHM54hZwlWTJgYZua2qLc2niWATvwz1acPC0jK3D3D6XjreuOlFsRTNB5FR3nxFlys7UcR17osreZQ7oePex3Qra26g_yGBp7DvigluiM5abNNKwTYV8wTChed1_e44qP05RAlC7XEnqpj2zMm5IcRhGEU9YnUI-LA3OmtrfVZe4cC8jIMRYelECG9Nt8MxnffwaXGvv1JZWDv57oZJck0pEkR-EANsdpb-a6iEDRYvbqLeNhSqsLcneL7k07HWylMZH4qGyXqwtvVIQkY4xPe_IfT78zxaiR6AXrsiEBz9pLDG1CoAY7J5zqDkD2Zjxz40oE_9YkXGlMlPC0GEl2OymcEfiZxd4FHDxXavZfVJhIwB0mW0LaJ0D2H2rr3edwaemDpQchQ0Dw2_OBoRV8SJLTMxZ1RkkK11dr9F8fhS6bCLyT4YaOYuHxslIQQTc7EYqzHDQc71pP9PvLy1EN0jXseBxUIKxju48ze3fDf8v6wKRIgfLBvf45Iip3Wor8d2yWw-mK8vLZMypRXV9pYrDWAlEoapzQa7gS-9H-5DtOkpyUGD26j2jO6JmEk8QI5kbHFwcj5Ke58uAHgse5rfkaZPjMFC863YNVmjPU4IDg6_VpN9MYF_4PdH3LLRtJC0xdC6EnO3A-1Kx0GxuvYRc-ej___mAYg0xfp4dSdpyAcmQ_IqC5IrZH_l5NhrqeSxGRR2v7oeqpWXpmPe4ruv1KL3pzkgGLPZg8aNYmj_4QN7BrhWCdrPN5B6ODhTMPdvl1b5o2T4XNmk4eR8TlIYhZ3y737ztVsR6cQhV1zoXOO5QQF04HWbNcebB0Nwg_RFE5xfzJ4_xW7TYlrYcsag501GUVUNm_kplV5gFSLWpx57a7y8NWLNVkzUZGd6skPwZwfvEsEJMiUv0_GTlZQ-leEKSZ7VaTa66BSS2cwVmrWAI--pLsMH1FLvfLeeIQ1PWrRFAhAfB8giyU8Cd2AZWAehnaIUQoP75Y7OUwyjgrmnBjMcdKYMRVUjmI069ceV0vDkuxdM3wZz6sLWj5zZiPHwCSNKZIrH52rY0FAG2RfVnurwIRSSBofKp0tMu-NY7jXBHCBRTVEbxcQZc0Ap8TsLPzCyTWOI8cPnBz9YKH7pa2aVIm4htrBodx8gVGckoSRQvJ2M5S8Xgv19moTarNaOyrsUxhaxy8Orer1kAjrjzbah2xnGnOPnHPoYEgFulW9K066kBdWj0_oBibi1eQKk0b3OR-0szlFFxQxujYKwTR85dRpOxZYDfjgGwK91uAY1trgmuCzKPQ_Aiti9szAa9wMrsSvAhgCJCodrT5p5H4R1TspdMpgL5awE6jUjg1yQ7W6il4GRs8TIjNLYPFm4aUERHq2A7f-HAN6Z7Eq8_QeaosgsrOwkXJixcvNw0lQLOgob8ZiXq_D-usow1TO7vGN3ex0EIIjm00fHfRMESnUOT6iNtQBZXTwfPmsgczDhqXaYBxR4BVeyk9YjxEvF42IbNZEXIcTEuCwP0AOpX_n1tYTbMuOcg1ynD5vdOOc2WyDh-vV4y5iDpK4yqHjftJ-kDfV3rDhx-s6qpe0ckVGJGmwg4TP4TEBcqZdm44by3s9HKuwVkxS8-cToQry6-IglfL-oGug9wKNjdcPPcfZsm30GUf453i56ftzhYcz7rf4Qtv1VPdHb2xkqilRA-h7s9zeC-YGFTcUJ-uFeQNU4ZP7pNy1Nzit-C7uHki3TFYGjLlGziRnJUj0ulPkNJ1ON4SNfEhQv77oh8yBtvzdGTeXnq4iaCPNvp3b20aqg5dPA2YKUDLC07g_CByDM8ty2ocDABWsaEmTIoawf85zhMskR6cNhTa31iYJbNuquOhyC7R3SMlr3MGCsuC5zX65J3rdYPjfi9J8Xh90aGKXeuk2juq84Azd3qyF3ejvGUf_Vme2vve5k6hmLYyjmiZ-TnDOwtz9buDRNcIKJxj-sHoIpQ7Kq2WEK28H0WnsBmbNn43FO2YzqQDLAEAfdcztI1km65gGZsLJHQCO7jsIsrGtRqNB8qFpyw5_S2-X40Q8II9zvZNzYrAXjlp-rI8f1Hmera--E6oLN43kZHk1tFVTGQM2cFjuVZiiqkYWyYElZ8ZdlJXXU7uztaFYrFtFn7haTCDUWVY1sBEu-S6mAArtUgMB1cOjtXW3ELXvaOWr4YgOoszdizo0hrU48Xn8xhuN32ikZSSyvpC744SX-yfHuSTu5l2ggDUkXGiPqnNWpZaLOCyCapG6alJ7Alvj7Q5rMKCwJLe_OgErZsJu7A9CC") + String(wantsSpoken(direction) ? sxT("AvYVa788P1hXRsgehd6pfHTRaNeFEcy6IqlpD8Pq2A8cNHwetjyhgOWvdITbgjNEssJTEHZ7QEk6BHf-gmwV0F12Dru55QKTjjyzrwrx6DRX-q_2Mb5KI_VpmVzvucD9kL8YwU_c") : sxT("OEqsjTt-R6LNrbHo6nFU57saBX7htVfONL5dUxDMyaEffnhaqiyOPxs_T6gZfgXGZDQkP_Enrr4OmNz1DlpDA6zx9TP52-ITBZSXxcPNQqMYKD-FWVjTuCoan2ofGCnrGsDKyeYmy0l3ixYw")) + sxT("PjaEtjei8Egr5iBND_NzOBFDAVoKixdZaJR1a3NdDQU0p0vRN6w7FRHwJgvtIzqCdWC7fer_XHAC4KVRmYEnyUmsTatDe9nNAByYqRxiEs6IuPFnrmCD5s4ZNNodIGFU7qkSfBnIJvi908xlzaz4vPdMxUjUonYwguIcLOeypRzidgFG1qwUbJwsNPevKkJtqmTAyb4aH9n9dw-SwB4v8nRjBomM9WvQbkj2Meg7eYyH7Msrn3J7PA1kDYT2Sx_Bu31IC0UGkMS223IYi4jQ2RGTktPIlIFm-7oeXfHuwWkCSr3iCEJl4lGunMaKeeimCBxQTsYlxu7nMIaYK_gO7nPTdVi-8F4QJ5AB3MRezQrQvpgH5H7vsJBnpKXOdLSzonlnbtgxZZY0KaGoiNcruzESK8QCsTPbTqUqLe9mnBbYGogXuVWIMZraMWaYb0Q8Vn24ZGU3WHCsE0N3t9esRsa6b3f_szI6RtDcSbsQcNi0sTBhgFDUlfavSsQ10L3qxeewfw") + String(L.lyrics) + sxT("27F9FKgwDQ9szw") + String(COVER_RULES[coverFormat] || COVER_RULES["nai5-natural"]) + sxT("6ywzPkMQbUzBE-fK9uYCuBZhmK_jOMDNUAHzgiJSfv6FCZ_nzBU4thQLQ6Z8cowwlKXZGv12vRiO1l_b2TUfHOXX4FI3_9aWnpn_CIGoMu_-YZSBdlfbNQQtvX0_xedHpQu0awB4077_p0p095IfDCeDqwGwoEo2hy2ylPSFqM3SHGL8NYwvvHYsZmlz9Go8BeNVnLFM0UrAVs7UwzDvnZGEJEBK8InaimHHdXQ29nbNiWqMeJFAWosDcyuqitYfHdwjTyOp8Faw-bQ1f8bgdWeNzmoyd5vyuLWYCkR6l-xQKC81UOHA1XApqD-3PcifFcNCX5_gxu0yB-3F3TIVYlPCZVQLVHb4NJwKRAWhrfIOT0tOlZHMHIez27HgeAtbl2m6zaEP2IKVt6cXD0ArKQLIV6pi30YUQNp3jSWY3TVBTzHdvSOr6mfY1-CCMKKfNBmOd_DPKxx6cTLVBrSG2X0DYcNf7ScIZ4rFIw6wf5MhUpR5TF3oytfiQOMqHpqTyMYUBC5xs8SOaWsb4OmoXN0fFRJ2rJw4t7NjJq7EeNK0I2YF8d8LHHhOLkNQ6uk0iTwQCugNH5CeGvW5tvG_LQjDtJzvYsHqbRV7Wts-wUO6usW2LpTTYKD4xb_wTHbP5YEBcue1wtEvBxeRzGmShTBBDTznSegWWTAnsiIHBzMWNfTAWO3SMmsbPBmzWVY-AA_zZ0sh7y814CMdjnXfDQ9Yj6kDk5QykJuR8l1IDepeQjxcoKSQoVQ11YaKiSkpfL6yQMdUU73Q-0VoBVZUOxSe6fM66v5KJrX2-zu-NAYMwTpi4aqhtIP-xH5gDyVVa1Zil2q8X6ZO54Wr9GO5bjJuI8bTs4kD86JfH4JIrNZ54j0nnlGfqP8bSj0nRWpvAqch3K0p_7MTwC6WzoOsxvB0Y1ZOKS5ur_6M3GuSa83LT7B8mSHKDz6Tao9nRmyA4ZumTIwRV0c_WVrlHF0onx8OqHwfJzNcTX83wZFlORHgZdpSua32wzUijYhFBpgpaBLGHz6hBnFbUwEZcsB4We9X2w5I5Yq8kTFq_0gClPA9VRYXwXzczFAkwpakS3YPm14hoJqkxs2FFgiCw63GMlEm1HW28ZfWTUF188NSojiaJoaAwXeH1a6EoKyPSK3eSfI"));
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
function parseSongReply(raw, { direction = "" } = {}) {
    const spoken = wantsSpoken(direction);
    const sing = spoken ? (value) => value : dropSpoken;
    const got = readReply(raw);
    if (!got.data)
        throw new Error(got.prose ? got.prose.slice(0, 200) : CUT_REPLY);
    const { data } = got;
    const words = String(data.lyrics ?? "").replace(/\r\n?/g, "\n").slice(0, L.lyrics + 1000);
    let lyrics = tidyLyrics(spoken ? words : singLyrics(words));
    if (!sungLines(lyrics).length)
        throw new Error(got.cut ? CUT_REPLY : sxT("0ONnxwYh5GC5IsinioT87EZ1YkZCcCmco4GA04"));
    const placeholder = new RegExp(sxT("73rIYiOP3ywpKNPXLIPLhdmNe2EvwU4uzULAFjHnu0EZ4JlGBtEVNTM-fm8pQx5ulDP7zNbb3METaDKbrKraXp0092Q1EsWUk3SwuTq0t7N1G58GGghi_UcCjlQ7zj19S1B_KFXHgDCd41JgCw_WZxmU6TH_O04oCOho8uF5F-dC7urgviWyDy"), "iu").test(lyrics);
    if (!got.cut && !/^\[End\]$/im.test(lyrics))
        lyrics += "\n\n[End]";
    const stylePrompt = sing(english(data.stylePrompt, L.style));
    const direct = Number(data.bpm);
    const written = Number(stylePrompt.match(/(\d{2,3})\s*bpm/i)?.[1]);
    const bpm = [direct, written].find((value) => Number.isInteger(value) && value >= 40 && value <= 240) || 0;
    const gender = String(data.vocalGender ?? "").trim().toLowerCase();
    return {
        title: oneLine(data.title, L.title) || sxT("1gGrRw0Zh5w"),
        bpm,
        vocalDescription: oneLine(data.vocalDescription, L.vocal),
        vocalPrompt: sing(english(data.vocalPrompt, L.vocal)),
        vocalGender: gender === "male" || gender === "female" ? gender : "",
        styleDescription: oneLine(data.styleDescription, L.description),
        stylePrompt,
        excludePrompt: spoken ? dropSpoken(cleanExclude(data.excludePrompt, stylePrompt)) : cleanExclude(`spoken word, ${dropSpoken(data.excludePrompt)}`, stylePrompt),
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
        const song = parseSongReply(raw, { direction });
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
    let carry = false;
    function dropPage() {
        if (page?.track && !carry)
            setTrack(null);
        page?.dispose();
        page = null;
    }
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
            if (next?.making)
                resumeSong(next);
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
    const sheets = () => import("./sheets.js?v=0.76.0");
    const suno = async () => (await import("./sendSheet.js?v=0.76.0")).openSunoSheet(song, { onSend: () => { notice = { text: '', kind: '' }; } });
    const version = async (audio) => {
        try {
            updated(await patchSong(song.id, { audio }));
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    };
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
            row(button(sxT("VvhzutHQ-EkI8w"), audio), isMaking(song.id) ? button(sxT("9BFwfWCzlyn2Ehs2lT7tvC0P"), null, true, true) : button(sxT("uYIrfRGzOwGUEhVJbP8tviAv"), suno, true));
    }
    function paint() {
        paintStatus();
        paintFoot();
        body.dataset.song = song?.id || '';
        if (!song) {
            form.paint({ who, other, busy: songState().status === 'writing' });
            if (form.node.parentNode !== body)
                replace(body, form.node);
            return;
        }
        if (!page) {
            page = renderSong(song, { onList: openList, onNew: startNew, onCover: cover, onAudio: audio, onSuno: suno, onVersion: version, say });
            replace(body, page.nodes);
            setTrack(page.track && { ...page.track, carry });
        }
        else
            page.setCover(song);
        page.setCount(list.length);
        page.setBusy(songState().status === 'writing');
        page.setMaking(isMaking(song.id));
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
            if (isOn()) {
                say(sxT("y5zIa3x-mxP6DEZRJ26L97tXNniF_4"), 'ok');
                paint();
                return;
            }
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
    const unmake = watchMaking(async ({ id, ok, error }) => {
        if (!alive || song?.id !== id)
            return;
        if (ok === undefined) {
            paint();
            return;
        }
        const next = await readSong(id).catch(() => null);
        if (!alive || song?.id !== id)
            return;
        if (ok && next && isOn() && song.audio) {
            const audio = song.audio;
            song = await patchSong(id, { audio }).catch(() => ({ ...next, audio }));
            if (alive) {
                page?.setVersions(song);
                say(sxT("sJ3tBp-ORetsQnyjTR3sVsDQnyK8vSRi4UAAxExJbna"), 'ok');
                paint();
            }
            return;
        }
        if (ok)
            say(sxT("UoO2yZ0o3c6DzR0VR3tHDDpBkWSFlmh7l7PekxtNdSwZP-nkLiVlK8SloOV8ly1ehsvdVYrL42AaESOmxHf"), 'ok');
        else
            say(error, 'error');
        if (next)
            updated(next);
        else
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
        async showMade() {
            const id = lastMade();
            if (!id || song?.id === id)
                return;
            picked = true;
            stay = id;
            back = null;
            seq += 1;
            list = await listSongs().catch(() => list);
            await show(id);
        },
        hold() {
            if (song)
                stay = song.id;
        },
        async playTrack(id, at) {
            const next = await readSong(id);
            const audio = next?.versions?.[at] || next?.audio;
            if (!audio || !alive)
                return;
            if (audio.url !== next.audio?.url)
                await patchSong(id, { audio });
            picked = true;
            stay = id;
            carry = true;
            try {
                await show(id);
                page?.track?.play?.();
            }
            finally {
                carry = false;
            }
        },
        dispose() { alive = false; unwatch(); unmake(); dropPage(); },
    };
}
const view = Object.freeze(Object.defineProperty({
    __proto__: null,
    renderSongTab
}, Symbol.toStringTag, { value: 'Module' }));
export { pendingLogin as a, plainWords as b, credits as c, drawCover as d, beginLogin as e, finishLogin as f, isAbout as i, linkState as l, playable as p, readSongLink as r, sendSong as s, unlink as u, view as v };
