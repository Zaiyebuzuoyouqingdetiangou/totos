import { getContext } from "./context.js?v=0.29.0";
import { cleanGreeting } from "./greetings.js?v=0.29.0";
export function chatLength() {
    const chat = getContext()?.chat;
    return Array.isArray(chat) ? chat.length : 0;
}
export function readChatFrom(from = 0) {
    const chat = getContext()?.chat;
    if (!Array.isArray(chat))
        return [];
    const list = [];
    for (let at = Math.max(0, Math.floor(from) || 0); at < chat.length; at += 1) {
        const message = chat[at];
        if (!message || message.is_system)
            continue;
        const text = cleanGreeting(typeof message.mes === 'string' ? message.mes : '');
        if (!text)
            continue;
        list.push({ at, who: message.is_user ? 'user' : 'char', name: String(message.name || '').trim(), text });
    }
    return list;
}
