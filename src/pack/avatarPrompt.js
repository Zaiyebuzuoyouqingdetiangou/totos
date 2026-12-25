import { sxT } from "../textTable.js?v=0.61.1";
const AVATAR_TITLE = sxT("VqYU-B5QkvXq-I");
const AVATAR_FORMATS = Object.freeze(["nai5-natural", "nai45-tags"]);
function normalizeAvatarFormat(value) {
    return AVATAR_FORMATS.includes(value) ? value : "";
}
const PORTRAIT = sxT("RnhXuDKQDqTOgrBl5jr-PZR5BUqYrcoc6KO3cyPK7dJfKa-TNVZWWqdaW49_yDKK2E_jeuRPQEpvh5NTzpRzn9eY_1eiZoHoUBHRxOU1-msqLPwL2mgLWQPb6B5kbsnNB1f25vlWbukCMD2lR3BO0CfxRW80Y-QZlJ4NoXE1Q_iMB6ivsyH9H5Nre0RkoTXsM0qLXxQNz7kiY1zf");
const MOMENT = sxT("paEJo85XPZZvPF060FuVrlCNgIPjA3U6hRkn6Y-ckXDr_i4zglP3LZxe3tcINx_qiKd1rdjJZmYf-yjisMJDjaZNb8IbESUmPcPM7gFnTNdDkbcU6d60kSzXEAnxkc2mCAKcFoC7ORQK07jqO0lSTaDHJc_awG8GobWPJWJ5AqsKwOOkICpPWtzvrf72PDBUMIWbaHhxh45YJxQ6dskd9AqahHGkULgQ9UpOY1x1Vi8Hn37YcTSw_PyRjWLEhx1XezT-LfutLD3vjV7DIehVUW58_E_BHUFue8VDyT175ZCc623xlSAqEK7U5EjFHbZ21gMPTuq3bTtLmnxMu2NwNPULBRYf2Cl8lE98KG15OcdWb9b1uNYSQicsEv7PblIDrjzQ_j-HpmRdEV6f74t47iYoJNuwRv6cypYiaIOzWrLJUxpbv3vVLTE_HixDKgJI4fT9yN8rWUH1OKWpR_LirNXW6e7bQHWIems0klMSW1DWCKhjRXl1euBdcsIp3w");
const LOOKS = sxT("CF1roTnXlQxlWn5Pn1xEPFGA9HKs29EVm9GGsLW5U49ZJ3vb9fanwjHztqXabA9f3uBXj5iVkytEiN8qO-Ns_gifkY7nrt4XoN_Oo4IxzWMhkJ1ZWdr42G_qcklvE8yqNrAFNSRyhR5qiscxcFqoiXJ4RiMQYfuY0yVqx_QGoaKquBvyQBt76S2tSs94MPNrTMtSn3SypkhgzqaqTHLM_BOpFZWCbU8EYKInVSlr68OwigJWGImjMaNIgkjMNo1QgtGgL1T5TD5GyRRKd7D0ddhyCEtjr4KCCqmrbuuykNcrsvnLhyZTZLkYCtB1koUxy5OF4Ur27oApKhQLgSbeljmsqhLJ1jBItiv0yBqd8vfX9MMEKglQ2TKpVSJN40DmZ0RytjsoigyjcB2dr5FAlxs9GMjc_sJ5rgGJyuDTMEQB8y");
const PLACE = sxT("GAuyGFN1upM-knxLTYOL2zwxW-CR4AXxRgM6Lvr1g-ywf4GCis_xaUyNMAYuI_SaTeE7tZ4eimjyRgfIeGjTCWVjXq9okYpaMZFHJu8MFzxrWarOCE45bbZNv0Ysqe9ls0bChi4rxZ9Dbo_Ky4BXgK3mnrTsKUcIAWt5MtWMd0gjvJyJ-120q4qmdo_ZV-O3PqwynI");
const ORDER = sxT("JCuzWV2fWFoWkU9qVpXY_JKIv0WYu1RCYQ2rvA9_c8br1ZS_k3q0nXpo2zgYJglqB8Ov6LWVp2d0fUIHiKy1hL4nVUAKw8DZ-GSqvsaFOTLzAOwf-1y_TwCPwz1a1sB6LUlK7uShNcW3jFsdYWCnBumWLATMcskJFuyK_qptnre6vYsQ_zKLNe-34CigX2rRgXsbP55pC86KSITegK0Nj6JVkGbJzxJk6fcwAubTrtVmReQH0rePAhBvPWQaD2sXh_qnzYZks3VmEdJqwdOefwHRcBJqnT-xkxFiacju2I45btnn1Fx7t4ki-Eg4ipTn_QatWPf9ZpGkDp7bIhdowEPezRH5lIwyf4fejrcFmWOj9zU9UFkpT9-VYdKN8ZtKnjxAw2RiW_GEKO7S8Fztw5xTEPHmJocN4BdTX7hOWFfuWeXkuFsmgn4E594wId5D3BjlO8c5YdsZNDiKBdSjZrlMO5hqUQcVI4IcUKnIMRuCrrBqs1t3CpwwYP2v0vX-O1bdvalT_w0HCpNugnLVv78r41888XkMNllxqxJFz8SB22F_ki6hPntLQylFIifXgFIOmnTBaXnYHgQL-W3iIauYcV8wKmUgEBC");
const NATURAL = (sxT("HPmMaH448t5YMWkuzN9bpccDo4ckNrIxSYKXHX6hShQ7PDz6QDtv5lZa1wLxUy") + String(PORTRAIT) + sxT("4Kk") + String(MOMENT) + sxT("4Kk") + String(LOOKS) + sxT("4Kk") + String(PLACE) + sxT("MQf-I3HibsfgSN-QY1XVFk2r_TW-3y0J0YJr13xx-PrO7IEZND0daHQWz4zB9zGhq0WRByhU0lv2Q0np7gKs99TRiRcEk0EeiFYPytNjZIxW_yyVSEPf6ygCVliPiygy-7nnN-Oi9XKDusP057pYVfCwZxmpJT1MMUOJ_l5tYibM3yHPCKnjMhLmEcevPXPPFCU_ELZc6EjjR6FEH9slUPIvXPcoiDe8TDy19KgYnfHdjRyHvFCLnwznHLn8y3pEN_8GtOW99-FUq5Y5K-S3s7LRim0TiD5QEuKta-QAQMRV42Np4A7") + String(ORDER) + sxT("rlcK-Ozm2HdXlcLfpbCHsoqpi5byToeq2gkhcYlQbllwtuUS1KyLUVXuQhRO8Cy-Amc1TpW6aDQ"));
const TAGS = (sxT("nOHyJ68ViPWuEw_nvaUsYB37BPoNq1F8QpNfRb3hhKHf4FNdPPCLZwoawhlr7rXA_FX166N839PIDDXkwBUQbd1b") + String(ORDER) + sxT("hXjt6YXjw_IL2I") + String(PORTRAIT) + sxT("4Kk") + String(MOMENT) + sxT("4Kk") + String(LOOKS) + sxT("4Kk") + String(PLACE) + sxT("eUUfgwU7lVT3-FOY1gtJ4-XnwMCF0R4ZfkNOGQCCUcKCuuy0KRthxN6t3EPwbQt2cn1PKjxrEHsf7BIO6Ax1VXUWPkJy3uDuGeYblGiCa0J__47-T8tURYFI9uUf4qp0SF21_lUNpj46RkgZdDMNlw2YB5FWrnHevOhBscXudhZKgC1OdfbuifxKIjfHhm7t"));
const avatarRule = (format) => (normalizeAvatarFormat(format) === "nai45-tags" ? TAGS : NATURAL);
const placeOf = (analysisMode) => (analysisMode === "off" ? sxT("-sHD1a-qOFF1e7OO0H37izYBF8SIQPp6") : sxT("lV3zJR-2zCXJWyibOUdE-_mxtYdI4JO7PCOfL5JniYGYv10FBVCFpcMxXJBjAjlA2dXLO6m5lxC1aFTcuprApSM9"));
function buildAvatarPromptSection(format, analysisMode = "on") {
    if (!normalizeAvatarFormat(format))
        return "";
    return (sxT("D4-NQT8mizEFCVku5JGuJ4cxeClUz_u5GeP8RaR85nNIipEQ3IE8nZvq4O82gjfapiZgGg6Di18GNbrYtdeaSfvGzHGsOP0AjBRiegdgLgJP1qrHgZv-hqtIWLoZ0qpZBlaoyRJ86nDvY2jy6jTzqCogvLZq_oj-_MWNJmfkCMD64GA1CYSZn71ANjIF6aLiLvy0qJfalzae7zu3M9M6UmiemkGdyvxkTvb7QZFqD28XMm6zJbVYk3nId1RRzyY8W8Dg-2o5lBlDKr3qgM-gZ9TTs3EGj8AKQh9h_zqb") + String(placeOf(analysisMode)) + sxT("jOmqzifQcaTzMnVfL70Q_GSKInD-B4VLHSHwVcCkC4JWiueqLjAcRvfbyCWZkTUfMLixkub4xlbbI2LBCnK4ccuTFJARne0RMRiZwQ1McYi_ZZM_7SBYoEfIU0Q") + String(avatarRule(format)) + sxT("OyCx18Y4XV3e8KQ-AUwP6HMHJqxHXsVSf-1ppJ5d4EfiSLqWaCLAES_SHHa3_uIWkMWcTG05guNHCzJLpaQrAIaankdcF6GIScdWSYmzf6TEzw"));
}
function avatarUserLine(format, kind = "generate", analysisMode = "on") {
    if (!normalizeAvatarFormat(format))
        return "";
    const head = (sxT("M6enmgDX") + String(placeOf(analysisMode)) + sxT("B12286K3tvPGGN12WjBBkr_KBDWKzsVravp5o5_l"));
    const middle = kind === "continue" ? sxT("WqVJVixsZjr8KPWY0euX561UYIyB5PARuKOpuiaLikBRcA0mV6M9Mw") : kind === "rewrite" ? sxT("WOmEDo7Fi1TTr5OFumD9VVxKuoUSZ16fL5FpuJ0ZilEaWXSzq11sFI") : "";
    return ("" + String(head) + String(middle) + sxT("Eo6ioZOaw-DzjgeZN5QUDgD8G_Go1H8B-d-UBCLWa31ixSmhOgMf9pOIgsI"));
}
const strip = (line) => line.replace(/^\s*(?:[-*•+>]\s*)+/, "").replace(/\*\*|__|`/g, "").trim();
function parseAvatarPrompt(body, format = "nai5-natural") {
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
function avatarSectionOf(text) {
    const source = String(text ?? "").replace(/\r\n?/g, "\n");
    const match = source.match(new RegExp(sxT("VJYsRuvM4AsNfnROfRMgDdh3j3s3XpY1NIcIliNyddgt4gEAXQ2XsJLMZbFlaxN-jHm_xouN3yuVQwvMxPK4D1PRTUklvZAEQ7gS9yTFZcv87e_9srhreTxdkn7WSW0es_-jPY-nB-bk1TJKXoIwoeKCLr5JmQcVInYVAqgyVDYbZME7-dFuiCTSIxDdUwUgn9XYMv-q-vnU8LLZnLu5VxGBbuZPj4lP9DG2u0Z_xBNtJjOsZo7BYfV-hJsjgwwhf6OcWsfYCUaM94RIeksEm1TMd5yu21r7Lt-M3I"), ""));
    if (!match)
        return "";
    return [match[1], match[2]].filter((part) => part && part.trim()).join("\n").trim();
}
const SYSTEM = (format) => (sxT("di_UcstlOGtxDElOUqnd7Wku_2XPxn44q02Nb05BkPNMFTjJA47gEBL3yRY9-u1iMgMmNxQo0hFZG3EklaNL_r_ORxHl0wVhmGkTtOyJELYeMyGQTIcwTz6Aq8j85XdrugVYb6Drn0X0r6A1OuSieh4SjNsiBcNEsFcoVq60UAri-InP7H4H9dBdmPFvE2ztqGmb-Lrc5iPE0yHySgw2YhSdRlapxIheK9BprVzbC-XqfeY7Qv-519IYM0IroK2I276X28ZayWA3MQba8mJIeOaMeRnGjgKXc48CXxA_VXwIFfJSc7lHcuP993kzAcoRaoX8qI2e7wvaddaT") + String(avatarRule(format)) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
const CHAR_SYSTEM = (format) => (sxT("IsspAhwQk8kPKsm5IH6FVc8SeQfibNL2yMkWfI1e3T_3Uc8p-MHwg-SPkuNkIgEecZHYN6ft5sSSbZqMGM1b3lDEkpPUKeTP8aJEKpMvKCfGe5Xwx_ypHDFVgzgdCZsM4o7BuGIeQVnF3CaB_ZO9hS0Wr7g8YBmzV8QQp0RgimKtcpEX7SY4LgkzXsKPPqlU1a8v-LB8-wufHc-jImCtrSbf9fxKFRZnJa7him4AzTfuDUJFy-hltoA9dlhWn9-uQe0oGmdR6ko63DuW7tB5sWiDC15RRLmS1tmC6iJ4R4D3BMgz9Ui4zraghfjug7_wpm_i6tELA2SLDs53j8Cgh3LN38Q0qkpeeGydRPb0aaHir8Hj7RtP4qZSWSno29dCAYr9eQDs5r21SEvGTfbv994Ius8NAQHEi-750dTaP8V5uMTOiTknHRB0QHCj2qyvXtu-ASNQ9TNhagMe") + String(avatarRule(format).replaceAll("{{user}}", "{{char}}")) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
const LORE_SYSTEM = (format) => (sxT("pUEzvlWMpUp__hz5qYglucJug7WdLRefReEXeM5GnHbmGnC8eL_TOvIYOApjQLGTv_fvBjm76iiG5A_0YoquOcEfwHBK_64ZQRf4hR2m8JFFzp9g8IiISBQsPZlSA5hik151qHI1fObk9iItnY5l0cFUzZxGXVR8CAC1KJm17z-OvGXN9naEsn7lQ-OWUmAGbpgWposM0U8eP4sSEO6nxc2FLDiaU1R0XF697LSCLnSmE88PR06qezR5rk797lzzZnQJGFFFyxEyDxKUs85KqOfEhkhlmcIhcKdaNIO8Ovcz9-QcH98G3AaYvdyturdPgkahwOzr4ZjZafPfr7HlayfUvbeYM4nD-nfXhW-xJPl2Eyf8XswDdYLmwU4wahiW2vEFiKj0Otcky1bZixPwPLV7MjGIQH98G1Gy5Kf-7b8NmElOqi1V7yIzOVahE9ULugqjueiV7RbyO3hBsHbocyACa1aginDFuAYUCEZabJYJh7vMq5_NH6ktJIZPZPXFjRumpyRRTusr-V2KbFJmne78y4CDG7uv5yAhLdf0229gTpBARb36CgWRoDpY5wFmiGo75fZl") + String(avatarRule(format).replaceAll("{{user}}", sxT("uXNWE__i"))) + sxT("nVbbMPr95CRKK_CFLYL6jJjJjNHEhzoc2HCRytAAYMIHN7-hAuo-FtXPM2t2EOkGajplLoP0"));
function buildAvatarPromptRequest({ persona = {}, format = "nai5-natural", target = "user" } = {}) {
    const text = String(persona?.text || "").trim();
    if (!text)
        throw new Error(sxT("nmwF0Ydh9BmihEnNruwsckKxW7FljFunQVwMs_TYhszyrJ5yd8v"));
    const data = { persona: { name: String(persona?.name || "").trim().slice(0, 60), text: text.slice(0, 20000) } };
    if (target === "lore" && !data.persona.name)
        throw new Error(sxT("S5L3iFeV45JvhPyHuZEJyDyp0XtfXL3uE_SEOXasbna"));
    const system = target === "char" ? CHAR_SYSTEM : target === "lore" ? LORE_SYSTEM : SYSTEM;
    return { systemPrompt: system(normalizeAvatarFormat(format) || "nai5-natural"), userPrompt: JSON.stringify(data), maxOutputTokens: 1600 };
}
function parseAvatarPromptReply(raw, format = "nai5-natural") {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
    const result = parseAvatarPrompt(avatarSectionOf(text) || text, format);
    if (!result.tags && !result.nl)
        throw new Error(sxT("qJdoveRRdqCtN72ZYRF3oEqKXYzyzh4YqLu0GhdQ5mGTm4"));
    return result;
}
export { AVATAR_TITLE as A, avatarUserLine as a, buildAvatarPromptSection as b, avatarSectionOf as c, buildAvatarPromptRequest as d, parseAvatarPromptReply as e, normalizeAvatarFormat as n, parseAvatarPrompt as p };
