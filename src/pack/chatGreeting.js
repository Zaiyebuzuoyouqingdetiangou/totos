import { sxT } from "../textTable.js?v=0.65.1";
import { g as getContext, i as inGroupChat, c as loadScriptModule } from "./boot.js?v=0.65.1";
import { a as currentCharacter } from "./chat.js?v=0.65.1";
import { O as firstMessage, P as throughRegex, Q as ensureNotGenerating, R as rawGreetings, U as greetingPlaces, V as addCardSwipe, t as chatKey } from "./ball.js?v=0.65.1";
import { M as keepGreeting, J as extraGreetings, G as plainText, H as hasSwipes, aG as sameGreeting, I as addSwipe, L as showSwipe, aH as greetingRecord } from "./idle.js?v=0.65.1";
function greetingSlot() {
    const ctx = getContext();
    if (!ctx || inGroupChat() || ctx.characterId === undefined || ctx.characterId === null || ctx.characterId === '')
        return 'none';
    const chat = Array.isArray(ctx.chat) ? ctx.chat : [];
    if (!chat.length)
        return 'empty';
    return chat.length === 1 && firstMessage(ctx) ? 'fresh' : 'busy';
}
async function putGreetingInChat(text, { savedIndex = null } = {}) {
    const wanted = String(text || '').trim();
    const shown = await throughRegex(wanted);
    if (!shown)
        throw new Error(sxT("8vXbjyM9851QTRHIWUNmwb6uqVf"));
    await ensureNotGenerating();
    const raws = rawGreetings(await currentCharacter());
    const slot = greetingSlot();
    if (slot !== 'empty' && slot !== 'fresh')
        throw new Error(sxT("YnMnbTdkMde7EDeZfOrKYMLKG6QB48QQo_KOYPpoGhYMNTCy2egP_3YK3rI"));
    const ctx = getContext();
    let at = 0;
    let counted = false;
    if (slot === 'empty') {
        ctx.chat.push({ name: ctx.name2 || '', is_user: false, is_system: false, send_date: new Date().toISOString(), mes: shown, extra: {} });
        keepGreeting(ctx, ctx.chat[0]);
    }
    else {
        const first = ctx.chat[0];
        const extra = extraGreetings(ctx);
        const inCard = savedIndex !== null && plainText(raws[savedIndex]) === plainText(wanted);
        at = inCard ? (await greetingPlaces(first, raws, extra))[savedIndex] : -1;
        if (ctx.chat[0] !== first || ctx.chat.length !== 1)
            throw new Error(sxT("YnMnbTdkMde7EDeZfOrKYMLKG6QB48QQo_KOYPpoGhYMNTCy2egP_3YK3rI"));
        if (at < 0 && hasSwipes(first))
            at = first.swipes.findIndex(item => sameGreeting(item, shown));
        const added = at < 0;
        if (added)
            at = inCard ? addCardSwipe(first, shown, raws, extra) : addSwipe(first, shown);
        showSwipe(first, at);
        keepGreeting(ctx, first, added && !inCard ? list => [...list, shown] : null);
        counted = (greetingRecord(ctx)?.extras || []).some(item => sameGreeting(item, shown));
    }
    await ctx.saveChat?.();
    if (typeof ctx.reloadCurrentChat === 'function')
        await ctx.reloadCurrentChat();
    return { counted };
}
async function countSavedGreeting(chat, text, back = false) {
    const shown = await throughRegex(String(text || '').trim());
    const ctx = getContext();
    const first = firstMessage(ctx);
    if (!first || chat !== chatKey() || !hasSwipes(first))
        return false;
    const at = first.swipes.findIndex(item => sameGreeting(item, shown));
    const extra = extraGreetings(ctx);
    const border = first.swipes.length - extra;
    if (at < 0 || (back ? at !== border - 1 : !(extra > 0 && at === border)))
        return false;
    const record = greetingRecord(ctx) || { keep: '', extras: [] };
    const extras = back ? [first.swipes[at], ...record.extras] : record.extras.slice(1);
    keepGreeting(ctx, first, () => extras);
    try {
        await ctx.saveMetadata?.();
    }
    catch { }
    return true;
}
async function startNewChat() {
    const script = await loadScriptModule();
    if (typeof script?.doNewChat !== 'function')
        throw new Error(sxT("l4hqD6FUs1q__xCouNou_1bBjzLascb_SrV-cE2lhlyHFEsfKzkiFY3wsqBYkzvnQtr3wdTgQJ0tX7nE75hafI"));
    await ensureNotGenerating();
    const before = chatKey();
    try {
        await getContext()?.saveChat?.();
    }
    catch { }
    await script.doNewChat();
    if (chatKey() === before)
        throw new Error(sxT("e9zATpbgxSCJmWbTl4CGC9DmEvi2Wvn_TtOXyiSm1arZjlDBdXhsNLY5"));
}
export { countSavedGreeting, greetingSlot, putGreetingInChat, startNewChat };
