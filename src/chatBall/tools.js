import { sxT } from "../textTable.js?v=0.58.3";
import { refreshPersona, getSupplement, personaLog, converse, entries, withCut } from "./supplement.js?v=0.58.3";
import { cardReference } from "./cardRef.js?v=0.58.3";
import { TOOLS } from "./toolList.js?v=0.58.3";
export { TOOLS };
let toolsCore = null;
const loadTools = () => (toolsCore ??= import("../prompt/core/lib/assistantTools.js?v=0.58.3"));
export async function askTool(tool, ask = '') {
    const info = TOOLS.find(item => item.tool === tool);
    if (!info || getSupplement().status === 'thinking')
        return false;
    const persona = await refreshPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSA1o5qHdv9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const log = personaLog(persona.id);
    for (const item of log)
        if (item.status === 'proposed')
            item.status = 'dropped';
    const words = String(ask || '').trim().slice(0, 1000);
    log.push({ id: `u${Date.now()}`, who: 'user', text: words ? ("" + String(info.name) + sxT("sE7") + String(words)) : info.name });
    const card = await cardReference(`${words}\n${String(persona.description || '').slice(0, tool === 'card' ? 20000 : 2000)}`.trim()).catch(() => null);
    const why = (sxT("pKCqFFHDHuWZzw") + String(info.name));
    await converse(persona, log, { retryTool: tool, retryAsk: words }, 8000, async (parts) => {
        const core = await loadTools();
        const request = core.buildToolRequest(tool, { parts, card, ask: words });
        return {
            request,
            take(raw, proposal) {
                const reply = core.parseToolReply(tool, raw, parts.map(part => part.id));
                const tagged = edit => ({ ...proposal(edit), why });
                if (tool === 'all')
                    return withCut(reply, allItems(reply, tagged, keyCards(reply, parts, persona).map(item => ({ ...item, why })), request.skipped));
                if (tool === 'wardrobe')
                    return withCut(reply, groupItems(reply, persona, why, parts));
                if (reply.conflicts.length)
                    return withCut(reply, conflictItems(reply, tagged));
                if (tool === 'keys')
                    return withCut(reply, keyItems(reply, parts, persona).map(item => (item.keys ? { ...item, why } : item)));
                return withCut(reply, entries({ ...reply, edit: reply.edits[0] || null, conflict: '' }, tagged));
            },
        };
    });
    return true;
}
const lead = text => ({ id: `x${Date.now()}`, who: 'xiaowa', text });
function issueCards(conflicts, proposal, run) {
    const now = Date.now();
    return conflicts.flatMap((clash, index) => {
        const pair = clash.choices.length > 1 ? `p${now}-${index}` : undefined;
        const id = `x${now}-c${clash.kind || ''}${index}`;
        return [{ id, who: 'xiaowa', text: clash.what, follow: true },
            ...clash.choices.map((choice, at) => ({ id: `${id}-${at}`, who: 'xiaowa', text: '', follow: true, choice: choice.label, pair, run: pair ? undefined : run, ...proposal(choice.edit) }))];
    });
}
function conflictItems(reply, proposal) {
    return [lead(reply.say), ...issueCards(reply.conflicts, proposal, reply.conflicts.length > 1 ? `r${Date.now()}` : undefined)];
}
function keyCards(reply, parts, persona, run) {
    const now = Date.now();
    return reply.keys.map((item, index) => {
        const part = parts.find(one => one.id === item.part);
        return { id: `x${now}-k${index}`, who: 'xiaowa', text: '', follow: true, run,
            keys: { part: item.part, before: part?.keys || [], after: item.keys, why: item.why },
            where: part?.title || sxT("F5A71XBi"), book: persona.lorebook || '', personaId: persona.id, status: 'proposed' };
    });
}
const keyItems = (reply, parts, persona) => [lead(reply.say), ...keyCards(reply, parts, persona, reply.keys.length > 1 ? `k${Date.now()}` : undefined)];
const ALL_HEADS = { conflict: sxT("LSue-ojajvC"), card: sxT("F4cS5tgk69TJQFuXJ1w"), gap: sxT("gYjHSgOcgJKIjnzy1DrEUw"), cliche: sxT("OYpMDw") };
const skipWhy = name => (name === TOOLS.find(item => item.tool === 'card').name ? sxT("8vqkBKV0p6gQNzwLX_FCgjWeJqI") : sxT("IRDL59GLK0jDzpikT1w"));
function allItems(reply, proposal, keys, skipped = []) {
    const now = Date.now();
    const run = `a${now}`;
    const missed = skipped.map(name => (sxT("XOk") + String(name) + sxT("PFuDHw") + String(skipWhy(name)) + sxT("Tz7"))).join(sxT("4qk"));
    const head = (name, count) => ({ id: `h${now}-${name}`, who: 'xiaowa', text: '', head: ("" + String(name) + " \u00B7 " + String(count) + sxT("v_uSTy")), follow: true });
    const parts = Object.entries(ALL_HEADS).flatMap(([kind, name]) => {
        const list = reply.conflicts.filter(item => item.kind === kind);
        return list.length ? [head(name, list.length), ...issueCards(list, proposal, run)] : [];
    });
    return [lead(reply.say + (missed ? (sxT("uv4JdauNak4PUmI_") + String(missed) + sxT("4Kk")) : '')), ...parts,
        ...(keys.length ? [head(sxT("O1OJSnRc"), keys.length), ...keys.map(item => ({ ...item, run }))] : [])];
}
function groupItems(reply, persona, why, parts) {
    const now = Date.now();
    const run = reply.groups.length > 1 ? `w${now}` : undefined;
    const has = title => parts.some(part => part.id !== 'desc' && part.title.trim() === (sxT("mEFmSHrZQxGKcwS_bPh98C_g") + String(title)));
    return [{ id: `x${now}`, who: 'xiaowa', text: reply.say }, ...reply.groups.map((group, index) => ({
            id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, run, group, where: (sxT("WUA-WK_Hhh9fzw") + String(group.title)), into: has(group.title),
            book: persona.lorebook || '', personaId: persona.id, personaName: persona.name || '', status: 'proposed', why,
        }))];
}
