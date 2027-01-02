import { sxT } from "../textTable.js?v=0.88.0";
import { GREETING_TITLE } from "./charTarget.js?v=0.88.0";
import { a7 as AVATAR_TITLE } from "./ball.js?v=0.88.0";
import "./idle.js?v=0.88.0";
import "./boot.js?v=0.88.0";
import "./chat.js?v=0.88.0";
const PARAGRAPH_LIMITS = Object.freeze({ limit: 260, target: 200, minPart: 40 });
const SKIP_SECTIONS = new Set([GREETING_TITLE, AVATAR_TITLE, sxT("zZb1Dw")]);
const SECTION = new RegExp(sxT("3ICe93QdOEDGFwUxDI8XQAeEF3gOE366E7MEYx-eYE2T-TUPw_83OiQ6r23BBlYIEow"), "");
const FENCE = /^\s*(?:`{3,}|~{3,})/;
const UNTOUCHED = new RegExp(sxT("xYWZXdLkDeVU2JZV3C5kek2i1cyzoYHu3Heso9Nw5X1struiyb6oS4Fp4XQxxr-pcWTXH1lZKupcJUDlrtg9m9Qkf0mV8Xop632xV6GIV38li5K1KgpCZ94Tr1gIdfoKnN0pXgcXUJsuuZ1KWYhktw"), "");
const LIST = new RegExp(sxT("7a3qzQnpb5TkKoXqCXw0mZEms8ddaVYAYFw4qSQ_tQn5aLmkO2WU0_MxhEV0iVay3ETj6i6gM7PkDDZkwN7FeCsD"), "");
const OPEN = sxT("hZ8msCsBG3Rxi-GuOa4o2yCIVcMm24");
const CLOSE = sxT("hH8jsCTBGjRoi-fuO74x2y8ID5M224");
const END = sxT("GkDtO9GH");
const LEANS_BACK = new RegExp(sxT("qzzCCKIAw-MVLfu3mKC7s30UOJ8_OmiK_0ALQ0MXir3HNJ9qbKqZW3mr3snggGVh2BaJYVc3mV8iS6VL02YvalDO4MIjIzYgHWzb5bsja78qD73x7DOoF9H3wBNB_Kx2LYR8-g1oRUbxWBLcHhj_q61eO4FrNo-GN71FTGZY5Gzfy7xbPG6svFlwEmcWOxFZPc-jMrMx9sGxUwyIqQA3_CqVJSNy34S8lAMOFwcdnExYo6EddCXqxkfv"), "");
function cutSentences(text) {
    const sentences = [];
    let depth = 0;
    let straight = false;
    let bold = false;
    let start = 0;
    for (let index = 0; index < text.length; index += 1) {
        const char = text[index];
        if (char === "*" && text[index + 1] === "*") {
            bold = !bold;
            index += 1;
            continue;
        }
        if (char === '"')
            straight = !straight;
        else if (OPEN.includes(char))
            depth += 1;
        else if (CLOSE.includes(char))
            depth = Math.max(0, depth - 1);
        else if (END.includes(char) && depth === 0 && !straight && !bold) {
            let end = index + 1;
            while (end < text.length && (END.includes(text[end]) || CLOSE.includes(text[end]) || /\s/.test(text[end])))
                end += 1;
            sentences.push(text.slice(start, end));
            start = end;
            index = end - 1;
        }
    }
    if (start < text.length)
        sentences.push(text.slice(start));
    return sentences;
}
function balance(sentences, count) {
    const ideal = sentences.reduce((sum, sentence) => sum + sentence.length, 0) / count;
    const lean = (0.3 * ideal) ** 2;
    const ends = sentences.reduce((sums, sentence) => [...sums, sums.at(-1) + sentence.length], [0]);
    const size = (start, end) => ends[end] - ends[start];
    const best = Array.from({ length: count + 1 }, () => new Array(sentences.length + 1).fill(Infinity));
    const from = Array.from({ length: count + 1 }, () => new Array(sentences.length + 1).fill(0));
    best[0][0] = 0;
    for (let parts = 1; parts <= count; parts += 1) {
        for (let end = parts; end <= sentences.length; end += 1) {
            for (let cut = parts - 1; cut < end; cut += 1) {
                if (best[parts - 1][cut] === Infinity)
                    continue;
                const cost = best[parts - 1][cut] + (size(cut, end) - ideal) ** 2 + (cut > 0 && LEANS_BACK.test(sentences[cut]) ? lean : 0);
                if (cost < best[parts][end]) {
                    best[parts][end] = cost;
                    from[parts][end] = cut;
                }
            }
        }
    }
    const pieces = [];
    for (let parts = count, end = sentences.length; parts > 0; parts -= 1) {
        const cut = from[parts][end];
        pieces.unshift(sentences.slice(cut, end).join("").trim());
        end = cut;
    }
    return pieces;
}
function splitText(text) {
    const { limit, target, minPart } = PARAGRAPH_LIMITS;
    if (text.length <= limit)
        return [text];
    const sentences = cutSentences(text);
    for (let count = Math.min(sentences.length, Math.max(2, Math.round(text.length / target))); count >= 2; count -= 1) {
        const pieces = balance(sentences, count);
        if (pieces.every(piece => piece.length >= minPart))
            return pieces.flatMap(splitText);
    }
    return [text];
}
function splitLongParagraphs(text) {
    const lines = String(text ?? "").split("\n");
    const out = [];
    let skip = false;
    let fenced = false;
    let needGap = false;
    for (const line of lines) {
        const gap = needGap;
        needGap = false;
        if (FENCE.test(line)) {
            fenced = !fenced;
            out.push(line);
            continue;
        }
        if (fenced) {
            out.push(line);
            continue;
        }
        const title = line.match(SECTION)?.[1]?.trim();
        if (title)
            skip = SKIP_SECTIONS.has(title);
        if (skip || !line.trim() || UNTOUCHED.test(line)) {
            out.push(line);
            continue;
        }
        const item = line.match(LIST);
        if (gap && !item)
            out.push("");
        const lead = item ? item[1] : line.match(/^\s*/)[0];
        const pieces = splitText(item ? item[2] : line.slice(lead.length));
        if (pieces.length < 2) {
            out.push(line);
            continue;
        }
        const indent = item ? " ".repeat(lead.length) : lead;
        out.push(lead + pieces[0]);
        for (const piece of pieces.slice(1))
            out.push("", indent + piece);
        needGap = true;
    }
    return out.join("\n");
}
export { PARAGRAPH_LIMITS, splitLongParagraphs };
