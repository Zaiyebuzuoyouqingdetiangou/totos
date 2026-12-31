import { sxT } from "../textTable.js?v=0.73.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.73.0";
import { P as PERSONA_WRITE_RULE, S as SUPPLEMENT_LIMITS, e as cleanCard, C as CARD_NOTE, j as cleanCardParts } from "./helper.js?v=0.73.0";
import "./idle.js?v=0.73.0";
import "./boot.js?v=0.73.0";
import "./chat.js?v=0.73.0";
import "./panel.js?v=0.73.0";
const NSFW_NAME = "NSFW";
const NSFW_LIMIT = 6;
const NSFW_ITEM = 400;
const NSFW_LEVELS = Object.freeze({ aesthetic: sxT("BYzSjI"), detailed: sxT("fhKUDy"), explicit: sxT("ppPXt4") });
const NSFW_KEYS = Object.freeze([sxT("Gi0rqI"), sxT("FGorqI"), sxT("kGerqI"), sxT("NYAKPw"), sxT("NYBmP4"), sxT("NYvkP4"), sxT("Gi3xQI"), sxT("7sFZvI"), sxT("4GonyI"), sxT("jGuvBw"), sxT("jGCL44"), sxT("dZbZvI"), sxT("si9mX4"), sxT("ohuAQ4"), sxT("zQuAQ4"), sxT("v82AQ4"), sxT("FS0DqI"), sxT("vpRYY4"), sxT("lHLKv4"), sxT("Qna9v4"), sxT("DGxKvw"), sxT("qDLdm4"), sxT("AhBsqI"), sxT("iYBRqI"), sxT("rYm0qy"), sxT("2VVwAw"), sxT("6DnsDI"), sxT("Q0hV4y"), sxT("hsJNKy"), sxT("zQcLq4"), sxT("8N0GXI"), sxT("ZFWlDB29"), sxT("HGbfvw"), sxT("Jl_SXw"), sxT("zQcGt4")]);
const PLAIN = sxT("jNK_zKfkca4oejMTchLGGTTEpOo1LWTDNBwmaFKThv3hcH24llpcfkYGBSudIxYJJbjfRKzp6l0nublmqLvkvkHv_-oXKNX5K840cvIwKlSlqTHhvpJf3WQHiI9");
const HOW = {
    aesthetic: sxT("4UW4kwKr9MsvLTi_1DnwJLW1eB5ih02Nv0zFTO0_CZliYhQXCLu9buE522fUH2tKwlMVnrbjzO2EFGI5Bvm0tzDv6ltLIw"),
    detailed: sxT("gsO7h5NAR7OwJyDhCv7-ow7Gjv6Nc4zWHnRYfbWQhzFkInXQ0Eoq1X5Yi1QupN2LVe7p-SENZi-P8Qj9ujR_Qe7vKN9"),
    explicit: sxT("Hw7CfPLTQxizQIcyNfwDU_AI2lJ0SjEW22OCzxDPebcmguAuqLQbGX0rG2k_LQTuggdZhMffDZlfCbsvV5ytGs7C9bKqxlQxR_SaQ5OZe_ZOnt5DjD278JLQVbAmedQ_O0ZWWfA-8swxysqSFyLkL2aNZBCtR7tNJny7Zo6VC4PB6I"),
};
const system = level => (sxT("sCv4T0KKtD91XFjSZfNzpJpv1_W38HMgyNbSGKn7v3VdXn7AXG4xTle-Zd4fS0s9R3YWtEW3xmhfC5BlYJCQMPFbH94ontwF5KDK9Np95mPjTtGfX934zzcxQhN2GQFyfVgu6qHPccWMfcFryRacpM6y03OFFdyJOZ0QbluWYTaUDGW61MSZHFigiNwmbB66Zg0kWGfQv-fzbKGcbWA8lSbtyq8OMTrWIz18Xj6kLkoIaC2NZIr9dkYUMsEFQrhqT2ZhfbqPpBWuCFy_Y4BqR6iEIqTzveU9nI6nWiL3fRxbk8j-bPK8zHR6wqRhs-nvsd7JLaKfXB0ofmVIrKQNq7WmpN7DWZnvmQVWPX1fAbKj7UZHUqidhv1dweCvTfNJU9kU9ZJsaSqH6Amy7uHXB_NyL3iYOIgJpYTmeDWH7SV6GZb7qXOGEEjC5fYuy3h4lucLRs8FAYSwHJ1DCiHBnaqjxH2bks0HNyDFeXjZ3Xpy4LiYPK6W__Z7AnP5XUPjXBj1n56JcH3PEHa_L1NLv9VDw3iXNcVzOfwNszbWLysxs7Gnm5SH3QtCAbcqKrK63lrRSIhn2NBcIFurD9RM6BHbbA077caLM21Wl4e2267Qatja1GVJzISDyQM0fOki63vGhsTz-go2DWFrtTamhpwj_KWiP2rpPGO0KYBk3VKp6Sp2UeOzDE2h8SyBI2wyew3kAg0gQaBzpw58eWe2a1XpsAODHm9HOd-l2qc-TtDolFtd70zrMeIAiLdl166DWybCyPb1i4bTOMsP5e4_Ih0gb18_v9Fi6FY4tIyvNWNWD9a5N-NvCKy4f0cWW3qiH20bs5SEv64gMyuSNNzDhCrIJhjafAeEzClYnQ3f6YZKupqOuoDvgkxA_-cAwh_j8nODxcq1UjD0jcO7MBUZzj-0MRHunqasSm5bdFqOeqhsTEEgdj9vdwtRs--gBQNSrSglIMXPnQKv5rrGbYYTf7JV9UflG9-RXVWjKbT5sz0zBbfYMgW5eQhzsHqV5nIgziL_cF4QoBukQb0I9XeMlH9SMOiOeiFEkq2AepbD") + String(PERSONA_WRITE_RULE) + sxT("onDEtGDVOEJCINSmWUjz8yvDstszIPAiU1Glby") + String(PLAIN) + sxT("Yri6w4UCFBtEohm3pMEUCD_DzCAluGEbvBbXzStW6s-08oijKOxDnJMQwwNVrmSxisxPupw-OnUW4ZQXsXt3rZBm-FA1svlVRFf") + String(NSFW_NAME) + sxT("hQ5Lud_NPiHlUU7O5McuyvqrfgO6dUDx7g7raZAk9eiZmY-GOJrv3AazBd5K-FuhEU9JzD5hLJFkNgrBl_m79GEE_yS6gI0MNf-DYvBQ") + String(NSFW_LEVELS[level]) + sxT("PFu9Hw") + String(HOW[level]) + sxT("sIBYCTsMqxJL_d3dCSR0EGurmCXPtbqqSkJob1_FD5Tyg4Pk6E6wB6kLxovdMW1NhZNyfC52OT_l4Ml7RE3ezGgltezpGH0-aZH2gnU852chOkdlPlZGpUqHJneFcE1AwPv") + String(NSFW_NAME) + sxT("GcMBVcXdsojtULUMJORHUd1NzSsN5XojELn6B0AYxJlXhvCl03elUUvy3JFlC3dzngGTpBeQm9qzyj5mD1uEbFve6HhTZ6WAa9Xh3LrGZ-ZKVLyD0KhzkV2Jz8hFa0IG9JhDxvLcqPrR2cA-sLcdIvKe5cCpckjut2ufDxLQRYwH2u83TUDEJlQPv8U2bm0pcHxlRdTM3_dcsW2yY-bab8UtOhC6hawYf_YTjw6wkW5sj7k3EWJfHszBnosqLI6CoUJ9zcpalnN2KPAcaOJgVE_ZNMExEGdQWaY0ytvQKE3iEqugZo_Ab5vpBrxPma2pLZkWhxI16kypw_Zxqf2JfkgJ5hOvKlReIQbEwMlb8bzMOQgb3LNnE5tZsH_rqI"));
const cardSystem = level => (sxT("GU2POGGJvND6omx-nwSuabf_TKPODo-1LlJ9wkdvnsWZ2xmOGd11dfLEKtDe3JxD_Qt_b5M6yKvhMtGy93Q42q3fYNwHYKP2X7x-c3gKW4_fd45tU5RlN2ShP00qnbRwpNwV2zt98N9yGb1OEoEzmdqUJOn7u8MutXjUey1L2mSFm5ba6LALF2MgGTX73V4qSKRmgmUysO5ppP7858tcom7ahynANgymnDffDI5chn2HPjhK6AFudZqdkobF3If-9-qaxWsi9gU4oYOyUaYbiQTRWOF0GHw9bmUdTG_SeQ-8epJQp4a_Bz6bJ9O1KZUljsfXFx5MjGiDah5NlFO1sNvyFz3AXXatpILUZDslrjuXcFo0LSm4I4Lax5oRGG1eseTOjCufdxXesOVf653S2yQ1ZdMPDUrFl8sh3IWqVVGQ8Qy4SRky6jdTrSrKEdYdrstEflZMLNhGihPfie0jhv1hnV-AmNLqta3P-nfqoj9kLGyPmjJ5v9hTA5EdralMp9NzK7c6QMN_tzPxv5k2JR_QNAe_M9iinhRiJwvEqKq9bRYFbQJZDrM6fzrXKC9HWjmrDPIhiucKwJ23ObGJKQFgikI1Hv7w5eWmsSzxR05JR3yjVsFRU7cvzYLaqLjXj8pHjipOro8FNDiSP0Hlo2_mK6oEldwYdWo7Ag5z5jaQ5AMI7UGTJX1mDk7rz4iQGrD5Zy1lLCZf8NGTOzKV03xrILpLEbg-cMV3i1rqaJf2ob7z8U0jvwgyL18yDT9euna3pez8Y74NhZdt7gw4mwJnuu3Y7UrAm-K4QVg6E8NZ9z58UABBcjPG7fb9QBI1SCIpzPS0K56JOWSHcuS1lMVVEMaB9VMQBFu1e6o4tHYQHamV8NDGQtZYe0tYQw7idz04RY83OZWQik16V7YSHA7bXpVMYTpTgTbMB3oZLDK2ty8MLM9hZuZN9OBgkcO-UqLryFLRwotWE5UUfZfxyDOVhpDSVZtKyFHYcH015Fm2TaLwYDXROq53lQIteq7-atFZoKPa92un324hHcRrwhO05__D1D8dYqpGxlOOzQrS_TvJnkAj90h7AVqwxhhx2d5yG6LT47tdEk2PAkuwZBxUUQZAHQJjpioeq6tlyiSGEIBlYZGDIVHJi2L7AwWRtHK1ImUBEzNssjkS_sUqWFMA--nw1QKyYKvsfBCx_ad6darDBgTz4Ox_RvkfHC-xC9Rz2BVWfJ2Zx1PUzwZVadxr8mbt_cLA4YYTFcUi6IwCgEYX560rcZA-3uLOySRT2zef4zfyoer8GCmIZfD5RQB-LDVMiUP0khc-OnhL21V3oUf3VVPJlz7dm9fODwfZnsV2pYZoodI3YvS5hBLyh5bZR1Q6bY2VYU8hfazB1t3NHwBTv1BSHXPd-GRaIb6uaW-6oaMMk4p244c35pJhJvsbGZgz7JzRKBt7WpxmeZEAemQtY8f-5U6-5mhxGLx6XTj_PSkJ8rKpnyZeL4oEBq5BWvbqsPlcGf26xsth2aDy9GiFU7HkURzr8EbnZWso4AjlijdRkEa-hquWbL3dmbSv5IrrvbUkYu9Skan7lmQdVOmvOnuj0d745xaTyZpmrNuIR_OwGwDtQLCTzKdTU0W82aiWGhO2DgqCmqo_M4MKwkfFgZRIaGOeu7_VeqGftFg_eOFrPBtM3htV2sSQ1QMpSOUwFshP8bfDRs1ItwQrQ8Bz") + String(PLAIN) + sxT("_mRJk45LmznInSbUu1TFj5AF6xXbby652oC_3oCR8GWl8d--Jdqo_XGlEdGSGDc6U7mVWLi1ykq31Bdl57RpUPGqJoUQnKCb6ZBhIO5H1v7-10IWd_1M4JZSFuT4OxGixhkCsbgnQMfZEx28KHDyUI4Ud2pWnWBm2So4521gGKDICfey3ex98d0y2vgo62pySyuhcUYuiDVUF4") + String(NSFW_LEVELS[level]) + sxT("PFu9Hw") + String(HOW[level]) + sxT("sIBNCTsMqxJL_d3dCSR0EGurmCXPtbqqSkJob1_FD5Tyg4Pk6E6wB6kLxovdMW1NhZNyfC52OT_l4Ml7RE3ezGgltezpGH0-aZH2gnU852chOkdlPlZGpUqHJneFcE1AwPv") + String(NSFW_NAME) + sxT("bndstikAgUn-BJp2zxrEEwIIbzA22yCLnmDS-qfRi6b7mwN7bHcQ86Wo22F3b-XzBuBj7G3F62ZBGAFffjXEbQFHI2NwVTDCHAV_ap2zzM3m5VEXHfHLV-cArVolsffYNTq_jMrfNpM5Bat0Y9O5-K2ix_JHOdXVkwQR8hvFsoEoiXyM7mDAaAMVNWfkCITSH0oMlH4cD7MIqFe96bwxdoU6ZPbJJLqytY4P1UHNszG2MeVO4BqvkaQmP2iAFRE3NQtis9PNB05mr8RrQGgq9UAydMWisCCxZQcPJKxtmFtE4Ql4Hhxi513MM6yCkA4SJzWKESLZqn_qzzIviKCvTsKbThicWBApQqfFz2SeoPXGwooYMJTikw"));
const storyNote = level => (sxT("GMtfAbsWQ6T2T_ltjmCsKyA7ShMZl-tlia_J-Z0TinujB4oOlM4Us26zFutueKE2T39WuWn3CM5gIhSF1nTW77wd71-PV3Kj0F1ohGrMy52o-uBrjYdCgwVQs86gR5GqttnHljYlHPmz4k6zLo57nfO4EElVCabbKSQt_ulWkmgOxQivGH0Z0dRSQZmmNPS392fi5GOSf37OtgmZfUgzjoJZDiBH1IUJNYy5QsPN9XfVchP64MIlSgc0JiEKTVkwlvFI2WtF77ovAk1eF_p6G_W-OQFYCqe9R61k74289LR1kG7Z_Kj6wDTQDMd2p6R2tNjO61CJlvpih8BaAgY0cPsT9zf9I-df10f2bLbtzM_bLkbrVMhKwXAzLZ-k-86eRIQJLgv9kdxX5pOJ2c2XxNFJeNI0M4W2vWDxRbEk3FhimmJSjXC0EGNrTV4uY3J9XWPyG4YfGLbuLB_k1QtMEwk6DTWaZtXVszCGL9EZbGclLqr4nq4H56Mg9HOvCzw6-EBI8tFi4J48aHE2DVCTtUY08KCx-MVgVaS6hqittF0ndvPU82jSp-Atae2hRq20AVFfpF4ytDNTJfXn68QH-wd-") + String(PLAIN) + sxT("vSfL92Bjc5iluTQ3unzHx6iHxGdDs3Hkg8U52z6VkzC63KPzHjc70frWLjeqA1SIlX3_EnuxzgBllMPRMcmDqpY0oHL5r0A2Xl2SzRnKhiVqEaqXab6PM_Jkos6cznlwPGoodAbdu7Ht7I") + String(HOW[level]) + sxT("onD3tGBVrEi9mbMTmN-gZ43kh9ZZeyQ-848q04") + String(NSFW_NAME) + sxT("BfpAuv-3rSxzym59L5FuWrWeXqjmQX2u_SJXE6QFXWnGS1h1soYdhUICCNsnlyvAHIHsCauRAeCD7KiHhXXH5O82ebcXoXknJzSHVN4kEa9"));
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
function buildCardNsfwRequest({ card, ask = "", level = "aesthetic" }) {
    const parts = cleanCardParts(card?.parts);
    if (!parts.length)
        throw new Error(sxT("prZopTbuOTALklpb8aZZO4"));
    const which = nsfwLevel(level);
    const words = String(ask ?? "").trim();
    return {
        systemPrompt: cardSystem(which),
        userPrompt: JSON.stringify({ card: { name: clip(String(card.name ?? "").trim(), 80), parts }, level: NSFW_LEVELS[which], user: words ? clip(words, 1000) : NSFW_NAME }),
    };
}
const withStoryNsfw = (request, level) => ({ ...request, systemPrompt: request.systemPrompt + storyNote(nsfwLevel(level)) });
const cleanItem = value => clip(String((value && typeof value === "object" ? value.text : value) ?? "").replace(/\s*\n+\s*/g, " ").replace(new RegExp(sxT("5TOhySoomA6_zg1gywdD3a_KCbkWsjBRYOLamb4-mdeSxSkcOArCFc_geaZLljZivsztQkzLTWB9GEn7JGf"), ""), "").trim(), NSFW_ITEM);
const bare = text => String(text).replace(new RegExp(sxT("_oOhySooEIRaq3I8_M-q3a2K8rkiK7NRCuHtmOAwWuHzcpQ-6zr13iTgjaZyGr8bvLznVQtLXWAoGkF978f"), "g"), "");
function cleanItems(list, existing) {
    const have = bare(existing);
    const items = [];
    for (const one of Array.isArray(list) ? list : []) {
        const text = cleanItem(one);
        const key = bare(text);
        if (!key || (have && have.includes(key)) || items.some(other => bare(other) === key))
            continue;
        items.push(text);
        if (items.length >= NSFW_LIMIT)
            break;
    }
    return items;
}
function parseNsfwReply(raw, { existing = "" } = {}) {
    const got = readReply(raw);
    if (got.prose !== undefined)
        return { say: clip(got.prose, 4000) || sxT("mmWItWR0ITG4s8N1RT2pjkRHSViQwJYfqLu0GhdQ5mGTm4"), items: [], cut: false };
    if (!got.data)
        throw new Error(CUT_REPLY);
    const items = cleanItems(got.data.items, existing);
    const say = clip(String(got.data.say ?? "").trim(), 4000);
    if (got.cut && !items.length && !say)
        throw new Error(CUT_REPLY);
    return { say: say || (items.length ? (sxT("aFmBEVla") + String(items.length) + sxT("apJzlfrqvXjp5MRNYRuXe-j7RDTF_4")) : sxT("nmxw0TT_MyGKIQrVrzuq-Hr_W7dfpATnahPTYeNNi8FNQgvwd8v")), items, cut: !!got.cut };
}
const cleanWho = value => clip(String(value ?? "").replace(new RegExp(sxT("M1fFeX00rQUbbmOOHEdrmUZBoCX16r2W"), "g"), " ").replace(/\s+/g, " ").trim(), 40);
function parseCardNsfwReply(raw, { name = "", existing = () => "" } = {}) {
    const who = cleanWho(readReply(raw).data?.who) || cleanWho(name);
    return { ...parseNsfwReply(raw, { existing: existing(who) }), who };
}
function parseStoryNsfw(raw, { existing = "" } = {}) {
    return cleanItems(readReply(raw).data?.nsfw, existing);
}
export { NSFW_ITEM, NSFW_KEYS, NSFW_LEVELS, NSFW_LIMIT, NSFW_NAME, buildCardNsfwRequest, buildNsfwRequest, nsfwLevel, parseCardNsfwReply, parseNsfwReply, parseStoryNsfw, withStoryNsfw };
