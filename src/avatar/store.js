import { sxT } from "../textTable.js?v=0.53.0";
import { makeShelf } from "../storage/shelf.js?v=0.53.0";
import { fieldValue } from "../prompt/sections.js?v=0.53.0";
import { verseOf } from "../personaWrite/verse.js?v=0.53.0";
import { getSettings } from "../settings.js?v=0.53.0";
const records = makeShelf('avatar', 24);
const olds = makeShelf('avatarold', 40);
function hash(text) {
    let value = 2166136261;
    for (let i = 0; i < text.length; i += 1)
        value = Math.imul(value ^ text.charCodeAt(i), 16777619);
    return (value >>> 0).toString(36);
}
export function keyOf(output) {
    const text = String(output || '');
    const name = fieldValue(text, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim();
    const verse = verseOf(text);
    return `a${hash(name || verse ? `${name}\n${verse}` : text.slice(0, 2000))}`;
}
export const blankRecord = () => ({ prompt: null, image: null, chosen: false, personaId: '', name: '' });
export async function readRecord(key) {
    try {
        return { ...blankRecord(), ...(await records.get(key) || {}) };
    }
    catch {
        return blankRecord();
    }
}
export const keyForLore = ({ book, uid, card = '' }) => (card ? `c${hash(card)}` : `w${hash(`${book}\n${uid}`)}`);
export const saveRecord = (key, record) => records.save(key, record, { name: record.name || '', personaId: record.personaId || '' });
export async function keyForPersona(personaId, resultOutput = '') {
    try {
        const found = (await records.list()).find(item => item.personaId === personaId);
        if (found)
            return found.key;
    }
    catch { }
    if (String(resultOutput || '').trim()) {
        const key = keyOf(resultOutput);
        if ((await readRecord(key)).personaId === personaId)
            return key;
    }
    return `p${hash(personaId)}`;
}
export function writtenTo(record, output, personaExists) {
    if (record.personaId && personaExists(record.personaId))
        return record.personaId;
    const verse = verseOf(output);
    if (!verse)
        return '';
    const found = Object.entries(getSettings().verses || {}).filter(([id, value]) => value === verse && personaExists(id));
    return found.length === 1 ? found[0][0] : '';
}
export async function oldAvatarOf(personaId) {
    try {
        return personaId ? await olds.get(personaId) : null;
    }
    catch {
        return null;
    }
}
export const keepOldAvatar = (personaId, path) => olds.put(personaId, { path, at: Date.now() });
export const forgetOldAvatar = personaId => olds.remove(personaId);
