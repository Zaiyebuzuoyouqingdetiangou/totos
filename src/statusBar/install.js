import { sxT } from "../textTable.js?v=0.24.0";
import { getContext, saveHostSettingsNow } from "../host/context.js?v=0.24.0";
import { loadRegexModule } from "../host/stModules.js?v=0.24.0";
import { readPersona, currentPersonaId, bindCurrentLorebook, writePersonaDescription, personaAvatarUrl } from "../host/personas.js?v=0.24.0";
import { writeMarkedEntries } from "../personaWrite/book.js?v=0.24.0";
import { writeIntoBook } from "../personaWrite/write.js?v=0.24.0";
import { newBookName } from "../personaWrite/verse.js?v=0.24.0";
import { statusRuleText } from "../prompt/core/lib/statusBar.js?v=0.24.0";
import { findRegexString } from "./regex.js?v=0.24.0";
import { assembleLook } from "./template.js?v=0.24.0";
import { MARK, RULE_TITLE, LOOKS_TITLE, SCRIPT_COUNT, RULE_VERSION, isOldInstall, recordOf, saveRecord, dropRecord, codeFor, readLooks, statusRecords } from "./store.js?v=0.24.0";
import { startStatusBars, foldOlder } from "./start.js?v=0.24.0";
const uuid = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}-sx`);
export const STYLED_DEPTH = 5;
async function readScripts() {
    const engine = await loadRegexModule();
    const list = engine?.getScriptsByType && engine.SCRIPT_TYPES ? await engine.getScriptsByType(engine.SCRIPT_TYPES.GLOBAL) : getContext()?.extensionSettings?.regex;
    if (!Array.isArray(list))
        throw new Error(sxT("8OQiUq6XqTwwAHD8fDTuJsbUT-P1I__Dz7XNrnusF5d-tAG3YZVSBDoGj6259REVwqKbFGnUmY2J0EsCsdbUN_otirbLIw"));
    return list;
}
async function writeScripts(list) {
    const engine = await loadRegexModule();
    if (engine?.saveScriptsByType && engine.SCRIPT_TYPES)
        await engine.saveScriptsByType(list, engine.SCRIPT_TYPES.GLOBAL);
    else
        getContext().extensionSettings.regex = list;
    if (!await saveHostSettingsNow())
        throw new Error(sxT("eDywyYq5TkwT_1lfka9zfwU9AxaUOWCs61SRP6jOOQpCDoTLZgUT7xpUgeQE6V0YmKw"));
}
function buildScripts(record, saved, avatar) {
    const { code, name, tod, on } = record;
    const lookIndex = saved.looks[record.look] ? record.look : saved.looks.findIndex(Boolean);
    const draw = saved.looks[lookIndex];
    const names = saved.plan.looks.map(item => item.name);
    const findRegex = findRegexString(code, saved.plan);
    const base = { trimStrings: [], placement: [2], disabled: false, runOnEdit: false, substituteRegex: 0 };
    const ids = record.scripts?.length === SCRIPT_COUNT ? record.scripts : Array.from({ length: SCRIPT_COUNT }, uuid);
    const title = (sxT("YusMkZKZMJKAEwbAS3qB64") + String(name || code));
    const look = (open, style = true) => assembleLook(draw, { code, look: lookIndex, open, tod, names, style, avatar });
    return [
        { ...base, id: ids[0], scriptName: ("" + String(title) + sxT("lmf1Wk5BD-6yl4")), findRegex, replaceString: look(true), markdownOnly: true, promptOnly: false, minDepth: null, maxDepth: 0 },
        { ...base, id: ids[1], scriptName: ("" + String(title) + sxT("lmd1f1l3BdRyl4")), findRegex, replaceString: look(false), markdownOnly: true, promptOnly: false, minDepth: 1, maxDepth: STYLED_DEPTH },
        { ...base, id: ids[2], scriptName: ("" + String(title) + sxT("lm-PWFhBlfEyl4")), findRegex, replaceString: look(false, false), markdownOnly: true, promptOnly: false, minDepth: STYLED_DEPTH + 1, maxDepth: null },
        { ...base, id: ids[3], scriptName: ("" + String(title) + sxT("KthEiRx4ZLIo3xRzrIaigvicy99iGy")), findRegex, replaceString: '', markdownOnly: false, promptOnly: true, minDepth: on ? 4 : null, maxDepth: null },
    ];
}
async function putScripts(record, saved, avatar = '') {
    const list = await readScripts();
    const mine = new Set(record.scripts || []);
    const marker = (sxT("RHaz6AmrlvrUGPcTFLB4d8GuFy-kxcEBhAkWqbCb") + String(record.code));
    const others = list.filter(script => !mine.has(script?.id) && !String(script?.findRegex || '').includes(marker));
    const fresh = saved ? buildScripts(record, saved, avatar) : [];
    await writeScripts([...fresh, ...others]);
    return fresh.map(script => script.id);
}
async function putEntries(book, record, saved) {
    await writeIntoBook(book, () => writeMarkedEntries(book, MARK, saved ? [
        { title: RULE_TITLE, content: statusRuleText(saved.plan, record.code), keys: [], fields: { constant: true, disable: !record.on, position: 4, depth: 1, role: 0, order: 900, excludeRecursion: true, preventRecursion: true } },
        { title: LOOKS_TITLE, content: JSON.stringify({ v: 1, code: record.code, plan: saved.plan, looks: saved.looks }), keys: [], fields: { constant: false, disable: true, order: 901, excludeRecursion: true, preventRecursion: true } },
    ] : []));
}
export function rerenderChat(code) {
    const ctx = getContext();
    const pattern = new RegExp((sxT("RHaz6AmrlvrUGPcTFLB4d8GuFy-kxcEBhAkWqbCb") + String(code)), 'i');
    (ctx?.chat || []).forEach((message, id) => {
        if (pattern.test(message?.mes || ''))
            try {
                ctx.updateMessageBlock?.(id, message);
            }
            catch { }
    });
    foldOlder();
}
export async function installStatus({ personaId, plan, looks, look = 0 }) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    if (!looks.some(Boolean))
        throw new Error(sxT("HBKpM5yH2HIDvTDuGqhPktyuGjnsVtfZ1N_SMlU3"));
    const had = recordOf(personaId);
    const book = persona.lorebook || had?.book || newBookName(persona);
    const record = { code: codeFor(personaId), name: persona.name || '', book, look: looks[look] ? look : looks.findIndex(Boolean), tod: had?.tod || 'story', on: true, scripts: had?.scripts || [], rule: RULE_VERSION };
    const saved = { plan, looks };
    await putEntries(book, record, saved);
    if (!persona.lorebook) {
        if (persona.id === await currentPersonaId())
            await bindCurrentLorebook(book);
        else
            await writePersonaDescription(persona.id, persona.description || '', { lorebook: book });
    }
    record.scripts = await putScripts(record, saved, personaAvatarUrl(persona.id));
    await saveRecord(personaId, record);
    startStatusBars();
    rerenderChat(record.code);
    return (sxT("pNRR8bJRhn4") + String(persona.name || sxT("1VeBnUOkVTf")) + sxT("zLvWB5sr4bmfXY2X8aG") + String(book) + sxT("MQOzbYX4hHbiajF-5mTuSNXWPLBkHgTRoepjsP94Z9yybvhT5uw2L90AZBTY15kBxrtd54Vd7ptTLwexF0xEwnY4imipZacDAc5bDTMLTx_Uag8xBUwD_ZeYdNy29rhNQCKPs4"));
}
async function update(personaId, change) {
    const record = recordOf(personaId);
    if (!record)
        throw new Error(sxT("XhOhp-PGEIoMDAazFkKviVLv5STRPPLo"));
    const saved = await readLooks(record.book);
    if (!saved)
        throw new Error((sxT("4Y-GgqRkhn4") + String(record.book) + sxT("Kxcr4Vrj8QOsAYj3qtJchdMikM-vW7UANwi-md6YyZ0DZPtto8DSzZtzO77vJoLpmKw")));
    const next = { ...record, ...change };
    if ('look' in change && !saved.looks[next.look])
        throw new Error(sxT("prZ2E83mOTz8S1Ei0sPZO4"));
    if ('on' in change || 'rule' in change)
        await putEntries(record.book, next, saved);
    next.scripts = await putScripts(next, saved, personaAvatarUrl(personaId));
    await saveRecord(personaId, next);
    rerenderChat(next.code);
    return next;
}
export const switchLook = (personaId, look) => update(personaId, { look });
export const setTod = (personaId, tod) => update(personaId, { tod: ['story', 'day', 'night'].includes(tod) ? tod : 'story' });
export const setStatusOn = (personaId, on) => update(personaId, { on: !!on });
export async function removeStatus(personaId) {
    const record = recordOf(personaId);
    if (!record)
        return;
    await putEntries(record.book, record, null);
    await putScripts(record, null);
    await dropRecord(personaId);
    rerenderChat(record.code);
}
export async function upgradeOldInstalls() {
    for (const [personaId, record] of Object.entries(statusRecords())) {
        if (!isOldInstall(record))
            continue;
        try {
            if (record.scripts?.length !== SCRIPT_COUNT) {
                await update(personaId, { rule: RULE_VERSION });
                continue;
            }
            const saved = await readLooks(record.book);
            if (!saved)
                continue;
            const next = { ...record, rule: RULE_VERSION };
            await putEntries(record.book, next, saved);
            await saveRecord(personaId, next);
        }
        catch (error) {
            console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error);
        }
    }
}
