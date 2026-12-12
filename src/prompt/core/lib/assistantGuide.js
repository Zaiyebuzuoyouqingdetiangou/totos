import { sxT } from "../../../textTable.js?v=0.38.0";
import { cleanCustomGender } from "./gender.js?v=0.38.0";
import { cleanCustomLength } from "./length.js?v=0.38.0";
export const ASSISTANT_SETTINGS = Object.freeze([
    { key: "genderMode", label: sxT("zQub44"), help: sxT("mjRqTI7kwFmmF0AG04fptvIq7jD_e4pq75-2_9OplTOTloVyVxsETOREaxj6co8j-1bo8ADpIP2XPp6iV_y2hCcGXmv9CRxOSwafjI"), options: [["female", sxT("CgC")], ["male", sxT("z3f")], ["intersex_f", sxT("-UaYLCbqk1IG1TnGOG_F_1Cw9slL9w")], ["intersex_m", sxT("E44AruBrL7zlXTNZJQa")], ["futa", sxT("JiyAJm3XT-8")], ["cuntboy", sxT("Q84AJyj-T-8")], ["custom", sxT("lJCvd_Dpq57")]] },
    { key: "healthMode", label: sxT("-lFgFfTE_Af"), help: sxT("qB5TFQsWJ3DhDzCO-_H7kl_NSYVyN4dN7rxYURWaHvs2WO_ue3DOi0pfvBhQ8fdFYFo37lghcYhVPWoBI_h-lMD5ECP_lUoMA6PMrCDQ"), options: [["healthy", sxT("MOd7f3PzyT0Duy")], ["tragic", sxT("JMwtfEcY4_ePuy")]] },
    { key: "traumaMode", label: sxT("ivwQ6dD_IDRZ3LKW7w09MFt3LQyj9y"), help: sxT("MkAzdpCjpnWz537Z8NMVIoR845zcaJ9wXj98ALJW7-I6x6XSVkTKfhXgqdj14a_8dXhk7sjfJLVrrs-7"), options: [["off", sxT("CgU")], ["on", sxT("4l7")]] },
    { key: "worldMode", label: sxT("F5A71t66"), help: sxT("3MaNmb7Nq42U4U2dTW6ADERhhQDaay0v27mRgV2ycNp-kT9QSV8d4dE6skJ4CUv2f1h_UT7sAZ9df5H-VKVebZU-qwXQYm1wyDdhVveZPjPVdiYRVzVIqoSc"), options: [
            ["reference", sxT("1i1Gw1L_-ZkyPoqX")], ["custom", sxT("lJCvd_Dpq57")],
            ["modern_cn", sxT("yHvMu7d-XZHr1OOl")], ["modern_hk", sxT("nGJPn_u-xCk")], ["modern_jp", sxT("nGJPnpFxxfC")], ["modern_kr", sxT("nGJPnpuRg58")], ["modern_west", sxT("nGJPnj36ZzU")],
            ["future_city", sxT("AtYqMGB08Ak")], ["cyberpunk", sxT("xlM_dgbONc7")], ["space_colony", sxT("VQjIts9zPyn2EcW4XI1rT-ZY")], ["future_zaibatsu", sxT("S6yT7Gk6zJpIZ_om61a")],
            ["western_fantasy", sxT("hsZrX4")], ["ancient_cn", sxT("UeJPnjzkhcU")], ["medieval_europe", sxT("Kwa3Gnlbnx4HlI")], ["cultivation", sxT("5iWRtw")], ["xianxia", sxT("2e9uPw")],
            ["apocalypse", sxT("BQTGP4")], ["fictional_city", sxT("GtYu9kB08Ak")]
        ] },
    { key: "wealthMode", label: sxT("zPRGfM6zK6k"), help: sxT("c32N2ebSAh_yZQOQCGZhbGYPBIczBLaoVR6duLLb6klFMqsANts47iK8C7O66Zu4mKw"), options: [["poor", sxT("mZBCDswzfS1JRmnImjDCtw")], ["ordinary", sxT("utB_uaRxq57")], ["middle", sxT("BZfXnmjv_Af")], ["affluent", sxT("U8GgvDwzfS1JRE2jtLgrt4")], ["elite", sxT("8smX3ZtFTTy")]] },
    { key: "villainessMode", label: sxT("AA3A8fdq_AJdVC5jUwZVpm8lSq01qEqd7AWphugJlbG"), help: sxT("0sHFwWhAeJlqxaYlU020EEciL0kz66fKBrFiLfW0lpjrBJO31eEfRcPDPEfBB3N90x2Ja5w809hnE14bxHf"), options: [["off", sxT("8YJxKy")], ["light", sxT("isI8X4")], ["standard", sxT("rQEk4y")], ["strong", sxT("NhRDQI")]] },
    { key: "momaMode", label: sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), help: sxT("nPlXOLEf-cKvEhBLmvBUZi0z5RvGfXIJECmyBWBZgdu7YS8gXPms1jMn3rI"), options: [["off", sxT("CgU")], ["on", sxT("4l7")]] },
    { key: "detailMode", label: sxT("mQf0iZRFKAk"), help: sxT("2_id6C_wgFaMiryBfGCFNo017O7Ggn6cF8DjPIvdnovMy2xCscFTgksk1EPFF31xzJC-p4"), options: [["simple", sxT("9p25Ay")], ["standard", sxT("rQEk4y")], ["detailed", sxT("ELKkY4")], ["ultra", sxT("tXqdvnBe")]] },
    { key: "outputLengthMode", label: sxT("RlnudY3zt5k"), help: sxT("Lqptrzh49FqKXGB_qMqUBKyjBuhGqn0sKDPa-HLanEIcaWIQYnskYeuAJXoIei9jf27Hj7CsCtqWrkiSgQq1qO2IarPjP_jJrLeFRLYeNRE2mGo-GNIHC2Sc"), options: [["short", sxT("bUNhq9F3tUPkGY12eDBNdCkuVIdZxJqBCcpcqonB")], ["medium", sxT("35dhq9F3tUPEGY12eDBNdCkumIdZxJqBCcpcqonB")], ["long", sxT("AyWGtRoVOEhmmwHTG_lN7KRkMzUEEdjOhWEiUy")], ["custom", sxT("o1Kppv_A")]] },
    { key: "adultBodyMode", label: sxT("8etSuvj-GivFEUdw"), help: sxT("RhfXjU5_TkyFXgbMRPBtPKhW0yU1muJA02OpuJOmaatVFAdgKohfUy"), options: [["off", sxT("HABl17LD")], ["aesthetic", sxT("BYzSjI")], ["detailed", sxT("fhKUDy")], ["explicit", sxT("ppPXt4")]] },
    { key: "nonHumanMode", label: sxT("osQunjtOvuU"), help: sxT("6eEa81VBuM2qSADwl-FWdtjCvqj-4HsA8Nc1RqJX_doXMDM75a7NhlMRsYrJ_kvwqqJ4CL7wHtKmxsRaqlZXHzepYXYMqGyxlR_ZUAU3Ea9"), options: [["off", sxT("HAAtSBjc")], ["on", sxT("aH8sDw")]] },
    { key: "analysisMode", label: sxT("OSjCgpD5UfC"), help: sxT("HonyDACq3XupWoe0zEYEIu84EBo1cjyLdb3k5Lt-a4JW3cV8AV-eFsc2OMZYzh4wZgvV8oP0"), options: [["off", sxT("8YJxKy")], ["on", sxT("7ZWOqI")]] }
]);
const BY_KEY = new Map(ASSISTANT_SETTINGS.map((item) => [item.key, item]));
export function settingOptionLabel(key, value) {
    return BY_KEY.get(key)?.options.find(([option]) => option === value)?.[1] || "";
}
export function settingLabel(key) {
    return BY_KEY.get(key)?.label.replace(new RegExp(sxT("kYw6ZqLHmm8Gzw"), ""), "") || "";
}
export function cleanModeChanges(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw))
        return out;
    for (const [key, value] of Object.entries(raw)) {
        if (key === "customWorld") {
            if (typeof value === "string" && value.trim())
                out.customWorld = value.trim().slice(0, 4000);
            continue;
        }
        if (key === "customGender") {
            if (typeof value === "string" && cleanCustomGender(value))
                out.customGender = cleanCustomGender(value);
            continue;
        }
        if (key === "customLength") {
            if (Number(String(value).replace(/[^\d.]/g, "")) > 0)
                out.customLength = cleanCustomLength(value);
            continue;
        }
        if (typeof value === "string" && settingOptionLabel(key, value))
            out[key] = value;
    }
    if (out.worldMode === "custom" && !out.customWorld)
        delete out.worldMode;
    if (out.customWorld && out.worldMode !== "custom")
        delete out.customWorld;
    if (out.genderMode === "custom" && !out.customGender)
        delete out.genderMode;
    if (out.customGender && out.genderMode !== "custom")
        delete out.customGender;
    if (out.outputLengthMode === "custom" && !out.customLength)
        delete out.outputLengthMode;
    if (out.customLength && out.outputLengthMode !== "custom")
        delete out.customLength;
    return out;
}
export function settingsGuideText() {
    return ASSISTANT_SETTINGS.map((item) => ("- " + String(item.key) + sxT("T67") + String(item.label) + sxT("sRW9Hw") + String(item.help) + sxT("xdSqNlla") + String(item.options.map(([value, label]) => `${value}=${label}`).join(sxT("4qk"))))).join("\n");
}
