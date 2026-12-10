import { sxT } from "../../../textTable.js?v=0.25.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.25.1";
import { STATUS_LIMITS, STATUS_PLAN_RULES, STATUS_PLAN_FORMAT, parseStatusPlan } from "./statusBar.js?v=0.25.1";
import { STATUS_DRAW_RULES, STATUS_DRAW_MAX_TOKENS, parseStatusDraw } from "./statusBarDraw.js?v=0.25.1";
export const STATUS_ONCE_MAX_TOKENS = STATUS_DRAW_MAX_TOKENS + 4000;
const SYSTEM = (sxT("goub_HQJMKRneuQ-g2PpRUc8GJW0pnS_1m3edyk8Xut0cNmEMnChL0pdEh3jFIZNsDm1IX7mVdL8ir9riROZVA4AxNQWLS-NntfAzD04KTeDs0jfvF7r87WjaIwtC8sYksuehuqLpNgEBitpmu6SG41oLEz_d1B65RPEM99dcw64B_2C9-YnOYTPp9doZKaFgOmsV5165HBZTGDjVWx_5Cc5ZiHiU58qTibyxO_sDm43rrSDnRK0yEkXB2Ir73F0Bfti4YMpLsCbWp2945aGkG67ttWm901yFUgn-Q0jq1t8LwqQA6vqj2PckZ3_3sDDHcwvRQSAyjWOqtNz3qf2nwQJ3gGU8w-TD3Ys31KqlhaFWxeK44J1S6MW9Iyi042VCLbmhGHBNiZf9l7G8EtduzLsyIIUICCvl73Ftx5GbOcy0MM8yjLx-ZCbZnIKgn2OQGvExfgoBAqh9p10NLifi1S2glppepSL7sp40Odogf0_RQWbXzivcfsmf1T1CVump37WE0QWQofhAgNeol93HVzbDCLj4cohQK3dQaafl1Na2zNksymdFYoeXHAlyJQPSQoQR9r7fCU86BPDeCaBl5llqXi9hvZO-AR-KSp-j2Bpi4t1xGscCTNZWg7zFMxnN0XmqeXxQU-Sw3Ve9gbDFSL1Gi_k4FmiXAUzfHuV3bEDqu9AnR5raLvuTJFzKus4c6Uy-FhMdQNKSY4t_1Go1iTuHd_SzhsBOSIRwV4S1Bd9Mul4ddYQi02iv8tuaEnLk5xEbbquuedgD7BxYX2hGqWAJsjUP1yprzhe9_HUO9TPgK7cfE_rohQF_jiTyWw-00m8xSUZZmSfPk27X0YjO_thYLgk0DsomIgnzcUqT1_mwWBSv3twHuLfi8esMez1VVOI6Cg_WvDa9vHYjK5MmaJeeuQx46bvrXEuVr2Tb14UENHHYvtIwvT-WMl6aFJghF76jenWj68-rhRyGKn4c6sQzfmbk_lG1IGvUODb4Um6f_k-_vOjq5_AZ2qUyoc-61B69ZE8CZr9PN4YSQD1jcZOrifDykqPCIjxZj4gffgso8DA9R8dvO11yNIw_IEfUgmJ6iPy0KamPqsQbmtOtkToCaZbnt8FbE2iOI1orTF-bzu0I3Wr0vB_sJnsbW476PQGl2R_YCklemtoksJWVtQxCIE-R8-_5GRpkg7Pz7ubOjzEfIPJ7HOEFpq5EDf4-JM9AVqYWrXTMKLngDqMU7xIgWFq6y65NkOoTA3iL0UOnlRzxqZwHX_aYSksOmdfKCaZAvFJMVbQ39hpYQo1zdBhQaF2oodkcYvmW-XK5jZQrxLGo1vP75iLpbUPSN9gV8HS6PUgS2xCDfVWpxKxV_K3z2emrUbcAR0QbZnbonu23CMdel4H5F1PTwtliZfeP93OOiW4CZ8") + String(STATUS_PLAN_RULES) + sxT("5Octs3mkjZviefxr3J7kGVXLSyDsWNtlBZF5LHXhm6cHc_M4LihJ2kocgsI") + String(STATUS_PLAN_FORMAT) + sxT("0AaYQ3HCeZPXWByBCUVnn537CtA7Pw5msXzAphAygRkNKTwdMY0dFyWSZjgRv3CezJPF3OtmIJM0hI51BO2sdkUYdxjZRy6sj4SRb3yX8lGcaBYyUBOl2_EDg2PA41Z3mBOTkGEZrs9QFRFd1aDV09AQ") + String(STATUS_DRAW_RULES) + sxT("s6NhiIdZtOmXCR2nI7-YIF8XSLZboeKnhRHrcgDnDicCKTvLw1rJCbvuZIlChtY4DOUSsndPgTVxdr1f2I_k0jHNlzSKnH7wngZr4Up2e65CgIn4DhmO7dmca_PSWXQA3TGk6BWfahXYj_fptPU8_g2dwi694wlHQMtKq-5LQumh-BcImbzAm9Nc4z0-0UQDsTXSMZZsJ6UWInl09fC52TKCI9wSEnn7T_NjvddU3gt9ez0NAY8TthunmJcJ_yPCWa2m-O7SVza"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusRequest({ persona = {}, world = "", wish = "", pick = 1 } = {}) {
    const text = clip(persona?.text, STATUS_LIMITS.persona);
    if (!text)
        throw new Error(sxT("meT8KoEDTVjKBvSdcX0RV4z9fsIwLNt26JYpyxnKxB_fjPNvdOMGN0Y5"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const n = Math.round(Number(pick));
    const data = { persona: { name: clip(persona?.name, STATUS_LIMITS.name), text }, pick: n >= 1 && n <= 3 ? n : 1 };
    const place = clip(world, STATUS_LIMITS.world);
    if (place)
        data.world = place;
    if (want)
        data.wish = want;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS };
}
export function parseStatusReply(raw, { pick } = {}) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const found = [...text.matchAll(/<plan>([\s\S]*?)<\/plan>/gi)];
    const head = text.search(/<(?:css|full|strip|item)>/i);
    const planText = found.length ? found[found.length - 1][1] : head >= 0 ? text.slice(0, head) : text;
    const plan = parseStatusPlan(planText, { pick });
    const rest = found.length ? text.replace(/<plan>[\s\S]*?<\/plan>/gi, "") : head >= 0 ? text.slice(head) : "";
    try {
        return { plan, draw: parseStatusDraw(rest, plan), error: "", last: "" };
    }
    catch (error) {
        return { plan, draw: null, error: String(error?.message || sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo")), last: String(error?.last || "") };
    }
}
