import { sxT } from "../../../textTable.js?v=0.29.2";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.29.2";
import { STATUS_LIMITS, STATUS_PLAN_FORMAT } from "./statusBar.js?v=0.29.2";
import { STATUS_DRAW_RULES, STATUS_CAPS } from "./statusBarDraw.js?v=0.29.2";
import { STATUS_ONCE_MAX_TOKENS, statusShape, parseStatusReply } from "./statusBarOnce.js?v=0.29.2";
const SYSTEM = (sxT("ZmV2_CrAmRjisk6ozevJ4Gdu1dOIcWaz3Ar0UrHvpblyNPNyKnXtEqV58FdfKEja508yMxKnBjW2tmW8Pjj4pP6dIPdwDv1dm-fY44Zjq2Vgcv9ecfwe7jYy479teZBiLlUkRLaB0eAvGu1ybN0K8W95tEIFWajmeJ7IGuwmZX5iYJSgB2duurgkooyS52UBDX45pAyUpyPY_YLHRtDBGSgbgjAE2hY1GVVu7GzVI3YehCV75E2V9QAZolVzvrmJnuIQKFkE2yZcWEWXzjoAtCEjTbo1IeEdTkqam6AEI-2qZRiSPmTvX7EJaSMO0LPEqR3xsh-fctxILXZrTnctk9HxOMs8UEgb5jIL03tjibSagFkeJFuAhzwutysVa2dy28ZlnIFDEmgyhDuncFP5bWE2CAo3ZZoYDhL08stsADPkTuAu-Qg6wlnmCumYBKBDBjIjnZ9uRyEoo6d6eYE-zSeA1PBrWavL4WDVqJCdIKTg5gwYqN5P0I-rpNOoIAuYo25qT6VWfsWEIllzl6uO6L1ONGhMQGV3QsDnQHMfSoft6rPTHp2di_1BBFzyNR7hZhlTu0_QYK3BQ76MeIew7lQRSq8V6ka3S5JXzYmDQ74F7Jer12clLyFEUkkQ3g9FQQ8S26c6rb33AyBkx1GrTEMwDPyyiI6D9SIJr4aZmPmMtNE4Cj1dwDTNHsuWlJSkzkwzI8rTE1bxzm5OPb06d-pSl2HFGe7v7I8Spl9OtiDHMrnCd5-vNeU8zUsX9Y4Cfq3XN6JtiNsEo7uUWGcRJoy7mzG5pzmb9ayjhXb2ke0HZtU4dJpQkITjjgO9CQqlgWkYxEMZSAI4opHKDuOjjI7n_jt7oxoIHvDZdfeZUz3ei-DJFxZWDZ_lfoN2024prA4hPco3zZTShXE5B7av6fjULTx7Erl3oMdHodRQ-nowqrJ6tjOei_DcSR9ELD1aAOFarPCX2rAQX9bfnvKfCx3QgYvri-5pIBcz2WOWz6bBwsD_vpwNiZ7Pdtw8MTc6AgnAoP2m8VbMbo9PA6y_9x86rZWBgSy0ngpiYfBahw9JpwRPMNHByvj52IQ8Jq2etYYPDnbBR9q6IheaTsKodWCL-vpMobPtI5BQDep6ZzUn_ROet92weUyNSJQ2mgkpxZmZmlayTsCtgVE3E3eLiHx_nNySpEsm0YGZvC8l28WWviTs1gf1OfIwu6MilDMfN8uf4EIZBKuYGkbj1Z8CdS-LOO48BMXELnKtA-k7L0Fnxcc-tE0uUtcMwXOzZC7CDgr25LK160WfwEWxE7Fx1gTO9qB7KD043BFxq5lRGZoXYQmKM1sXJNy_HhDeYv1L4riqspb6_pvku_HIIhMKGuomBl3t7aGMTNqbiQbou0dAaqpJ6_DjXmiOiBqdSG-rRvVDh8titd-274YyfycNEHvR-Wt3lfZz06fN-NRZugUklq2gBTSCrUXPcR2bdKwhMvSQjK3b-O_zKUoLGfzr2yLg3Z9nme5c0qKBJVgfSA_1EDIWSIRshJ-AQVpys02sXFCcsyprk_BhgtAubizJS9IIkOI8PP48zmWtSJP13Z4nxrn_2MGkrzpZz5yAhve_ngjsSuH0eGGIwJSRsYNDhsK_Au773Wxe2OuRH9N-16QoFdL1LfsD8r6DjNjlX5k0GaIaIs-xwcM_UyoeMB91St-QvDVe4r0sgWDGg9y2EepBJnFwhUe12dYYrL38gqckLSg5TxzYd4RQLhdHK5hbbrr2EtqbS-SCdjKJItwSc6ryPDpi8LEbnJNDSuCwow527kxpwH7ZYVgS4cggQxvrNk-MzBkB-5BZc2cUs96r2edtFAXFr_djF9X6EsARrgOQI4Jp3720OD60lPpFAaV8VOiO4IFNVcR1Xb0ShTUYcNhS5Qr5UVwi7Op2r-ReI7DUMB3MINy7tAbYvc-pVi5KHw1EiBq6KmcoW9tfA22fY6Q7db1VWtdlZj0WOFTLYFeCCFho1IGpmL5nxcs8oBmuJ4jDG6yzXZmgddv2zU_TDN8iI2XOmvKrHhWcdFZTCvK6sIeVAZSAZdvyxjK-gSvZzhWJ-gpOM68HooBHue2HfKcAzwiIdzWeLjIGtMgwjj5Bjp4UH00BjwRNpLpgRk5pA888BeJ-Pgo00z36LRqOOd-jOFy4eCedLvz-lL-j9JZfoIxynUu8mHmW1gbx1HtIvubZdMSr9lQxrclMDO_ZnuKK54bWyUb-Aj1b1BnrdpnjXbrMQWCBVyWyeP4wbEsmCVaSQTJMALuLpMC_Q-_iVyrWdFqx") + String(STATUS_PLAN_FORMAT) + sxT("XGjoBjxdOWgk2C4c299cVN1jc7Bk2AaYoBHzcx3VJOQB3ag6jBMneYicZB_u-I0kx5Qgj4") + String(STATUS_DRAW_RULES) + sxT("o9kiH43JVFh1vWsSvVpqPrdCzFUTScpZXlQPfrzfFvOV0_KGnwMRCFuYiiw8BESfEn_OvIvz540w0as7xCO8rabNoODbI-ikUZPspfmB40Tccz9buVYfnf4CErooUrwA9BxIuDI-UI2YEo_R1E4mzsw_Y3xWNOAiBTIWmLFMcQnMkzBFWXZHwB0dU0C4g0TW873yC8uH-7AGOdaCXyOa6NTfOsveSNNsKcwjp12A5XF9-e9wqgympAlqI9ub7BwsfmlTKKPySlQcSGmXA0OAuGIXzwWwq5raVi90LH7rw4It2QPRdL0d10E56IW4cxVYIGP2Zj1UhezuUw"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusReviseRequest({ plan, look = 0, draw, persona = {}, world = "", change = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("m9Iqq4qeuKiBQA2ab10moBbI1CCm0KVwWPRJJXilpmwTm4"));
    if (!draw?.full || !draw?.css)
        throw new Error(sxT("0ONQisZB-j39-OsVDcN87D7nhmk2Im44a4wA04"));
    const want = clip(change, STATUS_LIMITS.wish);
    if (!want)
        throw new Error(sxT("C4NKtqIiYgiNYOJChmG"));
    if (isPromptExtractionAttempt(want))
        throw new Error(sxT("yKoQHWS8SnYdB5ry4BsRhnXNEnl2cNOXftv"));
    const data = {
        plan: {
            routine: plan.routine || "", wardrobe: plan.wardrobe || "", home: plan.home || "", routes: plan.routes || "",
            items: plan.items, ideas: (plan.ideas || []).map(idea => ({ idea })), look: chosen,
        },
        draw: { css: clip(draw.css, STATUS_CAPS.css), full: clip(draw.full, STATUS_CAPS.full), strip: clip(draw.strip, STATUS_CAPS.strip), item: clip(draw.item, STATUS_CAPS.item) },
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
        change: want,
    };
    const shape = statusShape(persona?.shape);
    if (shape)
        data.persona.shape = shape;
    const place = clip(world, STATUS_LIMITS.world);
    if (place)
        data.world = place;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS };
}
export const parseStatusReviseReply = raw => parseStatusReply(raw, { pick: 1 });
