import { sxT } from "../textTable.js?v=0.58.2";
import { currentCharacter, characterBookNames } from "../host/characters.js?v=0.58.2";
import { readWorldBook, isMachineEntry } from "../host/worldInfo.js?v=0.58.2";
const CJK = /[\u3400-\u9fff]/;
const STOP = new Set(sxT("fkRendxzlnweKTza2ArOdq6IIfwvypJnbJpOhJYG8-B1kDg14usSF4hPvppVa7waZ4e4Caa_QhH-oAgtGZRhIUdpyqIu2QhrzTpcsaa3_MC").split(''));
function hintBits(hint) {
    const text = String(hint || '');
    const chars = new Set([...text].filter(char => CJK.test(char) && !STOP.has(char)));
    const pairs = new Set();
    for (let i = 0; i < text.length - 1; i += 1) {
        const pair = text.slice(i, i + 2);
        if (CJK.test(pair[0]) && CJK.test(pair[1]) && !(STOP.has(pair[0]) && STOP.has(pair[1])))
            pairs.add(pair);
    }
    const words = new Set(text.toLowerCase().match(/[a-z0-9]{3,}/g) || []);
    return { text: text.toLowerCase(), chars, pairs, words };
}
function score(entry, bits) {
    let points = entry.constant ? 3 : 0;
    for (const key of entry.keys)
        if (key.trim() && bits.text.includes(key.trim().toLowerCase()))
            points += 10;
    const title = entry.title.toLowerCase();
    for (const char of bits.chars)
        if (title.includes(char))
            points += 2;
    let inBody = 0;
    for (const pair of bits.pairs)
        if (entry.content.includes(pair))
            inBody += 1;
    for (const word of bits.words)
        if (title.includes(word) || entry.content.toLowerCase().includes(word))
            inBody += 1;
    return points + Math.min(inBody, 6);
}
export async function cardReference(hint) {
    const character = await currentCharacter();
    if (!character?.avatar)
        return null;
    const description = String(character.data?.description ?? character.description ?? '');
    const bits = hintBits(hint);
    const pool = [];
    for (const { name } of await characterBookNames(character, { chat: false })) {
        for (const entry of await readWorldBook(name) || []) {
            if (entry.enabled && entry.content.trim() && !isMachineEntry(entry.title))
                pool.push({ entry, order: pool.length, points: score(entry, bits) });
        }
    }
    pool.sort((a, b) => b.points - a.points || a.order - b.order);
    const entries = pool.map(({ entry }) => ({ title: entry.title, text: entry.content }));
    if (!description.trim() && !entries.length)
        return null;
    return { name: String(character.name || ''), description, entries };
}
