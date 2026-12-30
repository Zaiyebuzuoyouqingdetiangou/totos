const lower = text => String(text || '').toLowerCase();
function hitsIn(text, query) {
    const word = lower(query);
    const hay = lower(text);
    const out = [];
    if (!word)
        return out;
    for (let at = hay.indexOf(word); at !== -1; at = hay.indexOf(word, at + word.length))
        out.push(at);
    return out;
}
const countIn = (text, query) => hitsIn(text, query).length;
function snippet(text, query, n = 0, { lead = 12, tail = 18 } = {}) {
    const source = String(text || '');
    const at = hitsIn(source, query)[n];
    if (at === undefined)
        return null;
    const end = at + String(query).length;
    let start = Math.max(0, at - lead);
    const lineStart = source.lastIndexOf('\n', at - 1) + 1;
    if (lineStart > start)
        start = lineStart;
    let stop = Math.min(source.length, end + tail);
    const lineEnd = source.indexOf('\n', end);
    if (lineEnd !== -1 && lineEnd < stop)
        stop = lineEnd;
    const tidy = part => part.replace(/\*\*/g, '').replace(/^\s*(?:#{1,6}|[-*•])\s*/, '');
    return {
        before: (start > lineStart ? '…' : '') + tidy(source.slice(start, at)),
        hit: source.slice(at, end),
        after: source.slice(end, stop).replace(/\*\*/g, '') + (stop < source.length && source[stop] !== '\n' ? '…' : ''),
    };
}
function replaceAll(text, query, to) {
    const source = String(text || '');
    const hits = hitsIn(source, query);
    if (!hits.length)
        return { text: source, count: 0 };
    let out = '';
    let last = 0;
    for (const at of hits) {
        out += source.slice(last, at) + to;
        last = at + String(query).length;
    }
    return { text: out + source.slice(last), count: hits.length };
}
function replaceNth(text, query, to, n) {
    const source = String(text || '');
    const at = hitsIn(source, query)[n];
    if (at === undefined)
        return source;
    return source.slice(0, at) + to + source.slice(at + String(query).length);
}
export { replaceNth as a, countIn as c, hitsIn as h, replaceAll as r, snippet as s };
