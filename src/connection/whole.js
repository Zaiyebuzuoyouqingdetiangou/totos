import { sxT } from "../textTable.js?v=0.52.0";
import { sendReply } from "./send.js?v=0.52.0";
import { finishKind } from "./replyCheck.js?v=0.52.0";
import { replyCut, joinReply } from "../prompt/core/lib/looseJson.js?v=0.52.0";
import { CONTINUE_NUDGE } from "../prompt/core/lib/assistantParse.js?v=0.52.0";
const ROUNDS = 2;
export async function sendWhole(options) {
    const { signal, onText } = options;
    const first = await sendReply(options);
    let text = first.text;
    let why = finishKind(first.finish);
    for (let round = 0; round < ROUNDS && replyCut(text) && !signal?.aborted; round += 1) {
        const so = text;
        let more;
        try {
            more = await sendReply({
                ...options,
                history: [{ role: 'assistant', content: so }, { role: 'system', content: CONTINUE_NUDGE }],
                onText: part => onText?.(so + part),
            });
        }
        catch (error) {
            if (signal?.aborted)
                throw error;
            why = error.reason === 'blocked' ? 'blocked' : error.reason === 'thinking' ? 'length' : why;
            break;
        }
        why = finishKind(more.finish);
        const joined = joinReply(so, more.text);
        if (joined.length <= so.length)
            break;
        text = joined;
    }
    return { text, why: replyCut(text) ? why : '' };
}
export const WHY_CUT = Object.freeze({ length: sxT("PYFpZYTs25utkWKiiLz5BI"), blocked: sxT("a-2ghM9j6ucd536AEWdKC5r2Za9nRI") });
export function cutSuffix(why) {
    const reason = WHY_CUT[why] ? (sxT("T67") + String(WHY_CUT[why]) + sxT("Tz7")) : '';
    return why === 'blocked' ? reason : ("" + String(reason) + sxT("VPQlJMwkTP5eAm8GSnYvQxo3JI6OFA4MS6hp_ynHaEX2IjwnY1ViGjj8jqsYA4"));
}
