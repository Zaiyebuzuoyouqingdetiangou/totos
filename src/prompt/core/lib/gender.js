import { sxT } from "../../../textTable.js?v=0.6.0";
export const GENDER_MODES = Object.freeze(["female", "male", "intersex_f", "intersex_m"]);
const PROFILES = Object.freeze({
    male: Object.freeze({ noun: sxT("ttNJvI"), label: sxT("ttNJvI"), pronoun: sxT("jD4"), villain: sxT("J8utty") }),
    intersex_f: Object.freeze({ noun: sxT("VZoJvI"), label: sxT("XZITm9P2t3vScJDtq2_Hr_J8"), pronoun: sxT("uPC"), villain: sxT("J8czTy") }),
    intersex_m: Object.freeze({ noun: sxT("VZoJvI"), label: sxT("XZITm9P2t3vScJDtwyBHr_J8"), pronoun: sxT("jD4"), villain: sxT("J8utty") })
});
export function normalizeGenderMode(value) {
    return GENDER_MODES.includes(value) ? value : "female";
}
export function villainLabel(genderMode) {
    return (PROFILES[normalizeGenderMode(genderMode)]?.villain || sxT("J8czTy")) + sxT("Yhu-qI");
}
export function applyGender(text, genderMode) {
    const profile = PROFILES[normalizeGenderMode(genderMode)];
    if (!profile)
        return text;
    let result = String(text)
        .replaceAll(sxT("qncwFyj-OC4"), (sxT("4klNX4") + String(profile.noun)))
        .replaceAll(sxT("HY-c3wj-OC4"), (sxT("eigrYI") + String(profile.noun)))
        .replaceAll(sxT("oyGArCFSwRvxuh5zPVG"), `${profile.noun} User`);
    if (profile.pronoun !== sxT("uPC")) {
        result = result
            .replaceAll(sxT("QNlijraFobzAj6LS31RGY1md"), (sxT("w-zVVmgm") + String(profile.pronoun) + sxT("ELfmME13kccu-4")))
            .replaceAll(sxT("1BtYZU5T0nNJtGBDMApFLqr0jUQ"), (sxT("sZf1F3JXcG4") + String(profile.pronoun) + sxT("ELfmME13kccu-4")))
            .replaceAll(sxT("rduKTW9zX9hxuL04JxDbNvaQkxRwHcVBeXJCNn-snVI6y4"), (sxT("nnLeJzK3NvPHGtDwPKLidh5R2ydgNRG48cpwqbmb") + String(profile.pronoun) + "\u201D"));
    }
    if (profile.villain !== sxT("J8czTy"))
        result = result.replaceAll(sxT("J8czTy"), profile.villain);
    return result;
}
const SHARED_RULES = (sxT("BgqjRa602K9fOpQGLa01tjaaIO1ZZmfWSiFAWYQ16JooOoTVifqc0bDG2TNsmsKdVDyRwjd4cW_Or--sEglMGpMB5cpmuO91BVC-gMBgtPaor1hwTg_YFfoE0x0sUAKBan-xLUCggEyyhoL7sBCOg6J-keTmhylWiPHWIwtw9R1AdKY07g9oEDZ4L8hvfxtr8bnSoI8vham3NXxLXz13c86PlLXQ9nFX0LhmN-xJlQRFReycaAc9BdQVmLZpZdxTyLrnQAS1zgOY59kpG1DLk5Bpy6oamGA1YS3j290lvBGAoHXVygFQwFATIKdTNIMVWEKm9e7JIVkMT4tTstpqHGCCiSNjGWJ_8SPFVVDwP7QipynhTlfZOkdzJag-4pKYJIf"));
const RULES = Object.freeze({
    male: (sxT("ywWckui_eWgUk72DRK5IKkYhv4mGutT-D4hUL9Nw8nqGiMGx17Ll9-PSYAKcijqoVcmh0_3ejdvofFeT7Yaz6ifpSoJ-Vb4m1OLNHtCBDoVbuo5QzJ635XgUkGpI03SE_-kC4EoV95xKUGekBdDfptDbXD6X5HZVsgSNu3kz3-VgG2iUvkSP689l_0CnPQvS3DsMfbhr8nlizsEi20PAm3O4qWe8x2kC9lixKyBkrNFRI-1LdSXz3VUp9KuBHdw1_BQM_Kp7MdSljmxPkSKThpGSL8YwCrujlLKJI_AJH-aHCySc4RfC9n_1kN9xXGSHzTwDhTGCKeCILvI4MoCgQ4p73YS8M960qae4mze2T-Z59nJKL082sa8vwt13VYR8PNvU60zzYwsKqXUhqnmoAYcl0kaywuNMrPpWfB239cUSzYWxPhWRwNV2Qc7VzPcJCDgpatSJob19iAraCOdZaKXx5xNCSpDTJqHNUZU-Ztu7BCffNkaL9_35AX1GvzJtLHIZEK2iJdGOoR8qHHI5BsXO2WgZnIY3XR5s_8MoUEuHEm4c0zPfBZ_GcyDIpUAn2sea70GVuM1Vqh70_Lj5DVC1XkIVL2vnjITdSVrx8VorktKwA_kvnKnMqpoB6ua2RFDZwONUqU3dJwA5AlsNkb9aazLTfzUGYsTQMgshmDWITPSuGPzv03qseC1OfkAwOHCPSned0GDOo-URKxZDHRwe8NWP9gjgwmajuGoT8_E0xShidhi3Aim6tE8Wdjmhsl89G15-nxFPqwMxAQrxAkY22v8Rl7B_7rjxr12RU3JkUtPF4rjD5I8UvcplUSLV7x9rdCzIB9upFDU0OVJRiA6OQVu0arsvovkC1Rr8BWX5zeyQgOnxKo7o4xBhPKMtZugTN6wNZWEQ34")),
    intersex: (look, pronoun) => (sxT("nVb1S24AkURkK_7FOYLLj8pJWinv56ociHt62bwOXLSME-luATddqigkAFwCEPUZhsAZwpB3") + String(look) + sxT("pYxwGf5oUfywrw") + String(pronoun) + sxT("A6v0BYqLIpA_2le-4a_rID-eixf46ctmsLHUQwb58PjR7RMH3-75q9DQmWolRvLS987wd4AbeG5uLVmOscKEIKu8zKaIkD1EHd7LX2UCq5v1Bu_uCoe5VUMKoY9ezjgB9iCp4aMSy1XP_zEdSfpvybo-vE-z3IjC5c1cGu-gBwG2ytS0N76t735gMbV9nlRe2XqwjeD9mnRZCm6wrkYVAI9XgdfHLyzHWqVy7I") + String(look) + sxT("Zz70qQOjWxjj8N7YOjAiNmQOayRRX_SJe69YaPEP08PDeWR22XnHJLQpPkNKVEgquJp_YPjh8_L7Ec7xQxFPN2DkWferG0A36IloNLpdi4oswkLUTc17mDqMRvu-7PfqBIetNySQYLq91zZ_rIzcBwSwV2h4ElFl8Y_bieSjzzQG8BSduw4zsF0AblCQxX63wlsqLi6DoUp06D-6B3OZdTS5kqv8saJHMtG_2el8DEOBg0swIQInc7uRSBctcKvELgHBC4EpsrWCwEUBJUKXwcStUmrUxFSas8Vj4zucWOv9c3jg7R0Xm7sQsTQYCzjdCJ12Nv19tSIhgXOKfS6l7q80UyIKYDwj5ByxxnJa0d8CsDRcRySkbprc8hlUlJRNDfxXvC3LEvO4KmK9Y03xtnjM8dhpXOfc_SegLtQ-FFHp3-KXTBobjfPtD8dvLzHZ-tO3LpVLaODTq2cTAwH6AzZZLNS_NLYYN8IsVnJet-DgOdIHBnLnX5XsKL6UqM02C5Hd8l-h8cuhhy") + String(look) + sxT("f8NWRGSS1ULwJwf8uEhvbrCv4fCWmm0i_X_fiEk1u95-2tH66vXt8IN7dRq5_LR86wLtpAtRKDbhsGT3JdwtXHtE4U-xPkI9GGMaXIJy3_-djKmcrj9ldRmnHK40LgDirVtplp5c80XgcwMW6kC0xy2UsewjtKJoicr5jWM7YsITayAT9ANTdO2loQHmO54vLbpUz_p2Oq4oSPuRyXk8HNND9le287edp952Tz6bQLNdY5PW82iVzO25SOwgwkOQTiesGa2PWJzTvEe2HS883d8ZMlOS1IG0RxX7YRG9Pkwtd-fm1j_O9F1JpEF7RvWpS2AEiUJ85InJ5lebJeKQKJBB4AImO2FXW_CzWydxauq4S8mcaAeImnKJOELXHlZ8obStNeJ0gVuWZO85lLFwHvtJ_UMXGEItkeZg43iUH1t1EFjBZbrmA0b2UUIcB18brhyP2vEF5vbrAOPMsK3_D7Z-1qgxd2Rvxk7qhGhNJe6ceibDKnkGmg-EPmrUZ_OtyIAw5TlD69Vggz90_cDnlYZANjaD6MSwxr4075wItGttaebJZVYZXY0X9digtuRy_v4"))
});
function matchAdultLevel(text, adultBodyMode) {
    if (adultBodyMode !== "explicit")
        return text;
    return text
        .replace(sxT("12a1lc4Kqk_C_oSnLueZWCpDDJyMj2wkDN_eilU3"), sxT("IUeOamTEoJ_ZqhDjE-sng-1NFhe4crFVftv"))
        .replace(sxT("hKdJyX9xMIXgSLRnjhemHoMTZuNyKaa8tPprOMGMIRnC_Gk8GrETAz0DsxWCOOtjDAonULIG9OLu1CHE1mBCgXMpuvOSujgZtZAyVfwxlqd2DOSWZMlgI3VOEOB5Txhbnac0QuUTpJD8wJGyKQxvgNmGTJfmUI"), sxT("D4RPuHeqZB2fUTC61-QwfzG_jnD--6l6S_ALjjgF6fTL48U3Qra36-OgVX0kVy0qWhhWbnM2udXWAtirXRhcluDosZanTD0hh4aZ11NcAbWh2E5rXbg-BmXiEm-JhMzyDsIZ5xYh9t1opZ6cAh8jE8WwcAtHNrYstpI"));
}
export function buildGenderPrompt(genderMode, adultBodyMode = "") {
    const mode = normalizeGenderMode(genderMode);
    const profile = PROFILES[mode];
    if (!profile)
        return "";
    const body = mode === "male"
        ? RULES.male
        : RULES.intersex(mode === "intersex_f" ? sxT("ZdVZkNDW") : sxT("ZdD51NDW"), profile.pronoun);
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY1pt9jYMZLorBs1oeKn-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9f_AQT") + String(matchAdultLevel(body, adultBodyMode)) + String(SHARED_RULES) + "\n");
}
export function genderUserLine(genderMode) {
    const profile = PROFILES[normalizeGenderMode(genderMode)];
    return profile ? (sxT("ZC-ED5MT3F4JtAUiX_dn6IrSPZw") + String(profile.label) + sxT("TOElKLp7iGRpjrLZLqTI_SGA0561LkLG9nTPqnDGmQZv2IN-d9MFw0HA")) : "";
}
