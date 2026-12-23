import { sxT } from "../textTable.js?v=0.58.2";
import { getContext } from "../host/context.js?v=0.58.2";
import { loadRegexModule, loadScriptModule } from "../host/stModules.js?v=0.58.2";
import { currentCharacter, currentCardAvatar, openCharacter } from "../host/characters.js?v=0.58.2";
import { loadRawWorldBook, refreshWorldList, worldBookNames } from "../host/worldInfo.js?v=0.58.2";
import { tavernHelper, canAddScripts } from "../host/tavernHelper.js?v=0.58.2";
import { writeMarkedEntries } from "../personaWrite/book.js?v=0.58.2";
import { cardInitText, cardRulesText, cardValuesText, cardStart } from "../prompt/core/lib/cardBar.js?v=0.58.2";
import { cardFindSource } from "./block.js?v=0.58.2";
import { assembleCard, cardPageCss } from "./look.js?v=0.58.2";
import { cardScript, cardScriptData } from "./script.js?v=0.58.2";
import { CARD_MARK, CARD_TITLES, REGEX_MARK, BAR_SCRIPT, MVU_SCRIPT, isBarRegex, isBarScript, ownsMvu, cardCode, installedBar } from "./store.js?v=0.58.2";
const MVU_IMPORT = "import 'https://testingcf.jsdelivr.net/gh/MagicalAstrogy/MagVarUpdate/artifact/bundle.js';";
const uuid = () => (globalThis.crypto?.randomUUID?.() || `${Date.now().toString(16)}-${Math.random().toString(16).slice(2, 10)}-cb`);
const ALWAYS = Object.freeze({ constant: true, position: 4, depth: 1, role: 0, excludeRecursion: true, preventRecursion: true });
export function cardBlocked() {
    if (!tavernHelper())
        return sxT("3nNoW--ptrNEA_nt_ferK9DmG5zMAMoJCYMJIVkHZ_i8wPZfjT8yenCNjhKCzsCMUORzXkcAmjGCll_hLe77JvFI9xldu4d1oR5BEOUZEa9");
    if (!canAddScripts())
        return sxT("yp4z-XbksQIYcZDwkVkSziLYkaOhE3cw-zJSZwzOUwADLkeg3yST9nxTJ7fcfx3pFrcZspSPaDQ");
    return '';
}
async function bookFor(character, name) {
    const book = String(character.data?.extensions?.world || '').trim();
    if (book) {
        const data = await loadRawWorldBook(book);
        if (!data)
            throw new Error((sxT("s0wrZoRuklxLIUolB4vjY_Bl") + String(book) + sxT("RXVzSpqdl0ClxhcAfBeLmyaq6MgLBMjmt6-6HtJPWicc_yAzkSj29-wr9ov9cGyufj9ZLJx9grkKCI")));
        const tagged = Object.values(data.entries || {}).some(entry => !String(entry?.comment || '').startsWith(CARD_MARK) && /\[mvu_(?:update|plot)\]/i.test(String(entry?.comment || '')));
        return { book, made: false, tagged };
    }
    if (character.data?.character_book?.entries?.length)
        throw new Error(sxT("fjEsW16JVEjOD1lXOkXaZJl9bKAYqKkBgej8BH02DbaIWOltkfzwNENvmq6Kjqmbhs6BsDp7i-pbOYKKHtOnricZp6bmg5kTZVUTN603VPXZXcvfpDXDJWJOzFHYV1QeJq39f3xJ33cjMxYw"));
    const names = worldBookNames();
    const base = ("" + String(name) + sxT("Gcao0VELhCI")).replace(/[\\/:*?"<>|]/g, '');
    let fresh = base;
    for (let n = 2; names.includes(fresh); n += 1)
        fresh = `${base} ${n}`;
    return { book: fresh, made: true, tagged: false };
}
async function bind(book) {
    const ctx = getContext();
    if (typeof ctx.writeExtensionField !== 'function')
        throw new Error(sxT("3QI1IUqR-hgFwukHTAvVcJWdd10NB6c-bvG2JA5Krdr61oVNgutMNLORmlg3mawjJI4FVp7mxwkre-67ykqr7hmSrsNxqAftObhvvqYZ60Wjqw"));
    await refreshWorldList(book);
    await ctx.writeExtensionField(ctx.characterId, 'world', book);
    const field = document.getElementById('character_world');
    if (field)
        field.value = book;
    document.getElementById('world_button')?.classList.toggle('world_set', !!book);
}
const scoped = async () => {
    const engine = await loadRegexModule();
    if (!engine?.getScriptsByType || !engine.saveScriptsByType || !engine.SCRIPT_TYPES)
        throw new Error(sxT("zSJCtHaCeIQvnvMkB2pGBALu1kxokNhSTIMCvxjVP2-YsSqtL4024GyCBq7fh_y4Fpa7xRrPMhzS47NvmpQjcnxGvN0A8GHF1tmfjI"));
    return { engine, list: [...await engine.getScriptsByType(engine.SCRIPT_TYPES.SCOPED, { allowedOnly: false }) || []] };
};
function regexes({ code, plan, draw }) {
    const base = { trimStrings: [], placement: [2], disabled: false, runOnEdit: false, substituteRegex: 0, minDepth: null, maxDepth: null, replaceString: '' };
    const show = { ...base, markdownOnly: true, promptOnly: false };
    const send = { ...base, markdownOnly: false, promptOnly: true };
    const source = `/${cardFindSource(code, plan)}/gi`;
    const look = open => assembleCard(draw, { code, plan, open });
    return [
        { ...show, scriptName: ("" + String(REGEX_MARK) + sxT("WSA1DmF3NS1pkYONplirPw")), findRegex: source, replaceString: look(true), maxDepth: 0 },
        { ...show, scriptName: ("" + String(REGEX_MARK) + sxT("WSA1DmF3NSKpD4pR8aSrPw")), findRegex: source, replaceString: look(false), minDepth: 1 },
        { ...send, scriptName: ("" + String(REGEX_MARK) + sxT("6J99m9J3RyncdyBNHwIo8iig")), findRegex: (sxT("7Fsdd1CzFe1rRZt6prRB64") + String(code) + sxT("RYlIqeq36vslGz52K0Bwdi5Rjy-lx8EBEkK_JCGb") + String(code) + ">/gi") },
        { ...show, scriptName: ("" + String(REGEX_MARK) + sxT("p8QENHqHYv3BRy3RDjZXXw")), findRegex: '/\\s*<UpdateVariable>[\\s\\S]*?(?:<\\/UpdateVariable>|$)/gi' },
        { ...send, scriptName: ("" + String(REGEX_MARK) + sxT("scUxQOAOzF6lcpA8LfplisfGx7f")), findRegex: '/\\s*(?:<UpdateVariable>[\\s\\S]*?(?:<\\/UpdateVariable>|$)|<StatusPlaceHolderImpl\\s*\\/>)/gi' },
    ].map(script => ({ id: uuid(), ...script }));
}
export const cardRunning = code => !!globalThis.totos_card_bars?.[code];
async function waitRunning(code, ms) {
    for (const end = Date.now() + ms; Date.now() < end;) {
        if (cardRunning(code))
            return true;
        await new Promise(resolve => setTimeout(resolve, 250));
    }
    return cardRunning(code);
}
async function reopen(avatar) {
    const script = await loadScriptModule();
    if (typeof script?.closeCurrentChat !== 'function' || !await script.closeCurrentChat())
        return false;
    await openCharacter(avatar);
    return true;
}
export async function installCardBar({ avatar, name, plan, draw, leave }) {
    const blocked = cardBlocked();
    if (blocked)
        throw new Error(blocked);
    if (currentCardAvatar() !== avatar)
        throw new Error((sxT("vCxBGRXz4UC4qw") + String(name) + sxT("SO1Ia1wk1ydd987flaVKS5w7S_HmWTcWSBvx5yd9bBAM9tcb1dD3CgSY_yDYA4")));
    if ((await loadScriptModule())?.is_send_press)
        throw new Error(sxT("7IyB-UXCxk7hR2uherx63SGMBkSrHa44HB9A04"));
    const character = await currentCharacter();
    const { engine, list } = await scoped();
    const { book, made, tagged } = await bookFor(character, name);
    const code = cardCode(character);
    const own = ownsMvu();
    const rules = own && !tagged ? CARD_TITLES.plain : CARD_TITLES.rules;
    await writeMarkedEntries(book, CARD_MARK, [
        { title: CARD_TITLES.init, content: cardInitText(plan), keys: [], fields: { constant: true, disable: true, order: 910, excludeRecursion: true, preventRecursion: true } },
        { title: CARD_TITLES.values, content: cardValuesText(plan), keys: [], fields: { ...ALWAYS, order: 911 } },
        { title: rules, content: cardRulesText(plan), keys: [], fields: { ...ALWAYS, order: 912 } },
        { title: CARD_TITLES.looks, content: JSON.stringify({ v: 1, code, plan, draw }), keys: [], fields: { constant: false, disable: true, order: 913, excludeRecursion: true, preventRecursion: true } },
    ]);
    if (made)
        await bind(book);
    const others = list.filter(script => !isBarRegex(script));
    const allowed = engine.isScopedScriptsAllowed?.(character) !== false;
    await engine.saveScriptsByType([...others, ...regexes({ code, plan, draw })], engine.SCRIPT_TYPES.SCOPED);
    if (!allowed && !others.length)
        engine.allowScopedScripts?.(character);
    const regexOff = !allowed && others.length > 0;
    const button = { enabled: true, buttons: [] };
    const mvu = own ? [] : [{ type: 'script', enabled: true, name: MVU_SCRIPT, id: uuid(), content: MVU_IMPORT, info: sxT("Lg6N5aKshP0tS4SOfzio5ZFcf5_dhvqBMYjJCr2nXW_L7mu3xqpltDY5"), button, data: {} }];
    const data = cardScriptData({ code, plan, css: cardPageCss(draw, code), init: `${CARD_MARK}${CARD_TITLES.init}`, start: cardStart(plan) });
    const bar = { type: 'script', enabled: true, name: BAR_SCRIPT, id: uuid(), content: cardScript(data, plan.looks[0].name), info: sxT("FlOT6uGua8twfeIh4YOFMb598zfZOgwAqE62k0galCOFW4QsMXBgCWNEbf_YA4"), button, data: {} };
    await tavernHelper().updateScriptTreesWith(trees => [...trees.filter(script => !isBarScript(script)), ...mvu, bar], { type: 'character' });
    const where = (sxT("WAdGx14dRXUSKRSAOkUvFbF3I70M_4") + String(book) + sxT("q56ZA0ReQPi1tJq2IWTfugpsGrEE_RaOXe5iuAT9KN4fRy") + String(mvu.length ? sxT("zS0aP4") : sxT("7S0aP4")) + sxT("-KBujUvcumdIqc1FC33Joyfsm_76K5GzxTv4Sx1m2CpivokG"));
    if (regexOff)
        return { text: (sxT("JXbxz3g9") + String(name) + sxT("XJtJePFtb9bFex-qjr1LWsQSPjuvn7VjdmvtZqJa6_o9Ewnkhx8c6VAMBJmkVOgN36QeZbtW_llHAS6usTYJ70pXK5OwC0RTNHGZcVOTexeES4j3pjbFI7D1GNLZZpDI") + String(where)), left: false };
    if (await waitRunning(code, 4000))
        return { text: (sxT("JXbxz3g9") + String(name) + sxT("ceie6Urq8yzS5IKQwWgr636gA3oF_4") + String(where)), left: false };
    leave?.();
    const asked = await reopen(avatar).catch(() => false);
    return { text: (sxT("JXbxz3g9") + String(name) + sxT("HQmBEjc9") + String(asked ? sxT("UYLqLgZ4fJbvuij2uGYID_vk64GGxe7da7etIGRJHs-FNtAIm8rWRu1cbfljhDSDJXnhQVUS1hJUjlxAwPw") : '') + sxT("zzEaTKJA_Ub4ek41Wzpp6IWXOfY9HynbTuGKlX3VRf6xCxvxyuHe1YWYb6L3RjMeOim-p4")), left: true };
}
async function cleanChat(code, updates) {
    const ctx = getContext();
    const old = new RegExp((sxT("Jrzh6CrSNKALTEdFDgG") + String(code) + sxT("cnVxt-_VrziJmlgT_id_ZqJkgFU0EgfMi4sSe4") + String(code) + ">" + String(updates ? '|\\s*<UpdateVariable>[\\s\\S]*?(?:</UpdateVariable>|$)|\\s*<StatusPlaceHolderImpl\\s*/>' : '')), 'gi');
    let touched = false;
    for (const message of ctx?.chat || []) {
        const strip = text => { const next = String(text).replace(old, ''); touched ||= next !== text; return next; };
        if (typeof message?.mes === 'string')
            message.mes = strip(message.mes);
        if (Array.isArray(message?.swipes))
            message.swipes = message.swipes.map(text => (typeof text === 'string' ? strip(text) : text));
    }
    if (touched)
        await ctx.saveChat?.();
    await ctx?.reloadCurrentChat?.();
}
export async function removeCardBar(avatar) {
    if (currentCardAvatar() !== avatar)
        throw new Error(sxT("DZvXj5UyZt9FXd6kwgcZP0l2cyDs6ctAiwRnoK8cxslhgySKF1MfUy"));
    if ((await loadScriptModule())?.is_send_press)
        throw new Error(sxT("STwEgpUBYp8bEGsH3p11yRBSC3GPrWmc-n1DJgU3"));
    const installed = installedBar(await currentCharacter());
    if (!installed)
        return;
    const ownMvu = ownsMvu();
    await tavernHelper()?.updateScriptTreesWith?.(trees => trees.filter(script => !isBarScript(script)), { type: 'character' });
    const { engine, list } = await scoped();
    await engine.saveScriptsByType(list.filter(script => !isBarRegex(script)), engine.SCRIPT_TYPES.SCOPED);
    const data = await loadRawWorldBook(installed.book).catch(() => null);
    const mine = data ? Object.values(data.entries).filter(entry => String(entry?.comment || '').startsWith(CARD_MARK)).length : 0;
    if (mine) {
        await writeMarkedEntries(installed.book, CARD_MARK, []);
        if (mine === Object.keys(data.entries).length && new RegExp(sxT("Epm_bNYliYZFmOlTgedmZPbkKFUWEdOOb07ne4"), "").test(installed.book))
            await bind('');
    }
    if (installed.code)
        await cleanChat(installed.code, !ownMvu);
}
