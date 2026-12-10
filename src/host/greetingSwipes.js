import { getContext, inGroupChat } from "./context.js?v=0.27.0";
import { KEEP_KEY } from "./greetingKeep.js?v=0.27.0";
const str = value => (typeof value === 'string' ? value : '');
export const plainText = value => str(value).replace(/\r\n?/g, '\n').trim();
const MACRO = /\{\{[^{}]*\}\}|<(?:USER|BOT|CHAR)>/gi;
const MIN_FIXED = 12;
function loose(pattern, text) {
    const parts = pattern.split(MACRO);
    if (parts.length < 2 || parts.join('').length < MIN_FIXED)
        return false;
    const head = parts[0];
    const tail = parts[parts.length - 1];
    if (text.length < head.length + tail.length || !text.startsWith(head) || !text.endsWith(tail))
        return false;
    const end = text.length - tail.length;
    let at = head.length;
    for (const part of parts.slice(1, -1)) {
        const found = text.indexOf(part, at);
        if (found < 0 || found + part.length > end)
            return false;
        at = found + part.length;
    }
    return true;
}
export const samePlain = (a, b) => !!a && !!b && (a === b || loose(a, b) || loose(b, a));
export const sameGreeting = (a, b) => samePlain(plainText(a), plainText(b));
export const hasSwipes = first => Array.isArray(first?.swipes) && first.swipes.length > 0;
export const swipeNow = first => (hasSwipes(first) ? Math.min(Math.max(Math.floor(Number(first.swipe_id)) || 0, 0), first.swipes.length - 1) : 0);
export const swipeTexts = first => (hasSwipes(first) ? first.swipes : [first?.mes]).map(plainText);
const swipeInfo = message => ({ send_date: message.send_date, gen_started: undefined, gen_finished: undefined, extra: {} });
export function addSwipe(first, text, before = 0) {
    if (!hasSwipes(first)) {
        first.swipes = [str(first.mes)];
        first.swipe_info = [{ ...swipeInfo(first), extra: { ...(first.extra || {}) } }];
        first.swipe_id = 0;
    }
    if (!Array.isArray(first.swipe_info))
        first.swipe_info = [];
    while (first.swipe_info.length < first.swipes.length)
        first.swipe_info.push(swipeInfo(first));
    const now = swipeNow(first);
    const at = Math.max(0, first.swipes.length - Math.max(0, before));
    first.swipes.splice(at, 0, text);
    first.swipe_info.splice(at, 0, swipeInfo(first));
    first.swipe_id = now >= at ? now + 1 : now;
    return at;
}
export function showSwipe(first, at) {
    if (!hasSwipes(first) || typeof first.swipes[at] !== 'string')
        return;
    first.swipe_id = at;
    first.mes = first.swipes[at];
    const info = Array.isArray(first.swipe_info) ? first.swipe_info[at] : null;
    if (info?.extra && typeof info.extra === 'object')
        first.extra = { ...info.extra };
}
export function greetingRecord(ctx) {
    const raw = ctx?.chatMetadata?.[KEEP_KEY];
    if (!raw || typeof raw !== 'object')
        return null;
    return { keep: str(raw.keep), extras: Array.isArray(raw.extras) ? raw.extras.filter(item => typeof item === 'string' && item.trim()) : [] };
}
export const extraGreetings = ctx => greetingRecord(ctx)?.extras.length || 0;
export function keepGreeting(ctx, first, extras = null) {
    if (!ctx?.chatMetadata || !first)
        return false;
    const before = greetingRecord(ctx);
    const record = { keep: str(hasSwipes(first) ? first.swipes[swipeNow(first)] : first.mes), extras: extras ? extras(before?.extras || []) : before?.extras || [] };
    ctx.chatMetadata[KEEP_KEY] = record;
    return !before || before.keep !== record.keep || before.extras.length !== record.extras.length || before.extras.some((text, index) => text !== record.extras[index]);
}
const fresh = ctx => {
    const first = Array.isArray(ctx?.chat) && ctx.chat.length === 1 ? ctx.chat[0] : null;
    return first && !first.is_user && !first.is_system && !inGroupChat() ? first : null;
};
export function rememberGreeting() {
    const ctx = getContext();
    const first = fresh(ctx);
    if (first && hasSwipes(first))
        keepGreeting(ctx, first);
}
export function restoreGreeting(ctx, first) {
    const record = greetingRecord(ctx);
    if (!record || fresh(ctx) !== first)
        return false;
    const where = text => swipeTexts(first).findIndex(item => samePlain(item, plainText(text)));
    record.extras = record.extras.filter(text => where(text) < 0);
    for (const text of record.extras)
        addSwipe(first, text);
    const at = record.keep ? where(record.keep) : -1;
    if (at >= 0 && at !== swipeNow(first))
        showSwipe(first, at);
    ctx.chatMetadata[KEEP_KEY] = record;
    return true;
}
