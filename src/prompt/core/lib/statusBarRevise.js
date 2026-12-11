import { sxT } from "../../../textTable.js?v=0.31.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.31.1";
import { STATUS_LIMITS, STATUS_PLAN_FORMAT, statusKeep, statusPages } from "./statusBar.js?v=0.31.1";
import { STATUS_DRAW_RULES, STATUS_CAPS } from "./statusBarDraw.js?v=0.31.1";
import { STATUS_ONCE_MAX_TOKENS, statusShape, parseStatusReply } from "./statusBarOnce.js?v=0.31.1";
const SYSTEM = (sxT("4Zq57plhY0qoyywqlXHFj0uSnT9sc_NJqVfJj2ajnStiZzaZLNtsFOuMygHz2tLkx29veZ_u6VUSCpYy0mprQHHvHchdZvQUj3DolRLpYb3h4pE_Y_cR2GdHonV1moelZEOeQmOnkniF2wwRcDgrVr5VqwWUqs3C9cFh2A9GG7sZHO1yu7hvi5Kv806El_AXOpfkrIPwVSegh77w3dLkVjHiVO9SsQF54c4LWvBAfLxoscKKwOfq8lCNQwR8PeZO6MSeCiF4b9m5GQhoCfGpBz83E6lq-EP7Pp-ppN8Fy7sOduHrEU51npFhGunVuw5Sfm_YAbSs0rrr8FCLoO48yTexJvMIaAQzbkWgIaiqmQpW_qRYTiIRzXp1QYkClPksg_aeBe2VrVgMt4SeQeJHCDsb5sPBPNSzKJ0oC54IKlz9B42jKqBKMAnz_CAACdFSZeQ7lkYNwaRYO4bLP7weKuC_YPJH9ptaotT5nn6lsKoGWlR56qrJZNQSHWmfL18vKPtNIapRcIQ_JAH128lQnRGhHmgCrLmApSDeET0VJ7LI4bWr4uOX6FdCtpb4rubk1-J_Z2NvGtCYzR0jKthCpAnFkLMIGK-uCEngE9UOoIMqEuN6kFRQwTROdVQZBWQ4JAGOAo5-fJuWjh8T1cWRRkZX8DXsPGXsYP6Orv3g6U-iF2Wb6nVaFBFjh5floibtntHIEw76Qux_neWj5OMKBltSplYZj9EINjlgeHDI1Ul1eaxod8gTw9Te3zIZ7NiTewfYJlPfn-e2EP05S8jGj00POeesuv5-CaHSL0YmaijNOBXVQ9r5z2WrldFNIsiWVyn4wOP2EKjHq5oKDV5TlZe5HbMFsNF9Tamh7h_SsCJwXWjiU-l4V45ykwCgrMOIivJ7ASBHclD_ZQ4mOH4FjNb_ZDDvInIRkE28-jD0qBOu-p75TXk5ANERmPXkec6vrPSk9BSLi08_7eZiPlJLgM3LJDl8BzbblMCtskDYB6W4-1EcU6A_y7t6kbydOGeMNXLpI8JC-WhnuvyM79_GE7SdWNI5j0I1WMmgP87hcXOkkPwLV44A1MdFh6pkSUAo-G3nXYmH8WsYUdtE-mQCshKJ4bMcdp09kLx7AShPYFl3AiP62bqjhT44UdHL16MDNlBLL8voRyieYR_Az89tW2GJD0CktIiYKYgUFQ-UUeTokPLDEJ6u2CGIC-wqpl6aUJqDvQB9c7bnDJzc49ZR3ihKj0YGlQ60scr8q6Q6ftWviASJ8BhxXS0lJZOH3VvAMFEy3KwIk9Ic08tYSCxppS3Ytzhszl2WtkZGC07CWRKqarpAm_YMcYFrYH6lEq2ivLnpMUFyzhuWfquLqhw8FEUYe3IMsvmjZPtX-ZH-vCt6rTKFU7kDvMqbjs3aApwQi2PHMjNaS1sQC7PFBWSIhPbjQXzvLRsmN0u3_p9TIpnEIpeFD5ppDKL9NzrCONXBWAA0_5QgYmoWDt7kKWNqbYpH05dTSvlMbflyNDcYwUsziu3xDLtvCMzQW6t7CF_UjEhNWCI-IGm-HV_cIrgFQMi-W-Ja_YRpzfcZTPjd1lnPvBbecQSVGrKLmkhrUnXCX63H4Sl6Q5gu8sjuaeY8dvkCY6mJm-KwfByOtz0NxQ1nFea-U8M9q9MvY5O1mazSAUp6NarfmARbRIlPz3517HkqeGD3e8OVx0FsG3FxLeZlWXzNwty0T_f7k6_7KRPBFr5Jb8dwLw5khuMcej0wvrDSU2dZPxON2f7jMh5Hsed26b_sgokG_yAvbSnd8cJXcMT5L0zeHry6t9Lv8anK7ptY3roUs4KQEEHI11mk8IRQ2ssrP2_j1GscWslfywtS2-WWj1YOW33TlvF9dWEQ2uI7btRiobGbA72tMK3xXHjDM-yymNprD6yLFgX0hnq8U6E02JK3c1Dx_hg5f0dYCijjUJWM9bOFNkoJdSTRHepU5N7Y8UuLRMiJQEsGUXMhdcgUO48bYayH9trVtMyzjHOvWsN8kPvZoCstvmMaTzTaV2JypYonuA2ply9kcbA2g9NQTQi3vYf-PcLxkaSGdJa7YeB5JEhWiuakkPCIcDhR4Q1kb2U1o9ZVyHudPJ_RhI5EAGDXxCIRbwCUIfpR8jaC66JeGwe81TGqjgqm-fJWqtX2i9Kwq6yuDZJncQju-M397coiRHA_lgw1BHqCUNFEi8vkN4HXu8CQ3q2azLbIWqZ3xV7jECQ05Yf9LoEePBdPWlqTfdAJW1pYEiU7_wNoQ0zNkm19DmLh1vnw9V97vpa7KGdBMeYwsKGLLdi1CVUNiTf3gsGF9KLsuzQyrw6b4JMnjrycRSGnhasHRX2EhjL9qzsICU7OXPeQt6Z4LOihzjkrj9jmCHLkSYOTcPKDGUfAEJ_jnddEQgPlfdxu3bsb2Kecwh2fghAUIYEn75I1wJnniXp2CXZLxf4Z3AAyrSLy_oAx7UYBaCxCBr_YnFjbpqg3xTjTiKxX_AiVrgdxMqxSzFw-yxX8C-BFqN8GuOEciFp4Zk7eTBckiUl_bLhedhHQG_u0c2_rhXWzxYm6486G2_LzsgDLtS75wXNHINqdzEKoYxNoabqouqks5MD1s9VG5xrBXaF-qEaUkQpqagYorkssQZPnLT_ZHOJ6YiuqV4fHaWF3Ox_pwc9Cj8gVt-Kmw5SV_dd9HDHXLufKknCCtTkSyWIcse2_Hx4oiWrI9rSkg_KA5FWIwBeS853F7Z4HiVcz_-kA8BOdx5ruzcSTbn8tUalBHoMstr2mk8zIZz5wKlsYkstVHppha8qp_dYtxQaqsIe9M9oukyRno5JsnVXVjIAz") + String(STATUS_PLAN_FORMAT) + sxT("XGjoBjxdOWgk2C4c299cVN1jc7Bk2AaYoBHzcx3VJOQB3ag6jBMneYicZB_u-I0kx5Qgj4") + String(STATUS_DRAW_RULES) + sxT("o9kiH43JVFh1vWsSvVpqPrdCzFUTScpZXlQPfrzfFvOV0_KGnwMRCFuYiiw8BESfEn_OvIvz540w0as7xCO8rabNoODbI-ikUZPspfmB40Tccz9buVYfnf4CErooUrwA9BxIuDI-UI2YEo_R1E4mzsw_Y3xWNOAiBTIWmLFMcQnMkzBFWXZHwB0dU0C4g0TW873yC8uH-7AGOdaCXyOa6NTfOsveSNNsKcwjp12A5XF9-e9wqgympAlqI9ub7BwsfmlTKKPySlQcSGmXA0OAuGIXzwWwq5raVi90LH7rw4It2QPRdL0d10E56IW4cxVYIGP2Zj1UhezuUw"));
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
            items: plan.items, keep: statusKeep(plan), pages: statusPages(plan), ideas: (plan.ideas || []).map(idea => ({ idea })), look: chosen,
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
export const parseStatusReviseReply = (raw, { keep, pages } = {}) => parseStatusReply(raw, { pick: 1, keep, pages });
