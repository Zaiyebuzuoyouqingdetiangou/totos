import { sxT } from "../textTable.js?v=0.15.0";
import { getContext, inGroupChat } from "./context.js?v=0.15.0";
import { currentCharacter } from "./characters.js?v=0.15.0";
import "../prompt/core/public/char-reference.js?v=0.15.0";
const str = value => (typeof value === 'string' ? value : '');
function rawGreetings(character) {
    const data = character?.data && typeof character.data === 'object' ? character.data : {};
    const alternates = Array.isArray(data.alternate_greetings) ? data.alternate_greetings : [];
    return [str(character?.first_mes || data.first_mes), ...alternates.map(str)];
}
const refs = () => globalThis.SuxiangReferences;
export const cleanGreeting = text => refs().cleanGreeting(text);
export const greetingTitle = text => refs().greetingTitle(text);
export const readable = (text, charName) => refs().readableGreeting(text, charName);
function firstMessage(ctx) {
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const first = chat[0];
    return first && !first.is_user && !first.is_system ? first : null;
}
function swipeAt(first, raws, index) {
    const skipFirst = !raws[0].trim();
    const expected = raws.length - (skipFirst ? 1 : 0);
    if (!Array.isArray(first?.swipes) || first.swipes.length !== expected)
        return -1;
    return skipFirst ? index - 1 : index;
}
export function isFreshChat() {
    if (inGroupChat())
        return false;
    const ctx = getContext();
    return !!firstMessage(ctx) && ctx.chat.length === 1;
}
export function chatKey() {
    const ctx = getContext();
    try {
        return String(ctx?.getCurrentChatId?.() || ctx?.chatId || '');
    }
    catch {
        return '';
    }
}
export async function readGreetings() {
    if (inGroupChat())
        return null;
    const character = await currentCharacter();
    if (!character)
        return null;
    const ctx = getContext();
    const charName = str(character.name || character.data?.name) || sxT("yLZvm4");
    const raws = rawGreetings(character);
    const list = [];
    raws.forEach((text, index) => {
        const raw = cleanGreeting(text);
        if (raw)
            list.push({ index, raw, text: readable(raw, charName), title: greetingTitle(raw) });
    });
    const first = firstMessage(ctx);
    let current = null;
    if (first) {
        if (Array.isArray(first.swipes) && first.swipes.length > 1) {
            const at = Number(first.swipe_id) || 0;
            const index = list.find(item => swipeAt(first, raws, item.index) === at)?.index;
            current = index ?? null;
        }
        else if (list.length === 1)
            current = list[0].index;
    }
    const fresh = !!first && ctx.chat.length === 1;
    return { charName, avatar: str(character.avatar), list, current, fresh };
}
export async function switchGreeting(index) {
    const ctx = getContext();
    const first = firstMessage(ctx);
    if (!first || ctx.chat.length !== 1)
        return false;
    const character = await currentCharacter();
    const at = swipeAt(first, rawGreetings(character), index);
    if (at < 0 || typeof first.swipes[at] !== 'string')
        return false;
    if ((Number(first.swipe_id) || 0) === at)
        return true;
    first.swipe_id = at;
    first.mes = first.swipes[at];
    const info = Array.isArray(first.swipe_info) ? first.swipe_info[at] : null;
    if (info?.extra && typeof info.extra === 'object')
        first.extra = { ...info.extra };
    await ctx.saveChat?.();
    if (typeof ctx.reloadCurrentChat === 'function')
        await ctx.reloadCurrentChat();
    return true;
}
