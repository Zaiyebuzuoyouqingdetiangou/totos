import { sxT } from "../../../textTable.js?v=0.25.1";
export const AVATAR_TITLE = sxT("VqYU-B5QkvXq-I");
export const AVATAR_FORMATS = Object.freeze(["nai5-natural", "nai45-tags"]);
export function normalizeAvatarFormat(value) {
    return AVATAR_FORMATS.includes(value) ? value : "";
}
const PORTRAIT = sxT("d1lZdcV8y17e1gaBKQh-gZY_F90gsawPgD8Od_pqiNmEXtqk3w88oFVbNVnp8UUwZfJ2bcslszZ_MuLUEpG2-25mona5-mbRRYrn0hWXaJ-hdfocBuwgE5rwJOot7R98gkVIDC4Wv2-hbc3caRmwB1dt1VeQLYvwa483lP5XC2XrcynVCFhvi8u6AeJaDrRP41osl8v0jxA6ColY5ltqoA3d5fyQtCDEa0sTJ9oSem8yN-tWaKMjmGmzuxw");
const LOOKS = sxT("zc3NZG0fosEQ4rT1aw2WOKPto-3tMQok0QT6Gxh73foCIdgrPvsOQpilyEY_Fg2G529WXEnk2LUb0hjJpAcmnp6d8D2WD0MaQrSxBlXVPvZ1TO5Oe078ZT6vhSpxec3rJlOQkHQyHlYgSL7ZVzqvmoLTwMnqf7RdgcJgbWg2yd2Kef2s3I3VoonbS1hCiIkxYdoiuAmVc-HOxSRRO3_ygTo3KhA1uTPg35SBNyp4lW4BNVJovTSIAAT1jHeexp246vVs1CIUuFKJF7LzuacQsGm4Eds6PMqFXr8UCGJPwrJWhB_O2LseznE38RIqjmQsIABAl7eAOZeqj1H5C6HChe5dBnnuFvU60rrKMK1zR8NDxLL1KkBf6mkE9zZCKPj_B9CMdpKo9d5nUR_5j0s4EAOUzRL1I4");
const ORDER = sxT("QGOz8UMcHBEknWfu5bvtnGR4tIE1C7HA8NIi7qqkt2PzhELNKOHugfHK-mKBEWs8LgKtL6RnoeNP-m00pYfUbFnuhSjI2AJktFHs8Gq4ONndOTDPUMc13OSMv65xIoDMT067jVq7PnWuAW0tcgy-k5cBWt0Fw2860dn1unkpZLK-41sWuy04Yhcdj7d5sxFrYvGk-3QsfkUO0UtyKs1AOPKN_vA-JqFRhy6G6X9dOdtxAS9ZqUKDlZnkVcjLbO1PQpQyCUSlUntJG7Xd3OYxlXt7Oech6kiF_n66d3Ebiy4gFbYcoTD8YcrciE-tv-7jB-tKTw");
const NATURAL = (sxT("-mJioDrD7FRhpTNIyBO9zt_jjKvB4ownahfaLf5hyoMScStbfTgBGU9ZMtC") + String(PORTRAIT) + sxT("4Kk") + String(LOOKS) + sxT("64-z0r4zp_epZcDzAZ4CfCDZ9qmhzXHqZF4LC4KH6mdnYJ3OTYAMNI0wBH4YCRBeMhO_oijASKV0aKgoZNzMX7XeigfM5isQzPuf9Wa4Fw78i0SnyhJq2o9HEb8LERDhd8kxzznVnKA0-kyy9KEXMY2m0-5o1HxLluEsT4XdMZDDz82rQqZ4W8UOEe38v-JhcAw") + String(ORDER) + sxT("rlcK-Ozm2HdXlcLfpbCHsoqpi5byToeq2gkhcYlQbllwtuUS1KyLUVXuQhRO8Cy-Amc1TpW6aDQ"));
const TAGS = (sxT("nOHyJ68ViPWuEw_nvaUsYB37BPoNq1F8QpNfRb3hhKHf4FNdPPCLZwoawhlr7rXA_FX166N839PIDDXkwBUQbd1b") + String(ORDER) + sxT("hXjt6YXjw_IL2I") + String(PORTRAIT) + sxT("4Kk") + String(LOOKS) + sxT("J_XGGItaOi9yKYRHFNUH3TO8QXTJnV1drtJyN0pM7cM_kwZqt7J1OFAOuvH8QB22_wEN91phS8_G_D-7"));
export const avatarRule = (format) => (normalizeAvatarFormat(format) === "nai45-tags" ? TAGS : NATURAL);
const placeOf = (analysisMode) => (analysisMode === "off" ? sxT("-sHD1a-qOFF1e7OO0H37izYBF8SIQPp6") : sxT("lV3zJR-2zCXJWyibOUdE-_mxtYdI4JO7PCOfL5JniYGYv10FBVCFpcMxXJBjAjlA2dXLO6m5lxC1aFTcuprApSM9"));
export function buildAvatarPromptSection(format, analysisMode = "on") {
    if (!normalizeAvatarFormat(format))
        return "";
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY2jy6jTzqCogvLZq_oj-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9h_zqb") + String(placeOf(analysisMode)) + sxT("jOmqzifQcaTzMnVfL70Q_GSKInD-B4VLHSHwVcCkC4JWiueqLjAcRvfbyCWZkTUfMLixkub4xlbbI2LBCnK4ccuTFJARne0RMRiZwQ1McYi_ZZM_7SBYoEfIU0Q") + String(avatarRule(format)) + sxT("OyCx18Y4XV3e8KQ-AUwP6HMHJqxHXsVSf-1ppJ5d4EfiSLqWaCLAES_SHHa3_uIWkMWcTG05guNHCzJLpaQrAIaankdcF6GIScdWSYmzf6TEzw"));
}
export function avatarUserLine(format, kind = "generate", analysisMode = "on") {
    if (!normalizeAvatarFormat(format))
        return "";
    const head = (sxT("M6enmgDX") + String(placeOf(analysisMode)) + sxT("B12286K3tvPGGN12WjBBkr_KBDWKzsVravp5o5_l"));
    const middle = kind === "continue" ? sxT("WqVJVixsZjr8KPWY0euX561UYIyB5PARuKOpuiaLikBRcA0mV6M9Mw") : kind === "rewrite" ? sxT("WOmEDo7Fi1TTr5OFumD9VVxKuoUSZ16fL5FpuJ0ZilEaWXSzq11sFI") : "";
    return ("" + String(head) + String(middle) + sxT("Eo6ioZOaw-DzjgeZN5QUDgD8G_Go1H8B-d-UBCLWa31ixSmhOgMf9pOIgsI"));
}
const strip = (line) => line.replace(/^\s*(?:[-*•+>]\s*)+/, "").replace(/\*\*|__|`/g, "").trim();
export function parseAvatarPrompt(body, format = "nai5-natural") {
    const lines = String(body ?? "").replace(/\r\n?/g, "\n").replace(/^```[\w-]*$/gm, "").split("\n").map(strip).filter(Boolean);
    const tags = [];
    const nl = [];
    for (const line of lines) {
        const tagLine = line.match(new RegExp(sxT("Kt95-RIOhYbgthSY_wdkz9sXIkAQk_uDSj61gdgQjvf5H_66FXiqeHkKxrD11v4qbFvvVCkdI82X_iZ4P8zo6QZ_Kozyfw"), "i"));
        if (tagLine) {
            if (tagLine[1].trim())
                tags.push(tagLine[1].trim());
            continue;
        }
        nl.push(line.replace(new RegExp(sxT("1ysMtiveiuemct6jfKgcXZtRsyeHWTgyuwGGE-gQLXFEXfHrg3YUGgtxFo0srcCcLxNgbuhtujQ"), ""), ""));
    }
    const words = tags.join(", ").replace(new RegExp(sxT("X67"), "g"), ",").split(",").map((word) => word.trim()).filter(Boolean);
    if (normalizeAvatarFormat(format) === "nai45-tags") {
        if (!words.length && nl.length)
            return { nl: "", tags: nl.join(", ").replace(new RegExp(sxT("X67"), "g"), ", ").trim() };
        return { nl: "", tags: words.join(", ") };
    }
    return { nl: nl.join("").trim(), tags: words.join(", ") };
}
export function avatarSectionOf(text) {
    const source = String(text ?? "").replace(/\r\n?/g, "\n");
    const match = source.match(new RegExp(sxT("VJYsRuvM4AsNfnROfRMgDdh3j3s3XpY1NIcIliNyddgt4gEAXQ2XsJLMZbFlaxN-jHm_xouN3yuVQwvMxPK4D1PRTUklvZAEQ7gS9yTFZcv87e_9srhreTxdkn7WSW0es_-jPY-nB-bk1TJKXoIwoeKCLr5JmQcVInYVAqgyVDYbZME7-dFuiCTSIxDdUwUgn9XYMv-q-vnU8LLZnLu5VxGBbuZPj4lP9DG2u0Z_xBNtJjOsZo7BYfV-hJsjgwwhf6OcWsfYCUaM94RIeksEm1TMd5yu21r7Lt-M3I"), ""));
    if (!match)
        return "";
    return [match[1], match[2]].filter((part) => part && part.trim()).join("\n").trim();
}
const SYSTEM = (format) => (sxT("di_UcstlOGtxDElOUqnd7Wku_2XPxn44q02Nb05BkPNMFTjJA47gEBL3yRY9-u1iMgMmNxQo0hFZG3EklaNL_r_ORxHl0wVhmGkTtOyJELYeMyGQTIcwTz6Aq8j85XdrugVYb6Drn0X0r6A1OuSieh4SjNsiBcNEsFcoVq60UAri-InP7H4H9dBdmPFvE2ztqGmb-Lrc5iPE0yHySgw2YhSdRlapxIheK9BprVzbC-XqfeY7Qv-519IYM0IroK2I276X28ZayWA3MQba8mJIeOaMeRnGjgKXc48CXxA_VXwIFfJSc7lHcuP993kzAcoRaoX8qI2e7wvaddaT") + String(avatarRule(format)) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
export function buildAvatarPromptRequest({ persona = {}, format = "nai5-natural" } = {}) {
    const text = String(persona?.text || "").trim();
    if (!text)
        throw new Error(sxT("nmwF0Ydh9BmihEnNruwsckKxW7FljFunQVwMs_TYhszyrJ5yd8v"));
    const data = { persona: { name: String(persona?.name || "").trim().slice(0, 60), text: text.slice(0, 20000) } };
    return { systemPrompt: SYSTEM(normalizeAvatarFormat(format) || "nai5-natural"), userPrompt: JSON.stringify(data), maxOutputTokens: 1600 };
}
export function parseAvatarPromptReply(raw, format = "nai5-natural") {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
    const result = parseAvatarPrompt(avatarSectionOf(text) || text, format);
    if (!result.tags && !result.nl)
        throw new Error(sxT("qJdoveRRdqCtN72ZYRF3oEqKXYzyzh4YqLu0GhdQ5mGTm4"));
    return result;
}
