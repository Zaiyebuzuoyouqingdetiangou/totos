import { sxT } from "../textTable.js?v=0.80.1";
import { a2 as makeShelf, aR as verseOf } from "./chat.js?v=0.80.1";
import { t as fieldValue } from "./idle.js?v=0.80.1";
import { e as getSettings } from "./boot.js?v=0.80.1";
const records = makeShelf('avatar', 24);
const olds = makeShelf('avatarold', 40);
function hash(text) {
    let value = 2166136261;
    for (let i = 0; i < text.length; i += 1)
        value = Math.imul(value ^ text.charCodeAt(i), 16777619);
    return (value >>> 0).toString(36);
}
function keyOf(output) {
    const text = String(output || '');
    const name = fieldValue(text, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim();
    const verse = verseOf(text);
    return name || verse ? keyOfName(name, verse) : `a${hash(text.slice(0, 2000))}`;
}
const keyOfName = (name, verse) => `a${hash(`${name}\n${verse}`)}`;
const blankRecord = () => ({ prompt: null, image: null, chosen: false, personaId: '', name: '' });
async function readRecord(key) {
    try {
        return { ...blankRecord(), ...(await records.get(key) || {}) };
    }
    catch {
        return blankRecord();
    }
}
const keyForLore = ({ book, uid, card = '' }) => (card ? `c${hash(card)}` : `w${hash(`${book}\n${uid}`)}`);
const saveRecord = (key, record) => records.save(key, record, { name: record.name || '', personaId: record.personaId || '' });
async function keyForPersona(personaId, resultOutput = '') {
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
function writtenTo(record, output, personaExists) {
    if (record.personaId && personaExists(record.personaId))
        return record.personaId;
    const verse = verseOf(output);
    if (!verse)
        return '';
    const found = Object.entries(getSettings().verses || {}).filter(([id, value]) => value === verse && personaExists(id));
    return found.length === 1 ? found[0][0] : '';
}
async function oldAvatarOf(personaId) {
    try {
        return personaId ? await olds.get(personaId) : null;
    }
    catch {
        return null;
    }
}
const keepOldAvatar = (personaId, path) => olds.put(personaId, { path, at: Date.now() });
const forgetOldAvatar = personaId => olds.remove(personaId);
async function forgetOldAvatars(personaIds) {
    const had = new Set((await olds.list()).map(item => item.key));
    for (const id of personaIds)
        if (had.has(id))
            await olds.remove(id);
}
export { blankRecord, forgetOldAvatar, forgetOldAvatars, keepOldAvatar, keyForLore, keyForPersona, keyOf, keyOfName, oldAvatarOf, readRecord, saveRecord, writtenTo };
