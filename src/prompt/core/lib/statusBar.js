import { sxT } from "../../../textTable.js?v=0.25.0";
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
export const STATUS_PLAN_RULES = (sxT("XbglO8h1GydyAPF7NrL4L9NjFa7ekogbJi7vnmfItAzL_EfgHeD9aqxIGBPpVqqEINCTQedb8ufPu35J-G4czWkSdaTfaatOSjC5Cc0F9Rg9L4kvoAqnvEp7XQMAasJjJUk2NS7k-9rnb_F81n3lo9EjZ_j-y9i5AP5TN7UjWAUK2JvthMXOly5xc_njrKzJLN4T9HKYWpYH9RGcQFMhEGc_d40kEJ-5DZEKoilsSdRAtLtph6sPnayZfFoicj745XeNBoOPJsvvTpDlAqXRcN8ycN8FcQ3K1lancoJpxH9raLsZUf2PslpRWp-FmccHaB8_KYhYgOwO6LicHZx156T5Zkx8V01vphn_OSIfWU7_sYIC7PjodK-8adUJIHTPoecyWuwOKax1ZOr2rBvatVqlV15SjxAiV3FYurNqfdl_k6iAmBfx1z-P-6APFSZeXfRdlxhbRl_GbN7tXUhfk1djVOTmKx8wxlJA4zyJ04K-HhOTanvWDo1PxcmYUg7vZ9wSgEYdceSU85cCVBV1nK2GBcJKfrEzJlgTvavAlN3TNE5faf44ZXFaw57elHWY-c0CCyIyel_9BcHLzGlF-vusIr2Ft2Ca2HWoXnTJGp_sG6WJuJLLa7CVo9nNp5ZxR4Jq-HUGc21nnBSbkbxIHSVeFxym29nsniWx9hLBkWQs0LS4wsv4A8A2wnX78gXeCzFNm9D1mN7X7xi0gObI9wxkQShSn2-SKvMkZHMREptyFLIfvzNmGXOyjD2D6jKW3xsKeOcy1eGeY-bbPBl9cJ2AKlYfkdjZye8lAzkyg59WLbSrSlL81zzi_Jr2mBwbzb2JpQ8f3FO6go4EcTKidongxhCIKy2gPhbYBbhaXbxHwc2fNv06R6LZSZDOhmfCoSmQV8Dzp7i61nQQ70Gl4QjJBKWLF6oKzeJ1qo80_6K7xLALo5eAlMpG2tGRD27AVLULqynja2fmAz7BZuoaYIjmvF4_He26WrlXJ_c0K_qIT9H0KYtQRj7VlkvQMurgmckKlLslgEO1qndQMkF1pSAJKtwNNcV9lZMEbIO9iedDZmtyi8m3YA0qiRCSIYrzD6MrrldhIj1rCKEhEKiaXznegtw7ZdGFwOP1FY01aTKpKrAI7YyKtpNF2OsOaUpGQtgimP7y6WRc_-IrMZNU6R3YEXIF8LoOcaIbsayXXWpr8l1vE8vo6sGb-y05LeeJ6Iie9hmx2qm5IciIR5kQtnL7CD7CtWuVDwQbWzAZTtJtm5nTwS8zOdreXBgGK89baZB28sUTwxkFjVL59h6thO_c0NEZcSXxXxFdpfco8bMB-V6BCEhhXzpWyh7gMlZLlV2OWEokvktsshUiuF08KvJH9nWNhvqWquC3kpLVUu1DHHqRFIT6FySF7pLPZ2qfZofhcNZAUNhgsxV8linMcatE38JIfHDb3f1Vx3N_hm8VcoICcBbK5FQZwJLQyiNq94LdB_obNKOOf6q3OCzVwUWPQxDoIM3Cnei3Gk7WIkyJ-QytDm9z9uVEBFL_Jm3J970jq6K45N4R7U_25TehFyZjq9-1Etiy9yuT0hrNTM3r-AKYuaZtrmBC7cYdQ4u0SEw96EGdY5fHo21o3bdkOH3NNFqgPaPuiG7ZQd6o8GqIFqu_5c5r6KAmwUPcbCW1aK8gn3KqslmbBqIwO73jiMt6y9BzQLkjqCHCHeAAVnVOi4L2625SnfqvXuRjSqRmMg342DpNf-byt81tYYtIuqUS9CNVQqPNIpInRVA5I7cg7kkVtOrnn1fSTWQRxHOxRMvGPOKw8Od7LgrZCGKSPi8Wj6xjE5R0Rv0akxDlRHVD40fCMSLdt9Cbgl8zstp28i-YEhsoyoX3FbEX_uDnV8pdykOyjaI0GlLAbxJbRUf5t_Cdfw6OaahI9syfoMVNf_bZcBrUSxy1wm8rKzKTnKRCtaFLnWkRv9K3c9MRb5IgBVUuLkCo3hP-NGfDM4FMZKtFWITieqfe0Tm_VIuc-KL6t6bdDOY9VF6f6NZAcQq3njVdLYbEd-5UMwdUaBAbhywV4Q_1derb4X1oTQ_-HOl6sljm1O6qeqZL9x6wCB1Sst6RSMdEyNeik8K6Zpi6HTQi75VvihsPFX1PWGWs0yUAB1JHFsxftbBucgnwus6mhEaEFwxc1dZNeeEepI8v0q9x_5uyRj6a23Pux_waxMt3eiVa_o0wHa6nudLiR5vT1qaRaYd4V8Zlhv-LWaGApCS9IzzFSB5-TRt5kRYY180p0QVQcKwzCJXNRhUeM1CyHIsix-DrU_CVt-unVXmgamfB54jBY0jjruVDOp7PmCSy2SY-Q1hiTZ4lRAG4fMjRDvWhHz0VixP-7Vil2CGIZrKHdD7iTVUHwfHWYJJ-Iho0Oj6kH-6ivOXdpHonGg4suu8_kLub3qQzOa5Ux0PoYUd3X5SQf4z1OdBPmsMDrNtRg33FY0t9AbKCMq9Upms946excghIDgvsurem9NKkOgjTk2hiaqRjxKx8Ga1DJ1NWCaTzgaNkoALQ1FoyFGIAUbV14SkNnZLLlYYBFGllOisLB5wh0QE45WdWOUyOFj9Lwh1fuEdHdCYGfromuPIukntJW8BZzecaLkJce45wYES7HZz28x3ba2gf4o48-EpUoGLlIrJIwGFgVHe9ptE5rou6lbVMMNKTtkBOXF1HqFF8k2Lg6lmeUjjlmx8S4wH0SaDoyFiGX3Z45lbgvRUl0MSSna8HV1wAbWjlsA6j8kNyOnDtTi_VqtV5HuJyhYQPQePzIjADKRoMfeXvlvs5IfdQ0SI09KAT_OPVMLIOCNKjBAAlKMjZqhDw30UqumJ1QYP0hjprlDg_unlLuOggetTgIZy6tsroSzrnk66m-hba0Q7DsKPlAeY6Pqtn6m6qrRXDy6-M3ztKhoxQA5aG4WzhNvBqU6s3a_4KuIFezFdr6kcy05T8XeK_WkKY8xNgZ7cFz8XhsT0lbrZnV08obbjta4XjEJeko9uzdVKpCEu5Bg4rCh5IWmheGVHJSzZZCHLXTnLnBXLAEQr3STfrZIqQ9Yz2tOTkylxMDTcRojL9d-CMZ0_C8_-aVybGYPmmbm3iLEdKilJ0HVQMLJWOiBGMFPgMl__1xpFNau0T0fWvor-vkK7sH_2sjss5YR1XLJLbxlghlYpse2zsGBHIcHHFLi86C20DtmAtK7_PDH3GZ7VwEJGjIF82qVdTwxCdL65LbPgPHFrTEEnWGyk5mO21AX9fmNhCIZ7ITW0_Jmj0tTOSm32v2d9FnljVwF1L0KypH9Ivu-lxQRop-10ABQULqTA4qbmWICEbsoST5KfqRGHheBT1f6USrXXSsyc4SQaLwNbHi7Z8aHTgXU1KeJle1L_BAA274tmlzQ4YG8K4HdO72kXAmENWErNq0HahgUzrN4VX2wq1-LFPBR0RC8G_uvOmxpIhTKwKOm3EExwxSsJLpxSyofSkV9uQ1-ZVtSvkfv3Ituehc9VjcHAXtj4an-se3-0W_DqkFiD934xQiFZKCsn-fqakZJBgYL2NqLhXZrCIlwuuBum1uTGSMwVmqMNzf-tA3oAyMcEVnS8FRK6TD-twZZ5gYCR-S_pxHuggnflRZ8BIW8Wl4RFlF06bzeuE3FdczLZqn_tYTw8_EuMxr18YaJJ_tRWwAOMrdpcJ5_O_ulPU-Oq4YW0KLNdF88pJkXH0iY3Y3hCpWf8--KE6E_pMtNa2xY2cRs3Zmeea8TKrJHQMh7QSPWTK4RIlQohWfN3xL7bSQq_0vy_m8XkzZ1BuT6SP_sLDXQ2WoPirtrBJlhX7F7N8fzTJyjLJBEX0KNdDPnv-xjumu9SWIZzoRGe9cka7A9uU7IG1HeRZrRTeIR7Sa4foDJtA-8pt_7yStLVlhXlg1sINlDPEgmKsrzj6eKgqL_3J9PfjlJjX09zYnNLyDaKie0_-GSK1H0ACyhAvguKkdzpFZI9T1CDgAgRuM7Jwg7HkKafclLQZQsI0SEErEEwodaYx97OpOjVT5yNFl2jpt5rIYP4lGJyTMLpMFbv2JzBnAV75Xil9w_NeN-dof76lumNW4pkia2x_Ced2C1fOeE605cO0qlHvKRgwxry21I7QknDnjmFt-zBgoEuFBqBDOR02RywuUQQ"));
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
