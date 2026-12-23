import { sxT } from "../textTable.js?v=0.58.2";
import { getSettings, saveSettingsNow } from "../settings.js?v=0.58.2";
import { getContext } from "../host/context.js?v=0.58.2";
import { getJob } from "../generate/job.js?v=0.58.2";
import { fieldValue } from "../prompt/sections.js?v=0.58.2";
import { startPlayAs } from "./start.js?v=0.58.2";
export function linkOf(personaId) {
    const link = getSettings().playAs[personaId];
    return link && typeof link === 'object' && link.book && link.title ? link : null;
}
export const canHide = () => !!getContext()?.eventTypes?.WORLDINFO_ENTRIES_LOADED;
export async function setLink(personaId, link) {
    if (link)
        getSettings().playAs[personaId] = { book: link.book, title: link.title, name: link.name || link.title, hide: link.hide !== false };
    else
        delete getSettings().playAs[personaId];
    await saveSettingsNow();
    startPlayAs();
}
export async function linkAfterWrite(output, personaId) {
    const job = getJob();
    const play = job.output === output ? job.carry?.playAs : null;
    const had = linkOf(personaId);
    if (!play) {
        if (had && fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim() !== had.name)
            await setLink(personaId, null);
        return '';
    }
    if (!play.title || play.title !== play.name) {
        if (had)
            await setLink(personaId, null);
        return '';
    }
    await setLink(personaId, { book: play.book, title: play.title, name: play.name });
    return canHide() ? (sxT("cD97xQVtY1Ack2OZbWqZezdqcjiM_4") + String(play.name) + sxT("ceiGxDkdHT8SUFEwgWAXRxCwnyc024")) : (sxT("5_WMbubBEoYyv_DVj5JCUjD8rUkeWUQIUdXiAKbizklsva8sklGWvICK03I") + String(play.name) + sxT("ximva44gJpW9FW8EX6McG0we9GmcdQ79X2Uq04") + String(play.book) + sxT("zLA9pNvHJ7Yns30LJQa"));
}
