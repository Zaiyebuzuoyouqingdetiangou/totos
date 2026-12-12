import { sxT } from "../textTable.js?v=0.38.0";
import { personaById } from "../host/personas.js?v=0.38.0";
import { errorText } from "../shared/text.js?v=0.38.0";
import { readRecord, saveRecord, keyOf, writtenTo } from "./store.js?v=0.38.0";
import { setPersonaAvatar } from "./persona.js?v=0.38.0";
const exists = id => !!personaById(id);
const imageOf = record => record.image?.path || record.image?.dataUrl || '';
export async function targetOf(output) {
    const record = await readRecord(keyOf(output));
    return writtenTo(record, output, exists);
}
export async function useAvatar(output) {
    const key = keyOf(output);
    const record = await readRecord(key);
    if (!imageOf(record))
        throw new Error(sxT("sDo7V9qeTVU-Hri-wT_CvuDl"));
    const personaId = writtenTo(record, output, exists);
    if (!personaId) {
        await saveRecord(key, { ...record, chosen: true });
        return sxT("bNuKxx841yf5xjwjFJYt_iP78yu0OgMmAF3_a1vTrdtiHWlw6yrfgk6hdIsYA4");
    }
    return useAvatarOn(key, personaId);
}
export async function useAvatarOn(key, personaId) {
    const record = await readRecord(key);
    if (!imageOf(record))
        throw new Error(sxT("sDo7V9qeTVU-Hri-wT_CvuDl"));
    if (!exists(personaId))
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    await setPersonaAvatar(personaId, imageOf(record));
    await saveRecord(key, { ...record, chosen: false, personaId });
    return (sxT("XOk") + String(personaById(personaId)?.name || sxT("1VeBnUOkVTf")) + sxT("1tK8KFAdouNTPQZmaRNdoiK0qVf"));
}
export async function afterWrite({ output, personaId, isNew }) {
    const key = keyOf(output);
    const record = await readRecord(key);
    if (!record.chosen || !imageOf(record)) {
        if (record.personaId !== personaId)
            await saveRecord(key, { ...record, personaId });
        return '';
    }
    try {
        await setPersonaAvatar(personaId, imageOf(record), { backup: !isNew });
        await saveRecord(key, { ...record, chosen: false, personaId });
        return sxT("DvOrU8xDrU7Jz7wXBNL23HSguH8zprcE");
    }
    catch (error) {
        await saveRecord(key, { ...record, personaId });
        return (sxT("vNyCYTweFgUTsFTX6ka") + String(errorText(error)) + sxT("Tz7"));
    }
}
