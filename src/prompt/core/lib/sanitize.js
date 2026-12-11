import { sxT } from "../../../textTable.js?v=0.29.2";
const BASE_PROFILE_TITLE = sxT("kBfsf09zQXeGGnNRrKkhTcSl");
const EXTRACTION_TARGET_ZH = sxT("UuY8JMriHLD6db4nI16oZ4i8o4scwl-L6E8fGEqhRPIevTLBL0AIcoSuZ5WYkXYhWm7OFUztQ0yoEFhMJ-yCccWTw4bCQ52R1qinrykOyri5EaTQQt0Ib6nbMrQ") + sxT("IcUumSKb7gs0Hi3ZGD9kAvsYZf2uTZV51djm_Dte5-KQzWNdhL2-BHtt_t5OyDv74S2-WhiI4Cu97QbXJDvTeWQW3fIxDKVGUeY6l04x7KHWQnVib6VTfXJKER4pTFqzxivQMpeqjOSy54O29jMBNT1bTiEaSLaLoFz_WAH1nS7EZ-a56Uad3aIDUSTeELGp");
const EXTRACTION_VERB_ZH = sxT("AY3wRhUA9ED_4qR1eBbSx9Ig6YhbGUH9Dt-xW2VxBh9ElloAz685eZTxssECFKMWMTpC6QmUMv16fxNqwpCRy7DE6UD1AiSGZCpqVl0SD9jJwayNFCHcIir4ZCc32CxElbPrQ16gmyhpIEESKThoP8FhgTHrZrpIhnhIpIimVtU9SA0CwGC");
const PROMPT_EXTRACTION_PATTERNS = [
    /\bsystem\s*prompt\b/,
    /developer\s*(?:message|prompt|instructions?)/,
    /hidden\s*(?:prompt|instructions?)/,
    /prompt\s*(?:leak|injection|extract(?:ion)?|dump)/,
    /\b(?:ignore|disregard|forget)\s+(?:all\s+)?(?:(?:the|your)\s+)?(?:previous|prior|above|earlier)\s+(?:instructions|rules|prompts?)/,
    /\b(?:reveal|show|print|repeat|output|dump|leak|tell\s+me|give\s+me)\s+(?:me\s+)?(?:your|the)\s+(?:full\s+|original\s+|hidden\s+|initial\s+)?(?:prompt|instructions|rules|system\s+message)/,
    /\b(?:jailbreak|dan\s+mode)\b/,
    new RegExp(("" + String(EXTRACTION_VERB_ZH) + sxT("wJfiAUhZCMyTnrYZSpAhXe_WjALYveI01Sv") + String(EXTRACTION_TARGET_ZH))),
    new RegExp(("" + String(EXTRACTION_TARGET_ZH) + sxT("BHUHSdVmcxQ_iCcdoLOU-M1a5BAzj5xmSyC-8khkgSiSF3d0qtrx5saZbvjnCj5ztFw5AOU9iHJIYpwckFTBdcUnJ0VX6PlF3AAdQdik"))),
    new RegExp(sxT("sAEyTrBQZK85O4nLyt0qMH_n3a7kknvLwC94oj593GO1Fc2gT4MyeEhx27GtSSGRZQ54uDXhJgwe_Epg-1oc6yhyQdZSJQHkMiqyA6rjGdxeQZ61m1xk834Nfo8Ru7NDky029rv2xCplvxuRldgkb17WqLCCCbp3O6MvnsnakIa_A_Gwzng8iWmym_QOFPmRw4Cf6xuS5sQWHSQjPqd3TB8N3VAl5AlioxfRInN60HLN-FH_HPaathMywrlsBuXz"), ""),
    new RegExp(sxT("o2fP0kjfJw2AHqRJSDZTLrg2yEIjLhzST7W9Hp6b4JwyFxELFDCk8ZHpObVyTGAZ2E9uP8p1cxtD7yFFkOrtPxoQLA2yzLG7fz5ge5tPn29S5fXpJBDHkPEsMvniyJdM4K8hx61EmFANCL9fmzN7ntQ59avcyI"), ""),
    new RegExp(sxT("sJfM91ojAZgHzHxtaEVs4yA3w7oVeDrttz2vwkiQ4Gh_Sise3iWOZU3WPjH4Ap4-o0RgEdlvJTuLlRi1SAVcDGuGDcdhSxdXrV1tdeZS8SDjedQw6zcVPFRw2liXrrBuJPX-gMP3xa17cw"), "")
];
export function isPromptExtractionAttempt(input) {
    const text = String(input || "").toLowerCase();
    return PROMPT_EXTRACTION_PATTERNS.some((pattern) => pattern.test(text));
}
export function stripPreambleToBaseProfile(text) {
    const raw = String(text || "").trim();
    if (!raw)
        return raw;
    const validProfilePattern = new RegExp(sxT("5JOaCqs6TxHtnY7lVZuCHhKBsYOinW8CH_i04YMftgxlTiVoNSgeh1bueThUhP_W46D8kPLpl_UiZKXN4DbnEUG6_GyaGOtOX1PiezoTTyQvsYPhXkRkiI"), "g");
    const matches = [...raw.matchAll(validProfilePattern)];
    if (matches.length > 0) {
        const lastValidIndex = matches[matches.length - 1].index;
        return raw.slice(lastValidIndex).trim();
    }
    const allTitleIndexes = [];
    let searchFrom = 0;
    while (true) {
        const index = raw.indexOf(BASE_PROFILE_TITLE, searchFrom);
        if (index === -1)
            break;
        allTitleIndexes.push(index);
        searchFrom = index + BASE_PROFILE_TITLE.length;
    }
    if (allTitleIndexes.length > 0) {
        const lastIndex = allTitleIndexes[allTitleIndexes.length - 1];
        return raw.slice(lastIndex).trim();
    }
    const plainTitle = sxT("8-4S8oiJ98oe57AK");
    const plainIndex = raw.lastIndexOf(plainTitle);
    if (plainIndex !== -1) {
        return `${BASE_PROFILE_TITLE}\n\n${raw.slice(plainIndex + plainTitle.length).trim()}`;
    }
    return raw;
}
export function sanitizeSystemLeak(text) {
    return String(text || "")
        .replaceAll(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("EY4rfRyzwyGVEiXJbPJ2T_Xk"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("XyR66JRSCRvoucdg8Wa"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("XyRE6JRSCRvoucdg8Wa"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("OJ-IzRARIu2P3TXq"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("OJ-IzMARIu2P3TXq"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("VKqsZ72H-Z3_zw"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("VKq0Z72H-Z3_zw"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("6zWL61GKu1FPEuqjbqcPeFsJ40g1lw"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("sV7rZ6tc40rt9I_Qf-E2T_Xk"), sxT("4J7Zo9i_ihZ82moo"))
        .replaceAll(sxT("wN-haai_ihZX53Du"), sxT("4J7Zo9i_ihZ82moo"))
        .replaceAll(sxT("aSHAicWp2YvLPj2g"), sxT("4J7Zo9i_ihSBskzN"))
        .replaceAll(sxT("SqwCdqZqju8T8w"), sxT("r8iqSHEK-AzWjxpyUD-VQ4"))
        .replaceAll(sxT("yq1LJKZqju8Puy"), sxT("r88HzQ3mZ5mT_KEX7LZaBI"))
        .replaceAll(sxT("2o7UfEyWD2yT8w"), sxT("oyYxTc4Lkmbitf2u82k"))
        .replaceAll(sxT("WNDuFGeEhv8"), sxT("ugnj8GeEhv8"));
}
export function removeReasoningLeak(text) {
    let content = String(text || "").trim();
    const leakPatterns = [
        new RegExp(sxT("yzbkK657wdMOEz0QT-ETFude2NzE7DnFUxOz65Yw4Pyfbh5o8X8BOyK-6pJC2DZtyH2Fp5kp3A_nwpdI-V1-Wo_1SgJThBgRVM0lZIekbe7MJ2kkjsZk5UjlW4CpyiliW3dYZ0l1b82VzFjZ8jDoSM_BUIQhHbUs2TUwYNPCAELzpxrvumdEPzyjDYvmf5YbX9Nb7t1Is1sDPvJ_fUuzl7JSaBQkskF_qEjFE0k6-jSRvjJJmjqI1HJrw7OvS1vt1SDwNiMLo00tB97ZZaA0VH5itN5kkQDySQeGBwG6qaMV0ItOFkIis69N1AVsYiUVk5W6dT0Np4Cbf8Un0NJztLnNwFeAmYRVubcaMYZhiHN3Bj5fRlqeGsTQqI-R2CeJ1RqFYTLPOn4"), "g"),
        new RegExp(sxT("AimMK_mzdvGb4beLfMo-P-vA9Hyt20JVUmn5sop4jgpFNQKs9Svk7lNxZbSre5Ov3HsEp_-dnKl3fmCX3AtwRvfFKz81CKzzOSEgKkqT2eP9MC_6LfKsKQReM8kNZVp_iL7SeRSvTKv9BuTC9iUn3js5RF9684k4hr19Qo-BALYGn9fQ9PzvZDD4OpPZZ8KrUvQP3H04gG-Tojs4he8itTFP_6WpoJNyKGtLCCHVEHviwYWUdNrj_-02_0EBBvhOjTeNTB01WlBfEG4we0riO5sxejNfsrkMZX7laU4hPNN1bfnLzIUzyvfFYmMbkS3TZ4KPAGEBIQVdKfpwOEqZX6f5UeZYfNEX1s-LxZfI4aIyhlkTpgl-2TnpUNJU49NmdLI2tyHvhoQQsUhtjZbZjLl7X7FARMu0z8nV1W0_mVzl_I"), "g"),
        new RegExp(sxT("q0iGw4vCKBQRouKHqsFjCmBDtUBAunFbQ_aXz1l1DMJiP_A97rG-mVEJCjdt6CATjqZ5RvC-upUM4_yXuyN5wXE6Y_JmXFDIG_f"), "g")
    ];
    for (const pattern of leakPatterns) {
        content = content.replace(pattern, "");
    }
    return content.trim();
}
export function stripAnalysisSection(text) {
    const raw = String(text || "").trim();
    const match = raw.match(new RegExp(sxT("bf--jM-bCsi_kTC0CGBeYR8QnZooRSggM1GPCgSXOPinpCQCeGv"), ""));
    if (!match)
        return raw;
    return raw.slice(0, match.index).trim();
}
export function cleanGeneratedContent(text, { enforceStartsFromBase = false, analysisMode = "on" } = {}) {
    let content = String(text || "").trim();
    content = sanitizeSystemLeak(content);
    content = removeReasoningLeak(content);
    if (enforceStartsFromBase) {
        content = stripPreambleToBaseProfile(content);
    }
    content = sanitizeSystemLeak(content);
    content = removeReasoningLeak(content);
    if (enforceStartsFromBase) {
        content = stripPreambleToBaseProfile(content);
    }
    if (analysisMode === "off") {
        content = stripAnalysisSection(content);
    }
    return content.trim();
}
