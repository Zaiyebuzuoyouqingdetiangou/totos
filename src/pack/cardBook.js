import { sxT } from "../textTable.js?v=0.84.0";
import { e as characterBookNames, g as currentCharacter, k as ensureBackup, t as touchCard } from "./chat.js?v=0.84.0";
import { w as worldBookNames, c as readWorldBook } from "./idle.js?v=0.84.0";
import { e as embeddedBook, c as canBindCard, b as bindCardBook } from "./cardWorld.js?v=0.84.0";
import { ah as TITLE } from "./ball.js?v=0.84.0";
import { addTo, removeLine } from "./book2.js?v=0.84.0";
import "./boot.js?v=0.84.0";
const CARD_MARK = (sxT("qfljf8J4ji4") + String(TITLE) + sxT("7qk"));
const spotOf = who => ({ comment: `${CARD_MARK}${who}`, head: (sxT("zcLPSbkDCn4") + String(who) + " \u00B7 " + String(TITLE) + sxT("7qk")) });
const whoIn = title => (String(title || '').startsWith(CARD_MARK) ? String(title).slice(CARD_MARK.length).trim() : '');
async function bookFor(character, who) {
    const bound = (await characterBookNames(character, { chat: false })).map(item => item.name);
    const here = worldBookNames();
    const books = bound.filter(name => here.includes(name));
    for (const name of books)
        if ((await readWorldBook(name) || []).some(entry => whoIn(entry.title) === who))
            return name;
    if (books.length)
        return books[0];
    if (embeddedBook(character))
        throw new Error(sxT("fjEsW16JVEjOD1lXOkXaZJl9bKAYqKkBgej8BH02DbaIWOltkfzwNENvmq6Kjqmbhs6BsDp7i-pbOYKKHtOnricZp6bmg5kTZVUTN603VPXZXcvfpDXDJWJOzFHYV1QeJq39f3xJ33unbXYw"));
    if (bound.length)
        throw new Error((sxT("s0wrZoRuklxLIUolB4vjY_Bl") + String(bound[0]) + sxT("RXVzSpqdl0ClxhcAfBeLmyaq6MgLBMjmt6-6HtJPWicc_yAzkSj29-wr9ov9cGyufj9ZLJx9grkKCI")));
    if (!canBindCard())
        throw new Error(sxT("3QI1IUqR-hgFwukHTAvVcJWdd10NB6c-bvG2JA5Krdr61oVNgutMNLORmlg3mawjJI4FVp7mxwkre-67ykqr7hmSrsNxqAftObhvvqYZNHsjqw"));
    return '';
}
function freshName(name) {
    const base = `${name || sxT("C1xSB1oP")}·${TITLE}`.replace(/[\\/:*?"<>|]/g, '');
    const taken = worldBookNames();
    for (let n = 1;; n += 1)
        if (!taken.includes(n > 1 ? `${base} ${n}` : base))
            return n > 1 ? `${base} ${n}` : base;
}
async function addCardLine({ who, line, keys }) {
    const character = await currentCharacter();
    const book = await bookFor(character, who);
    await ensureBackup(character.avatar, book);
    const target = book || freshName(character.name);
    const undo = await addTo(target, spotOf(who), line, keys);
    if (!book)
        await bindCardBook(target);
    touchCard(character.avatar);
    return { book: target, undo };
}
async function removeCardLine(avatar, book, undo) {
    await removeLine(book, undo);
    touchCard(avatar);
}
export { addCardLine, removeCardLine, whoIn };
