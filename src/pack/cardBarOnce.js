import { sxT } from "../textTable.js?v=0.61.2";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.61.2";
import { STATUS_ONCE_MAX_TOKENS } from "./statusBarOnce.js?v=0.61.2";
import { bw as CARD_PLAN_RULES, bx as CARD_PLAN_FORMAT, by as CARD_BAR_LIMITS, bz as parseCardPlan } from "./chat.js?v=0.61.2";
import { CARD_DRAW_RULES, parseCardDraw } from "./cardBarDraw.js?v=0.61.2";
import "./idle.js?v=0.61.2";
import "./boot.js?v=0.61.2";
import "./panel.js?v=0.61.2";
import "./ball.js?v=0.61.2";
import "./statusBarDraw.js?v=0.61.2";
import "./statusBarClean.js?v=0.61.2";
const SYSTEM = (sxT("igkB_XcSANjXAsH7JMOTEjbcQABjDmdQCWhSwm4_jXbnyjeGDb8S58_VOBaVKfKP6doBAdh6xgXy-jhTgvrX4-zKZfQcTBYXY7Uyhdqd_SDL4iJTbGYyxZiFrp7CttoOJAlpfY936RmiiRkNj-legQQ0XogB4J79hJhOuEIBI3sAdMk2-W_7JoX9cyYNr_iXpYkKjNDn5IPi2I_1DY7-TviaWkOY1ATElKi707YYi2Bx1PyrNEzBZKXFCCtdcPHkncAOPJhGyRQju9u4clUHUbakZC7xET08K3PI96mHsuWMTU2cJvnayVQMg0fxGjF6-pVWsqXplhRK7W6T_g9T9xhfeWti2VLnczsFY30b0Pap6ikCho_5OaWYLspyjDwbATLKyiGmpr45dSgj5wRHha0pjpPCDj6ImkrdPoiAzYJm41pfxaGhQEWn5olkpJELwO47PG6Gr7BCVG-4GGmZeC86lL5dM4xjK3DyhZXF1nJeKZoAIo2DxYBwN6Dop0o0BjFG_Apcn6g3VhCWGsjfiQ8_7MxinFgSdeQSJy8noTX2hQdmcbQMASxav2xcQjyGHaKRbc4JRIJxNAZdAmHimEAp0jdCsaCuAxOCqfvGqFUFYexHXyXLQK55SCqhVgaqf9x05BA62yK03yYf2HK6AV-ZcKIUvpQQQZvIq2stAzYrLZoKhXCTHMr5Fe-Uoje1BC2Yb1Qsq1Ze5wh880G2cwfak7tlBdoYEVcBt1OJxfhSf6fcJe4QDhRaAQub3F4icYaXUDY0i1oxG7ErKsvUD_W8ilJrx2AcHrEtSrAgLRUNDbnzCzbnrBrPMeRlAPReyeUUQXNxV2BD0YuXENo2OrBmkTKNHPSn8R4rtjQl1oAqWrJmloYjgyeXT_KHIRjN5aJw2qgphXauINeC-hSkfAjV7DX8UhjLuMfkyP30Glm6tGMp3-Eo3GAOKYjAudEAWcE3CtGj7eAfgwU000OsIsivKw3dAivHIQLCdw28XKQTxy7SmmenVTlAU7sHPrFdN_kzLOG4NyCs07H8HKb912oeyN1v92X4ZqF5FE0NEJVeHFQi5mGEq1IICZrSsvhYVONTiw38nBSiHWzoECSWzNp1GpCUrT8DtA9AFDTN5uNpqf8pg5qseYSNlbnqEV5_A-GdxZ1i7WqG_4UWwXkzRoJx1XMCK-6lXDYMbr8DUUIxR70mgbqZOEXacNsPZCMBvT8dnkyNecaYDK9_4G5hyLjQt8FoeOKTbBd-cAXZtR6n_goX4Gf7pik9_BMxAeXIZ3-Beb3MS0WxeY7JyfJx9ASN6VyZozXLd4YTwkq5G1P7GozQP89wQP9jK7hDNSQRgZJW0sG6dtO5EUuGp2i1O5tQdFYb4fYoEif4ukQxXsNSccREOTgTui7CZ_kL7cTNWVPwfYd7G8vocRwKeGkns7pYMsDJmFsECyFvH-snjDo0l4XnaR_YO81Ab0e170amUePaCuxiPeEmynpTyo1m71kZrPp6IcJWZSOeSc7eMMijMWwjskHgnvFaTh4Lw1d6_UqQhS9J") + String(CARD_PLAN_RULES) + sxT("MkgR3ZlFZi3iWVnjs_n6u2wZ2Wc0Q6aR7MMD5ZHBQa1UABJGEEXCIhPyvTWfks9TZ06yCZyXG8inYaAvNsYCII") + String(CARD_PLAN_FORMAT) + sxT("0AaYQ3HCeZPXWByBCUVnn537CtA7Pw5msXzAphAygRkNKTwdMY0dFyWSZjgRv3CezJPF3OtmIJM0hI51BO2sdkUYdxjZRy6sj4SRb3yX8lGcaBYyUBOl2_EDg2PA41Z3mBOTkGEZrs9QFRFd1aDV09AQ") + String(CARD_DRAW_RULES) + sxT("1KFmoua-AErBTnpniXfhY58yEFaDjHDBwr0c5Q2zy5658DxOjF9VJShAqBimyshNEG6sd7tA-nTKOQxc19yqO-i-DDdfPXkc5e9j9Kp06MHTg-qzyTV9zo7t3E7Sbc7JEQlyrUTTzHQGwARvxs4Z00Zlxj96RRqRU7ik2AmtjnBsmKLyQSF-bg6a7SoEaFt1SYcDE12NtgNMKWiU3fF0G-ISi0ZYrOol_3BgoBoxNVS-i3EdYllXuc37WhXAGS0AvBUS5Km_eWMY4CyIA5ndmFP8oYrssNgU"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function cardMaterial(card = {}) {
    const out = { name: clip(card.name, CARD_BAR_LIMITS.name), text: clip(card.text, CARD_BAR_LIMITS.text) };
    const greeting = clip(card.greeting, CARD_BAR_LIMITS.greeting);
    if (greeting)
        out.greeting = greeting;
    let left = CARD_BAR_LIMITS.lore;
    const lore = [];
    for (const one of Array.isArray(card.lore) ? card.lore : []) {
        const content = clip(one?.content, Math.min(3000, left));
        if (!content)
            continue;
        lore.push({ title: clip(one?.title, 60), content });
        left -= content.length;
        if (left < 100)
            break;
    }
    if (lore.length)
        out.lore = lore;
    const names = [...new Set((Array.isArray(card.names) ? card.names : []).map(name => clip(name, 24)).filter(Boolean))].slice(0, 150);
    if (names.length)
        out.names = names;
    return out;
}
function buildCardBarRequest({ card = {}, wish = "", pick = 1 } = {}) {
    const material = cardMaterial(card);
    if (!material.text && !material.lore && !material.greeting)
        throw new Error(sxT("mmW4zDRuZ66or8znmO9yubzx1CC009HBXgMrLYe0ma9Tm4"));
    const want = clip(wish, CARD_BAR_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const n = Math.round(Number(pick));
    const data = { card: material, pick: n >= 1 && n <= 3 ? n : 1 };
    if (want)
        data.wish = want;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS };
}
function parseCardBarReply(raw, { pick, before } = {}) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const found = [...text.matchAll(/<plan>([\s\S]*?)<\/plan>/gi)];
    const head = text.search(/<(?:css|full|strip)>/i);
    const planText = found.length ? found[found.length - 1][1] : head >= 0 ? text.slice(0, head) : text;
    const plan = parseCardPlan(planText, { pick, before });
    const rest = found.length ? text.replace(/<plan>[\s\S]*?<\/plan>/gi, "") : head >= 0 ? text.slice(head) : "";
    try {
        return { plan, draw: parseCardDraw(rest, plan), error: "", last: "" };
    }
    catch (error) {
        return { plan, draw: null, error: String(error?.message || sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo")), last: String(error?.last || "") };
    }
}
export { buildCardBarRequest, cardMaterial, parseCardBarReply };
