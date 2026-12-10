import { sxT } from "../../../textTable.js?v=0.22.2";
export const STATUS_LIMITS = Object.freeze({ persona: 20000, name: 60, world: 4000, wish: 600 });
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
export const STATUS_PLAN_RULES = (sxT("M-C_N9XZOf74n9a9m-Rd8FU1LQl-jT3-ZkkYfk7umy8odKmGLXzamNIczYNHI2S0R8dABhderQRjp5NfNCeVJD_YFPHqIHP3ZKt1JGlsJGUdKAoetNQ-PkmcfAkWP_KnszSJc3RpDpmTbhpskQHUz0CRfLQ19rfpoMW5GIbrjvi8vgEnRh3NtusrBiJ2bqZfO6UQNYyvdmFZsMkUhll4JNe21RGQiDSOdd9h_ozc813rsr4aKQncvQK9xvWTu9tEz4Nb_9MVHxlu8iZau_T4x-qJTlwIpUM8jQYLazpyCUMvguE8ohKWFzdfv0bl_7HxnBaLV3EBsI_59l6CKH4_foAw9twiXRvz_aDso6MLyShINhntCuGOGjcYvbSSupbb9_IEpIBMs8QAINXYgK6K-SL3yXdnTUwW0bw-v9GKod6TK8s0p7K_VsFqUFB8775R2soqmiy2KsKpgKn3lXcx-suI0k0Do3hbqZxqX4opr9QbFiY0-9v6_whb5Vb-U6GZh-IYzQ0cI6cZu3iZ0qQDtUOvvtlxFxEMtDHKLAY47DEfmEhnAqWtGPnJV7zXWhXLewO3iSl5SIqCWDhtYfGU2foqpZqcsrUQSQwYiwy76I1m4PkLc2n7vWf1cJMniVY_nJ2o-LMwkdmlPudG1VyupS8_pzWwth9mTPbcexajTFb29_RWbWBL8blVpESyF1RaKwgmjjuUnEsUmLXLK8kNtm6lflV_hoqow7MMUQS_dOFZ0uJPmb7HXcYjj-ZjJ5qms_PewASsQmJJdu1N31Wnfi2JeGuv7abpt1PDD-84qCfX-Sx6ZcYjsMvULaWu2faJw_VYRaaqdJwHL0CyYCF7uo7HOareJsZd1V3j1ydWCWrYZE8OClcYbPBAjTpUh_Iyb1sCMgUKIcOPR4j6I7wSRx2A0w9VjtgcyW-AMcU2h3yynYt9kBEv72S_5mMdpVFY-oNvJVY6BdF7eu4kpiDR2AsFoLZ9yXC3c29vYGX4wxesehhnAJi09NAH3G9n52gN1Z9b_w8JNzJcIizMFHo18QrjVtQ1aFsXzy_8RDocLXc8RsmrDDQUrOL0TEuCWe8AyD9v9DQD6lUYcHmeZjJrQZkVgw4tQp8i0batXV2ZH05-D3VaVnYA6URfWHiMHcPXdGX8zoUPSD9IQhSiwgNIAIJt9d6uZyboG9zRL4UXpeycIFEjclsOeRt9frjOnYNIV3vU6s21q43tAQr9J2VxbFTyAFxPFIPuhO0xHsLeM05NRZTcQLdApdTbOpA95qXW2tf59S5BzbpKA3_2xSJZ2fGKH6J6kA9iXMqtgsx0qGLFCfqtabdmRz7B2V-or9XHVye66yTZUQ-3NXJEyfVfc8j0fgd1Rb0vL4IsDQEHwq1zzcFYziQtPq1AasS4MsnkOO2E5dMrKkHFfz4Kj2lxr5KePZNung5qBqE_s0NHv-jwrCOgXI428FD7AXsbQM3HGLgvG7O2o-LZ06hWBXbWAiNUHJBabgrVw02Xv8ArKao25FBSFpI48wl1Z-pYgs5ZkzWx6FhR9vqwcEZ-XEUjoGRJvIEgcMBSi6W9z9wiUIWqTcgNVnBRKGcwewj-1VZYrStgz01EyPkXyjvK3aIwgHajB4qM1M9_08kgV-lDDJSMz5CMiIBg5Lh8_uGNTpnGczhQLfRnWi12YEgBKVAoRS__dHFsuVqvA89zAHYapJj3J_uOI4h1VRn5DpXKnVyurk6KwPkzPA7GukIFyZMCL57iSEvxeN7SPMKfJkDOl0eSgUeqLFSAfb_lym5dVXhL8-1uwIqruewWNkV-3XoHC5GHRzS90kSDvfycfeFH3mJ75LjoENf9GtaIERsgDDnDJf3_GFKjpgo_maruD2MpuHubBq8-nqZGDzra70Da1e8dxNbKIFuEMd7ysMz41KuhIpyPsqTxF02b0C7hHO4mQlmKJP_2VT04I_q0dv7e-HzdS-krXaW1vnjLP4DQVcnKhdoi2XmsZ7WpHmDV48cR0caFOSWK_zdd9zTdJ1WV0B9nECDj6KRg5uogmfAa5t3tf9NadUvy8PnGUZl1vLpJb5o-X4Yided53keoAyqsUa0h_Z0XfNWuJZ5Zac9fgATWKgG-HIbV3U4Q7pjyjUNipOmVmeZ_F8Uy4o19L6ZU375V0pZDLje4sm3uYgNurZVuDZ1au4Pi_BULp_lWYNjdg7CZtcgIZQkJtn9_PhRL2Ki9MC0Bd6H5Cg_uSZNP-X5FHDqr-N62JIG4aUFj3FPbw36AC97-rvACcRwXGX4QSkHV4SPBWwwH7-0YztsItV_zHM0Tnr5TxbzNaUiIzbe2b8IaQaJnXumUujaaiu7PjPxVagHPhwgJKORqQxlqMWoNVRkbeknelz5YwUCxC5OiwwQoIiTf48C1Mepzjg9BJwMce7xK-SxIhl_SQ8kNZRHZLBrYVfGDUCIohYQoRZVTYvuMHtI_XfOTFIoIoA3Tv4Z53bG1Ek9ljsKnTOageUPm6_rrSCKixRBTCkciyd5dq8ritnWWcFLjjmTZJ93BJOMnEswMjCT-kB1aSlwqhI8q-VuIahlR9LkY4wRYfrFmRhofq1aKCvvbN-z2Fodazf-7aUrZq0Gy7eVRlGvlGQubtPy00zAs-N3jw5jvPNNTMtP2rDR1sIA_hx6jiKHabZc-MVZA6BpMmnRzltVVhBwYpHLvfHpaHxUnecsadsXBwAnZCfB_va3189qGXltzdKgpJz6tn4crEOTZyoqO_FqEG6XXCjZke7MgQP3plU44YQADFdzkmDfhexMqYcWGi_BBtawgDxSlCVNLlrkEQabAOncqg_HlPkQgT4Sx2Jno6ZvjWf-UVgpQm8EXs6LLBJ_VaX8cnJLB995TRKDPptu488Nvk4m-9fiqPnjmxq8Rr5pehaC8GVRUkIS3N6SbHsZg9c2T5NGnJjyruEj7KMMfosY-VZIQAMBmyDI5RxYwGRvZ06JUni7I2Ju_q5F03YTcvAVBA4XdlssyCcvaNy0ww7iEV3uUGzDa_dIssDvMoRIlqN6Vu1GkHxv2NoxnFDYf6qix1E3Eps9AFXeBJ647LQm6D1PaJ4ICBLqmRbuKqT1mgs7RorDzoae9VG3_qFHkMeWxIFkR-vlkZv3DbxpQ-dRnXEP5K5WPqYtMQl0kqN3tY7UeAUYT6v_Sswm25adcxMWrwPHojCNTRMY0b_BpYS4g7vh0pN0RqQz8YLkiapbmb8t0o5hPOq0TZ7O0IOr2lI6FtqErNa3z-2-b3Hoee48z8M3MFUJaUtdylHSyMyT_EKuCMSzPxoD7YKfmfyTtRZs7P66Yq4TNZ8eUA6SO_KJFsM0i1Y-LaNLuHH-AjA7_8M3GcUdzsMLaJJGru3jssCmAC9bDbnZZlDzt4uS43Vj8g92yjzi8Aw4_op556pQRsWYmmYQHtFTYPPNbPVWguLCq6RQi5hS_AF8DPJ4RvpOGUGnODxdU7g3wz-1KvhIb9EUJTUQo8caHw-70Xtm4oeCFBVwnAogvTnoJQPU1FERW0mIoHrw6GTSH_W1G-s1PRfewbogQ8_Eta4S3Qhx3gLJa25eqnJJP-xDdspTr50Oz3VMvNJyKf_LB7H47I6fvDZHQlX268hWpDtA8Sl9GxUvtd3WHVQ-iGUIGs1lZiYK3K1yKyVgrzVHUdzpdKb-vsnWjzORxL9GlzjwGHWNQwqv_rHAOP1-9RYd3Cp5f9yjJS9OHCeZtgUUJsbidBMaxs0spfLmuC9tCEwXcvsnu4q-EFjuHiQL3VRY8hq1qtIS0PBX_5vMV39yi7eS_0NigkC2C9VK8SZnnJjBS7mSIepVJAxZYVDSlTwWUkpzmG6Z7kGdFGRMQGRbRPKKkD8LB_07KPMKwoG23tMqv052TXkf503GRKYYYeN-Cg0vOV62mIs_ARsr0ZCjWMvdKND9nGhAPsOI8mRkzcFvfWxeARTAZafzMGVXTXXZNqY1yhi_1s44fYdEX0mWccV0PBm4-Y6LI6EZEe26PqxELQkkxNpOZvyk_2ZOs-2G8RO_8e_PSFQ0FPBu4ny"));
export const STATUS_PLAN_FORMAT = (sxT("O7xyIF5T1Th6I2ZqYwMOmHBlC9KOTShBktXUYdqWNcdkW8YdPB3VuoDnNI4RBHZqPI4bD2mUWFWTbkqUr4V_P7aA3XnSmVVd2yh2nCJjjMc7UX7CmFNelSS7MyajvcAr_fjKZVJNjOV_DjU4TpwPIU89y5Z9PyhxRDERnQFv2fz5EhsBIJ5eAymNfv_wcGKxrEXUu17BRo-qbdQiBcM8I0dTCaktro19qp0wtRKR3N-yV8LMolEHgeXZq2C_-BWtDJiVnRFkAAs_uiBpBsUxZBmRsraZJhCu5YhoI5Ijp016geXW9vw6qPRPgypzzsCmj7_YkYJcgJzrkEiKeFyTLr-cgVT8Cn31xBpQt6Ve0r-yMtBrJyacTaRHR8H0pIzqwsxwNdP57uvBvOGIUyGJ5Z3Zw4JdfugdJffMLBliKdZpzqzzBSpXmKSaM1P3TNUVfD_SHoAVioh8_0A90mPVXXuQZgSXlMqpnV9VlOl-7bzFFcgOB5sPfgBhvSGR-exUYY7Zk6DKEJ9fQbQ_OHSzaJCBaClqn1iTxOY_5vucKY95tgbJTlqC0iEOpVnYYqFjKRF59kGJf_SY9tjj3q5shTQD5g8XHLtAA2RttV3jITtcrQmd3AIonBAGhh9-34EpMLrYU2WxpqDB9wfk2GfsZdqPNBDvOWYSUJXXSkpIt_58avFJa9SmJMEOnIQtfbSBYTyG1HjR"));
const line = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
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
export function parseStatusPlan(raw, { pick } = {}) {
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
        ideas,
        looks: [look],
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
