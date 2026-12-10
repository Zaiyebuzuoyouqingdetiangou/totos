import { sxT } from "../../../textTable.js?v=0.28.0";
export const GENDER_MODES = Object.freeze(["female", "male", "intersex_f", "intersex_m", "futa", "cuntboy"]);
const PROFILES = Object.freeze({
    male: Object.freeze({ noun: sxT("ttNJvI"), label: sxT("ttNJvI"), pronoun: sxT("jD4"), villain: sxT("J8utty") }),
    intersex_f: Object.freeze({ noun: sxT("VZoJvI"), label: sxT("XZITm9P2t3vScJDtq2_Hr_J8"), pronoun: sxT("uPC"), villain: sxT("J8czTy") }),
    intersex_m: Object.freeze({ noun: sxT("VZoJvI"), label: sxT("XZITm9P2t3vScJDtwyBHr_J8"), pronoun: sxT("jD4"), villain: sxT("J8utty") }),
    futa: Object.freeze({ noun: sxT("J8lPTy"), label: sxT("cNlJvwP2aR5as6zffIopj5bEbjvagPVB-mzaoFBwOgGtPy"), pronoun: sxT("uPC"), villain: sxT("J8czTy") }),
    cuntboy: Object.freeze({ noun: sxT("Q84AJyj-T-8"), label: sxT("ohpZLPNvOMXNPmKxB_vGGsJPW7-OU92v1LyFXr2T0D4WBfGIf9y"), pronoun: sxT("jD4"), villain: sxT("J8utty") })
});
const VARIANTS = Object.freeze({
    intersex_f: Object.freeze({ name: sxT("VZoJvI"), record: sxT("VZoJvI"), look: sxT("ZdVZkNDW"), body: sxT("btUmEx6Yqs2bV00bNcAxFznu8MQCyK7jlYVkjmmarANLe_9PnhTj_HtgLLwVzbUi") }),
    intersex_m: Object.freeze({ name: sxT("VZoJvI"), record: sxT("VZoJvI"), look: sxT("ZdD51NDW"), body: sxT("btUmEx6Yqs2bV00bNcAxFznu8MQCyK7jlYVkjmmarANLe_9PnhTj_HtgLLwVzbUi") }),
    futa: Object.freeze({ name: sxT("J8lPTy"), record: sxT("0KQZ7mgtG_4r2I"), look: sxT("05AZkPNm"), body: sxT("xXv06t99Gs_AxjsCxQgAh-q809wEr_aDBtK3OFAsDS_-N_u08HLWNwZkbDKtV3NHH4HC8-Ghy7GOv2wXnmnyUQ14ylJlGA-JPKPIXLy5N2Y9EbO1183lF8Tn9qXWd7ejsDC63hrHFBHqJ09ng3Zo7-qwq7jk1w6mpPzYvfQ8S8ZuCcfK1ABhSy") }),
    cuntboy: Object.freeze({ name: sxT("Q84AJyj-T-8"), record: sxT("X28IWFyA-tmxQYNhJQa"), look: sxT("05B51PNm"), body: sxT("ugN2w_snaViWaY3vcHD556HhXrGB6VBOotgvczZNcco5EJ2ZR-KrvtexYZLMkHX2ZG9T5wwHYXdOCTuzNPPmBi8S2uv2tFktcFK04O5NNZdjqw") })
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
    variant: ({ name, record, look, body }, pronoun) => (sxT("wt9wlzoS9eQ6QHz3q7T39RzV8Vy3bTtk4BDfhUYXLta") + String(name) + sxT("1FfnxbEaLQtCd1uUxTIhzb5a") + String(look) + sxT("pYxwGf5oUfywrw") + String(pronoun) + sxT("oers-djFHXAQ5hTQzqDQYOvYmhm87sszdtvpuOLrD29wjcNqf4NVYpqT9cOZnwt9NQA5PEQ9_BRsFbAAuJTxupySbTGyGJnCjhW08kyalBp4FdsnHvuLjf6eboFDh2A6QpfdyNRyXkQDAVfzi8DZyAkKfB7q3KYpH51Ru7GwY63Com0JNWHTYXrUpAteI4") + String(record) + sxT("rSFQyYNbLZ86rhDGiKI7wP1fZe1odFb24F4") + String(look) + sxT("rvLdSbvDwe4") + String(body) + sxT("TIvbXHl6HbMZfRnmLidfRDgvPTJV2QWsO6vcWZk-i2G7cRIYkoLATYNjmH0sjabXb60CNWs35TkH03KHoVfJhwln24_HjRcwo-SIekrAiAvfwQSHLU5zq9bfCz6Za_ZdvEyvTrI_f8_8c2hMlBsff0aUxWA6WwQY6-B5dFNyFzTLgAdgGA2vfE6ZmB_3J9ERX007aEhqVlbEqRDtE-myKzaRK3xgIn0IHOYLpfL8U9FCrGbHt0P9ZlqLSMntkqTRTyzPcGglZVI8OlETbvWtG-bnzyskII") + String(name) + sxT("E51h-SGF1P5SWxndhhpq3IcE5wUQIk3i9yTY83JDm2nluJ4seSQ9swU0IPIRGpjxJlPfNpp6JdItIYB6h_JsWJm3WS-q9sKB4-d4p_ChOOZRBWpAsdAxIqRpNbk-rIytqxSg97_kTJtlLRJ4Bs_gYp6RSc1n93IM") + String(look) + sxT("w_XfTK9IBlpncboYqK6rRhuxij65qfDNg4KTMOKo-u8R_3wdcb7DGHp-LTb6TF9UqmtpPYjTcse0BKtr2ODdd1hSseaowIFwZu5w174T6JHSL7D4taBE8DPlMRA_4Qc57_a3tSkEfDvIHu4Zud6MmcgBJ2Zf5BN793_jtxLEPOCR3-iE4uYofkMlvClZ1QyYkz6LS0WtZSSeh_kbMiWHTTBg8sBirbZfiMnOr15E5JM0cNRnYFgwSMLr2O4vjLsJ7mE48HXoyCO1gHLl8D83wiVSGrg8sqaCHnIqG8ADrlchR9tLUmIHelsYOrH80PV-y6wqiEVrxgnMe2ZUoBibMCGS3OJeruDNqyvlX2Tl4jaZ4BY-8JsQ1BWZxjP31bEh9D95IBLm-tS-5XjeZETINoq8H-j4yCpinereE-t7Lj7RHH7sniNh0lZ1zovo24") + String(name) + sxT("MtYbHtvGCCRS7mjRvzU_I5VnrHQHyUKLZEawP4Kq8YvbIKiJEq31o0ZMTtrce78h19FLnqRWKdndZwAJsPUnuOcCxSDjJkCZBSoRJ7MXq3BiUS30RAU"))
});
export function buildGenderPrompt(genderMode) {
    const mode = normalizeGenderMode(genderMode);
    const profile = PROFILES[mode];
    if (!profile)
        return "";
    const body = mode === "male" ? RULES.male : RULES.variant(VARIANTS[mode], profile.pronoun);
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY1pt9jYMZLorBs1oeKn-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9f_AQT") + String(body) + String(SHARED_RULES) + "\n");
}
export function genderUserLine(genderMode) {
    const profile = PROFILES[normalizeGenderMode(genderMode)];
    return profile ? (sxT("ZC-ED5MT3F4JtAUiX_dn6IrSPZw") + String(profile.label) + sxT("TOElKLp7iGRpjrLZLqTI_SGA0561LkLG9nTPqnDGmQZv2IN-d9MFw0HA")) : "";
}
