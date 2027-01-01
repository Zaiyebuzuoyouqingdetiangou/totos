import { sxT } from "../textTable.js?v=0.81.0";
import { e as getSettings } from "../pack/boot.js?v=0.81.0";
import { l as loadRawWorldBook } from "../pack/idle.js?v=0.81.0";
import { a6 as cardScripts, a7 as isMvuScript } from "../pack/chat.js?v=0.81.0";
const CARD_MARK = sxT("K4fIUYAw5k_WDPw_VZIz3lLv5STRPsio");
const CARD_TITLES = Object.freeze({ init: sxT("Zu1ZNNqO9Utoo1B6sq6tVztyVkSxjicmFT_dNUFni5EllWlg"), values: sxT("LXIhdZ-64dHXn4"), rules: sxT("aCcziPUzb7ifuwVW9a-ONQfQFxIJ2Re4asLUdZL030_yiy"), plain: sxT("vqMUcxPY9-uU-I"), looks: sxT("qhpUDy") });
const REGEX_MARK = sxT("qfljf8J4Cp4");
const BAR_SCRIPT = sxT("NszpYOvvqWALTEdF8RQ");
const MVU_SCRIPT = sxT("bpfoApPYepXo2RSx4AoGUCZS4QzqlK3wdjy");
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789';
const codeIn = script => new RegExp(sxT("Wdy9LfUKxCQBoKS6sqCLVAbyZEP_WOeTvlyid-uLAij_4OQ8"), "").exec(String(script?.findRegex || ''))?.[1] || '';
const isBarRegex = script => String(script?.scriptName || '').startsWith(REGEX_MARK) && (!!codeIn(script) || /UpdateVariable/.test(String(script?.findRegex || '')));
const isBarScript = script => [BAR_SCRIPT, MVU_SCRIPT].includes(script?.name);
const ownsMvu = () => cardScripts().some(script => isMvuScript(script) && !isBarScript(script));
function installedBar(character) {
    const regexes = character?.data?.extensions?.regex_scripts;
    const code = (Array.isArray(regexes) ? regexes : []).filter(isBarRegex).map(codeIn).find(Boolean) || '';
    const script = cardScripts().find(one => one.name === BAR_SCRIPT);
    if (!code && !script)
        return null;
    return { code: code || /"code":"([a-z0-9]{4})"/.exec(script.content)?.[1] || '', look: new RegExp(sxT("TefbJ12E8-vOiVXZZJA_XnNoncLwvHw0-pv"), "").exec(String(script?.content || ''))?.[1] || '', book: String(character?.data?.extensions?.world || '') };
}
function cardCode(character) {
    const had = installedBar(character)?.code;
    if (had)
        return had;
    const taken = new Set(Object.values(getSettings().statusBars).map(record => record?.code));
    for (;;) {
        const code = Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');
        if (!taken.has(code))
            return code;
    }
}
const isPlain = value => !!value && typeof value === 'object' && !Array.isArray(value);
const LOOK_MAX = 60000;
async function recheckCardLook(saved) {
    if (!isPlain(saved?.plan) || !isPlain(saved?.draw))
        return null;
    try {
        const [{ parseCardPlan }, { cleanStatusCss, cleanStatusHtml }] = await Promise.all([import("../pack/chat.js?v=0.81.0").then(n => n.dA), import("../pack/chat.js?v=0.81.0").then(n => n.dB)]);
        const lists = (Array.isArray(saved.plan.lists) ? saved.plan.lists : []).map(list => ({ ...list, start: Object.entries(isPlain(list?.start) ? list.start : {}).map(([name, fields]) => ({ ...(isPlain(fields) ? fields : {}), [sxT("XPG")]: name })) }));
        const plan = parseCardPlan(JSON.stringify({ ...saved.plan, lists, look: saved.plan.looks?.[0], looks: undefined }));
        const text = value => (typeof value === 'string' ? value.slice(0, LOOK_MAX) : '');
        const draw = { css: cleanStatusCss(text(saved.draw.css)), full: cleanStatusHtml(text(saved.draw.full)).html, strip: cleanStatusHtml(text(saved.draw.strip)).html };
        return draw.css && draw.full ? { plan, draw } : null;
    }
    catch {
        return null;
    }
}
async function readCardLook(book) {
    if (!book)
        return null;
    try {
        const data = await loadRawWorldBook(book);
        const entry = Object.values(data?.entries || {}).find(item => item?.comment === `${CARD_MARK}${CARD_TITLES.looks}`);
        return entry ? await recheckCardLook(JSON.parse(entry.content)) : null;
    }
    catch {
        return null;
    }
}
export { BAR_SCRIPT, CARD_MARK, CARD_TITLES, MVU_SCRIPT, REGEX_MARK, cardCode, installedBar, isBarRegex, isBarScript, ownsMvu, readCardLook, recheckCardLook };
