import { sxT } from "../../../textTable.js?v=0.30.0";
export const STATUS_LIMITS = Object.freeze({ persona: 20000, name: 60, world: 4000, wish: 600, shapeName: 60, shapeHow: 2000 });
export const STATUS_LINES = Object.freeze([
    { key: "when", label: sxT("p8Nr44"), also: [sxT("p8tNKy"), sxT("GpoLqw")] },
    { key: "here", label: sxT("6k2r44"), also: [sxT("YpTjP4"), sxT("CQ2Lqw")] },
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
export const STATUS_KEEP = Object.freeze([sxT("EGNjN4"), sxT("FJ99Tw"), sxT("8e8"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8")]);
const KEEP_NAMES = new Map(STATUS_LINES.filter(line => STATUS_KEEP.includes(line.label)).flatMap(line => [line.label, ...line.also].map(name => [name, line.label])));
export function statusKeep(plan) {
    return Array.isArray(plan?.keep) ? STATUS_KEEP.filter(name => plan.keep.includes(name)) : [...STATUS_KEEP];
}
export const STATUS_PLAN_RULES = (sxT("SSj2x9KNaXD54d1qItCuSgkuW1uqa_7DTObiRQAoKdPfgg7olQeIvHL5OsHIDrBdlRSXJGRHvoHYOJKrtH2p1Lm_DSdJ9lGzXRyHXAav5Jm6Bj0r8KjS84-lU6FIqo1zpLVFKjhP2yAUOAyhFh5As95tjrpPUNQmHYNUjBqvD5mxTwJh_BfW9PsRKkfYNyI1N1cEwiDtUxag7aqCZV-ZyQ50uVpvtJi8Y4b83o6VyVfo9fxGsbGbadLwt6lavtFDbWi8MwMIdSWp3m2IOXiVmwkLFoZeIyLB9OhlIGHHAcQGQVqcpqEJawC-gPQarx2pl1lr4ouXEGfx5gz1tKTcFNvvhizdxVQpCzO5mjwLZQ8AeZLJoYFCLH1XwL43mGGIAkq9NlJGSv44-tsDs90tMIrv6MLshEmY2wjIeARrhPUWmdJH6hmyUVPYJkfT6VKP4DUMgaWGHxwUyrlyjCK0Abdj0cCOnjH9kg8H3i5lhK-G8rlcWh4jpttMZb1ubOxHH7CEdraYHCPx8oLh9idDwMWEYB1C7aGJeCP2SeFuAGldmXOoOAUW7rTV1JZ1Wl6EfJFoDK4SFX9NNCijt42_p0jbelTz32_lbGCkfnSVOPxdZc_2bR_fWBMCmPqfOIcHoCDaS_ytI5ST4VNRxnxGnlO4IcfOJUmK26dGoe6l7Eglkm2uR3NA_6v6XTGff6X4MO1KSkDyQqPeevYEKzfcoUoGONh6bUX8drPILmNhYNOPoatxKggqdf81AI6xWaBa2sQb30sv0kQfYJiwvktYLoGm0NqUW2Lq5kSdX1N-dT2-f6h7mQODw64THCq9veyV75WL33UgIkiKVu4bPwuVcgskJhHOC7Z-NU36z3mOLvgurTF_Kfl1OSlEKJpZExNQ-Q7T0PKSR99FDRUSAT1ykZRXWypNiPfhHNepHwmk2UB1IKKx9j0yE6AQV30_CunaUDllJKWijcU3bXyQi6f2nFlp1CfaEtqw8Z0UjwgX82C1_P4NVGdKLqnHOC2goBTELj3zRzU-uG9_VYy9Y6YjisgIGghOrYlfspfBjCN-ZjF5MU4tYmBdMmrxyb1JOjyinnXqIVKRZUFK4oM-qj8f5MwmhL8f0n0qWCRXaaOdUPcpeUdbE5PaBb62Ddw5Rn_3ltZFwqH0v07jpT92Xgwu5fpKh2Z5wAFHb4c1pemXr85qMCQAy_5Sdz8IPShwYm6qDT3Jeob9vvqYx2A3EkJKqkdF13-yrZbj4u84YNCy2jp8QAyad10fFDQ2-azMINBk-LcLAk1ImNuNmDjN0PvUwcaV0lZ6pGhYXF6UNRPA4mEeH2rKs61ig4xgHl-mawpaB0jx4g2FY2r2RaQX7ngLbZnkTqSW6q6VLbBf-sgnhhawtTt9KZ3j0CeWuKInTztfbDKgQR7mxVxpcCJ-zUp3vADC9TjCCFu29pvsL3NHujgQs0nlM_3aZTOXaFMJGPQIXsCOxXyYsWXy9lXHuJdhBpyHgewkvAZMnG-moonsvdLPw5JQzNMRj8mamiSrlJzRQydJpDl6-_U5_jHXDLGL-IWMxhRlmLeKuBjfzKd6xVb4So8xCFWoC15uuC5lVHpmMbSttTGfM8hzfIKiBJeBG_KlgxlUlWtnlA3LpbtoV7VUIQ-6ASvFGQNTVKIIPQNxWnlnGMNlo0TQG3tPy56V9uFQDTqMxSmBFQwE8pk9zkqFbxqCnZaOvBvlTCaZaUQ5_Hpj8LnALqehS0vVKb-xf8NuYeVriheXHAMahmx24roymhqvAWdkWsOrmHzDCfK-TZsrhDF71tm9oD5RTa7mx99u4FY0uxIAnoIAVs3wJDsnyiPDExGgvVnQIvjB6MFc2LfFH5JOy4Pes8Z0ZYTV0DLk7ofa6ay7TNGU1QK0P-cAtyZcJkNGJsw3kGikSCcnhbajvzk6Muqi5DsiGvu4MTaMwajsaPkAy2vw44q0k-qahJHJYU0TFwp2tZe69aSm2W8tdq3iK8ne0JXFJSr66xMlXJNnMtnSYKI1woRhegKyGbC0XgD_lbskCxxS-6Y_EyAW9i8wOtINvEaKBjbbQ_8tvlrfdYHeZOMFaYLMfNl945h2cpe2Isv-Uq2Laq4-_N-0vkXwTNvKIAMQtre-z8mtJ3UGE0EzWtuZ09YQnpTtzVCu66PDgiO4HHy8EfkOEhQ8U3iLU46aNKYnQZIo15wflGerVKIA3jowOu3NgcxwGsVlnadyls2zjd5XFB7bk9K1uGDc3ozYxvI6SE1Nzj75adNz-Y-q2r_PwnrVFqGbqNp8sOqEk2yk7JUIsdMHXiKkDs6dLFgf_xQxbBbPk0C_jKvCHN2KRrw3sMVQKpndPikAsILv89nYXLESnu8IidW16S2g6DgqQPJZ3lo-ObRZDgw5DA5oVPXEAg_xh7Zxr-xjJ6_5_B3pHvneJzju_C9gGg2vLv-0Sgm3IogeARJS-fQBUSVWkJBY8bUUMk2WxPtEUS0c911xFmDKqyPzcIJnd5C3m3Rh1cdktUE2ec0Sh6TplcZCnTRSeoSUWQU1JYlTiGFn8UoBudbPGBVKWGzlifeWdhWdOOSKsXVqp7Tv-73j0BJRgoDUT8JVA1IKFo0ITfiI0OIxsbnZ8ro1aaiONLiFvrAi4lUm0G_qnbfEG5LKGFxZIS7bHz0eu6VeM2izDQXT4r_lNGFuFUP_9qYBRrCvF6KETNGdunQlI4t5C8XK160K67k0mWkaF2uAipCgS2q00SWRKBoxLu25fAWK-HNWO3h4zSCxmxljgc434xDidJGfVMakJgax8plFA4yVmrIxxDo8Qax0-vdZTglC-Tav3-EB56Rz3jlbxFZ2qXwSAlrGkZu-eg8gx2Z8xKOHdWxm4qbIcopEpw2QEysdwFKaSaHV8mwDwxjFeiJyJJjhKzwQoKNfaTGcNfV57BXozsPzo3WZQFrEo9hN4mq9kSG8JDXm37RA_ODIH8SLJEv3dB7sawoqDKxD2mAoa0NXsi1uNTI5kmB_GkPzq1TQKxsSP7iNOO40iHKHZkX8NxWyUhsIGRGuvcj-WwCVyjf95NYBbl3xq0x0zvQXqkU3UIf_mm_zkHmn3MIGt7yIsaiG8LM_S9liFJpK1zCK1wmplVDP5nov4DFcTofS8dsvBkLmv4Sp8vtWADXSA9FDXac6jAPFgy9qBDd3gLJuwS4i_1c_W0NpmioVEm341aVdVvaPYebuqnwq-J2kxJqJNbTLd_zB8Gj1AbRdjBHsM8n0mwTHstaNNhxAW7ya7WvNtjsO_CEal_S8GQ_iNYlCt1x29VoQ8SoGNUoYBbvpJ5JjHIACIR9LD9G6nU81VoWLwQn6mT2iLR3grFIn2OkHwu0mrJnsuyLaBfmaK4o_gNR2X7vGmyzBLwh23KfAewfRbXA_-4XZWf1xRcrheNy6eIzuZSOeKEFJvr7ouYYvOUBaWllaLJOi-F4w4riGJn45rg0jSplX4Kc921oHBTDgXRzXaHZhvpHNRCrSDc3ebEGN_Mp3ty1ZIV8nIuEHz2hb8hL989IIKo-Q1L5ACogy-kOCazSDF7Q6Uh6hNo6r88E1AKwA232b5_bRlGLpo0LQtS79OR-8P5fPMmpVAAzL5ABcxmQiG03anU_I1_mFRut6UGZt5jj_bIHyE9zz_sbmPTQmKe0b395UURLwfugidrthzD5ctrHo0suXlbcktqfFOa4g15csHwms7qkYL15qCn3CAuh6IAuzfxcMdk9BEZnlunRxVMdAD65ScjqQoEfkscXeakpCSCb_as-mkTH5gm0B3B3cEAJDJZKMCHMv7ORi8iVmHSAQfY4qcjVjMTYPwafLIjDcQG7g9zcV_FKXif_trOzTAVZcpWhmJhBJtn76hYkoW8IDzSDoGnsPQ3Te7lI7satFRNafTjT8Tah7-3wb1BO8_qHSCDOsCiSgmlDPoCannvLGUdc35o71vEnjRWMvaIACOsG7bEel02-AKlZemN0iUu90eJq3k5chJg5cx_NppkvsDv5HCok5rtEcnAjB45KD-SG8VpgvozvOr0fkyYRDZ51iCHqgrZRui5SjIIPv-rfnaU6IzMl6nFSVtf6fEDQDf9Z1oZ7USKW7dZGy_pPYX8nHbiCKUybhdzD7u9KjTrCZFiB01Xl807_cmRMVaYviUwCa59sfL5-FJe1xzxnoOIclzqSRjDlAhPCcKI8yXOdvVDQ_LPP0vMr_cPtDDPyMaMYXg8VSr0w_JiCsf9PlfIb11wYufOCE_UpzaE2MTR_GsdeINsNDaPe8To2r7Rd7x2TR9rTb_vstAt-W_W5dUm5hpe1wEs110pI8UBoQij9oIx_TMJOxNpp66lIHC0sZge5o9HTTObM1fnETUzlvJoVJ9vxqq7Df-gzgwSbpDQODmJWdRHp66IIanpwVyH3LJ30mKQvr_YE5V29iOOH4a1AiK3aQR-I7oLVLoABAxCURKdMPzzsr6JgAxel-D0674S25iLDMD9IYicJSzVGbn8pXd5j60xAfF6qFmBBnujFWgyIS9zYFdO__VVyEb48cCWyF9eNLKfab_H1Gnc4MAgYe-pPH8r4N6U1uul6lbdzPxxKtoqFp9uHUSaoCvUVLT4bx_JINXaA5z8xbNIg-71E4CDlg4Wi6zOQXgJEDnP389sHtyCxP7lg0-2x9zeoPYN1apcveMewI9c5wCDTTN1In9uTW32IhsP6Op8SmgccPZ1--2CsUymvTH73HrKXTwNYBp7VRlv6Nt892EPeLq2FCI3uA6iHGYmEthtIZL4rWT_7hSiTYT7efih4RdBfcykDjk_HY0ejXlP4-5KANVqNLikSUgtzHvyDtlig4tZYL3boV_W1oQa6vwVxXwpu28rSmWtHGFnnr9qadVlJADs1Z5ff"));
export const STATUS_PLAN_FORMAT = (sxT("veGEHwzZmSO1nzmyJsISeW4gJMqnLwSyCfMEKtqkbnButSqcLOozzPh-m_mDFj0ZqzzuzaFLVT-Ex6B2GdGelrk3DLUKefdYdyS50mJwSFLW-mMDcEkXTE6XzLuekrPOhER6NKpU_MiXu8ZSHLGPATLbriRgeEYdKqyk0_kU92EgbquA0OZKYLUFWuUr4Cgc5jW7TB7DrGezjEKutiuHR9yDaW6kSafLDIfJ3sVnpMJtyJNcjZ1npzO2roE-68DlQWcMqa1NHSm4ep1KqHrKd3oBIeZbr5nCVwV4Bovsv20pgGHwByt_ZSj9uoEBIjKJAgf_WKvwDsiGldp4OUnZrzfIXWG6YzrVOVDbPeq4BV94Jlp7joqU3V0XlkLMJzWiM7HZmhOpKRBbhLhyVblP6W8LtLGQX6T0GoFou5xWUyQG_tp47-R4FQEC4EPd8oedaVtMDFRodOxzReS-Yv9MobJbRuTNIELhO5s7hoxyZXVY2FsHgmwU2dicHteaDuXijHcPmt_IQwXFc4YA-5qJ-wMVZSaFz6ki54RSahbC7w8R2gqL44H4mefupxMpyn7hyamoFoZpSWEjxthjOOvHf6KOWYWs_vmTsvgD0cNfxeZD_-gTTc7war4x7GrSOfIBSRjobGDwiFv0xmJrY9W2qTFalvVZPNYHiOp6MZSRbmYJhXDmBpya41mHfCe2jcmBxRV615b_kpiEI6QtBQgQLCxy-FFX2e3BEnqGbvu4QjvDvueGnl5Zi8GxoLU"));
const line = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const MOVES_MAX = 80;
function clip(value, max) {
    const text = line(value, 1000);
    if (text.length <= max)
        return text;
    const head = text.slice(0, max);
    const end = Math.max(...[sxT("4Kk"), sxT("sF7"), sxT("4z7"), sxT("PF7"), ";"].map(mark => head.lastIndexOf(mark)));
    return end >= max * 0.4 ? head.slice(0, end + 1) : head;
}
const label = (value, max) => String(value ?? "").replace(new RegExp(sxT("6LhYw7GCpdQqFGnHCtOIC2sDTvA_ue6bPdb1qV5XnX8BPE59ibnOmVnJ7r-E66XTpuP6FB8cTJEH4EVUw1tfrVciOlrPJHswj_f"), "g"), "").slice(0, max);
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
    const item = { name, moves: clip(raw.moves, MOVES_MAX), note: clip(raw.note, 20) || sxT("05zQEKDi"), only: line(raw.only, 120) };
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
    const art = line(raw.art, 80);
    return { name, from: line(raw.from, 80), ...(art ? { art } : {}), shape, day: line(raw.day, 160), night: line(raw.night, 160), motion: line(raw.motion, 100) || sxT("kaf"), strip: line(raw.strip, 100) };
}
function keepOf(raw, fallback) {
    const list = Array.isArray(raw) ? raw : Array.isArray(fallback) ? fallback : [];
    const names = new Set(list.map(name => KEEP_NAMES.get(label(name, 6))).filter(Boolean));
    return STATUS_KEEP.filter(name => names.has(name));
}
export function parseStatusPlan(raw, { pick, keep: fallback } = {}) {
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
    const listed = Array.isArray(data.looks) ? data.looks : [];
    const look = cleanLook(data.look) || cleanLook(listed[Math.round(Number(pick ?? data.pick)) - 1]) || listed.map(cleanLook).find(Boolean);
    if (!look)
        throw new Error(sxT("xUsSc4Yh58DkWX2hJWN87EZ1YkZCcCmco4GA04"));
    const ideas = (Array.isArray(data.ideas) ? data.ideas : []).map(idea => line(typeof idea === "string" ? idea : idea?.idea, 160)).filter(Boolean).slice(0, 3);
    const none = value => (new RegExp(sxT("OtFfA5-YoCAEAWxZr5_niuBWunzibZw03ev"), "").test(value) ? "" : value);
    return {
        routine: none(line(data.routine, 400)),
        wardrobe: none(line(data.wardrobe, 240)),
        home: none(line(data.home, 160)),
        routes: none(line(data.routes, 400)),
        items,
        keep: keepOf(data.keep, fallback),
        ideas,
        looks: [look],
    };
}
const itemFormat = item => (item.kind === sxT("NYa8X4") ? ("" + String(item.name) + sxT("1fOqesd0uzjhbDbRMddpk_A_uHhu7oF6") + String(item.note)) : ("" + String(item.name) + sxT("sE7") + String(item.states.join(sxT("4qk"))) + sxT("z-l-nVpkA3U") + String(item.note)));
const itemNote = item => {
    const ends = item.kind === sxT("NYa8X4") ? (sxT("9hDGdle2") + String(item.low) + sxT("cM5Kz3hRyd1T3PDg") + String(item.high) + sxT("4Kk")) : "";
    const moves = clip(item.moves, MOVES_MAX);
    return ends || moves ? ("" + String(item.name) + sxT("sE7") + String(ends) + String(moves)) : "";
};
const KEEP_FORMATS = Object.freeze({
    [sxT("EGNjN4")]: sxT("7gYQ8P-Pa6iTAklrCzE5BmAKuDBmDVw2RokvLgobp9_lIs7y6Y1BGKadZ54"), [sxT("FJ99Tw")]: sxT("gWD2Y-srkliaZAHzpMw"), [sxT("8e8")]: sxT("uOzuyPokLpOWQ62zS0KpIJ5f3gG_O7bjnA4"), [sxT("dsgFPw")]: sxT("9EjZB-srvj23XrzCwIC"),
    [sxT("LQb2yy")]: sxT("WfkwQcjQToOYUOHI3EAKg2f8FzU"), [sxT("VH8")]: sxT("k9gGO76Jsdt9mGtRtliKBI"), [sxT("x07")]: sxT("A85i2i2-eQeFDZWb"), [sxT("xi8")]: sxT("v9ANNC_hKXYWkB9PAQzvaANPnYOCn-Hg3LMErgv91QjSAHI-Acm"),
});
export function statusRuleText(plan, code) {
    const tag = (sxT("rU_tDuYa") + String(code));
    if (!Array.isArray(plan.keep)) {
        const notes = [
            sxT("sQCGtVN8ySWdsDtiVWoFl_MlYNqYBcYF5BbV68hfcAYt02UTLg32M5lX3w6tMWcIuSHodtsrxVWSN0mNTOlXjTYscAI3QnvnJGJ7bIOLqkHdPbo7Msl9Z55sU2YBaH3ZCeWgvfoKkMlmM2n_Eok"),
            (sxT("eWKWxF8uAe02KxXqh1O3o5SYtS29aVinbexOlzYq1eUZaL3ucmBS1YB1loYCBJ3w0YNVByGn3qDVeWueHU7E1Bus") + String(plan.routine ? (sxT("yhl4qG336vsdGAZ2p0APdhXR0rL172wkwhqLlsce") + String(plan.routine)) : "")),
            sxT("AHNt1FnZpMm99Xlv-ZDkkTyGrUDHMhyiCmap_pHAq5YeIB0cMwso5oKQL9n4trUi"),
            sxT("SV0X3nA49NZDcvzUxFUshNMHFftEOmPuzN0-9-z4a5zDkip9Da1e7H_A9ecypVm3Z1W7DJqyt_aNaG2PsateTMtO0uBuu3fSO5mMEgHoNHsjqw"),
            ...plan.items.map(itemNote).filter(Boolean),
        ];
        return [
            sxT("aNV1tFWV7FiDma5Tje-nZrOkte05RvyKJI9C04"),
            sxT("V6AsJaMd5cOw-UNCNNnT_g-qUeIFFDezgXudqvMZGajXeyZaIxEzRZfGlXtLxr1pb2TvH21ZW_puJpWlTp3inz3N24msarwKqIMdZiqh4yaYs9fOpG7fG4tg9ZJkEAhtV5ZQUxDGN-wRSnd5czlxrw"),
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
            ...notes.map(text => `- ${text}`),
        ].join("\n");
    }
    const keep = statusKeep(plan);
    const has = name => keep.includes(name);
    const maybe = [sxT("FJ99Tw"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8")].filter(has);
    const notes = [
        sxT("sQCGtVN8ySWdsDtiVWoFl_MlYNqYBcYF5BbV68hfcAYt02UTLg32M5lX3w6tMWcIuSHodtsrxVWSN0mNTOlXjTYscAI3QnvnJGJ7bIOLqkHdPbo7Msl9Z55sU2YBaH3ZCeWgvfoKkMlmM2n_Eok"),
        has(sxT("EGNjN4")) ? (sxT("eWKWxF8uAe02KxXqh1O3o5SYtS29aVinbexOlzYq1eUZaL3ucmBS1YB1loYCBJ3w0YNVByGn3qDVeWueHU7E1Bus") + String(plan.routine ? (sxT("yhl4qG336vsdGAZ2p0APdhXR0rL172wkwhqLlsce") + String(plan.routine)) : "")) : "",
        has(sxT("FJ99Tw")) ? (sxT("JJL5Sizuebd8d5d49xR6zL-O") + String(has(sxT("EGNjN4")) ? sxT("2Kx-5sqaFP143I3L9Oz8s_J8") : "") + sxT("cM54al2kjeQaD3XK")) : "",
        [maybe.length ? ("" + String(maybe.join(sxT("4qk"))) + sxT("4sOzLQ0nSnQOnA0l-5oOad-PFPDVc4OVftv")) : "", has(sxT("8e8")) ? sxT("QKanog-9C8a1FTh2_roJVNafHQFH8C4cUX4A04") : ""].join(""),
        ...plan.items.map(itemNote),
    ].filter(Boolean);
    return [
        sxT("aNV1tFWV7FiDma5Tje-nZrOkte05RvyKJI9C04"),
        sxT("V6AsJaMd5cOw-UNCNNnT_g-qUeIFFDezgXudqvMZGajXeyZaIxEzRZfGlXtLxr1pb2TvH21ZW_puJpWlTp3inz3N24msarwKqIMdZiqh4yaYs9fOpG7fG4tg9ZJkEAhtV5ZQUxDGN-wRSnd5czlxrw"),
        `<${tag}>`,
        sxT("Q3pN_3rJHuGHXzIjoQpE6nUqsSLkr0-Z"),
        sxT("seXHRqfeqM7GFPGLzzxJc-bs1AHsuzenws9h-LSQDL6IQIaIf9y"),
        ...plan.items.map(itemFormat),
        ...keep.map(name => KEEP_FORMATS[name]),
        `</${tag}>`,
        ...notes.map(text => `- ${text}`),
    ].join("\n");
}
