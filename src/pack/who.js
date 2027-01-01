import { sxT } from "../textTable.js?v=0.85.0";
import { g as getContext, y as penOf, Q as savePen } from "./boot.js?v=0.85.0";
import { Q as currentPersona } from "./idle.js?v=0.85.0";
import { ao as readCurrentBooks, ap as readLastChat } from "./ball.js?v=0.85.0";
import { R as looksLikePerson, Q as personHits, P as cleanName, T as guessGender } from "./chat.js?v=0.85.0";
import { n as namesOf, f as forMachine } from "./material.js?v=0.85.0";
const RECENT = 12;
const NAMED = new RegExp(sxT("ZOFqoJ6_U3ZQL_tnBMFTYU7y2EaHjF_B8i8kHxmWMeh5UjBcAZtfXkBm4BiOMdo8_FL_1d-70-ih6zMc3a2IPp5Zn3-Lo4q7Ui0As919F5USSqEp0Wt3nLq-f31BvtM0mvd7CalUtcDszdkcETpEJOrpoKuZU7GjowWx_tnRkUy6nLHC63wDquIDLACeyDCIHEqbI8hQz2YyHg2v7pWXv_KoAMsCS9MJrMe4qePKwAienx3usPlFuhj7naUkv9fHM0QxgDpLeaUEM1zLMVv4-GonQd72pkYv"), "gi");
const first = name => (/^\S*[\u3400-\u9fff]/.test(name) ? name.split(/\s/)[0] : name).replace(new RegExp(sxT("8jveOCbSrWvEucPzolG"), ""), '').trim();
const NOBODY = new RegExp(sxT("RuNCJ36iqIZhyvBWy1cb9Qc0fsNiBXVLhv_AVcjcRa7ev7T9E1Xnew1wHAM7kQboEKvcFZIenoQsEM_BupKtci1Vp5P-ngVoOaV-r_aUNN8Bc31PL5nbu6nbjrQ"), "i");
const namesIn = text => [...new Set([...String(text || '').matchAll(NAMED)].map(found => first(found[1].trim())).filter(name => name && !NOBODY.test(name)))].slice(0, 30);
const times = (text, name) => {
    let most = 0;
    for (const word of namesOf(name)) {
        let n = 0;
        for (let at = text.indexOf(word); at >= 0 && n < 5; at = text.indexOf(word, at + word.length))
            n += 1;
        most = Math.max(most, n);
    }
    return most;
};
const heard = (recent, name) => recent.reduce((sum, item, at) => sum + times(item.text, name) * (at >= recent.length - 2 ? 2 : 1), 0);
function penPeople({ card, books }, user = '') {
    const list = [];
    const add = item => {
        if (item.name && item.name !== user && !NOBODY.test(item.name) && !list.some(other => other.name === item.name && other.book === item.book))
            list.push({ book: '', uid: '', card: '', self: false, likely: true, hits: 0, ...item });
    };
    if (card) {
        const named = namesIn(card.text);
        const person = { title: card.name, content: card.text };
        if (named.length < 2)
            add({ name: named[0] || card.name, card: card.avatar, self: true, hits: personHits(person), likely: !!named.length || looksLikePerson(person) });
        else {
            for (const name of named)
                add({ name, card: card.avatar, self: name === card.name, hits: 3 });
            add({ name: card.name, card: card.avatar, self: true, likely: false });
        }
    }
    for (const book of books || [])
        for (const entry of book.entries) {
            const content = String(entry.content || '');
            if (entry.enabled === false || !content.trim() || forMachine(entry))
                continue;
            const at = { book: book.name, uid: String(entry.uid), hits: personHits(entry) };
            const title = cleanName(entry.title);
            const named = namesIn(content);
            if (named.length > 1)
                for (const name of named)
                    add({ ...at, name });
            else if (looksLikePerson(entry))
                add({ ...at, name: title });
            else if (named.length)
                add({ ...at, name: named[0] });
            else
                add({ ...at, name: title, likely: false });
        }
    return list;
}
function guessWho(list, recent) {
    const own = list.find(item => item.self);
    const score = item => heard(recent, item.name);
    const people = list.filter(item => item.likely && item !== own).map(item => ({ item, score: score(item) })).sort((a, b) => b.score - a.score || b.item.hits - a.item.hits);
    const best = people[0];
    if (own?.likely) {
        const silent = !score(own) && best?.score >= 8 && recent.filter(item => times(item.text, best.item.name)).length * 2 > recent.length;
        return silent ? best.item : own;
    }
    if (best?.score)
        return own && score(own) > best.score ? own : best.item;
    return list.find(item => own && item !== own && item.name === own.name) || best?.item || own || list[0] || null;
}
const sameOne = (a, b) => a.name === b.name && a.book === b.book && String(a.uid) === String(b.uid);
const sheOf = (info, who) => {
    if (!who.book && !who.card)
        return false;
    const text = who.book ? info.books.find(book => book.name === who.book)?.entries.find(entry => String(entry.uid) === String(who.uid))?.content : info.card?.text;
    return guessGender(text || '', who.name) === 'female';
};
async function whoHolds() {
    const info = await readCurrentBooks();
    if (!info.available)
        return { who: null, how: '', she: false, list: [], info, reason: info.reason };
    const user = (await currentPersona())?.name || getContext()?.name1 || '';
    const list = penPeople(info, user);
    const picked = penOf().who;
    const found = picked && list.find(item => sameOne(item, picked));
    const who = found || (picked ? { book: '', uid: '', card: '', self: false, ...picked } : guessWho(list, readLastChat(RECENT)));
    if (!who)
        return { who: null, how: '', she: false, list, info, reason: sxT("78In1aRE_G9PZHj3faIxbu51avRIed8vZ1UJ82832e1IMqq9meIq6onU8LCyhw_ZmKw") };
    return { who, how: picked ? 'picked' : who.self ? 'own' : who.book ? 'lore' : 'card', she: sheOf(info, who), list, info, reason: '' };
}
const keepWho = ({ name, book = '', uid = '', card = '', self = false }) => savePen(state => { state.who = { name, book, uid: String(uid), card, self }; });
export { guessWho, heard, keepWho, namesIn, penPeople, whoHolds };
