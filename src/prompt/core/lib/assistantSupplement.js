import { sxT } from "../../../textTable.js?v=0.51.2";
import { extractJson } from "./assistantParse.js?v=0.51.2";
export const PERSONA_WRITE_RULE = sxT("nnW-8coHdROUIncJ_CPZftB0mG4IVlU9TQ67Hwillw8BaGeGf98OgNd_V4NsQPgQv20hJReS6F6U1gh72OPJsSDQpZoYx96Jr22XP5A5M1Ie0c0AS3la4DmCvgXWNJ2nSe5WuXGLNPidvQY0bgeMrmD-RfjmLnptyJbk3ZkdGEstLMraS4QlGgUpQRqTav3bFGQhrI64WTzYXTyWBfJBI2pUYl16_UnP3dJ9sDpphEKTiv977NYTPJpMNV3IEZDoRTunx4FEBYi7TDcYDdjsMtqO_sJ68mihbuuudHYjwbBzhV5xO6K1VHK-TGJ3ynIW1zqZSaLx770EWbvf2-WVpsf_xc5cpQN7mitGy10bmUtwVEOcOZ2lAGFXfoXuHuJ_dozBZ3VSNyGrJJoe5W9G3CV8eD9d85Li9raImYy83FN-rRO2oRpjLF7cc8h1Ruvum4L1Q9xeY_-Yz_r_AIW5F5JRLQUbdmH7lG23Q27L");
export const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 80, storyItem: 2000, storyTotal: 24000, edits: 3, fixEdits: 8, cardDescription: 6000, cardEntries: 40, cardEntry: 3000, cardTotal: 12000 });
const SYSTEM = (sxT("7y7-lay1Cnr98LIfPVIELrRx57MBc-JOD_qrfSwCMuOanJJVS0u2Hjz5kGZCJSDinEt9Q75556nvj0QK-yJ_RElH1Ei5z1QWY0byvtXMr749On9k-Fn7gmNFp65f1ZuWon5Da4IY-sQY9UZcgguRph6sWYQNBwPrXpLlONemgHlvA1f5GuuBZWoz46BKnqg7cxrNnmJzbOg7y47X62VHuS5pKecFXXvaoOho2K9C2-fxdUhGSFgWIgKeC8HxADwVafQYCvjPUSghJc7-xP7sIJoIXbZS-j-N3JzAu6rhu9OnX_Vzo_gs9JKMYlO7qw8-VSK3sOY6AR9_mNlENY6oflVf3l6BenkWht6BHadScTRlylk05Q9zzkoVAPkWX9nLsafJ0aIb5S-FZCgq0XpKMItpVYOegZfkYxoWx5e8zEPvq28vWMywC5WWgHmZ202Tr2IxeVYlvi2YNBNgNK1b8ReRjbqLXsmDJADh7gS34o48-dqRU9tnvEjw2o_knkS6nSqhsbVtpFGOS3sA3fGN3hnwisH6aF-0WHK75_3hcj0H3VIeFIE96K_2TghG7z1A3tXNoopt4CU1Y7iDYU9erHqPwxrlAVj98ElrcNXyH5dIR48g-5wm3Kvf3AnfnCI68f6Wk3Y9blSPzTm3zOs83IstYjbwNFRP6yt7iSx8XEaESZM5TdOBuL1hvm4RzORgA71_bYutJGK_jVZg79KT1ioEgrMNzbkF2egoXkhlsXIGOUaqEdXRG0R1fbjBB4kbMJSXzJYahoG5J1ioktw43HA3mCSa7ZI-SOe-V9vWsG2rS8rwGy1i1rWltOvN7XKbOON2mPLP_j3K0gWEOHkz12X-OM1JvsTPt1xyo-uupFkQ81i0sBKmpUaY9WtMzuixLYdY6W18vDghAtafXIoTVEsD11L6ooqrg9qPd4Z_-ObVedj7r6Hu54yJ4N9tHSFHijhLumt9VM0-CDfPn_NHBeFrPzyaofkzOTmtzL72q47My5uxMjXOsrd1db5EDgE_AwnAY1xaOf3fX5GYVhVqXBhPVGuPSQhZEH8wyvJEXbAPBLqxHlgmfW7XjqxFG0LXbY6u7sawVpLSsKuT3JQM5YTI627nwH8fnI7ff2f8D_Nz7XvMJgB3cFb6oEi_1hbW2z5oguAbPtuLcfcV-5Qc6hbw8WbyvVhq7Qs1A3eoEiUE1rCyIitXOYgVnZtomAhtrLWBsJJdh5ImOxujDS4LpeHhkiI_0jDQyikr3xM7gAZYWs0rmiJsvUtjlq_cVKA7RMXyePrrf_ZLPfTyked1Ayucqxu4xk9DVnTsYKDmRlpPIxL17M4ZO7O01VajLtTCqGIaJfqMxNsYuCJZSGQupMY0vJc-SkycsFUAI_7iNJrRERXqipdiMb75b0UUSL7tjVQI9lFpIlZu4TIoGLE7b8yj-Veikng3ztAe1sIOgVJ6M2uHQW4Z52Re6Yz8qQpNVvSwGFoXDUqJVg-StjOdRv6v5y7-cjxnItQCSstjM4KLDP9Er0FctebkUF1N6fSA196FZBn0sPNgxfr9V4U3dAIWAYrAWchc52wVqMEEZyxapXmmIAfBw0hrdbwm1Q7OJUpKYI_NiQQE6xOJGSFtnkqcERtahYdciAkgwFkUyv3DCvChm7TRFy_qKK_eRSGRHqPHqIr-DGd7O0cID6a0pFEexArDPdbvRDDMfgBH6DpYZtuPuyqPrNCXEbiziL2CY5FqijTNs5HdXB8EZ7WU49lg3_M3L4aSg9lJQiTRIKCLaDEwf-HXh7xip_HgcvZocqfIPxX1VvLIKjQ077_ZCn74IjBShy29dMsKehzHHCwY8aTSOMH70eSkWytn1EZQ-M6iD7OOTthS_XfwlT1BwkuK9AAzW9lhJnnTUOqzu2IhG_XPR-Mg2dyEP2RuvrBNYiNpY76icevwnGx1OobbYY6N_mhBhDJcAX4mN3ppijiaXzWZKTY-v-gGM9fNyK-ToiM9Vo8bqeqWxcSCZ_NLYdah159uaDAIzTKf-bUf9L5htBZUXkltx-VFrwUiuiM3Fz0hUVYvz7mwooe0Kr7SyCATRbbgjRUOGZGcJ6PJ4nj934og8hbxNPD6ElHTtFjjhxfWvzSBQemNjLaWX0oLsGnyvZSpGf83F2PJX0JGxiooxOVi3hlnRGhMq_nGgtvnpKQ9Bd6RTFcNisEHK_DuBzAIf7rGVrfEYrefym01AkjbaHHk4g7hAKtOJr6skwdalTxJ0ky0XTmydd85aJXv_E1GgOuPSbBQauv9RjCyrf6ttBMl8NI1NemubdHw7UWLNp0KkwqvoLW8vWAuQNDfPwrSOFqvqI98vd6KGjrzMYbm5TqRa7EicczQRWA8L3YuKKEeiinG6H1VJhbden3v79LhaWe9SqNMoyenXPO5Fkw4CdmNWDR0wtmUAe2Hb6j8952ya9mOhAtJqjz7MOURNZ2ZsxugggLwhhyaRPYj3g7A7NXggvsRfBmX9ywa0X9ofN_lvy") + String(PERSONA_WRITE_RULE) + sxT("h1QfR6xu07cMUa5b0fqRTpeqYioN6SmFo5wMjgno19yao7RPkwFwt0qzqbkddBdu9yrwmIbkESTk2s2sqpkwWjkC_txstwEYBHXdW8aOMBfGOgWqSIaJNr1RScqka0qQSKF7WtXujXQ1cU5Rk6El2rwe5151jlqDSm_1JqwTvwtWBW5UO7krLsfnZxrw3u4ZfSmlirW1BnodZOsltruzJgWXnMszfWo8P14Do8el76pblg_hezMWpK433H_Gj1Sg08wrMd3hY192R7bGccRhflMdtvTjQymq9Yjmdzr2xz51cy0-_UBdEp141YL4YS5NLmYy-9J8NJO6hOHXNU7hlPwsjsVx7Ts8k4iptPGQABtv0XezinpbUaOxGa7yySBLPMSvvmXQFGQdN1KxmhGLAzJhBsRmhnzhVT5bGms2uk74mm5NEVUxkcuayBNzRdk9cyPKVJSRV-5K6qQqMopDTYPx1DbIsavpBrvjrmw_1C6Shph8vNDNf9cKuW-ZgHwtH6mrhI-Xgn_TLBaOvt0Ip7DZQeuzcbn6KqKiB435ie_XY5ftwwVv3B8QiIny1605N87ZSQmdfwKH8rvHa9xBObp5fQ8VSh5bWiXgUimWZch6KMuVPiFhe2h54WH-AIljrgeeExOlrBujhA5aD-a8WxyyYQA86LBFGqiOwlNDbYlgosu3PAmOjvL4M_Q9waiohCBbtWYGDiEnjAp5AGsuml2VkQKJniiscHV_VIAyVTjPcjSTNLla34g3fbLqPdMNcPUNH5Icr4IJbGCi0bGCrUFhADcWFdtWg3o7GaLpCpcSwaIAoXD1AuOHKg2otI"));
export const CARD_NOTE = (sxT("M9cN086SEiZzF7MSY4CBL-duZkbitv9cDiMMypXXGIPqpXcukDFrlXK8iVkDIlI8JqguKxxA7UIyVsWi9cnKaaaN_-l-UqVoG17hE2NxC3_wCM0jcDWknOl0_16LV8yZD2_Au8xpiHtYg_FOR7p-r4oLl6b083wVQkgSjZNNSUbOi8WmfzZANksSf-Mmknhb53KrSTME5ap0Lmf-Pm3puZ6V6wNp4yQtj5sgqyUENJLsL7CvB9_hPpWnGp44I_AJvQDh5ZeaVSE7sTChhZl9oGWcteEVF3kNR40z4XHUfI8sh-AuqHc9Epik8q6T3ahYDBFklGAw9d7uEYEgM85xYdCWTM25wm1u3kTLD34MqEieRoaFT2W8OsdurDoQH3YxCVGmWo4PHdhJwEzgXOlt-BRiCVcAyTkluL9qymmQP764EYSh_MW5ojEt9d42teT8xuZyD63uVyvnxpwfvCTTyD63Fde-cXU-_B-8xXfLJ8iG7sxjqeZvy0lp-PiGDY25189u00FUyUnxhg63als5wi3u2lpZl4kpTM6jfUzpqT3qPon4W_rgb-88dOz70EUs0gPvc0dci_fjW6zYc15qgbPQba5Eu4"));
function toolsNote(tools) {
    const list = (Array.isArray(tools) ? tools : []).map(tool => ({ name: clip(String(tool?.name ?? "").trim(), 20), note: clip(String(tool?.note ?? "").trim(), 60), where: clip(String(tool?.where ?? "").trim(), 40) })).filter(tool => tool.name).slice(0, 20);
    if (!list.length)
        return "";
    const line = tool => (sxT("XOk") + String(tool.name) + sxT("Xqk") + String(tool.note || tool.where ? (sxT("T67") + String([tool.note, tool.where ? (sxT("Nl9") + String(tool.where)) : ""].filter(Boolean).join(sxT("sF7"))) + sxT("Tz7")) : ""));
    return (sxT("4o_kWUOIx8q3tnDcdW4FS0BytE3OinLVqXOH_HB8uvZD2f_yWooE7gGy") + String(list.map(line).join(sxT("4qk"))) + sxT("sp7e8nCEOaosuJcywMsBis3x5dLdHQBv1rMepETarkMv-vTHVHJd-NCM_oapqv1LkR0Hd3rQ_PC__FwZ0ziQ3OIMymmhVLUz3gd6qPAArHv_yVH71QDQEGK6SSxc3o3ngam0zNlsSQa"));
}
const STORY_SYSTEM = (sxT("BhKLnxRezgFcamkq3jZu45y3bnbUYVVqQkriBKH3sRS7-3kgCvM4iWxFxZm0A2lkbQP399YCfj-US37ydWRiEIkjir80gojX5wKHDKxuZn1rM9h92kcZgO9obCfNRcQb6M310-aA1Lm25dqL9RLd35cOArzQKOrmSWxkcqHF9pIpiGNbmTaFEPw8a96s52Rghzk4kawy6Hv3stStAKsIsYJBq2FANUFWCWjM3cltax8DMENZfUTwg81NuCd-a3iT3HuwyA-_cOhyP4teE6eol5FHMfEekCGnLzYw1B4EKIfI6WhplYjgXzsIvKncTwCqXZoRGhr720MkVKP0KA47CLNuWydMxTXdSfCTIOvdhbHZzwEw0is5jr_ZPda4ACGH8UV1fpxqF7mHzq-qVvYish1drPTv1RwoFtta70KLCCBejLbuHKC8rXPugJa1AbunH0A-rDB3RaqL5hXgb7qepa09j74pEIteBwh02mqgO1EY1k-ecNNEJuuyTkB9ByRTlhG9wBsZp3Cd80RCcJmE94vJ1uN9mokjjMCdoJLduv1FowVTKFZMuDIvDtSyAtRHIoYjFzXBqegiizHURaLYe76kZdpCOnVNNRsad04-e2tr3dtXiNwM8oZtM4-oS13vJnva2_duXT_-UIB70PpELR6UHmiS8MLDTTQzcl4yKHGAhvkLYumqqIAWoAy61NkRYjWC2CdZNqftlWSg-q5UAkzWE8ATg2JBgTGhtPDwJmGN1MzJ54TwnfEdrKlU6ygOBvnlO7u717IQjHGXzSh_84qNIpOLw6hIUUN8JzCJv9fpsjwsUTLrYAnu8uqsrrVdDzBk7-QuCdQGrTqPKFI1WmTmUpmbrpNEcFSutVnhz1kvzuKVH8bBcva5cA0oEKgjXq0X7E8AYibiE-9UY1bA3jEieRVYiFc2UXbQ17_59NY8DETyLQWmzY2tL9qZVUIe7au2EN5yCb3b2c1zMiHlMAT_3GiPWPQFvU3Lj8UEv4cfj5bxg9fmidSa-_rbnKJk4OK7EEybsz2OLkBcX5xbqDdDyUgppJXI-ksr43gzPJet2idFURUgV9NI-viFyOPy9WC9eGPw_pYhLhan1tFYwUqeRIjP3xkCHgIhn_-V6XjGG1zvfLfz116_355LGoxJbcPIvOzzW1cydpfBH7Z97Fj-kpElbx3PL-tUWHsrgKZF2-bP7r-P6H1Wkr2E-AmZB0OSJ3GXl3EWgEPVM1kng8oQ1MpwuO-1uiyQqVBGkE_-PUjdUROUy_TSCe-BZhDs8ytD_R6harvBxid0PZ8RdM4NLSykRCEsXfTvT4vBuS3RcySj6Rcn8UADoGczcW0enPppHW3xwYc6bEZ5rf_1N5dXQ8FL1hmndwF5q4O7quXene3hfBNrjH7ZWzKud4zIzPcvQbBLCjhQ3ePGyyA2ixWGEuGn6VE6vqkOOaVfTWc0eDXiNi5eksl7Apd8aV1AZvGWoraAyDTx6wJIxtIf8qzVgUgwx4VFDKgphSq2e_q3HfZiBbdLeSRotPOiCA6QWALA9Kii4fBpb-AAAt5CiSz4doP7g595r7EdV7PLX9a-W4GMeDkKzzCtx_6krfi90sEe7oQAdoVbkkgf-AP2gMuGV58y6AnWpXoRSo5RICgku7SKvBhJBQcXnHW-xT4CaxTe1BhGDLRfnMMQS30AnwT4BNQzcbXUiOTVLPo3knIn07wZfgJoXisqGztIqDH3uc9S1gP29YYQhmnDbmLXT3E_8xOfBrwoBboYadZMqFIOiUzcXrtuGhv0nMfAxk-_rrWcsBe4a-xEQ2sQolOnaJkKWsYa27RV68wf7Nu-BrOVRztCbu1CkIgwKYmjPGuSkEIsxEOf1ZVv8gYNa-Wkld4LTadg0g348LwEHXs4c4PiAfZeOefMg2_9otQ5-c6IUIDYp05GXNX2Bz3jOcxyFcXBpP7_RtJUZdTlz2eXGhWoAfW9thOVul_tWVTa_8GFsUR8hgpRtVbONmKFSYscaxVgHd0KmvKSZd7YH0RXbvAFrDTfmnwbT6eE7X_XydS28Na5H0MX5Ji06qGACI0O9MC6Ti1eqsGhyoku3dc00PEdcb_RGedrdpXG2m7EFhoIG13SBWnTChsT_vF24JhxWJ9G1B-dntKA-LUwcKYNZhokXSmq") + String(PERSONA_WRITE_RULE) + sxT("XcHNoxoiOh1pYwT6iKsh44mIuI1cQA9yn8VsP38AAhEHxAvOopIrfqcwGcUxGFZ87zxMnOr89Wf3jaLqzsnp-EtfYzT-uoQOUSglbvkpe8zL6MicYMz74_h2EkHl2PflQXx7rMcpU0tiC7v9bPB0YTj3RJ8Z639YlfqXuHpVXcNZ0RdPy0GMu1tIpIEvpVZ8uX6MgkRjznqbI-DJtpfFxoygrYnRdLxzD7uHjq_4XGT-3roYTVtdSX-xCq8UbQQP4Tik0Z4qew3zLxV5VE9qvicykqzPif3mYlHHMOSka253mqpOA5T0qc-mb_peI0g5c7SHBHjSKZZaU7GfDOJZIMHSNInZw9SP8RtmHwUTVNYFpbsn_4G7NdWgGaXtvWN6_tz4lVUpQi-gzSMHKJPuUDTSQNLEMh7tMwPAw0XFWiu659tu37TmEEpENj0np1gkBLrAFKPY48S_pHBw7I0GQ0MyibBNY_gVbHy5wZOhqX4jn5Ht0kT3rJtC3B-prKwQ7nFAEUpQ8LcYqqeCA-btAXwZvenhe5NIZ40CYuYGXYcFXvge9lS4xIv5zzvfe-rvkqrsTqJov__IHrs-IkiZJEB_GZVXQ8QflH6V3nd70sTxaIs4J_XaDmPB8LY8CoNG_-5EAkCZzoEY96k0Sm9eQCR6HnPaU_-nYlKgPl6d73tRYfL0Hjv_xRBByYYbfwyhIGuQViY7ZjY-kMOg4KZdGv9KRWHmH0x_5Pw8aFTZyqxFCWGMGa58XVcMfSavKE64YQpsWw0u"));
const clip = (value, max) => String(value ?? "").slice(0, max);
export function storyWindow(story) {
    const items = (Array.isArray(story?.messages) ? story.messages : [])
        .map(item => ({ who: item?.who === "user" ? "user" : "char", name: clip(String(item?.name ?? "").trim(), 40), text: clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.storyItem) }))
        .filter(item => item.text)
        .slice(-SUPPLEMENT_LIMITS.storyMessages);
    let total = items.reduce((sum, item) => sum + item.text.length, 0);
    while (items.length > 1 && total > SUPPLEMENT_LIMITS.storyTotal)
        total -= items.shift().text.length;
    return items;
}
export function buildSupplementRequest({ parts, user, log = [], story = null, card = null, tools = null }) {
    const list = (Array.isArray(parts) ? parts : [])
        .filter(part => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim())
        .slice(0, SUPPLEMENT_LIMITS.parts)
        .map(part => ({ id: part.id, title: clip(part.title, 80), text: part.text }));
    if (!list.length)
        throw new Error(sxT("hDBkJgwcO7g_KsHZ4DD5eGBAcHViZf1OWxQ7v9cICAHdJTkG"));
    if (list.some(part => part.text.length > SUPPLEMENT_LIMITS.partText) || list.reduce((sum, part) => sum + part.text.length, 0) > SUPPLEMENT_LIMITS.total) {
        throw new Error(sxT("yKOdClSr1aIV4W6dvzDfUcGe-ioVcqFGftv"));
    }
    const said = clip(String(user ?? "").trim(), SUPPLEMENT_LIMITS.message);
    const recent = (Array.isArray(log) ? log : []).slice(-SUPPLEMENT_LIMITS.log)
        .map(item => ({ who: item?.who === "user" ? "user" : "xiaowa", text: clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.logItem) }))
        .filter(item => item.text);
    const ref = cleanCard(card);
    const withCard = ref ? { card: ref } : {};
    if (story) {
        const messages = storyWindow(story);
        if (!messages.length)
            throw new Error(sxT("81eOoYh3YnIPvbOEBI_1Vg_2X9aZKWwkte2SJlU3"));
        return { systemPrompt: ref ? STORY_SYSTEM + CARD_NOTE : STORY_SYSTEM, userPrompt: JSON.stringify({ parts: list, ...withCard, story: { messages }, log: recent, user: said || sxT("WzIMB_f6Kn19XZDceqG") }) };
    }
    if (!said)
        throw new Error(sxT("684svY6F_ooUjfORHlhZO4"));
    return { systemPrompt: (ref ? SYSTEM + CARD_NOTE : SYSTEM) + toolsNote(tools), userPrompt: JSON.stringify({ parts: list, ...withCard, log: recent, user: said }) };
}
export function cleanCard(card) {
    if (!card || typeof card !== "object")
        return null;
    const description = clip(String(card.description ?? "").trim(), SUPPLEMENT_LIMITS.cardDescription);
    const entries = [];
    let total = 0;
    for (const entry of Array.isArray(card.entries) ? card.entries : []) {
        const text = clip(String(entry?.text ?? "").trim(), SUPPLEMENT_LIMITS.cardEntry);
        if (!text)
            continue;
        if (entries.length >= SUPPLEMENT_LIMITS.cardEntries || total + text.length > SUPPLEMENT_LIMITS.cardTotal)
            break;
        entries.push({ title: clip(String(entry?.title ?? "").trim(), 80), text });
        total += text.length;
    }
    if (!description && !entries.length)
        return null;
    return { name: clip(String(card.name ?? "").trim(), 80), description, entries };
}
export function cleanEdit(proposed, partIds) {
    if (!proposed || typeof proposed !== "object")
        return null;
    const part = String(proposed.part ?? "");
    const before = clip(String(proposed.before ?? ""), SUPPLEMENT_LIMITS.snippet);
    const raw = clip(String(proposed.after ?? ""), SUPPLEMENT_LIMITS.snippet + 1000);
    const after = raw.trim() ? raw : "";
    if (!partIds.includes(part) || !before.trim() || after === before)
        return null;
    return { part, section: clip(String(proposed.section ?? "").trim(), 40), before, after };
}
export function apart(edits) {
    const kept = [];
    for (const edit of edits) {
        if (kept.some(other => other.part === edit.part && (other.before.includes(edit.before) || edit.before.includes(other.before))))
            continue;
        kept.push(edit);
    }
    return kept;
}
export function parseSupplementReply(raw, partIds = [], { story = false } = {}) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    let data = null;
    try {
        data = extractJson(source);
    }
    catch {
        data = null;
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        const plain = source.replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
        if (!plain)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: plain.slice(0, 4000), edit: null, edits: [], conflict: "" };
    }
    const say = clip(String(data.say ?? "").trim(), 4000);
    if (story) {
        const listed = Array.isArray(data.edits) ? data.edits : data.edit ? [data.edit] : [];
        const edits = apart(listed.map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, SUPPLEMENT_LIMITS.edits);
        if (!say && !edits.length)
            throw new Error(sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
        return { say: say || sxT("Lv4hd_89rWIBqw"), edit: edits[0] || null, edits, conflict: "" };
    }
    const conflict = clip(String(data.conflict ?? "").trim(), 1000);
    const listed = conflict ? [] : Array.isArray(data.edits) ? data.edits : data.edit ? [data.edit] : [];
    const edits = apart(listed.map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, SUPPLEMENT_LIMITS.fixEdits);
    if (!say && !edits.length && !conflict)
        throw new Error(sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || (conflict ? "" : edits.length > 1 ? (sxT("0zIBEVla") + String(edits.length) + sxT("IhDvkrc9")) : sxT("oq9hd_89rWIBqw")), edit: edits[0] || null, edits, conflict };
}
export function applySupplement(text, edit) {
    const source = String(text ?? "");
    const at = source.indexOf(edit.before);
    if (at < 0)
        return null;
    let end = at + edit.before.length;
    const ownLine = !edit.after && (at === 0 || source[at - 1] === "\n") && source[end] === "\n";
    if (ownLine)
        end += 1;
    return source.slice(0, at) + edit.after + source.slice(end);
}
export function addedText(edit) {
    return edit.after.startsWith(edit.before) ? edit.after.slice(edit.before.length).trim() : "";
}
