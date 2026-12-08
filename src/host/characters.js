import { sxT } from "../textTable.js?v=0.14.0";
import { getContext, inGroupChat } from "./context.js?v=0.14.0";
import { loadWorldInfoModule } from "./stModules.js?v=0.14.0";
const text = value => (typeof value === 'string' ? value : '');
const list = value => (Array.isArray(value) ? value.filter(item => typeof item === 'string' && item.trim()) : []);
export async function currentCharacter() {
    const ctx = getContext();
    if (!ctx || inGroupChat())
        return null;
    const id = ctx.characterId;
    if (id === undefined || id === null || id === '')
        return null;
    try {
        await ctx.unshallowCharacter?.(id);
    }
    catch { }
    return ctx.characters?.[id] || null;
}
export function characterFields(character) {
    const data = character?.data && typeof character.data === 'object' ? character.data : {};
    return {
        name: text(character?.name || data.name),
        nickname: text(data.nickname),
        description: text(character?.description || data.description),
        personality: text(character?.personality || data.personality),
        scenario: text(character?.scenario || data.scenario),
        first_mes: text(character?.first_mes || data.first_mes),
        mes_example: text(character?.mes_example || data.mes_example),
        creator_notes: text(data.creator_notes || character?.creatorcomment),
        alternate_greetings: list(data.alternate_greetings),
        group_only_greetings: list(data.group_only_greetings),
        tags: list(data.tags?.length ? data.tags : character?.tags),
    };
}
export async function characterBookNames(character) {
    const ctx = getContext();
    const found = [];
    const add = (name, origin) => {
        const clean = text(name).trim();
        if (clean && !found.some(item => item.name === clean))
            found.push({ name: clean, origin });
    };
    add(character?.data?.extensions?.world, sxT("BftqhWg33fKeuy"));
    const worldInfo = await loadWorldInfoModule();
    const fileName = text(character?.avatar).replace(/\.[^.]+$/, '');
    const extra = worldInfo?.world_info?.charLore?.find?.(item => item?.name === fileName);
    for (const name of list(extra?.extraBooks))
        add(name, sxT("SFniES5fFmrDzpikT1w"));
    add(ctx?.chatMetadata?.world_info, sxT("CFvqYXG7MaRDzpikT1w"));
    return found;
}
