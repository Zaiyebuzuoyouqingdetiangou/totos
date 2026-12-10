import { sxT } from "../textTable.js?v=0.22.0";
import { getSettings, saveSettings } from "../settings.js?v=0.22.0";
import { splitSections } from "../prompt/sections.js?v=0.22.0";
import { freeBookName } from "./book.js?v=0.22.0";
export const VERSE_TITLE = sxT("zZb1Dw");
const MAX = 30;
const EDGE = new RegExp(sxT("bdw3Qf28jGh3u4lqbpqQjeqJ91KpCjA6igsHiWG-EWzzYe48fLWNqNiFusS6_J_QJMjF2NlXsNwf-yoDbO632w2o3IBs0NKb7AcG2l2bZwMTg6CjGfU"), "gu");
export function cleanVerse(raw) {
    const lines = String(raw ?? '').replace(/\r\n?/g, '\n').split('\n')
        .map(line => line.replace(/^\s*(?:[-*•+>]\s*)+/, '').replace(/\*\*|__/g, '').trim().replace(new RegExp(sxT("OtFIhw34YUzdLVYZZJBSUiLWncl0vdk00Nv"), ""), ''))
        .filter(Boolean);
    const [first = '', second = ''] = lines.map(line => line.replace(EDGE, ''));
    const joined = new RegExp(sxT("xcLGr3QDAS4"), "").test(first) || !second ? first : ("" + String(first) + sxT("X67") + String(second));
    const text = joined.replace(new RegExp(sxT("7J9uB_gKEQtqQFprh0XvG0KP77KlJNy_YYDAXcsETia"), "g"), '').replace(/[\\/:*?<>|]/g, '').replace(/\s+/g, '')
        .replace(/,/g, sxT("X67")).replace(EDGE, '');
    if (!text || text.length > MAX || !/\p{Script=Han}/u.test(text) || /\{\{|user|char/i.test(text))
        return '';
    return text;
}
const INLINE = new RegExp(sxT("i3TMZEHmc7XYVJ2M9GHGRLLXfm8IdW4F1lBkJt1L8Cc3mnhdUXqMZSlRaSqzrjMGt2R2vqVxjpYfCwcTBeBYE0ev1LK04SJU3k-gb9xFs0LnLpDkUTYVrQUp4ITjWHRY47Z9jrRIr3oSFMCv0sJETez0wpP2pKNjq6tuMIf-blgGOI"), "m");
export const unfoldVerse = text => String(text ?? '').replace(INLINE, '$1\n$2');
export function verseOf(text) {
    const section = splitSections(unfoldVerse(text)).find(item => item.title === VERSE_TITLE && item.body);
    return section ? cleanVerse(section.body) : '';
}
export function rememberVerse(personaId, verse) {
    if (!personaId || !verse)
        return;
    const store = getSettings().verses;
    if (store[personaId] === verse)
        return;
    store[personaId] = verse;
    saveSettings();
}
export function rememberedVerse(personaId) {
    const value = personaId ? getSettings().verses[personaId] : '';
    return typeof value === 'string' ? cleanVerse(value) : '';
}
export function newBookName(persona, verse = '') {
    return freeBookName(persona?.name, verse || rememberedVerse(persona?.id) || verseOf(persona?.description));
}
