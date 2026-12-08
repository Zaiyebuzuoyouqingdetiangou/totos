import { personasFilter } from "../host/personaAdmin.js?v=0.15.0";
import { listPersonas } from "../host/personas.js?v=0.15.0";
import { readFacts, resolveGroup, compareGroups } from "./groups.js?v=0.15.0";
const KEY = 'totos_group';
let hooked = null;
let active = null;
export function activeGroup() {
    return active;
}
export function setActiveGroup(name) {
    active = name;
}
export function groupMap() {
    const facts = readFacts();
    const map = new Map();
    for (const persona of listPersonas())
        map.set(persona.id, resolveGroup(persona, facts));
    return map;
}
export function arrange(ids, map) {
    const buckets = new Map();
    for (const id of ids) {
        const name = map.get(id) ?? '';
        if (!buckets.has(name))
            buckets.set(name, []);
        buckets.get(name).push(id);
    }
    const out = [];
    for (const name of [...buckets.keys()].sort(compareGroups))
        out.push(...buckets.get(name));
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
            const next = arrange(Array.from(this), map);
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
