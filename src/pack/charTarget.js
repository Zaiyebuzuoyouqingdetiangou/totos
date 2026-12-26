import { sxT } from "../textTable.js?v=0.67.0";
const GREETING_TITLE = sxT("GuN2ZWWW");
function normalizeTarget(value) {
    return value === "char" ? "char" : "user";
}
const KEEP = [sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("EY4rfRyzwyGVEiXJbPJ2T_Xk"), sxT("OJ-IzMARIu2P3TXq")];
const CHAR_SENTENCES = [
    [sxT("EhlkqFK3NvPHGzg2SsAcduYR2yfK4KZrlGF-JKbX"), sxT("01f2esd0JkEhbkhG1s91HljjkhL_rR5m")],
    [sxT("RZ9XEU31Pd4M9XA1u-AzFzzucXQty5OXRxAL0XK4Z0MfFvUsGcZK03kOPyx7i3Ui"), sxT("rprdwX9U0yHYYMtJxc-SI1cVBaeeqwqcclPV48Fe7lQ1m8C8dLWmqBLFJLSm_upVz1j3qZYXYdGqSCIiutCIdZxVOLm02kvoSGsLz9BbEIM_g8kjRAU")],
    [sxT("fQgTzKEuixxcP3TlhylNo9EHkxIn2Mo4Zx8qNn-sALE3fw"), sxT("XNYy6EITfH4NYsVGEj0VWAOynzs0WbTTTlyxdHSLAiD-62Rq")]
];
function applyTarget(text, target) {
    if (normalizeTarget(target) !== "char")
        return text;
    let out = String(text).replaceAll("{{user}}", "{{char}}");
    KEEP.forEach((word, i) => { out = out.replaceAll(word, `\uE100${i}\uE100`); });
    for (const [from, to] of CHAR_SENTENCES)
        out = out.replaceAll(from, to);
    out = out.replace(new RegExp(sxT("Hqu6sMmkEYveef-rnn7pGylLbtKg5-qlNHF2LeAh1zulc53bVogOG2wdNBv"), "g"), sxT("KP1LiUOkVTf")).replace(/(?<![A-Za-z{])[^\S\n]?User(?![A-Za-z}])[^\S\n]?/g, "{{char}}");
    return out.replace(/\uE100(\d)\uE100/g, (_, i) => KEEP[Number(i)]);
}
const placeOf = (analysisMode) => (analysisMode === "off" ? sxT("TeFalhFubt2WtagY56DdLnSo9NwEbpjq-AC") : sxT("s-uyTgi8qR3vqDgoeILZcBfkmwIF9H5DiZ5MxiHD3LEzfI"));
const GREETING_RULE = (analysisMode) => (sxT("suuLqw") + String(placeOf(analysisMode)) + sxT("O0hiirLXSuKvhv8HmXZR_X8IqQzobNyBqQD9A6WzOta") + String(GREETING_TITLE) + sxT("1x2jcYrSevwE4oD81868X1Ij4cYCIdELX6ZZkWKXPdzasG-Dxi2cjbZQQWi-HYNKns9Tg-SPvVYRnqDCwQz45GDJBlKo264VAy7p11v1kyW29ZrLhKpgabRSVbHFOp7fmfmjTiXhFwujXYAftN-ipf6PhyqNWc3push0YS5n0eA8VqD0AC_vHzy7UtVBYmSn1d8jbEC8rOpuekt1gHZJtZOwExRqk5RUI7d_dzz_rtft6V7gbhOc6qapGS9iROb5idzeQzmuThyETnNpvRJ0Q2OH-XiuSf3lsHY90zVhyOo0D6a2MDlg8tNrwiHG-tEl-Nvs_Gv8YGGWURQVvBuWbVRhq8ZDD7Y__0g31ctUdFOvQtH8txM9TiXSjr__Hg61dbi50ocz9QYGf9fnZBVMGb9I9tY2LCEFltHjHRWbBIr7i__RU9tTxWPi6bR_OF3PIo1ABqdAQkb2Z21B1ZkH30FBjotX75QS6rGAp2HkzRRULCQ4Y78rN2t31MiRIj91SGOxaqeWiNsGpCRmFWiG8vnG-fw-RcHiuNb96wHYkyCLt4c7sDNUcz9-6ILrd1AVZ2gHAh2xPG35uj9c1_nb11n24qxzd_dbaqifFNWN7wiq6TLmf0JE7mIbYZjneqKvih7tFqNk6N9n5utsu89bA4_P39zKoMlJ3AprdYisRdIPqmlcbVAsHHWeWpBgd4z8HlVkdrRuipcCXV3v5pZr7FTI4BRj3VoLWMbX_Gec3ka0BIhWWz7QJTeI") + String(GREETING_TITLE) + sxT("AadprA-j3RlGVsNU0yyJax_8SfdpTusVZlJggK0lYlyOgxI82bZwQ3esHsoQFqUEdrWdnaGsykUS74tamyVVhMs4d6puawgwAsngj-NOiakhgJlrK5UI-Ti-"));
function buildTargetPrompt(target, { greeting = false, analysisMode = "on" } = {}) {
    if (normalizeTarget(target) !== "char")
        return "";
    return (sxT("UDgvgM-cTvzPJDEtCl_q8Txc-TxADKBCO3b6USCDlxHdIpaXivjYPyfIR9tVavv-ujrqia7k_U_5wP40HKNn5_lvp0Kps0qKKkIGnkgxKJVeiCJ-L2-6HaGP8PO-hkUcEDE8F4LWL3II-fCbAYzl-ISSOANXNb6TcHwkQEaYdebrfzk0OaI1FTBcGyDstqAJIbv3e6Rd4BbQ3bC0BSdNB4PVqdTe7mQzCbt9oESgAgyp55RPKIN7Zk2Jk7xM2m6f3bgq_33gqjJEpL7Uji0vYNcjEdne-wpy5qCNEF2DQKtvSQxzHv0ZdtnXZHJTqZnJnRnweOGHKxs8OKOPpmjIPg0oivVbODETpviD8MnbPR_3PSROqGie86gV9DA6w3J4ijfsajOqjms0fKCW1XOS0DLyKZTvc0f4s02mbHK6mysvqgSDbw3pvbQirhq5xlOFncx9iI3gfecKiMvI4IHKtkE7F-THRflEmLwu-l7BnsVWS25vF5pxHLXkqls3XpJ3QYwnXsUYUb43vz2ZqfBLVMz7C5C0Y90M0qvFU731B3yr94oTFnwMhb_xzQVSSD5B8qeGM1h-27tAJYufQek97HTQL701ujQQlXg055Pe4xV-gjdt1hSC1k5RK0e5DIRzKwMxPQk-12LI988yINIScuk14wf3twt21BOQuha-thtpn-IFVdUOhJGzkzEUxahm7X7Mnz2ZEG25ibFd4BF3NWeLb7ibfcbXfAG1AR3V2QfXK7WGKMzMRiYl9_tlhJhqicfdHmc3ivNxnqF1qlX4g3bh3-IIlW1PN2WGZfh1ajjVDCbJWboaJNbyIcym7F0nJ28qQc9WcYHVGkQQxNJfEi5H_szD9FyaeDGh5nJbbjrwmMpX5QZJaxBSaQNh1Xgx2RHUOI43-5lBQ9FH1nAwlKRoI8J_LWsul0eu9ug2BZfbUt3mt4SgGFW8S7TuiO2UTpLAYYqDteZjlt38B2RaM4jPRpPu314g3UUJsFhErNfYsuKs7u-wG-UeUKO5LLbtcSqWU07t2rQ1TM8Twb0PTJyqJvP3-vvf7jsX4MlcT9SlbJWXZKLDl-2uoR7je6OBNtc_obXYfhTZz3RFf-x0D_Rh7EVwmEz680Wd_P7N3EyZxT-z0dZ9VeOp-JdTogE2WjUFRtqJUfNAv113V7qIVjrQc_0Tmnq0q1Ts4K-5HcbgVWYmZA5K7JD92r7JXkSmo3CWr8LNY09UDh1PJct4S7XxyL1Y-GNAJlaKQ_eNnESgv3SASch6R5WfW7vomg_wUX2D-DXsPH7xd6gMgTX0l78LGMJRvDYhSNRhAjliSGeQsLqp2c7X0mbqM9hkDxpc6lc93jvDF33ptW8DshlDBsB0GrbyFVlxsNmQAjwBznqt8JiSy1VT7-3zMTXf33-o4vbVFBm4SaWyjgMHI9GmqldC8wuh4bNePjG_UbyttaAraySE5WIHSQeLhYtoo-YehgvwqfmIGWu6sR0iN-YgrNXcwRrsCMTNvjn996HIs2YQ3W6YtdG") + String(greeting ? GREETING_RULE(analysisMode) : ""));
}
function targetUserLine(target, { greeting = false, kind = "generate", analysisMode = "on" } = {}) {
    if (normalizeTarget(target) !== "char")
        return "";
    const head = sxT("Yvl_MuZgVVDrwXXPRGPLWTH6xa0jEeDJURKn0DYtaE3273pG7kOSSIH8GEv1HOgNMh3Q-KrW4joeApaTMhYPul-dYkngg_Ou_G8z_uE_YT2Wfz3L47jL6C-C8YG8DJDI");
    if (!greeting)
        return `${head}\n\n`;
    const tail = kind === "continue" ? sxT("MthJf8o731mBCiBn-uUicybi4vYTuXuJAsfg7QKYCtsUTxc1fcm") : kind === "rewrite" ? sxT("XNQfG5CmcQ2WAllNyPtCHxUb3SvusYHx8QA4j-H1CcPGhwOF") : "";
    return ("" + String(head) + sxT("Nl9") + String(placeOf(analysisMode)) + sxT("d6GR7fFSzqzXucHzcaG") + String(GREETING_TITLE) + sxT("fQDQEE6L") + String(tail ? (sxT("sE7") + String(tail)) : "") + sxT("GkDTdb5a"));
}
const HEADING = new RegExp(sxT("3ICe93QdOEDGFwUxDI8XQAeEF3gOE366E7MEYx-eYE2T-TUPw_83OiQ6r23BBlYIEow"), "");
function splitGreeting(text) {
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
const SELF_ONLY = new Set([sxT("ZNY99OjuNfI"), sxT("4N2v-RKn42y")]);
const MODULE = new RegExp(sxT("3ICe93QdOEDGFwfxDI8XQAeEF3gOE366E7MEYx-eYE2T-TUPw_83OiQ6r23BBlYIEow"), "");
const lastModule = (text) => String(text ?? "").split("\n").reduce((title, line) => line.match(MODULE)?.[1]?.trim() ?? title, "");
function settleTargetSelf(text, target, { previous = "", continues = false } = {}) {
    if (normalizeTarget(target) !== "char")
        return text;
    let module = continues ? lastModule(previous) : "";
    return String(text ?? "").split("\n").map((line) => {
        const title = line.match(MODULE)?.[1]?.trim();
        if (title) {
            module = title;
            return line;
        }
        return SELF_ONLY.has(module) ? line.replaceAll("{{user}}", "{{char}}") : line;
    }).join("\n");
}
export { GREETING_TITLE as G, applyTarget as a, buildTargetPrompt as b, splitGreeting as c, normalizeTarget as n, settleTargetSelf as s, targetUserLine as t };
