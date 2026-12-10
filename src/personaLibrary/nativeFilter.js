import { personasFilter } from "../host/personaAdmin.js?v=0.23.1";
import { listPersonas } from "../host/personas.js?v=0.23.1";
import { readFacts, resolveGroup, compareGroups, viewBy, tagsOf, tagSizes, primaryTags } from "./groups.js?v=0.23.1";
const KEY = 'totos_group';
let hooked = null;
let active = null;
export function activeGroup() {
    return active;
}
export function setActiveGroup(name) {
    active = name;
}
export function cardMap() {
    const facts = readFacts();
    const map = new Map();
    for (const persona of listPersonas())
        map.set(persona.id, resolveGroup(persona, facts));
    return map;
}
export function groupMap() {
    return viewBy() === 'tag' ? primaryTags(listPersonas().map(persona => persona.id)) : cardMap();
}
export function groupSizes(map = groupMap()) {
    const sizes = new Map();
    if (viewBy() !== 'tag') {
        for (const name of map.values())
            sizes.set(name, (sizes.get(name) || 0) + 1);
        return sizes;
    }
    const ids = [...map.keys()];
    for (const [tag, count] of tagSizes(ids))
        sizes.set(tag, count);
    const bare = ids.filter(id => !tagsOf(id).length).length;
    if (bare)
        sizes.set('', bare);
    return sizes;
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
    const inGroup = viewBy() === 'tag' ? id => (active ? tagsOf(id).includes(active) : !tagsOf(id).length) : id => (map.get(id) ?? '') === active;
    const out = active === null ? ids.slice() : ids.filter(inGroup);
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
