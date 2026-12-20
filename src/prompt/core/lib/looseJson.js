export function stripWrapping(raw) {
    return String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").replace(/```(?:json)?/gi, "");
}
export function objectStarts(text) {
    return [...String(text).matchAll(/\{\s*"/g)].map((match) => match.index);
}
function closesString(text, at) {
    let i = at + 1;
    while (i < text.length && /\s/.test(text[i]))
        i += 1;
    return i >= text.length || ",}]:".includes(text[i]);
}
export function objectEnd(text, start) {
    let depth = 0;
    let inString = false;
    for (let i = start; i < text.length; i += 1) {
        const c = text[i];
        if (inString) {
            if (c === "\\")
                i += 1;
            else if (c === '"' && closesString(text, i))
                inString = false;
            continue;
        }
        if (c === '"')
            inString = true;
        else if (c === "{" || c === "[")
            depth += 1;
        else if (c === "}" || c === "]") {
            depth -= 1;
            if (depth === 0)
                return i;
        }
    }
    return -1;
}
const ESCAPES = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };
export function repairJson(text) {
    let out = "";
    let inString = false;
    for (let i = 0; i < text.length; i += 1) {
        const c = text[i];
        if (!inString) {
            if (c === '"')
                inString = true;
            out += c;
            continue;
        }
        if (c === "\\") {
            const next = text[i + 1];
            if (next !== undefined && next in ESCAPES) {
                out += c + next;
                i += 1;
            }
            else if (next === "u" && /^[0-9a-fA-F]{4}$/.test(text.slice(i + 2, i + 6))) {
                out += text.slice(i, i + 6);
                i += 5;
            }
            continue;
        }
        if (c === '"') {
            if (closesString(text, i)) {
                inString = false;
                out += c;
            }
            else
                out += '\\"';
        }
        else if (c === "\n")
            out += "\\n";
        else if (c === "\r")
            out += "\\r";
        else if (c === "\t")
            out += "\\t";
        else if (c >= " ")
            out += c;
    }
    return out;
}
const noTrailingCommas = (text) => text.replace(/,\s*([}\]])/g, "$1");
export function parseObject(piece) {
    const repaired = repairJson(piece);
    for (const candidate of [piece, noTrailingCommas(piece), repaired, noTrailingCommas(repaired)]) {
        try {
            const data = JSON.parse(candidate);
            if (data && typeof data === "object" && !Array.isArray(data))
                return data;
        }
        catch { }
    }
    return null;
}
const STOP = Symbol("stop");
class Unfinished {
    constructor(items) { this.items = items; }
}
export function salvageJson(raw) {
    const text = stripWrapping(raw);
    const start = objectStarts(text)[0];
    if (start === undefined)
        return null;
    let i = start;
    let cut = false;
    const space = () => {
        while (i < text.length && /\s/.test(text[i]))
            i += 1;
    };
    function string() {
        let out = "";
        i += 1;
        while (i < text.length) {
            const c = text[i];
            if (c === "\\") {
                const next = text[i + 1];
                if (next === undefined)
                    return STOP;
                if (next in ESCAPES) {
                    out += ESCAPES[next];
                    i += 2;
                    continue;
                }
                if (next === "u") {
                    const hex = text.slice(i + 2, i + 6);
                    if (hex.length < 4)
                        return STOP;
                    if (/^[0-9a-fA-F]{4}$/.test(hex)) {
                        out += String.fromCharCode(parseInt(hex, 16));
                        i += 6;
                        continue;
                    }
                }
                i += 1;
                continue;
            }
            if (c === '"' && closesString(text, i)) {
                i += 1;
                return out;
            }
            out += c;
            i += 1;
        }
        return STOP;
    }
    function value(outer) {
        space();
        if (i >= text.length)
            return STOP;
        const c = text[i];
        if (c === '"')
            return string();
        if (c === "{")
            return object(outer);
        if (c === "[")
            return array();
        const literal = /^(?:-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)/.exec(text.slice(i, i + 40));
        if (!literal)
            return STOP;
        i += literal[0].length;
        if (i >= text.length)
            return STOP;
        return JSON.parse(literal[0]);
    }
    function object(outer) {
        const out = {};
        const unfinished = () => {
            if (!outer)
                return STOP;
            cut = true;
            return out;
        };
        i += 1;
        for (;;) {
            space();
            if (i >= text.length)
                return unfinished();
            if (text[i] === "}") {
                i += 1;
                return out;
            }
            if (text[i] === ",") {
                i += 1;
                continue;
            }
            if (text[i] !== '"')
                return unfinished();
            const key = string();
            space();
            if (key === STOP || text[i] !== ":")
                return unfinished();
            i += 1;
            const item = value(false);
            if (item === STOP)
                return unfinished();
            if (item instanceof Unfinished) {
                if (outer)
                    out[key] = item.items;
                return unfinished();
            }
            out[key] = item;
        }
    }
    function array() {
        const items = [];
        i += 1;
        for (;;) {
            space();
            if (i >= text.length)
                return new Unfinished(items);
            if (text[i] === "]") {
                i += 1;
                return items;
            }
            if (text[i] === ",") {
                i += 1;
                continue;
            }
            const item = value(false);
            if (item === STOP || item instanceof Unfinished)
                return new Unfinished(items);
            items.push(item);
        }
    }
    const data = object(true);
    if (data === STOP || !Object.keys(data).length)
        return null;
    return { data, cut };
}
export function replyCut(raw) {
    const text = stripWrapping(raw);
    const start = objectStarts(text)[0];
    return start !== undefined && objectEnd(text, start) < 0;
}
export function joinReply(partial, more) {
    const head = String(partial ?? "");
    const tail = stripWrapping(more).replace(/^[\r\n]+/, "");
    if (!tail.trim())
        return head;
    const start = objectStarts(head)[0];
    const opening = start === undefined ? "" : head.slice(start).match(/^\{\s*"[^"]{1,40}"\s*:/)?.[0] || "";
    if (opening && tail.trimStart().startsWith(opening))
        return tail.trimStart();
    for (let size = Math.min(tail.length, 200); size >= 4; size -= 1) {
        if (head.endsWith(tail.slice(0, size)))
            return head + tail.slice(size);
    }
    return head + tail;
}
