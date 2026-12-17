import { sxT } from "../textTable.js?v=0.49.0";
export const WARDROBE_TITLE = sxT("Cs5_tw");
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
export function carveWardrobe(body) {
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
