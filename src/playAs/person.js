import { sxT } from "../textTable.js?v=0.58.3";
import { cleanName } from "../relationship/people.js?v=0.58.3";
import { genderModeFromRecord } from "../prompt/core/lib/personaTasks.js?v=0.58.3";
function partOf(text, name) {
    if (!name)
        return text;
    const line = [...text.matchAll(/(?:^|\n)([^\n]*)/g)].find(match => match[1].replace(new RegExp(sxT("eOu8sMmkjYveeGMrmJ79I_cLqtyU5ntgYhFVL-C9FEulc5zbHWg-9UzI-LI"), ""), '').replace(new RegExp(sxT("ItOcCPN6wXGy5iK1LuXOI8REYz2JPy_uM_J-xGDuNPx3TiYosS09h1Ou1TiihrTW46Vbm4BpN_EkZ_0xbxrZE_5Wg8yaGaFOuxsHezuTiwtEsAC9OGIAiI"), "i"), '').startsWith(name));
    const at = line ? line.index : text.indexOf(name);
    return at > 0 ? text.slice(at) : text;
}
const LABEL = names => new RegExp((sxT("6BYWPJMvEl9oecBHcnMjomK0a5Jj1qHtNN4SmeEXIQEpm_vcBqsIKBYosc1mv-PlgmwsBLSADVL7iZdVOScwTNcb4OEFn4h-") + String(names) + sxT("ql--LMTBljFUbKXgws3uHRmjOZVr8p1Id1RQyTf6926q83Ck0O4bCmZawyOSQsb0RVWbRaFkodpGxz1c-PUJqlNIArsHPZrJuCcwRoMeYREdmGi-nNRcM4L-")), 'i');
const SEX = LABEL(sxT("AcF-hhMYrvzkL1hZmnArXdDWRAltv-I02ev"));
const AGE = LABEL(sxT("1df508q3CpERV-X2sM5NVB1RgjaN76KBQAk8qOIb"));
export function guessGender(text, name = '') {
    const part = partOf(String(text || ''), name).replace(/\bfemale\b/gi, sxT("CgC")).replace(/\bmale\b/gi, sxT("z3f"));
    const said = part.match(SEX)?.[1] || '';
    if (new RegExp(sxT("0e1HKJxdDZNCcjYrHAV2r3KNcqQ"), "").test(said))
        return genderModeFromRecord(said);
    const head = part.slice(0, 1200);
    const she = (head.match(new RegExp(sxT("BCxmtFXdzkDpmb0hPdlGZTMkVhIOHYrOdXIbUI"), "g")) || []).length;
    const he = (head.match(new RegExp(sxT("VQ0QiX8z478czyxWLyLCNt8QE9mf9xd4-mAtJvcsfgqwdy"), "g")) || []).length;
    if (she >= 2 && she >= he * 2)
        return 'female';
    if (he >= 2 && he >= she * 2)
        return 'male';
    return '';
}
const TEENS = { [sxT("4L4")]: 1, [sxT("ML4")]: 2, [sxT("Ts4")]: 3, [sxT("DgI")]: 4, [sxT("3L4")]: 5, [sxT("hPU")]: 6, [sxT("404")]: 7, [sxT("igU")]: 8, [sxT("ls4")]: 9 };
function yearsOf(said) {
    const digits = said.match(/\d{1,4}/);
    if (digits)
        return Number(digits[0]);
    const [, tens = '', one = ''] = said.match(new RegExp(sxT("VZonKadoJYl3hkrJJsJV1DC3hDXnPVUyU1uyAxzH2qZaKxDwu_O3wWs0z8Jb4hGsdl93HOsIqptYLcHkRBdaXJTlgOTYFPDOf-CyWw28yroeEBToCU6KM3Tkbln9VGc5IfOfN4"), "")) || [];
    if (!tens && !one)
        return NaN;
    return (tens ? (tens.length > 1 ? TEENS[tens[0]] : 1) * 10 : 0) + (TEENS[one] || 0);
}
export function fitsToPlay(text, name = '') {
    const part = partOf(String(text || ''), name);
    const said = part.match(AGE)?.[1] ?? part.slice(0, 80).match(new RegExp(sxT("BCYGaQ3PA7qbjy2Ao9EjfFiOQ3l9EJIF-Kl_Du4_M58fNHmeyUD1r-MSUbC6_gtTYwpqMbdb6HWK6vrRf9Og0-iRI3uN5NyvYqtHLSIrR28j7Mud8gRMne19i2T8S8ZTG1B3za11"), ""))?.[1];
    const years = said === undefined ? NaN : yearsOf(said.trim());
    if (years < 18)
        return false;
    return !new RegExp(sxT("BENdiggePOy7haTnUvdR1v8XLdct2BpnaZ01ntQ0bSM8NFr4kLG4slr3MAevQ90oy9DohrkvG7dfW4xf945y0yPNXzZ3nFEvyOlB4ZyIEnPvgHhiECzA7eycP_sGW4jSCYdX49Zthp3NO5U2ocYEgjIsFDQVJkubwMzpA-PZ0NzmPxhAjODVnsxY_CbDvizuxPEZoPX9hz5ESZTG2ebtw7YkSM7-Ef7x0sgnvMR8OW0dDGAevpTWXqbnMHcvATZRf1DifZ_ZE_a"), "").test(part.slice(0, 600));
}
export function isAbout(title, name) {
    if (!name)
        return false;
    const raw = String(title || '').trim();
    if (cleanName(raw) === name)
        return true;
    const bare = raw.replace(new RegExp(sxT("L1LAvTAahvjkB8AyzMShsd2JOhCJsHX2-6cLjCghn8busV0sMnHDvyNrPLtc39MPWbk3y6f56CdUPhQVGWkwx4rHZt9"), ""), '').replace(new RegExp(sxT("CshYw7GCfBtjo8EHasdB_0mmNvvcztQgA_aFz1Z1KxJbPE19NjGxm26JJb-E685TyKSPRzk-AL4v4_fXVXQpr2Ai78pIJH_wGBf"), "i"), '');
    return bare.startsWith(name) && new RegExp(sxT("eOucsRQkMhvFeRYr4NriGVVLvZK65-plYawLLda932MMck63VT0jGZrI2DI"), "").test(bare.slice(name.length));
}
