import { sxT } from "../../../textTable.js?v=0.24.0";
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
export const STATUS_PLAN_RULES = (sxT("8J7JUO6hQ219Y0p7UYhgzgBJH2MGPigIE121k7Z-4TfrgjRRFY2M0UjKMRZQTUnpfE2_XbsEXUwUq4UszUPSXUW6cHFPFAyx3b1-ce72t3AZnZamB47aeAPY69v1i8KPSlQKk1d2x_-lWEnM9dGjRXjVaHKlPt6imXag2jalc71r1aK1NMLRfz4le47M6AwBDE4Mh9GWViS00VrQkPjzhBbBWUqM7nnioBcqxy1Fbpgd-7Ulb1LOd-VhFT_XvaTpka-I8zYLqfeUsBpOMUvPXlhkM0s6qvHY-9Y7r8EPRwHLp1mOPb-4OarjQivw2MA5ot4s0sSwAtHL_8Bb9ev6VkUiT2VJlGME7DEuvSdU0MpqOzxJOAIUHF00Tg-Jnh9ALzGKi20zQVvj0Dq7YIsWXDEAqM_Vm53wwqC2rBAenOpiFUeI1IqKeMrvr4qAYLPyOxu_uEfkgOkDWlsvWpqFAaE4k1p2XzeQF0VUMGjhQF5KIEUj7CmCsL5nmafyq7dJoU1TSnHC35Zf3kIFvcLKSv5A7UGOaFrXvjlsYtUX_5KZ0dwF4qIglpCkuIzkLdIaDutmL30YJx3XXtPZgh6kDwbP6n7NdWRxAQAHvrIDwlqtlQ3ZEapsZkiS-bl-fSS6Sz5XMEdMhsfiplPHhnsHdkbiMbm3V5ouYY6OP5Lw_iGK1bZ8HcVpUxN5ij8rBoEZIN5G7yXkcm9Qfz-kyjBg9MWo0fMyKiQyrc3wkEN5sg8wrrB9hhIgzDeYgKU5pcH6smXkWruSf2VvwAw57qqMnB_a6gX37--SqJFUHc8txax1QN0lKFpWYLXI9HbccEGpPHmH-SI43S5eox-7sx0zOqdMew4oIXjiHuDJnO5_6E63mm7iMNbUDIaUFqsJDC7JvI7RGMjc7WcNTHIsvhy_zDv6L9Jgw_1YebJXwJe0Jt7OGYNQK_gxat2Dt9CIsNm2cZBvHOMzR5vWm6l25ciIjbH63Rzq4nG_3LfmC5W3MtfIF6q9p-PeAH9LLq4s88BuAPLRfdqhi35VIMJ7bUMDARw0cy0Td78fb5aNhUJhhoArCGLjTqe1Q99C0x4UfbYlYaS43f2KxE2mVJhEwpGegBtdK1wza3WMSMVWW4oePjhGoSp4UM5rXnA9C1DuJ8XqwTR1THPGl_-3eOJX2bQpnSXEunF2A6VjvqwdJv33P1OG3jEMZRahIDH-hCtzoIdngBZyLPHBvu3lz3891701n9HjXnni9ppYtz-ePxOaliWnlkI8ooHFre3ZoxMWsufrn3LtuCyM7iReZV-Jg_W5WuxfJ2Pznx7pjJQE8g8iUYKFqVJPsMBNrLjKWJnDbsTTtOm2G9boZRpbJI8pwbV7m2TEock72OPHwJAdIeYViQuV9IpjBDTggbWULHwAF2uzmN5QCSVwtTWpM6njPwc4M0TZPsWxMsrWl2S0fnldP5FekcvOSxxIy2n7T6OyLebvbyg38EMx3qefLZ1cLWtJJ_O2ypCVisF0JbE5HU45hMBqvoD16K9tidggsRf4cM_7wj1kiRWRfhaKD8UifegoGHlbI83IGxGT1Eq-dfbe5y5bmDVxK73hj5ZxRBYPW7IZM0I5EmMvyH5pACQtssU5hZwQEnJnvETlndvscsJGB8m49MKx2CVVIWjw5k_fwT1Pob7BoyYkDyZgWKLbVkvLGgz9gzc-c8zs_GZatlqe39oHMhXBVxEA55N2KsaWcR1piFr8lKyRCCXB5QlUGOHKf4GJBTdlu2Pr8RE4A_mm57sz133bPPxlqHUWPlFBQRIHgMJn1Pce_pYHJ7PmK79H39cR7uPK_EbeuiZkmZnIe52s12df4TT_qQderITpcpH1-dba-13WDgg38ir1d5nCo6h1p3C4m42nw9iKHfqxtF6hwgbNKEZD7RII_bkRzjtM9KCrUqgEVu7WbdOXVHOOY8A47c1sQsYK_swahkNIPknk9SCmBY8EgGl9HC9WO_Y7GHKz5HW6G3Nsi8HqSOizYZZitXugds4D6JFZ7HBPGb_QTsRTU814U7f2t2uMza-5t_96M4_-wYZNfdZZXS4kQn7eKV1JdUn1fJ3TwFRkeW1xkXQbz-eEYsT5b9Wfpa_yKEas2635I58U-vHY0dLJ7N_CWYjH2KZKFScAAivFrFyz2oKSZdSVFhRBI3oFvKmwL80aGhujg9nwbnIaqqPDz-9hzSbISTvMKRH8ZVvtOAjzdthvuRaE_wvhKmDs3fEnMyM6Q8TiSLe0CHGGIc8M-An9tq-YBCM1WnGShHSj8rHKNm9HCBo2aYBp6xydoqUMjFfbSHGrBzJYZrGSmGbUo6Bk5HCAFo7dm4Nzynum--YziYUUFMDROPuilu5zXFaXVrwYEEzBwQ_G4VJQ68iqsQABB6trNKUrQfgaK9M-muPWRlOmNhHcGTuG0hBrSlM8M6_0opIQOA7Fbgx7oaq3iCYOePBjB1L5t34fm_QbPDVrHLJzupEnsTm4lEPg4Dm24QqXLFPDGYDw11NVjSTCFVltqF3M9G52yttsT3i2pbz5fNvRL_cOW8PwQbIwLEcuusxLVTjGWE3ECvRBIkA7McFuUD8qIkH0CUtso3bsRiAEPbsLh8qQQ2Q_a98C03DIdgbc2q29kVTbVTqQ0lkLjMPDEQH1dKYMcbEoN-wp38kKUxudvE8yyDIQDqPKsLtQcEPMhAhfAAKEcXGPKvXohKT5I8h_Sxc9yl9hBPZQj2zn9B63sna75_RoYip7N7NQ_WWFING0Fg-8fuh9FBWQjZJOG9qfBmvdZSxQCG7bsgrw6b4Ii4GJu8ZlTREvwqrD9Rw496fvCz9WuH9jHGi9mqW9jNmWo0ZX9r3H55DNPwCFiCLP7VxQcBb6sy7Na2j0LDSMddn2nTNamTvX-EPnKwQR5OaaMJFgGRocLAEvmKI1hQHC-AO8PSaykynnrsQtDfa3h7_HqE95pWoHk71YD8-2lE46kvhVjkLbGnte5txAhjF9JNbEvZL_XjK86j1Wfk4poA-47-rb_80ebtIPXzowlH3kfKIdt5wo_uAxArolWo4cwUbt2G84-s1aoc63zT3Y4-EStPk8Ng_ehaL_z-veRFhxs4-iLBTa4oclrrGXv4ZR2AXrnxAKQWWdl2S85jAMQ091GGltsRGl7Z4WBKCLBLQqpX1D-x_DSBQMNJxJJVa0xvY4BYmsAPuJ5D4NBcXdNsN4p2s2GXYrrpwM6XlG0ApK_PXK1Npv-GmM8ye6p0tYScFYD_Qf-GHj1SBgB-1ZsC3Zs2tK_3kfADQ3s8x5LKAhBDEx6fQrQD7yd-xIJC9p6Is_LWyM6rCYEF0FD093pA_zdoTN6C2CYOCPzNjyr1HQg_fp8sd1Vw7mLliyLENo1Em2sfvmSl9nrLWDIdgsw-_hlzOxw4FrMUuFj38eVMsaKPjWJtcMdArRzF9pLmqQQg21UTo8p5z8cQ6rwBI4kTJY4oKeydZvU7tABF4O-3qqd6PxgWOphfbbgT___0AVBzSdk3dSQEXp-a4KAY0wUqf5PZZbxvrnDsnKmVR6hHGDUzR_7sFTirLOGSWG4ghTJlZYkpJxk0R3X5yhhDK-Mxe-NnREeMrJuyhsrYCV5cnJVjFzllTrh3j7E4wLGDiB6fdGz0IBBhMUSlMcTjDIIZdo_0EpcfHzM88MuXyVSmmlhXCCS8TirDsPYEhb1cX1MTljGBB-LdGTcROkPgVhH3b4xOdBg2tjRSv4vf0cqHGFkPhX0n0REAPSg_1itV5fY1sjE7V45fFfuinmKpJLiNyIwcrSrPyl2HJTwBwsL6CMNhD6qk5sMoIh3OC0geQiELmVLQn6mx-RmlOxp-T5D8hQIJNuRo9xerjw282UGEdxpkd6N3ZvRTvuP7A-nKBIy0KH9fGbMvTOXWwrOg8BDlrO2eIFlkSGVwqNVPbL_9Pg9oM55DQEW755dvDSKXpDzgXaJheELtXUQtZY0lFdM3AoR147kAmUrQbBFB6KPyhViOvH__OT4ZB9EgmG3LAXYcYhIgaAvuXX8zyCM-tN_2Kox66EtP65RfZM9sMB_We8K6pfAy1_iwhQge7Ws37-2be1QiDd2cmPHDI92XcPZ6_RNHOZk-4BJkV4-gF7LKXjgtM5"));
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
