import { sxT } from "../../../textTable.js?v=0.8.4";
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
    male: (sxT("bzZzbULnzJ-Vnw60ZZfjuWeCZ3jBLyby0syAwZd8Toiowla5wVScRiA1KK-wT2E6cq2X3I2VnUGadu2Ys9CWZsFYNXsryVgYEWYhSZ_A2M8PM0l55TOr1JdpYEtnWZnrL3Lgq-QmHcrqmDN33XiAawTgPQFjHpwR6hl--cwixJqxvJCKDS_xP9l9BCLdU7iTckfnpFS0GE0Z2ddquzT9CVGyfUzbLJqEhCTYTcW_Ss0XQ__cff2NxHwvognY0X89dMVD6O0PTvZNTa9A2cWSVXVGUFnZoGQ35dNx8QcRi41_rWLK_cLzkurTjT7HHK5ne7lCh5aprkatnLKMjMkhmLoCsLqRHLiHdzgx3MhAfPHlYEL6_PyPVIqdGH5ImNFtKDgbaNfP0_4Tfkt7I_jQ7z-k7AjQdkdfKd0acadU1WnyqO4ZHrIJENdgqEfflBWdjglraIz0w2UeCMXYXCZrcHKu7LL-1seki_LPnwiPEkVPfVXLA_HOhYIxV77MJX18l5RUijldaNu8E-X36ZOXY2Sso0ooF675ZGXjTGiPPrJ17QLq9brZiZiJIKArYnJeoE-J-LQFCBtUhgR2uziNKDoPJ7TfZ-EU0ChEHUfVNR7E8djdSKt1oUInmTbaYaDnv379SzgpUosQ4y3L78OCOqyTEGu7QpuBoHm8Z9jHvYb7Z03Az5GmVMY6aXLsPaOklmkTy8p7UO3yGD63tM5XupJoTyVqCzgrexXtJqQOZ6ShR9Ec_ZW97lDXiUHUgCOHp9UjtJ0Ep5eZIP0QCT6MjMmG1Nx6DTiCZJUgiZwSGfuS4VlbpZaoDYq93EmlnVeToDl7HHBk-C0FBS2aNOhJQ_UH-KUlXxKZPlw0GYU5cpciC_pINp2Yvg9FNcFyDDf-KhTive3s")),
    intersex: (look, pronoun) => (sxT("nVb1S24AkURkK_7FOYLLj8pJWinv56ociHt62bwOXLSME-luATddqigkAFwCEPUZhsAZwpB3") + String(look) + sxT("pYxwGf5oUfywrw") + String(pronoun) + sxT("A6v0BYqLIpA_2le-4a_rID-eixf46ctmsLHUQwb58PjR7RMH3-75q9DQmWolRvLS987wd4AbeG5uLVmOscKEIKu8zKaIkD1EHd7LX2UCq5v1Bu_uCoe5VUMKoY9ezjgB9iCp4aMSy1XP_zEdSfpvybo-vE-z3IjC5c1cGu-gBwG2ytS0N76t735gMbV9nlRe2XqwjeD9mnRZCm6wrkYVAI9XgdfHLyzHWqVy7I") + String(look) + sxT("Zz70qQOjWxjj8N7YOjAiNmQOayRRX_SJe69YaPEP08PDeWR22XnHJLQpPkNKVEgquJp_YPjh8_L7Ec7xQxFPN2DkWferG0A36IloNLpdi4oswkLUTc17mDqMRvu-7PfqBIetNySQYLq91zZ_rIzcBwSwV2h4ElFl8Y_bieSjzzQG8BSduw4zsF0AblCQxX63wlsqLi6DoUp06D-6B3OZdTS5kqv8saJHMtG_2el8DEOBg0swIQInc7uRSBctcKvELgHBC4EpsrWCwEUBJUKXwcStUmrUxFSas8Vj4zucWOv9c3jg7R0Xm7sQsTQYCzjdCJ12Nv19tSIhgXOKfS6l7q80UyIKYDwj5ByxxnJa0d8CsDRcRySkbprc8hlUlJRNDfxXvC3LEvO4KmK9Y03xtnjM8dhpXOfc_SegLtQ-FFHp3-KXTBobjfPtD8dvLzHZ-tO3LpVLaODTq2cTAwH6AzZZLNS_NLYYN8IsVnJet-DgOdIHBnLnX5XsKL6UqM02C5Hd8l-h8cuhhy") + String(look) + sxT("HFSv5PFG9kKKjCBQltFps2al0kIfeEOsJNRJjkHsuFQ8-rpAI-aPdICDI9Vkw3mHzbPr1CarmjPXWzufzsuq3QhhkEiZ72KRq-0lXtesNXauIh0lYa8OY1aF_CC6ghyPBeemNG9-KqESP1-bmvV-z1dAI4j78gPvefC2_GS7F58gcMAYWQWsGJw_-2n6OzMlv_XAsT8Nhp6ftHOHf2sVFFyK9B9hm43oEvUC8aaY0RRML8CdG77vDHzVbfd0zZlr5JIXhc1RUAtl9VaAaET61C3_nK8-6FArdgu14r0W4PAbIvRnDEgoFiRO63H_n6VuFJ4gp9Ty8gsRMwrn0Pfqb0yfgnBaWPwIa80WhY0LvFY1Gk4wFFNnSpPZDZxj-0UEbfNgSuGUj5maoB3r7ai4IbSU7NT9yyYpvTE-UN7_F7PAo3KfzhEqYvLC0mJ3K7CgOxQ4JoX7OORcsJ1Y5_oX7qi244edOIvdlS6-TpmCdhU4_PnjnjP8I3Y0EoGyuDlQ8eh5xzVhEsdNOYa5CU59Gb5KxWR9Kqpf3Xdf5JJW9G3NqS2WeKOys4"))
});
export function buildGenderPrompt(genderMode) {
    const mode = normalizeGenderMode(genderMode);
    const profile = PROFILES[mode];
    if (!profile)
        return "";
    const body = mode === "male"
        ? RULES.male
        : RULES.intersex(mode === "intersex_f" ? sxT("ZdVZkNDW") : sxT("ZdD51NDW"), profile.pronoun);
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY1pt9jYMZLorBs1oeKn-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9f_AQT") + String(body) + String(SHARED_RULES) + "\n");
}
export function genderUserLine(genderMode) {
    const profile = PROFILES[normalizeGenderMode(genderMode)];
    return profile ? (sxT("ZC-ED5MT3F4JtAUiX_dn6IrSPZw") + String(profile.label) + sxT("TOElKLp7iGRpjrLZLqTI_SGA0561LkLG9nTPqnDGmQZv2IN-d9MFw0HA")) : "";
}
