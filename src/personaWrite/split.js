import { sxT } from "../textTable.js?v=0.17.0";
import { splitSections, fieldValue } from "../prompt/sections.js?v=0.17.0";
export const CORE_TITLES = Object.freeze([sxT("ZNY99OjuNfI"), sxT("4N2v-RKn42y"), sxT("zQuTBI")]);
const SKIP_TITLES = Object.freeze([sxT("OSjCgpD5UfC")]);
const TRIGGERS = Object.freeze({
    [sxT("E2DdtdamvPzC7hWocOI")]: [sxT("Hdr_V727"), sxT("jsIr4w"), sxT("Eeg144"), sxT("EnVNX4"), sxT("Vt9k4w"), sxT("nhK2yy"), sxT("hPNJTy")],
    [sxT("xp4LihrQpAv")]: [sxT("6h2cBI"), sxT("sig8Tw"), sxT("Ss18P4"), sxT("zYZ8Tw"), sxT("70uDX4"), sxT("PZA8Tw"), sxT("KG29P4"), sxT("4kblY4"), sxT("sZ3LKy"), sxT("6h17m4")],
    [sxT("LgL_nZrQpAv")]: [sxT("EHHWPw"), sxT("si3xQw"), sxT("cZJs4w"), sxT("PZvjP4"), sxT("70cqzw"), sxT("lDu9P4"), sxT("6Hh2DI"), sxT("5hGjP4"), sxT("XtNKvy")],
    [sxT("HY-Rcyjg06y")]: [sxT("nhy7P4"), sxT("tJb1Bw"), sxT("tJavP4"), sxT("VGyvP4"), sxT("sQqj4w"), sxT("Gi09v4"), sxT("bZiRXw"), sxT("yZkPTy"), sxT("8YJrYI")],
    [sxT("TJORWbEChcU")]: [sxT("MZNCBw"), sxT("LQuAQ4"), sxT("XQJZvI"), sxT("7Yvjyy"), sxT("rhljv4"), sxT("lHbrP4"), sxT("mYIL44"), sxT("uD5Xt4"), sxT("Gi3kTw")],
    [sxT("6zv2B_amTsJhrsBG8Wa")]: [sxT("XtNrAy"), sxT("xSMOvI"), sxT("lNWSTy"), sxT("nhK2yy"), sxT("uZBbzw"), sxT("QnlXTy"), sxT("7YAx2y"), sxT("EGNsX4")],
    [sxT("NQy4nKsp3Bk")]: [sxT("LQL7zw"), sxT("0kHOvI"), sxT("eFnXS3DX"), sxT("zLnt4w"), sxT("tZpK4I"), sxT("yHoGX4"), sxT("lPLzfvSEz5U")],
    [sxT("HviaGM537Mq9-w")]: [sxT("fYG"), sxT("A9y"), sxT("JS7"), sxT("bDGJP4"), sxT("oZ24Bw"), sxT("t8Yh4y"), sxT("G0L_Ky"), sxT("CL4"), sxT("nh1FXw")],
    [sxT("3SlkiTnn2NQ9SFqX")]: [sxT("CS3OvI"), sxT("Hd7ISy0h"), sxT("_GNmP4"), sxT("o8smP4"), sxT("CnX144"), sxT("ShJLKy"), sxT("wdSUkzTF")],
    [sxT("qnchcr3nV6k")]: [sxT("Ee0yqI"), sxT("rh-hzw"), sxT("NGt04w"), sxT("4klqKy"), sxT("wQanNw"), sxT("YQi3zw")],
});
function joinSections(sections) {
    return sections.map(section => (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body))).join('\n\n').trim();
}
export function planWrite(output) {
    const sections = splitSections(output).filter(section => section.title && section.body && !SKIP_TITLES.includes(section.title));
    const core = sections.filter(section => CORE_TITLES.includes(section.title));
    const rest = sections.filter(section => !CORE_TITLES.includes(section.title))
        .map(section => ({ ...section, keys: TRIGGERS[section.title] || [section.title] }));
    return {
        name: fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40),
        core,
        rest,
        fullText: joinSections(sections) || String(output || '').trim(),
        coreText: joinSections(core),
    };
}
export function planSlim(description) {
    const leaves = section => !!section.title && !!section.body && !CORE_TITLES.includes(section.title) && !SKIP_TITLES.includes(section.title);
    const sections = splitSections(description);
    const rest = sections.filter(leaves).map(section => ({ ...section, keys: TRIGGERS[section.title] || [section.title] }));
    const keep = sections.filter(section => !leaves(section));
    const keepText = keep.map(section => (section.title ? (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body)).trim() : section.body)).filter(Boolean).join('\n\n').trim();
    return { rest, keepText, canSplit: rest.length > 0 && keep.some(section => CORE_TITLES.includes(section.title)) };
}
