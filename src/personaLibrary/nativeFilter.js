import { personasFilter } from "../host/personaAdmin.js?v=0.13.1";
import { listPersonas } from "../host/personas.js?v=0.13.1";
import { readFacts, resolveGroup, compareGroups, isCollapsed } from "./groups.js?v=0.13.1";
const KEY = 'totos_group';
let hooked = null;
let active = null;
export function activeGroup() {
    return active;
}
export function setActiveGroup(name) {
    active = name;
}
export function searching() {
    return !!String(document.getElementById('persona_search_bar')?.value || '').trim();
}
export function groupMap() {
    const facts = readFacts();
    const map = new Map();
    for (const persona of listPersonas())
        map.set(persona.id, resolveGroup(persona, facts));
    return map;
}
export function arrange(ids, map, { collapse = true } = {}) {
    const buckets = new Map();
    for (const id of ids) {
        const name = map.get(id) ?? '';
        if (!buckets.has(name))
            buckets.set(name, []);
        buckets.get(name).push(id);
    }
    const out = [];
    for (const name of [...buckets.keys()].sort(compareGroups)) {
        const members = buckets.get(name);
        if (collapse && isCollapsed(name))
            out.push(members[0]);
        else
            out.push(...members);
    }
    return out;
}
function filterStep(ids) {
    if (!Array.isArray(ids))
        return ids;
    const map = groupMap();
    const out = active === null ? ids.slice() : ids.filter(id => (map.get(id) ?? '') === active);
    if (active !== null)
        return out;
    Object.defineProperty(out, 'sort', {
        configurable: true, writable: true, enumerable: false,
        value(compare) {
            Array.prototype.sort.call(this, compare);
            const next = arrange(Array.from(this), map, { collapse: !searching() });
            this.length = 0;
            for (const id of next)
                this.push(id);
            return this;
        },
    });
    return out;
}
export async function hookFilter() {
    if (hooked)
        return true;
    const filter = await personasFilter();
    if (!filter?.filterFunctions || typeof filter.filterFunctions !== 'object' || typeof filter.applyFilters !== 'function')
        return false;
    filter.filterFunctions[KEY] = filterStep;
    hooked = filter;
    return true;
}
export function unhookFilter() {
    if (hooked?.filterFunctions)
        delete hooked.filterFunctions[KEY];
    hooked = null;
    active = null;
}
