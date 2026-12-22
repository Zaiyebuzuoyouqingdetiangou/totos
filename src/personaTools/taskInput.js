import { sxT } from "../textTable.js?v=0.56.0";
import { getSettings } from "../settings.js?v=0.56.0";
import { fieldValue } from "../prompt/sections.js?v=0.56.0";
import { moveModes, slimModes, adaptModes, genderModeFromRecord } from "../prompt/core/lib/personaTasks.js?v=0.56.0";
import { readCardReferences } from "../reference/otherCard.js?v=0.56.0";
import { toContext } from "../relationship/store.js?v=0.56.0";
function base(text, modes) {
    const settings = getSettings();
    return {
        ...settings.modes, ...modes,
        genderMode: genderModeFromRecord(fieldValue(text, sxT("zQub44")), settings.modes.genderMode),
        symbol: '', opening: null, charReferences: [], relationshipContext: {},
    };
}
export async function taskInput(task, text) {
    if (task.kind === 'slim')
        return { input: base(text, slimModes()), dropped: 0 };
    if (task.kind === 'adapt' && !task.cardAvatar)
        return { input: base(text, adaptModes(text, { hasCard: false })), dropped: 0 };
    const reference = await readCardReferences(task.cardAvatar, task.kind === 'adapt' ? { chat: true } : {});
    if (!reference)
        throw new Error(task.kind === 'adapt' ? sxT("Sw9CJtoT3UqHhA8VUwZvh8k9k52eTL3yM4LghVPdbna") : sxT("70fPpqh2ZgJTXpOrQVFCUmMMYIyvKPARux96esCJqDVsJo_XvxAfUy"));
    const input = base(text, task.kind === 'adapt' ? adaptModes(text) : moveModes(text));
    input.charReferences = reference.sources;
    input.relationshipContext = task.relations === 'none' ? {} : toContext(reference.cardKey, reference.sources);
    if (task.kind === 'adapt' && task.opening?.text)
        input.opening = { text: task.opening.text };
    return { input, dropped: reference.dropped };
}
