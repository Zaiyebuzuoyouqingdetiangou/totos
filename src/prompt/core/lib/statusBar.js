import { sxT } from "../../../textTable.js?v=0.25.1";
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
export const STATUS_PLAN_RULES = (sxT("JEC5zhkyMvB38IsYnFKeJkT_3TrfJYExiW3n7k4gTBkA_pKh6uJX4YxOqbpLBUVP4SYmqhcOgc0-T8BQW9LhUPNdPd6BkTdww_z7JOgKCU_StW8m5xOeYFIAVs-puj2KNPHa6mLU1IuBDkbz-2tleOhO395n1ZDK1nxxvuAarxjoml9fUQmjasgtCbrEdED8wNNc-x_9K101xBOPcWA_ZI3sAzkEtiN0gskNTb66MNnWKcFuuWW5WLKsHauHA8g-6kVm7laFyxYyCCGxWYFFSl-hNpnXDFlDOmEtZHDmZIkGro1RG6p0C2TvczrkO6OdRu8Ul8Rlk0C_vY8E60PLezbICTuLsfq3vmUBsWnu9Lk5pQV6slIgzfQYAGK6RtlnjyRsEKlwpKKEZnUgcELq3GCrQrHkbVqv36LWt2_8dXEQbre_Pw86oUvGnsK3-NtPPDF1XqSabf5HPy2D4Jcr1wdqQ4zezbUeaT3Mny2rli-At8nN5dGpAIUzHPVcgHuLd5l6E3VBWJfKns432CNaheTdr_pbtP-zQ3lqTjdZWmkYASUBs0HQIDx0P9AyhpZFzGRfdXfL7BFeGox-QWlEjnOmk0_jx5OZB9fijC4xz0-7c9nGTMUJEPoX4aPOWMEhvMS7QJecXvQzRbFjtsdvKkvDRwYSGOwHJCO_erMINcaAU35ShiE76O_fvtAb0oJSovyd3hTfI0gXJL8JBohVd6ch7NOS1WlO4yc4A1m-YSBuxadRPFNdwGuqHIgkbkTq0NBhKOyQmivE2whXRAHsTYBFvBFXzOvDwFXhf7Tr1bacrWt8__nLzfOsa0HbNoIzZl-MUqSWb3Usg1ERRX_TAtGjwdsWAICWjmbwZJh8CEwHnh3KCFf_TxOW2zq_clsHVtcwrb2lNa09PisppOC2fst4Co27o7pkFTDd2vsRlTtej4obUX9udELMXR7kCGTsJ6nTN2WtuFznrs41REP4x4bhoAVlBjRkKeNqUj2S6tv72GHVcRX2ujW8DKt2xC4epkfMiC02E4PkrHN4RAC537keXbyCIle1antgizIlW0VFV7yIENueIITtcuh29on4lCXV6tOaMV8-pGlWuGTtsB41L_NRO__6nGcE3PEY-hdmGBiBWPOsCwsFBWfcNKXQgk7QLrpdxq4dD7cXQp6YjU8LlU-T_uGPPhWSe4VknBRbczMSNzTswLAZySU8pDDcdiGnolS5hBdFfA_9rU_fErp-0tRllgLDUw8l022QQnEfxmYwhmQNwbH4_JpRLRWXWZ_KDrOj-nNEM2zYFReUGSvFr_gFpzjD2mWBEplN76nhC58iNdQiRjKzbCQJiRJ78YpbytbbYk2FPaivxq6crJdRn153zFrywIl1PEKA3Ib7P1R_Czh8WXWuXCHUYsl4eiLAkRtPoorROIc24TW5yVz65rI7rC_iFS6V2c29_IikDj3ufB5S-SdVN2WCBpCf99UHysUzJQB2flX-SuYlLS8VbEyep9aNxU0CYyDnMdHaZiXuAtK8vqHvtltMH8jtkBCfIsWuwUXdLrw_thEKpTsgVzv-kwKtHvmmCx6KfaEa63tYit4YHyo52W6CBNfUOrHm0W3nMZ2qeDAevVPxjq8mmWuJhGgQn0LHaiJmyYUcigOGq6yosL4USDK6CaB7cpwpwDtPJK2V8UJG_fSGhHcnYNQ4PnEIchSZC93fGPqVbQQ-C9e8LCH-9wtSNxPwIUJP56bf32rz2FmnEH6KJQPu_6UBFCJbPYyxg_qVnR1CzKuEpNiwYWI1gQkzTFcJwvHeO4XlyVkgaQyKo70UFQRPEfdLpgk9VjCUcyN4zxmAmJ-pUPoRHxDakCdumpK7chYf_d4LgZXcPlhMWuizPrFJTpFbTJ8dh5KrYEosUczmlgn8qIepTlr7HYoSVpUygw4mN8UC1htTHArYfdUeauP35NwzLaDemOTaOINX4fJSV4qlwTq0n1u4HMPV6rb39tPzL5vJHX8yHBlJL_GX-tgK5uROAQecHg21GOeK12B1JmdzBFV1rArYnhexOQBU0-3tA8f1ZCjlAgOdc5MULu1y0-DmYjzVaFq2b_5DB7VUODaiAKVw5FLLbPjIwvvBbRx4BfDR7TSqXMdwHfv8vKSCjSgnEXb9qGvIY9gYhIz63wMY543LbgDJpPQnlWEW8cOD3Hl72iTI3jz6boOEsBLbX3rdwmaBZ5BWjpTspUGQjthttiheai6zs1r0MKu78hisSSVau2LEUfEVw_4D0RnaF6nREPZoj2_gFC5f_hTU1Sg4C3Ec6la4-lig049VfRukIlJNUwr1QPevt2EJ88c9nWL3EDW_MoBBbaa31GNxn2UU6YgvFK0UQEo_FQ6BIPU-Kflgi7aBNXR9HfyEcfuK_hyscdy9BV7MktwEO7QgSnjih1_OD3b7edwYrpQXcxvQM-S2oevp31qxc1O4mL1rp46xihpSziyFYTM3XdFsCsPkGXk9Tn2pJOpJ5ElTKcI8VC96F7V1uTb4ulgmIMkMLnO9_aG_qV75sUAuzS9pv8pkoE3LiHg3CWki3pQW_XiZ34KBsMRaYlhVn-4QYbHMnJJcqn1_TQkEKpV951yY0wMReaaYJZJjlFUweyvGh45Ze7S4hQfCePA1tszXBX8_3tpXpTU6DHslGh9sUMZyaBVZrmkGbEnxjOiLts7qOW6sig3ITS2O_8dYz9hrIDRsIWFBfDADErh3RJd2tPx63u0j8X2ZP5rz8MjF5AMyvNEunlYRAoPWpp3Jh_a5H5LmlhvAox9WhOQCGXvICwdjDLcVozvhAlNq8QF6ndOhQPK3xN3tU7KiRVL0KkOQnSyiDBjRa9_1JFRMaGgq-uffKR9dU6lH1TpdLGG19R60VkWMymFxV1ejzt1KusHAqpifpQ2726N93nMQXTkEvLbGn50MlOf9x59Ebyv4NK5uGsDZRChVR1J5hbShSILjRux_xqVtRkwdSsZHo-fqnGJ4plEO_lGF3i_Xah4sOzlxH5IOBeyNWn0NTvUdceC7g238isWmUQN0-LDEQHGH3_yCcqD_bXaPfRrYnlknsGwxfOJjpg40zxSdlCX9gMQT5_dviZfhynXG9uj2JBwROqiEOOJMYoQilM2FSm44oxGiiaQpfXWlwVZdIDBoqS64FAfL1SCQIqkVQN706eJ5CliaUrao8sGXJ-mDTNOvtNpxbc3c_F9TJ33c__2HN2BmjBimCMy-4cL3hZsF7yPxz5SD7lcfeF6QvqPa0vtpl4qe2SWhmqhHeplqX4EMjnxdLopsu60e4H1R1Fz_I-Nl_WNXSHXMucxf-mJdXn3bUjFKnQ0T5nCod1eN3LzgnD1j0LB_9pYCvgY2i72H7ybMbUogSb0mMX264N-iy38lVqKbRSDgU8u9tvKfCKKGQoOjkvTe7qrHqUCXRP-lEUwQAvf0d0iE3JSr-GNQmWVQPZVapUvXanpgjscQxnpE7lltgRRF-u0yy1gyKI7fjTUvBIItdA2Yijv_EBd3JqEa8RWlyecqkBpswkqoVN1K4eaVbxOI_ja3vUQvwMTOLJPCCeGi1-fWtvy6FX2hKWD2gEWYaHuJiCMP3QWXKfeLQQy_Ao-gCKW8qfrIp80mXLmla_Ai6spa295KDaUcygUNaER96VsZQOqoituQXE10u9L9y225Ol6ydgcYB3anxBi4qRJsMA5hL1ebXUiYYPCUdxzNOpbD6CyP-L6jf3n9OR_oc_D8-GoIGGLnfhgzK_6WtTX4Pac-TKey0nBx4fUTkdTwN8ucB-xeEqVkQp3ovz_NVN_0Y1-2-TpKPlfILcWC0GIBDS8WUbmcIxHaA748n63KmZ2RtVJFyl3Ep4CvopOIwSshi-1ieN6DhWCK7vzGJDObexL_n2BRUK4D6rL0KVj2RIaH53Wl_3BkxuJql3xmt7nbfyLmGqXDqcTgAwS9A10eFQ4Z1zaBMl3WwcCo95etVc3nCDEWb0IK6bf5vC5M_xUJa8ZMCAEKGtsFCMuyEMNML8htFS-No1w2lGuXGGiXap7K6jzScMBEQfXws8RDaYFmp-N1spjkclK_RLIBWg_o5B_z15_kWlXpksUPa8i_XgWJ104DpTpBmj_wmzDdnzXQ-OXLlr1UxnMkbD5VxW-N9rsCrV2_LmQ72EufNTCbS7FOO9McsRvcHqALzS5R7BMoTBlOiI"));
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
