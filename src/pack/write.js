import { sxT } from "../textTable.js?v=0.67.2";
import { t as fieldValue, q as splitSections, a2 as refreshWorldList, w as worldBookNames, e as errorText, a3 as createPersona, a4 as assignGroup, a5 as switchPersona, C as lockPersonaToChat, r as readPersona, Q as currentPersona, a as writePersonaDescription, y as currentPersonaId, Z as renamePersona, z as personaById } from "./idle.js?v=0.67.2";
import { ap as VERSE_TITLE, aq as unfoldVerse, ar as cleanVerse, W as once, F as updateJson, as as readJson, H as report, at as freeBookName, au as writeSectionsToBook, d as currentCharacter, av as rememberVerse, I as chatKey, R as snapPersona, ae as newBookName, aw as setSectionsEnabled, ax as removeSections } from "./chat.js?v=0.67.2";
import { n as sectionKeys, o as speakerNames } from "./ball.js?v=0.67.2";
import { linkCard } from "./personaLinks.js?v=0.67.2";
import { y as isPanelOpen, z as watchPanel } from "./panel.js?v=0.67.2";
import { A as AVATAR_TITLE } from "./avatarPrompt.js?v=0.67.2";
import { e as getSettings, f as saveSettings } from "./boot.js?v=0.67.2";
const WARDROBE_TITLE = sxT("Cs5_tw");
const CLOTHING = new RegExp(sxT("xYMAXe0k2eDVwus4mU_kQ2-EIAKTyBLf3ZHzyImtdM13l0xFybCEG9PK4XtozIe6lWX22QK1Rukd4taBbp0unieyFLj3rVfK6j2eIxqZ_x7wiV9GH2QfWa4T1LMkvGdK-TO-IXjYKBBOuStUq1Mktw"), "");
const OTHER = new RegExp(sxT("jb29gE_IoHXKQVq3mWq6XsQOdg8jM1sETYuNKKRaKepAG0OULyprLKFZ2pu9id8QLy1aZxWC_b4VHMXgbirjmYoiOYKnQGWE71BbHAqD4J0osCPD9H2Va-b_oC_Wd7TWIwn1kafuwwxo2xYqMSpXxoOMSVP8DlkZeQ7SLtiTTDnINEKBKWIrxjdi8uWO25MH9wD0J3KoL-sM8Lq1PuXkFKInZl64B8NSlCYgS1nREoljZCWJdnB5oF8wBXLWPlzmIgubzBANx_o7lV2Y_hSRwylrjUvDxI9KZGDYp6ias8TEOV2IcUPat37tmLE8oXV0Ww_6UmzS1z2lbuaCvorN5FFKh0Xbx4"), "");
const HASHES = /^ {0,3}(#{1,6})[ \t]*(.+?)[ \t]*#*[ \t]*$/;
const BOLD = new RegExp(sxT("fsJRE1n8ts76vlFlVzOvPV2F3hitKH3EOIPsZiS_UdztLEUzenrwQ60hsQa6kfjPdQRxs_5YrJXP_zZfGzoC2aeZc_nFwrfkHW9zjj10C_kwS_MOQ8JFM8T-c3Gt9-dlFCAM3_jlh0bQtif34ut4OTMwldFYTZtDvlUG7F6LqDZANTrPZjZDTExq7-7XtSPQir2sBAppKZQQkbiCk6eVDiDO1Xzax-weJ4zyBJZ3aw0Knzi660_cncW8iLm"), "");
const PLAIN = new RegExp(sxT("NgYD2dKdqODDw1X6pf8Shl78HgbbQI3aWb4tuJVJKRLRhtqs874uneB050QEyWsnDbAbDMI9Wv-1x9EhWmEWKBwQmcAa_WsMxprwhwhtQzTt_XXq4qwSry5VJUjv9JqTFmiC9rv9UA0V2xquNgp83_SyeVo_xX_oUfVNE4"), "");
const tidy = label => label.replace(/\*\*/g, '').replace(new RegExp(sxT("xcLmDLUsAS4"), "g"), '').replace(new RegExp(sxT("JFPGOPkzyi23RVC-11M664"), ""), '').trim();
function labelOf(line) {
    let match = line.match(HASHES);
    if (match)
        return { label: tidy(match[2]), level: match[1].length };
    match = line.match(BOLD);
    if (match && (match[3] || match[4] || !match[5].trim()))
        return { label: tidy(match[2]), level: match[1] ? 8 : 7 };
    match = line.match(PLAIN);
    if (match)
        return { label: tidy(match[1]), level: 7 };
    return null;
}
const squeeze = lines => lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
function carveWardrobe(body) {
    const keep = [];
    const wardrobe = [];
    let start = 0;
    for (const line of String(body || '').replace(/\r\n?/g, '\n').split('\n')) {
        const found = labelOf(line);
        if (found) {
            if (CLOTHING.test(found.label))
                start = start ? Math.min(start, found.level) : found.level;
            else if (start && (found.level < start || OTHER.test(found.label)))
                start = 0;
        }
        (start ? wardrobe : keep).push(line);
    }
    const text = squeeze(wardrobe);
    if (text.split('\n').length < 2 && !new RegExp(sxT("0Bf5xlvzhwGBEiPJlg8A8h2g"), "").test(text))
        return { keep: String(body || '').trim(), wardrobe: '' };
    return { keep: squeeze(keep), wardrobe: text };
}
const CORE_TITLES = Object.freeze([sxT("ZNY99OjuNfI"), sxT("4N2v-RKn42y"), sxT("zQuTBI")]);
const SKIP_TITLES = Object.freeze([sxT("OSjCgpD5UfC"), VERSE_TITLE, AVATAR_TITLE]);
function withWardrobe(sections) {
    const out = [];
    for (const section of sections) {
        if (section.title !== sxT("4N2v-RKn42y")) {
            out.push(section);
            continue;
        }
        const { keep, wardrobe } = carveWardrobe(section.body);
        out.push(wardrobe ? { ...section, body: keep } : section);
        if (wardrobe)
            out.push({ title: WARDROBE_TITLE, body: wardrobe });
    }
    return out;
}
function joinSections(sections) {
    return sections.map(section => (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body))).join('\n\n').trim();
}
const personaName = text => fieldValue(text, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40);
function planWrite(output, { skip = [] } = {}) {
    const name = personaName(output);
    const avoid = [...skip, name];
    const all = splitSections(unfoldVerse(output));
    const verse = cleanVerse(all.find(section => section.title === VERSE_TITLE && section.body)?.body);
    const whole = all.filter(section => section.title && section.body && !SKIP_TITLES.includes(section.title));
    const sections = withWardrobe(whole);
    const core = sections.filter(section => CORE_TITLES.includes(section.title));
    const rest = sections.filter(section => !CORE_TITLES.includes(section.title))
        .map(section => ({ ...section, keys: sectionKeys(section.title, section.body, { skip: avoid }) }));
    return {
        name,
        verse,
        core,
        rest,
        fullText: joinSections(whole) || String(output || '').trim(),
        coreText: joinSections(core),
    };
}
function planSlim(description, { skip = [] } = {}) {
    const leaves = section => !!section.title && !!section.body && !CORE_TITLES.includes(section.title) && !SKIP_TITLES.includes(section.title);
    const avoid = [...skip, personaName(description)];
    const sections = withWardrobe(splitSections(description));
    const rest = sections.filter(leaves).map(section => ({ ...section, keys: sectionKeys(section.title, section.body, { skip: avoid }) }));
    const keep = sections.filter(section => !leaves(section));
    const keepText = keep.map(section => (section.title ? (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body)).trim() : section.body)).filter(Boolean).join('\n\n').trim();
    return { rest, keepText, canSplit: rest.length > 0 && keep.some(section => CORE_TITLES.includes(section.title)) };
}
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
        return await (await import("./chat.js?v=0.67.2").then(n => n.dd)).linkAfterWrite(output, personaId);
    }
    catch {
        return '';
    }
}
async function avatarAfter(output, personaId, isNew) {
    try {
        const { afterWrite } = await import("./apply2.js?v=0.67.2");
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
async function writePersona({ output, target, mode, switchTo, card = false, lockChat = '', personaId = '', group = '', linkTo = null, keepBook = false, made = null }) {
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
    const renamedFrom = target === 'current' ? await followName(persona, plan.name) : '';
    const linked = await linkAfter(persona.id, linkTo);
    const where = persona.id === await currentPersonaId() ? sxT("OiHndUOkVTf") : sxT("ei94Dw");
    const old = retired > 0 ? (sxT("pYw3GgAu-AC4qw") + String(persona.lorebook) + sxT("zLA9pB7mrjmGTjSZxlG") + String(retired) + sxT("27dKhfVDRd99w4")) : retired < 0 ? (sxT("pYw3GgAu-AC4qw") + String(persona.lorebook) + sxT("_WCAWDFDn5m_DTs1sUT7QcsSDRKuHeGWcaxhmC_t1aJzp3-72mFsUumKPyf")) : '';
    const rename = renamedFrom ? (sxT("pYw_dsMyrAC4qw") + String(renamedFrom) + sxT("plfNWo5tlAC4qw") + String(plan.name) + sxT("Xqk")) : '';
    const face = `${await avatarAfter(output, persona.id, false)}${await playAfter(output, persona.id)}`;
    return (sxT("a_4OSXTr") + String(where) + sxT("XOk") + String(renamedFrom ? plan.name : persona.name) + sxT("Xqk") + String(rename) + String(split ? (sxT("sIHodT6pwe4") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("Xqk")) : '') + String(old) + String(linked) + String(face) + sxT("4Kk"));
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
export { undoLastWrite as a, writePersona as b, planSlim as c, backupFor as d, addBackup as e, undoWriteOf as f, write as g, planWrite as p, refreshWorldListLater as r, undoInfo as u, writeIntoBook as w };
