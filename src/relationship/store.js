import { sxT } from "../textTable.js?v=0.12.1";
import { getSettings, saveSettings } from "../settings.js?v=0.12.1";
import { MAX_TARGETS, UNSET, RELATIONS } from "./options.js?v=0.12.1";
const RELATION_KEYS = new Set(RELATIONS.map(([key]) => key));
export function getRelations(cardKey) {
    const settings = getSettings();
    if (!settings.relationships || typeof settings.relationships !== 'object')
        settings.relationships = {};
    const bag = settings.relationships[cardKey] ||= { includeNpcs: false, rows: [] };
    if (!Array.isArray(bag.rows))
        bag.rows = [];
    if (!bag.unsetReady) {
        for (const row of bag.rows)
            if (row.type === 'char' && row.relation === 'stranger' && !row.notes)
                row.relation = UNSET;
        bag.unsetReady = true;
    }
    return bag;
}
export function saveRelations() {
    saveSettings();
}
export function ensureCardRow(cardKey, charName) {
    const bag = getRelations(cardKey);
    const own = bag.rows.find(row => row.type === 'char');
    if (own)
        own.name = charName;
    else
        bag.rows.unshift({ type: 'char', name: charName, relation: UNSET, custom: '', notes: '', origin: '' });
    return bag;
}
export function addTarget(cardKey, { name, origin = '' }) {
    const bag = getRelations(cardKey);
    const clean = String(name || '').trim().slice(0, 40);
    if (!clean)
        return sxT("RadQJ5_y5ZWj1jXK");
    if (bag.rows.some(row => row.name === clean))
        return (sxT("XOk") + String(clean) + sxT("vB74pGF1FAfjr0ik8VhZO4"));
    if (bag.rows.length >= MAX_TARGETS)
        return (sxT("G6eokPla") + String(MAX_TARGETS) + sxT("27fJGfhyd1aBqw"));
    bag.rows.push({ type: 'npc', name: clean, relation: 'acquaintance', custom: '', notes: '', origin });
    saveRelations();
    return '';
}
export function removeTarget(cardKey, name) {
    const bag = getRelations(cardKey);
    bag.rows = bag.rows.filter(row => row.type === 'char' || row.name !== name);
    saveRelations();
}
export function countActive(cardKey) {
    return getRelations(cardKey).rows.filter(row => row.relation !== UNSET).length;
}
export function toContext(cardKey, sources) {
    if (!cardKey || !sources?.length)
        return {};
    const bag = getRelations(cardKey);
    const cardNames = new Set(sources.filter(source => source.kind === 'character').map(source => source.character?.name || source.name));
    const relationships = [];
    for (const row of bag.rows) {
        if (row.relation === UNSET || !RELATION_KEYS.has(row.relation) || !row.name)
            continue;
        if (row.type === 'char' && !cardNames.has(row.name))
            continue;
        const custom = row.relation === 'custom' ? String(row.custom || '').trim().slice(0, 1000) : '';
        if (row.relation === 'custom' && !custom)
            throw new Error((sxT("XOk") + String(row.name) + sxT("q5un_QEXiWOhNKBSuqepj1NP8rx30DM0oPIZJvWltbmTm4")));
        relationships.push({ targetType: row.type === 'char' ? 'char' : 'npc', targetName: row.name, relation: row.relation, customRelation: custom, notes: String(row.notes || '').trim().slice(0, 2000) });
    }
    if (!relationships.length && !bag.includeNpcs)
        return {};
    return { includeWorldbookNpcs: !!bag.includeNpcs, relationships };
}
