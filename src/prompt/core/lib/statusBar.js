import { sxT } from "../../../textTable.js?v=0.23.2";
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
export const STATUS_PLAN_RULES = (sxT("EfxdK6qY86CduQHukaJOGwYG1ZtNt5jc7B0BD2IOwbwDQNFAk_rVRNy-bagy_mBc2WpzRjSbbc7pTRqVLlVZCfzsZ30S__UpGVTkG-HWnkyo_qtsDsRwGTo4UO-xCbmI8wsikP17agDYrDxyn4ehy1PaQ_knMvu3xnSmugiUIckwtDGUA0ziV84-IwrMlM_UfKoyzUsMJKQib2H8PGMoRmxiX0LTavqQxDOCLo7_GvvnLjKXy7sQAPs9AfxCKfrQQe2m6oHPvokaxacPDmqwwTxlRYVknsm7v1cvLrktJbkzmw4pIsApL08VL_MURL6b2FX5bmhpDxwLtyecrOghZ_u_wEhdw-Uv2ErmuWVj5nGSzP8ebwkybpiknz_abOcfYwceOpx-z5XWCAVv3gUy0JZ3G7jlA7MN8ElpyJ4X4hMzrPcYbsyCDO5pQccDy6SmgLB0-gNNCm8_LGJ07g-9GeYGYz5bXS9Tx0DABt7UZkKGrws32giz1Dsz-hOou0t65uKBsXVEwLDF6yKewFFkvshXBEZJvpYwdv9lmXB7g7Qg0slZA7FpHKJggdrrTQ0PZ8IpZHrOrzvWZhGQEbI5qiLf_WHElBVhKSToToASlu9AbRoDafR3aLwVSkLyTY_ejUcggSZgKFi-be01FQY_Fp_JOJSe1IjdOBa3LKFu_L2-eoEohBZeL0tmGDGOoJxo9TliL_fjp-K78e1Ol6sXNCTlnrWFDxUR1QTSvKACJlpqIoiwb6zcKPQYsrCM9Oxgjq7VPUgw8CuyuzVEOt74NmfXmTJiPDGd2EjhJ5zBucWhmh1m4gyrr38VBAt22VQj2f8HmCi2Eok4s_D_sC79uMDmEBLSNtf27LrNqjm5ZdO9Hb-sPKIxgSVWNK-W8Jo3kd6uuoJqVUEJt19KxWBkfuqpCDc9doEmDfafYeOT7ocS06-NWN1Y0TIwhV-RtK1LEW_5hNIe7I1DtCZAYjgPkboTsOvzzo__Adou7rQ9xc36-vByyyGXxf86jVXFmWKEpVY2wdDFwJB_r4hWO__AqkxTXABSrepASR3Ju8ECl-aSmFl38msmf6oakLOj403f1zu-dGhlgqLIcv0XRntRgA9RD8tP3A458XQcWRANdQldH7RFSI3hJV4giroLY6m4VAS45kQkEFyWsqQNiwfnshNKI5R8TrbHzBDSzg7uMGbEEfJRWb8lR2hJsJn_SfNGsMXyZ8VtptQwA4edExq5LL1kQZDKBlTDAFIbx3wEivqJIfMxKD2AqxZXJh9sb505dQ67kijXVqNoOVyfeUJ81MxNz3JF09Zm8yFuTh8hcXGXwkdAaJAMCo2WzkPbRHK864MUmV_b-mxPD8Zxafqoo16jlyNyi3yTqF29nVfF_LTi1Pu_1O78Jl184qk0XsqXFtr5XB_jDEx3FvhLBDvnUxt_a0CQ-temgwXunICXH_MpvlHfh4V8DZvZAn8ckkZS-jFeWvekPG5DDY-5i5e7Ob4kLC7asO8cCpuiMuSe9hcslLPVspOSHCoNqT5w1yTMSpTWb8ZqIPlC5FkwwHDkK96AFPfcDLMXxK-dDaxxEnNFhqM_z-jcP17wAXPP1UnXyqg-GerG-69SbHMR-7ilYSbPoh2McLWnpDdSddN9DoKZFZlng0eT_igiHW2F3tT9V8sWOmkMLpHMw7ZeuaBx-Mymw234mWXOdl0ecdW1LCIjENbeVwUnPnrU3QZ8JO-jCJnTl48TNNV1BCZxAMaK-AX2wQkaicDjcalXlhsIx726a55hBe5O_l9TKwVJUknKqQ-7hRFMQxpcYsI0uJ9o-UErwCE0CdHzMFDFDGCdIFGrerFl88qozegJGbt3Rg-IoGWN6wSlzZpU2bXpbqRhlEDwWjpfA123swzmhT6K2yhA82bduYxpFp2PTGNNn7cub6eNVeA36yNOMa-R0D_8L0I3fOMQxj0fcX5mPB4Q_5Ap64N--4Wlr_HMPvc5wWGbhVNMl53Ult6I04UyfMvZw9pCtNoQvv3CI6k59O1FPyDXM2n5RD5I-EjO0Mgrm8UIx3ldI9ThJylZOG3h9Z-gsT0sPFIRqOO7ZjI4QFxboViRV5La0fhO_VQq0YWcVvuZ_OLuXN52y1T_SZMD00sHphbvkvZUC8ydYSr-j7o0r00hgUMLYsTNAGXgWWBBCn7XpUtcI3GWl9rD77fjvW59psz3CrJB3pOjl3hFTwUPrxAGKu4JQnGu838koXjDF94lneT8Nzh36O522fDly-FoRU_y69rudPLkazkOYZNAhjT2j4FABJIO8KwP0pLb8m0Pc2yHtP_gcBm_Y2he7-Vixw3YTkYlJxv2OTHy3wM99JhFNO2KcKDVthZk1WOSvjX6eHwiIOz-5rk2HsqBR5ys6k93OXWjIak9SVt-XccNMU1lJp88phsrakst9lWYoagimzsR82pqUnvujCd1Mn8ckyXl9Zm2p6UuXTgZ19QCuCk0LeS7BCI_dEd1EdNF1NTjN0BdkEkDefKGtWxxzwO-eJXQuanJNbToly66rkjoCfjadjYgLgPEP6IyeTYn-TiKvpEy5fNnh55S73pkt0Na-w2ehp4iiwvGSSwHogIWbDesQZVY-6p3E1Jru3llFjGGyzp6w3HGs7mWQaPz_GDkMJ7Qd9GGB9wyZCeHmulPwRBWsFyLpRe_y56qp15ayOBDeR2j9HX7XcW7b26IW264xprlhzzv0Ijmpy0EpP_jqNeW9zz4bmBBi79aFNfna_E8QMRHrtELa64cL6-B9lnht6MElRmCvu47I9fd60YPs9xNkjFRh0vg8ACac5CnoH6fG4Dea5TDRc5vC3WbEJSAzvLsuMBSouMwj_yRR30mTfGxfTsnjbISDf6AtgF5dAGXykp9cDTmiQGiJtJhSmFO6h0q92VKf8qdiMVZXTbea1ND3pv_Hvvpb6zlfN2wHzQ8R0Ilg_a-OQq_PGxR8n4VzxZWha20FtbuVlbZWp2I2uZ7AfzBjSDZLGkFfZvDTtxa-hRKYcEAlaTPxj9xtkDcYLgSWhF4eLCmsd-DfO2fNQaxJsMhjlSR8JgvVRNu8vvxdyzhUWnyQCR1w418zRNF7cgzF1U2WA1Be_UPzlddkQL-Sgv0beR2yWeh0zqCY2sEY9rpgPsxR8evnCbyxOtqVijB_5mOGtcfICEdGD8wcs9yGIdec6XvLU5WVoAnhGsxl6es4dKFIoKtgKP-DvAz2g377kHRWQT64XAO9WKr-VIajHkeM_W5AHE6c9KtjVvuaYZdGf3sSc9U_DSBTMHbg0HdlD5dp8ufnoBGO8xZymCibLDsP3nQoPirGqCqThdE9X2PBWmA9zyofgGqhtkiduINTbopY6yPJm5GM5o-6XkVElqiLUD0GP5ByPBuEGozgAY_lVmDNZlAYiVVXTu1waZTSqLzU6cpl_THh9maANhsPdoLhrJ60HrsWV6_wrzj3_hXmXy2tNpneAYGhqs4fY3tHhVA0SvnndbpgnNezYX0T-nmgI0bYooUvo3Z62dkPB5H79rFHlmuvGbeEuAi2hEQ7WA6Lhy3K1O1biPxeBuuYpfSc9X6YB-EoTHDzn9icIIZnrvIlcTpo-l3MVjTdRGvHAs-KjEClcF8t0Izl4GtaBDv8CylNAGtNdMQqcXJZ1coBE4KOCM51czUhNPvhLsXCSLIIum-ZZHmTwI7PJGOgPf3azOrDeMvq8FTv2g7mV1RrEZ9NSs4j0DKYu13lNInc3YbiTRV0Tz008llyqKMhtOTxPvCCgK1sDLEDLdHAkf3yCCCduR2YqvNkuPANGmY9FhLUJrk_guy4ZV-zZjOB9R8IcpVtQ9tCqkZKTGJ9TxbdjQSyj9gWLrh060CKvlVWQHvWo4k1HRWmfU04xYxm2vbwUAtZq6TrCIyHfURY_rLV20qMM4j_58jrhFriWgQ1TbyJasMNTZ220KX3XVegxOewPloaF6JLyWZ0MuhXL1-1KvdPQ31S__qyrMRjIY1N-_Vh1s1IPNQqEa_TYELOFGlK5xq_BrvByyqj_cwp4TdvbONAQCHH5k4hYtQ8lur"));
export const STATUS_PLAN_FORMAT = (sxT("O7xyIF5T1Th6I2ZqYwMOmHBlC9KOTShBktXUYdqWNcdkW8YdPB3VuoDnNI4RBHZqPI4bD2mUWFWTbkqUr4V_P7aA3XnSmVVd2yh2nCJjjMc7UX7CmFNelSS7MyajvcAr_fjKZVJNjOV_DjU4TpwPIU89y5Z9PyhxRDERnQFv2fz5EhsBIJ5eAymNfv_wcGKxrEXUu17BRo-qbdQiBcM8I0dTCaktro19qp0wtRKR3N-yV8LMolEHgeXZq2C_-BWtDJiVnRFkAAs_uiBpBsUxZBmRsraZJhCu5YhoI5Ijp016geXW9vw6qPRPgypzzsCmj7_YkYJcgJzrkEiKeFyTLr-cgVT8Cn31xBpQt6Ve0r-yMtBrJyacTaRHR8H0pIzqwsxwNdP57uvBvOGIUyGJ5Z3Zw4JdfugdJffMLBliKdZpzqzzBSpXmKSaM1P3TNUVfD_SHoAVioh8_0A90mPVXXuQZgSXlMqpnV9VlOl-7bzFFcgOB5sPfgBhvSGR-exUYY7Zk6DKEJ9fQbQ_OHSzaJCBaClqn1iTxOY_5vucKY95tgbJTlqC0iEOpVnYYqFjKRF59kGJf_SY9tjj3q5shTQD5g8XHLtAA2RttV3jITtcrQmd3AIonBAGhh9-34EpMLrYU2WxpqDB9wfk2GfsZdqPNBDvOWYSUJXXSkpIt_58avFJa9SmJMEOnIQtfbSBYTyG1HjR"));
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
const itemNote = item => {
    const ends = item.kind === sxT("NYa8X4") ? (sxT("9hDGdle2") + String(item.low) + sxT("cM5Kz3hRyd1T3PDg") + String(item.high) + sxT("4Kk")) : "";
    const moves = clip(item.moves, MOVES_MAX);
    return ends || moves ? ("" + String(item.name) + sxT("sE7") + String(ends) + String(moves)) : "";
};
export function statusRuleText(plan, code) {
    const tag = (sxT("rU_tDuYa") + String(code));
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
