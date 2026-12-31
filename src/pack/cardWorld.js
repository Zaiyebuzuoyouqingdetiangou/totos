import { g as getContext } from "./boot.js?v=0.77.0";
import { a8 as refreshWorldList } from "./idle.js?v=0.77.0";
const embeddedBook = character => !!character?.data?.character_book?.entries?.length;
const canBindCard = () => typeof getContext()?.writeExtensionField === 'function';
async function bindCardBook(book) {
    const ctx = getContext();
    if (book)
        await refreshWorldList(book);
    await ctx.writeExtensionField(ctx.characterId, 'world', book);
    const field = document.getElementById('character_world');
    if (field)
        field.value = book;
    document.getElementById('world_button')?.classList.toggle('world_set', !!book);
}
export { bindCardBook as b, canBindCard as c, embeddedBook as e };
