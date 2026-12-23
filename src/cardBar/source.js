import { sxT } from "../textTable.js?v=0.58.2";
import { currentCharacter, characterFields } from "../host/characters.js?v=0.58.2";
import { readCurrentBooks } from "../reference/currentCard.js?v=0.58.2";
import { inGroupChat } from "../host/context.js?v=0.58.2";
const MACHINE = new RegExp(sxT("yM9emrkJnFtXknmnnuqmVLTdWX9jtIwS6Aw_ZFBxk9gJW7jt7L4vUkr7ToyGRcYpqnIf8FbyAtMBXz-Wk9iNVmZt08o9HVVZgwBhKcLclmE-_hKy3rRWg_pj3uU74et9YJlWVjO6dzeODvMi1Rng646-8QsNk6idRA3PKm8f8i9BEvmpc8fSHlyPQxsCwbQMtqW1SneXehbNfOwo2vtIpnLFWxJeoDf_Oy0rVjuX63NL82AU64Rg-2LJdfFnnk5D5-kIE3YrcA5_6-bDMSHj6Jp35WxxzUHTQO4S7aJB1DtloDNjiS_KjIjJFcClNaju42VN88A0LjGXsXzyCb4YaP7gvwLK3Vr9McL4HXxHNs0cvvnckl1MKv1piWC"), "i");
const isName = title => /[\p{L}\p{N}]/u.test(title) && !/^[=\-—_~·.\s]+/.test(title);
export async function currentCardSource() {
    if (inGroupChat())
        return null;
    const character = await currentCharacter();
    if (!character)
        return null;
    const fields = characterFields(character);
    const { card, books } = await readCurrentBooks();
    const story = books.flatMap(book => book.entries).filter(entry => entry.enabled && entry.content.trim() && !MACHINE.test(`${entry.title}\n${entry.content}`));
    return {
        avatar: String(character.avatar), name: fields.name || sxT("uXNGpMoP"),
        card: {
            name: fields.name, text: card?.text || '', greeting: fields.first_mes,
            lore: story.filter(entry => entry.constant).map(entry => ({ title: entry.title, content: entry.content })),
            names: story.filter(entry => !entry.constant && isName(entry.title)).map(entry => entry.title),
        },
    };
}
