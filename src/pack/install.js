import { sxT } from "../textTable.js?v=0.68.0";
import { k as loadRegexModule, g as getContext, s as saveHostSettingsNow, a6 as applyStyle, a7 as foldOlder, _ as startStatusBars, a8 as dropStyle } from "./boot.js?v=0.68.0";
import { r as readPersona, y as currentPersonaId, a6 as bindCurrentLorebook, a as writePersonaDescription, a7 as personaAvatarUrl } from "./idle.js?v=0.68.0";
import { a0 as findRegexString, a1 as SCRIPT_COUNT, a2 as writeJson, a3 as styleFile, a4 as statusMvuRoot, a5 as statusMvuValues, a6 as statusMvuRules, a7 as MVU_TITLES, a8 as writeMarkedEntries, a9 as MARK, aa as RULE_TITLE, ab as LOOKS_TITLE, ac as statusRuleText, ad as recordOf, ae as newBookName, af as MOTION, ag as LAYOUT, ah as RULE_VERSION, ai as codeFor, aj as saveRecord, ak as readLooks, al as removeJson, am as dropRecord, an as statusRecords, ao as isOldInstall } from "./chat.js?v=0.68.0";
import { w as writeIntoBook } from "./write.js?v=0.68.0";
import { a as assembleLook, p as pageCss } from "./template.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
import "./panel.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
import "./statusBarClean.js?v=0.68.0";
const uuid = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}-sx`);
async function readScripts() {
    const engine = await loadRegexModule();
    const list = engine?.getScriptsByType && engine.SCRIPT_TYPES ? await engine.getScriptsByType(engine.SCRIPT_TYPES.GLOBAL) : getContext()?.extensionSettings?.regex;
    if (!Array.isArray(list))
        throw new Error(sxT("8OQiUq6XqTwwAHD8fDTuJsbUT-P1I__Dz7XNrnusF5d-tAG3YZVSBDoGj6259REVwqKbFGnUmY2J0EsCsdbUN_otirbLIw"));
    return list;
}
async function writeScripts(list, { save = true } = {}) {
    const engine = await loadRegexModule();
    if (engine?.saveScriptsByType && engine.SCRIPT_TYPES)
        await engine.saveScriptsByType(list, engine.SCRIPT_TYPES.GLOBAL);
    else
        getContext().extensionSettings.regex = list;
    if (save && !await saveHostSettingsNow())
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
    const look = open => assembleLook(draw, { code, look: lookIndex, open, tod, names, style: false, avatar });
    return [
        { ...base, id: ids[0], scriptName: ("" + String(title) + sxT("lmf1Wk5BD-6yl4")), findRegex, replaceString: look(true), markdownOnly: true, promptOnly: false, minDepth: null, maxDepth: 0 },
        { ...base, id: ids[1], scriptName: ("" + String(title) + sxT("lmd1f1l3lfEyl4")), findRegex, replaceString: look(false), markdownOnly: true, promptOnly: false, minDepth: 1, maxDepth: null },
        { ...base, id: ids[2], scriptName: ("" + String(title) + sxT("KthEiRx4ZLIo3xRzrIaigvicy99iGy")), findRegex, replaceString: '', markdownOnly: false, promptOnly: true, minDepth: on ? 4 : null, maxDepth: null },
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
async function putStyle(record, saved) {
    const lookIndex = saved.looks[record.look] ? record.look : saved.looks.findIndex(Boolean);
    const css = pageCss(saved.looks[lookIndex], record.code);
    const stamp = Date.now();
    await writeJson(styleFile(record.code), { v: 1, code: record.code, stamp, css });
    applyStyle(record.code, css, stamp);
    return stamp;
}
const ALWAYS = Object.freeze({ constant: true, position: 4, depth: 1, role: 0, excludeRecursion: true, preventRecursion: true });
async function putEntries(book, record, saved) {
    const root = record.root || statusMvuRoot(record.name);
    const mvu = record.store === 'mvu' ? [statusMvuValues(root), saved && statusMvuRules(saved.plan, root)].map((content, i) => ({ title: MVU_TITLES[i], content, keys: [], fields: { ...ALWAYS, disable: true, order: 902 + i } })) : [];
    await writeIntoBook(book, () => writeMarkedEntries(book, MARK, saved ? [
        { title: RULE_TITLE, content: statusRuleText(saved.plan, record.code), keys: [], fields: { ...ALWAYS, disable: !record.on, order: 900 } },
        ...mvu,
        { title: LOOKS_TITLE, content: JSON.stringify({ v: 1, code: record.code, plan: saved.plan, looks: saved.looks }), keys: [], fields: { constant: false, disable: true, order: 901, excludeRecursion: true, preventRecursion: true } },
    ] : []));
}
function rerenderChat(code) {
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
async function installStatus({ personaId, plan, looks, look = 0, tod = 'story', store }) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    if (!looks.some(Boolean))
        throw new Error(sxT("HBKpM5yH2HIDvTDuGqhPktyuGjnsVtfZ1N_SMlU3"));
    const had = recordOf(personaId);
    const book = persona.lorebook || had?.book || newBookName(persona);
    const record = { code: codeFor(personaId), name: persona.name || '', book, look: looks[look] ? look : looks.findIndex(Boolean), tod: had?.tod || tod, on: true, scripts: had?.scripts || [], rule: RULE_VERSION, layout: LAYOUT, motion: MOTION };
    if ((store || had?.store) === 'mvu')
        Object.assign(record, { store: 'mvu', root: had?.root || statusMvuRoot(persona.name) });
    const saved = { plan, looks };
    await putEntries(book, record, saved);
    if (had?.book && had.book !== book)
        await putEntries(had.book, had, null).catch(error => console.warn(sxT("aCcKvArZc7hxuJ_PRybpdLp_6mnEe9MGSbs6lqee5gBtIy"), error));
    if (!persona.lorebook) {
        if (persona.id === await currentPersonaId())
            await bindCurrentLorebook(book);
        else
            await writePersonaDescription(persona.id, persona.description || '', { lorebook: book });
    }
    record.scripts = await putScripts(record, saved, personaAvatarUrl(persona.id));
    record.style = await putStyle(record, saved);
    await saveRecord(personaId, record);
    startStatusBars();
    rerenderChat(record.code);
    const how = record.store === 'mvu' ? sxT("n_eRKbDo--dpQlGA6rpZ1iMSTvZzTNJs_j_RziHIVm993e9qF1-3UDgGnEXRxKIUjYW9HVLYIfP9rmsByKOs8J1t3OXpFqsOJeFfWi1dVw6UAA-MeUWaVkN_-VabRDPrcUzPs4") : sxT("DksWcsnAC_HBTh1WZKgcq2KRcabnlfPl06IGskdCZTxStbid1ej3Q54qjb2vWqowYg1vACLoaDQ");
    return (sxT("pNRR8bJRhn4") + String(persona.name || sxT("1VeBnUOkVTf")) + sxT("zLvWB5sr4bmfXY2X8aG") + String(book) + sxT("_WCAWUreQcV4DNo3EA0TjJOcAfkB46XsE2NGYt2yRGaPZMCPq0cgZcUP3rI") + String(how));
}
async function update(personaId, change, { rerender = true } = {}) {
    const record = recordOf(personaId);
    if (!record)
        throw new Error(sxT("XhOhp-PGEIoMDAazFkKviVLv5STRPPLo"));
    const saved = await readLooks(record.book);
    if (!saved)
        throw new Error((sxT("4Y-GgqRkhn4") + String(record.book) + sxT("Kxcr4Vrj8QOsAYj3qtJchdMikM-vW7UANwi-md6YyZ0DZPtto8DSzZtzO77vJoLpmKw")));
    const next = { ...record, ...change };
    if ('look' in change && !saved.looks[next.look])
        throw new Error(sxT("prZ2E83mOTz8S1Ei0sPZO4"));
    if ('on' in change || 'rule' in change || 'store' in change)
        await putEntries(record.book, next, saved);
    next.scripts = await putScripts(next, saved, personaAvatarUrl(personaId));
    if ('look' in change || 'layout' in change || 'motion' in change || !next.style)
        next.style = await putStyle(next, saved);
    await saveRecord(personaId, next);
    if (rerender)
        rerenderChat(next.code);
    return next;
}
const switchLook = (personaId, look) => update(personaId, { look });
const setTod = (personaId, tod, { quiet = false } = {}) => update(personaId, { tod: ['story', 'day', 'night'].includes(tod) ? tod : 'story' }, { rerender: !quiet });
async function setStatusStore(personaId, store) {
    const record = recordOf(personaId);
    await update(personaId, store === 'mvu' ? { store: 'mvu', root: record?.root || statusMvuRoot(record?.name) } : { store: 'text' }, { rerender: false });
    startStatusBars();
}
const setStatusOn = (personaId, on) => update(personaId, { on: !!on });
async function removeStatus(personaId) {
    const record = recordOf(personaId);
    if (!record)
        return;
    await putEntries(record.book, record, null);
    await putScripts(record, null);
    await removeJson(styleFile(record.code)).catch(error => console.warn(sxT("khlelIwxLfPHGXe40IBjmOolVsB77fMskttcb5OD"), error));
    dropStyle(record.code);
    await dropRecord(personaId);
    rerenderChat(record.code);
}
async function rebuildStyle(code) {
    const entry = Object.entries(statusRecords()).find(([, record]) => record?.code === code);
    if (!entry)
        return;
    const [personaId, record] = entry;
    const saved = await readLooks(record.book);
    if (!saved)
        return;
    await saveRecord(personaId, { ...record, motion: MOTION, style: await putStyle(record, saved) });
}
async function upgradeOldInstalls() {
    for (const [personaId, record] of Object.entries(statusRecords())) {
        if (!isOldInstall(record))
            continue;
        try {
            if (record.layout !== LAYOUT || record.scripts?.length !== SCRIPT_COUNT) {
                await update(personaId, { layout: LAYOUT, rule: RULE_VERSION, motion: MOTION });
                continue;
            }
            const saved = await readLooks(record.book);
            if (!saved)
                continue;
            const next = { ...record, rule: RULE_VERSION, motion: MOTION };
            if (record.rule !== RULE_VERSION)
                await putEntries(record.book, next, saved);
            if (record.motion !== MOTION)
                next.style = await putStyle(next, saved);
            await saveRecord(personaId, next);
        }
        catch (error) {
            console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error);
        }
    }
}
export { installStatus, putEntries, readScripts, rebuildStyle, removeStatus, rerenderChat, setStatusOn, setStatusStore, setTod, switchLook, upgradeOldInstalls, uuid, writeScripts };
