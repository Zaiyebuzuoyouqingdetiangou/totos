import { sxT } from "../textTable.js?v=0.65.0";
import { d as readReply, C as CUT_REPLY } from "./ball.js?v=0.65.0";
import { g as cleanEdit } from "./helper.js?v=0.65.0";
import "./idle.js?v=0.65.0";
import "./boot.js?v=0.65.0";
import "./chat.js?v=0.65.0";
import "./panel.js?v=0.65.0";
const CHEAT_LIMITS = Object.freeze({ user: 1000, screens: 4, screen: 8000, vars: 300, varsTotal: 14000, value: 120, messages: 4, message: 4000, rolls: 6, want: 8, word: 40, sets: 12, texts: 6,
    switches: 12, name: 16, note: 40, write: 300, paths: 8, persona: 3000, card: 6000, entry: 800, have: 40, lists: 60, listItems: 8, listsTotal: 9000, groups: 12, groupPaths: 60, options: 40, items: 60, item: 40 });
const CHEAT_KINDS = Object.freeze(["keep", "up", "down", "times", "full"]);
const SWITCH_SPEC = (sxT("7DSbgZRMfMt9n4d39MlT2z4Em5fYtusE6HfRxusqZ_r0n36GnG5HsxPAT6c_W6xqjWSuKUC253OsrC1AiFpKpbWEjRJF2Oc_kTyb0YzuDvk-UDeva9r4F5V3Zh9JM4jlAuprm7_KryNbxavkiRIXdmXWaAylmAC4-ItNmeWCLfAqNmyoj8IXtqTPCiLmxV_n63e2CPzTKjYlWVSCaeSM_X5kk4YjeWEo_4SMgx_p9LF9gVd6pv_pWvZihb7cN1eb_UsC33cM6T-Iyy9gvxTm9b72zG5qNknswi9VSgGip5_0UgJir-UK_95BMQLObdU5m2n8PzaPWybKtOVyU7F-k-kG9kqvlB0k5S-b5ijGYcrBqtRoQHgHl8SR3fDMu6qwDCRcZdMRndausSTbnc-AgwsKbQZk3hH_OZk2xhSEXBxApLPRmBMZt2EIc-lB_Sig8HBl15lZtr2qltYdhSiP2Ad0hd7PHBswGMQV9mnqaiv8yNIqR-9c5sXywu1SAIiuOCVccPn9Se5yyuJvuTJYhdwyt74LPb-tsFLszlpvlZUQAz-z-VHXcQwrDAjV5INA6CHiFF8JpxKcPsvFwEx2xAiKaYK6t5iTaFnlmt1N8pdoNEbeEgzOh4msHQk9Y1xTiMuXw73154p4a1eKTAavxWxNKfMwBBnginIMGPloP7WsURjvf2SNsf8dDTWSvuWF3hJnBDEwB0mnOWnrk6g7-g8vKLTVA7hPIYJ8SAhl8HbcLt8-luYP_dpN5EcjF4Tx2jDnZx6TY5eFTcoxrMn7Paz1jkkj7gvmV56-ETEkwqWkhYMgjxGhWRAEgPsH6r3jZ-3Da6iOmZqfy6zmE7ZdMlhm9f1OnLL6uIDWKnD8oT7mC7UKPzg1GudXyyheFNex7YSt9aWzUrLjl-Yqb0Ofv2Zk8fiKLBP-bkSleBJywVJgIPocF4acZF2smKywh5hLedotvPnrLSN1zAFCAK6iqa_Qz05iyLQRz9dOeLVl2sSElpInKUGbj5I3bqjlOI"));
const SYSTEM = (sxT("Y4XAhRsnjb_XM7Ln22FSNJwmXxDjbr4mY09Jer-ZxfLluEixK4vzjFfnX3PZn2EUrSWTupm89_gd0H_3Hi9JYpXU1rDta1AFfpK4vDinZBjITpQRmcnZHxgT01r6OrSzjgLFMNb8Id2An6gGUldQVSZzhrqchFl7YHJ3jhmdJ2IdEAIUJ1NzBMtefGKo4QXNEyALXGTW8rymNGv2CKs-4A8-pGXguWXYE1hpdnRXCiDWQsm5F6uF124eJKCQS_T5-DCiOYof8iGNhVswsIpzQseKv2gApFNFkZyyeiBzGLVWDiHtWb_RfW5JLHLHg5QdYenEwtJjHnDyIvBpy9F6aVJ20uB-VqlxXVNpObgE3eeoFY2gEu33Ju0g3FQnTD1I7X12TyyycZPOr-g6FQRlVBwYJTRIETX6mvO2xmppptvuTxUw8J0wdr0048CKIHSQPR2tygkB0GP7_CucRxk5Be1XHJ1B_tMP81wdhIhkqRXqnXRuGlpjF9gqYg_JJm_dJvJKnArCE7UhtTFe5OiUIut585OlfjiWDhwbMrUeZZpf2wr_B9g0OsJLYm8aXf37x-O7gOBxcTKwLKlePpSGiUioz_DvLGE5adzukWJPsSSgLv0NSfzHaQusB5T1RyrJfs5l49KE3Vhbfow2n41VQAj--l2mAe78b0_G6eErrowlNo3-ggcHA_6L7uigW-_V7-CGlRkGyHKQUsHwhg9mE9uJxnB9dgYabJf4LTfhuTABKib6orBACarivl23NaFe6oqKIW88l5IadPM-sjfc2RljxRCNSenmN0BNzehbFLRdDc3TfJZY6JCVgfZBLOFS_lU3ZJWXkl7cQ4zRgmqoDRPaKZLI5nTBYiMs6J1Dm7rH9EwuMh1zUm2NXZLtXrvlUb2HQfF_IzIhNqEkZtaWeI7-PNuhYpweTeVbpJGfhPfFHEA3G8GLtf9xMtyTYtJSVh_E56XZLbb-j6vzq-liZbKqFM27DAZQdbQCBwGBV3IDPMczgBiGdZWROky_Rx5tCvZrWiQbuICEUvGiI7SIuIEKDlPzL_dUdIMypyiMBAuzkGXBc-gFW6T6WlmqJig8g4h1n_7cvftc64bwyLPRPgpuINFHWdumc62Vc5k0DbBg5GVimu6ryKJH543wjQbAcPcsdvnUQCSMamQx5ULfE3S81EJQPDEagesfcnP8jv9fTqD97ZXDtOUS2hlH0FDGJV2lsg8UVb-Ldr5Dpl3SvhpND_mZqzAhFSKemV-MCeltl8qTKWqQyLMpDvKkJhuMegu9xcgvLmbiZ_ghYzUdfY8Pbt-Wa5Vb_TpclQCbdMOuucUqi1Cklem_oxF9MU_no0RSK4D-4p3xQ-6Bw8hCqRT3Fwscgu7TJwKTwZqfdp51S-5z1eYlnDM8m8LZatSWVXedXDVD4gtvZvaZgMvnbU3Wy9ZFDYyE656CkmN38N_fEscyr4whvChf2cunkCq48VCj3Hr1tmezk0DwjsE7cBFUUNXXPJM20zPLDNCfyckbOtjCmdLk7kY7zhUgRu1PlZQL58QH2w7XhxcM5EL0HDayt_MkW3x52RLuSRtyENDBOHCIP7AjiAN0ykhirH33focKvhT-KVCKD-gRNVpvPdII_d1UhjJ_5R4FVYmU-66E0niVIRjpR7QpY1tXkVr85x3WOkmjataKdWcTM6t_l5ESPlcNd1hLK0XkDDCyxMT5Qeywn2Q0qz17r_QdIcDzPWTWUkTfvLfD5a3O7yAxI6-sFK5EsSgLy-lMgmEkk3T8iPYHrhqigAjOz5IHiHSOlQGIQpkeQhCJUCu1xuYeX3wiAY3lUNmyPWNB4Oey4SNGxbv-BIxgVlHKLdhyItWiIckJTpwPbPBjMmQD00lK3ZAMnh3M9Z21npkll36ebBhLHnj8WQoX6nFp2G-WtZJhgA6Zz57xONAzjAXizfsrOirtJFtO1alHIDx06fR2IOHjLoQ5UO1HfqZspZnVYlLVoGVY0rEBAW7Ee9k5ABPloJ1RDSMXPRuI4edOPkFiJRcf3DnaeThAm8HFOvKyPkfjLgqqVHJD-jLJ1GHftgMmCoDCpbM6ZyaOhC1Dtap8OPHxxFgJml_k2lIi0jMXZV_xS1XPxyvf2u14cS5jtYsSpShoi-PzwKozgIuAKOwW6XKzhHgrc6mvtLB-GQDIt-OCtWY-h-o-V1_uHYCpH3gGDZggFEQIS1k1MFOLk99pFZMbW7-pD3t5NapuVzus_CDPOYWBY5KCVGeG6HotqerlUPGanE2tI1AELSXIQeXylc1WNybalFHSk1hGJR8nGXCYIB81BWrV3HjKj_d8kU0Tk6kUFkWu-Quk") + String(SWITCH_SPEC) + sxT("MdXp1dtsoTA2xaiwr5uhnJme50-IAPJo8giuBgJoJyxPMU1EfiODzCKzyU9k2dDD6m0QC79EsdrXHHLcIEGShn2OKZNd0FdjKLN5cwBjoZF2e2zkey3iJEYKR1V-suMURjpcaA2M-Wlo1Hx1Ojr0fNhzS9rqIqzT1r4lvyBcOZxIQ1q197kMDWIAhOb_cVw3_AvC8PijCmviYUFc0w2RGJAJQRhrk--Z2Wa9IV_dbpqNSCW_wWj3U1DJPyYqK-dHt7TyMdQxOIqE8fNkX4Ead2zaLpMxyczrUg4enAEEzNXEpmSLd9M_c1MtilmofwCCeCDIyTPEZHRCdni62xj4rcjuEBrfucSM55jhhmn_lFJbFAe5T-AqCfUZZGk5fGWBw7T_rGqTiuxTmpuVMvTiuZvXkL7bLWPRfM4r1z1hE2RRBgGBYlG7fjLuUileERT86h1oqN7SeF0o7nRk1VtEF61y9ariPITLYu5movjRRGC7vhLFjyUfzgpXb1H8AVsfSgrhGjQkBJGL8dFXzuwEDDl3x3J9BsUA_X8jnEH_pCdnWUw2ubU9APALCKjkj7D8bbYCuUiEPGhKQQP-2x8ULKmFALKdj4vXSAJERPkJuXKfZdTYGJtZn3hzqoP-39zCwHTMDcP5Dbit9mcYQeTTc5w5ybW2aRgo7E8zpHZF5fbTLwQulxOV5k-ukAFOs_2DpkJTvxN8bhCDjtxtYOAnEcBRZknWQcLSbKevtz2tTV-r76-pJRETpu9XhBnED6xpDFmnx4wJbV2aYdXY1yn1JnJsEjbMwpuan0qgfYXlf19IBa7qkNswV3p5_D87vQnGjinx1ubsEQiYJT6uITU6YjONlo_VisEXJ_-t67g9_aGfD5NhUaE2zl86je7eg5K4SmEFAFxZUCelm0ogpNOK1K78LltZlxch3RV9IvzxqO1S3rB7Hxz74I"));
const IDEA_RULE = (sxT("gyguckf96xuep68KgZ6zOBAdg5oxrDNtUDG9KLcfEXr6LSaSpMRiwGQrOuzFaB-emnPvBDyq587sdWJa5dYSqedkpRROxwI-zSsMlnx1eOMeRQrRGNBbArfGEBaym5GJP7ZqjLeCdWsVP2rx7FSb8oLDkgZyOFEXOc1eXoItFVvDLJIraK5oK3DGD9ZFPgaMBkHwWNvDHYHfystivT01Ih84ri1l0RUp0rX0_7YUYI5qUo0gcyKHQiYUJrMoM0VUQ0L-QD3njQ4k2AcDuoeAMPVD3SD-2YD90vIBrMArt879dDavcDi7sLqagSuomwbQmTkVnZvTZil5Ev6XLiewJ0ICMSJJq6ufrXjIx1Jgts7UmUkFeblKpfhCa8sgs3jE752jY0hL_Utov4"));
const IDEA_GIVEN = sxT("jkyL4V84CvFt75cjtwHkhHVwd-d6CPSbT2N7FNd2m4mBWmCVSAxZ4PfQsdVS15bwXBOEoYI2ZOrgBuWsGTfuRQ8Pg2PWzhMKBBvAM5fASiMIiqoQBRgzNN8k_lq_D6hCQ9HCcW8bF7JQ3lreyM0gRpr5wMNJo3qhwkDxXLj2EFOkYmVPS8DantkTbAWWNhJIXFFgYHeiXwpFFX8rNNTXIXqOcqz4VsXO2x7XAE-o2SB1Z0tsCGRltF0DbiC1HYJ_s3JuOMXXphmpLWUBuEXTxmHR7vW_KiAy7nHOHgZ6ty5qV1f8aki985LC44jEaDr0");
const IDEA_JSON = `{"name":"…","note":"…","kind":"up","paths":["…"],"value":null,"times":null,"top":null},{"name":"…","note":"…","kind":"story","write":"…"}`;
const IDEAS = (sxT("kH78p2xHEXWCyix0ILT-kNsQ-wzJ4Q9LJgdXdyH5FihdTqDzr5RcXY4747e97cyHyN69R7PhhdlvqCEYrVRvScRS4x2xSHJH2neJGz6xg3rMYk1PlBe3P9EK1ACsV1HKEOBfAENdyMS6J6DRIZO_DbsCv35mDjC_98weizTJ07fAAkbQVAw9BVXLnAIEdpGFKkTBNY-KHcyuuNF-YJBU7A4GdPTzAQNcvF09KYbpM4JLfRBh3exibI") + String(IDEA_GIVEN) + sxT("GkDTdb5a") + String(IDEA_RULE) + "\n\n" + String(SWITCH_SPEC) + sxT("iZE5SILlZmYhKUDIAWGg-9haI_B1jkHmFIc_BzRmeb08gMdSHp7dRtINfcP9lE6s_u7mGqI99CITxJUckkrEVB4n9xkR7lHFNiXMonok") + String(IDEA_JSON) + "]}");
const SCAN = (sxT("Z-xeFU_ZX9OQyL6KJE65AGSla2BIUViVHdoaygfmBERuVNqUnVziJF-_ogkWMa_jHDKdpYZ-lFyNCx7uLOQEUv-dQlY3FNlSBYGIFd-Z9YDiqszp_9i8Bhd5HT0qB0wAI2I46LGByVtiRjQEClymskQn1oy1OzQzj7yLpFpketor6dIePy6occyUCYK-B-8QFsxt6Llk5KSpLdnhJa1i4U8vLO2_D_DmkPoZbgeGnZjM2hcGoiLCWJJdzPaRi3ERNvwySR_a34oHYc4ghupQjYjz6TJUlK7NyFd4OR8c1yw_7Tup7Dm") + String(IDEA_GIVEN) + sxT("ub3rghq8lfaQA2xnKAIvU-nbDk1NKhgKGiY3--qiHi5fHVuQXuPHRpMAp5unHYLdd3gGv4XnIH-2JW3n1jVADVLE-pizvxTklWR9AimVO3-RtPwlAKJMOAUUqWqzlQ_llXMvTaDKWkGPsDY2uiyq9z83KtoQztyuBSRfodQURDUGV7WdloqkYqgCWo9FhG2Ts3Fgo7NyDWuIZgTGfHIBb3tqZn9xNqoo6aGI9e5RJLARXFSFrmdYBqx-Px1W4xYtr0IKL8fsLC8m_tb3X0ePZpNdtvwu0oc0smvW1IX9FcrQfIXyTeRaWVTlirxWKb83mFWMxK82HzRFN7T9l9etugMErbr_kmFaVB6oVESk") + String(IDEA_RULE) + "\n" + String(SWITCH_SPEC) + sxT("sX426m1ZFPAS-uc4Wd4ymjbJ8piAZ0G1p4oT7zrxanbSsg9PWEih0AAzwIkyC06Kvqe_lC-Ql7l5F4nYEmtN4qCiCPesaqKgeMhxMXJ-5ir_yclZCwutR3cNIZyaQ4LhMoPJOfpdVmA263apN9TiuHXe1vYEthBYlR_IcsRPTRFk50RX2tNbgFexgAGytOdLNIdEg64jVGsStZd2EeImTjL-fL-ICrLafczMB4EYeNWivq9EX1CUTzJTveATUMJkoFzHQliv30usoLmA3mY9JWpdGN8duk3Wl0DpxAEcEleWveNY-zMqnYa9aVD3wwrr8oUp5zDeZrtpQtXOl8VtXeYpV-4WmFVeuHSbZsdIiDlgZBUrfbMHT2B7Uq-QcwgnNjEvCB8NqMlXYlEg_SiMalk5Qwbfyb_ME9Cq5s2dWI2XENr7kb3QV-D_tBWUfsFm3AG2PtgqyOQMvlcy4Mh8syECKCwhd_f6hKqmFfX9GUa14HS644EhjVgWZqp5uO2-J8I3svaQBFqaYndx4OZNZcK7zb5dRpvc3hINju0Dykb8L4V8xYtVHZL3ufXzvV2ORdv2Ya-FJUWjf89NPTr85AjT2d-ynfGmfykUL3S-mzMrqxYG4-dB5ujxKUFBmr68u62Sakz0waVuc_ancFwf8EenmldT3qb_Ucbao9bz7ZEXQeT51WMqbqLyEypyqkQyJWDMRrXxQyvSm3ce7GhMtTAwpOYBNpfygtxJlEhQp4x9MICvvebI1GTaiTp34oy9ia2tS6QqIVazNjaBzlD7Dyq9XLCEEu3LWR6HTt6T9iDAQdd5o9hqT4L_FDAevOp9tJ-9IudxtHCwcltZ7W6j4T76LaaRxTG-1vExu5Cv1-zNtHrgsdwQX2GLDx2XoulFG72Mm9RZp-c3ZBTa-GvOMh2LHZd89J8cDQFhPPDPFGXroZvu14n3jWVn4nFocPTMJ-lbL3tD2InRZ9RW-gfJ2-B0OnNXyEJrZy0H3S0InnQSjPSNtVOs0JqbNhamxnUy8z0t7NCB2UpZTWGeAJqDi8nFHDwlZNiJgzzIuZWZKxJR5fUZpsVc6V2g0q23CF6SynlnvsgQ-5Eg8bF__2errPRFs4ia0G6kUqhdWCqgZLr8HATxP9-kd9vATA5774") + String(IDEA_JSON) + "],\"groups\":[{\"name\":\"\u2026\",\"paths\":[\"\u2026\"]}],\"quiet\":[\"\u2026\"],\"options\":[{\"path\":\"\u2026\",\"list\":\"L3\",\"many\":true},{\"path\":\"\u2026\",\"items\":[\"\u2026\"],\"many\":false}]}");
const clip = (value, max) => String(value ?? "").slice(0, max);
const list = value => (Array.isArray(value) ? value : []);
function cleanVars(vars) {
    const kept = [];
    let total = 0;
    for (const item of list(vars)) {
        if (!item?.path)
            continue;
        const value = typeof item.value === "string" ? clip(item.value, CHEAT_LIMITS.value) : item.value;
        const size = String(item.path).length + JSON.stringify(value ?? "").length;
        if (kept.length >= CHEAT_LIMITS.vars || total + size > CHEAT_LIMITS.varsTotal)
            break;
        total += size;
        kept.push({ path: String(item.path), value });
    }
    return kept;
}
const cleanMessages = messages => list(messages).filter(item => item?.id && String(item.text ?? "").trim()).slice(-CHEAT_LIMITS.messages).map(item => ({ id: String(item.id), who: item.who === "user" ? "user" : "char", text: clip(item.text, CHEAT_LIMITS.message) }));
const cleanHave = have => [...new Set(list(have).map(name => clip(String(name ?? "").trim(), CHEAT_LIMITS.name)).filter(Boolean))].slice(0, CHEAT_LIMITS.have);
function cleanCard(card, room) {
    if (!card?.name && !card?.description)
        return null;
    const description = clip(String(card.description ?? "").trim(), room);
    let left = room - description.length;
    const entries = [];
    for (const entry of list(card.entries)) {
        const text = clip(String(entry?.text ?? "").trim(), CHEAT_LIMITS.entry);
        if (!text)
            continue;
        if (text.length > left)
            break;
        left -= text.length;
        entries.push({ title: clip(entry.title, 60), text });
    }
    return { name: String(card.name ?? ""), ...(description ? { description } : {}), ...(entries.length ? { entries } : {}) };
}
const cleanPersona = (persona, room) => (String(persona?.text ?? "").trim() ? { name: String(persona.name ?? ""), text: clip(String(persona.text).trim(), room) } : null);
const pack = parts => JSON.stringify(Object.fromEntries(Object.entries(parts).filter(([, value]) => (Array.isArray(value) ? value.length : value))));
function buildCheatRequest({ user, screens = [], vars = [], messages = [], fresh = false, persona = null, card = null, have = [] }) {
    const said = clip(String(user ?? "").trim(), CHEAT_LIMITS.user);
    if (!said)
        throw new Error(sxT("C4YC5RIi3neIzpNXhmG"));
    const shown = list(screens).filter(item => item?.id && String(item.text ?? "").trim()).slice(0, CHEAT_LIMITS.screens).map(item => ({ id: String(item.id), text: clip(item.text, CHEAT_LIMITS.screen) }));
    const kept = cleanVars(vars);
    const chats = cleanMessages(messages);
    if (!shown.length && !kept.length && !chats.length)
        throw new Error(sxT("E_0EXgBCfZdODsM92y6brBQD5t7RXBChAsKp2TiWjbwnwY_e8yaxIz7-qFdQYA4EGsbcVDqJtU4wlknDTiL5ORnTy65lz6V2Wzf"));
    return { systemPrompt: SYSTEM, userPrompt: pack({ screens: shown, vars: kept, messages: chats, fresh: !!fresh, persona: cleanPersona(persona, 1200), card: cleanCard(card, 1500), have: cleanHave(have), user: said }) };
}
function buildCheatIdeas({ persona = null, card = null, vars = [], messages = [], have = [] }) {
    const who = cleanPersona(persona, CHEAT_LIMITS.persona);
    const about = cleanCard(card, CHEAT_LIMITS.card);
    const chats = cleanMessages(messages);
    if (!about && !chats.length)
        throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6at2vJlU3"));
    return { systemPrompt: IDEAS, userPrompt: pack({ persona: who, card: about, vars: cleanVars(vars), messages: chats, have: cleanHave(have) }) };
}
function cleanLists(lists) {
    const kept = [];
    let total = 0;
    for (const item of list(lists)) {
        const one = { id: String(item?.id ?? ""), name: clip(item?.name, 60), near: clip(item?.near, 80), items: list(item?.items).slice(0, CHEAT_LIMITS.listItems).map(text => clip(text, 24)), count: list(item?.items).length };
        const size = JSON.stringify(one).length;
        if (!one.id || !one.count || kept.length >= CHEAT_LIMITS.lists || total + size > CHEAT_LIMITS.listsTotal)
            continue;
        total += size;
        kept.push(one);
    }
    return kept;
}
function buildCheatScan({ persona = null, card = null, vars = [], messages = [], have = [], lists = [], known = [] }) {
    const about = cleanCard(card, CHEAT_LIMITS.card);
    const chats = cleanMessages(messages);
    const kept = cleanVars(vars);
    if (!about && !chats.length && !kept.length)
        throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6atKmCgU3"));
    return { systemPrompt: SCAN, userPrompt: pack({ persona: cleanPersona(persona, CHEAT_LIMITS.persona), card: about, vars: kept, messages: chats, have: cleanHave(have), ...(kept.length ? { known: list(known).map(path => clip(path, 80)).slice(0, CHEAT_LIMITS.vars), lists: cleanLists(lists) } : {}) }) };
}
function cleanRoll(item) {
    const button = clip(String(item?.button ?? "").replace(/[[\]\s]/g, ""), 20);
    const want = [...new Set(list(typeof item?.want === "string" ? [item.want] : item?.want).map(word => clip(String(word ?? "").trim(), CHEAT_LIMITS.word)).filter(Boolean))].slice(0, CHEAT_LIMITS.want);
    const least = item?.at_least === null || item?.at_least === undefined || item?.at_least === "" ? NaN : Number(item.at_least);
    if (!button || (!want.length && !Number.isFinite(least)))
        return null;
    return { button, name: clip(String(item?.name ?? "").trim(), 20) || sxT("uXNQEDNU"), want, atLeast: Number.isFinite(least) ? least : null };
}
const plain = value => ["string", "number", "boolean"].includes(typeof value);
function cleanValue(value, deep = 2) {
    if (plain(value))
        return typeof value === "string" ? clip(value, 2000) : value;
    if (Array.isArray(value))
        return value.filter(plain);
    if (!value || typeof value !== "object" || !deep)
        return undefined;
    const pairs = Object.entries(value).map(([key, item]) => [key, cleanValue(item, deep - 1)]).filter(([key, item]) => item !== undefined && !key.startsWith("$") && key !== "__proto__").slice(0, 20);
    return pairs.length ? Object.fromEntries(pairs) : undefined;
}
function cleanSet(item) {
    const path = String(item?.path ?? "").trim();
    const value = cleanValue(item?.value);
    return path && value !== undefined ? { path, value } : null;
}
function cleanSwitch(item) {
    const name = clip(String(item?.name ?? "").trim(), CHEAT_LIMITS.name);
    const note = clip(String(item?.note ?? "").trim(), CHEAT_LIMITS.note);
    const kind = String(item?.kind ?? "").trim();
    if (!name)
        return null;
    if (kind === "story") {
        const write = clip(String(item?.write ?? "").trim(), CHEAT_LIMITS.write);
        return write ? { name, note, kind, write } : null;
    }
    const paths = [...new Set(list(typeof item?.paths === "string" ? [item.paths] : item?.paths).map(path => String(path ?? "").trim()).filter(Boolean))].slice(0, CHEAT_LIMITS.paths);
    if (!CHEAT_KINDS.includes(kind) || !paths.length)
        return null;
    const times = Number(item?.times);
    if (kind === "times" && !(times > 1 && times <= 100))
        return null;
    const value = Array.isArray(item?.value) ? item.value.filter(plain) : item?.value;
    const top = String(item?.top ?? "").trim();
    return { name, note, kind, paths, ...((kind === "keep" || kind === "down") && (plain(value) || Array.isArray(value)) ? { value } : {}), ...(kind === "times" ? { times } : {}), ...(kind === "full" && top ? { top } : {}) };
}
function cleanSwitches(items) {
    const kept = [];
    for (const item of list(items).map(cleanSwitch))
        if (item && kept.length < CHEAT_LIMITS.switches && !kept.some(other => other.name === item.name))
            kept.push(item);
    return kept;
}
function parseCheatReply(raw, messageIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), rolls: [], sets: [], texts: [], switches: [], cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const data = got.data;
    const rolls = list(data.rolls).map(cleanRoll).filter(Boolean).slice(0, CHEAT_LIMITS.rolls);
    const sets = [];
    for (const item of list(data.sets).map(cleanSet))
        if (item && sets.length < CHEAT_LIMITS.sets && !sets.some(other => other.path === item.path))
            sets.push(item);
    const texts = list(data.texts).map(item => {
        const edit = cleanEdit({ part: item?.message, before: item?.before, after: item?.after }, messageIds);
        return edit ? { message: edit.part, before: edit.before, after: edit.after } : null;
    }).filter(Boolean).slice(0, CHEAT_LIMITS.texts);
    const switches = cleanSwitches(data.switches);
    const say = clip(String(data.say ?? "").trim(), 4000);
    if (got.cut && !say && !rolls.length && !sets.length && !texts.length && !switches.length)
        throw new Error(CUT_REPLY);
    return { say, rolls, sets, texts, switches, cut: !!got.cut };
}
function parseCheatIdeas(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got)
        throw new Error(got.prose ? got.prose.slice(0, 300) : sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!got.data)
        throw new Error(CUT_REPLY);
    const switches = cleanSwitches(Array.isArray(got.data) ? got.data : got.data.switches);
    if (!switches.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("81eihbmtEN7KUlr2fK8_1pyuPQ4sPPlrwhquhgU3"));
    return { switches, cut: !!got.cut };
}
const names = (items, max, length) => [...new Set(list(items).filter(plain).map(item => clip(String(item).trim(), length)).filter(Boolean))].slice(0, max);
function parseCheatScan(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got)
        throw new Error(got.prose ? got.prose.slice(0, 300) : sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!got.data)
        throw new Error(CUT_REPLY);
    const data = got.data;
    const switches = cleanSwitches(data.switches);
    const groups = [];
    for (const item of list(data.groups)) {
        const name = clip(String(item?.name ?? "").trim(), 10);
        const paths = names(item?.paths, CHEAT_LIMITS.groupPaths, 120);
        const same = groups.find(group => group.name === name);
        if (!name || !paths.length)
            continue;
        if (same)
            same.paths = [...new Set([...same.paths, ...paths])];
        else if (groups.length < CHEAT_LIMITS.groups)
            groups.push({ name, paths });
    }
    const options = [];
    for (const item of list(data.options)) {
        const path = clip(String(item?.path ?? "").trim(), 120);
        const own = names(item?.items, CHEAT_LIMITS.items, CHEAT_LIMITS.item);
        const from = names(String(list(item?.list).length ? item.list.join(" ") : item?.list ?? "").split(/[^A-Za-z0-9]+/), 6, 10);
        if (!path || (!from.length && own.length < 2) || options.some(other => other.path === path) || options.length >= CHEAT_LIMITS.options)
            continue;
        options.push({ path, lists: from, items: own, many: item?.many === true });
    }
    if (!switches.length && !groups.length && !options.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("yKO3bsLg6hcgTMDCd0KlROY1YlSScYKzftv"));
    return { switches, groups, quiet: names(data.quiet, CHEAT_LIMITS.vars, 120), options, cut: !!got.cut };
}
export { CHEAT_KINDS, CHEAT_LIMITS, buildCheatIdeas, buildCheatRequest, buildCheatScan, cleanSwitch, parseCheatIdeas, parseCheatReply, parseCheatScan };
