import { sxT } from "../textTable.js?v=0.15.0";
import { getSettings, saveSettings } from "../settings.js?v=0.15.0";
import { getContext } from "../host/context.js?v=0.15.0";
export const UNGROUPED = '';
export const UNGROUPED_LABEL = sxT("WEeBSpse");
function library() {
    const lib = getSettings().library;
    if (!lib.groups || typeof lib.groups !== 'object' || Array.isArray(lib.groups))
        lib.groups = {};
    if (!Array.isArray(lib.collapsed))
        lib.collapsed = [];
    return lib;
}
export function resolveGroup(persona, facts) {
    const mine = facts.assigned[persona.id];
    if (typeof mine === 'string')
        return mine.trim();
    for (const link of persona.connections || []) {
        const name = link?.type === 'character' ? facts.cardNames.get(link.id) : link?.type === 'group' ? facts.chatGroupNames.get(String(link.id)) : '';
        if (name)
            return name;
    }
    const title = String(persona.title || '');
    if (title.length >= 2) {
        const hit = facts.known.find(name => title.includes(name));
        if (hit)
            return hit;
    }
    return UNGROUPED;
}
export function readFacts() {
    const ctx = getContext();
    const assigned = library().groups;
    const cardNames = new Map();
    for (const card of ctx?.characters || []) {
        if (card?.avatar && card?.name)
            cardNames.set(card.avatar, String(card.name).trim());
    }
    const chatGroupNames = new Map();
    for (const group of ctx?.groups || []) {
        if (group?.id !== undefined && group?.name)
            chatGroupNames.set(String(group.id), String(group.name).trim());
    }
    const names = new Set([...Object.values(assigned), ...cardNames.values()].map(name => String(name || '').trim()).filter(name => name.length >= 2));
    return { assigned, cardNames, chatGroupNames, known: [...names].sort((a, b) => b.length - a.length) };
}
export function compareGroups(a, b) {
    if (a === b)
        return 0;
    if (a === UNGROUPED)
        return 1;
    if (b === UNGROUPED)
        return -1;
    return a.localeCompare(b, 'zh-Hans-CN');
}
export function buildGroups(personas, facts = readFacts()) {
    const buckets = new Map();
    for (const persona of personas) {
        const name = resolveGroup(persona, facts);
        if (!buckets.has(name))
            buckets.set(name, []);
        buckets.get(name).push(persona);
    }
    const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN') || String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN');
    return [...buckets.keys()].sort(compareGroups).map(name => ({ name, label: name || UNGROUPED_LABEL, items: buckets.get(name).sort(byName) }));
}
export function assignGroup(id, name) {
    library().groups[id] = String(name || '').trim().slice(0, 40);
    saveSettings();
}
export function assignMany(moves) {
    const groups = library().groups;
    const before = moves.map(({ id }) => [id, id in groups ? groups[id] : undefined]);
    for (const { id, group } of moves)
        groups[id] = String(group || '').trim().slice(0, 40);
    saveSettings();
    return () => {
        const now = library().groups;
        for (const [id, old] of before) {
            if (old === undefined)
                delete now[id];
            else
                now[id] = old;
        }
        saveSettings();
    };
}
export function forgetPersona(id) {
    const lib = library();
    if (id in lib.groups) {
        delete lib.groups[id];
        saveSettings();
    }
}
export function isCollapsed(name) {
    return library().collapsed.includes(name);
}
export function toggleCollapsed(name) {
    const lib = library();
    const at = lib.collapsed.indexOf(name);
    if (at >= 0)
        lib.collapsed.splice(at, 1);
    else
        lib.collapsed.push(name);
    saveSettings();
    return at < 0;
}
export function nativeEnabled() {
    return library().native !== false;
}
export function setNativeEnabled(on) {
    library().native = !!on;
    saveSettings();
}
