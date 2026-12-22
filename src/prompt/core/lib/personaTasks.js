import { sxT } from "../../../textTable.js?v=0.58.1";
import { GENDER_MODES } from "./gender.js?v=0.58.1";
export const TASK_LIMITS = Object.freeze({ cardName: 60, extra: 600, slimMin: 300, slimMax: 8000, slimCompact: 3000 });
export const KEEP_WORLD = sxT("YQkXElwd3mphmweOVlfHEfPhTqXs5ZDl0nlFJfUavjmkGMim74YfUy");
const clip = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const KEEP_FACTS = sxT("h0WF1Ipdwi5bd9Vhg23eDHCMPpWcLZSFz4mJl7tr5wEmS1Za1Z5q-2PFvkzX8OY41r_H0qXCW0LbP4");
export function buildMoveInstruction({ cardName, keepName = true, keepIdentity = false, relations = "card", extra = "" } = {}) {
    const name = clip(cardName, TASK_LIMITS.cardName);
    if (!name)
        throw new Error(sxT("WZGfQfW7PspWn1WzbT92vdDl"));
    const lines = [
        (sxT("9A06fX0r28DMmPochOKWlJyW-PIMbjsV-nv") + String(name) + sxT("gFN-EH--tglZ8s2bhakdKalMzq4yKPARE4gIJHUNV3mR0qT9I1VfUy")),
        sxT("_SHFn5OBl0lcqgBp1VcnN4ZyUZJSFIDIsyFQZHeGijyespRdrXnc7M6t3aLtNtHAV7BILg69034z6a5qlhfJJrEIEC_69w6c3R29o9Kvyky_T268"),
        keepName
            ? sxT("MZ-wol_XUI1K_n5XBLcjvSkEIjVnewqklEL3LUM_m6dhFdo5G9qU-MDVxIzjc6dWlqC0hCXp4FZ45QZba-A7OIT7Nnv0yxZc") : sxT("w3WsCJbtkk_JOZ0loDEgka_SV0EBbFQwtBOcU89V8Ogopd0YwEfHNCUvrPW1MvrYqP1Os2_PaDQ"),
        keepIdentity
            ? sxT("TiHSMb-sFg6vuPSZztGyDM-7bSPeiAYXL7t8FqnR_nUzVntOutB31yhOsFZ_XxDtTwspRmGQnjavNPyGxHf") : sxT("-1uo2kw5xztuPDbXFvIBOXalxkn4c6BXRLxckIWDxjLXgRMFO6ATw9H4wCyBgkK2mTFDhmrJmzJ8x_E2Y5aZSOTjg5Oh8KitXLXoV_hm4Izk67Gn2AH_IcjA9A6azNVIVv7LNbitdaWB3GR2Fz9qEL67Hr_mKh65s57JBxrdH6PtvNTDihC"),
        relations === "none"
            ? sxT("tgkAz4f4P5iCCyXZVXAYtQ8xza7E7ow-gK851UytFoP5TvmeE5v-tMFWB4s7GK-ndGxIf3BSMhv3VmTzOkVRbd-_zi9TCZPBsk8fjI") : sxT("sQc-Nn_EGSRmKzK23o1swnZwnJMsxVlcGMfWwq33GCDswjy6rsZ5M3pJ_OnSu8BLddx420MO7q5_wLKhMD94lD2pwI0JdzADU2MrBg8KyIPj8eA2k4Ja-Qrs2eEVz5sCdiz9tf2x5BuXJpNoEok"),
        sxT("IXc-JKHG6iW2bo_RCj28nac9jzn2P6Nq44f5JvpC2BUzPynzmY3HyNT8yefytbXARGQ0QkQ1Bo8z37shJ_5C_dus"),
        ("" + String(KEEP_FACTS) + sxT("aqmIMCLExqy0DUVvN0cpNT47-DKAI3nXV1P86-8QLAgLLXSvsuZ0BmushndtLwiR2FOoGagq_O-PS0ZogB3ehCLg7jsaExZc")),
    ];
    const more = clip(extra, TASK_LIMITS.extra);
    if (more)
        lines.push((sxT("O_Suk7UH") + String(more)));
    return lines.join("\n");
}
export function buildAdaptInstruction({ cardName = "", sameCard = false, extra = "", opening = false } = {}) {
    const name = clip(cardName, TASK_LIMITS.cardName);
    const more = clip(extra, TASK_LIMITS.extra);
    if (!more && !opening && (!name || sameCard))
        throw new Error(sxT("C4YC5RIislvGz_BGhmG"));
    const lines = [name ? (sxT("4LtMM7m4hZn8opvj0GtZMwPywFgm0wvMuzgDDId94v28fjP6au530ttrPWWrA4") + String(name) + sxT("HQDI1rc9")) : sxT("Z0rHqsRDXZIlArLvk44GCFjBFE9SgHEbWaQqkZDcB_5D2M0yTqjMzsY5")];
    if (opening) {
        lines.push(("" + String(name ? sxT("YRj94QyY1nK4tHduhmG") : "") + sxT("TkxeherSmigZ5hpwyiGgAh0Y3caBob1fgnsLjQk9xUJkXnGLn54TjGuOn9DYSLJYk-0gjBg0bgR46SPiekUIfLKY4mlS1bo5kQFgEl1ysI4Vlxjhemyu92Qd0ytf2KGu5okWMT7L1_f3-53klbzP0cSqKHNDM_x9-XMvJyvkAXVr4f11vYZZnrSnjRJ8BUYaixzIq6marzb97Q_3yaW6UyieVE8UnM0Dc8-XhJD_4azD5ckZUEvYHBfm2HRsuJeZQENwUC4y8idu03a6_9Si0lrEIMK80Zo5Yub105G2")));
        lines.push(sxT("Eo5JcRGKjxd_PtPVAU6rkKftjKiJ0vGuPnFkiXlhiEkJ46sDOMr2N7hkjyzEc5iz-Ru78V9yEI5v4IX6mt1aCinJpRQ9M9VYxIGDZHxGNRyQj6q0--_12_uxG2-E8K0qU0NSGoNr5tW391wLI8XuGyOWi7D4daO4U9T-zbC8lVtCCIwkldihSy"));
        lines.push(sxT("-0ORZ0ZMfRjw3mI_0YEGYAiHrFBETF9MJNreDoGhfCUBRx7AZjCwa2pVAxHBBHSxlBwysGfq3X2lcTz6ZgrN68-JpBN8qisAObOa5pQljKFREILCQ_AgInUxfuwvhYgFlGsVBDtmeHUp0w1H3hcwfC1won7mUI"));
        if (name)
            lines.push(sxT("SlvA1cgEBARR_kiK0CyR3qm41dZi2pM3JwfGxwJoevcgVDNyBbljcH6WJTPR6pmXUu-iQ7ZVw8ROOKrvRJChzuF_9X7Z-yMmJa9V06ruwIHluw4lzNoylACyMObWT_uP1opW3zh5ZZJkvDcmGiMQqXsGI9a"));
        lines.push(sxT("P-9-0bKL4lzD1o5fQ-o4V0EvRzWWu_a31IsDJooHgXaQEKgyem-af8SUaaofg-pbs0G9-hjAPJWrgx-jTS8mAD22VM-fQngLxg3sj48LI_BH9fFLXZV1Cb9tSekh2b2GZ1F5mYw2KRUKzvKah-erlKVfBf_dt7I90VGXGP99m3ZkT6nP9KxCeQnK15ItrzdZDrndYAZsyOoeeJLDW04"));
    }
    else {
        if (name && sameCard)
            lines.push(sxT("VYGdcdei_78Al-igLDY-cXm8FXR9O8eRJSP6sGBbFAqLjAfQYFwqJ5VZF174pENWVePuGdqBQkll6OEqceCBQ7fBKN9"));
        else if (name)
            lines.push(sxT("HYp_rrznmEoxYmKLWdBo9NmCGf-LXcEoK9Y8tkiyR6hlfU8vcGiz57hgfqma1BHtKa5uLS_u9qMU9kQ-Io9T58HNSlCqsK_gpwY0qnjZshJCUCXlYyKG37DiNGQVpVnI40Phk3022hqP0kL8m0-LmuLTvqCbBeMOsk9_nEPGnCkt1vtM9jvvOL_9pn7__-RnRtQOeu1LlSXQbGme9DVrZU0XKz2LkJqpqY9P3SdQy2wGdmwOooVSd31rQwRR9h4kjo9GVZMyGINBSO38UuufFfG60bqUZeKzo9eLEwYdQXpgzvbBYU88a2E7RHBZ6Qqya4fr3guR54NDD0Bw7q3GCO6LBVgAW4U8MsftQ3O-ssnuSQVlLka"));
        lines.push(sxT("xZn8bj4xwpVcZrOhYc1UugVISTQZz2Z7wsHKFFV4lnqSGKpHC84CM2VegLaT_enufzceEbkCiv05q0XXZJ6ehTypI2Ye0KnRSOmlhqbhU64rvQB_5SHxeEotdy0qZpexQLjnMRMy5d4OmjtRe_dHym-k"));
        if (name)
            lines.push(sxT("IQvkWzR7ET3R21gqyZRTKTwJ_1sDjbmqTZBZKT8Z6baniIXL4m4OsozaGF0LPRmb8gzVX-FFI5FKV7_xHac1B01GXEy624ihb7Gsc-aA-M_XQtUuOsX8ePookUnR4X6BipYfBywro73b8MYw"));
        lines.push(("" + String(KEEP_FACTS) + sxT("aqmIMCLExqy0DUVvN0uwqbYKWV58ObOip2dInQ8LLA3sOcDpsuZ0BmushndtLwiR2FOoGagq_O-PS0ZogB3ehCLg7jsaExZc")));
    }
    if (more)
        lines.push((sxT("L_vhLmgQYu7J_6HRxKCTFrEqZ5Wjzy") + String(more)), sxT("LRQ2l8Irb1xsnLzUlcK62ljhNPU2nlK1kzE9QId6MtnOugV9ij3EQNjkX94hlFSPxwECJi0WckmBeuEKy2gX-zkp5Zzlg1oI0WTSjmCfxCXrfQmxeq6iWJm5piseYqhsGMlw0thhZrOQ8EjOnnNyrZ3z5U9gdw3C"));
    return lines.join("\n");
}
export function adaptModes(previousOutput, { hasCard = true } = {}) {
    const modes = moveModes(previousOutput);
    return hasCard ? modes : { ...modes, worldMode: "custom", customWorld: KEEP_WORLD };
}
export const CARD_SYMBOL = sxT("tQwbz0lnEoaPXKfGS_YzkziJhxVCZW_rYN0HxKsEcNp-k7bHwsJcAlsRpbThhW8al23Mj9dV8tqBxQVcklUKqa0I73skPZqJzrdz2V09PVRDlZ1Zrzp1jTbw");
export function moveModes(previousOutput) {
    const size = String(previousOutput ?? "").length;
    return { worldMode: "reference", analysisMode: "off", nonHumanMode: "on", specialWorld: "off", outputLengthMode: size < 5500 ? "short" : size < 9500 ? "medium" : "long" };
}
export function slimTarget(target) {
    const wanted = Math.round(Number(target) || 0);
    return Math.min(TASK_LIMITS.slimMax, Math.max(TASK_LIMITS.slimMin, wanted));
}
export function buildSlimInstruction({ target } = {}) {
    const limit = slimTarget(target);
    return [
        (sxT("o8gUAhOXW9xfc023E4jMvU_g") + String(limit) + sxT("txL7iZLiypyHKHSBZbdlwJwX8aR-xd2iLecBsncHQwnEeIc6G5UvdgXnNom-KZdtrobKH_OlJ8wK3vKfMmdWBgaXKN9")),
        sxT("VIBH-82S5qNzQdlFc_ECVhVzgw0-vJJDEk1QN-S1dGgfgL0IvDFYVDiQqcOftVTDjZCd4tK6XGkI29evbF8bcK_URMl4MUk_AEoEJFSM45BdTM-7DKtMiRBb-P8ZEqffnFSMnuvruif4mjb_cAu4J-9qgBuzMOgWJn2TqmogpoMB6I"),
        ("" + String(KEEP_FACTS) + sxT("hgtvUaH7J-EF2pRE8mB0pmyEJUiPKPEw8dfLxl4NYV83g1LccIPfUy")),
        sxT("2uLR3ynFtLHRuzppqNAAU0bhpZR_y4bwo77Y_H7UEWZy9OVfOuOWw_OpEQ9ZPHQyA9rA1NBEa5LzTWL6ltmtwfGBHd_m_HPcdBL0DIXA-XBk_JkTr_TdPeegkSsqMDPfaAKPs4"),
        sxT("MgPiy0jvG4Wop-BRUvj_WlWzy_kStoceGfngJthMMzNpF9Wa2LCqgcoDXxqJeV-C1EA9srXa756BFnB4DXJZ7ZpHzoyGGq1GD-tuM0z0iJl28KUnqeAc7y4ledv9Y9ulicQz-p7IiZh6jyAxb0-tvjmyI9a"),
        limit < TASK_LIMITS.slimCompact
            ? sxT("k-AJyVsFQ_-Fa9_4yUkAzYG8a2C9A0O3g8RdrGq3fNikMXXoWigNl3YWFk2Rw4FscJ4o1GuvhkFW9iWiooqiWDgbuvunrz1wtGDVxZJaleZYASgK6H1oUNff92ybrVGSvo8g-Ew3weRMqaubBeoLcuBvnOYChC472_M0E8dNMsTSD3AfhLKjPhoZ9W8") : sxT("wzaW-uWfprbsp2eYst-Qjw2ia0PkI2pjPbwdPNQPY-aJW1e7OhWeH6aPBd5xbVoiI_NfV6RVBeFEfdbOswZ1MJvJesiUJ_n90UcQufDQ"),
    ].join("\n");
}
export function slimModes() {
    return { worldMode: "custom", customWorld: KEEP_WORLD, analysisMode: "off", nonHumanMode: "on", specialWorld: "off", outputLengthMode: "short", detailMode: "simple" };
}
export function genderModeFromRecord(value, fallback = "female") {
    const text = String(value ?? "");
    const safe = GENDER_MODES.includes(fallback) ? fallback : "female";
    if (text.includes(sxT("JiyAJm3XT-8")) || text.includes(sxT("J8lPTy")))
        return "futa";
    if (text.includes(sxT("Q84AJyj-T-8")))
        return "cuntboy";
    if (text.includes(sxT("VZoJvI")))
        return new RegExp(sxT("nKf70aBHZC1mwy"), "").test(text) || safe === "intersex_m" ? "intersex_m" : "intersex_f";
    const male = text.includes(sxT("z3f"));
    const female = text.includes(sxT("CgC"));
    if (male && !female)
        return "male";
    if (female && !male)
        return "female";
    return safe;
}
