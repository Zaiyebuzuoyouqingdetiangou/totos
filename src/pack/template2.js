import { sxT } from "../textTable.js?v=0.68.0";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.68.0";
const TEMPLATE_MAX = 12000;
function normalizeTemplate(value) {
    return typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim().slice(0, TEMPLATE_MAX) : "";
}
function templateTrouble(value) {
    const text = normalizeTemplate(value);
    if (!text || !isPromptExtractionAttempt(text))
        return "";
    return (text.split("\n").find((line) => isPromptExtractionAttempt(line)) || text).trim().slice(0, 60);
}
const last = (analysisMode) => (analysisMode === "off" ? sxT("IEQAm04eu1XKHkqXMlM2Ug5amELhdeiOXowsu1aLxsbvRjWsUKSM9w") : sxT("h--mRvKuAjhom7E5mEzxxwEKox5cFUHlEsY-zvKoYs6hlq9jEd7"));
function buildTemplatePrompt(template, analysisMode = "on") {
    if (!template)
        return "";
    return (sxT("0CUzoYlI1npSH1r1LxiOFSngPcHH_kFVqzEEJUSmbcBhN9CxzqXfUAjB_TRHqCox56OvWX4tFzgfLNuuz9KR8Ciw4ap216Z6S27V267Wqqz11trr-r5Hjr8huxVNqsK1G21tn9TscNiz-qimMrl44J9n37YaxPowCIc3muP4wj-SL8i2_4yNXvqVN_V4HIN0fkIwLV6rsCw84ZH91SbGaStt0NcvNLwsTIcCbGe0KBPuX8upGI_BrUliOnaP8q-kanBK3Zg5N67oL4fyZ-N4WiEWA_eru9Zl9Vmy0UVE3_rvbCTJDNF6_Lnf805-s9zF1wFkuyejjiJPENQxEyBEZ7l3ZgkDEZjeAz4MLQi-qVhGhsxjFmSnLd74venziZfjz8FXRwTH16XsxMiMqA9fNWDLlV0aYgw9WTikAq9HSVcTLhCkws0zZMKc0qNx1-nDv5s1ATekJP6linYjypAGQjnKQ0mb_X2zdROOSmWsyzo53h0DYL0RJwwg5YNukbtSmuaRupCXSvpPf_I5xkLkP59hUXtXp-VKKJq640fWZQd5r0KQBEkDE0miGrPwxFL4X-2EmssWQgWQGuvxSqrxsnPT3HvAjd_53qhBCUNeW8zpA5DiDkj_CvZzcTcUc9Rq98Si1nLcqXU2FI2W76qt7tFX8chGUWFxrXdUB_Z6GAK3sm-tzwRdBbFPvPsUcaeNGifRH2xwPcEnXSHuGFubmLD0NdUzf-xRbvUXxsIMxIRy73pFmwPRnF4xqfs_JOWC9vlc70dSIvhjdbb5Zbg5JWhgXxHugWjKTmUVovJnBFf") + String(last(analysisMode)) + sxT("SOQ--1qx5oGDwBdwQRTILqYBWEfoXVg6hKxsy_17_hkLmcEfPg7zEty5C3W7wg0yYs_sf10gUUbnoqlLiQnFeLub9hy8qpsTsXTGzT_9gqjaHmdJpkKHxiNRXcF4fVs8hb-XJCFv6UXy4wUv-eaWrr9tQmT1x0qm7f16LY2i_I3pOu149QmeLOYiSH2ybDpv4cDy-u821fffmWpf6OrqcfHb3vWOHaGOtGx3NnxJ-zrQtej1xVD2ASCau-Hsl6FruSKhmfITeE9FclChb33AHs_xrKdATfCqHCjqtziUuxOKgJw68A-feQDI_yPWYEPpKkgOOS6-TFQdgiqgQGQ6UYQ91AXWJDKsv6GN4LKfWecUka8V1XjIDl2LM2-felVnGDdpvy6buKHKZYQRs--kFxVPU7zgxJw232QsYI1QjHRN8-jSBpPZ0ELhsiDtWWWaHv2hDXuEqS8pL2GPjCDhh88l2NyQc9XvUtNDlooxmFGgHo2TkpidOlEwvaOifzkc5aB28PA9WcZK-rbdth7anuqy-zT9QZxrRi-PY0EP9rb96gS7gXjzx_Hf5mYkfWV57kxXoeltbWmJDxaBarcpIlbTiq5B6Ndt_CPsKG6IvCwaeHy5q484ibsxNjD1Z8_xQ8QmXvrpKl2EbiYRREGDpDpq49pT7URN8qlVek3GCbN483AYNKGjp3D7uO77NLIW6S6NWh5NE0ievSOmdT5O1orlLI4UBy2_utEIDZq-ecoEPnl9CeTINrss9T42y0H0WZYpg3vSCqwNVei_eELyoPsI4_iPs4chGQGqKjrK6jK7YcZN4yLslPHxDjwEqgUgUmYePax8tm29_P0WdPbM2sfAudky64YcMVqtGY8_H4io94"));
}
function templateUserLine(template, kind = "generate") {
    if (!template)
        return "";
    const tail = kind === "continue" ? sxT("ZBIKODRcQdYAUL3aQKSg1U0PrUSsWXf272yInON3qGhZYxxrxYI8K--GgT8") : kind === "rewrite" ? sxT("WqVvpulxnnr4UEzH8mt6EF1UYIyB5vJZEAVfjm1YSlRFGVRCV6M9Mw") : "";
    return (sxT("IOt_p2CSPGhq3tuFrF_vf-T0_fnpfVWCet2zpZ7RmxjbVA5yFLD22gV2b6y1mBapOwDtLuLP") + String(tail) + sxT("GkDTdb5a"));
}
function templateText(template) {
    return template ? (sxT("TeYbpHl3LQdYxtmnCPaGWs7n6vz5nucdBnlw2dh5VARA4upD8Xh-OXh6D6AWfISW_98_Ubm7D1rAouqRrA2DRWRcKke1RuN-TkSDTbFRYTyQ19gkyUK6_uhfJ-xWWtLw") + String(template) + "\n>>>") : "";
}
export { TEMPLATE_MAX as T, templateUserLine as a, buildTemplatePrompt as b, templateText as c, normalizeTemplate as n, templateTrouble as t };
