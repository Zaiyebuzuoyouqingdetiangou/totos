import { sxT } from "../textTable.js?v=0.59.0";
import { g as getContext, b as loadPersonasModule, a as saveHostSettingsNow } from "./boot.js?v=0.59.0";
const isCard = (connection, cardId) => connection?.type === 'character' && (cardId === undefined || connection.id === cardId);
function powerUser() {
    const power = getContext()?.powerUserSettings;
    return power && typeof power === 'object' ? power : null;
}
function linkedCards(personaId) {
    const connections = powerUser()?.persona_descriptions?.[personaId]?.connections;
    return Array.isArray(connections) ? connections.filter(connection => isCard(connection)).map(connection => String(connection.id)) : [];
}
function personasLinkedTo(cardId) {
    const all = powerUser()?.persona_descriptions || {};
    return Object.keys(all).filter(id => Array.isArray(all[id]?.connections) && all[id].connections.some(connection => isCard(connection, cardId)));
}
async function announce(ids) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.PERSONA_UPDATED;
    for (const id of ids)
        if (type)
            try {
                await ctx.eventSource?.emit?.(type, id);
            }
            catch { }
    try {
        (await loadPersonasModule())?.updatePersonaConnectionsAvatarList?.();
    }
    catch { }
}
async function setLinkedCards(personaId, cardIds) {
    const power = powerUser();
    if (!power?.personas || !(personaId in power.personas))
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    power.persona_descriptions ||= {};
    const descriptor = power.persona_descriptions[personaId] ||= { description: '', position: 0, depth: 2, role: 0, lorebook: '', title: '' };
    const want = [...new Set(cardIds.map(String).filter(Boolean))];
    const before = linkedCards(personaId);
    const added = want.filter(id => !before.includes(id));
    const removed = before.filter(id => !want.includes(id));
    if (!added.length && !removed.length)
        return { added, removed, taken: [] };
    const others = (Array.isArray(descriptor.connections) ? descriptor.connections : []).filter(connection => !isCard(connection));
    descriptor.connections = [...others, ...want.map(id => ({ type: 'character', id }))];
    const taken = [];
    const touched = new Set([personaId]);
    if (!power.persona_allow_multi_connections) {
        for (const [otherId, other] of Object.entries(power.persona_descriptions)) {
            if (otherId === personaId || !Array.isArray(other?.connections))
                continue;
            for (const card of added) {
                if (!other.connections.some(connection => isCard(connection, card)))
                    continue;
                other.connections = other.connections.filter(connection => !isCard(connection, card));
                taken.push({ card, from: String(power.personas?.[otherId] || '') });
                touched.add(otherId);
            }
        }
    }
    const saved = await saveHostSettingsNow();
    await announce(touched);
    if (!saved)
        throw new Error(sxT("7eYmTZyHRCGvCmqKPIGM_Dgk0LzqsrGeIBEob1W3KAbITKY2bODXqSn_boHod5GXC7bzKnCq6fCcyVOyM7DCIhX3LnVugUYOyJ7fjI"));
    return { added, removed, taken };
}
function linkCard(personaId, cardId) {
    return setLinkedCards(personaId, [...linkedCards(personaId), cardId]);
}
export { linkCard, linkedCards, personasLinkedTo, setLinkedCards };
