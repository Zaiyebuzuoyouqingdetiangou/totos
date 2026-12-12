import { personasFilter } from "../host/personaAdmin.js?v=0.39.0";
import { listPersonas } from "../host/personas.js?v=0.39.0";
import { readFacts, resolveGroup, compareGroups, viewBy, setViewBy, tagsOf, tagSizes, primaryTags, currentCardName } from "./groups.js?v=0.39.0";
const KEY = 'totos_group';
let hooked = null;
let active = null;
let scope = 'card';
let known = null;
function strangerCame(cards, showing) {
    const fresh = known ? [...cards.keys()].filter(id => !known.has(id)) : [];
    known = new Set(cards.keys());
    const lost = fresh.find(id => (cards.get(id) ?? '') !== showing);
    return lost === undefined ? null : cards.get(lost) ?? '';
}
export function scopeNow() {
    return scope;
}
export function setScope(value) {
    scope = value === 'all' ? 'all' : 'card';
}
const searching = () => !!String(globalThis.document?.getElementById('persona_search_bar')?.value || '').trim();
export function scopedCard(cards = cardMap()) {
    if (scope !== 'card' || searching())
        return null;
    const name = currentCardName();
    if (!name)
        return null;
    for (const card of cards.values())
        if (card === name)
            return name;
    return null;
}
export function activeGroup() {
    return active;
}
export function setActiveGroup(name) {
    active = name;
}
export function showingFolders(cards = cardMap()) {
    return active === null && !searching() && scopedCard(cards) === null;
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
export function arrange(ids, map, first = '') {
    const buckets = new Map();
    for (const id of ids) {
        const name = map.get(id) ?? '';
        if (!buckets.has(name))
            buckets.set(name, []);
        buckets.get(name).push(id);
    }
    const out = [];
    const order = (a, b) => (first && a === first ? -1 : first && b === first ? 1 : compareGroups(a, b));
    for (const name of [...buckets.keys()].sort(order))
        out.push(...buckets.get(name));
    return out;
}
function filterStep(ids) {
    if (!Array.isArray(ids))
        return ids;
    let map = groupMap();
    const cards = viewBy() === 'tag' ? cardMap() : map;
    const showing = scopedCard(cards) ?? (viewBy() === 'card' && active !== null ? active : undefined);
    const lost = strangerCame(cards, showing);
    if (lost !== null && !searching()) {
        scope = 'all';
        if (viewBy() === 'tag') {
            setViewBy('card');
            map = cards;
        }
        active = lost;
    }
    const mine = scopedCard(cards);
    if (mine !== null)
        return ids.filter(id => (cards.get(id) ?? '') === mine);
    if (showingFolders(cards))
        return [];
    const first = viewBy() === 'tag' ? '' : currentCardName();
    const inGroup = viewBy() === 'tag' ? id => (active ? tagsOf(id).includes(active) : !tagsOf(id).length) : id => (map.get(id) ?? '') === active;
    const out = active === null ? ids.slice() : ids.filter(inGroup);
    if (active !== null)
        return out;
    Object.defineProperty(out, 'sort', {
        configurable: true, writable: true, enumerable: false,
        value(compare) {
            Array.prototype.sort.call(this, compare);
            const next = arrange(Array.from(this), map, first);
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
    scope = 'card';
    known = null;
}
