import { sxT } from "../textTable.js?v=0.35.0";
import { VERSION } from "../version.js?v=0.35.0";
import { compareVersions } from "./versionCompare.js?v=0.35.0";
const HOME = 'Zaiyebuzuoyouqingdetiangou/totos';
const FILES = ['src/update/notes.js', 'src/textTable.js'];
const MAX_BYTES = 2 * 1024 * 1024;
export function repoOf(remote) {
    const match = String(remote || '').match(/github\.com[/:]([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i);
    return match ? `${match[1]}/${match[2]}` : HOME;
}
export function sourcesFor({ remote, branch } = {}) {
    const repo = repoOf(remote);
    const ref = /^[\w.-]{1,80}$/.test(String(branch || '')) ? branch : 'main';
    return [`https://raw.githubusercontent.com/${repo}/${ref}/`, `https://cdn.jsdelivr.net/gh/${repo}@${ref}/`];
}
function decoderFrom(tableText) {
    const alphabet = String(tableText).match(/const A = "([A-Za-z0-9_-]{64})";/)?.[1];
    const key = Number(String(tableText).match(/const K = (\d+);/)?.[1]);
    if (!alphabet || new Set(alphabet).size !== 64 || !Number.isInteger(key))
        return null;
    const index = new Map([...alphabet].map((char, i) => [char, i]));
    return encoded => {
        const units = Math.floor(encoded.length * 6 / 16);
        let s = (key ^ Math.imul(units, 0x9e3779b1)) >>> 0 || key;
        let acc = 0;
        let bits = 0;
        let low = -1;
        let out = '';
        for (let i = 0; i < encoded.length && out.length < units; i += 1) {
            const value = index.get(encoded[i]);
            if (value === undefined)
                return null;
            acc = ((acc << 6) | value) & 0xffffff;
            bits += 6;
            if (bits < 8)
                continue;
            bits -= 8;
            const byte = (acc >>> bits) & 255;
            if (low < 0) {
                low = byte;
                continue;
            }
            s = (s ^ (s << 13)) >>> 0;
            s = (s ^ (s >>> 17)) >>> 0;
            s = (s ^ (s << 5)) >>> 0;
            out += String.fromCharCode(((low | (byte << 8)) ^ s) & 0xffff);
            low = -1;
        }
        return out;
    };
}
const garbled = text => /[\u0000-\u0008\u000b\u000c\u000e-\u001f-￾￿]/.test(text) || /[\ud800-\udfff]/.test(text.replace(/[\ud800-\udbff][\udc00-\udfff]/g, ''));
const ESCAPES = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' };
function readString(text, at) {
    const quote = text[at];
    let out = '';
    for (let i = at + 1; i < text.length; i += 1) {
        const char = text[i];
        if (char === quote)
            return { value: out, end: i + 1 };
        if (char === '\n')
            return null;
        if (char !== '\\') {
            out += char;
            continue;
        }
        const next = text[++i];
        const hex = next === 'u' ? (text[i + 1] === '{' ? text.slice(i + 2, text.indexOf('}', i)) : text.slice(i + 1, i + 5)) : next === 'x' ? text.slice(i + 1, i + 3) : null;
        if (hex === null) {
            out += ESCAPES[next] ?? next;
            continue;
        }
        const code = /^[0-9a-f]{1,6}$/i.test(hex) ? parseInt(hex, 16) : NaN;
        if (!(code <= 0x10ffff))
            return null;
        out += String.fromCodePoint(code);
        i += next === 'x' ? 2 : text[i + 1] === '{' ? hex.length + 2 : 4;
    }
    return null;
}
function readItems(text, from, plain) {
    const items = [];
    for (let i = from; i < text.length;) {
        const char = text[i];
        if (char === ']')
            return items;
        if (/[\s,]/.test(char)) {
            i += 1;
            continue;
        }
        const coded = text.startsWith('sxT(', i);
        const read = coded ? readString(text, i + 4) : char === "'" || char === '"' ? readString(text, i) : null;
        if (!read)
            return null;
        const value = coded ? plain(read.value) : read.value;
        if (value === null)
            return null;
        items.push(value);
        i = read.end;
        if (coded) {
            if (text[i] !== ')')
                return null;
            i += 1;
        }
    }
    return null;
}
const ENTRY = /\{\s*version:\s*(['"])(\d+(?:\.\d+){1,3})\1\s*,\s*date:\s*(['"])([^'"\n]{0,20})\3\s*,\s*items:\s*\[/g;
export function parseRemoteNotes(notesText, tableText) {
    const decode = decoderFrom(tableText);
    if (!decode)
        return null;
    const plain = encoded => { const text = decode(encoded); return text === null || garbled(text) ? null : text; };
    const text = String(notesText || '');
    const notes = [];
    for (const match of text.matchAll(ENTRY)) {
        const items = readItems(text, match.index + match[0].length, plain);
        if (!items?.length)
            return null;
        notes.push({ version: match[2], date: match[4], items });
    }
    return notes.length ? notes : null;
}
async function fetchText(fetchImpl, url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
        const response = await fetchImpl(url, { cache: 'no-store', signal: controller.signal });
        if (!response.ok)
            throw new Error(`HTTP ${response.status}`);
        const text = await response.text();
        if (text.length > MAX_BYTES)
            throw new Error(sxT("W_o-kzBi"));
        return text;
    }
    finally {
        clearTimeout(timer);
    }
}
export async function loadNewNotes({ remote, branch, current = VERSION, fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
    for (const base of sourcesFor({ remote, branch })) {
        try {
            const [notes, table] = await Promise.all(FILES.map(file => fetchText(fetchImpl, base + file)));
            const fresh = (parseRemoteNotes(notes, table) || []).filter(note => compareVersions(note.version, current) > 0);
            if (fresh.length)
                return fresh;
        }
        catch { }
    }
    throw new Error(sxT("8v4gBEc3zFuGXhYKX_FSgoOBqVf"));
}
