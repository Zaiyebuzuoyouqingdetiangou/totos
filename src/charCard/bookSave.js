import { sxT } from "../textTable.js?v=0.35.0";
import { planCard } from "./save.js?v=0.35.0";
import { sectionKeys } from "../personaWrite/keys.js?v=0.35.0";
import { speakerNames } from "../personaWrite/speakers.js?v=0.35.0";
import { writeMarkedEntries, SECTION_FIELDS } from "../personaWrite/book.js?v=0.35.0";
import { worldBookNames, readWorldBook } from "../host/worldInfo.js?v=0.35.0";
import { currentCharacter, characterBookNames } from "../host/characters.js?v=0.35.0";
import { getContext } from "../host/context.js?v=0.35.0";
export const CHAR_MARK = sxT("NszpYOvvGqB2UNRAc7G");
const AND_ANY = 0;
const ORIGIN_TEXT = Object.freeze({ [sxT("BftqhWg33fKeuy")]: sxT("hGS5SJi7ZWS8jzbOcDzE4I"), [sxT("SFniES5fFmrDzpikT1w")]: sxT("hGS5SJi7ZWS8j7TpOLnE4I"), [sxT("CFvqYXG7MaRDzpikT1w")]: sxT("k6yTBSPSA9eKqmTLSwy") });
export const cleanCharName = value => String(value || '').split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40);
export async function listBooks() {
    const all = worldBookNames();
    const character = await currentCharacter();
    const mine = character ? (await characterBookNames(character)).filter(item => all.includes(item.name)) : [];
    const taken = new Set(mine.map(item => item.name));
    return [...mine.map(item => ({ name: item.name, where: ORIGIN_TEXT[item.origin] || '' })), ...all.filter(name => !taken.has(name)).map(name => ({ name, where: '' }))];
}
export const ownedBy = (title, who) => title === who || (title.startsWith(("" + String(who) + sxT("T67"))) && title.endsWith(sxT("Tz7")));
export async function namesInBook(bookName) {
    const entries = await readWorldBook(bookName);
    const names = new Set();
    for (const entry of entries || []) {
        if (entry.title.startsWith(CHAR_MARK))
            names.add(entry.title.slice(CHAR_MARK.length).replace(new RegExp(sxT("2KO_fRCzBAbhTG5JlgJigfdg"), ""), ''));
    }
    return names;
}
export function refreshBookPage(bookName) {
    try {
        getContext()?.reloadWorldInfoEditor?.(bookName, false);
    }
    catch { }
}
const named = (text, who) => String(text || '').replace(/\{\{char\}\}/gi, who);
const block = (who, section) => (sxT("zcLPSbkDCn4") + String(who) + " \u00B7 " + String(section.title) + sxT("4FumaI") + String(named(section.body, who)));
export function bookItems({ output, name, mode, when, skip = [] }) {
    const plan = planCard(output);
    const who = cleanCharName(name);
    if (!who || !plan.fullText)
        return [];
    const always = when === 'always';
    const split = mode === 'split' && plan.canSplit;
    const sections = [...plan.core, ...plan.rest];
    const mainText = sections.length ? (split ? plan.core : sections).map(section => block(who, section)).join('\n\n') : named(plan.fullText, who);
    const main = { title: who, keys: [who], content: mainText, fields: { ...SECTION_FIELDS, constant: always } };
    if (!split)
        return [main];
    return [main, ...plan.rest.map(section => {
            const topics = sectionKeys(section.title, section.body, { skip: [...skip, who] });
            return {
                title: ("" + String(who) + sxT("T67") + String(section.title) + sxT("Tz7")),
                keys: always ? topics : [who],
                content: block(who, section),
                fields: { ...SECTION_FIELDS, constant: false, ...(always ? {} : { keysecondary: topics, selectiveLogic: AND_ANY }) },
            };
        })];
}
export async function saveIntoBook({ output, name, book, mode, when }) {
    const who = cleanCharName(name);
    if (!who)
        throw new Error(sxT("BnrJJD2-5ZWj1jXK"));
    const bookName = String(book || '').trim();
    if (!bookName)
        throw new Error(sxT("68XZNmOXfv--2aRiIVhZO4"));
    if (!worldBookNames().includes(bookName))
        throw new Error((sxT("4Y-GgqRkhn4") + String(bookName) + sxT("xiDICc70kaUtwroIeuL9-eUDHWqH3CmcOw8A04")));
    const items = bookItems({ output, name: who, mode, when, skip: speakerNames() });
    if (!items.length)
        throw new Error(sxT("8GCfjiJujawNH3i-UoceBdDl"));
    await writeMarkedEntries(bookName, CHAR_MARK, items, { keepOthers: true, drop: title => ownedBy(title, who) });
    refreshBookPage(bookName);
    const count = items.length > 1 ? (sxT("_CwcZUuVFZY4c55KWeVkOVzgtaf") + String(items.length - 1) + sxT("v_cczw")) : sxT("9YDGdxo1");
    return (sxT("a_4TDjg9") + String(who) + sxT("zLBKtXXj4bmfXY2X8aG") + String(bookName) + sxT("PFu9Hw") + String(count) + sxT("4Kk") + String(planCard(output).greeting ? sxT("B4yoQn8vFgEnPGNLhmG") : ''));
}
