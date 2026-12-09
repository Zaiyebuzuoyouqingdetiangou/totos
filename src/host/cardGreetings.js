import { sxT } from "../textTable.js?v=0.19.0";
import { getContext, requestHeaders } from "./context.js?v=0.19.0";
import { characterByAvatar } from "./characters.js?v=0.19.0";
const listOf = character => (Array.isArray(character?.data?.alternate_greetings) ? character.data.alternate_greetings.map(item => (typeof item === 'string' ? item : '')) : []);
const whole = character => !!character && !character.shallow && !!character.data && typeof character.data === 'object';
async function saveList(avatar, next) {
    const response = await fetch('/api/characters/merge-attributes', {
        method: 'POST', headers: requestHeaders(), body: JSON.stringify({ avatar, data: { alternate_greetings: next } }),
    });
    if (!response.ok)
        throw new Error(sxT("Lhkm7MOaApOyB7_6r4jUjHqKfsIpLnnA4i2hVQhNzMlZ5feezo922LY5"));
    const ctx = getContext();
    const character = Array.isArray(ctx?.characters) ? ctx.characters.find(item => item?.avatar === avatar) : null;
    if (!whole(character))
        return;
    character.data.alternate_greetings = next;
    if (typeof character.json_data === 'string' && character.json_data) {
        try {
            const json = JSON.parse(character.json_data);
            if (!json.data || typeof json.data !== 'object')
                json.data = {};
            json.data.alternate_greetings = next;
            character.json_data = JSON.stringify(json);
            const field = document.getElementById('character_json_data');
            if (field && ctx.characters[ctx.characterId] === character)
                field.value = character.json_data;
        }
        catch { }
    }
}
async function cardOf(avatar) {
    const character = await characterByAvatar(avatar);
    if (!character)
        throw new Error(sxT("o0mYVU12w3u1XMNXMH3CUmMMYIyvKPARux96esCJqDVsJo_XvxAfUy"));
    if (!whole(character))
        throw new Error(sxT("rkqnGS84QmmsrTxB6uRiM2kCjHJZD2s2056fyvVT1c2TWWkG"));
    return character;
}
export async function addCardGreeting(avatar, text) {
    const greeting = String(text || '').trim();
    if (!greeting)
        throw new Error(sxT("8vXbjyM9852ktqHIWUNmwb6uqVf"));
    const character = await cardOf(avatar);
    const next = [...listOf(character), greeting];
    await saveList(avatar, next);
    return { index: next.length };
}
export async function removeCardGreeting(avatar, text) {
    const character = await cardOf(avatar);
    const list = listOf(character);
    if (!list.length || list[list.length - 1] !== String(text || '').trim())
        return false;
    await saveList(avatar, list.slice(0, -1));
    return true;
}
