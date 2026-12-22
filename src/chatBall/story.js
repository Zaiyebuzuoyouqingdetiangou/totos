import { readJsonOr, updateJson, report } from "../storage/files.js?v=0.58.1";
import { oldLocal, dropOldLocal } from "../storage/legacy.js?v=0.58.1";
import { chatKey } from "../host/greetings.js?v=0.58.1";
import { chatLength, readChatFrom } from "../host/chatLog.js?v=0.58.1";
const FILE = 'story';
const OLD_KEY = 'totos_story_marks_v1';
const FIRST = 40;
const MAX_CHATS = 120;
const asMarks = value => (value && typeof value === 'object' && !Array.isArray(value) ? value : {});
const merge = (...lists) => {
    const all = {};
    for (const list of lists)
        for (const [chat, mark] of Object.entries(asMarks(list)))
            if ((mark?.t || 0) >= (all[chat]?.t || 0))
                all[chat] = mark;
    return Object.fromEntries(Object.entries(all).sort((a, b) => (b[1]?.t || 0) - (a[1]?.t || 0)).slice(0, MAX_CHATS));
};
async function marks() {
    const old = oldLocal(OLD_KEY);
    if (!old)
        return asMarks(await readJsonOr(FILE, {}));
    try {
        const all = await updateJson(FILE, current => merge(old, current));
        dropOldLocal(OLD_KEY);
        return asMarks(all);
    }
    catch (error) {
        report(error);
        return asMarks(old);
    }
}
export async function markStory(chat, upTo) {
    if (!chat)
        return;
    await marks();
    try {
        await updateJson(FILE, current => merge(current, { [chat]: { at: Math.max(0, Math.floor(upTo) || 0), t: Date.now() } }));
    }
    catch (error) {
        report(error);
    }
}
export async function storyRange() {
    const chat = chatKey();
    const total = chatLength();
    const mark = Number((await marks())[chat]?.at);
    const start = Number.isInteger(mark) && mark <= total ? mark : Math.max(0, total - FIRST);
    const all = readChatFrom(start);
    const { storyWindow } = await import("../prompt/core/lib/assistantSupplement.js?v=0.58.1");
    const messages = storyWindow({ messages: all });
    const count = messages.length;
    const rest = all.length - count;
    const last = count ? all[count - 1].at : total - 1;
    return { chat, total, messages, from: count ? all[0].at + 1 : total, to: last + 1, count, rest, upTo: rest ? last + 1 : total };
}
