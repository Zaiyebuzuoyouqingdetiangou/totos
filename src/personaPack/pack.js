import { sxT } from "../textTable.js?v=0.58.2";
import { readPersona, personaById } from "../host/personas.js?v=0.58.2";
import { loadRawWorldBook } from "../host/worldInfo.js?v=0.58.2";
import { avatarDataUrl } from "../host/avatarImage.js?v=0.58.2";
import { loadUtilsModule } from "../host/stModules.js?v=0.58.2";
import { VERSION } from "../version.js?v=0.58.2";
import { MARK, recordOf, readLooks } from "../statusBar/store.js?v=0.58.2";
import { linkOf } from "../playAs/link.js?v=0.58.2";
import { KIND, FORMAT, safeName } from "./format.js?v=0.58.2";
const KEEP_UNDER = 1200 * 1024;
const isStatus = entry => String(entry?.comment || '').startsWith(MARK);
async function rawBook(name) {
    const data = name ? await loadRawWorldBook(name) : null;
    return data ? Object.values(data.entries).filter(entry => entry && typeof entry === 'object') : [];
}
async function statusOf(personaId) {
    const record = recordOf(personaId);
    if (!record?.on)
        return null;
    const saved = await readLooks(record.book);
    const index = saved?.looks[record.look] ? record.look : saved?.looks.findIndex(Boolean) ?? -1;
    return index < 0 ? null : { name: saved.plan.looks[index]?.name || '', plan: { ...saved.plan, looks: [saved.plan.looks[index]] }, draw: saved.looks[index], tod: record.tod };
}
export async function packParts(personaId) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("o0mq1Rc-jQ-t2BiYKYPd4X-A7KTSDA3w0naAuDM7m9PsJo_XvxAfUy"));
    const count = (await rawBook(persona.lorebook)).filter(entry => !isStatus(entry)).length;
    return { persona, book: count ? { name: persona.lorebook, count } : null, status: (await statusOf(personaId))?.name || '' };
}
export async function makePack(personaId, { avatar = true, book = true, status = true } = {}) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("o0mq1Rc-jQ-t2BiYKYPd4X-A7KTSDA3w0naAuDM7m9PsJo_XvxAfUy"));
    const item = { name: persona.name || sxT("WEHjZbW4"), title: persona.title, description: persona.description, place: personaById(personaId)?.place };
    if (avatar)
        item.avatar = await avatarDataUrl(personaId, { side: 1200, quality: 0.92, keepUnder: KEEP_UNDER });
    if (book && persona.lorebook) {
        const entries = (await rawBook(persona.lorebook)).filter(entry => !isStatus(entry));
        if (entries.length)
            item.book = { name: persona.lorebook, data: { entries: Object.fromEntries(entries.map(entry => [entry.uid, entry])) } };
    }
    const bar = status ? await statusOf(personaId) : null;
    if (bar)
        item.status = { plan: bar.plan, draw: bar.draw, tod: bar.tod };
    const play = linkOf(personaId);
    if (play)
        item.play = { book: play.book, title: play.title, name: play.name };
    return JSON.stringify({ kind: KIND, v: FORMAT, from: VERSION, personas: [item] });
}
export const packFileName = name => (sxT("dOAY0Gl3JXQRzw") + String(safeName(name, sxT("WEHjZbW4"))) + ".json");
export async function savePack(content, fileName) {
    const utils = await loadUtilsModule();
    if (typeof utils?.download === 'function') {
        const result = await utils.download(content, fileName, 'application/json');
        return result?.delivered !== false;
    }
    const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
    const link = Object.assign(document.createElement('a'), { href: url, download: fileName });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return true;
}
