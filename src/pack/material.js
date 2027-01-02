import { sxT } from "../textTable.js?v=0.88.1";
import { aq as loreText, ao as readCurrentBooks, ar as skippedEntriesOf } from "./ball.js?v=0.88.1";
import { e as getSettings } from "./boot.js?v=0.88.1";
const ROOM = 12000;
const LEFT_OUT = new RegExp(sxT("Ak01Vj-2HFPWWaZHAXoanT-HB7ZKzc5tG6SoEarkiGMd3K1LsAa9ed6RRW5eAP9E8EVuElla-Vu-odiNwLYLuO0r9L15CQDKt44OiBch-rCMOZ_x_tyQqwAv29oAfOB6OcaJF6J_VWgjTA2ueAiSKkUbqx8IVsdjKPImkCfWA4kEum7UP9Q_OlqFFX03WLk2kRJ53afvwpkixYHLxY3P2rKpHPPSmtDTqmzlNZM-te4xNCACbsxxIm359aiPCL7Lo9Dm8WG0_oAMC7t4UfCBvPlohhdHDVJsH7kzYi8udH6oc966wSPI6AYZQE_l6ggl3pI2Sg0dnjl0tm14GxBtpWQXW6ctZYykKgU"), "i");
const INTIMATE = /NSFW/i;
const forMachine = entry => LEFT_OUT.test(`${entry.title}\n${entry.content}`);
const namesOf = name => [...new Set([name, ...String(name).split(new RegExp(sxT("0BFpfMGzRyenKcXpaj8B8Cog"), ""))])].map(part => part.trim()).filter(part => part.length >= 2);
function entriesAbout(books, { name, own = null, isCard = false, room = ROOM }) {
    const names = namesOf(name);
    const says = text => names.some(part => String(text).toLowerCase().includes(part.toLowerCase())) || (isCard && /\{\{char\}\}|<char>/i.test(text));
    const found = [[], []];
    for (const book of books)
        for (const entry of book.entries) {
            const content = String(entry.content || '').trim();
            if (!entry.enabled || !content || (own && own.book === book.name && String(own.uid) === String(entry.uid)) || INTIMATE.test(entry.title) || forMachine(entry))
                continue;
            if (says(entry.title) || (entry.keys || []).some(says))
                found[0].push({ title: entry.title, content });
            else if (says(content))
                found[1].push({ title: entry.title, content });
        }
    let left = room;
    return found.flat().filter(entry => {
        const size = entry.title.length + entry.content.length;
        if (size > left)
            return false;
        left -= size;
        return true;
    });
}
async function loreMaterial(item, name) {
    const own = await loreText(item);
    const { books } = await readCurrentBooks();
    const skipped = getSettings().reference.skippedBooks || [];
    const used = books.filter(book => !skipped.includes(book.name)).map(book => { const off = new Set(skippedEntriesOf(book.name)); return { name: book.name, entries: book.entries.filter(entry => !off.has(String(entry.uid))) }; });
    const more = entriesAbout(used, { name, own: item.card ? null : { book: item.book, uid: item.uid }, isCard: !!item.card });
    return [own, ...more.map(entry => (entry.title ? `## ${entry.title}\n${entry.content}` : entry.content))].join('\n\n');
}
export { forMachine as f, loreMaterial as l, namesOf as n };
