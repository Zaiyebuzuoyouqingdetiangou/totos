import { sxT } from "../textTable.js?v=0.86.0";
import { aT as glue, aU as READ_INPUT_TOOL_NAME, aV as readRaw, aW as splitHostError, f as finishKind } from "./chat.js?v=0.86.0";
import { g as getContext, r as requestHeaders } from "./boot.js?v=0.86.0";
import { H as HEADING } from "./idle.js?v=0.86.0";
import { c as channelOf, r as recall, a as remember, s as strikeEmpty, b as clearEmpty } from "./channelMemory.js?v=0.86.0";
const OUTPUT_TOOL_NAME = 'write_output';
const OUTPUT_TOOL_PARAM = 'content';
const DESCRIPTION = sxT("Y5Fhen8neLTpKRq0z7ei4GH7XYyULQmbkpPXXrS1-NmXUhY83-xsoqn8AU_yHZ23ufH0fbQNHXtoAPssvgnc9wIYKhEGWFQeprwj3Svgk_vHhvS4DKctGF5w5eWwZnnD4D1BhXZyYz6lrhzG-ZOqdW4SZVpdBndusnyC88A0U-t2hp7hY-pveU_pBNCnTweh-jqcfh29lEoq8Bt_gCJeOMud60w");
function isOutputTool(name) {
    const text = String(name || '').trim();
    return text === OUTPUT_TOOL_NAME || (text.endsWith(OUTPUT_TOOL_NAME) && /[.:/]$/.test(text.slice(0, -OUTPUT_TOOL_NAME.length)));
}
function withOutputTool(payload, choice) {
    const tool = {
        type: 'function',
        function: {
            name: OUTPUT_TOOL_NAME,
            description: DESCRIPTION,
            parameters: { type: 'object', properties: { [OUTPUT_TOOL_PARAM]: { type: 'string', description: sxT("prZ2ELb0PobIjGqJML3_7w") } }, required: [OUTPUT_TOOL_PARAM] },
        },
    };
    return {
        ...payload,
        tools: [...(Array.isArray(payload.tools) ? payload.tools : []), tool],
        tool_choice: choice === 'auto' ? 'auto' : { type: 'function', function: { name: OUTPUT_TOOL_NAME } },
    };
}
const ESCAPES = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' };
const OPENING = new RegExp(`"${OUTPUT_TOOL_PARAM}"\\s*:\\s*"`);
const FIRST_OPENING = /^\s*\{\s*"(?:[^"\\]|\\.)*"\s*:\s*"/;
function afterQuote(tail, loose) {
    if (/^\s*$/.test(tail))
        return 'wait';
    if (/^\s*\}[\s}\]]*$/.test(tail) || (loose && /^\s*\}[\s}\]]*(?:`|<)/.test(tail)))
        return 'end';
    if (/^\s*,\s*"[A-Za-z_][\w-]{0,40}"\s*:/.test(tail))
        return 'end';
    return /^\s*,\s*(?:"[A-Za-z_]?[\w-]{0,40}"?\s*)?$/.test(tail) ? 'wait' : 'text';
}
function contentOf(value) {
    if (typeof value === 'string')
        return value;
    if (!value || typeof value !== 'object')
        return '';
    if (Array.isArray(value))
        return value.map(contentOf).filter(Boolean).join('\n');
    if (Object.hasOwn(value, OUTPUT_TOOL_PARAM))
        return contentOf(value[OUTPUT_TOOL_PARAM]);
    return Object.values(value).map(contentOf).reduce((best, text) => (text.length > best.length ? text : best), '');
}
function unwrap(text) {
    const kept = text.match(/^(?:[^"\\]|\\[\s\S])*/)[0].replace(/\\u[0-9a-fA-F]{0,3}$/, '');
    try {
        return JSON.parse(`"${kept}"`);
    }
    catch {
        return '';
    }
}
function argumentReader({ loose = false } = {}) {
    let args = '';
    let start = -1;
    let exact = false;
    let pos = 0;
    let out = '';
    const bare = () => /^\s*[^\s{["]/.test(args);
    const seek = () => {
        const named = exact ? null : OPENING.exec(args);
        const found = named || (start < 0 ? FIRST_OPENING.exec(args) : null);
        if (!found)
            return false;
        exact = !!named;
        start = pos = found.index + found[0].length;
        out = '';
        return true;
    };
    const read = () => {
        if (bare()) {
            out = args;
            return;
        }
        if (start < 0 && !seek())
            return;
        const pieces = [];
        const special = /[\\"]/g;
        let ended = false;
        while (pos < args.length) {
            special.lastIndex = pos;
            const at = special.exec(args)?.index ?? args.length;
            if (at > pos) {
                pieces.push(args.slice(pos, at));
                pos = at;
                continue;
            }
            if (args[pos] === '"') {
                const what = afterQuote(args.slice(pos + 1), loose);
                if (what !== 'text') {
                    ended = what === 'end';
                    break;
                }
                pieces.push('"');
                pos += 1;
                continue;
            }
            const next = args[pos + 1];
            const hex = next === 'u' ? args.slice(pos + 2, pos + 6) : '';
            if (next === undefined || (next === 'u' && args.length < pos + 6))
                break;
            const unicode = /^[0-9a-fA-F]{4}$/.test(hex);
            pieces.push(unicode ? String.fromCharCode(parseInt(hex, 16)) : ESCAPES[next] ?? next);
            pos += unicode ? 6 : 2;
        }
        out += pieces.join('');
        if (ended && !exact && seek())
            read();
    };
    return {
        feed(piece) {
            if (piece) {
                args += piece;
                read();
            }
        },
        set(whole) {
            if (!whole.startsWith(args))
                return false;
            if (whole.length > args.length) {
                args = whole;
                read();
            }
            return true;
        },
        args: () => args,
        text: () => out,
        settle() {
            try {
                let value = JSON.parse(args);
                if (typeof value === 'string') {
                    try {
                        value = JSON.parse(value);
                    }
                    catch { }
                }
                return { text: contentOf(value) || out, closed: true };
            }
            catch { }
            const twice = start < 0 && /^\s*"(?=\s*\{)/.exec(args);
            if (twice) {
                const inner = argumentReader();
                inner.feed(unwrap(args.slice(twice[0].length)));
                return { text: inner.text(), closed: false };
            }
            return { text: out.replace(/[\ud800-\udbff]$/, ''), closed: bare() || (start >= 0 && args[pos] === '"') };
        },
    };
}
function realBreaks(text) {
    if (text.includes('\n') || (text.match(/\\n/g) || []).length < 2)
        return text;
    return text.replace(/\\r\\n|\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\"/g, '"');
}
const SAME = 24;
const samePiece = (a, b) => { const [short, long] = a.length <= b.length ? [a, b] : [b, a]; return long.startsWith(short) || (short.length >= SAME && long.includes(short)); };
function joinPieces(texts) {
    const kept = [];
    for (const text of texts.filter(Boolean)) {
        const at = kept.findIndex(one => samePiece(one, text));
        if (at < 0)
            kept.push(text);
        else if (text.length > kept[at].length)
            kept[at] = text;
    }
    return realBreaks(kept.reduce((all, text) => (all ? glue(all, text) : text), ''));
}
const hasContent = args => (args && typeof args === 'object' ? Object.hasOwn(args, OUTPUT_TOOL_PARAM) : OPENING.test(String(args || '')));
function ours(calls) {
    const named = calls.filter(call => isOutputTool(call.name));
    return named.length ? named : calls.filter(call => calls.length === 1 && !call.name && hasContent(call.args()));
}
const settled = calls => {
    const list = ours(calls).map(call => call.settle());
    return { text: joinPieces(list.map(one => one.text)), closed: list.every(one => one.closed), answered: list.length > 0, ...(calls.length && !list.length ? { strayed: true } : {}) };
};
const callOf = (name, args) => {
    const reader = argumentReader();
    if (typeof args === 'string')
        reader.feed(args);
    const object = args && typeof args === 'object' ? args : null;
    return { name: String(name || ''), args: () => object || reader.args(), settle: () => (object ? { text: contentOf(object), closed: true } : reader.settle()) };
};
function servedCollector() {
    const calls = [];
    const callFor = (key, id) => {
        let call = id ? calls.find(one => one.id === id) : null;
        for (let at = calls.length - 1; !call && at >= 0; at -= 1)
            if (calls[at].key === key && (!id || !calls[at].id))
                call = calls[at];
        if (!call) {
            const reader = argumentReader();
            call = { key, id, name: '', object: null, reader, args: () => call.object || reader.args(), settle: () => (call.object ? { text: contentOf(call.object), closed: true } : reader.settle()) };
            calls.push(call);
        }
        call.id ||= id;
        return call;
    };
    const take = (key, id, name, args) => {
        const call = callFor(key, typeof id === 'string' ? id : '');
        if (typeof name === 'string' && name && name !== call.name)
            call.name = name.startsWith(call.name) ? name : call.name + name;
        if (args && typeof args === 'object')
            call.object = args;
        else if (typeof args === 'string') {
            const had = call.reader.args();
            if (!((had.startsWith('{') || had.length >= 8) && call.reader.set(args)))
                call.reader.feed(args);
        }
    };
    return {
        push(delta) {
            (Array.isArray(delta?.tool_calls) ? delta.tool_calls : []).forEach((item, order) => {
                if (item && typeof item === 'object')
                    take(Number.isInteger(item.index) ? item.index : order, item.id, item.function?.name ?? item.name, item.function?.arguments ?? item.arguments);
            });
            const old = delta?.function_call;
            if (old && typeof old === 'object')
                take('old', '', old.name, old.arguments);
        },
        text: () => joinPieces(ours(calls).map(call => (call.object ? contentOf(call.object) : call.reader.text()))),
        settle: () => settled(calls),
    };
}
function servedFromWhole(json) {
    const message = json?.choices?.[0]?.message;
    const list = value => (Array.isArray(value) ? value.filter(item => item && typeof item === 'object') : []);
    return settled([
        ...list(message?.tool_calls).map(item => callOf(item.function?.name ?? item.name, item.function?.arguments ?? item.arguments)),
        ...list([message?.function_call]).map(item => callOf(item.name, item.arguments)),
        ...list(json?.candidates?.[0]?.content?.parts).filter(part => part.functionCall).map(part => callOf(part.functionCall.name, part.functionCall.args)),
        ...list(json?.content).filter(block => block.type === 'tool_use').map(block => callOf(block.name, block.input)),
        ...list(json?.output).filter(item => item.type === 'function_call').map(item => callOf(item.name, item.arguments)),
    ]);
}
const ESCAPED_OPENING = new RegExp(`\\\\"${OUTPUT_TOOL_PARAM}\\\\"\\s*:\\s*\\\\"`);
const WRAPPING = /^\s*(?:```[a-z]*\s*|<[^<>{}\n]{1,40}>\s*)*/i;
const PARAM_TAG = new RegExp(`<(?:\\w+:)?parameter\\s+name="${OUTPUT_TOOL_PARAM}"[^>]*>\\n?`);
function writtenCall(plain) {
    const text = String(plain || '');
    const named = text.slice(0, 300).includes(OUTPUT_TOOL_NAME);
    const from = WRAPPING.exec(text)[0].length;
    if (!named && !/^\{\s*"/.test(text.slice(from, from + 80)))
        return null;
    const tag = named && PARAM_TAG.exec(text);
    if (tag) {
        const [body, rest] = text.slice(tag.index + tag[0].length).split(/\n?<\/(?:\w+:)?parameter>/, 2);
        return { text: body, closed: rest !== undefined };
    }
    const body = text.slice(from);
    try {
        let value = JSON.parse(body.replace(/(?:\s*(?:```|<\/[^<>\n]{1,40}>))+\s*$/, ''));
        value = Array.isArray(value?.tool_calls) ? value.tool_calls : value;
        value = Array.isArray(value) ? value.find(item => item && typeof item === 'object') : value;
        const call = value?.function && typeof value.function === 'object' ? value.function : value;
        const args = call?.arguments ?? call?.parameters ?? call?.input ?? call?.[OUTPUT_TOOL_NAME];
        if (args !== undefined && (named || hasContent(args)))
            return callOf('', args).settle();
        return hasContent(value) ? callOf('', value).settle() : named ? { text: '', closed: true } : null;
    }
    catch { }
    const opening = OPENING.exec(text.slice(0, 600));
    const twice = opening ? null : ESCAPED_OPENING.exec(text.slice(0, 600));
    if (!opening && !twice)
        return named && /^[[{]/.test(body) ? { text: '', closed: false } : null;
    const reader = argumentReader({ loose: true });
    reader.feed(opening ? text.slice(opening.index) : unwrap(text.slice(twice.index)));
    return reader.settle();
}
const CHAT = 120;
const MARK_ONLY = new RegExp(sxT("Kt3v-gfOthLs32MuDAoB2asX38A8kUAu3KyRgfXQgUfy5RvkqDV1eHkKxrDt5QGKOzv5QHfdEQ1i_ic4zZzo6Ag_KWzyfw"), "");
const hasSections = text => text.split('\n').some(line => HEADING.test(line) || /^[ \t]*#{1,6}[ \t]/.test(line) || /<char\s/i.test(line));
const isChat = (text, inside) => text.length <= Math.min(CHAT, inside.trim().length) && !hasSections(text);
const ASIDE = 300;
const wentAstray = (plain, strayed) => (strayed || plain.includes(READ_INPUT_TOOL_NAME)) && plain.trim().length <= ASIDE && !plain.includes(sxT("2uyAVz0A")) && !hasSections(plain);
function joinServed(outside, inside, at = outside.length) {
    const lone = outside.trim();
    if (!inside.trim())
        return outside;
    if (!lone || inside.includes(lone))
        return inside;
    if (outside.includes(inside.trim()))
        return outside;
    if (MARK_ONLY.test(lone))
        return `${inside.trimEnd()}\n\n${lone}`;
    const head = outside.slice(0, at).trim();
    const tail = outside.slice(at).trim();
    const text = !head || isChat(head, inside) ? inside : glue(head, inside);
    return !tail || (isChat(tail, inside) && !tail.includes(sxT("2uyAVz0A"))) ? text : glue(text, tail);
}
const GENERATE = '/api/backends/chat-completions/generate';
const parse = text => {
    try {
        return JSON.parse(text);
    }
    catch {
        return undefined;
    }
};
function wordsOf(value) {
    if (typeof value === 'string')
        return value.trim();
    if (Array.isArray(value))
        return value.map(wordsOf).filter(Boolean).join(sxT("sF7"));
    if (!value || typeof value !== 'object')
        return '';
    for (const key of ['message', 'msg', 'detail', 'error', 'response']) {
        const found = wordsOf(value[key]);
        if (found)
            return found;
    }
    return '';
}
const failure = (message, status, said) => Object.assign(new Error(message.slice(0, 600)), { status, said: String(said).slice(0, 4000) });
function httpError(status, body) {
    const text = String(body || '').trim();
    const json = parse(text);
    const page = json === undefined && /^</.test(text);
    const words = json !== undefined ? wordsOf(json) : page ? (text.match(/<title[^>]*>([^<]*)/i)?.[1] || '').trim() : text;
    return failure([status < 500 || !words ? `HTTP ${status}` : '', words].filter(Boolean).join(' '), status, page ? words : text);
}
function frameError(bad) {
    const code = typeof bad?.code === 'number' ? `${bad.code} ` : '';
    return failure(code + (wordsOf(bad) || JSON.stringify(bad)), 0, JSON.stringify(bad));
}
async function* framesOf(response) {
    const reader = response.body?.getReader?.();
    const decoder = new TextDecoder();
    let rest = '';
    let data = [];
    let heard = false;
    let all = '';
    try {
        for (;;) {
            const { value, done } = reader ? await reader.read() : { value: new TextEncoder().encode(await response.text()), done: false };
            const piece = done ? decoder.decode() : decoder.decode(value, { stream: true });
            const last = done || !reader;
            if (!heard)
                all += piece;
            rest += piece;
            const lines = rest.split(last ? /\r\n|\n|\r/ : /\r\n|\n|\r(?!$)/);
            rest = last ? '' : lines.pop();
            for (const line of lines) {
                if (!line) {
                    data = [];
                    continue;
                }
                const own = /^data(?::|$)/.test(line);
                if (!own && (data.length || !/^\s*\{/.test(line)))
                    continue;
                data.push(own ? line.slice(5).replace(/^ /, '') : line);
                const text = data.join('\n').trim();
                if (text === '[DONE]')
                    return;
                const frame = parse(text);
                if (frame !== undefined) {
                    heard = true;
                    all = '';
                    data = [];
                    yield frame;
                }
                else if (!own)
                    data = [];
            }
            if (last)
                break;
        }
        const whole = heard ? undefined : parse(all);
        if (whole !== undefined)
            yield whole;
    }
    finally {
        reader?.cancel().catch(() => { });
    }
}
const partsText = value => (typeof value === 'string' ? value : Array.isArray(value) ? value.map(part => (part?.type === 'text' || part?.type === undefined ? String(part?.text ?? '') : '')).join('') : '');
function manuscript(plain, served, at) {
    if (served.answered)
        return { text: joinServed(plain, served.text, at), torn: !served.closed, answered: true };
    const written = writtenCall(plain);
    if (written)
        return { text: realBreaks(written.text), torn: !written.closed, answered: true };
    const strayed = wentAstray(plain, served.strayed);
    return { text: strayed ? '' : plain, torn: false, answered: false, strayed };
}
const hostFailure = failed => failure(failed.message, 0, failed.message);
async function wholeReply(json, source, onText) {
    const raw = await readRaw(json, source);
    const failed = splitHostError(raw.text);
    const plain = failed ? failed.text : raw.text;
    const reply = { ...raw, ...manuscript(plain, servedFromWhole(json), plain.length) };
    if (reply.text)
        onText(reply.text);
    if (failed)
        throw hostFailure(failed);
    return reply;
}
async function deliverWhole(payload, { signal, source, onText }) {
    return wholeReply(await getContext().ChatCompletionService.processRequest(payload, {}, false, signal), source, onText);
}
async function deliverStream(payload, { signal, source, onText, beat, done }) {
    const service = getContext().ChatCompletionService;
    const body = JSON.stringify(typeof service.createRequestData === 'function' ? service.createRequestData(payload) : payload);
    const response = await fetch(GENERATE, { method: 'POST', headers: requestHeaders(), cache: 'no-cache', body, signal });
    if (!response.ok)
        throw httpError(response.status, await response.text().catch(() => ''));
    const collector = servedCollector();
    let plain = '';
    let at = 0;
    let shown = '';
    let reasoning = '';
    let finish = '';
    let whole = null;
    let hasty = false;
    const show = text => {
        if (text && text !== shown) {
            hasty ||= !!finish;
            shown = text;
            beat();
            onText(text);
        }
    };
    try {
        for await (const frame of framesOf(response)) {
            const bad = frame?.object === 'error' ? frame : frame?.error;
            if (bad && (wordsOf(bad) || bad.code))
                throw frameError(bad);
            const choice = frame?.choices?.[0];
            if (choice?.index > 0)
                continue;
            const ending = String(choice?.finish_reason || choice?.native_finish_reason || '');
            if (choice ? !choice.delta && choice.message : frame?.candidates || frame?.content || frame?.output) {
                whole = frame;
            }
            else if (choice) {
                const { delta = {} } = choice;
                const more = partsText(delta?.content) || (typeof choice.text === 'string' ? choice.text : '');
                reasoning += typeof delta?.reasoning_content === 'string' ? delta.reasoning_content : typeof delta?.reasoning === 'string' ? delta.reasoning : '';
                collector.push(delta);
                plain += more;
                const served = collector.text();
                if (!served)
                    at = plain.length;
                const failed = more ? splitHostError(plain) : null;
                const outside = failed ? failed.text : plain;
                show(served ? joinServed(outside, served, at) : writtenCall(outside)?.text ?? outside);
                if (failed)
                    throw hostFailure(failed);
            }
            if (ending && !finish && shown)
                done();
            if (ending)
                finish = ending;
        }
    }
    catch (error) {
        if (!finish || hasty || error.said !== undefined)
            throw error;
    }
    if (whole && !shown)
        return wholeReply(whole, source, show);
    return { reasoning, finish: hasty && !finishKind(finish) ? '' : finish, block: '', thought: 0, ...manuscript(plain, collector.settle(), at) };
}
const CHOICE = new RegExp(sxT("bEbzEQCY1BS2y3KoICqnNmt3D0QHej4Cq09EP6aZfXJbchGBa9qnpK7XSKs58aT_EbT7OhD2-r-FVEEPl-7fEIN4S-FCYDFV0RMjZ6dBjyIw-k9ZZ-To580Hs3Ky11uZdOMZapKj5laWOJ3gJo24AX3CM4kFdkWnLLB1ne0g9o9jzNZ-Ol7DeSXwkw80Kv630-nQkajfzX7WlYeeBmd9bBILHq7xIkKNP2pAyt5owL84_pOGF5Cskz_SPTUnueDbjoRpb61flxllAtdt3zTmUwS5K9BDAbDTGilK7RA0NYNTc354DbOgXMIS9ezr5WLc6eSsFiyDaPGQgXvoz7hHM8dFFVMqglrwPQXa9hxlvOFhWSqO6l9rr_KxDt6VlqI2hOavscsJnEh7at7ToRHmR6x04NzLzgvYWm_8YIFZPIDvsjOBTDKU00uWu7CC9tkeoyTBCQeYl4YhhtGFfXYJRPD2GhFcFo8-VYm4h4"), "i");
const THING = '(?:tools?|tool[_ -]?calls?|tool[_ -]?calling|tool[_ -]?use|functions?|function[_ -]?call(?:ing|s)?)';
const REFUSED = '(?:not (?:currently )?(?:supported|enabled|allowed|available|permitted|implemented|recognized)|only (?:supported|available|allowed)|unsupported|disabled|unknown|unrecognized|unexpected|incompatible|no support|requires?|(?:does|do|is|are)(?: not|n[\'’]t) (?:support|have)|can(?:not| not|[\'’]t) (?:be )?used?)';
const TOOLS = [
    new RegExp(`\\b${THING}\\b[^\\n]{0,80}${REFUSED}|${REFUSED}[^\\n]{0,80}\\b${THING}\\b`, 'i'),
    new RegExp(`\\bno\\b[^.\\n]{0,40}\\b(?:found|available)\\b[^.\\n]{0,30}\\bsupport(?:s|ing)?\\b[^.\\n]{0,30}\\b${THING}\\b`, 'i'),
    new RegExp(`\\bno ${THING} support`, 'i'),
    new RegExp(sxT("pc8PqGX8VuYAAUfJVDD1HmylLXd2QY7fw7GUJ-SPyA6NMwVjy72o5rDPmvuvgeZ-cz3o9XjAtaC1x3Y7eyu5sae_1i8z-lE4IQN79-V_et2E1iuuaZ2SAmG9R0au_ZYMyffnc8QVZuFQFMhANne5FlIJPzpoUoxxYbpLOZCPQOL2-rZieRbFn1-vox8IyP19KGrtI0xw44arEoi6VqWMXBFTmwG6DrDmWER3daQrWdXpRY6xX6sk2XaCGaJiljBWleYsHtTCcguYLvd4PX3caLrSwxtO396vflaHEWJyLQCRcrn_tWhpA5w8ofKG_ymlmxL5AMwqxzUfdBuhGrcVDhHEdHhH1FEqOlltobVWAfO_hZmpFBE3COtu744f1etTMj1bqf--jHEoPp0r3GTg9jnZPXevSfoBsaSp5b_tWebxeSuRTrTw_XuLFz3Ttcqz9avOx7upOP2B5CLVAXBA-Ydmixxv5KFjThxokzYU5Ci-tea6lkvmky"), "i"),
];
const SPOILED = /invalid tool call|malformed[_ ]?function[_ ]?call|tool_use_failed|failed to call a function|tool call validation failed/i;
const VAGUE = new RegExp(sxT("ujS8oTVWKZKC1eLpkwG4UC1Qv3iNTswrhDrMBLxWXtpB6GiEiiWeClG2zpPtKOvOljswa5xItp9eypbDDIZ6nEVkY-83pe5psVsBYE6EymQ6DNoMLJWxD80Kd8JnKWkPxdSMNSsVHbMOjYCxstuSwGfTCoWtfhqUBz30CAyVp5ZMfckZ8qVcq9z23BtEHaZOfdrDTqFbe2AMfMsLx8nWFN6gNiEcK0VpYxosIy3yTcDycLaP2-t7xewaerY0_xqMF71_9qhysuCtGb1TsMcSqlZjn_gIty2CmaELEVYf7JdtiRuzNQ_1N3Cdn0F5yFS5Kz2vMm6lmyxh5-yA_TKLtDHt8P73iz50c8rA2y38H65HyArOS6GTmA7rJop408Yp7Q3O7yLrGb5lQwunk4agC4mVElu86-VUmpz9PZsR9_nJpOyowjT8SRj2FeUD9Icv8bkq2umDs6sZqq2D4-Bck9W7h5_Rj433q8wY35rC9EAAwnhHZ6UywsQLtP3GpvqOYutH6P4C4UYknoxaLJt07bxWAxgff_lgpC7VRyVDGbukhZJ-msXpFjaPufe1U4j9LIEVp-GDGQAgeTPe0dBdyMMCJqx5U1IWjBr3BRSymocx_MwyeltepX0C_BslT7CWC3iggwmYAHIhiwaPD2nfPr1jp53SFCjm7d62ZGjXEuG4veLX7E8ef8oEnpRBFcPLXlRFc_Gr8FkJGDr-93MA7Hdf6y-32QLv8Z0ULlztJQtVBeb3XPgvPeSKBiYw7ay0DwmKqUQKLSEULRsPl7kSWXByU0W1OXa8H6G9XOoXWKKzEKolWatMywf9pugZTKPZcR9oOIkoSUqpH8REl--rlvmfkPlJ48LFTvinws321iTRrNzfTGe5GsRRv9ajQJw8wbNFaf3SewSnTwZ8knp2HyR0Wp4Ua02hGin6tYoaV4sf_B6-g9f1TWfMc9A0xRQ3ZnPR7APR4UHyNPYfXUSxp2HsdW3srClYykceUa2hudyqXo4B9qiZTi5WO7snRtCsORpn-a6mnOYSCJIGgkXhUVOpJm6kySRgcUJ0CXL7O-sbBy"), "i");
const OTHER = new RegExp(sxT("T0rdPvTQHsL6OSKGfno288JEFUU17eUWKAeu23gkWExUo9Op14tiMAc07EUlPXeBmUl8hh6d4-z3bAV2geuYH6_JZaH_K247WidA7N6pdCdr8GuAhrRI49-w4czqMyCd-UwLcmY9E3QrHPD42fbM1_qxmLWNooH0CrSuN3jO9FOQYmhu8edUfhbW9OpcEzSeOsbpb1ZQiYBKw8pT2Z66T_9bKGXjz5vl0HuFOvDO1XR5eLnLf-g5i5uSmnvaQACJiPAbpNM9XcA_VeRatwRe_VOlQP7yo0Nc8uqsL53OSsLS3ec5e-RimhUNVSVFQHfFFsGDlDaxWuRFHcYdL68LFBxGxxU4BHDYL0PN89Wh1UeKMuNmGEVqwJFur8szKfkMUu61b0qdF2JzVrhXpxl-YaJKZBbtzM98fMMiV1EVfjdqt_iaZuNnNSEZShaqiGdJ1xgnP57iauxA0isBeusEAzgtmaKFnHMQ5QKGzkB8tjf69_NjA2Y-EJmsU4mOaJduR482eErYcZy7bD62SfS_Igj5E6qiTN7yeeqQ4YekQFgLbf1y7NIWWbD7a8v7zsLipgDIduTPSb80KzcqYLGRYtiVJX3FRR9qN8ufP3r_4StLUQNpmRJDm5VuohV-x-sAW1EwoKx7qVfQ2G-Z9gfBIVypaZ3Gbz7B5GPwKFGnU2XFN8UC0PvWP6JOEykIwZsSnh32uQ5xUUIxOayUITFMHr089c6NucK2dRTBc_D9BNZpSExRLku2WGK2Ctx86SujTOiqROaZMMTk1Mrt-g2AFtm98Dw90JmSItdLcTkcLpDk7nZvSuw7vQLQTPVoFmaIYuPbGz15abd0RZN47LVAAb4IPNrLHly3GmoV_C9YKDNfJVRxpuJua-WDQaf1IPAIT67kzYb-KHMlV_5wi7tyw7ychB1xquyspZ3xnNI3qJLRU71AwzR1MhpuxSI_pHzWhXAq-zNL9KD-tiv8y_j9g3PWe7Psf0cSuJWFdOi52DdwcyZepYxurLAY1QL-bw5tOBr73aGha2hKXvsBX3JZqTIAje79a8-G_cN_6sgNzdkezIOQrVmTkgqV8jEqtVGwOs71NfkTDn8gO7dVtUjkJrn0WPTnuyBHRsx3wZWte6wQU19gTtf8KjUzCHCl_BqtqwLUQgavAqZhV4W8Z0yfWGIqbRycmmnKNqseyaZSU0QKTJUQwfwsTtbkYQJLdNFEWHsIJhh3seu0JZ2pLCP4LI2LW8nkogQaeklx9kFY0nDx2yneGcofbgbdLLKBAc_H2nVqL1KhNFs50MMLd9SX33YtzMkc4z3_21qfm6nEwJlcVCCeGIC0JTdohrO4zUA7mVYIBY0Pi-DAvWuVaE9TxI"), "i");
const BARE = /^(?:HTTP \d{3}|bad request|unprocessable(?: entity| content)?|not found|method not allowed|unsupported media type|not implemented)?$/i;
const BARE_STATUS = [400, 405, 415, 422, 501];
const UNREACHED = /\b52[0-3]\b|connect(?:ion|ing)?[^.\n]{0,20} timed? ?out/i;
const TIMEOUT = new RegExp(sxT("vPuEKzlbApWdkFxLohwP2zGxy-6f4YuzyWJfqVar3ed4jbHM91Z-P8E7DnH6mFMh_69pihiMwZtW2NOPKHDyT4Prr7DzfKYh_5bfs8ZC0T-HX1kTP_qlspBG5o2n_Cqsc4tiTf6Cv9hxYKxInXA2K3hWmL4c3vLwLRQ6PBZ2w_hNckR3yUAu_mxjzdK7VQ8XN_A3nI"), "i");
function refusalOf({ said = '', status = 0 } = {}) {
    const text = String(said || '').slice(0, 4000).trim();
    if (SPOILED.test(text))
        return 'empty';
    if (CHOICE.test(text))
        return 'choice';
    if (TOOLS.some(pattern => pattern.test(text)))
        return 'tools';
    if (!UNREACHED.test(text) && ([408, 504, 524].includes(status) || TIMEOUT.test(text)))
        return 'timeout';
    if (OTHER.test(text) || [401, 402, 403, 429].includes(status))
        return '';
    if (BARE.test(text))
        return BARE_STATUS.includes(status) || (!status && text) ? 'bare' : '';
    return VAGUE.test(text) ? 'maybe' : '';
}
const NOTICE_MAX = 300;
const ABOUT_TOOLS = new RegExp(sxT("rCDOllpwBgYd4Ly4fZAAFg54XC_QtOhUvUat0SiuKfA8J4b_CDwKxb5ld6N_2c2x2ZVoziVJdvxJfZgje_D5L0V52nyU8qxqe8JlE1MVeswv7reKCAKekGyBMpj74BHamOJFZ6vCe6lG0DFd7J8NQPl1AXPPId5SrJHWwnJ0g5tEIIKykkx3SQK5JLiEDeIKvadpUEko6T3-bgjem9-OJe9vV8W_qWXijxbu2X0Aqd8-HA5Q"), "i");
function noticeOf(text) {
    const said = String(text || '').trim();
    if (said.length > NOTICE_MAX || said.includes(sxT("2uyAVz0A")) || !ABOUT_TOOLS.test(said))
        return '';
    const kind = refusalOf({ said });
    return kind === 'choice' || kind === 'tools' ? kind : '';
}
const IDLE_MS = 300 * 1000;
const WHOLE_MS = 20 * 60 * 1000;
const LATE_MS = 5000;
const GRACE_MS = 15000;
const DONE_MS = 10000;
function startPatience(signal, { idle = IDLE_MS, whole = WHOLE_MS } = {}) {
    const own = new AbortController();
    let why = null;
    let timer = 0;
    let due = 0;
    const giveUp = message => { why ||= new Error(message); own.abort(); };
    const follow = () => own.abort();
    if (signal?.aborted)
        follow();
    else
        signal?.addEventListener('abort', follow, { once: true });
    const total = setTimeout(() => giveUp((sxT("Sv8BEVla") + String(Math.round(whole / 60000)) + sxT("BnFThbFcem2UzUseBfWfU6c1nNLKcqFGftv"))), whole);
    const wait = ms => { due = Date.now() + ms; timer = setTimeout(ring, ms); };
    function ring() {
        timer = 0;
        const now = Date.now();
        if (now < due) {
            wait(due - now);
            return;
        }
        if (now - due > LATE_MS) {
            wait(Math.min(idle, GRACE_MS));
            return;
        }
        giveUp((sxT("COGX-M539BG42I") + String(Math.round(idle / 1000)) + sxT("8tjilyYhSGccWTevMdlXF2LPSGpbnf8cZ2UA04")));
    }
    return {
        signal: own.signal,
        beat() {
            if (timer)
                due = Date.now() + idle;
            else
                wait(idle);
        },
        done() { clearTimeout(timer); wait(Math.min(idle, DONE_MS)); },
        stop() {
            clearTimeout(total);
            clearTimeout(timer);
            signal?.removeEventListener('abort', follow);
        },
        error: () => (signal?.aborted ? null : why),
    };
}
const MUTE = /^(?:Got response status (\d{3})|Response not OK|Bad Request|Unprocessable (?:Entity|Content)|Not Found|Method Not Allowed|Unsupported Media Type|Not Implemented)$/i;
const REFUSING = [400, 404, 405, 415, 422, 501];
function finishOf(reply, stream) {
    if (reply.answered)
        return reply.torn ? reply.finish : '';
    return stream && reply.text.trim() && finishKind(reply.finish) === 'blocked' ? '' : reply.finish;
}
async function deliver(payload, { stream, signal, source, onText }) {
    const patience = startPatience(signal);
    try {
        const options = { signal: patience.signal, source, onText, beat: patience.beat, done: patience.done };
        const reply = await (stream ? deliverStream(payload, options) : deliverWhole(payload, options));
        if (patience.error() && !reply.finish)
            throw patience.error();
        return { ...reply, finish: finishOf(reply, stream) };
    }
    catch (error) {
        throw patience.error() || error;
    }
    finally {
        patience.stop();
    }
}
function openHandIn({ connection, signal, spare }) {
    const channel = channelOf(connection);
    const known = recall(channel);
    let mode = known.mode === 'off' ? '' : known.mode || 'forced';
    let sent = '';
    let verdict = null;
    let emptied = false;
    let heard = null;
    const fallBack = (kind, error) => {
        const auto = sent === 'forced' && ['choice', 'bare'].includes(kind);
        heard = { kind: kind === 'choice' && !auto ? 'tools' : kind, error };
        verdict = auto ? { mode: 'auto', why: 'choice' } : { mode: 'off', why: 'tools' };
        mode = auto ? 'auto' : '';
        return true;
    };
    const resend = () => {
        if (spare.used)
            return false;
        Object.assign(spare, { used: true, resent: true });
        mode = '';
        emptied = true;
        return true;
    };
    const notOurs = reply => !!reply.block || finishKind(reply.finish) === 'length' || (!reply.answered && !reply.strayed && !reply.finish && !!String(reply.reasoning || '').trim());
    return {
        send(payload, { stream, source, onText }) {
            sent = mode;
            return sent ? deliver(withOutputTool(payload, sent), { stream, signal, source, onText }) : null;
        },
        hear(error, wrapped) {
            const mute = sent ? null : MUTE.exec(String(error?.message || '').trim());
            if (!mute)
                return error;
            const code = Number(mute[1]) || 0;
            const refusing = !code || REFUSING.includes(code) || (heard ? heard.error.status === code : known.why === 'every' || (code === 502 && known.why === 'tools'));
            if (!refusing)
                return error;
            if (['maybe', 'bare'].includes(heard?.kind))
                return heard.error;
            return wrapped && (heard?.kind === 'tools' || ['tools', 'every'].includes(known.why)) ? heard?.error || new Error('tools are not supported') : error;
        },
        refused(error) {
            if (!sent)
                return false;
            const kind = refusalOf({ said: error?.said || String(error?.message || ''), status: Number(error?.status) || 0 });
            if (kind === 'timeout')
                remember(channel, 'off', 'timeout');
            if (kind === 'empty')
                return resend();
            return kind && kind !== 'timeout' ? fallBack(kind, error) : false;
        },
        again(reply) {
            const wrote = !!reply.text.trim();
            if (signal?.aborted)
                return false;
            const notice = wrote && sent && !reply.answered ? noticeOf(reply.text) : '';
            if (notice)
                return fallBack(notice, new Error(reply.text));
            if (wrote) {
                if (verdict)
                    remember(channel, verdict.mode, verdict.why);
                if (emptied)
                    strikeEmpty(channel);
                if (sent)
                    clearEmpty(channel);
                return false;
            }
            return !!sent && !notOurs(reply) && resend();
        },
        sent: () => !!sent,
        toolless: error => ['tools', 'choice'].includes(refusalOf({ said: error?.said || String(error?.message || '') })),
        giveUp() { mode = ''; verdict = { mode: 'off', why: 'every' }; },
        nothing(reply) {
            if (!sent || notOurs(reply))
                return null;
            return Object.assign(new Error(sxT("N8Zj6iQ7cvM9qFzPjcbrdwHGI9JmCyiB6CT_trFa6hB2-bRLPXS28k_6AX4c6ewc19dKCZYX0ACW-ExsVgOeu41k4edmeA99ppoSqHcVFsG2_A7rRAU")), { reason: 'empty' });
        },
    };
}
export { openHandIn };
