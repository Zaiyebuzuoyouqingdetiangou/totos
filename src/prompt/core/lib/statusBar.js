import { sxT } from "../../../textTable.js?v=0.28.0";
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
export const STATUS_PLAN_RULES = (sxT("RGGCtxKk9-M9RuBJ3wWi_9tbCOwt1P6tpuP5p3uPpbngKm8o4bVBlBEDr1A9AmrtgSFrBq1qzBteIx8U9m9J2RbWYDBBvqHFTLVl0NQWzmLQnTs27F0jva-wrAdf7lS2yOzcLmaNmRtMjl3mmndVLX72YacoamN7Fl_jCczDBsnk0aWQA__IC-aXf5Vuv4HTw2omAsijEQJ8ZXXub_iff1Zn1TjqAN0gSQ8bWNczSPjdpyHFGCcfxqWwpLyFYjKWwFlTZh9rSEcIczUbSvWV_lqQ6s5gaKQmlmV6pGRl3ND8A4qNr400BzndKdAqdtuwv5VciR1HPm2Vowjbt60-nk9Jcg3yuxMXCmYGqKCJDbt-MuTPcxQrSl_XBJALRy6CG6C6_nY6tW88oqU-GEwkX8Mhvjbm_O5iix1y9XcLEOd37dz9pwE0jbU7dFxasfo2nA5GImbQyDMRSVyo8FMJCr5Ml-1VF6pDIcPcaLFQ77dJ0TJFbQYW1cZ38mpFni-fXsaPpLCD9h5DhiQdKutVMU54SVnezL4Q6YD7PU92WThP_ZiF3wqK392tbZGHA8OXYsXAv1xGLpps5P9JOZnwQy1ZnpfVqsnGItSVWOEMPmOVhLGPT2W_KdWaj0qf-22E4sKnTuhLHVdMKl2a6LSQCGNLy2mWiriyJWza_AhclnrE2qxLLKCe1n3RwvcbmaYkTZRp0FLGuIza36wz7oTReCpBWg24w0Uxq1MDdwBgP8lKfcfGhl3ObqTHIdcmmsgHD_CW3L8Dx3IpqmRDrIlrpU3JHbyYYN-mnG4wrOA3_a3ZILpWYyRJn9QcvIYYZbGXpz9juNi_ZLcO969eJS_2bv4UymdVUAe5LvjV1pKieelsNsp3jDeiWQ0v8kYH3plu8d6DtDuQtuEiTNuVbf6lsKe1ztRW_jTa9gXmvigSohAjOz_Q3gET8GpXpDw1yKnBHYdZHOmHdkK2TRBggetz3sBoJsDKIDXREG3Wx1XRSJ7ZEDGpbgvSneRFFQIerYfh-Sr6k-c7PJFDEkDWirMylF1d0IVCLG-lO0bXel3u9jfUxPKNBsYT-Z33MkpcYlBWUJN-vV75dJNo-t_uX540eioBGqZNMses0eu0ie-JwMO-EjqrxRoSp8u7lnkPi3bp7E92NVS7KnBhMv53a59oDirDtycQarWItaj4mwqQlRNX4XOjxstia_0zc1hvvKVWi_s1RohtMGCv0mN3LcPpZmUcRjPLjPCUltlT3WH0hsE2Oupfy07NDeWJVPqoib__ZNgvK11xSop_eUdo-ppu0ZSUwPNV57RyDYlXC8mBc21Et16QB4DBIwE0VrP0fLVkP6eIZ5_J7Htv3ZRSMjGNp90JToWGDXNf3u9V26JEjpopVnZgtTfhZ-BNarnaZCuYINO-v8u8M2ACo449juQRIGEsqBOhXCymj98_t46aOYYrrrLIAoave0kOZDsXV9g4kqrlVhS2xO-NIdbP5MH1WtPNmAIPxWgJ3BpBkopOCltVavlN7OlLT611uHSZ5omc40jlihCOhaA03oSXE6tcxa42rkvvrxQyzGs8P3lC4Es3Eqi1a_Wz7PtFP1-2BskDL0xGiYnrMJCDXxMvwal8qDbqbkhWXrUFQTSP-S-7ZQnojutJKtbVR37sY04yqvk2KkqJeukZCeF2DwWP7lveTZ9LPASCO0akKPAhpi0xpIozrSJ1MfKnamW_HWIiRexqtxIXBwNfcgR48TsG9NXFiz4YSDCO-02o4BFm24TSvTrGGy6JC_wr0W9UY1tRvVIJdQj-7buf1UDBLUUPU-d9kGKP1EVSdnCpnwXVVEbaNeJJ6zx_E2u76GQKNwuiZlGsMyZZ9okxl4jba1ieyCxE7cQxkWbs458RMBOH4PNUDgAitCX31LGWd-s0JzBErDtJFjBotF9k8wSV7DvxZMqnUnDa7emVosmhWXQnf97O-9fByq_xAngQzMthUgB4L8Bf9TpugOuLV5RPGakyTJbwfLIurrR0Z4WV8F75IWWnPxYeKSICpDToWeUlSUyRW-FwrZGqvZyYIzq_8vT6drWLk5IO_t4Wys1X8KOdsjohE7DJRliqeqomuZ_y4MOCN7Ee-F4F0dBcDmlGd9CLBZoQPpmPBhFHtd-3F6BrUoBbgnzvox4cFC64vVyCS414Fxia6s-m8MkHDs1owU1O4sWDKGJ_e5McZ7n73u0OEjEmLu1Cb_5hbi4ady1o2y6NI1iQjpsUARs-Jw-p3rSiKDTgByNF5HBMiP9V_r2wcoeuw18n1S8Ud_5CxEGMIFayBgVVUUcFXYj5NdYT9qwSHNEC3gwGHuzfFBhm-IcFAYohkz78ZD8MAFqlWvMqjug3j2eeOiLAX0_72oUEaHmJkXi7hDhXiBfk8RRB3qbqrdJjLidPK03fvpEFKpBB8Rz16O7PhQIHDh8lZVna1KlHWdXHSaB3eBlKx0jb_52bWk8Z6VmCmlvOw2ey43QIjr_cNKVONK4Nv1Xz7kwB4z1OEmSiS3-YgcFEx4zcOXaDmnw8b0lf-SG90Tk1bCTy089e7lNfoUxuGx7irga7vAqTgDUUqUf58rFCoY05-WHE4NxpQcrAJ5Xg468zH2znqqbBN97R6ThBeCQHYjtM5vV82F5NdIcr85TMwU-hMqwM3k6jDDWP7_xpgGJBP7pCvqg2txgnP5fwz3V0mIV-bWZHKqiPmd9JunRTKRahpgJ9fzs28kLlw0-tYPKigjerFFCrIWfOjQpYodeKaD1t_h9_wG-etgNo52Rcgtu4VfRB7DXFtGcZ_OkOBMeS_UUvW0FNKuxWPi9-a8pwR0XCdUFYg8hle-VLK3GhR2fC_Pz8v1PHww7-IE3n3mvqiZQ28yPaO3gsYgoBxXbHkyFDN535OuYLmhuDJRVbGjxE7hXAi7B91-m4q9SV9Zy3m_fNtVkj16BYI_hDOC7o1OlXQk1PzDYkvS2UuwGjf7qyT24BXjUq2gqCsBm4IjhoDSjLQFvx7n8aXG52ResRF38bMgrT4XfXmSbtumQs45JhXAJqUMyqOdeoUO9txeO7Th18sRJQ_diDlQHx_SKy2jraBdqQHEl5JyvM_N3SuYRrjrm7gt1SrRShXIdzaS5Ux1pgZ_rc3GmqeybFVhCE31lJuLyWNwN0i5htA1bOODQEbobNKu5Vhbke87bfILhHIa6KZ-TPHYcxXCds_6f_hINhI1zZXYdl2jox7Dt4HknLhwvyotwgtYSxgSyqpnmKwtnh4f4TcqIad_PUr3_dVVAAzPx1qf7slRCv4kxUAn3wVUP-Nn1lUhdHm79qK1zLWTPBqw-Z6rXojQoIgNSXn-x1f_HRXolJAvYi523GLclYUIJj_cqVU8SdU0eXAeeO4qIWrPYWwyiBooGkhxST8oDDPChIsWQ8uiC8yrCiXhTMcgNnIeSJVQ8cNMwbQ2PHfGqVgubH-H_wu9F1_dGmKf91vjCWDCeEti9nm4sA9YwiAgaXJYKssQcpxc5XrEBW2kNDVyY4NnfGMpUPwKX3Iu_ImW2LLHmYNK3u665mCbTIh_nABUxExnH5w04qlgX0W5kl6vvbqtcNpzk2bxM-ZIdlt39dy_dUGNTTdE-hjb9Z0LP4uPrwcv3p5QQiuy5421JcAly5H1QP5JywHiHFG_7rK7eIB-oJsm4P2MRb13G8zNUK_3IpQF1SkzuHLa8Jc14y_uJzAMLT4PDa7Ed_AFOWpqc31s-fH3tt79rz3KC6oO77qQCZZyeVO3IvSSTFk_5g8M70YvBWbysCtZdH2YY5V_eDkfic20SXiV2ZmyYgW1qe8dMadGbdsWXSP7DmehwixNgUqjMjkvD30fMgccVYhAh1evBqQLy4oVrIE-GVbhwgBnVITi7uaM5IhIc0ow_2g0cLzost76QGnE4zSsyrLHDG83is_AJTTxSb0IIzzqmNdymf2EmW5xeo1et0pWZ2YvoLdUy8w8vEFNogVBCU2Lhd0PWu8tScEr9XM_h5HsfXKXvstZfvh1oGCA3e_e55edt8WvJT4mv1-1i0DulfnaDqE3ffzJGGpKr3vI4_q3eQ3PpFwNwBGbkJNia9zS8eswMrgXN_lr-w5v37XvByyhSZUKecA_0Hhp_OFjtNlil37Q5chyhfzwW2csQFdXYkttl2b2Bfkylup8LwQgRUHONBHKUoy0yiMIbatdlWPEtsnDrnMGcdj8Em-uns4ML6KaJxzOePRCMmFfh0EbXoFDkWiI4GgN0M386wb6cfweT9TI9I_6n-nTAVL123kyC7EaVzSZV_2iciA5EVn3G8kV4mZa80ev4YlEbX5rPdKeiJu8u9fhJSJZlf8MVjfU5DBeJHXcR52UDcKp3NtHXRIRNTQ-i4TQnWdeS3mb5Xv1060dNeOz_FCw6tfn76f5eq5s7Y2vVTtrYpyeWIBCSNkwIpC0E8MNW_Rp_ME3HNs4NdirDCVYV13xTwn5Zv1ep0VPgoQBL_g0WXhtFlzGjTuxg0hNDL3q8nr7mxN9ssnN8WLGN9zn60-7GNEQwb7srlHLFcMO3gTnpWwr2610xAUoaIaPfOlnkqS7KcrGvh87BW7Aao23N7LoO34Of_GoA71ekA_DLd"));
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
