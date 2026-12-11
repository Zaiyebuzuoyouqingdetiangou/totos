import { sxT } from "../../../textTable.js?v=0.33.0";
export const GREETING_TITLE = sxT("GuN2ZWWW");
export function normalizeTarget(value) {
    return value === "char" ? "char" : "user";
}
export function applyTarget(text, target) {
    return normalizeTarget(target) === "char" ? String(text).replaceAll("{{user}}", "{{char}}") : text;
}
const placeOf = (analysisMode) => (analysisMode === "off" ? sxT("TeFalhFubt2WtagY56DdLnSo9NwEbpjq-AC") : sxT("s-uyTgi8qR3vqDgoeILZcBfkmwIF9H5DiZ5MxiHD3LEzfI"));
const GREETING_RULE = (analysisMode) => (sxT("suuLqw") + String(placeOf(analysisMode)) + sxT("O0hiirLXSuKvhv8HmXZR_X8IqQzobNyBqQD9A6WzOta") + String(GREETING_TITLE) + sxT("1x2jcYrSevwE4oD81868X1Ij4cYCIdELX6ZZkWKXPdzasG-Dxi2cjbZQQWi-HYNKns9Tg-SPvVYRnqDCwQz45GDJBlKo264VAy7p11v1kyW29ZrLhKpgabRSVbHFOp7fmfmjTiXhFwujXYAftN-ipf6PhyqNWc3push0YS5n0eA8VqD0AC_vHzy7UtVBYmSn1d8jbEC8rOpuekt1gHZJtZOwExRqk5RUI7d_dzz_rtft6V7gbhOc6qapGS9iROb5idzeQzmuThyETnNpvRJ0Q2OH-XiuSf3lsHY90zVhyOo0D6a2MDlg8tNrwiHG-tEl-Nvs_Gv8YGGWURQVvBuWbVRhq8ZDD7Y__0g31ctUdFOvQtH8txM9TiXSjr__Hg61dbi50ocz9QYGf9fnZBVMGb9I9tY2LCEFltHjHRWbBIr7i__RU9tTxWPi6bR_OF3PIo1ABqdAQkb2Z21B1ZkH30FBjotX75QS6rGAp2HkzRRULCQ4Y78rN2t31MiRIj91SGOxaqeWiNsGpCRmFWiG8vnG-fw-RcHiuNb96wHYkyCLt4c7sDNUcz9-6ILrd1AVZ2gHAh2xPG35uj9c1_nb11n24qxzd_dbaqifFNWN7wiq6TLmf0JE7mIbYZjneqKvih7tFqNk6N9n5utsu89bA4_P39zKoMlJ3AprdYisRdIPqmlcbVAsHHWeWpBgd4z8HlVkdrRuipcCXV3v5pZr7FTI4BRj3VoLWMbX_Gec3ka0BIhWWz7QJTeI") + String(GREETING_TITLE) + sxT("AadprA-j3RlGVsNU0yyJax_8SfdpTusVZlJggK0lYlyOgxI82bZwQ3esHsoQFqUEdrWdnaGsykUS74tamyVVhMs4d6puawgwAsngj-NOiakhgJlrK5UI-Ti-"));
export function buildTargetPrompt(target, { greeting = false, analysisMode = "on" } = {}) {
    if (normalizeTarget(target) !== "char")
        return "";
    return (sxT("FLQRqB2XeL7rL5PVDpj71DpxhmDqWoh87IXPMKtv_ZpJACfhYr1hrmv4I9eBkIXQb_Cfp7GuCeW-85W1EU7Ja4UhUXYulwiF_0LuOpjb4Kvsern0W39TJmXedaO7D6sC8rHNqou2f2v_3MGebgkIkA53kIfzZG9yD43riMaNC0HG7roXyVEUE0nOmMqb3emBpYkGCIDUtON58A2xRTXWYw9hNnBi5pchQuEKTfw-bNtdVEWohXMT1lL57qQqQKpb-h-SZbdn1T_E3NNAYxxUGBwY0hhRQmc30WbZUEzb4ufmSWFnVgRsixk3uKR36ZdssHxTtI2wVnMnHgqcDr4ZYAegi_-IUFdt1sKmtJagRpXeJwVNxtDuS6lfIykkFWEZeM2W6L95h45-aSKutGEnzOo0i311S5bZTyCV3YOJLIJtgkRA1fWP-xR3H3EpBarwMBQCxDR_hSBHAzwNUXAjkfnxIznLGsxXL4f9YGniuVdgXl_bFvgs_kEYIcp9jxZTz7Zufmb3FAduT3Y2fOTf6rCPj78RF0kVgoJN4SQGvyv-5H_KRu8UQcpXZOTeMA5UupdzJy4FsKwybeAOFqZDnY3aFuPf2pZ5MAcosVgOL1_ym3lzAlNaq1sI-OoHeu8_OTHekDfiacaPhlLBi0kCcoW_Yk69dol-_0BIQ7W3LTHlj0jhqgAdwTExzAzNN6WZ07GWdwyjE-EJ70WoJEYhQa_Qxq1SVmWxBgLnBQNw-VKA8UJJAvrhl3I3FvF3UhsW5RhX4kmPAXd5RHSx602UiQq4YoxKTGbXjGArvO3wNVQd60mI1KhYupoPtrY1xQt9dqzyKYaqezp_Omar6cKPZm74CpDiViDIDrDE3wGnqV9xyQZIsfi_Kd8wbOUOdNE3kaUp5Fdq-NornZ8bAr7a7FJ34PgUA8wW_6Zux0Me2xRu7WVtiyzY3uIvEH-CtOTrh0bZceHwcY6ch_ZAtBWMnHlY1-e3U2a4ojvADTx_2bJuBGCpnujzJEa2L4JEiznPqEFT60aJtySaky") + String(greeting ? GREETING_RULE(analysisMode) : ""));
}
export function targetUserLine(target, { greeting = false, kind = "generate", analysisMode = "on" } = {}) {
    if (normalizeTarget(target) !== "char")
        return "";
    const head = sxT("Yvl_MuZgVVDrwXXPRGPLWTH6xa0jEeDJURKn0DYtaE3273pG7kOSSIH8GEv1HOgNMh3Q-KrW4joeApaTMhYPul-dYkngg_Ou_G8z_uE_YT2Wfz3L47jL6C-C8YG8DJDI");
    if (!greeting)
        return `${head}\n\n`;
    const tail = kind === "continue" ? sxT("MthJf8o731mBCiBn-uUicybi4vYTuXuJAsfg7QKYCtsUTxc1fcm") : kind === "rewrite" ? sxT("XNQfG5CmcQ2WAllNyPtCHxUb3SvusYHx8QA4j-H1CcPGhwOF") : "";
    return ("" + String(head) + sxT("Nl9") + String(placeOf(analysisMode)) + sxT("d6GR7fFSzqzXucHzcaG") + String(GREETING_TITLE) + sxT("fQDQEE6L") + String(tail ? (sxT("sE7") + String(tail)) : "") + sxT("GkDTdb5a"));
}
const HEADING = new RegExp(sxT("3ICe93QdOEDGFwUxDI8XQAeEF3gOE366E7MEYx-eYE2T-TUPw_83OiQ6r23BBlYIEow"), "");
export function splitGreeting(text) {
    const lines = String(text ?? "").split("\n");
    const kept = [];
    const greeting = [];
    let inside = false;
    for (const line of lines) {
        const title = line.match(HEADING)?.[1]?.trim();
        if (title)
            inside = title === GREETING_TITLE;
        if (!inside)
            kept.push(line);
        else if (!title)
            greeting.push(line);
    }
    return { body: kept.join("\n").replace(/\n{3,}/g, "\n\n").trim(), greeting: greeting.join("\n").trim() };
}
