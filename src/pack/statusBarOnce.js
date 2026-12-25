import { sxT } from "../textTable.js?v=0.60.1";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.60.1";
import { bj as STATUS_PLAN_RULES, bk as STATUS_PLAN_FORMAT, bi as STATUS_LIMITS, bl as parseStatusPlan } from "./chat.js?v=0.60.1";
import { STATUS_DRAW_MAX_TOKENS, STATUS_DRAW_RULES, parseStatusDraw } from "./statusBarDraw.js?v=0.60.1";
import "./idle.js?v=0.60.1";
import "./boot.js?v=0.60.1";
import "./panel.js?v=0.60.1";
import "./ball.js?v=0.60.1";
import "./statusBarClean.js?v=0.60.1";
const STATUS_ONCE_MAX_TOKENS = STATUS_DRAW_MAX_TOKENS + 4000;
const SYSTEM = (sxT("6P11nx_cxKd-cHVd1a4XhXVN10Ku_jHucoBiimBamIA7L_j6cMy3KSsV8942POWOT23vX9lato0yHkImCyN8E0XiRPq7nOUQXlOWRAMV67aJw7wqyhHL2ssH1Tyz0XQ9ldFUl-Ymia_A9Jk1MDJuvbYoYiqZGUDL-Q9_pZHiwjh8t_bBLbl13GbsEQyIBghb3RKEBNhyYeA8Zud3C_Ee5DBr_AfbhlqxVyLbX8AHg8e9vncY-wQ6bo7mnvVt1J3FAbWUAgJKSqfWq2eGs1ygdo6cXkeOlvxdZdmy2G06XYT_HlHe4AXLFpQKK0FDEG3zOrfB-8NRFShiwB_TnCdpj4WI-ytSNnKKSk5QN3YWwGKj8XltSH5BsTvkjzob64qivB72vqeoxDgl_mjcp6lJEczjH1Xt1dr-gD7QxW-G41ktkzyF3hqefAuDxkX7dByruHlVI2rOusRkdOIMHUvYp3-_GfVQ4QaBADJSXvFSErsVg81aoQoQ1mnk-YPXG2MLAiGGXUbEMV_MOfEL2oiF8ZmMN0DUPdtvBdcESE9NDF2GVP8V7ht12OeCJ9qCvS1bBdDk6b6_7RzUA5dExsbdFbM7Umu3SUBkugkReANJcxjQMOkEe1OXgEbseGn2GyzFnSUGOiic3GXxFiFvS4M3kub56PIe3DZ3x67wPA4RyPQKR352hqrxx4-jGocEHQ1Ddn_CjeM-PkVwn6IHGd_6ADMj69w9sLovif7MOyiMqapH6pM_FbkQ3x-JF82f6IPlhHEIhSgnya5lTiph44j_jMkshnTNNbUeztv9QT8eWuEaDVpNKhK5mFOzmlITE6qQ_aBqjB4064agvvp5i15SWQyHOekgCN0hOLquIqiHnVYVuppDcTUDHtJZDaIMNwNIWYxWArgX48-dbaZg7Ch95UqUhccV7Tq-CTqEMZSMrIqa88hnu6YVkk8V5uRI48L4w1DMiAn0UunpK4VOnRzNQuCIr182AWeWv94PJnam-6ZRSc6jWQbOImw7Qy46FgJvg-meAEemvE9TOc0kcKDcSAzmKeHJhqLDx_U30HI-MVHPk8zCf-ScNLg-tzDiEkH_o-iY852QyxTbeeXhT-hD6A9FrnZJUUeFxVfS9VahQvddXod6rMStc0TTQcmef60XryZ30YoCukhL-Tek_W-izd0HVgqtyYNPoBSa1Zp0I0gALVRYgSnUhcDuJxmkSEhnY3bA23yUN96BBKZ3TftMdY8mGMzL4TPTOWKvjUD61IUD424RpLlnRYpi5g7jChzPQ_TDyqvQ4qj6aW2VlfwfNXS6ZovNdn6BPNW8vup155piXBeQuRP5j7jnIL93D0aily0wNBP-SJdTFntsZ5v1_aGY_kUC9Xltm5vuRcydAwc8v3bvHXjuFw0KXz_Tp_xT_jVetH7LZkM62TDKIpYnC2jfwHWC5w2xjj6PhQ9AZeTavI_-UlvNFxHo9AampaUwDgvbpaDnpAzUyRFALZR0Oj6AMyetKooJurHPv-_Oqh-hZIj_LNO22hKJbTyHySBNBnQQIlwNI2ncPGYjDI-p7_ujyvDT1A7cxhbSaYQVkqFK037v_euV4yGXscGwBLNQ2xeIgO9-rpzDoVlh7ZuqcVLOW9mK6huYO8CD9JZDZdAe_XG7ITa25b0BiiuzI5ZuCM8s4ZIFnZLPE0Ttq-VAhF0Rd6DNRbH5-heip4s0VCCJX6Uhi2NwEmTdLcTKu3ZhWKVf-R0hOmm") + String(STATUS_PLAN_RULES) + sxT("5Octs3mkjZviefxr3J7kGVXLSyDsWNtlBZF5LHXhm6cHc_M4LihJ2kocgsI") + String(STATUS_PLAN_FORMAT) + sxT("0AaYQ3HCeZPXWByBCUVnn537CtA7Pw5msXzAphAygRkNKTwdMY0dFyWSZjgRv3CezJPF3OtmIJM0hI51BO2sdkUYdxjZRy6sj4SRb3yX8lGcaBYyUBOl2_EDg2PA41Z3mBOTkGEZrs9QFRFd1aDV09AQ") + String(STATUS_DRAW_RULES) + sxT("s6NhiIdZtOmXCR2nI7-YIF8XSLZboeKnhRHrcgDnDicCKTvLw1rJCbvuZIlChtY4DOUSsndPgTVxdr1f2I_k0jHNlzSKnH7wngZr4Up2e65CgIn4DhmO7dmca_PSWXQA3TGk6BWfahXYj_fptPU8_g2dwi694wlHQMtKq-5LQumh-BcImbzAm9Nc4z0-0UQDsTXSMZZsJ6UWInl09fC52TKCI9wSEnn7T_NjvddU3gt9ez0NAY8TthunmJcJ_yPCWa2m-O7SVza"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function statusShape(shape) {
    const name = clip(shape?.name, STATUS_LIMITS.shapeName);
    const how = clip(shape?.how, STATUS_LIMITS.shapeHow);
    if (!name && !how)
        return null;
    return { ...(name ? { name } : {}), ...(how ? { how } : {}) };
}
function buildStatusRequest({ persona = {}, world = "", wish = "", pick = 1 } = {}) {
    const text = clip(persona?.text, STATUS_LIMITS.persona);
    if (!text)
        throw new Error(sxT("meT8KoEDTVjKBvSdcX0RV4z9fsIwLNt26JYpyxnKxB_fjPNvdOMGN0Y5"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const n = Math.round(Number(pick));
    const data = { persona: { name: clip(persona?.name, STATUS_LIMITS.name), text }, pick: n >= 1 && n <= 3 ? n : 1 };
    const shape = statusShape(persona?.shape);
    if (shape)
        data.persona.shape = shape;
    const place = clip(world, STATUS_LIMITS.world);
    if (place)
        data.world = place;
    if (want)
        data.wish = want;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS };
}
function parseStatusReply(raw, { pick, keep, pages } = {}) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const found = [...text.matchAll(/<plan>([\s\S]*?)<\/plan>/gi)];
    const head = text.search(/<(?:css|full|strip|item)>/i);
    const planText = found.length ? found[found.length - 1][1] : head >= 0 ? text.slice(0, head) : text;
    const plan = parseStatusPlan(planText, { pick, keep, pages });
    const rest = found.length ? text.replace(/<plan>[\s\S]*?<\/plan>/gi, "") : head >= 0 ? text.slice(head) : "";
    try {
        return { plan, draw: parseStatusDraw(rest, plan), error: "", last: "" };
    }
    catch (error) {
        return { plan, draw: null, error: String(error?.message || sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo")), last: String(error?.last || "") };
    }
}
export { STATUS_ONCE_MAX_TOKENS, buildStatusRequest, parseStatusReply, statusShape };
