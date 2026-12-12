import { sxT } from "../../../textTable.js?v=0.36.0";
export const GENDER_MODES = Object.freeze(["female", "male", "intersex_f", "intersex_m", "futa", "cuntboy", "custom"]);
export const CUSTOM_GENDER_MAX = 200;
export function cleanCustomGender(text) {
    return String(text ?? "").replace(/\s+/g, " ").trim().slice(0, CUSTOM_GENDER_MAX);
}
const PROFILES = Object.freeze({
    male: Object.freeze({ noun: sxT("ttNJvI"), label: sxT("ttNJvI"), pronoun: sxT("jD4"), villain: sxT("J8utty") }),
    intersex_f: Object.freeze({ noun: sxT("VZoJvI"), label: sxT("MvS-OeFQC8_FLLLoj5tf0WLP5JPWnhf17XI7by"), pronoun: sxT("uPC"), villain: sxT("J8czTy") }),
    intersex_m: Object.freeze({ noun: sxT("VZoJvI"), label: sxT("XZITm9P2t3vScJDtwyBHr_J8"), pronoun: sxT("jD4"), villain: sxT("J8utty") }),
    futa: Object.freeze({ noun: sxT("JiyAJm3XT-8"), label: sxT("XJtZLXiIOMXNPyR5B_vGGsJPW7-OU92v1LyFXqWd0D4WBfGIf9y"), pronoun: sxT("uPC"), villain: sxT("J8czTy") }),
    cuntboy: Object.freeze({ noun: sxT("Q84AJyj-T-8"), label: sxT("ohpZLPNvOMXNPmKxB_vGGsJPW7-OU92v1LyFXr2T0D4WBfGIf9y"), pronoun: sxT("jD4"), villain: sxT("J8utty") })
});
const VARIANTS = Object.freeze({
    intersex_f: Object.freeze({ name: sxT("VZoJvI"), record: sxT("VZoJvI"), look: sxT("ZdVZkNDW"), body: sxT("btUmEx6Yqs2bV00bNcAxFznu8MQCyK7jlYVkjmmarANLe_9PnhTj_HtgLLwVzbUi") }),
    intersex_m: Object.freeze({ name: sxT("VZoJvI"), record: sxT("VZoJvI"), look: sxT("ZdD51NDW"), body: sxT("btUmEx6Yqs2bV00bNcAxFznu8MQCyK7jlYVkjmmarANLe_9PnhTj_HtgLLwVzbUi") }),
    futa: Object.freeze({ name: sxT("JiyAJm3XT-8"), record: sxT("oyGIWnIM-tjlXYNhJQa"), look: sxT("05AZkPNm"), body: sxT("bF7V7VWEO-ARcj1OarphlnpAYzWUh84mUYWZtZz7ENpm9Gnf2FhoobhBLJVgHtfn8bUeD2DArdjaQPWNtMY_xqc6i3EtXP1lnGm2upqgUhkjzSh9PexQNxST6ILUSDG3tF_W-19L0ywLjrnlIe-ZJTWxvYKK5n8FvWjZPQu_6IAWpJ1-e8LzYXVw9W8") }),
    cuntboy: Object.freeze({ name: sxT("Q84AJyj-T-8"), record: sxT("X28IWFyA-tmxQYNhJQa"), look: sxT("05B51PNm"), body: sxT("ugN2w_snaViWaY3vcHD556HhXrGB6VBOotgvczZNcco5EJ2ZR-KrvtexYZLMkHX2ZG9T5wwHYXdOCTuzNPPmBi8S2uv2tFktcFK04O5NNZdjqw") })
});
export function normalizeGenderMode(value) {
    return GENDER_MODES.includes(value) ? value : "female";
}
export function villainLabel(genderMode) {
    return (PROFILES[normalizeGenderMode(genderMode)]?.villain || sxT("J8czTy")) + sxT("Yhu-qI");
}
export function applyGender(text, genderMode) {
    if (normalizeGenderMode(genderMode) === "custom") {
        return String(text)
            .replaceAll(sxT("qncwFyj-OC4"), sxT("f65Up__i"))
            .replaceAll(sxT("HY-c3wj-OC4"), sxT("eigrYI"))
            .replaceAll(sxT("oyGArCFSwRvxuh5zPVG"), " User")
            .replaceAll(sxT("QNlijraFobzAj6LS31RGY1md"), sxT("e6cXlugK9AFZ4FnrGwZ6fHMkJwTZs3JVQBp9CUAXRWy"))
            .replaceAll(sxT("1BtYZU5T0nNJtGBDMApFLqr0jUQ"), sxT("qk9Vz2rkALiNQslT5LFMJ-CGsYCPFexBu7EmobWQpL5oiw"))
            .replaceAll(sxT("rduKTW9zX9hxuL04JxDbNvaQkxRwHcVBeXJCNn-snVI6y4"), sxT("ry_MShak0-itFVSIUoI7MJa5gt6mhGrFNvFfMSxSdBcLRB-_0PIKXPV-"));
    }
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
const CUSTOM_RULES = text => (sxT("5Oc-caqxVYvzeFXrWtrMG2YLLnK55I8RbFfPTvSdFSYUPlVaClOVUGoc03I") + String(text) + sxT("N5g1iUwgdcN158x6YGyyG45TkLjLzIMIYn4hEw3A3Uo5LUQh5hmFm1o5YYC422wNIe0BXJS1SOddo6T6flDZ4031wiwFshH5YWGxA5lgyuKeEStQ30QGNg5yCFrDAOLG4NiMFxOzRzR87lBbZrz2uxbOLqH0UOkGjTIpx-OliROJ9KHVHB1nXiu2cvZu_3_1xhmxo8RE4raWw1nhCsKLTzAfI8bchyM7yd2wMUDFLXICAPFTuxLMSGNpEGze0Wg-I8gK5dzvDnNJgv4rSU58H9Q7VERnThn7kGgLlVmsMYtuVYNeAbH3CPRMlFid6xwiJtyigE9zZQCBgox6ivHb71TpFr2J94Y5D8BRfcJGgy9MNpKPlbndOYadt3d1N5uUuaJqxvLmjY3MVXN-FIdiWNZhPjbbTrttS3EKpqIxWI6IhFBHa-ajrzpj8to4pFC-dWg6B6f6oPySBazG49iF3KTO4k72721fSGZOonXs1O807wEy8VU-Yvd3BbJ4stsF4r8LWfz_qploU9PD2izOe8VwzhWH8O-xkhSWWuU85rWt04QqCRvXxZhTjZrU1yO3O3hWesQDaIFhdxhOyyvXkhCjaN5WyKO5Kagb5odWbzF4YOCAh6o2P3fRuVlOjHrVxhhwgqA_mKfKsdRNIzT0A6AzsFqVmZB2nXcVlaP-DzgR6BiYUxH3HqX88MKlJj3y9OvL7uZNaPbIkB5IDovLZ-wNB0263bWjjmqq8ouFnna7bA7Z7QxBhTuLbig8sHdxmT5BSoDJwAWgtKRrCuMzR6LAiCURiAyqokWVcaKl4YsbVwOmgZvAmt17TP6CHbnKuI5lD3hQvajC7cbh_TQa91qWaW3vvgNJizeu7Fh6Z8lKZRVNNiVPpZh4knEFE2US_RXIO1LRmP1UAd_2E3iI1KwueMG_3o1Euct3oOxLjcEPsX8RpbnWUwqQj4RSx-eCFML2sDsz9LXu7a8zSzsQ-Va_OSKuej1yWz-S81jDC-mPbJlNcjQlP6K8LhilVpp5zQeJVVKoe74kCEj1-7642bpd3BSNRtmDMiHqjqOfUjNr6yqYWZsL0N33e9VLY49cPA2EPnTiMgilVwqr9FNl9K9Hu2M7-LxRo7b75bTUlRd8tVdlwmrDwOwuTKxMwtv5JmZbZBK69ZUXre_y-8dxJ89iKSkzXEcckuwCMYloIRlYJMo4LZcZ6mxbSHuJwVvK5w6pJYB-tFEfw5AydE2lH-tGu9MMQszr4u45ARXnGZMATwNQ5K6fr3Xbtyrav1Cv9pGotsIp8dPFnrHMDwGpPO_lgm_Wfx_MpBJKjz2M9B1SPraTzKPjNcJCw9A_TEpIZqhQUfhIAsGDVsPXziX1ok8ipKQ8_1DFYTUWU41ydJzHsJIlFAv-SIb5y2QwEKA_LTw1Kgj-4B7xXDHpjdFaHg3QSXKc0bmEaJcqviuL1SdPq3acqxyhdyUOPESnQMKglCQdK8pt4D82UP9t-4MKXe6izT1qoYiGYkpIhTg9QpaFqqcABPJCJtDue14IVAOp-Li5YiiOj5PJsur8g0T9cnsHAo8xJLdY7cSGghWEYkmIQLCB_-K7hfgB"));
const SHARED_RULES = (sxT("BgqjRa602K9fOpQGLa01tjaaIO1ZZmfWSiFAWYQ16JooOoTVifqc0bDG2TNsmsKdVDyRwjd4cW_Or--sEglMGpMB5cpmuO91BVC-gMBgtPaor1hwTg_YFfoE0x0sUAKBan-xLUCggEyyhoL7sBCOg6J-keTmhylWiPHWIwtw9R1AdKY07g9oEDZ4L8hvfxtr8bnSoI8vham3NXxLXz13c86PlLXQ9nFX0LhmN-xJlQRFReycaAc9BdQVmLZpZdxTyLrnQAS1zgOY59kpG1DLk5Bpy6oamGA1YS3j290lvBGAoHXVygFQwFATIKdTNIMVWEKm9e7JIVkMT4tTstpqHGCCiSNjGWJ_8SPFVVDwP7QipynhTlfZOkdzJag-4pKYJIf"));
const RULES = Object.freeze({
    male: (sxT("bzZzbULnzJ-Vnw60ZZfjuWeCZ3jBLyby0syAwZd8Toiowla5wVScRiA1KK-wT2E6cq2X3I2VnUGadu2Ys9CWZsFYNXsryVgYEWYhSZ_A2M8PM0l55TOr1JdpYEtnWZnrL3Lgq-QmHcrqmDN33XiAawTgPQFjHpwR6hl--cwixJqxvJCKDS_xP9l9BCLdU7iTckfnpFS0GE0Z2ddquzT9CVGyfUzbLJqEhCTYTcW_Ss0XQ__cff2NxHwvognY0X89dMVD6O0PTvZNTa9A2cWSVXVGUFnZoGQ35dNx8QcRi41_rWLK_cLzkurTjT7HHK5ne7lCh5aprkatnLKMjMkhmLoCsLqRHLiHdzgx3MhAfPHlYEL6_PyPVIqdGH5ImNFtKDgbaNfP0_4Tfkt7I_jQ7z-k7AjQdkdfKd0acadU1WnyqO4ZHrIJENdgqEfflBWdjglraIz0w2UeCMXYXCZrcHKu7LL-1seki_LPnwiPEkVPfVXLA_HOhYIxV77MJX18l5RUijldaNu8E-X36ZOXY2Sso0ooF675ZGXjTGiPPrJ17QLq9brZiZiJIKArYnJeoE-J-LQFCBtUhgR2uziNKDoPJ7TfZ-EU0ChEHUfVNR7E8djdSKt1oUInmTbaYaDnv379SzgpUosQ4y3L78OCOqyTEGu7QpuBoHm8Z9jHvYb7Z03Az5GmVMY6aXLsPaOklmkTy8p7UO3yGD63tM5XupJoTyVqCzgrexXtJqQOZ6ShR9Ec_ZW97lDXiUHUgCOHp9UjtJ0Ep5eZIP0QCT6MjMmG1Nx6DTiCZJUgiZwSGfuS4VlbpZaoDYq93EmlnVeToDl7HHBk-C0FBS2aNOhJQ_UH-KUlXxKZPlw0GYU5cpciC_pINp2Yvg9FNcFyDDf-KhTive3s")),
    variant: ({ name, record, look, body }, pronoun) => (sxT("wt9wlzoS9eQ6QHz3q7T39RzV8Vy3bTtk4BDfhUYXLta") + String(name) + sxT("1FfnxbEaLQtCd1uUxTIhzb5a") + String(look) + sxT("pYxwGf5oUfywrw") + String(pronoun) + sxT("oers-djFHXAQ5hTQzqDQYOvYmhm87sszdtvpuOLrD29wjcNqf4NVYpqT9cOZnwt9NQA5PEQ9_BRsFbAAuJTxupySbTGyGJnCjhW08kyalBp4FdsnHvuLjf6eboFDh2A6QpfdyNRyXkQDAVfzi8DZyAkKfB7q3KYpH51Ru7GwY63Com0JNWHTYXrUpAteI4") + String(record) + sxT("rSFQyYNbLZ86rhDGiKI7wP1fZe1odFb24F4") + String(look) + sxT("rvLdSbvDwe4") + String(body) + sxT("TIvbXHl6HbMZfRnmLidfRDgvPTJV2QWsO6vcWZk-i2G7cRIYkoLATYNjmH0sjabXb60CNWs35TkH03KHoVfJhwln24_HjRcwo-SIekrAiAvfwQSHLU5zq9bfCz6Za_ZdvEyvTrI_f8_8c2hMlBsff0aUxWA6WwQY6-B5dFNyFzTLgAdgGA2vfE6ZmB_3J9ERX007aEhqVlbEqRDtE-myKzaRK3xgIn0IHOYLpfL8U9FCrGbHt0P9ZlqLSMntkqTRTyzPcGglZVI8OlETbvWtG-bnzyskII") + String(name) + sxT("E51h-SGF1P5SWxndhhpq3IcE5wUQIk3i9yTY83JDm2nluJ4seSQ9swU0IPIRGpjxJlPfNpp6JdItIYB6h_JsWJm3WS-q9sKB4-d4p_ChOOZRBWpAsdAxIqRpNbk-rIytqxSg97_kTJtlLRJ4Bs_gYp6RSc1n93IM") + String(look) + sxT("w_XfTK9IBlpncboYqK6rRhuxij65qfDNg4KTMOKo-u8R_3wdcb7DGHp-LTb6TF9UqmtpPYjTcse0BKtr2ODdd1hSseaowIFwZu5w174T6JHSL7D4taBE8DPlMRA_4Qc57_a3tSkEfDvIHu4Zud6MmcgBJ2Zf5BN793_jtxLEPOCR3-iE4uYofkMlvClZ1QyYkz6LS0WtZSSeh_kbMiWHTTBg8sBirbZfiMnOr15E5JM0cNRnYFgwSMLr2O4vjLsJ7mE48HXoyCO1gHLl8D83wiVSGrg8sqaCHnIqG8ADrlchR9tLUmIHelsYOrH80PV-y6wqiEVrxgnMe2ZUoBibMCGS3OJeruDNqyvlX2Tl4jaZ4BY-8JsQ1BWZxjP31bEh9D95IBLm-tS-5XjeZETINoq8H-j4yCpinereE-t7Lj7RHH7sniNh0lZ1zovo24") + String(name) + sxT("MtYbHtvGCCRS7mjRvzU_I5VnrHQHyUKLZEawP4Kq8YvbIKiJEq31o0ZMTtrce78h19FLnqRWKdndZwAJsPUnuOcCxSDjJkCZBSoRJ7MXq3BiUS30RAU"))
});
export function buildGenderPrompt(genderMode, customGender = "") {
    const mode = normalizeGenderMode(genderMode);
    const custom = mode === "custom" ? cleanCustomGender(customGender) : "";
    const profile = PROFILES[mode];
    if (!profile && !custom)
        return "";
    const body = custom ? CUSTOM_RULES(custom) : mode === "male" ? RULES.male : RULES.variant(VARIANTS[mode], profile.pronoun);
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY1pt9jYMZLorBs1oeKn-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9f_AQT") + String(body) + String(SHARED_RULES) + "\n");
}
export function genderUserLine(genderMode, customGender = "") {
    if (normalizeGenderMode(genderMode) === "custom") {
        return cleanCustomGender(customGender) ? sxT("CQlU6HDpdKdlUf9gndSUNKfmAgKKdora_oPwCT8WmPXPgOTC1DUFn5sHhZQfOtYgpTw4i5G78yZVkGP3ituVO9d7N2E8nXh-") : "";
    }
    const profile = PROFILES[normalizeGenderMode(genderMode)];
    return profile ? (sxT("ZC-ED5MT3F4JtAUiX_dn6IrSPZw") + String(profile.label) + sxT("TOElKLp7iGRpjrLZLqTI_SGA0561LkLG9nTPqnDGmQZv2IN-d9MFw0HA")) : "";
}
