import { sxT } from "../../../textTable.js?v=0.30.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.30.0";
import { STATUS_LIMITS, STATUS_PLAN_RULES, STATUS_PLAN_FORMAT, parseStatusPlan } from "./statusBar.js?v=0.30.0";
import { STATUS_DRAW_RULES, STATUS_DRAW_MAX_TOKENS, parseStatusDraw } from "./statusBarDraw.js?v=0.30.0";
export const STATUS_ONCE_MAX_TOKENS = STATUS_DRAW_MAX_TOKENS + 4000;
const SYSTEM = (sxT("VRL0c9i3c7v7tUXuqaJEjq8PnHeGDAb_DJXSeO7ETyW2PdqCv8YwR9zywHcY7IZ8vThO7gq5weKIQvPQLG0-GJwA6ZkiIhx1kpstKLmzkxXaQgl2UeOz8SR7a7gVlk2qa6xm-9IYFXZ1IlHabawLQl5hRWqgENfTYIpWPBB5evsZ4Twe46BjG3vNj21dt2X2nrx4aFf1S8Jp9U2VtXt23klwWiEFH3tJ2hBmdYhL9m7QkQqWqJWX1QVbFMzXXUWMcWAy6st9skFbipbh2Qub2Qc68GKGvuj2EWl2-Ur8g3-Tv7Aym7Fgd0Uzi2xkxgo4L_Fn0sJWOVJcKZNH-0ZgPRw83uuq_7pNanlNdIUAlHru9mUdte6jD3eU6tZxwGOrWstN4-PxgiNGukHAlkgiwy-Sve2WFmu38VjTEgGig7B-7Wzox__z30D-pxw1XaMAmtBiUpqQSOSIVy0IPmEgTz5MlFaq9kcK51pIx49k6wBnMf-sK7tqmhfaXlvueaMsMvyW_f4u_85RSyjhXdWCLKhMti5OR2fazkEm9vbuutVzfb2i_XBt0lFRlkZFNRH200VwyZ4Z-Y6HXVVyQbxo1zf5d9KVeQcDtPBIbH634lYzbPhZr_GwcPparOzc35Z7IxnPSy9SCfRpN66P9Ym3V_M-pfLZefjpG1u06xWNan9dh38Ezfe5nikHasC9-rnx5sOGFPAcMZf-uyzYNQ8Aq324zeX2VwgmNqUCbSa8cpc78pVVdF6TpvudJM2LS4NNaO_KSk-T_3jrcmR-KWPl34GdE1DpL-VP_hhi5rOQfaDCI5cl6DNK1LNpctiTyYWHpkZ8dS-KbrcMIpfpW7op6JzCYd3DFrgmXItyodUGZZk0aLirnJiJcqQPirnUbuR9bzK9qkOCGv6AJ9q5C312ekkldAFyXMuTuaOWyCipgXF2y4yepvs_MLhpMKRUNt4SDxbRQpUJ3l_Mc3ay8gu3dPvwtzgTCWo5Qf_2F3HD-eQcmX4QsDFZnaGVqG3wtDDL7kXlhqc4RoiahbeHQSfkQH797FMeLtGbcAy6DUJy-JNkagrog7TMzh2Wi0QID7onyNrlVdRIcs3b9rGI3NCZY2lxYtIH3zXfy2QJZKAOGHnmpiC_M204xAyV-V_PBRhJG8cTyP2O-Ouu3LA3jWVT6QTGHD_MRf-c6H9Qez_5dtpn5oB75TD-bahcoF_NabJiI876RKC-npg0hUm_f8tg9AeMyKHg07RHphb0lBUe0SuI5OxbPWDYtd5ZPXJ6Apkgmi_WEojydGzNQzy-IwGRB8VAY6azSHVn-r_IKh6C3jF8KX_A7D3OuoEFgkjPhkrB7LoK7N9R_SmqFMNdQnFyS3zwbtHpJmLHIbTil_Lt6mRPJIzu2izSbC_BNQsLM2qZP1Ryno3OozferPXRNShjBAxuj_gI0kpXnD4HtcebJPRzz6SBuZFi5X02SFp5rsxIVjCoKRk77mgoEE9EEi-3pDGAlbGqvu8W1YKZ21gSmE3oXJg7XUSGdLe0rnMooyeBqHMp0Yn82pf60vszRoWNmjmfeOJAuf8IAv6782tpzgkcOpCW5vy1q26phdXCTz8XLeUnCSvJLhAyurEPnJtbiDlrdOpc3eKHudkbFnvz8LoBle3EGmNu9WzVtgzYs1PxAZVrsl9_bDeXz-aHB4-T032EW0FyXdr1") + String(STATUS_PLAN_RULES) + sxT("5Octs3mkjZviefxr3J7kGVXLSyDsWNtlBZF5LHXhm6cHc_M4LihJ2kocgsI") + String(STATUS_PLAN_FORMAT) + sxT("0AaYQ3HCeZPXWByBCUVnn537CtA7Pw5msXzAphAygRkNKTwdMY0dFyWSZjgRv3CezJPF3OtmIJM0hI51BO2sdkUYdxjZRy6sj4SRb3yX8lGcaBYyUBOl2_EDg2PA41Z3mBOTkGEZrs9QFRFd1aDV09AQ") + String(STATUS_DRAW_RULES) + sxT("s6NhiIdZtOmXCR2nI7-YIF8XSLZboeKnhRHrcgDnDicCKTvLw1rJCbvuZIlChtY4DOUSsndPgTVxdr1f2I_k0jHNlzSKnH7wngZr4Up2e65CgIn4DhmO7dmca_PSWXQA3TGk6BWfahXYj_fptPU8_g2dwi694wlHQMtKq-5LQumh-BcImbzAm9Nc4z0-0UQDsTXSMZZsJ6UWInl09fC52TKCI9wSEnn7T_NjvddU3gt9ez0NAY8TthunmJcJ_yPCWa2m-O7SVza"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function statusShape(shape) {
    const name = clip(shape?.name, STATUS_LIMITS.shapeName);
    const how = clip(shape?.how, STATUS_LIMITS.shapeHow);
    if (!name && !how)
        return null;
    return { ...(name ? { name } : {}), ...(how ? { how } : {}) };
}
export function buildStatusRequest({ persona = {}, world = "", wish = "", pick = 1 } = {}) {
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
export function parseStatusReply(raw, { pick, keep } = {}) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const found = [...text.matchAll(/<plan>([\s\S]*?)<\/plan>/gi)];
    const head = text.search(/<(?:css|full|strip|item)>/i);
    const planText = found.length ? found[found.length - 1][1] : head >= 0 ? text.slice(0, head) : text;
    const plan = parseStatusPlan(planText, { pick, keep });
    const rest = found.length ? text.replace(/<plan>[\s\S]*?<\/plan>/gi, "") : head >= 0 ? text.slice(head) : "";
    try {
        return { plan, draw: parseStatusDraw(rest, plan), error: "", last: "" };
    }
    catch (error) {
        return { plan, draw: null, error: String(error?.message || sxT("XhOKpGhcSuz4Q9wXfRO0fTiyvjsb4lLo")), last: String(error?.last || "") };
    }
}
