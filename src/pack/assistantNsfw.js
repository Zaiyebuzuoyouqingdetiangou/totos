import { sxT } from "../textTable.js?v=0.70.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.70.0";
import { P as PERSONA_WRITE_RULE, S as SUPPLEMENT_LIMITS, e as cleanCard, C as CARD_NOTE } from "./helper.js?v=0.70.0";
import "./idle.js?v=0.70.0";
import "./boot.js?v=0.70.0";
import "./chat.js?v=0.70.0";
import "./panel.js?v=0.70.0";
const NSFW_NAME = "NSFW";
const NSFW_LIMIT = 6;
const NSFW_ITEM = 400;
const NSFW_LEVELS = Object.freeze({ aesthetic: sxT("BYzSjI"), detailed: sxT("fhKUDy"), explicit: sxT("ppPXt4") });
const NSFW_KEYS = Object.freeze([sxT("Gi0rqI"), sxT("FGorqI"), sxT("kGerqI"), sxT("NYAKPw"), sxT("NYBmP4"), sxT("NYvkP4"), sxT("Gi3xQI"), sxT("7sFZvI"), sxT("4GonyI"), sxT("jGuvBw"), sxT("jGCL44"), sxT("dZbZvI"), sxT("si9mX4"), sxT("ohuAQ4"), sxT("zQuAQ4"), sxT("v82AQ4"), sxT("FS0DqI"), sxT("vpRYY4"), sxT("lHLKv4"), sxT("Qna9v4"), sxT("DGxKvw"), sxT("qDLdm4"), sxT("AhBsqI"), sxT("iYBRqI"), sxT("rYm0qy"), sxT("2VVwAw"), sxT("6DnsDI"), sxT("Q0hV4y"), sxT("hsJNKy"), sxT("zQcLq4"), sxT("8N0GXI"), sxT("ZFWlDB29"), sxT("HGbfvw"), sxT("Jl_SXw"), sxT("zQcGt4")]);
const HOW = {
    aesthetic: sxT("4UW4kwKr9MsvLTi_1DnwJLW1eB5ih02Nv0zFTO0_CZliYhQXCLu9buE522fUH2tKwlMVnrbjzO2EFGI5Bvm0tzDv6ltLIw"),
    detailed: sxT("gsO7h5NAR7OwJyDhCv7-ow7Gjv6Nc4zWHnRYfbWQhzFkInXQ0Eoq1X5Yi1QupN2LVe7p-SENZi-P8Qj9ujR_Qe7vKN9"),
    explicit: sxT("Hw7CfPLTQxizQIcyNfwDU_AI2lJ0SjEW22OCzxDPebcmguAuqLQbGX0rG2k_LQTuggdZhMffDZlfCbsvV5ytGs7C9bKqxlQxR_SaQ5OZe_ZOnt5DjD278JLQVbAmedQ_O0ZWWfA-8swxysqSFyLkL2aNZBCtR7tNJny7Zo6VC4PB6I"),
};
const system = level => (sxT("sCv4T0KKtD91XFjSZfNzpJpv1_W38HMgyNbSGKn7v3VdXn7AXG4xTle-Zd4fS0s9R3YWtEW3xmhfC5BlYJCQMPFbH94ontwF5KDK9Np95mPjTtGfX934zzcxQhN2GQFyfVgu6qHPccWMfcFryRacpM6y03OFFdyJOZ0QbluWYTaUDGW61MSZHFigiNwmbB66Zg0kWGfQv-fzbKGcbWA8lSbtyq8OMTrWIz18Xj6kLkoIaC2NZIr9dkYUMsEFQrhqT2ZhfbqPpBWuCFy_Y4BqR6iEIqTzveU9nI6nWiL3fRxbk8j-bPK8zHR6wqRhs-nvsd7JLaKfXB0ofmVIrKQNq7WmpN7DWZnvmQVWPX1fAbKj7UZHUqidhv1dweCvTfNJU9kU9ZJsaSqH6Amy7uHXB_NyL3iYOIgJpYTmeDWH7SV6GZb7qXOGEEjC5fYuy3h4lucLRs8FAYSwHJ1DCiHBnaqjxH2bks0HNyDFeXjZ3Xpy4LiYPK6W__Z7AnP5XUPjXBj1n56JcH3PEHa_L1NLv9VDw3iXNcVzOfwNszbWLysxs7Gnm5SH3QtCAbcqKrK63lrRSIhn2NBcIFurD9RM6BHbbA077caLM21Wl4e2267Qatja1GVJzISDyQM0fOki63vGhsTz-go2DWFrtTamhpwj_KWiP2rpPGO0KYBk3VKp6Sp2UeOzDE2h8SyBI2wyew3kAg0gQaBzpw58eWe2a1XpsAODHm9HOd-l2qc-TtDolFtd70zrMeIAiLdl166DWybCyPb1i4bTOMsP5e4_Ih0gb18_v9Fi6FY4tIyvNWNWD9a5N-NvCKy4f0cWW3qiH20bs5SEv64gMyuSNNzDhCrIJhjafAeEzClYnQ3f6YZKupqOuoDvgkxA_-cAwh_j8nODxcq1UjD0jcO7MBUZzj-0MRHunqasSm5bdFqOeqhsTEEgdj9vdwtRs--gBQNSrSglIMXPnQKv5rrGbYYTf7JV9UflG9-RXVWjKbT5sz0zBbfYMgW5eQhzsHqV5nIgziL_cF4QoBukQb0I9XeMlH9SMOiOeiFEkq2AepbD") + String(PERSONA_WRITE_RULE) + sxT("TA698yzk6-JV6Lnr9a9_yz8r1Z0ZJiptuO9bqLI53CJqSE3VbesYxXHpTSsG4jDcaQOwCIzOnTRuEns1Gg5FQNX1tTfqOQwxQGkA4FsSOKlCM51DG-eB1g1Y0b7v-gc2BGKxFcr5L5lwscnRRx23F3ItkoEaP5rABSg5_LEDSFQfanmZfsjzlRhgmMVMxL-Q8CvyzfYTI1100A1IvvQL0FuDKb86Dr33liv9vmeJLwUhFzVeWzSwEkisLFtTA9rQi-m") + String(NSFW_NAME) + sxT("hQ5Lud_NPiHlUU7O5McuyvqrfgO6dUDx7g7raZAk9eiZmY-GOJrv3AazBd5K-FuhEU9JzD5hLJFkNgrBl_m79GEE_yS6gI0MNf-DYvBQ") + String(NSFW_LEVELS[level]) + sxT("PFu9Hw") + String(HOW[level]) + sxT("sIBYCTsMqxJL_d3dCSR0EGurmCXPtbqqSkJob1_FD5Tyg4Pk6E6wB6kLxovdMW1NhZNyfC52OT_l4Ml7RE3ezGgltezpGH0-aZH2gnU852chOkdlPlZGpUqHJneFcE1AwPv") + String(NSFW_NAME) + sxT("GcMBVcXdsojtULUMJORHUd1NzSsN5XojELn6B0AYxJlXhvCl03elUUvy3JFlC3dzngGTpBeQm9qzyj5mD1uEbFve6HhTZ6WAa9Xh3LrGZ-ZKVLyD0KhzkV2Jz8hFa0IG9JhDxvLcqPrR2cA-sLcdIvKe5cCpckjut2ufDxLQRYwH2u83TUDEJlQPv8U2bm0pcHxlRdTM3_dcsW2yY-bab8UtOhC6hawYf_YTjw6wkW5sj7k3EWJfHszBnosqLI6CoUJ9zcpalnN2KPAcaOJgVE_ZNMExEGdQWaY0ytvQKE3iEqugZo_Ab5vpBrxPma2pLZkWhxI16kypw_Zxqf2JfkgJ5hOvKlReIQbEwMlb8bzMOQgb3LNnE5tZsH_rqI"));
const clip = (value, max) => String(value ?? "").slice(0, max);
const nsfwLevel = value => (Object.hasOwn(NSFW_LEVELS, value) ? value : "aesthetic");
function buildNsfwRequest({ parts, card = null, ask = "", level = "aesthetic" }) {
    const list = (Array.isArray(parts) ? parts : [])
        .filter(part => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim())
        .slice(0, SUPPLEMENT_LIMITS.parts)
        .map(part => ({ id: part.id, title: clip(part.title, 80), text: part.text }));
    if (!list.length)
        throw new Error(sxT("s0wA5AzXMGsNu-D5XI1lr_Dl"));
    if (list.some(part => part.text.length > SUPPLEMENT_LIMITS.partText) || list.reduce((sum, part) => sum + part.text.length, 0) > SUPPLEMENT_LIMITS.total) {
        throw new Error(sxT("XhOhp-PGEIOOXW-mBNLrPvWtUkkWYVLo"));
    }
    const which = nsfwLevel(level);
    const ref = cleanCard(card);
    const words = String(ask ?? "").trim();
    return {
        systemPrompt: ref ? system(which) + CARD_NOTE : system(which),
        userPrompt: JSON.stringify({ parts: list, ...(ref ? { card: ref } : {}), level: NSFW_LEVELS[which], user: words ? clip(words, 1000) : NSFW_NAME }),
    };
}
const cleanItem = value => clip(String((value && typeof value === "object" ? value.text : value) ?? "").replace(/\s*\n+\s*/g, " ").replace(new RegExp(sxT("5TOhySoomA6_zg1gywdD3a_KCbkWsjBRYOLamb4-mdeSxSkcOArCFc_geaZLljZivsztQkzLTWB9GEn7JGf"), ""), "").trim(), NSFW_ITEM);
const bare = text => String(text).replace(new RegExp(sxT("_oOhySooEIRaq3I8_M-q3a2K8rkiK7NRCuHtmOAwWuHzcpQ-6zr13iTgjaZyGr8bvLznVQtLXWAoGkF978f"), "g"), "");
function parseNsfwReply(raw, { existing = "" } = {}) {
    const got = readReply(raw);
    if (got.prose !== undefined)
        return { say: clip(got.prose, 4000) || sxT("mmWItWR0ITG4s8N1RT2pjkRHSViQwJYfqLu0GhdQ5mGTm4"), items: [], cut: false };
    if (!got.data)
        throw new Error(CUT_REPLY);
    const have = bare(existing);
    const items = [];
    for (const one of Array.isArray(got.data.items) ? got.data.items : []) {
        const text = cleanItem(one);
        const key = bare(text);
        if (!key || (have && have.includes(key)) || items.some(other => bare(other) === key))
            continue;
        items.push(text);
        if (items.length >= NSFW_LIMIT)
            break;
    }
    const say = clip(String(got.data.say ?? "").trim(), 4000);
    if (got.cut && !items.length && !say)
        throw new Error(CUT_REPLY);
    return { say: say || (items.length ? (sxT("aFmBEVla") + String(items.length) + sxT("apJzlfrqvXjp5MRNYRuXe-j7RDTF_4")) : sxT("nmxw0TT_MyGKIQrVrzuq-Hr_W7dfpATnahPTYeNNi8FNQgvwd8v")), items, cut: !!got.cut };
}
export { NSFW_ITEM, NSFW_KEYS, NSFW_LEVELS, NSFW_LIMIT, NSFW_NAME, buildNsfwRequest, nsfwLevel, parseNsfwReply };
