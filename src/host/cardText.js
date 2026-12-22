import { sxT } from "../textTable.js?v=0.56.0";
import { getContext, requestHeaders } from "./context.js?v=0.56.0";
import { characterByAvatar } from "./characters.js?v=0.56.0";
export const CARD_FIELDS = Object.freeze([
    { field: 'description', title: sxT("6S8IgZrb9WU"), input: 'description_textarea' },
    { field: 'personality', title: sxT("zQuTBI"), input: 'personality_textarea' },
    { field: 'scenario', title: sxT("NhXOz4"), input: 'scenario_pole' },
    { field: 'first_mes', title: sxT("SqwtdmY6_H9Ezw"), input: 'firstmessage_textarea' },
    { field: 'alternate_greetings', title: sxT("GuN2ZWWW") },
    { field: 'mes_example', title: sxT("YQy-nG6F-2f"), input: 'mes_example_textarea' },
]);
const whole = character => !!character && !character.shallow && !!character.data && typeof character.data === 'object';
const textOf = (character, field) => {
    const value = character?.data?.[field] ?? character?.[field];
    return typeof value === 'string' ? value : '';
};
const greetingsOf = character => (Array.isArray(character?.data?.alternate_greetings) ? character.data.alternate_greetings.map(item => (typeof item === 'string' ? item : '')) : []);
export function cardFields(character) {
    const out = {};
    for (const { field } of CARD_FIELDS)
        out[field] = field === 'alternate_greetings' ? greetingsOf(character) : textOf(character, field);
    return out;
}
export function cardParts(character) {
    const fields = cardFields(character);
    const parts = [];
    for (const { field, title } of CARD_FIELDS) {
        if (field === 'alternate_greetings') {
            fields.alternate_greetings.forEach((text, index) => { if (text.trim())
                parts.push({ key: `card:${character.avatar}:${field}:${index}`, kind: 'card', avatar: character.avatar, field, index, title: (sxT("reeu-Iz4we4") + String(index + 2)), text }); });
        }
        else if (fields[field].trim())
            parts.push({ key: `card:${character.avatar}:${field}`, kind: 'card', avatar: character.avatar, field, title, text: fields[field] });
    }
    return parts;
}
export async function cardPartText(part) {
    const character = await characterByAvatar(part.avatar);
    if (!whole(character))
        return null;
    if (part.field === 'alternate_greetings')
        return greetingsOf(character)[part.index] ?? null;
    return textOf(character, part.field);
}
export async function writeCardParts(avatar, changes) {
    const character = await characterByAvatar(avatar);
    if (!character)
        throw new Error(sxT("o0mYVU12w3u1XMNXMH3CUmMMYIyvKPARux96esCJqDVsJo_XvxAfUy"));
    if (!whole(character))
        throw new Error(sxT("rkqnGS84QmmsrTxB6uRiM2kCjHJZD2s2056fyvVT1c2TWWkG"));
    const fields = cardFields(character);
    for (const change of changes) {
        if (change.field === 'alternate_greetings')
            fields.alternate_greetings[change.index] = change.text;
        else
            fields[change.field] = change.text;
    }
    const touched = [...new Set(changes.map(change => change.field))];
    const data = Object.fromEntries(touched.map(field => [field, fields[field]]));
    const top = Object.fromEntries(touched.filter(field => field !== 'alternate_greetings').map(field => [field, fields[field]]));
    const response = await fetch('/api/characters/merge-attributes', { method: 'POST', headers: requestHeaders(), body: JSON.stringify({ avatar, ...top, data }) });
    if (!response.ok)
        throw new Error(sxT("Lhkm7MOaApOyB7_6r4jUjHqKfsIpLnnA4i2hVQhNzMlZ5feezo922LY5"));
    const ctx = getContext();
    const live = Array.isArray(ctx?.characters) ? ctx.characters.find(item => item?.avatar === avatar) : null;
    if (!whole(live))
        return;
    Object.assign(live.data, data);
    Object.assign(live, top);
    if (typeof live.json_data === 'string' && live.json_data) {
        try {
            const json = JSON.parse(live.json_data);
            if (!json.data || typeof json.data !== 'object')
                json.data = {};
            Object.assign(json.data, data);
            Object.assign(json, top);
            live.json_data = JSON.stringify(json);
            if (ctx.characters[ctx.characterId] === live) {
                const raw = document.getElementById('character_json_data');
                if (raw)
                    raw.value = live.json_data;
            }
        }
        catch { }
    }
    if (ctx.characters[ctx.characterId] === live) {
        for (const { field, input } of CARD_FIELDS) {
            const node = input && touched.includes(field) ? document.getElementById(input) : null;
            if (node)
                node.value = fields[field];
        }
    }
}
