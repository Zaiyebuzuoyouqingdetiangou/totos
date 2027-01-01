import { sxT } from "../textTable.js?v=0.80.1";
import { a8 as refreshWorldList, w as worldBookNames, e as errorText, a9 as createPersona, aa as assignGroup, ab as switchPersona, C as lockPersonaToChat, r as readPersona, X as currentPersona, a as writePersonaDescription, y as currentPersonaId, a0 as renamePersona, z as personaById } from "./idle.js?v=0.80.1";
import { a3 as once, U as updateJson, aA as readJson, W as report, aB as freeBookName, aC as writeSectionsToBook, d as currentCharacter, aD as rememberVerse, X as chatKey, _ as snapPersona, ap as newBookName, aE as setSectionsEnabled, aF as removeSections } from "./chat.js?v=0.80.1";
import { n as speakerNames } from "./ball.js?v=0.80.1";
import { linkCard } from "./personaLinks.js?v=0.80.1";
import { A as isPanelOpen, B as watchPanel } from "./panel.js?v=0.80.1";
import { planWrite, personaName } from "./split.js?v=0.80.1";
import { e as getSettings, f as saveSettings } from "./boot.js?v=0.80.1";
const NAME = 'backups';
const MAX_BACKUPS = 3;
const MAX_CHARS = 60000;
const clean = list => (Array.isArray(list) ? list.filter(item => item && typeof item.id === 'string') : []);
const newest = list => list.sort((a, b) => (Number(b.at) || 0) - (Number(a.at) || 0)).slice(0, MAX_BACKUPS);
const leftover = () => clean(getSettings().backups);
const moveOld = once(async () => {
    const settings = getSettings();
    if (!Array.isArray(settings.backups))
        return;
    const old = leftover();
    if (old.length) {
        await updateJson(NAME, current => {
            const byId = new Map();
            for (const item of [...old, ...clean(current)]) {
                const before = byId.get(item.id);
                if (!before || (Number(item.at) || 0) >= (Number(before.at) || 0))
                    byId.set(item.id, item);
            }
            return newest([...byId.values()]);
        });
        if (!clean(await readJson(NAME)).length)
            return;
    }
    delete settings.backups;
    saveSettings();
});
async function list() {
    await moveOld();
    try {
        const saved = clean(await readJson(NAME));
        return saved.length ? saved : leftover();
    }
    catch (error) {
        report(error);
        return leftover();
    }
}
async function addBackup({ id, name, description }, extra = {}) {
    if (!String(description || '').trim())
        return false;
    await moveOld();
    const entry = { id, name, description: String(description).slice(0, MAX_CHARS), at: Date.now(), ...extra };
    try {
        await updateJson(NAME, current => [entry, ...clean(current).filter(item => item.id !== id)].slice(0, MAX_BACKUPS));
        return true;
    }
    catch (error) {
        report(error);
        return false;
    }
}
async function noteBackup(id, extra) {
    await moveOld();
    try {
        await updateJson(NAME, current => {
            const saved = clean(current);
            const backup = saved.find(item => item.id === id);
            if (!backup)
                return undefined;
            Object.assign(backup, extra);
            return saved;
        });
    }
    catch (error) {
        report(error);
    }
}
async function backupFor(id) {
    return (await list()).find(item => item.id === id) || null;
}
async function dropBackup(id) {
    await moveOld();
    try {
        await updateJson(NAME, current => {
            const saved = clean(current);
            const kept = saved.filter(item => item.id !== id);
            if (kept.length === saved.length)
                return undefined;
            return kept.length ? kept : null;
        });
    }
    catch (error) {
        report(error);
    }
}
let listTimer = 0;
function refreshWorldListLater(bookName) {
    const run = () => {
        clearTimeout(listTimer);
        listTimer = setTimeout(() => { refreshWorldList(bookName); }, 2500);
    };
    if (!isPanelOpen()) {
        run();
        return;
    }
    const stop = watchPanel(open => {
        if (!open) {
            stop();
            run();
        }
    });
}
async function writeIntoBook(bookName, write) {
    const listed = worldBookNames().includes(bookName);
    const result = await write();
    if (!listed)
        refreshWorldListLater(bookName);
    return result;
}
async function playAfter(output, personaId) {
    try {
        return await (await import("./chat.js?v=0.80.1").then(n => n.dG)).linkAfterWrite(output, personaId);
    }
    catch {
        return '';
    }
}
async function avatarAfter(output, personaId, isNew) {
    try {
        const { afterWrite } = await import("./apply2.js?v=0.80.1");
        return await afterWrite({ output, personaId, isNew });
    }
    catch {
        return '';
    }
}
async function linkAfter(personaId, linkTo) {
    if (!linkTo?.avatar)
        return '';
    try {
        const { taken } = await linkCard(personaId, linkTo.avatar);
        const from = [...new Set(taken.map(item => item.from).filter(Boolean))];
        return (sxT("pYxLGMP5qxw4qw") + String(linkTo.name) + sxT("zLzWECQM5JYQN5NkZW7") + String(from.length ? (sxT("uMEcJwBsYsBWkEiV") + String(from.map(name => (sxT("XOk") + String(name) + sxT("Xqk"))).join('')) + sxT("pNItMPpnijU")) : ''));
    }
    catch (error) {
        return (sxT("uMERLnFRYsAoK3ZK") + String(linkTo.name) + sxT("HQDTEmUH") + String(errorText(error)) + sxT("Tz7"));
    }
}
async function writePersona({ output, target, mode, switchTo, card = false, lockChat = '', personaId = '', group = '', linkTo = null, keepBook = false, rename = false, made = null }) {
    const wantsSplit = mode === 'split';
    const plan = planWrite(output, wantsSplit ? { skip: speakerNames() } : {});
    const split = wantsSplit && plan.core.length > 0 && plan.rest.length > 0;
    const description = split ? plan.coreText : plan.fullText;
    if (!description.trim())
        throw new Error(sxT("8vXbjyM985KpY--PX_fYOpz1qVf"));
    if (target === 'new') {
        const name = plan.name || sxT("76I2E_Fc");
        let book = '';
        if (split) {
            book = freeBookName(name, plan.verse);
            await writeIntoBook(book, () => writeSectionsToBook(book, plan.rest));
        }
        const groupName = group || (card || getSettings().reference.enabled ? String((await currentCharacter())?.name || '').trim() : '');
        const id = await createPersona({ name, description, lorebook: book, onReady: newId => {
                if (groupName)
                    assignGroup(newId, groupName);
            } });
        rememberVerse(id, plan.verse);
        if (made)
            Object.assign(made, { id, name });
        const switched = switchTo ? await switchPersona(id) : false;
        const locked = switched && lockChat && lockChat === chatKey() ? await lockPersonaToChat() : false;
        const linked = await linkAfter(id, linkTo);
        const face = `${await avatarAfter(output, id, true)}${await playAfter(output, id)}`;
        return (sxT("Itjyap25oNtCPjZK") + String(name) + sxT("Xqk") + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + String(switched ? sxT("zNKuNK9g777TsRjTjW9") : '') + String(locked ? sxT("1bvDkU5Il1VNv6wLGfOTRyt6RR4") : '') + String(linked) + String(face) + sxT("4Kk"));
    }
    const persona = target === 'persona' ? await readPersona(personaId) : await currentPersona();
    if (!persona)
        throw new Error(target === 'persona' ? sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5") : sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    await snapPersona(persona.id, sxT("MSxqdvOkVTf"), { force: true });
    let book = '';
    if (split) {
        book = persona.lorebook || newBookName({ ...persona, name: persona.name || plan.name }, plan.verse);
        await writeIntoBook(book, () => writeSectionsToBook(book, plan.rest));
    }
    await addBackup(persona);
    await writePersonaDescription(persona.id, description, { lorebook: book });
    rememberVerse(persona.id, plan.verse);
    let retired = 0;
    if (!split && !keepBook && persona.lorebook) {
        try {
            const uids = await setSectionsEnabled(persona.lorebook, false);
            retired = uids.length;
            if (retired)
                await noteBackup(persona.id, { retired: { book: persona.lorebook, uids } });
        }
        catch {
            retired = -1;
        }
    }
    const renamedFrom = target === 'current' || rename ? await followName(persona, plan.name) : '';
    const linked = await linkAfter(persona.id, linkTo);
    const where = persona.id === await currentPersonaId() ? sxT("OiHndUOkVTf") : sxT("ei94Dw");
    const old = retired > 0 ? (sxT("pYw3GgAu-AC4qw") + String(persona.lorebook) + sxT("zLA9pB7mrjmGTjSZxlG") + String(retired) + sxT("27dKhfVDRd99w4")) : retired < 0 ? (sxT("pYw3GgAu-AC4qw") + String(persona.lorebook) + sxT("_WCAWDFDn5m_DTs1sUT7QcsSDRKuHeGWcaxhmC_t1aJzp3-72mFsUumKPyf")) : '';
    const renamed = renamedFrom ? (sxT("pYw_dsMyrAC4qw") + String(renamedFrom) + sxT("plfNWo5tlAC4qw") + String(plan.name) + sxT("Xqk")) : '';
    const face = `${await avatarAfter(output, persona.id, false)}${await playAfter(output, persona.id)}`;
    return (sxT("a_4OSXTr") + String(where) + sxT("XOk") + String(renamedFrom ? plan.name : persona.name) + sxT("Xqk") + String(renamed) + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + String(old) + String(linked) + String(face) + sxT("4Kk"));
}
async function followName(persona, name) {
    const before = personaName(persona.description);
    if (!name || !before || name === before || persona.name !== before)
        return '';
    try {
        if (!await renamePersona(persona.id, name))
            return '';
    }
    catch {
        return '';
    }
    await noteBackup(persona.id, { renamedFrom: before });
    return before;
}
async function undoInfo() {
    const persona = await currentPersona();
    const backup = persona ? await backupFor(persona.id) : null;
    return backup ? { persona, backup } : null;
}
async function undoWriteOf(personaId) {
    const backup = await backupFor(personaId);
    const persona = personaById(personaId);
    if (!backup || !persona)
        throw new Error(sxT("8vXbjyM985K7smX4X_dtxE60qVf"));
    await snapPersona(personaId, sxT("fnrS-_6gq57"));
    await writePersonaDescription(personaId, backup.description);
    if (backup.retired)
        try {
            await setSectionsEnabled(backup.retired.book, true, backup.retired.uids);
        }
        catch { }
    if (backup.added)
        try {
            await removeSections(backup.added.book, backup.added.titles);
        }
        catch { }
    let renamedBack = false;
    if (backup.renamedFrom)
        try {
            renamedBack = await renamePersona(personaId, backup.renamedFrom);
        }
        catch { }
    await dropBackup(personaId);
    return (sxT("a_4TDjg9") + String(renamedBack ? backup.renamedFrom : persona.name) + sxT("sUaIgZrb9WU") + String(renamedBack ? sxT("Yu0rZwNA") : '') + sxT("C8OIq4") + String(backup.added ? sxT("zJ7bV4") : sxT("WHhh4y")) + sxT("nO0V0IMXWdQBqw"));
}
async function undoLastWrite() {
    const info = await undoInfo();
    if (!info)
        throw new Error(sxT("8vXbjyM985K7smX4X_dtxE60qVf"));
    return undoWriteOf(info.persona.id);
}
const write = Object.freeze(Object.defineProperty({
    __proto__: null,
    refreshWorldListLater,
    undoInfo,
    undoLastWrite,
    undoWriteOf,
    writeIntoBook,
    writePersona
}, Symbol.toStringTag, { value: 'Module' }));
export { undoInfo as a, backupFor as b, undoLastWrite as c, writePersona as d, addBackup as e, write as f, refreshWorldListLater as r, undoWriteOf as u, writeIntoBook as w };
