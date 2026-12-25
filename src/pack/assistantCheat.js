import { sxT } from "../textTable.js?v=0.63.0";
import { d as readReply, C as CUT_REPLY } from "./ball.js?v=0.63.0";
import { g as cleanEdit } from "./helper.js?v=0.63.0";
import "./idle.js?v=0.63.0";
import "./boot.js?v=0.63.0";
import "./chat.js?v=0.63.0";
import "./panel.js?v=0.63.0";
const CHEAT_LIMITS = Object.freeze({ user: 1000, screens: 4, screen: 8000, vars: 300, varsTotal: 14000, value: 120, messages: 4, message: 4000, rolls: 6, want: 8, word: 40, sets: 12, texts: 6,
    switches: 12, name: 16, note: 40, write: 300, paths: 8, persona: 3000, card: 6000, entry: 800, have: 40 });
const CHEAT_KINDS = Object.freeze(["keep", "up", "down", "times", "full"]);
const SWITCH_SPEC = (sxT("7DSbgZRMfMt9n4d39MlT2z4Em5fYtusE6HfRxusqZ_r0n36GnG5HsxPAT6c_W6xqjWSuKUC253OsrC1AiFpKpbWEjRJF2Oc_kTyb0YzuDvk-UDeva9r4F5V3Zh9JM4jlAuprm7_KryNbxavkiRIXdmXWaAylmAC4-ItNmeWCLfAqNmyoj8IXtqTPCiLmxV_n63e2CPzTKjYlWVSCaeSM_X5kk4YjeWEo_4SMgx_p9LF9gVd6pv_pWvZihb7cN1eb_UsC33cM6T-Iyy9gvxTm9b72zG5qNknswi9VSgGip5_0UgJir-UK_95BMQLObdU5m2n8PzaPWybKtOVyU7F-k-kG9kqvlB0k5S-b5ijGYcrBqtRoQHgHl8SR3fDMu6qwDCRcZdMRndausSTbnc-AgwsKbQZk3hH_OZk2xhSEXBxApLPRmBMZt2EIc-lB_Sig8HBl15lZtr2qltYdhSiP2Ad0hd7PHBswGMQV9mnqaiv8yNIqR-9c5sXywu1SAIiuOCVccPn9Se5yyuJvuTJYhdwyt74LPb-tsFLszlpvlZUQAz-z-VHXcQwrDAjV5INA6CHiFF8JpxKcPsvFwEx2xAiKaYK6t5iTaFnlmt1N8pdoNEbeEgzOh4msHQk9Y1xTiMuXw73154p4a1eKTAavxWxNKfMwBBnginIMGPloP7WsURjvf2SNsf8dDTWSvuWF3hJnBDEwB0mnOWnrk6g7-g8vKLTVA7hPIYJ8SAhl8HbcLt8-luYP_dpN5EcjF4Tx2jDnZx6TY5eFTcoxrMn7Paz1jkkj7gvmV56-ETEkwqWkhYMgjxGhWRAEgPsH6r3jZ-3Da6iOmZqfy6zmE7ZdMlhm9f1OnLL6uIDWKnD8oT7mC7UKPzg1GudXyyheFNex7YSt9aWzUrLjl-Yqb0Ofv2Zk8fiKLBP-bkSleBJywVJgIPocF4acZF2smKywh5hLedotvPnrLSN1zAFCAK6iqa_Qz05iyLQRz9dOeLVl2sSElpInKUGbj5I3bqjlOI"));
const SYSTEM = (sxT("Y4XAhRsnjb_XM7Ln22FSNJwmXxDjbr4mY09Jer-ZxfLluEixK4vzjFfnX3PZn2EUrSWTupm89_gd0H_3Hi9JYpXU1rDta1AFfpK4vDinZBjITpQRmcnZHxgT01r6OrSzjgLFMNb8Id2An6gGUldQVSZzhrqchFl7YHJ3jhmdJ2IdEAIUJ1NzBMtefGKo4QXNEyALXGTW8rymNGv2CKs-4A8-pGXguWXYE1hpdnRXCiDWQsm5F6uF124eJKCQS_T5-DCiOYof8iGNhVswsIpzQseKv2gApFNFkZyyeiBzGLVWDiHtWb_RfW5JLHLHg5QdYenEwtJjHnDyIvBpy9F6aVJ20uB-VqlxXVNpObgE3eeoFY2gEu33Ju0g3FQnTD1I7X12TyyycZPOr-g6FQRlVBwYJTRIETX6mvO2xmppptvuTxUw8J0wdr0048CKIHSQPR2tygkB0GP7_CucRxk5Be1XHJ1B_tMP81wdhIhkqRXqnXRuGlpjF9gqYg_JJm_dJvJKnArCE7UhtTFe5OiUIut585OlfjiWDhwbMrUeZZpf2wr_B9g0OsJLYm8aXf37x-O7gOBxcTKwLKlePpSGiUioz_DvLGE5adzukWJPsSSgLv0NSfzHaQusB5T1RyrJfs5l49KE3Vhbfow2n41VQAj--l2mAe78b0_G6eErrowlNo3-ggcHA_6L7uigW-_V7-CGlRkGyHKQUsHwhg9mE9uJxnB9dgYabJf4LTfhuTABKib6orBACarivl23NaFe6oqKIW88l5IadPM-sjfc2RljxRCNSenmN0BNzehbFLRdDc3TfJZY6JCVgfZBLOFS_lU3ZJWXkl7cQ4zRgmqoDRPaKZLI5nTBYiMs6J1Dm7rH9EwuMh1zUm2NXZLtXrvlUb2HQfF_IzIhNqEkZtaWeI7-PNuhYpweTeVbpJGfhPfFHEA3G8GLtf9xMtyTYtJSVh_E56XZLbb-j6vzq-liZbKqFM27DAZQdbQCBwGBV3IDPMczgBiGdZWROky_Rx5tCvZrWiQbuICEUvGiI7SIuIEKDlPzL_dUdIMypyiMBAuzkGXBc-gFW6T6WlmqJig8g4h1n_7cvftc64bwyLPRPgpuINFHWdumc62Vc5k0DbBg5GVimu6ryKJH543wjQbAcPcsdvnUQCSMamQx5ULfE3S81EJQPDEagesfcnP8jv9fTqD97ZXDtOUS2hlH0FDGJV2lsg8UVb-Ldr5Dpl3SvhpND_mZqzAhFSKemV-MCeltl8qTKWqQyLMpDvKkJhuMegu9xcgvLmbiZ_ghYzUdfY8Pbt-Wa5Vb_TpclQCbdMOuucUqi1Cklem_oxF9MU_no0RSK4D-4p3xQ-6Bw8hCqRT3Fwscgu7TJwKTwZqfdp51S-5z1eYlnDM8m8LZatSWVXedXDVD4gtvZvaZgMvnbU3Wy9ZFDYyE656CkmN38N_fEscyr4whvChf2cunkCq48VCj3Hr1tmezk0DwjsE7cBFUUNXXPJM20zPLDNCfyckbOtjCmdLk7kY7zhUgRu1PlZQL58QH2w7XhxcM5EL0HDayt_MkW3x52RLuSRtyENDBOHCIP7AjiAN0ykhirH33focKvhT-KVCKD-gRNVpvPdII_d1UhjJ_5R4FVYmU-66E0niVIRjpR7QpY1tXkVr85x3WOkmjataKdWcTM6t_l5ESPlcNd1hLK0XkDDCyxMT5Qeywn2Q0qz17r_QdIcDzPWTWUkTfvLfD5a3O7yAxI6-sFK5EsSgLy-lMgmEkk3T8iPYHrhqigAjOz5IHiHSOlQGIQpkeQhCJUCu1xuYeX3wiAY3lUNmyPWNB4Oey4SNGxbv-BIxgVlHKLdhyItWiIckJTpwPbPBjMmQD00lK3ZAMnh3M9Z21npkll36ebBhLHnj8WQoX6nFp2G-WtZJhgA6Zz57xONAzjAXizfsrOirtJFtO1alHIDx06fR2IOHjLoQ5UO1HfqZspZnVYlLVoGVY0rEBAW7Ee9k5ABPloJ1RDSMXPRuI4edOPkFiJRcf3DnaeThAm8HFOvKyPkfjLgqqVHJD-jLJ1GHftgMmCoDCpbM6ZyaOhC1Dtap8OPHxxFgJml_k2lIi0jMXZV_xS1XPxyvf2u14cS5jtYsSpShoi-PzwKozgIuAKOwW6XKzhHgrc6mvtLB-GQDIt-OCtWY-h-o-V1_uHYCpH3gGDZggFEQIS1k1MFOLk99pFZMbW7-pD3t5NapuVzus_CDPOYWBY5KCVGeG6HotqerlUPGanE2tI1AELSXIQeXylc1WNybalFHSk1hGJR8nGXCYIB81BWrV3HjKj_d8kU0Tk6kUFkWu-Quk") + String(SWITCH_SPEC) + sxT("MdXp1dtsoTA2xaiwr5uhnJme50-IAPJo8giuBgJoJyxPMU1EfiODzCKzyU9k2dDD6m0QC79EsdrXHHLcIEGShn2OKZNd0FdjKLN5cwBjoZF2e2zkey3iJEYKR1V-suMURjpcaA2M-Wlo1Hx1Ojr0fNhzS9rqIqzT1r4lvyBcOZxIQ1q197kMDWIAhOb_cVw3_AvC8PijCmviYUFc0w2RGJAJQRhrk--Z2Wa9IV_dbpqNSCW_wWj3U1DJPyYqK-dHt7TyMdQxOIqE8fNkX4Ead2zaLpMxyczrUg4enAEEzNXEpmSLd9M_c1MtilmofwCCeCDIyTPEZHRCdni62xj4rcjuEBrfucSM55jhhmn_lFJbFAe5T-AqCfUZZGk5fGWBw7T_rGqTiuxTmpuVMvTiuZvXkL7bLWPRfM4r1z1hE2RRBgGBYlG7fjLuUileERT86h1oqN7SeF0o7nRk1VtEF61y9ariPITLYu5movjRRGC7vhLFjyUfzgpXb1H8AVsfSgrhGjQkBJGL8dFXzuwEDDl3x3J9BsUA_X8jnEH_pCdnWUw2ubU9APALCKjkj7D8bbYCuUiEPGhKQQP-2x8ULKmFALKdj4vXSAJERPkJuXKfZdTYGJtZn3hzqoP-39zCwHTMDcP5Dbit9mcYQeTTc5w5ybW2aRgo7E8zpHZF5fbTLwQulxOV5k-ukAFOs_2DpkJTvxN8bhCDjtxtYOAnEcBRZknWQcLSbKevtz2tTV-r76-pJRETpu9XhBnED6xpDFmnx4wJbV2aYdXY1yn1JnJsEjbMwpuan0qgfYXlf19IBa7qkNswV3p5_D87vQnGjinx1ubsEQiYJT6uITU6YjONlo_VisEXJ_-t67g9_aGfD5NhUaE2zl86je7eg5K4SmEFAFxZUCelm0ogpNOK1K78LltZlxch3RV9IvzxqO1S3rB7Hxz74I"));
const IDEAS = (sxT("o6WVL08fZlFXM8Nuw-O6fDARp05_H_1X9hEJhuibTaeKqn6-LLQ-BNk-IGGAhTHun2X1luyvUgTEJYOGUEgphhAN7iC2N97CLO6ku6xFCqGLgmfBkEz_D1o4WjNwvLYtU_o733xhX5WELNvinHhlHYTjpPE_ECwk82jMomR5Yxj1fenJkWM2CtLKjNP7PHQrEQY3FAVf2Xo1wTbKRUYm7VHb5gLk4IDfyXwF-OPpxjNSM-_Jo0Z3YFA76TSTPygT1ZveXCIuabx806l1xNY_r0GGJjkpTVP2FVacvKjrC7TArfMEF9pUArHiifrBfSxED7HZa68LAyFWepVNASDsjZTOWz1L7EP-22l7YxpnLRuf0bAklzONNLmHdWzcNsVn3nuOub-abvmaoH_CI3zPXRKgnJzAxh4E8IMDnXIx_VsZCPK4pc3GoQu0tWUhXCCzOs5OBwv07Jf049ZxFX8E1u0oNuJSC_bi3K04ugmVsf9506bOc9ORi1GILufA2p7CjodvpxBtw6XTC94sJI9hqQSMnFll_dtDoshTmImXMqYyS0mrVYKKFt2sjg8mV03dHG1nxhW1VZFDF9WZ3oaC30pqjnkTMauAE-MaHagxeBPi-QqoeuJNL_uoUeJY1ysoTp6cwpnxogvuN-BWHQT9p1C6KoRBH6VJF92OWPAuOPu9LNFnm1oxkLwpIPsmzyNKswEOhOVjGdFYf0ToL60apWQIntJ7AP09LwCQWoPA0x8Qpt-4H1n7-woFtnHejECPDB_xMxrTKOew76Zb81IcGvPzaew20Sbj3MHidn_lHK7zWPP8oqhrawcMZkpfnrlgmhDjVvCLPlJDrfxApGYunKLOXEAEiWdMGChXf7tKl6V5tfgRVdYiPGiDtJS5u9BkxxbWs3sCdEOetaIyP7w1WfeTzNejzxfzy6Tx7BPxwmryuREqaYZQNO7QJdzMq_GxU04U_MNnVHg6O4mW") + String(SWITCH_SPEC) + sxT("mTDYqxDHXow_QWatpdNJLaFf-Ju6nQ1Q7g8ADiHn9T22ODL0YGWW45aTsYiNLp-zP-XrL8Ma4jexy4djfaheE07WwxyvNEKiID9SL9mS_bfBD2WdgDgu_bSSNfUKgm7-j0Ml1gr6kpBJXn5z3nQ5Sg_P1Js5k8y9RUIw_w4gfPrUyCsVZhcZpwAMt1SSCxXpriuuOnDsD-5_7GHa8IUKuBj98JFIP4zpN2zB41VLgIcS8fHkvgHSwlf30wobPhxHi0528DZp3plb0rZ77NVSP7tqwrqi9_kC66WyszhIbdMUSKo_LbF_3eamZVrSyFITtNt-Pqk7r7nsjni5mXgwAHZFMHL4pINuYv7ypvpHLaHUkz4CJLOKTwQ6zP3nnlC6jveYLh4yOFFuSdsr5_OObDnZ-cY-LnQO5A-p8lA2K9O4DEtFzQdE6l-ny4gL3Jg4xpyOsgT4t-LXnFrsIpp9j8t8Cj4"));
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
export { CHEAT_KINDS, CHEAT_LIMITS, buildCheatIdeas, buildCheatRequest, cleanSwitch, parseCheatIdeas, parseCheatReply };
