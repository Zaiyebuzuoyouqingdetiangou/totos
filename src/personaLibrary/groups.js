import { sxT } from "../textTable.js?v=0.57.0";
import { getSettings, saveSettings } from "../settings.js?v=0.57.0";
import { getContext } from "../host/context.js?v=0.57.0";
export const UNGROUPED = '';
export const UNGROUPED_LABEL = sxT("FpgDF9p945v");
export const UNTAGGED_LABEL = sxT("Fp0FMg3uPzf");
export const TAG_MAX = 12;
export const TAGS_EACH = 8;
export const cleanTag = value => String(value ?? '').replace(new RegExp(sxT("8jvkOcnNs2zFocgzvPG"), "g"), '').replace(/\s+/g, ' ').trim().slice(0, TAG_MAX);
const cleanTags = list => [...new Set((Array.isArray(list) ? list : []).map(cleanTag).filter(Boolean))].slice(0, TAGS_EACH);
export function splitLegacyGroups(groups, tags, cardNames) {
    const next = { groups: {}, tags: { ...tags } };
    for (const [id, raw] of Object.entries(groups)) {
        const name = String(raw ?? '').trim();
        if (!name || cardNames.has(name))
            next.groups[id] = name;
        else
            next.tags[id] = cleanTags([...(Array.isArray(next.tags[id]) ? next.tags[id] : []), name]);
    }
    return next;
}
function hostNames(ctx = getContext()) {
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
    return { cardNames, chatGroupNames };
}
function migrate(lib) {
    if (Object.values(lib.groups).some(name => String(name ?? '').trim())) {
        const ctx = getContext();
        if (!Array.isArray(ctx?.characters) || !ctx.characters.length)
            return;
        const { cardNames, chatGroupNames } = hostNames(ctx);
        Object.assign(lib, splitLegacyGroups(lib.groups, lib.tags, new Set([...cardNames.values(), ...chatGroupNames.values()])));
    }
    lib.v = 2;
    saveSettings();
}
function library() {
    const lib = getSettings().library;
    for (const key of ['groups', 'tags'])
        if (!lib[key] || typeof lib[key] !== 'object' || Array.isArray(lib[key]))
            lib[key] = {};
    for (const key of ['collapsed', 'collapsedTags'])
        if (!Array.isArray(lib[key]))
            lib[key] = [];
    if (lib.v !== 2)
        migrate(lib);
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
    const assigned = library().groups;
    const { cardNames, chatGroupNames } = hostNames();
    const names = new Set([...Object.values(assigned), ...cardNames.values()].map(name => String(name || '').trim()).filter(name => name.length >= 2));
    return { assigned, cardNames, chatGroupNames, known: [...names].sort((a, b) => b.length - a.length) };
}
export function currentCardName() {
    const ctx = getContext();
    if (!ctx)
        return '';
    if (ctx.groupId)
        return String((ctx.groups || []).find(group => String(group?.id) === String(ctx.groupId))?.name || '').trim();
    const id = ctx.characterId;
    if (id === undefined || id === null || id === '')
        return '';
    return String(ctx.characters?.[id]?.name || '').trim();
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
const byName = (a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN') || String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN');
const toGroups = (buckets, none) => [...buckets.keys()].sort(compareGroups).map(name => ({ name, label: name || none, items: buckets.get(name).sort(byName) }));
function put(buckets, name, item) {
    if (!buckets.has(name))
        buckets.set(name, []);
    buckets.get(name).push(item);
}
export function buildGroups(personas, facts = readFacts()) {
    const buckets = new Map();
    for (const persona of personas)
        put(buckets, resolveGroup(persona, facts), persona);
    return toGroups(buckets, UNGROUPED_LABEL);
}
export function buildTagGroups(personas, tagsFor = persona => tagsOf(persona.id)) {
    const buckets = new Map();
    for (const persona of personas) {
        const tags = tagsFor(persona);
        for (const name of tags.length ? tags : [UNGROUPED])
            put(buckets, name, persona);
    }
    return toGroups(buckets, UNTAGGED_LABEL);
}
export function assignGroup(id, name) {
    library().groups[id] = String(name || '').trim().slice(0, 40);
    saveSettings();
}
export function tagsOf(id) {
    const list = library().tags[id];
    return Array.isArray(list) ? list.filter(tag => typeof tag === 'string' && tag) : [];
}
export function setTags(id, tags) {
    const lib = library();
    const clean = cleanTags(tags);
    if (clean.length)
        lib.tags[id] = clean;
    else
        delete lib.tags[id];
    saveSettings();
    return clean;
}
export function tagSizes(ids) {
    const sizes = new Map();
    for (const id of ids)
        for (const tag of tagsOf(id))
            sizes.set(tag, (sizes.get(tag) || 0) + 1);
    return new Map([...sizes].sort((a, b) => compareGroups(a[0], b[0])));
}
export function primaryTags(ids) {
    const sizes = tagSizes(ids);
    const order = [...sizes.keys()];
    const map = new Map();
    for (const id of ids) {
        const tags = tagsOf(id).filter(tag => sizes.has(tag));
        map.set(id, tags.sort((a, b) => sizes.get(b) - sizes.get(a) || order.indexOf(a) - order.indexOf(b))[0] || UNGROUPED);
    }
    return map;
}
export function applyMany({ cards = [], tags = [] }) {
    const lib = library();
    const ids = [...new Set([...cards, ...tags].map(item => item.id))];
    const before = ids.map(id => [id, id in lib.groups ? lib.groups[id] : undefined, Array.isArray(lib.tags[id]) ? [...lib.tags[id]] : undefined]);
    for (const { id, group } of cards)
        lib.groups[id] = String(group || '').trim().slice(0, 40);
    for (const { id, tag } of tags)
        lib.tags[id] = cleanTags([...(Array.isArray(lib.tags[id]) ? lib.tags[id] : []), tag]);
    saveSettings();
    return () => {
        const now = library();
        for (const [id, group, list] of before) {
            if (group === undefined)
                delete now.groups[id];
            else
                now.groups[id] = group;
            if (list === undefined)
                delete now.tags[id];
            else
                now.tags[id] = list;
        }
        saveSettings();
    };
}
export function forgetPersona(id) {
    const lib = library();
    const { playAs } = getSettings();
    if (!(id in lib.groups) && !(id in lib.tags) && !(id in playAs))
        return;
    delete lib.groups[id];
    delete lib.tags[id];
    delete playAs[id];
    saveSettings();
}
export function viewBy() {
    return library().by === 'tag' ? 'tag' : 'card';
}
export function setViewBy(by) {
    library().by = by === 'tag' ? 'tag' : 'card';
    saveSettings();
}
const folded = by => library()[by === 'tag' ? 'collapsedTags' : 'collapsed'];
export function isCollapsed(name, by = 'card') {
    return folded(by).includes(name);
}
export function toggleCollapsed(name, by = 'card') {
    const list = folded(by);
    const at = list.indexOf(name);
    if (at >= 0)
        list.splice(at, 1);
    else
        list.push(name);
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
