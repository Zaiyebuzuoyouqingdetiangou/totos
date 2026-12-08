import { sendChat } from "../connection/send.js?v=0.15.0";
import { listPersonas } from "../host/personas.js?v=0.15.0";
import { buildGroups, readFacts, resolveGroup } from "./groups.js?v=0.15.0";
import { personaSummary } from "./summary.js?v=0.15.0";
import { findTwins } from "./twins.js?v=0.15.0";
export function tidySnapshot() {
    const facts = readFacts();
    const personas = listPersonas().map(persona => ({
        ...persona,
        group: resolveGroup(persona, facts),
        summary: personaSummary(persona.id, persona.description),
        cards: persona.connections.filter(link => link?.type === 'character').map(link => facts.cardNames.get(link.id)).filter(Boolean),
    }));
    return { personas, groups: buildGroups(personas, facts).map(group => group.name).filter(Boolean), twins: findTwins(personas) };
}
export async function askTidy(snapshot, { signal, onText } = {}) {
    const { buildTidyRequest, parseTidyReply } = await import("../prompt/core/lib/assistantTidy.js?v=0.15.0");
    const request = buildTidyRequest({
        personas: snapshot.personas.map(({ id, name, title, group, cards, summary }) => ({ id, name, title, group, cards, summary })),
        groups: snapshot.groups,
    });
    const raw = await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal, onText });
    return parseTidyReply(raw, Object.fromEntries(snapshot.personas.map(persona => [persona.id, persona.group])));
}
