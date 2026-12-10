import { sendChat } from "../connection/send.js?v=0.19.1";
import { listPersonas } from "../host/personas.js?v=0.19.1";
import { listCharacters } from "../host/characters.js?v=0.19.1";
import { readFacts, resolveGroup, tagsOf, tagSizes } from "./groups.js?v=0.19.1";
import { personaSummary } from "./summary.js?v=0.19.1";
import { findTwins } from "./twins.js?v=0.19.1";
export function tidySnapshot() {
    const facts = readFacts();
    const personas = listPersonas().map(persona => ({
        ...persona,
        card: resolveGroup(persona, facts),
        tags: tagsOf(persona.id),
        summary: personaSummary(persona.id, persona.description),
        links: persona.connections.filter(link => link?.type === 'character').map(link => facts.cardNames.get(link.id)).filter(Boolean),
    }));
    return {
        personas,
        cards: [...new Set(listCharacters().map(card => card.name))],
        tags: [...tagSizes(personas.map(persona => persona.id)).keys()],
        twins: findTwins(personas),
    };
}
export async function askTidy(snapshot, { signal, onText } = {}) {
    const { buildTidyRequest, parseTidyReply, TIDY_LIMITS } = await import("../prompt/core/lib/assistantTidy.js?v=0.19.1");
    const request = buildTidyRequest({
        personas: snapshot.personas.map(({ id, name, title, card, tags, links, summary }) => ({ id, name, title, card, tags, links, summary })),
        cards: snapshot.cards, tags: snapshot.tags,
    });
    const raw = await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: 4000, signal, onText });
    const reply = parseTidyReply(raw, Object.fromEntries(snapshot.personas.map(persona => [persona.id, { card: persona.card, tags: persona.tags }])), { cards: snapshot.cards, tags: snapshot.tags });
    const short = name => String(name).replace(/\s+/g, ' ').trim().slice(0, TIDY_LIMITS.card);
    const full = new Map(snapshot.cards.map(name => [short(name), name]));
    return { ...reply, cards: reply.cards.map(card => ({ ...card, name: full.get(card.name) || card.name })) };
}
