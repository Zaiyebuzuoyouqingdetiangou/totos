import { sxT } from "../textTable.js?v=0.38.0";
import { splitGreeting } from "../prompt/core/lib/charTarget.js?v=0.38.0";
import { planWrite } from "../personaWrite/split.js?v=0.38.0";
import { writeMarkedEntries, freeBookName, MARK, SECTION_FIELDS } from "../personaWrite/book.js?v=0.38.0";
import { writeIntoBook } from "../personaWrite/write.js?v=0.38.0";
import { createCard } from "../host/cardCreate.js?v=0.38.0";
const toItem = section => ({ title: section.title, keys: section.keys, content: (sxT("0hL8qFK3r5syGAc2_sAodcPR0w-Dx6jB8cZQqbmb") + String(section.title) + sxT("4FumaI") + String(section.body)), fields: { ...SECTION_FIELDS } });
export function planCard(output) {
    const { body, greeting } = splitGreeting(output);
    const plan = planWrite(body);
    return { ...plan, greeting, canSplit: plan.core.length > 0 && plan.rest.length > 0 };
}
export async function saveAsCard({ output, name, mode }) {
    const cardName = String(name || '').trim().slice(0, 60);
    if (!cardName)
        throw new Error(sxT("BnrJJD2-9Z5-yrXK"));
    const plan = planCard(output);
    if (!plan.fullText)
        throw new Error(sxT("8GCfjiJujawNH3i-UoceBdDl"));
    const split = mode === 'split' && plan.canSplit;
    let book = '';
    if (split) {
        book = freeBookName(cardName, plan.verse);
        await writeIntoBook(book, () => writeMarkedEntries(book, MARK, plan.rest.map(toItem)));
    }
    try {
        await createCard({ name: cardName, description: split ? plan.coreText : plan.fullText, firstMes: plan.greeting, world: book });
    }
    catch (error) {
        if (book)
            throw new Error(("" + String(error?.message || sxT("ZjW4BobuACXykApKEbHZO4")) + sxT("4Y-GgqRkhn4") + String(book) + sxT("HKxjgRMf4N9HhULnE5OIKXHeLK4RasYd398oMyKR0GVzfttOSlMey27VVW9lXYe9vxwoxbMAZZY8Uo4gxHf")));
        throw error;
    }
    return split ? (sxT("2IpyY-f8KJGo_Zdu8aG") + String(cardName) + sxT("plf57mgSI58fzw") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("HQj7Nrc9")) : (sxT("2IpyY-f8KJGo_Zdu8aG") + String(cardName) + sxT("PFuU8I"));
}
