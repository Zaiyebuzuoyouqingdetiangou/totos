import { sxT } from "../../../textTable.js?v=0.22.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.22.0";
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
const SYSTEM = (sxT("FSBvdrcmPA07-1Xc3o11nTFZIpK8cDikV6lLxBRzDY3WCQstIsgP-EUEFvkO_rIx7v5ql_FJN92nnHHdXP8rTfUPzg135uAGaDL5n6aBFh2fUbvjm_oEeGlFTcFdXS8IDPI5jJ8MjHeMavisfwJv92cbm2uJEgfbbp97lAPnQGrLuw67qQlDSoIYEV-74ihZbQ91z7d7wmIGrB9aenyZ6KfNFWqqdMVO2AZzy9luQApyydKaxZ6rjiWTTrR1lzHIWlXiACFUeOMjBSa3eL2CFaM5kX0eOt8ElTxTPVSa84VP9i6E9tIyPs3emF4-7mkor-7IqCAzOv6uRC9d7u5bqi8pg2QTonMghitbLMwz1vJze3J6FQvci6gvzyXc3dDgVMr1kcQWSSIHIpFR05XeIeq7Efl9i2bmILbM4Q6PVIlMGAKgawuZk5aTDENm0Ghw8kVnfmmEHvgT_ek0mNXkyN5nqMoXOhbNJJCNTIMEscMULJYIR6uBBV9cE2HQz5Wj0OhRrD30pbGzS_j_X46fCp1EWd-siKvZKka8vGw6F02TBOMxOUpyOiG5abnoMbJT7AoHVzekQpXNdI8DzA_YnZKyYKTCaaFFx4VP2VT2RFoXP7F2UhCD8YuhlF4Tc2_iYIhkTAQhAmCd3xGucsU3u7O7XSDBwxliRIAy4O61dWCF0pCES7vAhaCQhtho7YmNmaXxU8StrPu9uGtSMDQ41Exl60KXcenCbH-BhP2vdtzQPjxsOKDyn8_fe4X9F3PAwCTLTlrf-fbqbZmI9tkkgVniqHSbJoWxv3p5JPts8m3vqNwtzIAZ-3blaXcqx4wOhSX7qI1MZ9BkIVm5cAtW7fWEpDiKPAigaDRo9yfWVOkSq4mYey4avCRyL-qXCNqNg6vioKF_qQbSLPcYziXy04IFU1yW1wg-djhxpqB3Vzw7_1Uj89C_VyejUg4pk_O147V06qZ7H20bEjJcZPaRMv4aSTVW2hG9_62NLmEbwWS8UC72gNoFqafXvtn7bIrC6_tZl5fTT8wZ6tZfHvZP0ugUcAGGOfAq0oz04AWMHKlBnO9i3yyTZeYQpprWT6kqFm7vphMI2iZsdndK02I_67EAmp7MM7glbe8ve3TMYmOV1fzPm8NcoCmm1D19ubTnbY48WamGwvBQ6LvPRlSmZRQiKBAgI5KRedoOLRJCV4a87fWBKxJUeORkfnX3QiP1tnDD5EVyapWcRltTLXPzmhX2WXAafgYfgwi2ineMFxfo5d2mfWO_EteYPAB-lPqLz1JSlPSNofeHOfPR-O9swTs__OdL9rgRyHqusGgLGPlxcG3smJOmdCIi77bMJ9m5z-qai49h3ZwD_ClYuwYDqcO2z9SH-i2PuJk3MDccU4pQJWB7IUWR1J_5Kt81RQuR6YUjUwm_59qAUbXrdXc8jd3Q1wp099xvGholoMQaNtfQLc12ldxQEP3BIix3h7ZEsOiD_E0I7YgUfBsXdmEpRDK0HmGw6u_f2ICETYPg1Ont1S_UGa2eF6JT86V9eJZfA3d1ZvXKQyvHbeTwuQ4GGnNjh07c3WSqteSM8IHRZpFVWA2Rc5MDxIJ0Qj1XEo7-1Rk6R9ptYWns35xZfnwbRhxZg3gRUqo_64XXZYgumxq-nLVQAsi14ud0VYckAORRjCIDq0sDWorTG-U4rwBdBVkoE8vIPUp69hB85vNxKejbDJNnzzTX-8fH1j89J4Xp6qRA1WTsEaIXIOC8ZuQShVhbDeB_Gk44_d9EmFVB_vO1yP1Z-XXDkTC69-UqZVRbv2LCE8gl-uA4kATzHUb2EmnVL0pB06UeJ4krgSLWo_DzbRhJRwo7VJT6I2GFhxYk0ALXFkkoFtFk0Y0bQlCk19XyxHdyr_fJTZeE1GIBHucBqNSn7rIafOoYFNhkR8zCFZb9_3uEIlNGXF7T5Hx41UnH6DoRCXj8v5lB-pv8iDjEO-EdJck6AjiZUT3scY7km6RNXLpPa77iqIxz-kwOUfloSUty9WwsliRvUPs31sid0y9KnC6L7DHD9K9bgUxrk9sGV_ARpSHEMomZLW5IwnS-CG8BD_g1s3n4baM5TAjI1jac5pJwyYyXgn-RoqLZUrk2yfGrY6nqkCnWio7OihAebjixZ9lNIyRA0olbCmGHAIFr-5hmc_XOX2W9C0TzFnHtX9bB8peu3FYEwiXwGlpI-ChgnVybYdpLdKROc9QWjh1A0cXmR8rly1IPW42mJY-jWD2Q_BiUURUL9Xyr6wypJ50LL51BhKLaJJE1y75M5h11yl3Q5ImIKhkt3TZsu8IWZQv5kI9wcsCOlfYaBjHRhf96u9hBMrHGiTPqc3tfTqRmDPbaAy4gfR2buOfFfoUAQaf53Tq2xOsN8GPGD5NQHN6kEeeWK7M0LnV_rH7EmSkfMb_SJUXGbJ3r3ljrNrqcSbNrgeaUdBUT-S2EPB6ncD5OE5Z9BXCd9F9a3mpdgZ4y1spiFu3CWxQGCTRqjUWcFsNwTQlZp71gSN8_XqnqBJ5OsRdwbKCIkbGkrBpX0nrU_WGFo-PowZAgk6NLq4Eungz9_dudmNu-9DKPvid-qhPQBUhhpZSUZbs7umVL-5F5-67U_aQjZ4GlsVrI9mSPKLoO8DJapenCD4TwsweWvpAxdhYdoD6UQ28dDPX2SMzydXbh0dRpqi6URBB5abqtBvlrZl1yERnvMKMesfZhEqKefspTaC5Yzx5JKHyP3fYeHjxhoRUozwP4zplSt7hEHDndFsAmvSA1Tzm9Xx0ZQGhfnQBTQxgvYmDuUNaBd9o5SQHgbypsCqooOPCNsMRkAOXDJXVzDiBNXiuW1KHrnssUYslLOndftjrQLHtlSD6qtgDy1ccQm80Enxlh4SY9o7EkIVzTqwTNt39s4tjc7fKkUA077O5ZPIYt-IWyox9I7FHWryOlLwvVXrvCpsBmDqC6exq7gPOq1ASJ8Qnr6pEQaeu9oDQKmWj7VbXJrzKRvFQf7p1cJwYE6yMpjzWnj-Tyg094-2JeeJOLmYBFboAgtW4Pcrq2xfUkTb4YS5l5kgXl3aGXVNJ74rY0b1SrZS2XfrQljhQxVvJ3EQtgbiulSrTDTtZV7qOq-GUwVpUTTjn03HRBsmZDQMoC0gwBr5C7QZXioUYj4Y_rpowUwNlxbDhSGeWhmafILa2-lWRiV_RC_36G36FHlEEXgT--gTX_rq419QHicFPvFXhV48vnyXUSDVUalkNaOKeFUIAnUt0OFzEMNOV1wCy15dQlR3Yvd0a_Of7usiisziIbKy91tGA6_SULN1L0LIcsBHE6qsTfa095V7plV7NXqz2BPEb6Ax6Z-dNYcXlRCwPVLpZL740WPcAd_-dRjdAvy7iOgXdAAzg1RuPcS10BEHLcmuR-STwHYQKn_o-fBdnC3DjZ26kwO4wTCLztfgBVbjWOmFjbBJTHNXRlKXZNLUNrfi2FEk8O8oRzxLhthK4f7vXbFBxoTUF0nHw9VRTpCa9fgFa1PR-nb9_MI6Xui_qWmWqHwN52gznIB-psyzBOsd7ltVWWIYMawXYxSd9LnMsiYWBqjuvMEJ98gde-Kg-poo9NVhzsR__y87t5rdS5pqsb8OGokZ48fK4jex7vyQ8WLLBUMeVwmeWxos7NM3z-9IMpFLUmBMzH4EkltJL5HCtHRA8B456TmTnIuSk9XCGgoodYlBjdcIJKFqFf9bkKjiVhT0eV6G5hienAgCOFHWcrkY8PKfcsNafmIvHEB0BRFYNWi9YMu0M_vYLeJcFCZdSsS-1_ba3dQyzpxRRls0ndVVv6XpbBlJ7Y2TRposlXSmnxmcfQRugv4d7Z6hvv2zuVqXilE71J2KsqAnPeqhArmK-je-jXkcueBiA6PpS0f5QBeAI9wsunlSeqg3K1RnORzWL9_4bC0BmIEtc74UQqQ7dBKByAd-Oput6q87g5yBdvF9R6F-ZESKG27K6YbjXP7UG9-G6bI3MH2wNSQh35IZ4wqEnpCCjXvOblzyYdFXGKbd5go5fW0sTN2W9Og5ied2c3VhjPFDPx_bPUAJ_FFkXunzPbGm9Flkk8S0-RsXq6HLUCiZpqLmDgAi4eRehHnJ8TWnsr1kGfby5-viyopItTz2R2EISJL-c0a7z_Mmnd57ERBEvqWOHZDRWGjo9n2Lt0ACM_abKlAQdzewc5ag6pPv8p8l2jABce0cOzCmYrO2D4NDXiyfd_Tqz6p02HCE7QM3gNK0nSRZ0Iuj_nMVR7MpQ2NXjBqb2yqZ0ob92a1PR76jgk1_IZ4q9gk7pNIrZ_ijqXOOGn6vDWAtY5qrbGM8v2GeF8mnFu2bNwjSkQU8xdGkUKss0f5SWDANx3XPSPgzUdGPglkul4epTk_S1osO5dBCzxW5zXKK6Jhn6jVd3D8qSMsr74hZBH3FcdMDX3LX9IRngxSdUqSYERQLi5evRdaxt8L2i5xV--32tx9ot-8Yi5MCf14zbzdo-Y4OEqKRXr5yTI5ME-BZiJV3QwtAlAQIxmHpxgmwPnRTfg4MBg6s-uIwWXNlXGv-T81Ao41tggsMtWOlEVKA4lxxs_29iMP965Cv9ENleXPrz5Nt9lL7bvbB910LDT6HMb9-YxCMq5vhzgsWmwWQH2ri-5_F2GUSf3Nx63opiqnlaAgbGzHberYCsN-BqP1WUV-9rqVruLgnIL85hhUvLeGpcNMWBJBEWi7KFaaEi1YO-iF0WuK4FWpRwiSYaCy3VTzYOe_qfcJ2DGlQQYqBfX4pomnNSyR8pdZ-PMonz81CkD5JuQQ-KAOQUq5lW5BnlEtEtm70jQ9qHYZem36O_lA5P-jLpfuqfl1tHDZMPSSpSH-Z-B090Nc1wOgXO7OYZbXTEjcfO1UeBCq3PZJaPwFezxeJGUpUuORlJqc9TAMxBMexn01Uk5Q6vBIbsiMVmp5RdyPtB-83Z9Qfvc8HXFJE_5CQ2CSuvMtZCY1Yc0KIbSUG0hQA-k1q55mTwe4NnBHSN6DyyZ8dRFDjjtPaDgCbXr7rOQThy6gadX7apWnStyMX3-QDyz5660j7-FzEoPrIp9WIuQz_UWzDA5Ja-6vIbF-71kx8d668h7H_SpvT7pGKV7UdJSXsn6vqlI3gvKBNuaCUEUBdnpIVUyObLJeldkoA1tWmFSHSv1BWHPZgbfTILvozeAuNByrQlFZKBcEkVFvkug5DH-NaTN3RgnOgrTRtz0O1jrg_mK_tBPzfOKLCoJcwLZNEUZc3gasUcDYJ3Loup9eebFi71k-uZwYE0pDz-qvpR-NN3nTcAlJAKsYLmkqL0p2joIfyeFm7Z82CCH036xE65QHIUEF3RAz4T9zCCSHAj6Vh_mNxOJohS4Vp6lNZWr88mj26T3gH9kmhdasJj5STGMchApjoAcaLWbUErhq4MKbMJZ7FC2Tqi2yT1KNPyjARQveNAVzz-tr1eovV16jwT4O8fD-Bz0X_IyEbBFwe4ZeMTytCYy0nl3v9b7uV27oOxvdQ4NKZGEPyISxefMhbLl5HOnYcAK9lWx7g6FTahSJ1fff8C89GrKjbxCbf5WZW3NYn_OrAXelCC4AbtFa3ruatcpBtFCTA6UwgQQIMogv_1VwgHKQcISquthsZzncWn29mbAzGaEbGi9alILwUsdSeiZdJgGBxlPEp89HnlCTzoyhiP7QCJ8X9ZCR4kG_EXsUDkyUiu-xQE2Ro0X3bIKrB_NQSjcXbOYZhtSjdrn3Ai0xcIC6OqYOh1lqTcvf6ZEjhwNcNZKCl1Den_5PdyRnV5Ucbu_yWhb3hIJwHab3_8LamUVN-_GeEwL-vJpouR1vL7JFVgdk9yTl_X1VkXR2ywBUPsu_biOk7o7KqU9B4t8LCoxzb6Uwte3X0Zqqt7IcD_Hn2MhUWxTxEG3YtYf73_ktO8n7zOUU_c89T3ho3xLeEwFtA8kMOxQSfacPZPw8L6wRWXVS0mlNnFEHpuwOyh_JWBkmGheha5c0IlsKZQMxI98gTDK3xq5Uke_fe-V8MKMg4mHKo_sKMY9y_-X0dD1_yTu3zPtSilLC6BzJE37SStipGvTWZPIUGYgugdvKFjoQRPZ3mhX9R_6KHkyWyMjEBsYxFNVAXxDiNY4TMt7UIhGzjA3Y7SAliK0SNKY7OoGyLTTdN8TGmqZ0CATB65O-dWG6ov-jUeA4wwa-p75npbU-MNAUhwQ"));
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
    const listed = Array.isArray(data.looks) ? data.looks : [];
    const look = cleanLook(data.look) || cleanLook(listed[Math.round(Number(data.pick)) - 1]) || listed.map(cleanLook).find(Boolean);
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
