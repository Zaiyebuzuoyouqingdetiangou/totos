import { sxT } from "../../../textTable.js?v=0.21.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.21.0";
export const STATUS_LIMITS = Object.freeze({ persona: 20000, name: 60, world: 4000, wish: 600 });
export const STATUS_PLAN_MAX_TOKENS = 6000;
export const STATUS_LINES = Object.freeze([
    { key: "when", label: sxT("p8Nr44"), also: [sxT("p8tNKy"), sxT("GpoLqw")] },
    { key: "plan", label: sxT("EGNjN4"), also: [sxT("lD_jN4"), sxT("0Hyfvw")] },
    { key: "promise", label: sxT("FJ99Tw"), also: [sxT("nj4")] },
    { key: "wear", label: sxT("8e8"), also: [sxT("Cs5_tw"), sxT("htV_tw"), sxT("apqZDI")] },
    { key: "body", label: sxT("dsgFPw"), also: [sxT("ds0mP4")] },
    { key: "hold", label: sxT("LQb2yy"), also: [sxT("gP7bV4")] },
    { key: "eat", label: sxT("VH8"), also: [sxT("4gG")] },
    { key: "stay", label: sxT("x07"), also: [sxT("lNWSTy")] },
    { key: "go", label: sxT("xi8"), also: [sxT("5semP4"), sxT("5sGqY4")] },
]);
const TAKEN = new Set(STATUS_LINES.flatMap(line => [line.label, ...line.also]));
const SYSTEM = (sxT("IA_Dca-KS0DioS69v52Yl2DkGA1NGrG0RWi8N1KnFc26ein3i8M6y5k0eyUIDhqd_JhMnglpHuCYGmoWm2othoQRWsceie7Ehk3Vgmr9QHcHPL5rp_gbyvEKO-TEPXpy8vvdL56-xumcGHAVSdBsvU09NTHjqkXhy2dz8mdja-OS9rYAxM47tLo2ojaXK5k3vwYWpDb1Sd5h5-4-G1SspFwbm9-OizyX-FbTkDsEEQtoYgx--gZtU7dP8hbwaU5DSEkgu4pLnemStpbD2R26fEU6AMQI5JHVXCk6hO5H-UKrNepVGoAaVRZYlWeQ48R8aG0wwE8zisXhyEbrGUh7qNGhtz1j22gzLH-2DttLE-efnTOYS76Ub4h6HT47FHD6tzCrqldqqEOMBhBE8shniqlpdfnKF1ZTJ99DzXJqRSdRL_ERAIMDVumPA1dUAnlW1qEBMwp-Fmwskr8mcMl0e_XmsGgJ0a4ExWjtY4hLIshNRUYphIU3rY3mYhjDUUDSdvY6HsoBJfUZy8DKSMcBI3zY4_RJgcuvg9hpj0Y3LFaHhllKDbntZlLUyOjBKhIu2dXtsG2K2XoVdZ2K7-JRGqFITXQvGneLUoI2ZxJ_tiyDnmDhCmZQ10ggyKFn5XSz-mkRuLT6xYX_zaM6VJY7VT-3GfurPpP-GGLqZUaMEdVteS2o9El6lzSYaJQjmYQ5kqZjNcAOD3jU0DEHYG3H19mE-BPs_uolDm6AuVpGoQ6VCHvV2-62RvOgSwJVaZiuPhEgtrINPF9DLNHUJuZfXmfMeYwr42cKxuHZpC8Xkh1ZpjC0wgKodBqY-ul_gHa_n-cBNqcVZDfajQDOxBXDsfB_1CRb1x2W-N0vw-q_QNpPyY68-9IJrqjoL3dz2zYOYshsXKEuVBPdzit48EJgC5e1PinqISg1SvBF3lanxzrWRyGzLN-CZsZ3AeVlQGShYhbQDS-YJCRv7zweo4hF5iyHBVsWTp4Gkh2X-M1hwlUm7uYaHnJNXrXuVTlW6dayS94nFqob2zGyIHV41E1aNIVVIvgxC-9WPzQm256YJ5NCO0ZMhXKFVCihPuPWnFdHb6-IL_GOJz6HppDX-ljxI8Cov42xL1XpyCpvyZVpGK82_lwVDJpvZ4xqW92hNDZIQWVwZTdHE5DEAn4ZJK_vQmoZE0hpBulUnCfaR8on_2P3WMbMViUPubWfpD3rjyTOq4d8RPpmRJ73SQPcAa0HC27NcWVfIA3trzeERQbI7PiB8YrFLNb0C1YhoInLSjG6hfGCf23agVaQlHsSkkS5temUfORfDSM6z7d-tESsCZ9DAlB3h31dM5kzIvltQrEoX2b1GOYuyx_vvX8eNFtk1HKK-RLogMcNhUYhIIknPOUeDTAstzslH9X4jKp9HKboZVretp26nbet-nevkWOtN9FY5HjiFV_yPXHX02aQ-41-QHdoXZuFfiabo04Qh5JvAkilzBIYYs5snDR0dOjyCiWvxwz0rVbFljBUFh3xXtPm9lrT-KgIhWEG50FUVr6K9OzlJXNok2g5Cj52H5zctdtzTy4IeJ8qFqBCCBZ7k4RT1_4ZkMih4P26gGA6dVvYxwtVHtsu925hUscW0UU4VOVGXUEY9OHGXaJFjowbyveD7kfRVXBHjrBsLQ7OY9lVmx9qk7KzGMCFhoebp25VEM9BOOEmIveC8KYBdFEg1TZdToAmjFhD2ChzBraII9HP1XnJr_kMzNeWi7zLL1oLayUlFOIx0VH5wMpEFNgiSJ5-FqshyQqMdfLAVCXj-RdrLb9SA1oKdsEEEIJeucWQRf1Fo56EJlVLRrydT_XHgSyZ-U4FKRra_93YLOfPgNmbioXT0xAmBOaJctLoFqO2jCXKWqlVWeAxgQ50HnTE4rqqLqK-j3peDI-HuWeX4Q68i4t9bnbuLMhZblQ7iZpUgB91YesZZdaEyPjCQD6QP9zKhoi-vGdD1SuxdBy-IAP9zqcO-YBay3CdwdF_MYvyhqI5f9B5lP2jYbrvk8XH9ZkGEEO1a5NavwtXsZMVTlzAwh2lcTahsrrtdWQzxhDqC87zYPYppCwkkedlihnMJVTYwjUTiDdjBMnhMOE_ETmzlXA0ht5gJ03jZfKJOf_IPejwglIt_avEirZjK-oxTFZMc6lMYSXPNZoGS97L21zYIh4hecV1veJHbBSIeWtlT8i0rJDiTpEFixqi5D391zMKXejD-nI8wL-_OZz055kavrp7Mx7tiQuniK1ZgAeqhRB779PufgV-4i4uKjvgolRXqW0UrH5YiLR7sWs4TLBFuXaLO-lmcb87h4rhXIMAaL_PFNCgP_cYlThAuIFPZLrLpiHobDHhkp_-JvJFgTmfzsmmtukdyPOdl74iTLinPidZs3Xnnl1Y9gNU4uDlZAYwn8hHTlGi5TQjN64mHSMjtIqBfLIpGn7TCTy62_nTDSzgQBDP8PDr53kC3srK2r6NkDqI8qTvIEMjDLvUGP6Ewj5WrZM6ur-2VEaAS5EQmN5_hglSMX0AeYjuoflackFe9tqXNqJI5_kqjaX8yn-3tpwjvorBB5dWSkb92tPJ4zs7P9WO0YUe0J82EOhkRZ-W5bXVf-wBHe0j16SbG-LAkukaleUFpCM65J_vZA16XPjDL-xGkNcy3K_X2YDC9TUI2SkjZ5P58t_-oXsMAyjFKwyBDl8O5I2tAixvaL2mWO2am0_n7T_gS-HhdVmS3Gl3O7Ko3N9ul0G5aX7axDO2g6umxDjC2UAZKCMUbpN1ZXqXdtJ_VzrSsf3PDaaEapT7xOEEgH_Wzs7oX0VJdo3jCQwATirt7ftXB6Y-qR9Z2Mhxnkwe41r_E_bkvn_VyE08Yd8FsWrh_-89Dt2vxK_syYBkkA2JPA5tHNIHtwZJqBxB3oSDJ5hwRL5VUAv0LoE7EbU4YpdZ0F_zNWYjo-qcziEokWiK8Dzo-48n-JOKVw8bRucMFbm5jOdKKYS-4vtCGzwcRl_zmcKtnSkrJB4iyviJ6xUtnhlxg_PtLJa0423xZmJUoTVwQt6UrZ9bdaqAlUo-krwquwT01nGqk1nUxdTnhSeO-kzkJTZ4fidslOKkixLSjLXlXdg-BfHe8UOyReHKVcCT9tlur3VVsqIIHsMuwBKsZ19XFp5GxNQJ4wBrAiS2_sTDhtBssaYPuRJWEcBEcfzBrvl49LR5OhXXnoJTrA2snupMwBHlC_Hwd28tlgIEhCrJAwQWGL44BxG2bf3pyxx6-kJ2EIUxLmLRLJiqUhxr5HpbOdI5PWD-UGE_MR_aqQzQrnyfrsVRcZ2qS_3p4XWV8yC1wGV4xcv1rrly1-mVIBeLq5mNiBxYWq8p8TIrqDvTz1PDe6BvTVzD2W_51XgnEbxVPx8i37SFE3kmBcl8C-Ow7lDcirb2TZ5lpABzeMxaaaSaW1KU6EsHbhxWTfV96eXg372P1fsxXcTvIG0Y8yVXzEK9f33HmdieLg2j7TA99AWpxLh2SmhcrrNr0A5TIX422vhIaspzlz_K2TE6duIDU2V9D1v9m081Ldwbgu1HOPeuZpdR_Sev3AaP907OG7JEz9FEWewTYel00dHgamJLO1F091GDW7nDMrnULILzQAez9a3FChskK63Cbsctml9iZz4VVUaPExkhOjrIfT8hA5TD5S20FJSsEKOTmrEURQcslKZRTUUAyVVkrrTAzitKajzcyhykVUH3Xhh8R0vN4Uqft9VsNTEpiZm5u0Hd6l1TXQIzYNsT8HsOiOOVnnBlzDerkGTo1CNwirmHBGIKkobsmNZZJVrC9T-bQInCRLHh9nrFtzVQ7qMBMV1Yncg77-b9umf1K1QwrbSjqOLRx9n7c3VUmOim3BgEtpVsg75G0B24t9PBIx2gNjS0_56Zu9Qhyubtzde2jy8AsJrXjTjcL0aPcuya3FbYQ-8bljMTLZ2bNPHqRzArYUSECWz56spjSxIoQdiuh0ACX7LbQQqSkagn0Nq7RcCy7ftpJd3TVbv1nuT0mYQ6ynnWlHJcWEy0sL2oltBdKed0Ko2xVuLE0YTYwOQrWczErsucl7G2U1l80xfVj3oxL-hNlVaYnsDehqXgxX9fJ_-LPsLHLFYN8MNKnbvATZZ5GULIuZn5qTZn3uEj_APaqHBKtb5EHcZ6Jc80ujP9fp7psz4pjWRfJmwuwYcSuiqdpVO6APzoo3Z0e0RCxXJPOy43wuiqXLnt8DF0Ydqz3Gn6k5Jg438zdBiTHIVwErcdrgyWZrMLjJR8tokxNzGk-_r1_fmH7jArRSTLuYKxK66XWkpLV0Vw2q1wfWzVx8PhJE_yL_KU7T3B19LS0fEmo8efdyS4wps9wdr6e3JKq4TPKGggqdVTSIuZYFQvTEd0zUqIU4-15UIAgIFJJylmVn6rbeDb0cWYubWPVsQzoh7VGl8wWuNZYCNnSM0NxArhLp8utphsjl3Q6whFjLCwQ0dqQqUwXkAn_obh-WZB0FuUFShyY2g0GEUYAL1aXHv-iOi1cinTA8eabu1hy45PTp90pceOMrU1xKISOegKXXKaI-vYjPv6pm0X4qvlx-EOyzxeWPNAEZ06XH4545aJaOYXH9V_NAc0XtrRobuBUcIfE2G5Mt3zVEeJExXWNoRcy2ok0IaPLh0yjU0wD-yImFR0mYhObTK8GOSdnNry6PgXM0BKvIf_bHFk-xdIW6rbtX3yYJK6g068c0RBCEv-BNxxvt6AnLPcNQvBx8NkihGLBKRjhxo0Y9F3J0ugoYJ7_28omKupdunOPyy485-JIffJa26Wy0AJH6P4zn5ZZqCvHur3gGdv13YTVYSNdDIAb4kkCDhbB870QGUfg1FzrCeKO2MtjMWPsM7vxGrJHLkgs2nM0f5jXKJkFQzUW4Qm2P3AwDKpqOG0oAvOA7Sbz3CoIKPKGE4MKaQqTliq8WWFQoHXkcKzSUvrYg3R1xpMVDnauJvC3mrZ--GeO93kuRI7y71oScLwRTH6UE6fRIV7vMtLFGC8TyY2G_BoamwLPT7AQJ2WdXsDgQU5kO5zpPCaNc_ePTqfFT_7dFOlDcv0lmxgFvqjVynoD1hyuglm-zt537r6AwQK_cuP_CU7XnViCmhtNTDsyBOTBkC11el0kEpyBriVXrv8mU8WmLHwOLttnTjSeTaeqS-GBMz5BYkJfEVVc5bbnHLOjQwjEWS4-Qoj5BM55jmVZR4BZlTdoRoGegM7aujKxQMmF63KDnn9X8GO_btpBwc6ilYdvsVp3-iZ4Gmi4rJsqMdmettPxzX1JJwf8w85XXkl2iHzzOZ8_lsolHFIA0uGC2OH3Rr_fCytYbPA_ILJLtAj80D1_A1pwmcQk_8U1O837dfeveVWT9MQuLncQ3Zmdux4N2E8g3fHjyC22PiUPHwQuIbJvB0ygAYtMciADBe157yl5B9VSoTbPyQgC3-W8ngqpXVmEXlTtwUMoQl_FHa1e_hLk8dz1SLIhNM0anhmtjq_MlMzQqbC5OPFELDSdNf7RcLyLfnA52HfGWYd6Aj-LQydaUFVOyIcruXu7il-xO00hYFTvBZZIUXqHGL85wGrdY5gIFltQGLQ6fqPeEPizptnq7jzeKkDaeKD4NxAhRJgraHSGCkxb1EWAU_J80nnAvvHufQ"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
const line = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const label = (value, max) => String(value ?? "").replace(new RegExp(sxT("6LhYw7GCpdQqFGnHCtOIC2sDTvA_ue6bPdb1qV5XnX8BPE59ibnOmVnJ7r-E66XTpuP6FB8cTJEH4EVUw1tfrVciOlrPJHswj_f"), "g"), "").slice(0, max);
export function buildStatusPlanRequest({ persona = {}, world = "", wish = "" } = {}) {
    const text = clip(persona?.text, STATUS_LIMITS.persona);
    if (!text)
        throw new Error(sxT("meT8KoEDTVjKBvSdcX0RV4z9fsIwLNt26JYpyxnKxB_fjPNvdOMGN0Y5"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = { persona: { name: clip(persona?.name, STATUS_LIMITS.name), text } };
    const place = clip(world, STATUS_LIMITS.world);
    if (place)
        data.world = place;
    if (want)
        data.wish = want;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_PLAN_MAX_TOKENS };
}
export function looseJson(raw) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start < 0 || end <= start)
        return null;
    try {
        return JSON.parse(text.slice(start, end + 1));
    }
    catch {
        return null;
    }
}
function cleanItem(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = label(raw.name, 6);
    if (name.length < 1 || TAKEN.has(name))
        return null;
    const gauge = new RegExp(sxT("VVkClCKBf-oPyzKZizyoC9ob2kWljpEFnYylHPFhFZQ-kXE66DQJ5o1ap3Zpiw"), "i").test(String(raw.kind || "")) || (!Array.isArray(raw.states) && raw.low && raw.high);
    const item = { name, moves: line(raw.moves, 200), note: line(raw.note, 30) || sxT("BqVztMhKM9tizKeXtxw"), only: line(raw.only, 120) };
    if (gauge) {
        const start = Math.round(Number(raw.start));
        return { ...item, kind: sxT("NYa8X4"), low: label(raw.low, 8) || sxT("xD7"), high: label(raw.high, 8) || sxT("Dhw"), start: Number.isFinite(start) ? Math.min(100, Math.max(0, start)) : 50 };
    }
    const states = [...new Set((Array.isArray(raw.states) ? raw.states : []).map(value => label(value, 4)).filter(Boolean))].slice(0, 4);
    if (states.length < 2)
        return null;
    const start = label(raw.start, 4);
    return { ...item, kind: sxT("nJL5vI"), states, start: states.includes(start) ? start : states[0] };
}
function cleanLook(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = label(raw.name, 8);
    const shape = line(raw.shape, 500);
    if (!name || !shape)
        return null;
    return { name, from: line(raw.from, 80), shape, day: line(raw.day, 160), night: line(raw.night, 160), motion: line(raw.motion, 100) || sxT("kaf"), strip: line(raw.strip, 100) };
}
export function parseStatusPlan(raw) {
    const data = looseJson(raw);
    if (!data || typeof data !== "object")
        throw new Error(sxT("qPB4maFdmt7FyLNvLMI9ym6KvvyfhYEbfikYpkIrzMbZjOrjdXhsNLY5"));
    const items = [];
    for (const item of (Array.isArray(data.items) ? data.items : []).map(cleanItem)) {
        if (item && items.length < 2 && !items.some(other => other.name === item.name))
            items.push(item);
    }
    if (!items.length)
        throw new Error(sxT("3p4R1pr76IFmRuh7IV2C_RQwGh0zfJy9CmaQT77BKF088d2c6gac2_Bic9el4bUi"));
    const looks = (Array.isArray(data.looks) ? data.looks : []).map(cleanLook).filter(Boolean).slice(0, 3);
    if (looks.length < 3)
        throw new Error(sxT("OCaB8boEvzyBCUUHdMgL2SA_7GB-V2FcUIiPCEg0bna"));
    const none = value => (new RegExp(sxT("OtFfA5-YoCAEAWxZr5_niuBWunzibZw03ev"), "").test(value) ? "" : value);
    return {
        routine: none(line(data.routine, 400)),
        wardrobe: none(line(data.wardrobe, 240)),
        home: none(line(data.home, 160)),
        routes: none(line(data.routes, 400)),
        items,
        looks,
    };
}
const itemFormat = item => (item.kind === sxT("NYa8X4") ? ("" + String(item.name) + sxT("1fOqesd0uzjhbDbRMddpk_A_uHhu7oF6") + String(item.note)) : ("" + String(item.name) + sxT("sE7") + String(item.states.join(sxT("4qk"))) + sxT("z-l-nVpkA3U") + String(item.note)));
const itemRule = item => (item.kind === sxT("NYa8X4")
    ? ("" + String(item.name) + sxT("X4eaSbkDxC8") + String(item.low) + sxT("C5XKz3hRyd1T3PDg") + String(item.high) + sxT("4Kk") + String(item.moves) + sxT("c-TC2L-O5YW44Udw") + String(item.note) + sxT("4Kk")) : ("" + String(item.name) + sxT("sE7") + String(item.states.join(sxT("4qk"))) + sxT("af4vnDEKUeYQD3XK") + String(item.moves) + sxT("c-TC2L-O5YW44Udw") + String(item.note) + sxT("4Kk")));
export function statusRuleText(plan, code) {
    const tag = (sxT("rU_tDuYa") + String(code));
    const rules = [
        sxT("iNDPT9dyQILGt3dYIG5SKhsRM00nhLk627Wh-Fy8vwEqUMBhFFH043YcEHZt-Ju3B8g3w5x_RTkmAOpSY2Ep2wR_1VAOMSaEP4H62X83Z4pFcdfkYkRLQiwbS5cjO-T3urjCCJh2fl4v7Eap-fAb3VBfka7tU8_q-tloig1zzwailuwgNkYZ6wknNnRIdkQF85JgBl2RNSMltZS49rCM0u7G5hCXMuTI4wNxk9jy9KkvISTrrqlT0w"),
        sxT("Efc9FsjtP0kRiTZcOPTcMsQS0bgrHLXzxl0EXIqagMgCNne-Ylzk6LZKeOJC0CjcK_aEV1GfUIltXUphl-2NNjpQsjGrfMCw1k4SfvZAIwzMPebtjDcBezhCOeVxdtDI"),
        (sxT("mKpK3Qrh0Xz2ye-1uClMA774xbr5qwQcAHfuEEdAW6fyYKCuEbtX9koSh3aG4KJvDwGzuAIj9Lbmj_j4J99hGRiq7-_PL1bq2QEsWYeaGmRo1FL05T-gOKpp-Xktn_idSg0vE-_qdI3RRc2rQygIWACOsEYynHE9cobn4ojtzqpStfPSrlDDd73t-czxrElPeCbGD0wxZGQD7euNzxUbg0NvPqVjJp5rsfZOdXB67nizjB0cLaK7UriaIGdW59FvA4W8SzSJwGBzHXZMd9rVLbDUuyutpQR_K_qsCwlfomr3gjuOSm-ohI") + String(plan.routine ? (sxT("6v-yjWPbX0ipk440i8AyY34QEHo1RScgRxn9PqurBPJNQgfWGay") + String(plan.routine)) : "")),
        sxT("nQgYBXuPviwHOTNWgW_Cxk6Y4A6v7VlT9at2_RRKYtCrU9jgSQxNLH3YPAzaD4dZ5NWGgkCcsNCdMBRvVX7OCwoEkDlkv9Ev0psDmNNT1LfPQmYMxotA_33F7s0hGllTUDPHufULtzX-Q9rs3X4LRFks7WjIqsqdvshpqf4g2BYSzDxIPXg07s-l-UNONILOzGV0u4NfLOw3j0oqdZysuRnkm5TbSs6-LnCnHMUJ5kX-_eabQ3sydwic06B4XFr_JAm"),
        (sxT("dqze1FKMQ4wK5QyhPFytSwjHMA431aRD6IAGBP0BMtH1JuyAxY_rr3EaJn07jyfkBZZHsZmttPUOFHNQU14abRC6KZJA0N4kNWWJ_FrXtujA4ojAcTfbFJUPW2EqFeKbXMRTbP5aJjoBcqw_IcLowobZRCA5843C") + String(plan.wardrobe ? (sxT("wt9CBElO2iQ6QHj349T19IOVhPy3bzfBqkD58kcVx3G") + String(plan.wardrobe)) : "")),
        ...plan.items.map(itemRule),
        [sxT("w66uHqL4non-O8fPZRPvhC4hrKFnTztHiyLNCDPCx3G"), sxT("n8gY3SgFzW63K4sNGH3Pz4aYsCBgQ-wOKLmfh-x_wXr2imq2boAgrHqGNwsRktCSUmq4pt7qNG8qQ76EeU1afI"), sxT("jKcMs97kZzsSBZUS64uFY6oIBEtE6kzgyTU3AouQW8OATxxrIsu4Y4CK3rI"), sxT("in9CBElOzMnUVO5e6ySdPLQM0XtJJXFhGCzPCZXXbna"), (sxT("f_QYIQDRta5Z8Ppas7k-VyHWhwT2jAFGnMjJxJ0ZVgrGhoBjARZfUy") + String(plan.home ? (sxT("8Jf5AZPY4vzkL2HZ2pA6XH_WWSdThztnery") + String(plan.home)) : "")), (sxT("IWwgy5uoFgEv2xMgI4d83OsKA3p2ByLRXOlQmoOkLLcY4L3SUiqWoGSlHHPjhjs_u5xJMiZh7V7oE2UNxHf") + String(plan.routes ? (sxT("BpV1tFiVrziImbMTDi-nZ43k0Grpum9gRdylby") + String(plan.routes)) : ""))].join("\n"),
    ];
    return [
        sxT("aNV1tFWV7FiDma5Tje-nZrOkte05RvyKJI9C04"),
        sxT("0Bn3plpntI_y5OBjlRlljHga_WQhrwu9YpJhlBBq0wdnwwAdvMDwqFB5wFbEIUFec7z-unoIfZHeBWDhnFSQTaemQDwYlWb9vnN0vS37Y4pvmW5ga4y8dQHiiOSACMcElQL0oabGvZCUQPI3-osm-fna8LZADxBqStflms9X26x8f3lgcMUUyKnI2vR9I4"),
        "",
        `<${tag}>`,
        sxT("Q3pN_3rJHuGHXzIjoQpE6nUqsSLkr0-Z"),
        sxT("7gYQ8P-Pa6iTAklrCzE5BmAKuDBmDVw2RokvLgobp9_lIs7y6Y1BGKadZ54"),
        sxT("gWD2Y-srkliaZAHzpMw"),
        sxT("uOzuyPokLpOWQ62zS0KpIJ5f3gG_O7bjnA4"),
        ...plan.items.map(itemFormat),
        sxT("9EjZB-srvj23XrzCwIC"),
        sxT("WfkwQcjQToOYUOHI3EAKg2f8FzU"),
        sxT("k9gGO76Jsdt9mGtRtliKBI"),
        sxT("A85i2i2-eQeFDZWb"),
        sxT("v9ANNC_hKXYWkB9PAQzvaANPnYOCn-Hg3LMErgv91QjSAHI-Acm"),
        `</${tag}>`,
        "",
        sxT("stlfn_6gurU"),
        ...rules.map((text, index) => `${index + 1}. ${text}`),
    ].join("\n");
}
