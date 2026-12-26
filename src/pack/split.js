import { sxT } from "../textTable.js?v=0.68.0";
import { t as fieldValue, q as splitSections } from "./idle.js?v=0.68.0";
import { o as sectionKeys } from "./ball.js?v=0.68.0";
import { aw as VERSE_TITLE, ax as unfoldVerse, ay as cleanVerse } from "./chat.js?v=0.68.0";
import { A as AVATAR_TITLE } from "./avatarPrompt.js?v=0.68.0";
import "./boot.js?v=0.68.0";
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
export { CORE_TITLES, personaName, planSlim, planWrite };
