import { sxT } from "../../../textTable.js?v=0.29.2";
export const STATUS_LIMITS = Object.freeze({ persona: 20000, name: 60, world: 4000, wish: 600, shapeName: 60, shapeHow: 2000 });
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
export const STATUS_PLAN_RULES = (sxT("q7VM423Hz9wwycWSBIghtIxUXibdj-95y1yFVnHI0o7MzWt3kj6nP2LjtC897I8vhsI2W14WaeLXNFPzTwfwjWyqfjdHJ_Z6AN5zmo8WzccxBN3QSateKTiWAOBcW-_2y58isCHLGQAU5FIpNX4e-NGVcAZtCweU0VXej27mxKrpUncUUfSpuBzqPHsvJfU2uWx7THFBhgnf3a7Ui3osi8tDOvHD8NzE3zkWgPx6ZI86DTYwQZmdkmvP2j5N84iMTtdDXl66JXruVN_sUFmhvXwSAel6i3OaqHeRMn_1UnTJh80ZDDtJh8vDJyyXphws6HVrbmugv9uHlJUwNUzY1ivnU6PodHS_nzoNpUX6lMSDTnAqHjWCwBvinv6wf7URMAJ9R5As10ImYdwpodEHaolt5Oz5r233_8HzacDAwqHTfddQjdclrs1CmbUz72UjJMaL9FLtc5VV_DlshfhdYARKHdspa5-hc757Y4ocHLfJvsIqACaoI0EE-d3Z5DvCTIGsV02lyRIIn6Otv8WwfYW39MxajLY-e069Bbk-JfR0S3TYx4Rr2MhQMTAGAIKwamgPf9B9lJYQO1WTs08_2rxnAy5wRXoa4dbO5cwuN8LvyM4nHxhZM-ujlJ5Oy873PTEyRD72QqlvJ-npOWOtrUMFObU1B2k83BpGOTdkuCOUtl5Q9ZY_x8iS9xmq1476R1XkBDqpS_0AB1PlgL3QCWwu8DhoVBQG7g9KymsMrdGqnC-qh0P85jy4yv6_2hAKXeX1Hehw7qxggnhh8VCN7Emk8dYBoPpZ6TJHiC5rekHU00d_pNflmxCkmWQhHPOsI_iRSwc7yJh9ygTi4zrVSMOhXiGOoVdGaqQVxiyekWryo4clBRZ4aU1aGJCGGnfpG-2ogs16tvggZC_TPfEpl-LV1MEpJZwJV6QOwW00SA0dN_VBo0OCSYRbSH3JNElnEP5XC7dYWJGshSulhRwUy5ffVtR8uA1c5p0byohTYMCc0TZpLZ7FX7C3NZdV6b6wOYoTvFtMb6BO7sfJOPjgbxv5hfckYHFW5vPjYnt7glQmLr9xzNziVwg3DolxIN5Ty7enAwmunZlamTndLJ0lu1LLzN91RfQsoeTGn31eGRitAQyfKUXI0bNG-kBL_jd8hoA-W13AlX_wN4VI5y9-WPSOsxqs6GQK0gRuQ2Yn4Ft-b47JiTg0sMpwjaWRLIi405mxGi_fIO2KJlzoweR4L4DBm6HSfQ8qmSGU86l9XZ60FjQ4hOpV1JR9Bj64WMlB3axXsuUe2ZQsXn4l-3RE8oJDrcZVEb-GMX6fT9qvte3JmsjSNX_DVQDhdqM6vyXU2UjZ7YnVKntW597FfMTbFDwwhoSsDxmhrl8LFfme70JEZatbb7aLtrquyytL44XYI9amvN1Ifp99khOrl0E9IaUTQ75CFSuORuXNdviEsJPeVn7CACrB4QOSeAPEtg9KVvpGV7wEbrNJCQp173yD2k-Bedxz_l9hbDRAb6JYJia8o8cdUYF67IgdumsgJHlNJ240f8Ksf3cP6TU0MAJjF5Gn5gONjIoQbusduzQNJsymlE3FKahtphOdvwFdy283KDGZRXsYVaCRkutHSr44U8aTsdt1G5QYryd9OdARaLiK3pXIEJtvN3ur23_EmC_QXukzhjOcYvNuUOq7CANdUSUB-ouuiiWegJnK1OAf4oScREjArFpJJyxbDlp6EL_HJZlu-lzHkfWjNvY-GvO5-DEAsNouZzKvWNwrh3VOdVQbPJFXpsn8pP_b_fBHgGNAn5U8PCQY_CfnqGysW53WdyZguMoYlFu4ScI5srwEKZCgW_XZlCHrr2T1nEEAe7fpUvrko4EuIpCNOTKKGMLvcYkRG_goqR4KZSQ17Zl1Hr9KaixeEUKzC0QrvEH9WO-8Ro4r4htuoTySPEqBI0l81GxQQOWkQOR9gqU4CsDVsvGegm3RwLZcH1GHwAP2nGf0gvJHoFk5Rb4gJZnRZJiapI-7gpc7sdzgmzq4XBkLeKhq_SaGMtdo7z3uEZPUtuXhL5E1uoFFca9HmSIzLAoYU_cASIxnk895aJDddpP2nXgoJf4-Q9mudkWdvVYmUxqaT6LV7Y8STaxgNPvWmx7YDo8QT7_4asyf4rh5pVNtzBhOAD8ivekTdeLW5_IxDsVxE9TWHdW_3YeWcm4fxpTSp71CFRJpqw9XR6tWulskKj-8twv3OIAnNi-2Y0qhJ_Md3D0t-n5_ZC9m3btk7S1s5TtMtuz9yynahNfc7IwIUG7CYh-9hhwZQlIka6TQy9bw7FeOQ0eNIg3H32d-GeDmsc0DwG0AlcnBKtk1Z_Z1s1yu2dxhh9XzCnVe8K22hV_fp0UJpQ-8E4r1U6FdTriOpsK5gsuqEYl9o299wMBtN0SVBftK9JIY0ZBfd7Y_8mx2XvKUpXuG1PZAcpfJ7sC6rv_A8RbFNx4r04DMUJF4S5VLtuH0-DMF1MrctIn6TGndbuISKllIyub2PN19m__MmSkX0TirLooE2775jkplRAEO6a503fS0im_F6M5sM9BNKm3uBR_7eaqIqKDfRWFC_magvAUds5P2YQPpa6L8KmaZaXjCSQBQdNmKP86M4UZ3Z4-epRo4xW0_4oViaL937-KYDcWnGG-pQYiF55nNmGX9UuqrwW6wfW4BuRe5hiHrqw2sEMDlsSE-mH9Vbtd9_aij9UCpHVAm-vSlnQN78tNSUHFOfW_vMRnKP3L8aEJjaLfEKUm_Q2puBGjqZi3B5K1b3N2KVmiLg87n3Zfeoavgv_i9sQwtLj8blzab6DXWXyaw0c_f2jptG2Uw8q_zLYJHRCUXcMO32Ud0CyX3syEh6IxOFNQL4KGOk3-sV2Sqgdi6QoWgYnbMXrCQyPuMYjucxYjibZu8xGg2aLT1I0dxvmUvoUlv3Lao68zKLP6zj4id9sqAkfpVGDzhbIPD7oKX3yew8Ch1tvg0qPWEpFCdZS9hTEKVFOOSifIYjjFbFk0i_LhIoz7yYo964CaScsnR8Dd-J7sFf_zfaehI7fX5clesyRRGz4dXACzylJFN4ldYi1GH_H6l_bxoWlR4e9l2FrF2-65X8z-mAJcaB1rM_SoaGRR-UdSe7uzs_r1P2qaBvdnTUHinkiKxrT_hom_iLGhxIdf_hj-AvW-zO1XYXUkrjHaYor9z5B2DksOljUvkT2ol5pW5-aXozfF90Aa391B8iHTcsMsIVaHHTPtAh5Z20s0dGvSTXZ7twO1HYq9AewdDtobq60l5COeDUdXiIQvYXAs3k87aNKXUhMarKNxNyFJZRu9vvfE-S9GAuj2me1yOD3KsGV5hgvyf8hm34uVzuYCbtb-veavm-MOM-gftPxIIFEnr2pp680hSBOkBUFlM6ziLf8WV1GmzTAlmACXOb6tH2P7SD9ZFztOVAtGcPraqtNyN77NA3xklyW1lMGKm4tGT1pItvSnjrjWyH-kQt9vQK91-lc663eZ6X-vfSShiNDDqPj5ceDNav_jJaRNyUpAKE5Ml175sTaB0Dlm-k1BYIeihF0S73mnsMWfYpxn2yKIaGHssux6GoujRW-ReDOqcry7cRpDfvj-b-Y2KGiaiVbnuSUAD9VEiorLEi9QYV6A1LMvGT8S2txNmsmPjg8DTGd1apgKl_yEV9m1hE4PpJf4Z0NzMAXHqXm81DSZxMUgbGQPsYhxGbHNyeUNfvROPQ1-UQmbEdrCESpjX_kpwZ4NnzusZ4PWqZMRRJSzSY3MV6tdLu63Uq7nx86k5LAqlqmbolr95pwQ3IbNW5Wi1NHw3woowW9rT86au_n2Trocc8vvgKy7IcEWW7Nvl3-Wkoh7MDR18QqjBYV81Fqf_OygKG6BFOfcEU0hWOj4-RjRCLudX_D3GoqAauCv9MTM7liRn8EeHYMoenrWoHWt-pjgtI13_0yjzB3PNwXMwNhVz5c7XCn5XRj1_xNOBtlMXmWBAaqMxWFJo7zzs0N1QB1_u_1raDb0p3ejPms0h-LDiYIOXMKXZpF56ch8N1pbYc9zfPYrkpw9hJUchbQilCqL_yWR_mf50RkVWjXI9_iXhv9MrxFC_PLfMn0iP5unP78xOXDlpvGhFbRfYOKy4EwZRiMwiP53SO0zxe-2TCadYr8QE2IuKXzc8fa9IhWH0CPpuBK6IyoYirGhICtGe_G6oFw5-jKdhyX_lfH40erhsFSLBPS3elEonB-V02y-S2dOVdRrZmOzRWQLKVGik8bwIm8ObvCMHYGgKJxqmKesrcCxo_5CfWXx1YGdgFofu2zv8qQTzxgR9vO75T7KfYKE_12XZ1bjdSE-n_cribiTDYXolaa0a7Rvtg2KhJnm"));
export const STATUS_PLAN_FORMAT = (sxT("FutXw02Ci4P4x9tXQ656moHLcff6TN-64quI5SVtF-wfTiIPMYC87apXuCjE0S6HmkjQ3aYE-z_6btSsrnnV28B35UlpUMcc-2nGrrLW2yESWhKroaiwmu2ZhT5df5SBetYLoteQ1dmTJT4hGPycs0rkZQRpzKKtkAmO_9phGwBWN62VLto1RYYeW9Z8ut1gDcbSqUWuvWxphIfJoIaVCgFUetzfgzIm-QG59TMQhC0_KoHLk3Tq_6JODbw2xIpSTRKEkr57UTyXwpL4S9BVzwQYO93-Tccl89cwOO8_rWOj0CEru6LfYC_xzsbMMa185tWHfPsfQQdBxAMpxTHpBx7s35QCxWYQLcUC4WO4e3Q94SkqJSM2dh_A3J-lM5XsMoprvCpa0J7Jb08N03wG58vlyIKJIty6sf1IwC5B6YXvGHtfJJ_qKoXyxEskNFB2pqWPGk2MGOAKdCgRWJD6z7nuKOEeSXrTa2UviXVKhmC989eEGeppNgtSoOwuXVB4XLqOXEQgviFGP8Wm6B2nfw4S_S_rHZgyTr9dylBplCfBf2WuaQTbJkQ9kQ1MVlTpi9CoS52HPP7YYvz9JTeMg7hqb_FJhmutif4SD6K886MBqzAMTmWsvL8DHfLzBPfXx1uyCdxzjS9wFDcyKWYzvOvdf0JE_ujAQmRIqx0WKMndrYfAY5YRgb-XPPyykOmAezqahmzrxYnzAmpp5ej-2JpjcHa2c2sS"));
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
