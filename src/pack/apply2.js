import { sxT } from "../textTable.js?v=0.64.0";
import { p as personaById } from "./idle.js?v=0.64.0";
import { j as errorText } from "./chat.js?v=0.64.0";
import { keyOf, readRecord, writtenTo, saveRecord } from "./store.js?v=0.64.0";
import { setPersonaAvatar } from "./persona.js?v=0.64.0";
import "./boot.js?v=0.64.0";
import "./backends.js?v=0.64.0";
const exists = id => !!personaById(id);
const imageOf = record => record.image?.path || record.image?.dataUrl || '';
async function useAvatar(output) {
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
async function useAvatarOn(key, personaId) {
    const record = await readRecord(key);
    if (!imageOf(record))
        throw new Error(sxT("sDo7V9qeTVU-Hri-wT_CvuDl"));
    if (!exists(personaId))
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    await setPersonaAvatar(personaId, imageOf(record));
    await saveRecord(key, { ...record, chosen: false, personaId });
    return (sxT("XOk") + String(personaById(personaId)?.name || sxT("1VeBnUOkVTf")) + sxT("1tK8KFAdouNTPQZmaRNdoiK0qVf"));
}
async function afterWrite({ output, personaId, isNew }) {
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
export { afterWrite, useAvatar, useAvatarOn };
