import { sxT } from "../textTable.js?v=0.31.1";
import { splitSections } from "../prompt/sections.js?v=0.31.1";
import { cleanVerse, rememberedVerse } from "../personaWrite/verse.js?v=0.31.1";
const NAME_MAX = 60;
const HOW_MAX = 2000;
export const cleanSymbol = symbol => {
    const text = String(symbol ?? '').trim();
    return !text || new RegExp(sxT("WMfee7zJ8QU0byRR1udMkDNoES6VTWhS"), "").test(text) ? '' : text.slice(0, NAME_MAX);
};
export function analysisOf(output) {
    const section = splitSections(output).find(item => item.title === sxT("OSjCgpD5UfC"));
    return String(section?.body || '').trim().slice(0, HOW_MAX);
}
const SKIP = new Set([sxT("OSjCgpD5UfC"), sxT("VqYU-B5QkvXq-I")]);
export function statusTextOf(output) {
    return splitSections(output).filter(item => !SKIP.has(item.title))
        .map(item => (item.title ? (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)) : item.body)).join('\n\n');
}
export const shapeOfResult = (output, symbol) => ({ name: cleanSymbol(symbol), how: analysisOf(output) });
export async function shapeOfPersona(personaId) {
    const verse = rememberedVerse(personaId);
    if (!verse)
        return { name: '', how: '' };
    try {
        const { listHistory, openHistory } = await import("../history/store.js?v=0.31.1");
        const found = (await listHistory()).find(item => item.verse && cleanVerse(item.verse) === verse);
        if (!found)
            return { name: '', how: '' };
        return { name: cleanSymbol(found.symbol), how: analysisOf(await openHistory(found.id)) };
    }
    catch {
        return { name: '', how: '' };
    }
}
export function shapeToSend(typed, found) {
    const name = String(typed ?? '').trim().slice(0, NAME_MAX);
    const how = found && name === (found.name || '') ? found.how || '' : '';
    return name || how ? { name, how } : null;
}
