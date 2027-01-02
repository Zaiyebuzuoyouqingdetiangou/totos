import { sxT } from "../textTable.js?v=0.88.1";
import { a3 as parseNpcs, b0 as halfway, X as wholeNpcText, b1 as reworkNote } from "./chat.js?v=0.88.1";
import { H as HEADING } from "./idle.js?v=0.88.1";
import { buildRequest } from "./request.js?v=0.88.1";
import "./boot.js?v=0.88.1";
import "./ball.js?v=0.88.1";
import "./helper.js?v=0.88.1";
import "./panel.js?v=0.88.1";
import "./selfName.js?v=0.88.1";
import "./paragraphs.js?v=0.88.1";
import "./charTarget.js?v=0.88.1";
import "./opening.js?v=0.88.1";
import "./template.js?v=0.88.1";
const NO_STOP = new Set([sxT("zZb1Dw"), sxT("VqYU-B5QkvXq-I")]);
const LAST = sxT("qnchcr3nV6k");
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hasTitle = (text, title) => new RegExp((sxT("foSPPogcsr3-K5QvGzC5obguaRrSPjPkxRtxhPPlZb8tBSNlkosYbbTuedgqg1dQNNTR23dUEILILMeJphDk2ZWUNNneJ7rF5aw5Y8A_0CsQAuYQbHF2WWPhUuVZmI") + String(escape(title)) + sxT("AFXrZvCrPBceGJzhevFX1VpGNYmNzfb3oNJRlmkEQS1QP00mhzPMj5ocepFla1XlM3wih7CbRRIe8aVm")), 'm').test(text);
function looksUnfinished(text, { kind, input, closing = [], again = false }) {
    if (input.target === 'npc') {
        const people = parseNpcs(text);
        return !people.length || people.some(npc => !npc.complete) || (kind !== 'rewrite' && people.length < (Number(input.count) || 0));
    }
    if (closing.some(title => !hasTitle(text, title)) && !(again && hasTitle(text, LAST)))
        return true;
    const last = String(text).split('\n').reduce((title, line) => line.match(HEADING)?.[1] || title, '');
    return !NO_STOP.has(last) && halfway(text);
}
function joinPeople(head, tail) {
    if (!String(head ?? '').trim())
        return String(tail ?? '').trim();
    const had = new Set(parseNpcs(head).filter(npc => npc.complete).map(npc => npc.name));
    const more = parseNpcs(tail).filter(npc => !had.has(npc.name)).map(npc => npc.raw).join('\n\n');
    return more ? [wholeNpcText(head), more].filter(Boolean).join('\n\n') : String(head ?? '');
}
function carryOnRequest(input, soFar, rework = null) {
    const npc = input.target === 'npc';
    const symbol = input.symbol || (npc || input.opening || input.playAs ? '' : sxT("zYtT27jescj4VNrvnaEItw"));
    const request = buildRequest('continue', { ...input, symbol, previousOutput: npc ? wholeNpcText(soFar) : soFar });
    return rework ? { ...request, user: request.user + reworkNote(rework), closing: (request.closing || []).filter(title => title === sxT("OSjCgpD5UfC")) } : request;
}
export { carryOnRequest, joinPeople, looksUnfinished };
