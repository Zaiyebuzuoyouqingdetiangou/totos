import { sxT } from "../textTable.js?v=0.47.0";
import { refreshPersona, getSupplement, personaLog, converse, entries } from "./supplement.js?v=0.47.0";
import { cardReference } from "./cardRef.js?v=0.47.0";
export const TOOLS = Object.freeze([
    { tool: 'conflict', name: sxT("VEUSSzod"), note: sxT("MAZopYxbvzb9TiZqv-R966qp8Ty") },
    { tool: 'style', name: sxT("28d9nZTdlfI"), note: sxT("u_Qf2uiPi1gm7p_0scZsJTKCcEv") },
    { tool: 'dice', name: sxT("8kLZWvSfv-f"), note: sxT("3k0K5szXAjiaWjqhHwI1Y-Z7") },
    { tool: 'keys', name: sxT("XfYW-5QIWchvlw"), note: sxT("j_NwK8Pp4fwsE95rORJHCon0ozf") },
    { tool: 'card', name: sxT("ZSS9nk6F45v"), note: sxT("xcIBBJajp_7JttA8I6vN8qn5-Tk") },
    { tool: 'gap', name: sxT("OzH2y2WW"), note: sxT("tT6rkahhP_ARxZxAXKIN8qn5-Tk") },
    { tool: 'cliche', name: sxT("OzHckQRc"), note: sxT("GU5vmMkkHAKivlwluf4N8zSMmTC") },
]);
let toolsCore = null;
const loadTools = () => (toolsCore ??= import("../prompt/core/lib/assistantTools.js?v=0.47.0"));
export async function askTool(tool) {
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
    log.push({ id: `u${Date.now()}`, who: 'user', text: info.name });
    const card = await cardReference(String(persona.description || '').slice(0, tool === 'card' ? 20000 : 2000)).catch(() => null);
    const why = (sxT("pKCqFFHDHuWZzw") + String(info.name));
    await converse(persona, log, { retryTool: tool }, 8000, async (parts) => {
        const core = await loadTools();
        return {
            request: core.buildToolRequest(tool, { parts, card }),
            take(raw, proposal) {
                const reply = core.parseToolReply(tool, raw, parts.map(part => part.id));
                const tagged = edit => ({ ...proposal(edit), why });
                if (reply.conflicts.length)
                    return conflictItems(reply, tagged);
                if (tool === 'keys')
                    return keyItems(reply, parts, persona).map(item => (item.keys ? { ...item, why } : item));
                return entries({ ...reply, edit: reply.edits[0] || null, conflict: '' }, tagged);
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
