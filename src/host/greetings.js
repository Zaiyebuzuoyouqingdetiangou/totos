import { sxT } from "../textTable.js?v=0.17.1";
import { getContext, inGroupChat } from "./context.js?v=0.17.1";
import { currentCharacter } from "./characters.js?v=0.17.1";
import { loadRegexModule, loadScriptModule } from "./stModules.js?v=0.17.1";
import { plainText, samePlain, hasSwipes, swipeNow, swipeTexts, addSwipe, showSwipe, extraGreetings, keepGreeting } from "./greetingSwipes.js?v=0.17.1";
import "../prompt/core/public/char-reference.js?v=0.17.1";
const str = value => (typeof value === 'string' ? value : '');
export function rawGreetings(character) {
    const data = character?.data && typeof character.data === 'object' ? character.data : {};
    const alternates = Array.isArray(data.alternate_greetings) ? data.alternate_greetings : [];
    return [str(character?.first_mes || data.first_mes), ...alternates.map(str)];
}
const refs = () => globalThis.SuxiangReferences;
export const cleanGreeting = text => refs().cleanGreeting(text);
export const greetingTitle = text => refs().greetingTitle(text);
export const readable = (text, charName) => refs().readableGreeting(text, charName);
export async function throughRegex(text) {
    try {
        const engine = await loadRegexModule();
        if (typeof engine?.getRegexedString === 'function')
            return engine.getRegexedString(text, engine.regex_placement?.AI_OUTPUT ?? 2) || text;
    }
    catch { }
    return text;
}
export async function ensureNotGenerating() {
    const script = await loadScriptModule();
    if (script?.is_send_press === true)
        throw new Error(sxT("s4WSGniSycbpbE8PeOhz2DDQbychX5nuGCvNh7PEbna"));
}
export function firstMessage(ctx) {
    const chat = Array.isArray(ctx?.chat) ? ctx.chat : [];
    const first = chat[0];
    return first && !first.is_user && !first.is_system ? first : null;
}
const cardCount = raws => raws.length - (str(raws[0]).trim() ? 0 : 1);
export async function greetingPlaces(first, raws, extra = 0) {
    const swipes = swipeTexts(first);
    const skip = raws.length - cardCount(raws);
    const find = (text, guess) => (!text ? -1 : samePlain(swipes[guess], text) ? guess : swipes.findIndex(item => samePlain(item, text)));
    const places = raws.map((raw, index) => find(plainText(raw), index - skip));
    const lost = () => places.some((place, index) => place < 0 && raws[index].trim());
    for (let index = 0; index < raws.length && lost(); index += 1) {
        if (places[index] < 0 && raws[index].trim())
            places[index] = find(plainText(await throughRegex(raws[index])), index - skip);
    }
    if (lost() && swipes.length === cardCount(raws) + extra) {
        raws.forEach((raw, index) => { if (places[index] < 0 && raw.trim() && swipes[index - skip] && !places.includes(index - skip))
            places[index] = index - skip; });
    }
    return places;
}
export function addCardSwipe(first, text, raws, extra = 0) {
    const count = hasSwipes(first) ? first.swipes.length : 1;
    return addSwipe(first, text, count === cardCount(raws) + extra - 1 ? extra : 0);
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
            list.push({ index, raw, text: readable(raw, charName), title: greetingTitle(raw), source: text });
    });
    const first = firstMessage(ctx);
    let current = null;
    if (first) {
        const places = await greetingPlaces(first, raws, extraGreetings(ctx));
        current = list.find(item => places[item.index] === swipeNow(first))?.index ?? null;
    }
    const fresh = !!first && ctx.chat.length === 1;
    return { charName, avatar: str(character.avatar), list, current, fresh };
}
export async function switchGreeting(index) {
    const fresh = () => { const ctx = getContext(); const first = firstMessage(ctx); return first && ctx.chat.length === 1 ? first : null; };
    const first = fresh();
    if (!first || inGroupChat())
        return false;
    await ensureNotGenerating();
    const raws = rawGreetings(await currentCharacter());
    if (!str(raws[index]).trim())
        return false;
    const extra = extraGreetings(getContext());
    let at = (await greetingPlaces(first, raws, extra))[index];
    const shown = at < 0 ? await throughRegex(raws[index]) : '';
    if (fresh() !== first)
        return false;
    const ctx = getContext();
    const moved = at < 0 || at !== swipeNow(first);
    if (at < 0)
        at = addCardSwipe(first, shown, raws, extra);
    if (moved)
        showSwipe(first, at);
    const noted = keepGreeting(ctx, first);
    if (moved) {
        await ctx.saveChat?.();
        if (typeof ctx.reloadCurrentChat === 'function')
            await ctx.reloadCurrentChat();
    }
    else if (noted) {
        try {
            await ctx.saveMetadata?.();
        }
        catch { }
    }
    return true;
}
