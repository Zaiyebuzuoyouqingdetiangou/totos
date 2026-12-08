import { sxT } from "../../../textTable.js?v=0.17.3";
import { GENDER_MODES } from "./gender.js?v=0.17.3";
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
    if (text.includes(sxT("J8lPTy")))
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
