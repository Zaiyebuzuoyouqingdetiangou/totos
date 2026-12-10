import { avatarSectionOf, parseAvatarPrompt } from "../prompt/core/lib/avatarPrompt.js?v=0.26.0";
const HAN = /\p{Script=Han}/u;
export function promptOf(output) {
    const body = avatarSectionOf(output);
    if (!body)
        return null;
    const parsed = parseAvatarPrompt(body, 'nai5-natural');
    if (!parsed.tags && parsed.nl && !HAN.test(parsed.nl))
        return { nl: '', tags: parseAvatarPrompt(body, 'nai45-tags').tags };
    return parsed.nl || parsed.tags ? parsed : null;
}
