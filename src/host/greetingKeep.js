import { sxT } from "../textTable.js?v=0.19.0";
import { getContext } from "./context.js?v=0.19.0";
export const KEEP_KEY = 'totos_greeting';
const loaded = new WeakSet();
const firstOf = ctx => (Array.isArray(ctx?.chat) && ctx.chat.length ? ctx.chat[0] : null);
function look() {
    const first = firstOf(getContext());
    if (first && typeof first === 'object')
        loaded.add(first);
}
async function onReceived(id, type) {
    if (type !== 'first_message')
        return;
    const ctx = getContext();
    const first = firstOf(ctx);
    if (!first || typeof first !== 'object' || loaded.has(first))
        return;
    loaded.add(first);
    if (!ctx.chatMetadata?.[KEEP_KEY])
        return;
    try {
        (await import("./greetingSwipes.js?v=0.19.0")).restoreGreeting(ctx, first);
    }
    catch (error) {
        console.error(sxT("M1fIUYAwr8Ehbjw_RY1m3LNoyNbyQf1K"), error);
    }
}
function onSwiped(id) {
    if (Number(id) !== 0)
        return;
    const ctx = getContext();
    const record = ctx?.chatMetadata?.[KEEP_KEY];
    const first = firstOf(ctx);
    if (!record || typeof record !== 'object' || !Array.isArray(first?.swipes))
        return;
    const text = first.swipes[Number(first.swipe_id) || 0];
    if (typeof text === 'string')
        record.keep = text;
}
let watching = false;
export function watchFirstMessage() {
    const ctx = getContext();
    const source = ctx?.eventSource;
    const types = ctx?.eventTypes;
    if (watching || typeof source?.on !== 'function' || !types?.MESSAGE_RECEIVED)
        return;
    watching = true;
    look();
    if (types.CHAT_CHANGED) {
        source.on(types.CHAT_CHANGED, look);
        try {
            source.makeFirst?.(types.CHAT_CHANGED, look);
        }
        catch { }
    }
    source.on(types.MESSAGE_RECEIVED, onReceived);
    if (types.MESSAGE_SWIPED)
        source.on(types.MESSAGE_SWIPED, onSwiped);
}
