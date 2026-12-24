function scan(src, from, stops) {
    let depth = 0;
    let quote = "";
    for (let i = from; i < src.length; i++) {
        const c = src[i];
        if (quote) {
            if (c === "\\")
                i++;
            else if (c === quote)
                quote = "";
            continue;
        }
        if (c === '"' || c === "'")
            quote = c;
        else if (c === "(")
            depth++;
        else if (c === ")")
            depth = Math.max(0, depth - 1);
        else if (depth === 0 && stops.includes(c))
            return i;
    }
    return src.length;
}
function skipBlock(src, from) {
    let depth = 1;
    let i = from;
    while (i < src.length && depth > 0) {
        const stop = scan(src, i, "{}");
        if (stop >= src.length)
            return src.length;
        depth += src[stop] === "{" ? 1 : -1;
        i = stop + 1;
    }
    return i;
}
const splitTop = text => {
    const parts = [];
    let from = 0;
    for (;;) {
        const stop = scan(text, from, ",");
        parts.push(text.slice(from, stop).trim());
        if (stop >= text.length)
            break;
        from = stop + 1;
    }
    return parts.filter(Boolean);
};
const nest = (parent, child) => splitTop(parent).flatMap(outer => splitTop(child).map(inner => (inner.includes("&") ? inner.replace(/&/g, outer) : `${outer} ${inner}`))).join(",");
function parseRuleBody(src, from) {
    const decls = [];
    const nested = [];
    let i = from;
    while (i < src.length) {
        const stop = scan(src, i, ";{}");
        const chunk = src.slice(i, stop).trim();
        if (src[stop] === "{") {
            const inner = parseRuleBody(src, stop + 1);
            if (chunk && !chunk.startsWith("@"))
                nested.push({ selector: chunk, decls: inner.decls }, ...inner.nested);
            i = inner.end;
            continue;
        }
        const colon = chunk.indexOf(":");
        if (colon > 0) {
            const prop = chunk.slice(0, colon).trim();
            decls.push([prop.startsWith("--") ? prop : prop.toLowerCase(), chunk.slice(colon + 1).trim()]);
        }
        i = stop + 1;
        if (src[stop] === "}" || stop >= src.length)
            return { decls, nested, end: Math.min(stop + 1, src.length) };
    }
    return { decls, nested, end: src.length };
}
function parseBlock(src, from, inside) {
    const nodes = [];
    let i = from;
    while (i < src.length) {
        while (i < src.length && /[\s;]/.test(src[i]))
            i++;
        if (i >= src.length)
            break;
        if (src[i] === "}") {
            if (inside)
                return { nodes, end: i + 1 };
            i++;
            continue;
        }
        if (src[i] === "@") {
            const stop = scan(src, i, ";{}");
            const [, name = "", prelude = ""] = src.slice(i, stop).trim().match(/^@([\w-]+)\s*([\s\S]*)$/) || [];
            if (src[stop] !== "{") {
                i = stop + 1;
                continue;
            }
            const kind = name.toLowerCase().replace(/^-webkit-/, "");
            if (["media", "supports", "keyframes"].includes(kind)) {
                const inner = parseBlock(src, stop + 1, true);
                nodes.push({ at: kind, prelude: prelude.trim(), children: inner.nodes });
                i = inner.end;
            }
            else {
                i = skipBlock(src, stop + 1);
            }
            continue;
        }
        const stop = scan(src, i, "{};");
        if (src[stop] !== "{") {
            i = stop + 1;
            continue;
        }
        const selector = src.slice(i, stop).trim();
        const body = parseRuleBody(src, stop + 1);
        nodes.push({ selector, decls: body.decls });
        for (const item of body.nested)
            nodes.push({ selector: nest(selector, item.selector), decls: item.decls });
        i = body.end;
    }
    return { nodes, end: src.length };
}
function parseCss(text) {
    const src = String(text ?? "").replace(/\/\*[\s\S]*?(?:\*\/|$)/g, "").replace(/<\/?style[^>]*>/gi, "");
    return parseBlock(src, 0, false).nodes;
}
function stringifyCss(nodes) {
    return nodes.map(node => {
        if (node.at) {
            const inner = stringifyCss(node.children);
            return inner ? `@${node.at} ${node.prelude}{${inner}}` : "";
        }
        const body = node.decls.map(([prop, value]) => `${prop}:${value}`).join(";");
        return node.selector && body ? `${node.selector}{${body}}` : "";
    }).join("");
}
const BAD_VALUE = /url\s*\(|image-set\s*\(|expression\s*\(|javascript:|@import|<\/|\d(?:\.\d+)?(?:d|s|l)?vh\b/i;
const DATA_IMAGE = /^data:image\/(?:svg\+xml|png|jpe?g|gif|webp)[;,]/i;
const DATA_MAX = 3000;
function keepImages(value) {
    let bad = false;
    const out = value.replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"']*))\s*\)/gi, (whole, a, b, c) => {
        const inner = String(a ?? b ?? c ?? "").trim();
        if (!DATA_IMAGE.test(inner) || inner.length > DATA_MAX) {
            bad = true;
            return whole;
        }
        return `url("${inner.replace(/[<>#"]/g, (ch) => ({ "<": "%3C", ">": "%3E", "#": "%23", '"': "%22" })[ch])}")`;
    });
    return bad ? null : out;
}
function cleanDecl([prop, raw]) {
    if (!/^-?-?[a-zA-Z][\w-]*$/.test(prop) || !raw)
        return null;
    const value = /url\s*\(/i.test(raw) ? keepImages(raw) : raw;
    if (value === null)
        return null;
    const rest = value.replace(/url\("[^"]*"\)/g, "");
    if (BAD_VALUE.test(rest) || ["behavior", "-moz-binding", "backdrop-filter", "-webkit-backdrop-filter"].includes(prop))
        return null;
    if (/\\/.test(rest.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '""')))
        return null;
    if (prop === "position" && /fixed/i.test(value))
        return null;
    if (prop === "filter" && /blur\s*\(/i.test(value))
        return null;
    return [prop, value];
}
const isAnimation = prop => /^(?:-webkit-)?animation(?:-|$)/.test(prop);
const stated = selector => selector.replace(/\[\s*data-done\s*\]/g, '[data-done="✓"]').replace(/\[\s*data-now\s*\]/g, '[data-now="▶"]');
function opened(selector) {
    return splitTop(selector).map(part => {
        const bare = part.replace(/^\s*(?::root|html|body)\b\s*/i, "");
        const head = bare.match(/^[^\s>+~]+/)?.[0] || "";
        if (/\.sx(?![\w-])/.test(head))
            return /\[open\]/.test(head) ? bare : `${head}[open]${bare.slice(head.length)}`;
        return `.sx[open] ${bare}`.trim();
    }).join(",");
}
function cleanNodes(nodes) {
    const out = [];
    for (const node of nodes) {
        if (node.at) {
            const children = node.at === "keyframes" ? node.children.map(frame => (frame.at ? frame : { selector: frame.selector, decls: frame.decls.map(cleanDecl).filter(Boolean) })).filter(frame => frame.at || (frame.selector && frame.decls.length)) : cleanNodes(node.children);
            if (children.length && !/[{};<]/.test(node.prelude))
                out.push({ ...node, children });
            continue;
        }
        const selector = stated(splitTop(node.selector).filter(part => !/:has\(|[<{}]/.test(part)).join(","));
        const decls = node.decls.map(cleanDecl).filter(Boolean);
        if (!selector || !decls.length)
            continue;
        const still = decls.filter(([prop]) => !isAnimation(prop));
        const plays = decls.filter(([prop]) => isAnimation(prop));
        if (still.length)
            out.push({ selector, decls: still });
        if (plays.length)
            out.push({ selector: opened(selector), decls: plays });
    }
    return out;
}
function cleanStatusCss(text) {
    return stringifyCss(cleanNodes(parseCss(text)));
}
const VOID = new Set(["br", "hr", "wbr", "col", "area"]);
const DROP_WITH_TEXT = /<(script|style|iframe|object|embed|noscript|template|textarea|select|form|foreignobject|title|audio|video|canvas)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi;
const DROP_TAG = /^(?:script|style|iframe|object|embed|noscript|template|textarea|select|form|foreignobject|title|input|img|image|link|meta|base|audio|video|source|track|canvas|button|use|a|html|head|body|frame|frameset|portal|animate|set|animatemotion|animatetransform|discard)$/i;
const DROP_ATTR = /^(?:on|src|srcset|href|xlink:href|action|formaction|background|poster|ping|download|target)|^(?:id|name|for|form)$/i;
const ATTR = /([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
function splitDecls(text) {
    const parts = [];
    for (let from = 0; from < text.length;) {
        const end = scan(text, from, ";");
        parts.push(text.slice(from, end).trim());
        from = end + 1;
    }
    return parts.filter(Boolean);
}
function cleanAttrs(text) {
    const kept = [];
    for (const [, rawName, a, b, c] of text.matchAll(ATTR)) {
        const name = rawName.toLowerCase();
        if (DROP_ATTR.test(name))
            continue;
        let value = a ?? b ?? c;
        if (name === "style" && value !== undefined) {
            value = splitDecls(value).map(part => { const colon = part.indexOf(":"); return colon > 0 ? cleanDecl([part.slice(0, colon).trim().toLowerCase(), part.slice(colon + 1).trim()]) : null; }).filter(Boolean).map(([prop, val]) => `${prop}:${val}`).join(";");
            if (!value)
                continue;
        }
        kept.push(value === undefined ? rawName : `${rawName}="${String(value).replace(/"/g, "&quot;").replace(/</g, "&lt;")}"`);
    }
    return kept.length ? ` ${kept.join(" ")}` : "";
}
function cleanStatusHtml(text) {
    let source = String(text ?? "").replace(/<!--[\s\S]*?(?:-->|$)/g, "");
    const css = [...source.matchAll(/<style\b[^>]*>([\s\S]*?)(?:<\/style\s*>|$)/gi)].map(match => match[1]).join("\n");
    source = source.replace(DROP_WITH_TEXT, "");
    const stack = [];
    let html = "";
    let from = 0;
    for (const match of source.matchAll(/<(\/?)([a-zA-Z][\w:-]*)([^<>]*?)(\/?)>/g)) {
        html += source.slice(from, match.index).replace(/</g, "&lt;");
        from = match.index + match[0].length;
        const [, closing, rawTag, attrs, selfClosing] = match;
        const tag = rawTag.toLowerCase();
        if (DROP_TAG.test(tag))
            continue;
        if (closing) {
            const at = stack.lastIndexOf(tag);
            if (at < 0)
                continue;
            while (stack.length > at)
                html += `</${stack.pop()}>`;
            continue;
        }
        html += `<${rawTag}${cleanAttrs(attrs)}${selfClosing ? "/" : ""}>`;
        if (!selfClosing && !VOID.has(tag))
            stack.push(tag);
    }
    html += source.slice(from).replace(/</g, "&lt;");
    while (stack.length)
        html += `</${stack.pop()}>`;
    return { html: html.replace(/\s*[\r\n]+\s*/g, " ").replace(/[ \t]{2,}/g, " ").trim(), css };
}
function elementRange(html, attr, value, from = 0) {
    const open = new RegExp(`<([a-zA-Z][\\w:-]*)(?:\\s[^<>]*?)?\\s${attr}="${String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^<>]*?>`, "g");
    open.lastIndex = from;
    const found = open.exec(html);
    if (!found)
        return null;
    if (found[0].endsWith("/>") || VOID.has(found[1].toLowerCase()))
        return [found.index, found.index + found[0].length];
    const tags = /<(\/?)([a-zA-Z][\w:-]*)[^<>]*?(\/?)>/g;
    tags.lastIndex = found.index;
    let depth = 0;
    for (let next; (next = tags.exec(html));) {
        const [whole, closing, tag, self] = next;
        if (self || VOID.has(tag.toLowerCase()))
            continue;
        depth += closing ? -1 : 1;
        if (!depth)
            return [found.index, next.index + whole.length];
    }
    return [found.index, html.length];
}
export { cleanStatusCss, cleanStatusHtml, elementRange, parseCss, splitTop, stringifyCss };
