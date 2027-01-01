import { sxT } from "../textTable.js?v=0.81.0";
const AVATAR_TITLE = sxT("VqYU-B5QkvXq-I");
const AVATAR_FORMATS = Object.freeze(["nai5-natural", "nai45-tags"]);
function normalizeAvatarFormat(value) {
    return AVATAR_FORMATS.includes(value) ? value : "";
}
const PORTRAIT = sxT("HT-nHd3J9hKvLPpQCyz1IJyoYmLxX3vF7iCObUSX3lCjO-H_KC_x3RUJD5VeJC-nP2CK57MMdUkzv55BO9PoDYaKOwSjafJ3rVmQ33Cv5KmOpMXv8vChiVxgBU3zpt9r5Y4iQF-QYAoycPXE2BNGC5xWUqPEGsFxmEWFtf1kCoJsVIWL_exgiYWZBEPoVT7BeE0Ya_x6BgXpuy");
const MOMENT = sxT("LA2xVyM2pzsHWaYHQXo4nTYHAOTGiy05VJXbdpfASKDEisD8atB7Qly-MrSOySS1LJQldR_i8yc4Fihx91mNtMAbUpB5AIYWig6MPDJYhVzZWb8i2Dv5o25Hfek5vJi9Z0UdjZRK1-05uC0-fWTHOHpVWX7FwkSBIyjPHjbKlXkTs8FdZx9mrRt61PcDSWo1W_9CDmLab5K67zi8qCyjz18B9doWWcOEhorde_i8O5OVJDBpBp-uTEGcjRWjq3FtQ4zorQzs63VOMj9KZUCivPYoCZd-DVqsM9k6Ya6GZFC6rWeWSd_v4S1YiiMVOM_qvI3TWO-IZKdPce0OojQ4ZCy0vWWQN3C3ETk");
const LOOKS = sxT("BzT8OKOJ0tgufSqNdqFIyhrcYFQ2h59NAsBN-YluFot-37DT3E43OVo3bUr02I97nkCoGlCzPFOhA5e3K20x6aDaG2dxxxTyXANHRcct-zhCtj_Cwvqf79r3sSeqKEXiZAmhrSO7yQvf-ut12iRALXyaVMk5CynfrsCFKdSsw1ztZAaBv0xHLPq-dE6aP3GKgpCsNQz29TozAg1OyA9CrUcxJzIc7tQVr-YFD8FA2LE_CVCRX1M8uZxFelZSjSi5cxZ7eNPhUMXjJlxn5L9SDWOTF9gYlmjIyc0Rb17Tj_JkmW9RpBt4S6JJO4-5l9luu7emVD0KHsp04zM1xiRcXIC1dK0h9scELf96pTMNTb2ztHPDjvy90CFjOP3vH6l6hQwyQn5yUv5lRFKyxugafi6awuav0zEoMnzbklRg21d_8iqh");
const PLACE = sxT("rKfcbkIrQ4w55QGhTzyuSwtHMAqk18FhJIGoPl0BfXtKx0rpQnerrRtQvDhGubOPk1cSJC1aoRco8ljaU9pV317tniFTzBsL7fpSmEweOHZm2ywGwAbI3OLDWZ6XYyOuwwmoozHsU97CLGEODsoxMeORG_NhJmQE");
const ORDER = sxT("bNEC8iCZM3Do88SaCxXsNj4Ob4R_XSdJ1hFLaXzPc5C2t4QE2tsL6KI0ZYoWpQVkuJZ4P6y7aza2uenjkHbKJzxDPLSQhODHz0BJoxmsoxo5ZrM2IBfDtPZ_IJaACz_tQllgjsHsVXE5HEibVQQdpTizBUERS6rgpc028AvJAhi9WrucaXr-tFRp9y7f3WnTM97MOQUQhbco49NScmvRgC-cCytwxlomfhj32U8g0_FW8cHoFfhRhgF_Z3iewT-QbJlBOTfIhW1G-B0XWe0wYJhd4KX_NyU9Qpf47NoMPYmtvYl567XrIIw8klsyQHjurt2ZNtl9Iz929qBHlSj47PvkhRR7FgAHV5ArN50HvZbbu14ko8XPsLv9dU4ksBIG9H-hnSWnD8nT0BIyb906evcxhpa9MLkFxVW2RUCNuFB2gga94EwYGJzYL61ywMxRIcwkLGYA2Phd4cIhD2FHTELak-eCsLAaghoYdgqjzXds6e3cSwN8iTGHTaOdqezuiSOTXM0ylvzVlI");
const NATURAL = (sxT("HPmMaH448t5YMWkuzN9bpccDo4ckNrIxSYKXHX6hShQ7PDz6QDtv5lZa1wLxUy") + String(PORTRAIT) + sxT("4Kk") + String(MOMENT) + sxT("4Kk") + String(LOOKS) + sxT("4Kk") + String(PLACE) + sxT("wgZS5ERJOWSuAv41WyIEk1Ho1GpR-JCI4Yj1dHDbxSalbXrNm4C2CON3hiOR74dl_hzgs8B0pqRQHNCGD6-kQudt4-ekLAGu3mSHshz4jMYOYWEM550YyNCfpjooUTC5IuxeuVa-py2eKo0Rj64gzsw_QjolswgiCTWilgkcZyr2RcYT70I6znzOPXiimTtv879SgED_jeMBVSTRHOOwjiTDJ5H_DqNeKd63VjobANJug8WRMmOZtZ9bIauMus8Qjt5VtRPytpBYEuJO68wp5-PUaXME_tv4ddCAmMO01Bpnyf8OAD2DzHOYoO47bXImYJeoEgMliSzbGI") + String(ORDER) + sxT("rlcK-Ozm2HdXlcLfpbCHsoqpi5byToeq2gkicYXQbllwtuUS1KyLUVXuQhRO8Cy-Amc1TpW6aDQ"));
const TAGS = (sxT("nOHyJ68ViPWuEw_nvaUsYB37BPoNq1F8QpNfRb3hhKHf4FNdPPCLZwoawhlr7rXA_FX166N83mP3DDXkwBUQbd1b") + String(ORDER) + sxT("hXjt6YXjw_IL2I") + String(PORTRAIT) + sxT("4Kk") + String(MOMENT) + sxT("4Kk") + String(LOOKS) + sxT("4Kk") + String(PLACE) + sxT("bhrtyX3dqRWd2JZuvTGPSYiyV3XUmUnQNxVwX5avS9bGN0GOtm1HozIGGSvWSS7jpTQFuGeIdZHHBgShfFSATbimv0OTlFao5uTPaVYZs5ejXbe2TfFnf4_CbtHRCBHTbnIdyQLFgeFcmP_UfBSTRcK-FZaIiX_VhS_Co3m1ydlAwOxhGeAG4WWpjx39I4"));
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
    let inTags = false;
    for (const line of lines) {
        const tagLine = line.match(new RegExp(sxT("Kt95-RIOhYbgthSY_wdkz9sXIkAQk_uDSj61gdgQjvf5H_66FXiqeHkKxrD11v4qbFvvVCkdI82X_iZ4P8zo6QZ_Kozyfw"), "i"));
        if (tagLine) {
            inTags = true;
            if (tagLine[1].trim())
                tags.push(tagLine[1].trim());
            continue;
        }
        if (inTags && !/\p{Script=Han}/u.test(line)) {
            tags.push(line);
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
