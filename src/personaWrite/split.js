import { sxT } from "../textTable.js?v=0.50.0";
import { splitSections, fieldValue } from "../prompt/sections.js?v=0.50.0";
import { sectionKeys } from "./keys.js?v=0.50.0";
import { VERSE_TITLE, cleanVerse, unfoldVerse } from "./verse.js?v=0.50.0";
import { AVATAR_TITLE } from "../prompt/core/lib/avatarPrompt.js?v=0.50.0";
import { WARDROBE_TITLE, carveWardrobe } from "./wardrobe.js?v=0.50.0";
export const CORE_TITLES = Object.freeze([sxT("ZNY99OjuNfI"), sxT("4N2v-RKn42y"), sxT("zQuTBI")]);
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
export const personaName = text => fieldValue(text, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40);
export function planWrite(output, { skip = [] } = {}) {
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
export function planSlim(description, { skip = [] } = {}) {
    const leaves = section => !!section.title && !!section.body && !CORE_TITLES.includes(section.title) && !SKIP_TITLES.includes(section.title);
    const avoid = [...skip, personaName(description)];
    const sections = withWardrobe(splitSections(description));
    const rest = sections.filter(leaves).map(section => ({ ...section, keys: sectionKeys(section.title, section.body, { skip: avoid }) }));
    const keep = sections.filter(section => !leaves(section));
    const keepText = keep.map(section => (section.title ? (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body)).trim() : section.body)).filter(Boolean).join('\n\n').trim();
    return { rest, keepText, canSplit: rest.length > 0 && keep.some(section => CORE_TITLES.includes(section.title)) };
}
