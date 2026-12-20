import { sxT } from "../textTable.js?v=0.52.1";
import { refreshPersona, getSupplement, personaLog, converse, entries, withCut } from "./supplement.js?v=0.52.1";
import { cardReference } from "./cardRef.js?v=0.52.1";
import { TOOLS } from "./toolList.js?v=0.52.1";
export { TOOLS };
let toolsCore = null;
const loadTools = () => (toolsCore ??= import("../prompt/core/lib/assistantTools.js?v=0.52.1"));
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
        return {
            request: core.buildToolRequest(tool, { parts, card, ask: words }),
            take(raw, proposal) {
                const reply = core.parseToolReply(tool, raw, parts.map(part => part.id));
                const tagged = edit => ({ ...proposal(edit), why });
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
function conflictItems(reply, proposal) {
    const now = Date.now();
    const out = [{ id: `x${now}`, who: 'xiaowa', text: reply.say }];
    const single = reply.conflicts.every(clash => clash.choices.length === 1);
    const run = single && reply.conflicts.length > 1 ? `r${now}` : undefined;
    reply.conflicts.forEach((clash, index) => {
        const pair = clash.choices.length > 1 ? `p${now}-${index}` : undefined;
        out.push({ id: `x${now}-c${index}`, who: 'xiaowa', text: clash.what, follow: true });
        clash.choices.forEach((choice, at) => out.push({ id: `x${now}-c${index}-${at}`, who: 'xiaowa', text: '', follow: true, choice: choice.label, pair, run, ...proposal(choice.edit) }));
    });
    return out;
}
function keyItems(reply, parts, persona) {
    const now = Date.now();
    const run = `k${now}`;
    const out = [{ id: `x${now}`, who: 'xiaowa', text: reply.say }];
    reply.keys.forEach((item, index) => {
        const part = parts.find(one => one.id === item.part);
        out.push({ id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, run: reply.keys.length > 1 ? run : undefined,
            keys: { part: item.part, before: part?.keys || [], after: item.keys, why: item.why },
            where: part?.title || sxT("F5A71XBi"), book: persona.lorebook || '', personaId: persona.id, status: 'proposed' });
    });
    return out;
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
