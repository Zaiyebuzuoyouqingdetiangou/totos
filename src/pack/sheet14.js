import { sxT } from "../textTable.js?v=0.72.3";
import { L as h, P as replace, O as icon, U as copyText } from "./idle.js?v=0.72.3";
import { o as openSheet } from "./panel.js?v=0.72.3";
import { r as requestHeaders, V as VERSION } from "./boot.js?v=0.72.3";
import "./chat.js?v=0.72.3";
import "./ball.js?v=0.72.3";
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
async function timed(address, init, signal) {
    const own = new AbortController();
    const stop = () => own.abort();
    signal?.addEventListener('abort', stop, { once: true });
    if (signal?.aborted)
        stop();
    let late = false;
    const timer = setTimeout(() => { late = true; stop(); }, WAIT);
    try {
        const response = await fetch(address, { ...init, signal: own.signal });
        return { status: response.status, ok: response.ok, headers: response.headers, text: await readAll(response, init.until) };
    }
    catch (error) {
        if (late)
            throw new LinkError(sxT("BdDe6_D_g0Rd3cQugw0Z3KpVBrrCly"), 'late');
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
function createNet(signal) {
    const roads = new Map();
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
        if (road === 'relay')
            return relay(address, init);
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
    return { send, roadOf: address => roads.get(new URL(address).host) || '' };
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
const SCOPE = 'api:v0 profile:read library:read';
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
        body: JSON.stringify({ client_name: 'Suxiang for SillyTavern', redirect_uris: [to], grant_types: ['authorization_code'], response_types: ['code'], token_endpoint_auth_method: 'none', scope: SCOPE }),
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
async function exchange(net, doors, login, code) {
    const body = new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: login.back, client_id: login.client, code_verifier: login.verifier, resource: RESOURCE });
    const data = good(await net.send(doors.token_endpoint, { method: 'POST', once: true, headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' }, body: body.toString() }), sxT("9e2nfQ0VShY4c15SadBaR0iIKv4"));
    if (!data.access_token)
        throw new LinkError(sxT("mSy5bri1SP2dPtzN"), 'odd');
    return String(data.access_token);
}
async function revoke(net, doors, login, token) {
    if (!isSuno(doors.revocation_endpoint))
        return;
    try {
        await net.send(doors.revocation_endpoint, { method: 'POST', once: true, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ token, client_id: login.client }).toString() });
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
    async function post(message) {
        const headers = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', Authorization: `Bearer ${token}` };
        if (session)
            headers['Mcp-Session-Id'] = session;
        if (protocol)
            headers['MCP-Protocol-Version'] = protocol;
        const answer = await net.send(RESOURCE, { method: 'POST', headers, body: JSON.stringify({ jsonrpc: '2.0', ...message }), until: message.id ? text => !!messageOf(text, message.id) : undefined });
        if (!answer.ok)
            throw new LinkError(`${answer.status}${wordsOf(answer.text) ? (sxT("sE7") + String(wordsOf(answer.text))) : ''}`, 'refused', answer.status);
        session ||= answer.headers.get('mcp-session-id') || '';
        return answer;
    }
    async function ask(method, params) {
        const id = count += 1;
        const { text } = await post({ id, method, params });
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
        async use(name) {
            const result = await ask('tools/call', { name, arguments: {} });
            const text = (result.content || []).map(item => item?.text || '').join('\n');
            if (result.isError)
                throw new LinkError(wordsOf(text) || sxT("Fp3w8dr3I-8"));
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
function songTool(tools) {
    const tool = tools.find(item => /audio_?create$/i.test(String(item?.name).replace(/[.\-/]/g, '_')));
    if (!tool)
        return null;
    const has = key => !!tool.inputSchema?.properties?.[key];
    return { name: tool.name, lyrics: has('lyrics'), style: has('style'), title: has('title'), exclude: has('negative_style'), gender: has('vocal_gender') };
}
const usageTool = tools => tools.find(item => /account_?usage$/i.test(String(item?.name).replace(/[.\-/]/g, '_')))?.name || '';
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
const STEPS = [['find', sxT("XcwCi_D_5DId3hyuQP4S_pz0wDOv0y")], ['sign', sxT("SZyrfRGzOwGUEhVJbP8GrjUf")], ['login', sxT("lJptSXEZ2cAkFZjcSL1Drw")], ['pass', sxT("r29X-WaZ3MPz-I")], ['song', sxT("uhCEF0d-XD2kKqSe")], ['credits', sxT("v2xy_GQGXanKtLBEPOU")]];
const ROAD = { direct: sxT("PXDLM_79mAuQwy"), relay: sxT("dFej6613FMiQwy") };
function songWords(tool) {
    if (!tool)
        return '';
    const parts = [['lyrics', sxT("lkK1Dw")], ['style', sxT("k8ry2I")], ['title', sxT("lk21qI")], ['exclude', sxT("HAvtvzsW")], ['gender', sxT("Q8qafwj-9-I")]];
    const names = yes => parts.filter(([key]) => !!tool[key] === yes).map(([, name]) => name).join(sxT("4qk"));
    return (sxT("A0F5kIb0vMe-66ztf5gGv-b8") + String(names(true) || sxT("Fp948GOgqUC")) + String(names(false) ? (sxT("UZw2cXY3lACL2I") + String(names(false))) : ''));
}
const reasonOf = error => (error instanceof LinkError ? error.message : scrub(error?.message) || sxT("Fp3w8dr3I-8"));
function openLinkSheet() {
    const own = new AbortController();
    let line = null;
    openSheet(sxT("HO0tLdD_5DId3hyuQP4oqrKEvk20zy"), () => {
        const net = createNet(own.signal);
        const marks = new Map();
        let doors = null;
        let login = null;
        let busy = false;
        const note = h('p', { class: 'sx-note sx-suno-tip', text: sxT("Xg_K67VBDYGhwPcmqJtjwMlhkFWk-ANoKcYXYHkHe66LPkcL0x3zGcBK0IsYA4"), attrs: { role: 'status', 'aria-live': 'polite' } });
        const list = h('div', { class: 'sx-suno', dataset: { full: '' } });
        const paste = h('input', { type: 'text', class: 'sx-field', placeholder: sxT("XzSYpufm8G-9Xkd2Yom"), attrs: { 'aria-label': sxT("dtjyZa6J9pnodS6qU44TPe5y"), autocomplete: 'off', spellcheck: 'false', inputmode: 'url' } });
        const pasteGo = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("qzZQ1GFh"), on: { click: () => comeBack(paste.value) } });
        const pasteRow = h('div', { class: 'sx-song-paste', hidden: true }, paste, pasteGo);
        const foot = h('div', { class: 'sx-suno-foot sx-row-btns' });
        const say = (text, kind = '') => { note.textContent = text; note.dataset.kind = kind; };
        const set = (key, state, detail = '') => { marks.set(key, { state, detail }); paint(); };
        function paint() {
            replace(list, STEPS.map(([key, name]) => {
                const { state = '', detail = '' } = marks.get(key) || {};
                return h('div', { class: 'sx-suno-item', dataset: { state, key } }, h('span', { class: 'sx-suno-mark', attrs: { 'aria-hidden': 'true' } }, state === 'done' ? icon('check', 14) : state === 'bad' ? icon('close', 14) : null), h('div', { class: 'sx-suno-text' }, h('div', { class: 'sx-suno-head' }, h('b', { text: name }), state === 'next' ? h('small', { text: sxT("yFiIZgAm") }) : null), detail ? h('p', { text: detail }) : null));
            }));
        }
        const button = (text, onClick, main = true) => h('button', { type: 'button', class: `sx-btn${main ? ' sx-btn-primary' : ''}`, text, on: { click: onClick } });
        const report = () => [(sxT("UBby1Vla") + String(VERSION) + " \u00B7 " + String(inTT() ? 'TT' : sxT("ZFq4vXDT")) + " \u00B7 " + String(globalThis.isSecureContext ? sxT("gSZvdTEtr1I") : sxT("utB_uoEtr1I"))), ...STEPS.filter(([key]) => marks.has(key)).map(([key, name]) => `${{ done: '✓', bad: '✗' }[marks.get(key).state] || '…'} ${name}${marks.get(key).detail ? (sxT("sE7") + String(marks.get(key).detail)) : ''}`)].join('\n');
        const copyReport = async () => { say(await copyText(report()) ? sxT("2ul8Lv0oOJrI4FSjd0KKlaPmgJNYhFsdftv") : sxT("6b6UUlVmLBjVePkX-eLn-XDGG8ZW5PLo")); };
        const ends = () => replace(foot, button(sxT("0SOK8gpkwUf"), start, false), button(sxT("sS2odSjQ5fC"), copyReport));
        async function step(key, work) {
            set(key, 'next');
            try {
                const [value, detail] = await work();
                set(key, 'done', detail);
                return value;
            }
            catch (error) {
                if (own.signal.aborted)
                    throw error;
                set(key, 'bad', reasonOf(error));
                throw error;
            }
        }
        async function run(work) {
            if (busy)
                return;
            busy = true;
            pasteGo.disabled = true;
            try {
                await work();
            }
            catch (error) {
                if (own.signal.aborted)
                    return;
                say(sxT("d5uifvSrc1KqTVTfpcrnlO-aLDLScARzftv"), 'error');
                pasteRow.hidden = true;
                ends();
            }
            finally {
                busy = false;
                pasteGo.disabled = false;
            }
        }
        const start = () => run(async () => {
            marks.clear();
            paste.value = '';
            pasteRow.hidden = true;
            say(sxT("6JSv-eTpOQ4"));
            replace(foot, h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("6JSv-eTpOQ4"), disabled: true }));
            doors = await step('find', async () => { const found = await discover(net); return [found, ROAD[net.roadOf(found.token_endpoint)]]; });
            login = startLogin(doors, await step('sign', async () => [await register(net, doors), '']));
            set('login', '');
            say(sxT("NnQI1fUDZghG5qeB_lfT9OiFijZ9WR4uF0ehlf4h2oAagwBrF1PfUy"));
            replace(foot, h('a', { class: 'sx-btn sx-btn-primary', href: login.url, target: '_blank', rel: 'noopener noreferrer', text: sxT("uYIrfRGzOwGUEhVJbP8GrZHk"), on: { click: waitBack } }));
        });
        function waitBack() {
            pasteRow.hidden = false;
            say(login.auto ? sxT("pJthaSS8nqRmp9QemUa_NP4Om8Jh5Y6id5tkdMfr4wwdYssT7Ph19sRTwHY6eIiR9MFHhMXe0XQ_veZ36bWpRhDPQ37yv1Zc") : sxT("Dv51nBBwCSyZDxpMtX8PUP3vIkPK0CoH7grLPvKIeb3vlZoBYZwlGdIe-N3klkq6EU3hK_6okHCKsnKSS_87RhbZECrygX054BSZVCDQ"));
            if (!login.auto || line || typeof BroadcastChannel !== 'function')
                return;
            line = new BroadcastChannel('totos-suno-back');
            line.addEventListener('message', event => comeBack(event.data));
        }
        function comeBack(text) {
            let code;
            try {
                code = readReturn(text, login);
            }
            catch (error) {
                say(reasonOf(error), 'error');
                return;
            }
            run(async () => {
                pasteRow.hidden = true;
                say(sxT("W24hdpHQmACerw"));
                replace(foot, h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("W24hdpHQmACerw"), disabled: true }));
                set('login', 'done');
                const token = await step('pass', async () => [await exchange(net, doors, login, code), ROAD[net.roadOf(doors.token_endpoint)]]);
                try {
                    const client = createClient(net, token);
                    let tools = [];
                    const tool = await step('song', async () => {
                        await client.open();
                        tools = await client.tools();
                        const found = songTool(tools);
                        if (!found)
                            throw new LinkError((sxT("Z5GD6lBcpbmIhLCtcWuiyWmCK5z8snr0YVNPCkgC6Na") + String(tools.length) + sxT("IhD5mbyH")), 'odd');
                        return [found, ("" + String(songWords(found)) + sxT("T67") + String(ROAD[net.roadOf(RESOURCE)]) + sxT("Tz7"))];
                    });
                    try {
                        await step('credits', async () => {
                            const name = usageTool(tools);
                            if (!name)
                                throw new LinkError(sxT("gYVZV7ESt62tkFDIplhBP4"), 'odd');
                            const left = creditsLeft(await client.use(name));
                            return [left, left === null ? sxT("WqmCim-yGtcS_libFo7jgcj717gcHw") : (sxT("uxYRSVla") + String(left))];
                        });
                    }
                    catch (error) {
                        if (own.signal.aborted)
                            throw error;
                    }
                    if (tool)
                        say(sxT("JXeKoPGHqMp2mQXT3MevSmBc6D2scl76gSIi8gU3"), 'ok');
                }
                finally {
                    revoke(net, doors, login, token);
                }
                ends();
            });
        }
        replace(foot, button(sxT("pF2zrfFSOqvbuhxz4gG"), start));
        paint();
        return [note, list, pasteRow, foot];
    }, { className: 'sx-suno-sheet', onClose: () => { own.abort(); line?.close(); } });
}
export { openLinkSheet, songWords };
