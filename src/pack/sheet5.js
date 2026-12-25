import { sxT } from "../textTable.js?v=0.60.1";
import { N as h, R as icon } from "./idle.js?v=0.60.1";
import { D as compareVersions, E as pinnedAt, o as openSheet } from "./panel.js?v=0.60.1";
import { g as errorText } from "./chat.js?v=0.60.1";
import { NOTES } from "../update/notes.js?v=0.60.1";
import { ask, installed, updatedFrom, markSeen, lastCheck, runUpdate, checkUpdate } from "./check.js?v=0.60.1";
import { V as VERSION, w as writeUi, a as saveHostSettingsNow } from "./boot.js?v=0.60.1";
import "./ball.js?v=0.60.1";
const HOME = 'Zaiyebuzuoyouqingdetiangou/totos';
const FILES = ['src/update/notes.js', 'src/textTable.js'];
const MAX_BYTES = 2 * 1024 * 1024;
function repoOf(remote) {
    const match = String(remote || '').match(/github\.com[/:]([\w.-]+)\/([\w.-]+?)(?:\.git)?\/?$/i);
    return match ? `${match[1]}/${match[2]}` : HOME;
}
function sourcesFor({ remote, branch } = {}) {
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
function parseRemoteNotes(notesText, tableText) {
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
async function loadNewNotes({ remote, branch, current = VERSION, fetchImpl = globalThis.fetch?.bind(globalThis) } = {}) {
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
const SINCE = '0.55.0';
const versionOf = name => String(name || '').trim().match(/^(?:remotes\/)?(?:origin\/)?v(\d{1,3}\.\d{1,4}\.\d{1,4})$/)?.[1] || '';
function pickPrevious(branches, current = VERSION) {
    const list = Array.isArray(branches) ? branches : [];
    const [version = ''] = list.map(item => versionOf(item?.name)).filter(found => found && compareVersions(found, current) < 0 && compareVersions(found, SINCE) >= 0).sort(compareVersions).reverse();
    const now = String(list.find(item => item?.current)?.name || '').trim();
    return { version, home: versionOf(now) ? '' : now };
}
async function why(response, doing) {
    if (response.status === 401 || response.status === 403)
        return (sxT("hmqmQ93XzoCITTpRyZaBty") + String(doing) + sxT("4MRpr93-NTrtzZjeJxVCoHEawYP6faPmmsQLx603jEkTm4"));
    if (response.status === 404)
        return sxT("WVzR5y8aD8b_xZcfv3AjVUvJ61r8dTWyVMFjOtENxrrUiCNmRU_Sf_gzYlWuRW5693m3KC39ZglGdr2_BCkpxolpjdcSKQPE5WJcRWGao9n9PA7JkgQbwyfMU0Q");
    let detail = '';
    try {
        detail = (await response.text()).trim().slice(0, 200);
    }
    catch { }
    return ("" + String(doing) + sxT("d56alCImQn-3Y8qm0cawchcjQleSczbaftv") + String(detail ? (sxT("QrrsH_NlhhU5PmI_") + String(detail)) : sxT("YYM45QSTv7OQddDQ_ousSdDl")));
}
async function remember(pinned) {
    writeUi('pinned', pinned);
    try {
        await saveHostSettingsNow();
    }
    catch { }
}
async function post(path, body, ms, doing) {
    const response = await ask(path, body, ms, doing);
    if (!response.ok)
        throw new Error(await why(response, doing));
    return response;
}
async function previousVersion() {
    const response = await post('/api/extensions/branches', await installed(), 300000, sxT("v2xbEu-e2aLNY6eXtwI"));
    return pickPrevious(await response.json());
}
async function goBack({ version, home }) {
    await post('/api/extensions/switch', { ...await installed(), branch: `origin/v${version}` }, 180000, sxT("7V6Iq4"));
    await remember({ at: version, home: pinnedAt()?.home || home || 'main', from: VERSION });
}
async function returnLatest() {
    const place = await installed();
    await post('/api/extensions/switch', { ...place, branch: `origin/${pinnedAt()?.home || 'main'}` }, 180000, sxT("WWMFdM5viFK7Oy"));
    await remember(null);
    const response = await ask('/api/extensions/update', place, 180000, sxT("pk7Bzy"));
    if (!response.ok)
        throw Object.assign(new Error(sxT("qZvZd-pWZe0Zl-UastuQeJazBBELaw74rpJUX6J8ixowW6XSoQa2R0c-IFbtBscghM2MTU61iVmzaL-7")), { switched: true });
}
function noteCard(note, { open = false, chip = '', side = '' } = {}) {
    return h('details', { class: 'sx-card sx-group sx-rule', open }, h('summary', null, h('span', { class: 'sx-group-title', text: note.version }), chip ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: chip }) : null, side ? h('small', { class: 'sx-ver-side', text: side }) : null, icon('right', 16)), h('ul', { class: 'sx-note-list' }, note.items.map(item => h('li', { text: item }))));
}
function openUpdateSheet(onChange) {
    const from = updatedFrom();
    markSeen();
    onChange?.();
    let alive = true;
    openSheet(sxT("GX9cW1P3YF_Ua4"), () => {
        const status = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const action = h('button', { type: 'button', class: 'sx-btn' });
        const fresh = h('div', { class: 'sx-stack sx-ver-list sx-ver-new', hidden: true });
        const installed = h('div', { class: 'sx-stack sx-ver-list' });
        const pinned = pinnedAt();
        let mode = 'check';
        let newest = '';
        let reading = false;
        function show(text, kind = '') {
            status.dataset.kind = kind;
            status.textContent = text;
        }
        function setMode(next) {
            mode = next;
            action.disabled = false;
            action.className = next === 'check' ? 'sx-btn' : 'sx-btn sx-btn-primary';
            action.textContent = next === 'latest' ? (sxT("zRmX-M5viFK7Oy") + String(newest ? (sxT("T67") + String(newest) + sxT("Tz7")) : '')) : next === 'update' ? (newest ? (sxT("knvaM7p9we4") + String(newest)) : sxT("pk7Bzy")) : next === 'reload' ? sxT("QiCaM4dd4XC") : sxT("jnjqMGnwmfa");
            if (next === 'reload')
                back.hidden = true;
        }
        function paintInstalled() {
            installed.replaceChildren(...NOTES.slice(0, 12).map((note, index) => noteCard(note, {
                open: !newest && index === 0,
                chip: !!from && compareVersions(note.version, from) > 0 ? sxT("faf") : '',
                side: newest && note.version === VERSION ? sxT("yFiIZgDR") : '',
            })));
        }
        async function readNew() {
            if (reading)
                return;
            reading = true;
            if (!pinned)
                show(sxT("ocGkw_-roZPtY90nMAK-JSGM0ZeAd4mcQoUHW4"), 'ok');
            try {
                const notes = await loadNewNotes(pinned ? { ...lastCheck(), branch: pinned.home } : lastCheck() || {});
                if (!alive)
                    return;
                newest = notes[0].version;
                fresh.replaceChildren(...notes.map(note => noteCard(note, { open: true, chip: sxT("76M42V01") })));
                fresh.hidden = false;
                paintInstalled();
                if (mode === 'update') {
                    show((sxT("ko2XWlcJEFkfzw") + String(newest) + sxT("4Kk")), 'ok');
                    setMode('update');
                }
                if (mode === 'latest')
                    setMode('latest');
            }
            catch {
                if (alive && mode === 'update')
                    show(sxT("0GLhpulxO0cMHKbDdivoyUhDt1fvKYEwVWxfjpINda2IdcdVTXlfUy"), 'ok');
            }
        }
        action.addEventListener('click', async () => {
            if (mode === 'reload') {
                location.reload();
                return;
            }
            action.disabled = true;
            try {
                if (mode === 'latest') {
                    show(sxT("FjqJ52gr3F3ZvBw7En0rPXOjUZHgXjsT"));
                    await returnLatest();
                    onChange?.();
                    show(sxT("uAWiiisfE8mOns_nq-hb3-mjEes3OEbXftv"), 'ok');
                    setMode('reload');
                    return;
                }
                if (mode === 'update') {
                    show(sxT("GQ4zphjHIsEuTWbouwyisf0P"));
                    const changed = await runUpdate();
                    onChange?.();
                    if (changed) {
                        show(sxT("Z-VmLH0oE8mOns_nq-hb3-mjEes3OEbXftv"), 'ok');
                        setMode('reload');
                    }
                    else {
                        show(sxT("1kyEKLFHgvFtkGqJ8VhZO4"), 'ok');
                        setMode('check');
                    }
                    return;
                }
                show(sxT("W24hd55XAEkerw"));
                const result = await checkUpdate({ force: true });
                onChange?.();
                if (result.available) {
                    show(sxT("ko2XWlcJEFkBqw"), 'ok');
                    setMode('update');
                    readNew();
                }
                else {
                    show(sxT("1kyEKLFHgvFtkGqJ8VhZO4"), 'ok');
                    setMode('check');
                }
            }
            catch (error) {
                show(errorText(error), 'error');
                setMode(error?.switched ? 'reload' : ['update', 'latest'].includes(mode) ? mode : 'check');
            }
        });
        const back = h('button', { type: 'button', class: 'sx-lib-del', text: sxT("Sz-FdMl3D-67Oy"), hidden: compareVersions(VERSION, SINCE) <= 0 });
        let target = null;
        back.addEventListener('click', async () => {
            back.disabled = action.disabled = true;
            try {
                if (!target) {
                    show(sxT("QnTHP5ozQ68FYpNDkwlELdhVY0dqof8tyaj1JNstkl40y4"));
                    target = await previousVersion();
                    if (target.version) {
                        show((sxT("SVL9uiqIwe4") + String(target.version) + sxT("wem2iqmUJdhxgDiVyda8dtc11NXmJf4cyxvA04")));
                        back.textContent = (sxT("GojLZVla") + String(target.version));
                    }
                    else {
                        show(sxT("8vXbjKGVRWQ_NOHIy__WCiK0qVf"));
                        back.hidden = true;
                    }
                }
                else {
                    show((sxT("W24hd1UZqBUfzw") + String(target.version) + "\u2026"));
                    await goBack(target);
                    onChange?.();
                    show((sxT("GojLZVla") + String(target.version) + sxT("apie6Urq01HHUNusYuCaHyR3H0NF_4")), 'ok');
                    setMode('reload');
                    return;
                }
            }
            catch (error) {
                show(errorText(error), 'error');
            }
            back.disabled = action.disabled = false;
        });
        const known = lastCheck();
        paintInstalled();
        if (pinned) {
            show((sxT("prZ2EwK5fUHprEnpIrEE4I") + String(pinned.from ? (sxT("eatsEVla") + String(pinned.from) + sxT("Tz7")) : '') + sxT("cD93lgVhpqnVUGjwwMk4Fv616tiF_4")));
            setMode('latest');
            readNew();
        }
        else if (known?.available) {
            setMode('update');
            readNew();
        }
        else {
            show(from ? (sxT("a_qsEVla") + String(from) + sxT("27-PWG5BSdffzw") + String(VERSION) + sxT("4Kk")) : '', 'ok');
            setMode('check');
        }
        return [
            h('div', { class: 'sx-ver-line' }, h('span', { text: sxT("OiHnd1J7xfC") }), h('b', { text: VERSION })),
            status, action, back, fresh, installed,
        ];
    }, { onClose() { alive = false; } });
}
export { openUpdateSheet };
