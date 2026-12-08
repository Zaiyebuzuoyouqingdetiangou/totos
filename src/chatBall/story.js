import { readLocal, writeLocal } from "../shared/localStore.js?v=0.17.1";
import { chatKey } from "../host/greetings.js?v=0.17.1";
import { chatLength, readChatFrom } from "../host/chatLog.js?v=0.17.1";
const KEY = 'totos_story_marks_v1';
const FIRST = 40;
const MAX_CHATS = 120;
function marks() {
    const value = readLocal(KEY, {});
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}
export function markStory(chat, upTo) {
    if (!chat)
        return;
    const all = marks();
    all[chat] = { at: Math.max(0, Math.floor(upTo) || 0), t: Date.now() };
    const kept = Object.entries(all).sort((a, b) => (b[1]?.t || 0) - (a[1]?.t || 0)).slice(0, MAX_CHATS);
    writeLocal(KEY, Object.fromEntries(kept));
}
export async function storyRange() {
    const chat = chatKey();
    const total = chatLength();
    const mark = Number(marks()[chat]?.at);
    const start = Number.isInteger(mark) && mark <= total ? mark : Math.max(0, total - FIRST);
    const all = readChatFrom(start);
    const { storyWindow } = await import("../prompt/core/lib/assistantSupplement.js?v=0.17.1");
    const messages = storyWindow({ messages: all });
    const first = all[all.length - messages.length];
    return { chat, total, messages, from: first ? first.at + 1 : total, count: messages.length };
}
