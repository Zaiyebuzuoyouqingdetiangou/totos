import { sxT } from "../textTable.js?v=0.87.0";
import { p as patchSong, r as readSong } from "./store3.js?v=0.87.0";
import { r as requestHeaders, V as VERSION } from "./boot.js?v=0.87.0";
import { aa as readJson, au as writeJson } from "./chat.js?v=0.87.0";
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
const AGAIN = 20 * 60 * 1000;
const WAITS = 11 * 60 * 1000;
const WAY = 2;
const asking = new Map();
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const songLines = lyrics => lyricSections(lyrics).flatMap((part, at) => part.text.split('\n').map(line => line.trim()).filter(Boolean).map((text, i) => ({ text, gap: at > 0 && i === 0 })));
const letters = text => [...String(text ?? '').normalize('NFKC').toLowerCase()].filter(char => /[\p{L}\p{N}]/u.test(char));
const seconds = (word, names) => {
    for (const name of names) {
        const value = word?.[name];
        if (typeof value === 'number' && Number.isFinite(value))
            return /ms$/.test(name) ? value / 1000 : value;
    }
    return null;
};
function wordsIn(data, depth = 0) {
    if (!data || typeof data !== 'object' || depth > 4)
        return [];
    if (Array.isArray(data))
        return data.length && data.every(item => item && typeof item === 'object') && ['word', 'text'].some(key => typeof data[0][key] === 'string') ? data : [];
    for (const next of Object.values(data)) {
        const found = wordsIn(next, depth + 1);
        if (found.length)
            return found;
    }
    return [];
}
function charsOf(words) {
    const all = [];
    let last = 0;
    for (const item of words) {
        const text = [...String(item.word ?? item.text ?? '')];
        const start = seconds(item, ['start_s', 'start', 'start_time', 'startS', 'start_ms']) ?? last;
        const end = Math.max(start, seconds(item, ['end_s', 'end', 'end_time', 'endS', 'end_ms']) ?? start);
        last = end;
        text.forEach(char => all.push({ char, item, start, end }));
    }
    let tag = false;
    all.forEach((one, at) => {
        if (one.char === '[' && !tag) {
            for (let i = at + 1; i < all.length && i < at + 300 && all[i].char !== '['; i += 1)
                if (all[i].char === ']') {
                    tag = true;
                    break;
                }
        }
        one.tag = tag;
        if (one.char === ']')
            tag = false;
    });
    const out = [];
    for (let at = 0; at < all.length;) {
        let next = at;
        while (next < all.length && all[next].item === all[at].item)
            next += 1;
        const { start, end } = all[at];
        const sung = all.slice(at, next).filter(one => !one.tag).flatMap(one => (one.char === '\n' ? ['\n'] : letters(one.char).length ? [one.char] : one.char.trim() ? [] : [' ']));
        const count = sung.filter(char => char.trim()).length || 1;
        let done = 0;
        for (const raw of sung) {
            const [from, to] = [start + (end - start) * done / count, start + (end - start) * Math.min(count, done + 1) / count];
            out.push({ raw, chars: letters(raw), start: from, end: to });
            if (raw.trim())
                done += 1;
        }
        at = next;
    }
    return out;
}
function placesOf(want, stream) {
    const found = [];
    for (let begin = 0; begin < stream.length; begin += 1) {
        if (stream[begin].char !== want[0] && stream[begin].char !== want[1])
            continue;
        let i = begin;
        let hit = 0;
        let last = begin;
        for (const char of want) {
            let step = i;
            while (step < stream.length && step < i + 3 && stream[step].char !== char)
                step += 1;
            if (step < stream.length && stream[step].char === char) {
                hit += 1;
                last = step;
                i = step + 1;
            }
        }
        if (hit / want.length >= 0.6)
            found.push({ score: hit / want.length, begin, last });
    }
    return found;
}
function lineTimes(words, lines) {
    const stream = charsOf(words).flatMap(one => one.chars.map(char => ({ char, start: one.start, end: one.end })));
    const spots = lines.flatMap((line, at) => { const want = letters(line); return want.length ? placesOf(want, stream).map(place => ({ ...place, at })) : []; });
    let top = null;
    spots.forEach((spot, i) => {
        spot.sum = spot.score;
        spot.from = null;
        for (let k = 0; k < i; k += 1) {
            const before = spots[k];
            if (before.at >= spot.at || before.last >= spot.begin)
                continue;
            const sum = before.sum + spot.score - 0.2 * (spot.begin - before.last - 1) / stream.length;
            if (sum > spot.sum) {
                spot.sum = sum;
                spot.from = before;
            }
        }
        if (!top || spot.sum > top.sum)
            top = spot;
    });
    const times = lines.map(() => null);
    for (let spot = top; spot; spot = spot.from)
        times[spot.at] = [stream[spot.begin].start, stream[spot.last].end];
    const known = times.filter(Boolean).length;
    if (!known || known < lines.length * 0.4)
        return null;
    for (let at = 0; at < times.length; at += 1) {
        if (times[at])
            continue;
        let next = at;
        while (next < times.length && !times[next])
            next += 1;
        const left = at ? times[at - 1][1] : Math.max(0, times[next][0] - 4 * (next - at));
        const right = next < times.length ? times[next][0] : left + 4 * (next - at);
        const step = Math.max(0, right - left) / (next - at);
        for (let i = at; i < next; i += 1)
            times[i] = [left + step * (i - at), left + step * (i - at + 1)];
        at = next - 1;
    }
    return tidy(times);
}
const tidy = times => { let last = 0; return times.map(([start, end]) => { last = Math.max(last, start); return [last, Math.max(last, end)].map(value => Math.round(value * 100) / 100); }); };
function sungWords(words) {
    const rows = [[]];
    for (const one of charsOf(words)) {
        if (one.raw === '\n')
            rows.push([]);
        else
            rows.at(-1).push(one);
    }
    const sung = rows.filter(row => row.some(one => one.chars.length));
    if (!sung.length)
        return null;
    return {
        text: sung.map(row => row.map(one => one.raw).join('').replace(/\s+/g, ' ').trim()),
        lines: tidy(sung.map(row => { const heard = row.filter(one => one.chars.length); return [heard[0].start, heard.at(-1).end]; })),
    };
}
function lengthIn(data, depth = 0) {
    if (!data || typeof data !== 'object' || depth > 4)
        return 0;
    for (const [key, value] of Object.entries(data)) {
        if (/duration/i.test(key) && Number(value) > 0)
            return Number(value) > 3600 ? Number(value) / 1000 : Number(value);
        const found = lengthIn(value, depth + 1);
        if (found)
            return found;
    }
    return 0;
}
const BUSY = [429, 500, 502, 503, 504];
const shaky = error => ['blocked', 'late'].includes(error?.kind) || BUSY.includes(error?.status);
async function ask(clip, lines) {
    return withSuno(async ({ client, tools }) => {
        const tool = toolOf(tools, 'lyrics', 'alignment');
        if (!tool)
            return null;
        const began = Date.now();
        let misses = 0;
        while (Date.now() - began < WAITS) {
            let data;
            try {
                data = await client.use(tool.name, { id: clip }, 60000);
            }
            catch (error) {
                if (!shaky(error) || (misses += 1) > 3)
                    throw error;
                await sleep(6000);
                continue;
            }
            const words = wordsIn(data);
            if (words.length) {
                const mine = lineTimes(words, lines);
                const own = mine ? { lines: mine } : sungWords(words);
                if (!own)
                    return null;
                const one = toolOf(tools, 'audio', 'retrieve');
                const length = lengthIn(data) || (one ? lengthIn(await client.use(one.name, { id: clip }).catch(() => null)) : 0);
                return { ...own, length: length > own.lines.at(-1)[1] ? Math.round(length * 10) / 10 : 0 };
            }
            if (/^$|unavailable|complete|error|fail/i.test(String(data?.status || '')))
                return null;
            await sleep(Date.now() - began < 80000 ? 4000 : 15000);
        }
        throw new Error(sxT("lkSBfXFkpBk"));
    });
}
function timingOf(song, clip) {
    const kept = clip && song?.timing?.[clip];
    if (!kept)
        return null;
    if (kept.none)
        return kept.way === WAY && Date.now() - kept.at < AGAIN ? kept : null;
    return kept.way === WAY && kept.lines?.length === (kept.text || songLines(song.lyrics)).length ? kept : null;
}
const note = (id, clip, found) => patchSong(id, song => ({ timing: { ...song.timing, [clip]: { at: Date.now(), way: WAY, ...found } } })).catch(() => { });
async function askOthers(id, link = '') {
    const song = await readSong(id).catch(() => null);
    const mine = sunoOf(link)?.id;
    const rest = (song?.versions || []).map(audio => audio?.url).filter(url => { const clip = sunoOf(url)?.id; return clip && clip !== mine && !timingOf(song, clip); });
    for (const url of rest.slice(-3))
        getTiming(id, url).catch(() => { });
}
async function getTiming(id, link) {
    const clip = sunoOf(link)?.id;
    const song = clip ? await readSong(id).catch(() => null) : null;
    if (!song)
        return { state: 'none' };
    const lines = songLines(song.lyrics).map(line => line.text);
    if (!lines.length)
        return { state: 'none' };
    const kept = timingOf(song, clip);
    if (kept)
        return kept.none ? { state: 'none' } : { state: 'ok', ...kept };
    if (await linkState().catch(() => 'off') !== 'on')
        return { state: 'off' };
    if (!asking.has(clip)) {
        asking.set(clip, (async () => {
            try {
                const found = await ask(clip, lines);
                await note(id, clip, found || { none: true });
                return found ? { state: 'ok', ...found } : { state: 'none' };
            }
            catch (error) {
                if (error?.kind === 'refused' && !BUSY.includes(error.status)) {
                    await note(id, clip, { none: true });
                    return { state: 'none' };
                }
                return { state: 'bad' };
            }
            finally {
                asking.delete(clip);
            }
        })());
    }
    return asking.get(clip);
}
export { LinkError as L, sunoOf as a, askOthers as b, wantsSpoken as c, driftLines as d, dropSpoken as e, tidyLyrics as f, singLyrics as g, sungLines as h, songLines as i, getTiming as j, pendingLogin as k, lyricSections as l, credits as m, beginLogin as n, finishLogin as o, playable as p, linkState as q, readSongLink as r, sunoSong as s, toolOf as t, unlink as u, withSuno as w };
