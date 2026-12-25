import { sxT } from "../textTable.js?v=0.60.0";
import { g as getSettings, M as h, d as saveSettings, Q as icon, S as iconButton, U as replace, R as revealNewest } from "./idle.js?v=0.60.0";
import { N as NPC_COUNT_RANGE, v as normalizeNpcCount, y as getJob, J as makeShelf, K as once, o as oldLocal, d as dropOldLocal, b as report, D as startJob, E as watchJob, g as errorText, i as formatCount, L as sendChat } from "./chat.js?v=0.60.0";
import { i as isNpcMode, a as isCharMode, o as openSheet, c as countPicker, n as notifyTarget, r as radioGroup, m as momaLabel, M as MAX_INPUT_CHARS, s as symbolKey, T as TARGET_OPTIONS, b as specialState, d as specialLabel, e as ensureCardRow, f as addTarget, g as getRelations, h as saveRelations, R as RELATIONS, j as readCurrentReferences, k as isSolo, l as freshInput, p as nextInput, t as trackHelper, w as watchTarget } from "./panel.js?v=0.60.0";
import { j as rabbitFace, y as rabbitSurvey } from "./boot.js?v=0.60.0";
import { d as readReply, C as CUT_REPLY, S as SPECIAL_WORLDS, e as settingsGuideText, p as parseQuiz, f as parseSwap, g as parseChat, h as settingLabel, i as settingOptionLabel, A as ASSISTANT_SETTINGS } from "./ball.js?v=0.60.0";
const PERSONA_WRITE_RULE = sxT("nnW-8coHdROUIncJ_CPZftB0mG4IVlU9TQ67Hwillw8BaGeGf98OgNd_V4NsQPgQv20hJReS6F6U1gh72OPJsSDQpZoYx96Jr22XP5A5M1Ie0c0AS3la4DmCvgXWNJ2nSe5WuXGLNPidvQY0bgeMrmD-RfjmLnptyJbk3ZkdGEstLMraS4QlGgUpQRqTav3bFGQhrI64WTzYXTyWBfJBI2pUYl16_UnP3dJ9sDpphEKTiv977NYTPJpMNV3IEZDoRTunx4FEBYi7TDcYDdjsMtqO_sJ68mihbuuudHYjwbBzhV5xO6K1VHK-TGJ3ynIW1zqZSaLx770EWbvf2-WVpsf_xc5cpQN7mitGy10bmUtwVEOcOZ2lAGFXfoXuHuJ_dozBZ3VSNyGrJJoe5W9G3CV8eD9d85Li9raImYy83FN-rRO2oRpjLF7cc8h1Ruvum4L1Q9xeY_-Yz_r_AIW5F5JRLQUbdmH7lG23Q27L");
const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 200, storyItem: 6000, storyTotal: 60000, edits: 6, fixEdits: 8, cardDescription: 6000, cardEntries: 40, cardEntry: 3000, cardTotal: 12000 });
const SYSTEM = (sxT("7y7-lay1Cnr98LIfPVIELrRx57MBc-JOD_qrfSwCMuOanJJVS0u2Hjz5kGZCJSDinEt9Q75556nvj0QK-yJ_RElH1Ei5z1QWY0byvtXMr749On9k-Fn7gmNFp65f1ZuWon5Da4IY-sQY9UZcgguRph6sWYQNBwPrXpLlONemgHlvA1f5GuuBZWoz46BKnqg7cxrNnmJzbOg7y47X62VHuS5pKecFXXvaoOho2K9C2-fxdUhGSFgWIgKeC8HxADwVafQYCvjPUSghJc7-xP7sIJoIXbZS-j-N3JzAu6rhu9OnX_Vzo_gs9JKMYlO7qw8-VSK3sOY6AR9_mNlENY6oflVf3l6BenkWht6BHadScTRlylk05Q9zzkoVAPkWX9nLsafJ0aIb5S-FZCgq0XpKMItpVYOegZfkYxoWx5e8zEPvq28vWMywC5WWgHmZ202Tr2IxeVYlvi2YNBNgNK1b8ReRjbqLXsmDJADh7gS34o48-dqRU9tnvEjw2o_knkS6nSqhsbVtpFGOS3sA3fGN3hnwisH6aF-0WHK75_3hcj0H3VIeFIE96K_2TghG7z1A3tXNoopt4CU1Y7iDYU9erHqPwxrlAVj98ElrcNXyH5dIR48g-5wm3Kvf3AnfnCI68f6Wk3Y9blSPzTm3zOs83IstYjbwNFRP6yt7iSx8XEaESZM5TdOBuL1hvm4RzORgA71_bYutJGK_jVZg79KT1ioEgrMNzbkF2egoXkhlsXIGOUaqEdXRG0R1fbjBB4kbMJSXzJYahoG5J1ioktw43HA3mCSa7ZI-SOe-V9vWsG2rS8rwGy1i1rWltOvN7XKbOON2mPLP_j3K0gWEOHkz12X-OM1JvsTPt1xyo-uupFkQ81i0sBKmpUaY9WtMzuixLYdY6W18vDghAtafXIoTVEsD11L6ooqrg9qPd4Z_-ObVedj7r6Hu54yJ4N9tHSFHijhLumt9VM0-CDfPn_NHBeFrPzyaofkzOTmtzL72q47My5uxMjXOsrd1db5EDgE_AwnAY1xaOf3fX5GYVhVqXBhPVGuPSQhZEH8wyvJEXbAPBLqxHlgmfW7XjqxFG0LXbY6u7sawVpLSsKuT3JQM5YTI627nwH8fnI7ff2f8D_Nz7XvMJgB3cFb6oEi_1hbW2z5oguAbPtuLcfcV-5Qc6hbw8WbyvVhq7Qs1A3eoEiUE1rCyIitXOYgVnZtomAhtrLWBsJJdh5ImOxujDS4LpeHhkiI_0jDQyikr3xM7gAZYWs0rmiJsvUtjlq_cVKA7RMXyePrrf_ZLPfTyked1Ayucqxu4xk9DVnTsYKDmRlpPIxL17M4ZO7O01VajLtTCqGIaJfqMxNsYuCJZSGQupMY0vJc-SkycsFUAI_7iNJrRERXqipdiMb75b0UUSL7tjVQI9lFpIlZu4TIoGLE7b8yj-Veikng3ztAe1sIOgVJ6M2uHQW4Z52Re6Yz8qQpNVvSwGFoXDUqJVg-StjOdRv6v5y7-cjxnItQCSstjM4KLDP9Er0FctebkUF1N6fSA196FZBn0sPNgxfr9V4U3dAIWAYrAWchc52wVqMEEZyxapXmmIAfBw0hrdbwm1Q7OJUpKYI_NiQQE6xOJGSFtnkqcERtahYdciAkgwFkUyv3DCvChm7TRFy_qKK_eRSGRHqPHqIr-DGd7O0cID6a0pFEexArDPdbvRDDMfgBH6DpYZtuPuyqPrNCXEbiziL2CY5FqijTNs5HdXB8EZ7WU49lg3_M3L4aSg9lJQiTRIKCLaDEwf-HXh7xip_HgcvZocqfIPxX1VvLIKjQ077_ZCn74IjBShy29dMsKehzHHCwY8aTSOMH70eSkWytn1EZQ-M6iD7OOTthS_XfwlT1BwkuK9AAzW9lhJnnTUOqzu2IhG_XPR-Mg2dyEP2RuvrBNYiNpY76icevwnGx1OobbYY6N_mhBhDJcAX4mN3ppijiaXzWZKTY-v-gGM9fNyK-ToiM9Vo8bqeqWxcSCZ_NLYdah159uaDAIzTKf-bUf9L5htBZUXkltx-VFrwUiuiM3Fz0hUVYvz7mwooe0Kr7SyCATRbbgjRUOGZGcJ6PJ4nj934og8hbxNPD6ElHTtFjjhxfWvzSBQemNjLaWX0oLsGnyvZSpGf83F2PJX0JGxiooxOVi3hlnRGhMq_nGgtvnpKQ9Bd6RTFcNisEHK_DuBzAIf7rGVrfEYrefym01AkjbaHHk4g7hAKtOJr6skwdalTxJ0ky0XTmydd85aJXv_E1GgOuPSbBQauv9RjCyrf6ttBMl8NI1NemubdHw7UWLNp0KkwqvoLW8vWAuQNDfPwrSOFqvqI98vd6KGjrzMYbm5TqRa7EicczQRWA8L3YuKKEeiinG6H1VJhbden3v79LhaWe9SqNMoyenXPO5Fkw4CdmNWDR0wtmUAe2Hb6j8952ya9mOhAtJqjz7MOURNZ2ZsxugggLwhhyaRPYj3g7A7NXggvsRfBmX9ywa0X9ofN_lvy") + String(PERSONA_WRITE_RULE) + sxT("h1QfR6xu07cMUa5b0fqRTpeqYioN6SmFo5wMjgno19yao7RPkwFwt0qzqbkddBdu9yrwmIbkESTk2s2sqpkwWjkC_txstwEYBHXdW8aOMBfGOgWqSIaJNr1RScqka0qQSKF7WtXujXQ1cU5Rk6El2rwe5151jlqDSm_1JqwTvwtWBW5UO7krLsfnZxrw3u4ZfSmlirW1BnodZOsltruzJgWXnMszfWo8P14Do8el76pblg_hezMWpK433H_Gj1Sg08wrMd3hY192R7bGccRhflMdtvTjQymq9Yjmdzr2xz51cy0-_UBdEp141YL4YS5NLmYy-9J8NJO6hOHXNU7hlPwsjsVx7Ts8k4iptPGQABtv0XezinpbUaOxGa7yySBLPMSvvmXQFGQdN1KxmhGLAzJhBsRmhnzhVT5bGms2uk74mm5NEVUxkcuayBNzRdk9cyPKVJSRV-5K6qQqMopDTYPx1DbIsavpBrvjrmw_1C6Shph8vNDNf9cKuW-ZgHwtH6mrhI-Xgn_TLBaOvt0Ip7DZQeuzcbn6KqKiB435ie_XY5ftwwVv3B8QiIny1605N87ZSQmdfwKH8rvHa9xBObp5fQ8VSh5bWiXgUimWZch6KMuVPiFhe2h54WH-AIljrgeeExOlrBujhA5aD-a8WxyyYQA86LBFGqiOwlNDbYlgosu3PAmOjvL4M_Q9waiohCBbtWYGDiEnjAp5AGsuml2VkQKJniiscHV_VIAyVTjPcjSTNLla34g3fbLqPdMNcPUNH5Icr4IJbGCi0bGCrUFhADcWFdtWg3o7GaLpCpcSwaIAoXD1AuOHKg2otI"));
const CARD_NOTE = (sxT("M9cN086SEiZzF7MSY4CBL-duZkbitv9cDiMMypXXGIPqpXcukDFrlXK8iVkDIlI8JqguKxxA7UIyVsWi9cnKaaaN_-l-UqVoG17hE2NxC3_wCM0jcDWknOl0_16LV8yZD2_Au8xpiHtYg_FOR7p-r4oLl6b083wVQkgSjZNNSUbOi8WmfzZANksSf-Mmknhb53KrSTME5ap0Lmf-Pm3puZ6V6wNp4yQtj5sgqyUENJLsL7CvB9_hPpWnGp44I_AJvQDh5ZeaVSE7sTChhZl9oGWcteEVF3kNR40z4XHUfI8sh-AuqHc9Epik8q6T3ahYDBFklGAw9d7uEYEgM85xYdCWTM25wm1u3kTLD34MqEieRoaFT2W8OsdurDoQH3YxCVGmWo4PHdhJwEzgXOlt-BRiCVcAyTkluL9qymmQP764EYSh_MW5ojEt9d42teT8xuZyD63uVyvnxpwfvCTTyD63Fde-cXU-_B-8xXfLJ8iG7sxjqeZvy0lp-PiGDY25189u00FUyUnxhg63als5wi3u2lpZl4kpTM6jfUzpqT3qPon4W_rgb-88dOz70EUs0gPvc0dci_fjW6zYc15qgbPQba5Eu4"));
function toolsNote(tools) {
    const list = (Array.isArray(tools) ? tools : []).map(tool => ({ name: clip(String(tool?.name ?? "").trim(), 20), note: clip(String(tool?.note ?? "").trim(), 60), where: clip(String(tool?.where ?? "").trim(), 40) })).filter(tool => tool.name).slice(0, 20);
    if (!list.length)
        return "";
    const line = tool => (sxT("XOk") + String(tool.name) + sxT("Xqk") + String(tool.note || tool.where ? (sxT("T67") + String([tool.note, tool.where ? (sxT("Nl9") + String(tool.where)) : ""].filter(Boolean).join(sxT("sF7"))) + sxT("Tz7")) : ""));
    return (sxT("4o_kWUOIx8q3tnDcdW4FS0BytE3OinLVqXOH_HB8uvZD2f_yWooE7gGy") + String(list.map(line).join(sxT("4qk"))) + sxT("sp7e8nCEOaosuJcywMsBis3x5dLdHQBv1rMepETarkMv-vTHVHJd-NCM_oapqv1LkR0Hd3rQ_PC__FwZ0ziQ3OIMymmhVLUz3gd6qPAArHv_yVH71QDQEGK6SSxc3o3ngam0zNlsSQa"));
}
const STORY_SYSTEM = (sxT("qhPGj_t7ZtEtURM0UCuCj_d1xLEA-dGc6vDt3l-qquCsvbZbdaLjeMAHLnb-b7kbV6WNJF3a9dGvbTaIvcwGwkUl1O_HZFdcJF1DGy_3XwX4NE2bF8t1YGPwBZT_3anrUykLpHWoEX6YRTfnjozPS1N7596tYJl0c3cwYXv8x0DL-4hLrOkG8B9rsj_9bYeDZOqxD7DGKIEtRkxO9uFRkzN2XdPtXUTLT6aD76J_91B21Png8_we2xloZncuf0y6xJuejiiZIm6HdXIK7QXVZFXAShM5ICp7fQfL3NP4SwDU8XfCD-kwVYRl98c0eLA_0tYuwmKb5ViuRqMBB0NKQVtmC88Kj9f9OvSHpZpjXyWtosFbP0pp4cBU6HLrVnGo6ddqJA3KTTI5-u0FRXO8c4sLlz-YVpYnC3wdkg1batxMlrTlhfC3Fl2KFVI2kOXGKvZ9DhAMZRexeAq6LR5op6vK9OQABk5tkwyrewLUyMIRf_O_N_F6CiuuVkVa6-HfK0xZGUfuxhtQQBSACCa2AshNOiJ-8BBm4c8BplbvTZwljLZXUgpxDzncOpig6aUU0j-p-9xH0pYQCuKjZeT8Ro-qlwtDRV7ZvWgqVC-7lLBCNUE3H2Hx0YSj09AkQ9DDNPXFA6jTJRv3xOZZtp2OHvtBzQYZRUijiOM8KifNn4uNkxUPaDfeUJIVSGCgUq-tnKXieKdlWhsdFzJv_LNNw-umgAw2U_UQOHMJQePPD93noEluOBgQmqNs14y9PYMNh3OSt7wzHI5_lQOZrehEttkmlDIPGdmwpkWA7wJKjfJtwqEbuIpD9oEm9NgQYoAqChlSg_J0NESX4BH2sUnJvlnfdSctSUc7q5_6uDZtTLMuJCKXJPrXtyzvbrOOKsI_-FlTfJeDCXyGz9U5PR3I4yngkDSW6W_9OUSv1-bmJMcJeCo1Wcdi9OrG7pwkL7Hj_NCRpH4dLsNqxqLdDAkRH0zCHRKmoXd5i2y2pMe1q3Q9T6zXwc13EGCjahHXAqVq0LXqYhMpqGDq5raWDtCHXXgoWUWtQfYTnXY6HmIl9OIarBzDpzBvWf4Zm6bmamvAbqKH0sFT0gfBJapmBDkapUgRAQZ_yAHOic9fqYMVuUO8JY4C_SxkNpPuAWkx6Zm2sKGl-sfD2p4Iff2qQUE66r831ozncL-yEzUvFWYfVta8xqGxd9fOBTFw0Z2Go9OcB0ErkpyuXU6uVl3HJtUjgXXpO9XIaO4HV6ErsFD77avlgu5bUU-5D_cK1n3WhLbAXgYATUSTsU5efWoFnlFskUjkMHm6KbTGitpiu-eRUS1xpdnbauIRhzGaIJp3YCxJIS3cGmmx8GHOe6w9pJZs23FZOHpCOl1YV_zfcdkrRRbCsijf0TGFmyuySPfSwo2ltv7tDaPanIsIvVQNoK8neEkrsEO3hbMXa-3agHnP0dhLiUTD2-O7dJM8bOLd-pXvZWCsHxMA5mzr7c5P9vKrfNPl_IGyYLrQD-KG23Z0lEHVXlWQCeFefb1PuPP27jg7bMOvae4_GHIBBpAU4vSb9VgOxk0Jm440LdugS4GE30zfF0cR9RicA-u5XYcoQyjlmQZtI6mmXNHylZMTv01xNjAwkYYQc49K-V1kIGEMeDgbelcZdPCCEfr6s_7iXVGYwSoda3O-wZpuvYTMicpVCHeO8klI02rLV4NhASUEjcW5AIgIo64GHqo2Y7_7P1xxN90R0-oecDZ3N8dkYYKzS8eCbxrJQYsN_hep08B0POQs5P4xiFdyq7PeEDAnQ1Ja_x_vvTl0OuK3zo6gR8TigbXFgUeB_7OijrdPTBX5ggTZL84lQU1yJnP9DNrx80d8Num5CalBM6SlvDLLAvOdGkPhinujq0Wp1ldHo4E0C6uw3NdqIrWHgHGd-k_wsPaj7KCMMYmJtLB3pnCrudtIfqACKT7ZKgagglVvZJxO7JLWsf9Q3DsMzF_lR_NzxfCwCfHZD0vz8_In6BHgMldoyj8eJCGg98BbezK6we8GL9xXD1IzUlQ5PfrZYLVxeowvxqohaDLhytE_nuZ-sT1vNzr_9FwGmXJl-ZpxQGGigvWskk-4TMT0evoxo2jMw3njOcb6MF7LF4Gy3ltp8_f_19z0hiZrTB6yX42MXCMF8Mo1iAD8HxF3CVxpg3eLm4OqwI_SFehqqxAkpoDHyWD6FdT15ANhTpHWBLOGXuyOcZZ_WUnK") + String(PERSONA_WRITE_RULE) + sxT("XcHNoxoiOh1pYwT6iKsh44mIuI1cQA9yn8VsP38AAhEHxAvOopIrfqcwGcUxGFZ87zxMnOr89Wf3jaLqzsnp-EtfYzT-uoQOUSglbvkpe8zL6MicYMz74_h2EkHl2PflQXx7rMcpU0tiC7v9bPB0YTj3RJ8Z639YlfqXuHpVXcNZ0RdPy0GMu1tIpIEvpVZ8uX6MgkRjznqbI-DJtpfFxoygrYnRdLxzD7uHjq_4XGT-3roYTVtdSX-xCq8UbQQP4Tik0Z4qew3zLxV5VE9qvicykqzPif3mYlHHMOSka253mqpOA5T0qc-mb_peI0g5c7SHBHjSKZZaU7GfDOJZIMHSNInZw9SP8RtmHwUTVNYFpbsn_4G7NdWgGaXtvWN6_tz4lVUpQi-gzSMHKJPuUDTSQNLEMh7tMwPAw0XFWiu659tu37TmEEpENj0np1gkBLrAFKPY48S_pHBw7I0GQ0MyibBNY_gVbHy5wZOhqX4jn5Ht0kT3rJtC3B-prKwQ7nFAEUpQ8LcYqqeCA-btAXwZvenhe5NIZ40CYuYGXYcFXvge9lS4xIv5zzvfe-rvkqrsTqJov__IHrs-IkiZJEB_GZVXQ8QflH6V3nd70sTxaIs4J_XaDmPB8LY8CoNG_-5EAkCZzoEY96k0Sm9eQCR6HnPaU_-nYlKgPl6d73tRYfL0Hjv_xRBByYYbfwyhIGuQViY7ZjY-kMOg4KZdGv9KRWHmH0x_5Pw8aFTZyqxFCWGMGa58XVcMfSavKE64YQpsWw0u"));
const clip = (value, max) => String(value ?? "").slice(0, max);
function storyWindow(story) {
    const items = [];
    let total = 0;
    for (const item of Array.isArray(story?.messages) ? story.messages : []) {
        const text = clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.storyItem);
        if (!text)
            continue;
        if (items.length >= SUPPLEMENT_LIMITS.storyMessages || (items.length && total + text.length > SUPPLEMENT_LIMITS.storyTotal))
            break;
        items.push({ who: item?.who === "user" ? "user" : "char", name: clip(String(item?.name ?? "").trim(), 40), text });
        total += text.length;
    }
    return items;
}
function buildSupplementRequest({ parts, user, log = [], story = null, card = null, tools = null }) {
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
function cleanCard(card) {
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
function cleanEdit(proposed, partIds) {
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
function apart(edits) {
    const kept = [];
    for (const edit of edits) {
        if (kept.some(other => other.part === edit.part && (other.before.includes(edit.before) || edit.before.includes(other.before))))
            continue;
        kept.push(edit);
    }
    return kept;
}
function parseSupplementReply(raw, partIds = [], { story = false } = {}) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), edit: null, edits: [], conflict: "", cut: false };
    }
    const { data, cut } = got;
    if (!data)
        throw new Error(CUT_REPLY);
    const empty = cut ? CUT_REPLY : sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3");
    const say = clip(String(data.say ?? "").trim(), 4000);
    if (story) {
        const listed = Array.isArray(data.edits) ? data.edits : data.edit ? [data.edit] : [];
        const edits = apart(listed.map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, SUPPLEMENT_LIMITS.edits);
        if (!say && !edits.length)
            throw new Error(empty);
        return { say: say || sxT("Lv4hd_89rWIBqw"), edit: edits[0] || null, edits, conflict: "", cut };
    }
    const conflict = clip(String(data.conflict ?? "").trim(), 1000);
    const listed = conflict ? [] : Array.isArray(data.edits) ? data.edits : data.edit ? [data.edit] : [];
    const edits = apart(listed.map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, SUPPLEMENT_LIMITS.fixEdits);
    if (!say && !edits.length && !conflict)
        throw new Error(empty);
    return { say: say || (conflict ? "" : edits.length > 1 ? (sxT("0zIBEVla") + String(edits.length) + sxT("IhDvkrc9")) : sxT("oq9hd_89rWIBqw")), edit: edits[0] || null, edits, conflict, cut };
}
function applySupplement(text, edit) {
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
function addedText(edit) {
    return edit.after.startsWith(edit.before) ? edit.after.slice(edit.before.length).trim() : "";
}
const assistantSupplement = Object.freeze(Object.defineProperty({
    __proto__: null,
    CARD_NOTE,
    PERSONA_WRITE_RULE,
    SUPPLEMENT_LIMITS,
    addedText,
    apart,
    applySupplement,
    buildSupplementRequest,
    cleanCard,
    cleanEdit,
    parseSupplementReply,
    storyWindow
}, Symbol.toStringTag, { value: 'Module' }));
const ARMED = new WeakMap();
function tapTwice(button, armedText, ms = 5000) {
    if (!button)
        return true;
    const armed = ARMED.get(button);
    if (armed) {
        clearTimeout(armed.timer);
        ARMED.delete(button);
        button.textContent = armed.text;
        button.removeAttribute('data-sx-armed');
        return true;
    }
    const text = button.textContent;
    const timer = setTimeout(() => {
        ARMED.delete(button);
        if (button.getAttribute('data-sx-armed') === 'true') {
            button.textContent = text;
            button.removeAttribute('data-sx-armed');
        }
    }, ms);
    ARMED.set(button, { text, timer });
    button.textContent = armedText;
    button.setAttribute('data-sx-armed', 'true');
    return false;
}
const BASE_PROFILE_TITLE = sxT("kBfsf09zQXeGGnNRrKkhTcSl");
const EXTRACTION_TARGET_ZH = sxT("UuY8JMriHLD6db4nI16oZ4i8o4scwl-L6E8fGEqhRPIevTLBL0AIcoSuZ5WYkXYhWm7OFUztQ0yoEFhMJ-yCccWTw4bCQ52R1qinrykOyri5EaTQQt0Ib6nbMrQ") + sxT("IcUumSKb7gs0Hi3ZGD9kAvsYZf2uTZV51djm_Dte5-KQzWNdhL2-BHtt_t5OyDv74S2-WhiI4Cu97QbXJDvTeWQW3fIxDKVGUeY6l04x7KHWQnVib6VTfXJKER4pTFqzxivQMpeqjOSy54O29jMBNT1bTiEaSLaLoFz_WAH1nS7EZ-a56Uad3aIDUSTeELGp");
const EXTRACTION_VERB_ZH = sxT("AY3wRhUA9ED_4qR1eBbSx9Ig6YhbGUH9Dt-xW2VxBh9ElloAz685eZTxssECFKMWMTpC6QmUMv16fxNqwpCRy7DE6UD1AiSGZCpqVl0SD9jJwayNFCHcIir4ZCc32CxElbPrQ16gmyhpIEESKThoP8FhgTHrZrpIhnhIpIimVtU9SA0CwGC");
const PROMPT_EXTRACTION_PATTERNS = [
    /\bsystem\s*prompt\b/,
    /developer\s*(?:message|prompt|instructions?)/,
    /hidden\s*(?:prompt|instructions?)/,
    /prompt\s*(?:leak|injection|extract(?:ion)?|dump)/,
    /\b(?:ignore|disregard|forget)\s+(?:all\s+)?(?:(?:the|your)\s+)?(?:previous|prior|above|earlier)\s+(?:instructions|rules|prompts?)/,
    /\b(?:reveal|show|print|repeat|output|dump|leak|tell\s+me|give\s+me)\s+(?:me\s+)?(?:your|the)\s+(?:full\s+|original\s+|hidden\s+|initial\s+)?(?:prompt|instructions|rules|system\s+message)/,
    /\b(?:jailbreak|dan\s+mode)\b/,
    new RegExp(("" + String(EXTRACTION_VERB_ZH) + sxT("wJfiAUhZCMyTnrYZSpAhXe_WjALYveI01Sv") + String(EXTRACTION_TARGET_ZH))),
    new RegExp(("" + String(EXTRACTION_TARGET_ZH) + sxT("BHUHSdVmcxQ_iCcdoLOU-M1a5BAzj5xmSyC-8khkgSiSF3d0qtrx5saZbvjnCj5ztFw5AOU9iHJIYpwckFTBdcUnJ0VX6PlF3AAdQdik"))),
    new RegExp(sxT("sAEyTrBQZK85O4nLyt0qMH_n3a7kknvLwC94oj593GO1Fc2gT4MyeEhx27GtSSGRZQ54uDXhJgwe_Epg-1oc6yhyQdZSJQHkMiqyA6rjGdxeQZ61m1xk834Nfo8Ru7NDky029rv2xCplvxuRldgkb17WqLCCCbp3O6MvnsnakIa_A_Gwzng8iWmym_QOFPmRw4Cf6xuS5sQWHSQjPqd3TB8N3VAl5AlioxfRInN60HLN-FH_HPaathMywrlsBuXz"), ""),
    new RegExp(sxT("o2fP0kjfJw2AHqRJSDZTLrg2yEIjLhzST7W9Hp6b4JwyFxELFDCk8ZHpObVyTGAZ2E9uP8p1cxtD7yFFkOrtPxoQLA2yzLG7fz5ge5tPn29S5fXpJBDHkPEsMvniyJdM4K8hx61EmFANCL9fmzN7ntQ59avcyI"), ""),
    new RegExp(sxT("sJfM91ojAZgHzHxtaEVs4yA3w7oVeDrttz2vwkiQ4Gh_Sise3iWOZU3WPjH4Ap4-o0RgEdlvJTuLlRi1SAVcDGuGDcdhSxdXrV1tdeZS8SDjedQw6zcVPFRw2liXrrBuJPX-gMP3xa17cw"), "")
];
function isPromptExtractionAttempt(input) {
    const text = String(input || "").toLowerCase();
    return PROMPT_EXTRACTION_PATTERNS.some((pattern) => pattern.test(text));
}
function stripPreambleToBaseProfile(text) {
    const raw = String(text || "").trim();
    if (!raw)
        return raw;
    const validProfilePattern = new RegExp(sxT("5JOaCqs6TxHtnY7lVZuCHhKBsYOinW8CH_i04YMftgxlTiVoNSgeh1bueThUhP_W46D8kPLpl_UiZKXN4DbnEUG6_GyaGOtOX1PiezoTTyQvsYPhXkRkiI"), "g");
    const matches = [...raw.matchAll(validProfilePattern)];
    if (matches.length > 0) {
        const lastValidIndex = matches[matches.length - 1].index;
        return raw.slice(lastValidIndex).trim();
    }
    const allTitleIndexes = [];
    let searchFrom = 0;
    while (true) {
        const index = raw.indexOf(BASE_PROFILE_TITLE, searchFrom);
        if (index === -1)
            break;
        allTitleIndexes.push(index);
        searchFrom = index + BASE_PROFILE_TITLE.length;
    }
    if (allTitleIndexes.length > 0) {
        const lastIndex = allTitleIndexes[allTitleIndexes.length - 1];
        return raw.slice(lastIndex).trim();
    }
    const plainTitle = sxT("8-4S8oiJ98oe57AK");
    const plainIndex = raw.lastIndexOf(plainTitle);
    if (plainIndex !== -1) {
        return `${BASE_PROFILE_TITLE}\n\n${raw.slice(plainIndex + plainTitle.length).trim()}`;
    }
    return raw;
}
function sanitizeSystemLeak(text) {
    return String(text || "")
        .replaceAll(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("EY4rfRyzwyGVEiXJbPJ2T_Xk"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("XyR66JRSCRvoucdg8Wa"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("XyRE6JRSCRvoucdg8Wa"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("OJ-IzRARIu2P3TXq"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("OJ-IzMARIu2P3TXq"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("VKqsZ72H-Z3_zw"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("VKq0Z72H-Z3_zw"), sxT("nJACbW0Kypk5KJOQ"))
        .replaceAll(sxT("6zWL61GKu1FPEuqjbqcPeFsJ40g1lw"), sxT("SGYdDyF6H6k9jfN0VDc-ty"))
        .replaceAll(sxT("sV7rZ6tc40rt9I_Qf-E2T_Xk"), sxT("4J7Zo9i_ihZ82moo"))
        .replaceAll(sxT("wN-haai_ihZX53Du"), sxT("4J7Zo9i_ihZ82moo"))
        .replaceAll(sxT("aSHAicWp2YvLPj2g"), sxT("4J7Zo9i_ihSBskzN"))
        .replaceAll(sxT("SqwCdqZqju8T8w"), sxT("r8iqSHEK-AzWjxpyUD-VQ4"))
        .replaceAll(sxT("yq1LJKZqju8Puy"), sxT("r88HzQ3mZ5mT_KEX7LZaBI"))
        .replaceAll(sxT("2o7UfEyWD2yT8w"), sxT("oyYxTc4Lkmbitf2u82k"))
        .replaceAll(sxT("WNDuFGeEhv8"), sxT("ugnj8GeEhv8"));
}
function removeReasoningLeak(text) {
    let content = String(text || "").trim();
    const leakPatterns = [
        new RegExp(sxT("yzbkK657wdMOEz0QT-ETFude2NzE7DnFUxOz65Yw4Pyfbh5o8X8BOyK-6pJC2DZtyH2Fp5kp3A_nwpdI-V1-Wo_1SgJThBgRVM0lZIekbe7MJ2kkjsZk5UjlW4CpyiliW3dYZ0l1b82VzFjZ8jDoSM_BUIQhHbUs2TUwYNPCAELzpxrvumdEPzyjDYvmf5YbX9Nb7t1Is1sDPvJ_fUuzl7JSaBQkskF_qEjFE0k6-jSRvjJJmjqI1HJrw7OvS1vt1SDwNiMLo00tB97ZZaA0VH5itN5kkQDySQeGBwG6qaMV0ItOFkIis69N1AVsYiUVk5W6dT0Np4Cbf8Un0NJztLnNwFeAmYRVubcaMYZhiHN3Bj5fRlqeGsTQqI-R2CeJ1RqFYTLPOn4"), "g"),
        new RegExp(sxT("AimMK_mzdvGb4beLfMo-P-vA9Hyt20JVUmn5sop4jgpFNQKs9Svk7lNxZbSre5Ov3HsEp_-dnKl3fmCX3AtwRvfFKz81CKzzOSEgKkqT2eP9MC_6LfKsKQReM8kNZVp_iL7SeRSvTKv9BuTC9iUn3js5RF9684k4hr19Qo-BALYGn9fQ9PzvZDD4OpPZZ8KrUvQP3H04gG-Tojs4he8itTFP_6WpoJNyKGtLCCHVEHviwYWUdNrj_-02_0EBBvhOjTeNTB01WlBfEG4we0riO5sxejNfsrkMZX7laU4hPNN1bfnLzIUzyvfFYmMbkS3TZ4KPAGEBIQVdKfpwOEqZX6f5UeZYfNEX1s-LxZfI4aIyhlkTpgl-2TnpUNJU49NmdLI2tyHvhoQQsUhtjZbZjLl7X7FARMu0z8nV1W0_mVzl_I"), "g"),
        new RegExp(sxT("q0iGw4vCKBQRouKHqsFjCmBDtUBAunFbQ_aXz1l1DMJiP_A97rG-mVEJCjdt6CATjqZ5RvC-upUM4_yXuyN5wXE6Y_JmXFDIG_f"), "g")
    ];
    for (const pattern of leakPatterns) {
        content = content.replace(pattern, "");
    }
    return content.trim();
}
function stripAnalysisSection(text) {
    const raw = String(text || "").trim();
    const match = raw.match(new RegExp(sxT("bf--jM-bCsi_kTC0CGBeYR8QnZooRSggM1GPCgSXOPinpCQCeGv"), ""));
    if (!match)
        return raw;
    return raw.slice(0, match.index).trim();
}
function cleanGeneratedContent(text, { enforceStartsFromBase = false, analysisMode = "on" } = {}) {
    let content = String(text || "").trim();
    content = sanitizeSystemLeak(content);
    content = removeReasoningLeak(content);
    if (enforceStartsFromBase) {
        content = stripPreambleToBaseProfile(content);
    }
    content = sanitizeSystemLeak(content);
    content = removeReasoningLeak(content);
    if (enforceStartsFromBase) {
        content = stripPreambleToBaseProfile(content);
    }
    if (analysisMode === "off") {
        content = stripAnalysisSection(content);
    }
    return content.trim();
}
const CHOICES = Object.freeze([
    { value: 'user', title: sxT("jj4Xp912Si2NRD7-31MyWy"), sub: sxT("snbr5iBvybCcJzNlWxMnYj7f") },
    { value: 'char', title: sxT("ZjW4Ba125S2ORDa-31MyWy"), sub: sxT("m3rHqYbgjNayp0_vlKXDqvWEfsI4aWFqD9QKXuLnjEK-jOEKHMiHzyiq") },
    { value: 'npc', title: 'NPC', sub: sxT("Sc-6hWoiL8D7THWegzDfUwh1QVefczrxjBm") },
]);
const targetShort = modes => (isNpcMode(modes) ? sxT("Sp7Jo7hR-B223qPq") : isCharMode(modes) ? sxT("GwYKTUFS6qvQuh-zPVG") : sxT("MSOE3poV95m"));
function openTargetPicker(onDone) {
    const { modes } = getSettings();
    openSheet(sxT("BBKOKjO8"), close => {
        const finish = () => { close(); onDone?.(); };
        const { seg, own } = countPicker(modes, () => notifyTarget(), { unit: sxT("v_uaP4"), label: sxT("S4aoRShSBdI0uy") });
        const done = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("hHkkP4"), on: { click: finish } });
        const many = h('div', { class: 'sx-gd-own' }, h('p', { class: 'sx-note', text: sxT("S4aoRShSBdI0uy") }), seg, own, done);
        many.hidden = !isNpcMode(modes);
        const now = isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user';
        const group = radioGroup(sxT("BBKOKjO8"), CHOICES, now, value => {
            modes.targetMode = value;
            saveSettings();
            notifyTarget();
            many.hidden = value !== 'npc';
            if (value !== 'npc')
                finish();
        });
        return [group.node, many];
    });
}
const { normalizeReferences } = globalThis.SuxiangReferences;
const { relationLabels } = globalThis.SuxiangRelationships;
const ASSISTANT_LIMITS = Object.freeze({ message: 2000, result: 12000, log: 24, logItem: 2400, asked: 60 });
const ASSISTANT_MARK = sxT("GuA1jddPj_G8TJB0OyyN8TbmzK7");
const BASE = ("" + String(ASSISTANT_MARK) + sxT("BXn0yU7CCgbnjrT_zrXcegJHP2Z-mMuEgXs5MtKVTk9eNgDKmQfpIRezHm5cPjlDaMk1D8RXGJZKy5jVqqO7Vnktcuq_VLUpKKwnWohK55a_aUZB3lyP1F_ysoBKxgEafPA4cn_Nsf0DsGg6i0wKo09n3IiVNF_dicLHmOAXWwKl-chXrT0jIO6pZVMmKcwOnfDRTbDM2RIDbfr3C--I0a0mN09bOF9zshUTZ2-umvfYnz4xxLksLBfcP1QWhwYCKXR4Lg0CPr_2Mwmw7PuAEZjuhafgE2KYNWk71G98QJQiKBvQ6ZdTp8Wt9soaOpgBWq3y0KYiU6ZE91jtU3oMX6pFkbiZk9Mr5Cvr37Z3kciPNsl5zdzH8Bzin_REuJ22cEe-3jXjC85Pu3EiUXGBZ6DeZcMy6T_heN1cGkAu93rluf7QTbDPAyAlah24h5HG4C6LPYxn91ePiJ2xkzFTAL40hHgU0zvqKs4PgXc7QHKY1RzR4O8dmpjmCikc8LhxQ2ZPChGiS3-BELaINWcNlru6RnPO-A9vF0qi_bLwz9Iba9GQ2yg7fWFGpUyb3vG6XzoECaRoCxUhavtJdq0dWqoDGVumhvxDDqRd9TWiXYVi7wQhP-jNehLiOJbnOQ8YQSuYa1eP7vU0Wwkekgr-Xa-dUcI_Q-aOLX5L7kAu-jQeNe_b8ZVF-HM3x_FofCE08F2ZJ_XvHPzBXbyPRF9dHJRKTInjQ4MyWX3Tlj35ox1pO4IkBdyYsLDb-9Y8D3aal5RH0r7VP7S6ciWLykilq4iyTZ_mJXdX8UKivNu-mHeWNu8bGUE4Cgn-fPflWZ1h36snf4SofZgXLXekM0acaUArP0GG2s7uLuvjp-My4lxdAvZ1PMUr2ZDoI30-11cxuuH3D0ugDnzC74lcd35vBTj-x5taaJSiRvy_xMPqij1ktIXSSyxCHIUZ5134_tSR9qo0a7uPCvbRkdcyzoYfRdfWEZFhhQR4hIo6JpYZUvmb1XUcr0zJsYbpfib4FBjy1hmVSt8ztHHd4ILypyhLwb5PN7-O5JKXv6StfOLUM0U5am9E8iGRxpiFGiPL6d_TU0YKbDru9sCkLD11xycnkIUNQHiclbnRUxzTjfMN5YlJ0CGXHAcz0r6FyYtEaF0zR_WNoy7pvVDYXvzDNys9Hz6_fTrtP1U43kRrHTpITAbkKa_nIXxJ7CF6yojIylF-Uk0Hcf11chP6gI725xCGUNI5SZ2USMSRHIdlYL1mLS9oF4S3oblujOQpzx8TOdlD4wK1zRzWT4ssw8GMmsJpGMSGyUBG_7MISa11wvVAEltVeQPX-uKG2e_pdsx3VI1hN1zie4bM2jYaOzADVsgB1_gislinbzzlQ2Wpnl2x75Aex-qBZqgzuMNRJs6j7lizuEEfgl6huLokdne7G8KIs7DBRgQ9lTZcAMU5wMkSoSMY4-4Y8PBRSw"));
const TARGETS = new Set(["user", "char", "npc"]);
const targetOf = (value) => (TARGETS.has(value) ? value : "");
const CHAR_NOTE = (sxT("0j_gnxJOfxfF-o1rTMK3d8Q1rd_GxVcGpOpEE8qWeBfljikv_4qlO1kt35NcJuuKBiJUUGYQt2643V-hj5hJaSdE9bY_aaFV1w6CL3lxFuFawJTWakcs194mur9dYwxAw9ZjA5QPAT1r3hA5JjaAs4xVbyXFpamzhuLLG9IYR-jy1G34E_QJAOl-V2iTQkREf67JYV9ptPjLUuFkXyQDXDUpWsoRmG7KG-g9eHiDVuJf9JaOwXSxUX983lnredvZGG2akkN4kMEmUk1-XmW8iA7tdlrmKNUhWkoJvtU7RDe1-XCGcPGjZchsdpToJwPkXFn0cEffdH7aD7wOz8ovSpODsYx4u6tvc9YHkq12-rwmyn62TodISDaGpRy8V3Z5HE_aQalf_90okh3j3aNB455n017I-vA8KKI9IbAC8GHRHgp9Aev"));
const NPC_NOTE = (sxT("9fGVqRUuWUr2gZeyrojBneE4q4ECCr74WziRgjUgAVYFQojdl4L3HYnfXLmIE-l5p2ntLaIkX_KAUcy-FHfnbFtuiimH2YzktEe88nz4xennOsBPpXubigJCm8STD4AVUXhSLvcYofuih655XxQP3HD4nshyz096FBnOuFCpZwkChqBorM036JHu46-LbDQFyn-J24EIoO4Tv2Q_0gFmGAXXN6Z9RPqUZN_srDUlxRGou4O7uh7opSK0zUDRN2mJAt8y85Lsq-jNTQs4OO6ixil-m9IoWZcpgFBtv8biIwhuBfTy7a5dkpytOnLRwM_IqAXvOy"));
function forTarget(text, target) {
    if (target !== "char")
        return text;
    return text.replaceAll(sxT("na9C1hqZBCUl7IIcRlcmO4"), sxT("p3v_GBE4E_gGHe0-hIsAmCbKWQoiRp-ge4Gh-oNbanbslXQmFGv")).replaceAll(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("EY4rfWGzL4G1EiXJbPJ2T_Xk"))
        .replace(new RegExp(sxT("3d2FNttOICtSo1S6Xq6QVBnyH6sAWbSTvPyCddBL0otExpJL"), "g"), sxT("1VeBnS257TQ")).replace(/ ?\{\{user\}\} ?/g, sxT("1VeBnS257TQ"));
}
const targetNote = (target) => (target === "char" ? CHAR_NOTE : target === "npc" ? NPC_NOTE : "");
const DIGEST_RULES = (sxT("vylgFxdS7ZoPLW1370v35fC8IDTdCCGcoJ_e_tpvgSJKYAAdppyfyWAsfPAP2Pl-VVIiw-vGtQBneH5lJ1SEiW-eJdc32aQfKPkDpgHLp0Dn7PcyGZIRzhKBx7jB3vlC1SlOl9fgHxAKFZADrnLJtA2_qeFouyN82FUsgg69r8jKmhr41eVGXFeSlj-R-l1dA3TheFls9NRhK9IztSnUeaz4hOK9pjBrw2zuUBseZkkTe5W7ZCWiR1AKgBWTV_TJhtb1RPdRBI4Uh9YZMUxSzvq2tIlJ08D_FfJHsUf3u8BlMBSkGXDEjJamNL3_9ohfvoZJldEXuoaYeh4jReXbeilWMiyaxkUoKlg38Jyb1594o6VmxJJzcVt1ABPq09wPSvQLM2Pa1-ic-8dXONQLseZD-vC6XxwuvX7PVSYpZ7cvMXI0U1SDSFUNM9AclHQXjFV7JorysrvbS1aRDTCybep9MsHth4ZV809LwDabkslZSyUV8jagCctysB2ESF3IsuSRMPeGwurD8RWdn9FgLrgb2hi0UNyRvg8nzCbDUMIta53TZNEhLXKRmvFhCQkYr2-cpvba5KeFmtv-TkQQ-mn83iKCEAgVwgwG9yvQeCf_kGj82BwD7TqbqOU8HiAF0Hd7UXhyZSr2l0JyWSRgpoL6hjQtZxgafmAc6wss35aedBiB4wr-ylZQDutDpjXD7hVHQrbhlqpv2s13Mir-CbraIH2g2mIrU_JEmBQo9QLDzHkJ45cEy7DB3Ih0ZYa0snBW6zmhDuBXwOW8CPuPI-s0tiHnKi4-OhVTtU_1Tn5z5SLo1lLL8Da0RszsppfiB5DDGYZyLCKcJn9CaaYWMQH8BX43T4"));
const QUESTION_RULES = (sxT("rPmkFwrL9lbhvCZTgz7wiz6WJVicX8zut5IAvAjjjDFFKf3iTNTL5cYQhlqyI1QQvy1LLRlixqC3OLAgXQxv25qec5kBm8jroIeADD82Q_702d4B1P1JnKwl5oKD6wLyu8FnxFcWw3AnV11TQVuJzBYZk1YPnTrf-NtKVpKPmYz9yzmDlHFs5a2_Zf8I2p28CqexPJR9xc1sH3iQsDBEKrn_j2vhpyqJ18ciC5yVY0QhUkc04o8S735IYR8btvAqyyZZK7xY5H_hE4c7oDp4TBFgLHzftxncciLbQjXnBhbw-18MhCBmZtQYs969PeqaC5vvW-CYH2Zt8maK219grwxWPR_BtV3UKarTRTWNCTgZppp0CUVqAWqoFEg_mzdutfuA8aHGTfb2mJ-SZwGumYeNkPylP-GpEfDOoHZu9GnZDR2lrjwBQwO0OF8quC1jfwtTpBZCaUuFqR-nxOASqhx03fNYthxJsNmy3dtMjJa525QNPz49PjbO7BR11ChlXHS8zW4jnIdB0WvhJ-hmgqmn_QKoxZQk4tUPUamxOAOfBEkR2ACKtGOeVqg2ibeM-1poTGZ1fhl4K_32-A_Ht7PrVH9YgcBK5rSXBx6RW2mxPagMD9lQgdXongq-Sc9fih-Tb21eetjQGBYuJNX4bt1tIZdi3eXD0AlOnWAK6I-bmK7U7330aqD9V8OoAemuO5P49orgdyfrx-0wk5xcxyK1"));
const QUIZ_TASK = (sxT("CxYvQdSo_MWohZc1fZGMrLub2nYFsDQ8ICosgYL2srrNNaazyxBtxHKc8PpXR3whvetEEkFizrR0ehp_NROlKEn5rF5FSSBYFqosFLUKiDAxTXNI1zoKp31pB6cIBiISxCjhnNcQ09nfdKuq-uqqLv2OZlIJY3rPeMO7K55H1DDJoTuAkHLsBk4IaewUiPM-Bp4WMihk6uTU9cIhbuzwylQ_Bo-EsglikBBPblhul5oM89VnT9MF6OEk-jQ0LQQIrpOrdA2ft05cEqcVa-tjkktU_Ez6BePlT32z5ziiHrmX42MJKzwEmWvHAVjVdYdgpM3iX2NfLLckxi9plVPO5qtoJZtk1s_W6Si0LdmwiZu8C0e4ZxH8O-AJ3koPtHGFfuWZ8LVf1F0xFXiZOVGVU9HCR_tH3beAK0-bgMtvt2FH1Om1vJbxNmtvO3Q73h1f4bPK2qJ4d-BNaxKEOpMMFbjNXYyt8BUEON38IFg-Fwj3hHxmo_uwQzqkLq1pHBFRVrEyYRz9a-NHeuoM46LtA4oWOOP4t3OBqImzjEZRI7dgEQgtxNVdvmZForgyQ1PHm7dVNdjpmHXdKo4tJlc8u9bJd1qnuxWINR04-xG8JzI9D8LdlVg7sbA_CeD-JYCMOQK-BExK7VLvoKddReg1Y_zEfauV8SFowZIgkXS3i6_xydP3T4cf4-UONMar63vQEG_gGvXllhbA-7HQcyN9Q7zHAQM_zJgQeoef3MO6KerT0Y3YESDVGtbLJ1RNfQ-kw6UUR8RwGIlXTWrI0yqNaN4y9cyUAF6lYp6yZK8OJXPwvUwoTzFDJY4MSCfM9mi0VfwE2kpydkZ1MMmNpMCEFXSrXvb74ZEgt_QFhy1z9nLfiQIcn-_OuaQot_qCuEDKTHAzQGVvLdB8-uGlBDAa2UiMSI_6RQz1dX2Zsp3j_J0z4Zmwr4NQqyJJ7Y0aNRNNJmo-YMG5bMRv8UpgPRo4raMDTTAln5fOSPiQ51GqMxAYR-TUqO1RmtHyivfViN8tU1X5UgE2webB2Tv3Lg7EXC2RJ2FoK6U6HtiMnQ4amTfA_fgZQzq381NjrwgHThvAp6wH1Pb4XkIQFgHA77JHKviJNmjuLMlpidvuZFAyMYh6-DLceVQWF6BrYADHEkiag2DlYHdmRNvHwM4AvK0hi4RwcCBIytLZrSFr1S7bIKCOL_Y-7B-vTedAgCFdW9_zEHTwKf_uYLIQ-9oP1OPQA4TdvRCbNpuzBatipCdt2E_hqOmNWXywqwoUwAqQePpYLx5dRr_Yh1XHwUVy6_Uco2IRJ5pBTFENQ0PAozZWQNnxuhDfTxn5AL2QIer7baVmg5CeHDnlLEAlvEUIXhCmgq4mAdEW087Nxh94-HPnCCFeykDvTM8PPFguA3E9TQEFqzO6fAJzsBJ7B6_DdkVM5BTlU_0rBNJfT5WO0K2CDXFYG_-1De31X8inOHSD3-kegLW7XFFmRL0WMUqwh-RRA19AkIMoQgXOUyqLVsvyw9I9knA7pfiARzTZBM9FruCYTuB8oLo4gsyR3l2M_pNz4Yxi9IXfZdd5cQiZ_LtISMi7vErG7cBKWAdQ0ekX_DrsAaXQwHICsnj4x83kRgIFDYTFG7J0iQMvza6OGalFJrMFVohyxo3owzI5fJfOKZ-7jKa") + String(QUESTION_RULES) + sxT("C-SORDjCXepEKCc2CJzxpZx3yE9aZofIcAM3o2JAckpgKS7fPEnS0dOcKx9JfaSIXUysV_2jeFiSsSEcVpNh1zI2QmWnhVV6XvcaeCB8BrecGcEDFN0tKcbtEfbwIitRUY4xde7Bi86jgjvw_aAcNoVeZEVgbtH2xdVWAlpv4njf4oQoaVxynt8Y_ut3GxcDGiciTPQ_rAj8Tn0bbtqsQ_Xh_2rffn_dD_4NWx3-JUo9vNtGVcruoZT2OeO40r9eSNbU0tzU1tnhwSry1MvbesIH11U40OF3tUZfLLlx_erusZd_MjZmITJmoAPXK3K6M-jN7NLjY0ut0CtQziLF7XKszArgURkns7acnrdo-xxJzJePdA2DY4DkfIPGaEGGzNAbHBzCw0M8pRVDxBMIdV_Ipz0ZIHTQflGooUf5HKpcnzk5Wz_u4iIOYBmqV0Z4QDfQSXTlAp38ZhJlqVwuLn--9UBHTYPMlnr6lZ6UeRcwp972eZgknGnoO5ec1xdf59HPI48sPp1wV-ajPD-rKIz1k2rMtBWTOdwG3bMgH9GozO1whaRfz7gXjHVEl5dGu_qpsOE8Drq9PWCeTLcoKgv_dbqHejlnhHXCMSuzpraK-QbcAjV7q6uxAnT-beNP4__ibHiz4kzGGwHLXmJq9IrNGkq7KLLiR8eqBJVyBimT_s0Iuga65hovENj34VNoZOOa3o1BKWgWDlwIoPMK5XQU1ukxKOmGs_4R86Zj3rNWaXZDXweBnSezBLh9gN1rhXFkdLz7zgaEn5XBjhGi1XdAkujP5vmxZAOmWuJz_xB-_wPrC0DvRa9QYoxCSUEFv1RzZ5FVAmYAllEmIVjokf7sLl2O1malM3E7OCgY"));
const SWAP_TASK = (sxT("B-ErTY4P7ICm--QIkkWwbE3LJLdsk_t8af2odCjKzN3kejPOQ7iCBVOYx6JTWtb-3KEAPFSFq4d9M6zgIleZtcWscdS6aVcJQ8Pbf9Rw4ovJq9Ur0OWx9919QjqIjbQR4g__9znUtGTyO2SR6N6wbXx6xIoE7daxV7WvWAdHgXLfAyYBx49jkSzdkiygkARgz99uBpAdFxBhEAk92zMaaLacyjI1J7udZwLXjQKP-hpbYGG0u3DxHWM94YwtIfAz") + String(QUESTION_RULES) + sxT("nptK4hFw13CvT6sYWB9vA_pHk28Lj1doKNp7kkNk-3zdETltUAQWb48skEfxKKTGE3BWZydRMfRhKGTbv2dNUv711yzgMnfn7RQHJnrlOmT8GAFhEGV1rIYxpQ5JtRhR9zR1gWmoc0TQghbvU9edWrC_XFPQGiboD3OUdhynQfI1YDWKn5BGC01ihEgPadv82yaNYlj6JW4vStSF30UeyegwiRgYxR82qz0FnrYJ90y"));
function chatTask(target = "") {
    const special = Object.entries(SPECIAL_WORLDS).filter(([, spec]) => spec.roles.length)
        .map(([type, spec]) => ("" + String(type) + sxT("T67") + String(spec.label) + sxT("zTpD1LwzZe2LRDI-IXMMWy") + String(spec.roles.map(([key, label]) => `${key}=${label}`).join(sxT("4qk"))) + sxT("tWSsd18z5i2wRV4-KxML7I") + String(spec.traitLabel))).join(sxT("4Kk"));
    const relations = Object.entries(relationLabels).filter(([key]) => key !== "custom").map(([key, label]) => `${key}=${label}`).join(sxT("4qk"));
    return (sxT("sX426K9SFwV1vRsDPeZ9Ix_0FclbJ0yrZPPXC-HxYsGtM6WBu_7MerM_R74DMhwARRFchhVi7glE296mcMs76-patxlsv7ZLajihSK4E93koM_TNE90o4JSUzaqktSDqe1mqc8tdXsp54ByPpfrezB0kSn7vi51MtdTnp7JZ-2LQZuWyViBRTxHyFNImfg20N4dpgCGjj8sft_W20Ti2La5R-OPn_qVFSGJmLMFBGAEYlPridLOlWXh1JSt9PIi0Flv1cGQXFW9KzkKpZZjSz6k5I5wHZrg2OzyQCkkkme4mLbpkz6jQkHIGUXiJXgOjwN5SHn2eICORR5EDYFeAyYA8DNCrTMHMU5WwQ1MQho59p04vqbwSp5zPUK-tQpevh2GIAFtEb34GLK08gF3B5CEU4K11QwWH70VNmGxNebL-KrISV2KAoihYjJpAkpIOM1LO7Bgzxtf4YRYmwbmdcgiM67-cjkqGCkDAgo73PC714g-DYarP-562rtChPMZ8zyKYNBUQ-QOE8BWMTKZtZcj7vr5jREmcVd8G6T27NJn9ceMrNJ6xR5_6Ms3itRdnXMGyrH4uH2wwHPibqA3WkmWvDhI2RD88iYrKvhAJQ3P1iidZN8KWhAfk2JQWFkhQLJQ7oi_JPq7GYeQnvFotUGPC9R3LPKb_BIspp0PPKQ1w4NsvzAOmaz295MITAV6cNKCH9kRY1PnW-9KgvZ87edduKWNOG-DLrBQnyeyY4BedFW8UDAwK0CDaiopH4xQ9XP1hSldw64zmjNqc8lVzDZMjO4zIn2G1Akj77uq1BYooN4SdWDq6ynZczLPRJMJcYnsn0lJC7kJLiVtZSyRvV-86V4BQm468ztkKRtRdktag5tjlfSfMu3Q0o30zRfBANytAW6vjfH9X-okj-uok_pD0fESI2-4-6KmGyRTyDpzviwwaHU-A_WMcMAEyTaVqAzbdI32fxMYpUu98_Qo-R41bQvagFObwozoU3k2hviNZ_c0Ui968nJqbulTUJMoeY2XVtQ-KEGqlLQRtWO5oP5Dq1wRqfzglJNWxzCO7me4_LLumf4J_tBmfi3N0CHtSgpLEvsMQfcEg8aK_eTex8LwlJAgjJ8mzFPowZIIY94JG1nMv6VdjV2nFAU_6Q4") + String(target ? sxT("1KFxo8j_DrZbLUKnv1fBY_kyMoHqRjHyxoGwgl7TbeiHUV6ILGtXXZDmuR07MR50EiXjHrKrwi-_pbDO7C65dcs-f3dSPTacfN07Zucn0-wgd_pp31I1S1UiUj1WvYx0DCdK7yDxmGF_-kDFGzrkAIM9ftZHCIK040GIeOHd1ktYY1soQeF0_-aD4-CoyV4IMJpxSRBntj1b14uv4tMpvk6ohCphdUELhgx0C_L5hI0Ui9JdzPlxuhr7lEaMvMAaSJjBgVKLU9E4MDCy-Mmzjo5kUHq3eigU") : "") + sxT("WpSrjSl-6wsPGcLN4D86V3FXJPFTvT61RVjXR-seGRmaMJVo5--KyIHCN4cY5fvQrYlSyZ6NkFk59-pyuS0T5gcmHCZC0_0phAN2bp2mYjSgKOG-j8LdKLIf3IYuglIn7CrgZ_wqlgYVJbyy_pbnWwLqA9tAwv3iYHmWFPj2ozKq6bPq5uySE-Co8HuNCrnzmCoGG-_Fa4IO0zXqJv9tL8BCD4Qjs1rgb7lS3JYDJzJ1jk4lzJ_7ZMUTcaf1Zf7coVDTgVgKCYARqlEeShmk1JUPRWN-s1i5Irw2h2HVkNWdMP-snwHPausFDf1Jiikfcf1SyWlKtHJsJZtRGeBlbdvfrDW1tGepC-ILL8Iw2J0UnyHNGZwExs_OhgIneE9AZAYwquDu_n-U1MJsAIq2csgpebgdo-9LoH7Nhw4sHGfXsuGbXC8iKpJiDJpZpKbPzZ0xDjKGCdZP9tZAYbrcxZdD00sxUGvkPI4GbezwOp1g_LmTcT-02cfHWcrq0bG8FbDfPI9bVNkhYL5sYfGqChi-rj2FdMSjbAaiDXyECoMRzlMXEInoF6NdiLclxEY5cUpWgnYgqwPm2rOE6J3-65feuuslvCvk40CwbfPLTze8NXc7FTqtjAEgldUNiN_qoCz7hPJNlMJaMmmRYRz-aEzXTWpeeBi4JuQANPN5dfYpiKXJ8iefrXNJRChbMPCWTZTuOghBYkNtfz_UuFiZRe-NORT5ax6DhP7VI_G7GaLP-HSXXOPIWvETDDby21jpfHMQcjfRJDSm-leYLquPZWxJJLfMXlQzM2nBgcP2INh9QYzDTRI8aQVTXFydPiPqRo5-AIIJrr2YM8lUPWrwxOEWTc4K1-5MEhuJOelbdxf8jzF9HBvjYFwhWvI7DSN_EFS4yiW_bahev7DA15ClIJVsfdpISfPMeeybyUZptrPHRVIMroxgl8pbcZechXAHu72XSVcTSJoTbIwH0w6ADq2MyEPWG06i7tgeQZNZfjcVhs5OlgZPI1UgsjGaqKtvKtqXSBdnNfy-OKobU-NXNLRCD48TKA9v55w1JPbKe-pJfFd4S59hsmxFFCiRjO0sM2y8LJwJDKMp5v_sHF2uviRMKkptomtB_jBiu46B5NejHz2ViWLbu2TRwo7WGn8lvS49-kv815vPPWgQtKP2gADSzEYlm6Et3QFyRTsA0EKXAYAMUIIPpK_jMfHhvrZqb0H1ye4Qk7amRYjUdmMpQDXhLAbRNLIozFtmtkl2BZJDmxKMjq0NB87Eq9nFs5vJagDt3stiCURYZbxzLazpKjjgvE8Fi7N1Ex80_H3cHx4i7hQN2aygNlHntpH8nwYCb9lAgEbxQPPXkoppRFlxmxwl2HschGbIRN_Z2h8Y5jwtaBwJkVhaIuHxhpE_V3wGVLGT2sVHtd8S1kjHW7mMCWqx2QPjkS6Sgs-0g8bLD3lmMELX9dd7MevMxEmIS2OXRp7SflsprMmyEd7lzagQlENtBTbKoW9-hoPfry4UfhPbKqEg6ZBwOxW5pNN087kdgMbMh3_2BH5AV0A0r22_w6dwJTLA4gGx5XKOFNmP24uHMzVS4cnDrR6fWNNVur7I7P5yyubVEuAGMsslOcfeYFcVUrJLu4jTBAhUHUWdMOBbI3FZGHwdUzn8LDSEZI_8J_ZtdBiMad2DcB7qqmDmmBvTxpIZQ6sWJ9A_QU2Qly8FGCnETgk1QdUb8ZembfkyDn2ghxwDokCcnxV_1sgjhoRAgL2O6IHqWxtyElFCLeq7VdSP2DWK5ytsEl26wvd5PKyK325noDgQ3so9ePUfEvfncYUsnFILyGCAw5lnoCgGqJWnbYAVgk1o86u_eeJJnOSKAMpR76uqKCDNTZVjBcLNxcxnGefPaUjH3ms4hDwyBGDuYuo1Zn7acrb2d7WZugdfBch0x_WhyLFy-speNostUClXaKHZlvs_DU2Fr84qFW2cLT2OYHW52ZqPqiymUpfXSwe5tGCMuKRpGm9ydAFe2s26JDHTR8HZj-PIYtDRtluuS0XajWVe-uXbIlN8bflnbc91Vu_1a5yQmjkC-RFsZdVFUBUVuzppobbPWK4tM4e1jOccmVuDN1FcY8n5--6J2IlhRuQEidtQ3h2m6Z3QXjaxi_op4vNuWdWgw4wvHZ9QVyI3-6V05Xr3FGKKGXkGNnRaOOtB7peFBAX_vJrJn9UJa4mBlId7YivV4GVRcBs1jwynPfRfxX3f4WIsg01KYhmSgJ6MqVSOSDvIWYh9PJGbtg7pAoyjGptRtgA01CReR2cS9oxjHH_EiYInabS0P5jDWi0QhlffRGWAuGfQUZ7B06wTRznAb0DHVwgfcGliBN1X0m9nX1oJ9dD2B6-2WvwPoiJy1Sql1kduLUwY_tuDAy7SGymUeBX-Y57uGxx47-1hrbkKyloHQXYx9FwIg3fO8K0lXnZFCznPFitnCiMAUzB5SeyGbqS4MFNrLoUo1mo3nwBA5fw3m8q67ouZB222ctgWSKX4njBJGG4zN3fIIIjzNNPQAFBMrPkt6V1lz0GFWQAw58TVpo_9CVrgs_MvYK_JmS_JgOjQ5bA3uHwSHhLZ5uwbUkpeWdxhSfgHv8-5LNYmjJ9C_aXlTTEyhEpfNehgLzEghXNPYA9ibYsP-UHkzswytZgAI7XEgQnkx-fFCtWGyL7RauNihQVIXbneNZs-6WjTegz-t2JwZ2JpRIrRxs0uxnRiCzQu5NYUv02s7ejdR8nCNE7-3aghx9EcSK6vSmjwZ5ZC5GOPO2AOHbosKb3WliUzGQTsopo2wzvjsdS2yjQDrOhG5GLe7mvG9GSfZvGqZDLQ-oTobPBS46WMl0zmzBK8CzRke3NwG8yKaqUFosZHOHG2Y_duPGPoeWkJeXTwA-PvEEzhiN7VSRHOKxlpdh8EBglX-RVuB24Y3QJfVpqu21zrQXbfNCsuP7GuY2HOnm_Z8J418fbNaw6QCQuDSfha3ta8uwWpsOZYPHufroKMxwIJhzA6UmdkaR4INUcR1cSPQS7dLFCwrX61a8_sF3l2FDptm8QMf16pazUzOj9k0PUrTj3WBpYpY1rARL22S1kAbfmYoMOA9sfn_YXNw8cZcD_m1hw9N5te0QneaJcZ8qonFhMKGyWhohmE6vt-_-WxnwNrSuxI7Bq608lSXVnxyynOq8zIoiL1yU9uol1zH-I5Js47ngRJsgDmptVo5WNxqGg80Nv679ZYpMJdF-_tCL-13Dq3PDEZ70SmzShtp791yCzCXqvHo6aZZggIIxMLzibQM6Lni2i35pzv4C7dheH0sUHuztSxC-9yLnTC8ItlHudJ6-mLkbvVEihMYIpaD2foztzw36p3gV4") + String(special) + sxT("Vh0tZI-WVhxffuP_jzSv_JJIzLWaumjfCG2NvY8_UdX7GDpLyRp-DrWFz-WBJFd_BbK9WgSVUTd0fEwHiKK8llwnVUAKwCWZdGZm1VGFwTLrAl4CnxySTwCPOE1T1Xs6ahxwgrc_Ws34GPfgrVlKRGtfbQ1qIEpQACd4VYj3jGq3sRodyFiebvg4j7CrbWzRWMsrP55pc86RSMLeMR0lj8tVnGaj23JQ8CcNAcnTPtVGRfmhKjHi8KvrjigSI7e1uHsbbmdns3VHEerqadO9faPRNd8snX1xfxFiau6uKI4FbA_Lc-lQtQOQMt8WAmVyc66g6jrseUmOW1OhFALOwVq9orlTBLp991FSMh2hQeVn1-xh7-EUTdr_UtQyYhApXxoqwpRZR_ehGGrfT2Kaw5ZTnPeSJlcNtLJ2icp4Yemr-zuMY6PGgfQESa4PIeAD3_jvO8H5BBPJj7g50h_VZ7xMo5hJUtYVWwRAUjzI2qcZSSSIx1QLN0dCqGzg2pqF-RAoqtDv1IIucRAKsqLkf9CrZ-N1zmwx_-nIMMycm6PjzvOc-NC83Rz3c1iNl0PaBeZyG9-283D42pFT1067TqBYRr6cKDRDaL8") + String(relations) + sxT("T5KBk4YFYLQRi0yYM59mEforir7F6NQA6_i_V-vCpuTazqT9veiwe8r8RmJYDHTeX9VjyzWiOEaBPbPzboUHUcy6cibhaJPOR5wD7BrLI6M6OEWlDONxIz7VI8uFcjWKO9v") + String(target ? (sxT("T9jz9AJF7q5J16TsRUIxHUaBHWBkcBAKj3qA2BuvPcOvh35LrT0vBPM614lqzxbWdY_S3j7C4mcDIfMNjkiGdW5OmmFCrJXo05Dfuic9mzM_kn2WT7xXpsp4lbb7BZPiZ8qHwHB4K0a6CGFnsxUaCTGXqHZ5o1Dx9pou12cjBLn5gd3-67EkUD-xchbnS84aKsuWgr8US6VznP4WUoWhrF4W") + String(NPC_COUNT_RANGE.min) + sxT("lE7") + String(NPC_COUNT_RANGE.max) + sxT("f-LrbXStkNPhOj6h7EqP3Qsa5ubS7-JZbsKqFGiItp68ORpHruWMmsdN3RuMnhlX9uuX3xtmHnWghnuLaaDc9WvDdKs0LWb7lQub8gviVuXVtRoROnGEOmUndy0pN4aiWt7CI7mlHyGJSFFJERW5e9AQ")) : "") + sxT("qii18Us2eVLwYUEiJlGmfZmuI0ryZnv4szjkTAIE7NKqfp8bKzEHPN3xqcMGkFfAURCx02FIwJVwRiTC-5xX5kEGbrPYCjv7RG3N7wgMo3ljhcgCNngrb1pD7uLHWx8jsvyI-ZB0x2fJp4BO4GozJUUN3B7R-StEmSW-A64YudcgersVLiCwYpowyfxsrRlroESUzuV6vAOTidP4t0SxH0bDayJZ5k9Geqas9XOWsA56baUCWwctlM3RPkcCkHhVWWNWThjN-AA1tpQENX4BGYi6xL36c7Keq6W76q_dsE2EHKWpt8L7sOWMkmIkJhWHkFkhx0P1JM1SdHtrEPXmiDOZLccQF_wOAVcw0jyOdlaFO5gnWtPza1JXtPsbcD4a0LV7_-jWVmtPpgjk0b7IzTF3PXEjBloKbvgY1jBWScM6ePc7oJVGW8xxaV8XhwJfZ7I4hLkJo2Qn-8FnHX-A0Jpv5ODKU_y_g_r27v_NTjaa_vyjGbpMvd_QXeBe0-2VcKIZXWYtYioFA88a63pp02cPXKT7NHTeb4iYG2QnC_sEbJUUPq0Ath3HyR9dv8IkwVZXNeWlZPDaPd6Z3KPkZRwqtJtLdvBpUtr4C9-tSGK3oxa_ocNvBSTr7emesNdZbWndCy-9db4olETxqt3s-HdReubXUD_YmWSbYOwvGe9W2WkRqiigK2zIy4G3NAS7KqX6NIY0JGt3JI4v9xmwGzABACuuTYskvHmwPmQvDaaK-w11-icIN2dDPBQCgz0y4v6p57eG-mbCBPhf2KIjzOKKkLsfDsHjNoNTCYtosJ5VjdQUCroQMyx9BzuDEsKDgxVTwpfiDrjJHB5cm3xOcvR4J_AmYJCNAp6aMo3ERfd0HVjJ52AyeajlK2hhf8bK16iPDus3_pn2IXKkF8ZcURBkhgSGxjmZr1GAeqvuK1FMDfd9OOHjC7ydLTbZbhqKN3sPccx4rBpfhrJRU-ERGTbnkqH7ELGvXLzTS5Qt8Z7shnfeFsNOUtWWIY_31pIyXYZZNiRYb3a_HddP-Yg8nOBWe2we3oGfE9ZvTDnYdml9WGbEhy1j2gGB6AoaXxLrMnFoaD-pFxfbsH8IvK1fBUGro3uQNYh1ZU6X3M0Pvkgp9niyBYZPcnmD7usf6LQQacFi43G4HRA9M6nkVwcOkVVENi24Ei0N8vsIomAwQzANVxuHx6v0u_Gq9arX1C-Yh2n7HnlmldVMWfaDH8gcyqZVl7zvIr1fVBq0Dhj3-VkgxI8bydLIGdfQUiEm-K3HyNljOYf8JP7p2z4U-JQjUz8JyZRXuda2_odrkEm0LOF8VddWbKltjp84zhdBdG4hSRSmocqPpNcFKqcGhFhx0iogITKYiF1Hm43f95OqvMRjzpuvOyC-H8630wfmNHv-OvUBaHcwuu60MVzptLTc4-4oeUErRg3jvSYcaqvVGAt9qiwuws_DqK2Yl_hqXMtZdAgN3eWfbJqonqETPmoktpVAc65ym7Qpp_sz2G6b6JuRinIWgyK1C7ydKYICdpPXbj7bPSafKn0vUV6gnNKJu4MZQrLUHHOEQopljeVFueNnd_iM7H0uiqLBZxllzvS9-WSMvuPi9_jqsa4yMjIqz3kvGyX6WiBBHBkCTGfC_xlQeY5tX5V1yY0deZmiwAm8Jhf7Tdy6oUuvoaN0rgTLUOpUv2CeFhabcuxez0HDhcyAAQfdXKg8oBhlcBs4szH9nW5J690tTHbevgnM1HMv6EKQQCc2j2jaNdrwFniavfZ1KQ6n7gOCEVlBMKNf6w7moT2uOevsqiM7Fd15w3AgAjGk8v7SxfGbmWttVy-rye1QA98NQoRMFNDLI1zU19-iuAnhP9yO_ynxyFNMQ6VPL6oxCnc7nYkca-xMUl3PoSVrs_ZQeAjXC8cebfMpLojBI4iTnMEF0NHI-98vEoQeIWUSLxFQlQ0ObMI1KiPyY-HG8TRw3s8MByqzDx_XnjvNgIjIL8Cvr1ohLVjjqBrUUA1ikklJVfFlPvHUXOV3IGt8BJtAtALCBI") + String(target ? sxT("rTUEfxF8D5g5P8EbXdxmeefPHN5XjBXZmHm5kRRMYFn7W2_8P83_R3LA83R6uRmmRvxRJGva_6d1D1hYuGvULzbN8ttILjFzbC7_ytlOzZW_hwc4XaQmth35ck6uVVQYvxq66hrxby5USd6fFacVz1LSoWSA8NSqXl1IoCyxyGUZGT_LfkCjdVPJLobC4E9nAfdmfPgXLmutTXrDeo8bTyI0AEob4-oZTFzS5HJthzZKpx5WzQM5Q4fs56LHZajmfbHjPStHnlh1t4") : "") + sxT("eQgY3KTUOWJx4jk9rQDbz8R-tH8wbp4RY1Ml5p1Bsm2pAYgEeWgYS67A6jVLH9zvZ06wbJAO2ZgnUmnEa5Hvcw") + String(PERSONA_WRITE_RULE) + sxT("6-s6SiTG8dWp_855Zi9wjD5ivn5mYQuvKW75RaI_F-LkIzqC5X_xAVLWYNQblbthKw74_1qKQsv_4bMtpRXVXm_mMh-vnqeWlQL1thneE0L_xPZbccv2rY6cAcIJf9of78Vy7FfEYCvlgLO4vfmveSZ_QYgcaOlHHWfr-4YNk4tzkkJD8SQjgERVPKcGEY-poPzCqPNw8MKV4ZH_K_0pZnW8q9Vw4aIF") + String(settingsGuideText()) + sxT("OyCm1hYyw3Q-LzwToCIQ6Yv9Ww3aQqMcuuyR9_AKVdQZ1lbni1MOthklk--sIgSFkmhjVQvaObVLh_SislzDZewSMrNiF6dO9xc3SIxzUpujqw"));
}
function checkUserText(text, label, max = ASSISTANT_LIMITS.message) {
    const clean = String(text ?? "").trim();
    if (clean.length > max)
        throw new Error(("" + String(label) + sxT("ShtitUEXAAL3cgLSwWOZzf_g") + String(max) + sxT("27F9FEH3l_IBqw")));
    if (isPromptExtractionAttempt(clean))
        throw new Error(sxT("aQQ4ZKEmrs5odmvI5fzOTf7Mh-JnkAEy4E3Cxgi6u7gRykmOkugrufXNtz7hM_I773pG0OXCBVCKCI"));
    return clean;
}
function cardBlock(card) {
    const references = normalizeReferences(Array.isArray(card?.references) ? card.references : []);
    if (references.length)
        return { block: { references }, wantsDigest: true };
    if (card?.digest && typeof card.digest === "object")
        return { block: { digest: card.digest }, wantsDigest: false };
    return { block: null, wantsDigest: false };
}
function buildQuizRequest({ references, settings = {}, asked = [], target = "" }) {
    const { block } = cardBlock({ references });
    if (!block)
        throw new Error(sxT("8nVE476Z5dL0MKl2LHDLSVHlhh449Q_U4YMk_97cZeCMeuAImePc2Bo8XQiZL3Ui"));
    const to = targetOf(target);
    if (to === "npc")
        throw new Error(sxT("273yU49dBzVaFlGxRyJohgAfCf2D3lBWL1ksxFpOIYKFzhttQNIZYx6hULCvJOOGmKw"));
    return {
        systemPrompt: BASE + targetNote(to) + DIGEST_RULES + forTarget(QUIZ_TASK, to),
        userPrompt: JSON.stringify({ settings, asked: asked.slice(-ASSISTANT_LIMITS.asked), card: block }),
        maxOutputTokens: 16000
    };
}
function buildSwapRequest({ digest, settings = {}, quiz = [], replace, target = "" }) {
    if (!digest || !String(replace || "").trim())
        throw new Error(sxT("gYVZVNFuuuNhpQqJciXZO4"));
    const to = targetOf(target);
    return {
        systemPrompt: BASE + targetNote(to) + forTarget(SWAP_TASK, to),
        userPrompt: JSON.stringify({ settings, card: { digest }, quiz, replace: String(replace) }),
        maxOutputTokens: 3000
    };
}
function buildChatRequest({ card, settings = {}, symbol = "", relations = [], result = "", handsOff = false, log = [], user, wants = "", target = "", count = 0 }) {
    const said = checkUserText(user, sxT("uXtFSGRc"), wants === "plan" ? ASSISTANT_LIMITS.message * 3 : ASSISTANT_LIMITS.message);
    if (!said)
        throw new Error(sxT("1ERItq5KH0BIzpNXhmG"));
    const { block, wantsDigest } = cardBlock(card);
    const fresh = wants === "plan";
    const body = fresh ? "" : String(result || "");
    const to = targetOf(target);
    return {
        systemPrompt: BASE + targetNote(to) + (wantsDigest ? DIGEST_RULES : "") + forTarget(chatTask(to), to),
        userPrompt: JSON.stringify({
            card: block,
            settings,
            ...(to ? { target: { now: to, ...(to === "npc" ? { count: normalizeNpcCount(count) } : {}) } } : {}),
            symbol: fresh ? "" : String(symbol || "").slice(0, 4000),
            relations,
            result: body.length > ASSISTANT_LIMITS.result ? ("" + String(body.slice(0, ASSISTANT_LIMITS.result)) + sxT("onD4DiVMqa76lWB3erwjIT4c2GZRJdfA82U7by")) : body,
            handsOff: handsOff === true,
            log: log.slice(-ASSISTANT_LIMITS.log).map((item) => ({ who: item.who, text: String(item.text || "").slice(0, ASSISTANT_LIMITS.logItem) })),
            ...(wants === "plan" ? { wants: "plan" } : {}),
            user: said
        }),
        maxOutputTokens: wantsDigest ? 8000 : 6000,
        wantsDigest
    };
}
function formatQuizAnswers(quiz, answers = {}, preference = "") {
    const lines = [sxT("8-oQ6m-yw-mfKFZRsyFo9pbtZa0F_4")];
    let answered = 0;
    quiz.chapters.forEach((chapter, c) => {
        const rows = [];
        chapter.questions.forEach((question, q) => {
            const answer = answers[`${c}-${q}`];
            if (!answer)
                return;
            const own = String(answer.own || "").trim().slice(0, 200);
            const picks = (answer.picks || []).map((label) => {
                const option = question.options.find((item) => item.label === label);
                return option ? (option.hint ? ("" + String(option.label) + sxT("T67") + String(option.hint) + sxT("Tz7")) : option.label) : "";
            }).filter(Boolean);
            const said = own ? (sxT("4fHTfihSlfUL2I") + String(own)) : picks.length ? picks.join(sxT("4qk")) : answer.free ? sxT("gP7ETw") : "";
            if (!said)
                return;
            answered += 1;
            rows.push(`- ${question.text} → ${said}`);
        });
        if (rows.length)
            lines.push((sxT("7Ok") + String(chapter.title) + sxT("7qk")), ...rows);
    });
    const extra = String(preference || "").trim().slice(0, 600);
    if (extra)
        lines.push((sxT("AJTEh_ejqlnhp7I_") + String(extra)));
    if (!answered && !extra)
        throw new Error(sxT("TD7e7DWGhl9QD1dp6DZlXNFMSBK8OSBZqXObZ8rSLB5D2WsFE2WisDY5"));
    return { text: lines.join("\n"), answered };
}
const pack = (request, parse) => ({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, parse });
function quizRequest(input) {
    return pack(buildQuizRequest(input), parseQuiz);
}
function swapRequest(input) {
    return pack(buildSwapRequest(input), parseSwap);
}
function chatRequest(input, people = []) {
    const request = buildChatRequest(input);
    return { ...pack(request, raw => parseChat(raw, { people, wants: input.wants || '' })), wantsDigest: request.wantsDigest };
}
const INSIDE = new Set(['symbol', 'modes', 'special', 'relation', 'target']);
const clone = value => JSON.parse(JSON.stringify(value));
const SIDE_TEXT = new Set(['customWorld', 'customGender', 'customLength']);
const nameOf = (key, modes) => (key === 'momaMode' ? momaLabel(modes) : settingLabel(key));
function isInside(action) {
    return INSIDE.has(action?.do);
}
function composeSymbol(action) {
    return [action.text, ...(action.notes || [])].join('\n').slice(0, MAX_INPUT_CHARS);
}
function applySymbol(action) {
    const settings = getSettings();
    const key = symbolKey(settings.modes);
    const before = String(settings[key] || '');
    const next = composeSymbol(action);
    if (next === before)
        return null;
    settings[key] = next;
    const extra = action.notes?.length ? (sxT("HaNdpVla") + String(action.notes.length) + sxT("z-lrMRd_t57")) : '';
    return { label: ("" + String(key === 'npcSymbol' ? sxT("svpO8vsBlyMiPqtwq1kF9pz0l70W_4") : sxT("IKzBFxBhW_7qqw")) + sxT("sE7") + String(action.text) + String(extra)), undo: { kind: 'symbol', key, value: before } };
}
function applyModes(action, card) {
    const { modes } = getSettings();
    const set = { ...action.set };
    if (set.worldMode === 'reference' && !card.available)
        delete set.worldMode;
    const health = set.healthMode || modes.healthMode;
    if (health !== 'tragic') {
        if (modes.traumaMode === 'on')
            set.traumaMode = 'off';
        else
            delete set.traumaMode;
    }
    const before = {};
    const said = [];
    for (const [key, value] of Object.entries(set)) {
        if (modes[key] === value)
            continue;
        before[key] = modes[key];
        modes[key] = value;
        if (!SIDE_TEXT.has(key))
            said.push(`${nameOf(key, modes)}→${key === 'outputLengthMode' && value === 'custom' ? (sxT("FJ0uaI") + String(set.customLength) + sxT("v_cnTw")) : settingOptionLabel(key, value)}`);
    }
    if (!Object.keys(before).length)
        return null;
    return { label: (sxT("moSjGG7IwBQL2I") + String(said.join(sxT("4qk")) || sxT("C1s4tVQH9DlXS6eXDq7"))), undo: { kind: 'modes', value: before } };
}
const targetLabel = (to, count) => `${new Map(TARGET_OPTIONS).get(to) || to}${to === 'npc' ? (" \u00B7 " + String(normalizeNpcCount(count)) + sxT("v_uaP4")) : ''}`;
function applyTarget(action) {
    const { modes } = getSettings();
    const before = { targetMode: modes.targetMode || 'user', npcCount: modes.npcCount };
    const count = action.to === 'npc' && action.count ? action.count : modes.npcCount;
    if (before.targetMode === action.to && normalizeNpcCount(before.npcCount) === normalizeNpcCount(count))
        return null;
    modes.targetMode = action.to;
    modes.npcCount = count;
    return { label: (sxT("MSOE3V_SUQ7") + String(targetLabel(action.to, count))), undo: { kind: 'modes', value: before } };
}
function applySpecial(action, card) {
    const state = specialState();
    const before = clone(state);
    if (action.on === false) {
        if (!state.on)
            return null;
        state.on = false;
        return { label: sxT("xGqZDvtXp6p1ZqtReamZ5w"), undo: { kind: 'special', value: before } };
    }
    let source = action.rules;
    if (source === 'reference' && !card.available) {
        if (action.type === 'custom')
            return null;
        source = 'common';
    }
    state.on = true;
    state.type = action.type;
    if (action.role)
        state.roles[action.type] = action.role;
    if (action.trait || action.type !== 'custom')
        state.traits[action.type] = action.trait || '';
    state.source = source;
    if (action.rulesText)
        state.rulesText = action.rulesText;
    if (JSON.stringify(before) === JSON.stringify(state))
        return null;
    return { label: (sxT("TZtNllT--n9IPaI_") + String(specialLabel(state))), undo: { kind: 'special', value: before } };
}
function applyRelation(action, card) {
    if (!card.available)
        return null;
    const bag = ensureCardRow(card.cardKey, card.charName);
    let row = bag.rows.find(item => item.name === action.name);
    let before = row ? clone(row) : null;
    if (!row) {
        if (addTarget(card.cardKey, { name: action.name }))
            return null;
        row = getRelations(card.cardKey).rows.find(item => item.name === action.name);
        if (!row)
            return null;
    }
    Object.assign(row, { relation: action.relation, custom: action.custom || '', notes: action.notes || '' });
    if (before && JSON.stringify(before) === JSON.stringify(row))
        return null;
    saveRelations();
    const label = action.relation === 'custom' ? action.custom : new Map(RELATIONS).get(action.relation);
    return { label: (sxT("mdK1KaUH") + String(action.name) + " \u00B7 " + String(label)), undo: { kind: 'relation', cardKey: card.cardKey, name: row.name, value: before } };
}
function applyInside(action, card) {
    let done = null;
    if (action.do === 'symbol')
        done = applySymbol(action);
    else if (action.do === 'modes')
        done = applyModes(action, card);
    else if (action.do === 'special')
        done = applySpecial(action, card);
    else if (action.do === 'relation')
        done = applyRelation(action, card);
    else if (action.do === 'target')
        done = applyTarget(action);
    if (done)
        saveSettings();
    if (done && action.do === 'target')
        notifyTarget();
    return done;
}
function undoInside(undo) {
    const settings = getSettings();
    if (undo.kind === 'symbol')
        settings[undo.key || 'symbol'] = undo.value;
    else if (undo.kind === 'modes') {
        Object.assign(settings.modes, undo.value);
        if ('targetMode' in undo.value)
            notifyTarget();
    }
    else if (undo.kind === 'special')
        settings.special = clone(undo.value);
    else if (undo.kind === 'relation') {
        const bag = getRelations(undo.cardKey);
        const index = bag.rows.findIndex(row => row.name === undo.name);
        if (index < 0)
            return false;
        if (undo.value)
            bag.rows[index] = clone(undo.value);
        else if (bag.rows[index].type === 'char')
            Object.assign(bag.rows[index], { relation: 'unset', custom: '', notes: '' });
        else
            bag.rows.splice(index, 1);
    }
    else
        return false;
    saveSettings();
    return true;
}
function planRows(actions) {
    const rows = [];
    let to = getSettings().modes.targetMode;
    for (const action of actions) {
        if (action.do === 'symbol') {
            rows.push([sxT("aP8"), action.text]);
            for (const note of action.notes || []) {
                const cut = note.match(new RegExp(sxT("3ICR9gQdNzDuoIvx_I89QYWEfrgVKIt6R9MkYx43o62K-TkPs_80OJfFJo9LBlPIEow"), ""));
                rows.push(cut ? [cut[1], cut[2]] : [sxT("605Z4y"), note]);
            }
        }
        else if (action.do === 'modes') {
            for (const [key, value] of Object.entries(action.set)) {
                if (key === 'customGender')
                    rows.push([sxT("zQub44"), value]);
                else if (!SIDE_TEXT.has(key))
                    rows.push([nameOf(key, { targetMode: to }), key === 'outputLengthMode' && value === 'custom' ? (sxT("FJ0uaI") + String(action.set.customLength) + sxT("v_cnTw")) : settingOptionLabel(key, value)]);
            }
        }
        else if (action.do === 'special') {
            rows.push([sxT("9x0pR2g33f1B-4"), action.on === false ? sxT("CgU") : specialLabel({ on: true, type: action.type, roles: { [action.type]: action.role } })]);
        }
        else if (action.do === 'relation') {
            const label = action.relation === 'custom' ? action.custom : new Map(RELATIONS).get(action.relation);
            rows.push([(sxT("XD4") + String(action.name)), [label, action.notes].filter(Boolean).join(' · ')]);
        }
        else if (action.do === 'target') {
            to = action.to;
            rows.push([sxT("BBKOKjO8"), targetLabel(action.to, action.count || getSettings().modes.npcCount)]);
        }
    }
    return rows;
}
function quizCount(quiz) {
    return quiz.chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);
}
function rabbitRow(...children) {
    return h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
}
function planTable(actions) {
    return h('dl', { class: 'sx-as-rows' }, planRows(actions).map(([label, value]) => h('div', null, h('dt', { text: label }), h('dd', { text: value }))));
}
function aiEntry(entry, ctx) {
    const { record, act } = ctx;
    const parts = [entry.text ? h('p', { class: 'sx-as-say', text: entry.text }) : null];
    if (entry.direction)
        parts.push(h('p', { class: 'sx-as-direction', text: entry.direction }));
    for (const direction of entry.directions || []) {
        const pick = h('button', { type: 'button', class: 'sx-btn', text: sxT("eTjOzg_i"), disabled: ctx.busy });
        pick.addEventListener('click', () => act.send((sxT("9B7tvrg9") + String(direction.title) + sxT("pl-e8Kl38Ey68w"))));
        parts.push(h('div', { class: 'sx-as-card' }, h('b', { text: direction.title }), h('p', { text: direction.pitch }), direction.why ? h('small', { text: direction.why }) : null, pick));
    }
    if (entry.quiz && record.quiz && ctx.latestQuiz === entry.id) {
        const started = Object.keys(record.quiz.answers).length > 0;
        const open = h('button', { type: 'button', class: record.quiz.submitted ? 'sx-btn' : 'sx-btn sx-btn-primary', text: record.quiz.submitted ? sxT("0zMCyRDU") : started ? sxT("qzZQ1Is-") : sxT("7ZRjTy") });
        open.addEventListener('click', () => act.openQuiz());
        parts.push(h('div', { class: 'sx-as-card sx-as-card-row' }, h('div', null, h('b', { text: (sxT("qFp7-K_Hhh9fzw") + String(quizCount(record.quiz)) + sxT("v_C02I")) }), h('small', { text: sxT("2d83ec1WkBqliRjjj_Mgi_ewr8nGOy") })), open));
    }
    if (entry.planId && record.plan?.id === entry.planId) {
        const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk"), disabled: ctx.busy });
        use.addEventListener('click', () => act.acceptPlan());
        parts.push(h('div', { class: 'sx-as-card' }, planTable(record.plan.actions), use));
    }
    if (ctx.isLast && entry.choices?.length) {
        parts.push(h('div', { class: 'sx-as-chips' }, entry.choices.map(choice => {
            const chip = h('button', { type: 'button', class: 'sx-as-chip', text: choice, disabled: ctx.busy });
            chip.addEventListener('click', () => act.send(choice));
            return chip;
        })));
    }
    return rabbitRow(parts);
}
function doneEntry(entry, ctx) {
    const row = h('div', { class: 'sx-as-done', dataset: { undone: String(!!entry.undone) } }, icon('check', 16), h('span', { text: entry.label }));
    if (entry.stage) {
        const see = h('button', { type: 'button', class: 'sx-as-link sx-only-narrow', text: sxT("efHHmFNK") });
        see.addEventListener('click', () => ctx.act.showStage());
        row.append(see);
    }
    if (entry.undone)
        row.append(h('small', { text: sxT("a_4fV8dT") }));
    else if (entry.undo) {
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") });
        undo.addEventListener('click', () => {
            if (tapTwice(undo, sxT("0Sw60lpkwUf")))
                ctx.act.undo(entry.id);
        });
        row.append(undo);
    }
    return row;
}
const ASK_STATE = { yes: sxT("a_T7Zbej"), no: sxT("Su2rEy_7"), gone: sxT("4zsqVI_7") };
function askEntry(entry, ctx) {
    if (entry.state !== 'open')
        return h('div', { class: 'sx-as-done', dataset: { undone: String(entry.state !== 'yes') } }, h('span', { text: entry.label }), h('small', { text: ASK_STATE[entry.state] || '' }));
    const yes = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: entry.yes || sxT("cPC") });
    const no = h('button', { type: 'button', class: 'sx-btn', text: sxT("LZi1P4") });
    yes.addEventListener('click', () => { yes.disabled = true; no.disabled = true; ctx.act.answer(entry.id, true); });
    no.addEventListener('click', () => ctx.act.answer(entry.id, false));
    return h('div', { class: 'sx-as-card sx-as-ask' }, h('p', { text: entry.label }), h('div', { class: 'sx-row-btns' }, yes, no));
}
function noteEntry(entry, ctx) {
    const note = h('p', { class: 'sx-note sx-as-note', dataset: { kind: entry.kind || '' }, text: entry.text });
    if (!entry.retry || !ctx.isLast)
        return note;
    const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: ctx.busy });
    again.addEventListener('click', () => ctx.act.retry(entry.retry));
    return h('div', { class: 'sx-as-retry' }, note, again);
}
function renderEntry(entry, ctx) {
    if (entry.t === 'ai')
        return aiEntry(entry, ctx);
    if (entry.t === 'me')
        return h('div', { class: 'sx-as-me', text: entry.text });
    if (entry.t === 'done')
        return doneEntry(entry, ctx);
    if (entry.t === 'ask')
        return askEntry(entry, ctx);
    if (entry.t === 'note')
        return noteEntry(entry, ctx);
    return null;
}
function markOf(sources) {
    let hash = 5381;
    const feed = value => {
        const text = String(value ?? '');
        for (let i = 0; i < text.length; i += Math.max(1, Math.floor(text.length / 64)))
            hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
        hash = ((hash << 5) + hash + text.length) | 0;
    };
    for (const source of sources) {
        feed(source.kind);
        feed(source.name);
        for (const value of Object.values(source.character || {}))
            feed(Array.isArray(value) ? value.join('|') : value);
        for (const entry of source.entries || []) {
            feed(entry.title);
            feed(entry.content);
        }
    }
    return `${sources.length}:${hash}`;
}
async function readCard() {
    const off = reason => ({ available: false, reason, cardKey: '', charName: '', sources: [], bookCount: 0, mark: '' });
    if (!getSettings().reference.enabled)
        return off(sxT("6b6k1KM7ozqVJp82-L-i-QSfY7gCEgeo"));
    const info = await readCurrentReferences();
    if (!info.available)
        return off(info.reason);
    return {
        available: true, reason: '', cardKey: info.cardKey, charName: info.charName, sources: info.sources,
        bookCount: info.sources.filter(source => source.kind === 'worldbook').length, mark: markOf(info.sources),
    };
}
function settingsForModel() {
    const { modes } = getSettings();
    const out = {};
    for (const item of ASSISTANT_SETTINGS) {
        if (item.key === 'traumaMode' && modes.healthMode !== 'tragic')
            continue;
        out[item.key] = settingOptionLabel(item.key, modes[item.key]) || String(modes[item.key] ?? '');
    }
    if (modes.worldMode === 'custom')
        out.customWorld = String(modes.customWorld || '').slice(0, 600);
    if (modes.genderMode === 'custom')
        out.customGender = String(modes.customGender || '').slice(0, 200);
    if (modes.outputLengthMode === 'custom')
        out.customLength = String(modes.customLength || '');
    out[sxT("9x0pR2g33f1B-4")] = specialLabel() || sxT("CgU");
    return out;
}
function relationsForModel(cardKey) {
    if (!cardKey)
        return [];
    const labels = new Map(RELATIONS);
    return getRelations(cardKey).rows.filter(row => row.relation !== 'stranger' && row.relation !== 'unset' && row.name).map(row => ({
        name: row.name,
        relation: row.relation === 'custom' ? String(row.custom || '') : labels.get(row.relation) || row.relation,
        ...(row.notes ? { notes: String(row.notes).slice(0, 300) } : {}),
    }));
}
function resultForModel() {
    const job = getJob();
    return job.status === 'running' ? '' : String(job.output || '');
}
function knownPeople(card, digest) {
    const names = new Set();
    if (card?.charName)
        names.add(card.charName);
    for (const person of digest?.people || [])
        if (person?.name)
            names.add(person.name);
    return [...names];
}
const OLD_KEY = 'totos_assistant_v1';
const MAX_CARDS = 6;
const MAX_LOG = 60;
const MAX_ASKED = 60;
const shelf = makeShelf('assistant', MAX_CARDS);
function blankCard() {
    return { at: 0, digest: null, mark: '', asked: [], log: [], quiz: null, plan: null, requests: 0 };
}
function normalize(saved) {
    const record = blankCard();
    if (!saved || typeof saved !== 'object')
        return record;
    Object.assign(record, saved);
    if (!Array.isArray(record.log))
        record.log = [];
    if (!Array.isArray(record.asked))
        record.asked = [];
    for (const item of record.log)
        if (item?.t === 'ask' && item.state === 'open')
            item.state = 'gone';
    return record;
}
const moveOld = once(async () => {
    const old = oldLocal(OLD_KEY);
    if (old === null)
        return;
    const cards = old && typeof old === 'object' && !Array.isArray(old) ? Object.entries(old).filter(([, record]) => record && typeof record === 'object') : [];
    let ok = true;
    if (cards.length) {
        const have = await shelf.list();
        for (const [key, record] of cards.sort((a, b) => (Number(a[1].at) || 0) - (Number(b[1].at) || 0))) {
            const saved = have.find(item => item.key === key);
            if (saved && (Number(saved.at) || 0) >= (Number(record.at) || 0))
                continue;
            ok = await shelf.put(key, record, { at: Number(record.at) || 1 }) && ok;
        }
        if (ok)
            await shelf.list();
    }
    if (ok)
        dropOldLocal(OLD_KEY);
});
async function loadCard(cardKey) {
    await moveOld();
    let saved = null;
    try {
        saved = await shelf.get(cardKey);
    }
    catch (error) {
        report(error);
    }
    const old = oldLocal(OLD_KEY);
    return normalize(saved || (old && typeof old === 'object' ? old[cardKey] : null));
}
async function saveCard(cardKey, record) {
    if (!cardKey)
        return false;
    record.at = Date.now();
    record.log = record.log.slice(-MAX_LOG);
    record.asked = record.asked.slice(-MAX_ASKED);
    await moveOld();
    return shelf.save(cardKey, record, { at: record.at });
}
function clearCard(cardKey, record) {
    Object.assign(record, { log: [], quiz: null, plan: null, requests: 0 });
    return saveCard(cardKey, record);
}
let counter = 0;
function newId() {
    counter += 1;
    return `${Date.now().toString(36)}${counter.toString(36)}`;
}
function handsOff() {
    return getSettings().assistant?.handsOff === true;
}
function setHandsOff(on) {
    const settings = getSettings();
    settings.assistant = { ...(settings.assistant || {}), handsOff: !!on };
    saveSettings();
}
const MAX_SPENDS = 2;
function askText(action) {
    if (action.do === 'generate') {
        const { modes } = getSettings();
        const what = isCharMode(modes) ? sxT("COHe8Kl3TXq_Fy") : isNpcMode(modes) ? (isSolo(modes) ? sxT("GwQGBU7mzKvdu8HzYgG") : (sxT("nQX2Exj--N2VRjw-nMMKWy") + String(normalizeNpcCount(modes.npcCount)) + sxT("IhDWEjyH"))) : sxT("T8TmWUOkVTf");
        return { label: (sxT("qzSXE1T1") + String(what) + sxT("voZi10wzHi1JR2b77HBZs4")), yes: sxT("XtNdv4") };
    }
    if (action.do === 'rewrite')
        return { label: (sxT("ocpOe8gpe96CIT8EMzSmZqRkIFUGgxHiNymlby") + String(action.how)), yes: sxT("Vg8g4y") };
    if (action.do === 'continue')
        return { label: sxT("-5I7o7oacJu7T3w7gdi4XeSWDALhLLeFUvU"), yes: sxT("qzZQ1f2r") };
    return { label: action.target === 'current' ? sxT("w0lwP6OI1tvSAeqTcQ9zfwU9ReJPxS9H5qcdcpTa1bc9w_jaX8sQvS3W4VIS8NLdDzf") : sxT("yA-3F4Wca_18ebUmHv_o4_cdqQAGvbKwtUBFCmYXSWk"), yes: sxT("WHhh4y") };
}
async function startSpend(action) {
    const job = getJob();
    if (job.status === 'running')
        throw new Error(sxT("ucqfizd_8S7yrbw75_IMbwh16NkV8D0Fftv"));
    const base = String(job.output || '');
    if (action.do !== 'generate' && !base.trim())
        throw new Error(sxT("0qQnoeHwVJRZL90nQUS87D7n-iGJ3vmc3TUA04"));
    if (action.do === 'generate') {
        await startJob('generate', await freshInput());
        return;
    }
    await startJob(action.do, { ...(await nextInput(action.do, job)), ...(action.do === 'rewrite' ? { rewriteInstruction: action.how } : {}) });
}
function jobFinished() {
    return new Promise(resolve => {
        if (getJob().status !== 'running') {
            resolve(getJob());
            return;
        }
        const stop = watchJob(job => {
            if (job.status !== 'running') {
                stop();
                resolve(job);
            }
        });
    });
}
function createRunner(host) {
    const fail = text => { host.push({ t: 'note', kind: 'error', text }); return false; };
    async function write(action) {
        const output = getJob().output;
        if (getJob().status === 'running' || !String(output || '').trim())
            return fail(sxT("eK0zbCxJw1d_DmFANWsuMijuLQ2F_4"));
        if (getJob().target === 'char')
            return fail(sxT("gsodi6oW37OOdpSBUDUh3bkGm1KupCB3vN3hIdqXwcbhj4M6nqcGbX_jAJm51oL34z6sC_JfAe9ffmTkSL44BOw3KN9"));
        if (getJob().target === 'npc')
            return fail(sxT("eW1e45zBEcxHMM4ejrAzAQ8uGgcCITmxbzfPzYkHj8YXf8go42yyWXWi3DSYA4"));
        try {
            const [{ writePersona }, { getSettings }] = await Promise.all([import("./write.js?v=0.60.0").then(n => n.g), import("./idle.js?v=0.60.0").then(n => n.aJ)]);
            const message = await writePersona({ output, target: action.target, mode: action.mode, switchTo: getSettings().write.switchTo !== false });
            host.push({ t: 'done', label: message, undo: action.target === 'current' ? { kind: 'write' } : null });
            return true;
        }
        catch (error) {
            return fail(errorText(error, sxT("COnL-wZ251wBqw")));
        }
    }
    async function spend(action) {
        try {
            await startSpend(action);
        }
        catch (error) {
            return fail(errorText(error));
        }
        host.spent();
        host.changed();
        const end = await jobFinished();
        if (end.status === 'done') {
            const made = end.target === 'char' ? sxT("BftqhehSn_TNuy") : end.target === 'npc' ? sxT("63zk6iRSzKApNNuaS1w") : sxT("aILzJShSn_TNuy");
            host.push({ t: 'done', label: ("" + String(action.do === 'generate' ? made : action.do === 'rewrite' ? sxT("DDwEd4z-pBk") : sxT("xoR10ShSbdNNuy")) + sxT("T67") + String(formatCount(end.output.length)) + sxT("IhVck3yH")), stage: true });
            return true;
        }
        if (end.status === 'stopped' || end.status === 'idle')
            return fail(sxT("pNMkdOK68t4"));
        return fail(end.error || sxT("eJ0TodvcZ3tSsUAx6uWWMlaRLSCZsolwzw3tZOXGVveh9TkG"));
    }
    const execute = action => (action.do === 'write' ? write(action) : spend(action));
    async function run(actions, spends = 0) {
        for (let index = 0; index < actions.length; index += 1) {
            const action = actions[index];
            if (isInside(action)) {
                const done = applyInside(action, host.card());
                if (done)
                    host.push({ t: 'done', label: done.label, undo: done.undo });
                continue;
            }
            if (action.do !== 'write' && (spends += 1) > MAX_SPENDS) {
                fail(sxT("meT2KcdVqPw8Q_dm5RXLmPbqpfcuOKEF5GbACBDG2-q2UG2-FxiE70Y5"));
                return;
            }
            if (!handsOff()) {
                host.push({ t: 'ask', state: 'open', action, rest: actions.slice(index + 1), spends, ...askText(action) });
                return;
            }
            if (!(await execute(action)))
                return;
        }
    }
    async function answer(entry, yes) {
        if (entry.state !== 'open')
            return;
        entry.state = yes ? 'yes' : 'no';
        host.changed();
        if (yes && (await execute(entry.action)))
            await run(entry.rest || [], entry.spends || 0);
    }
    async function undo(entry) {
        if (!entry.undo || entry.undone)
            return;
        try {
            if (entry.undo.kind === 'write') {
                const { undoLastWrite } = await import("./write.js?v=0.60.0").then(n => n.g);
                await undoLastWrite();
            }
            else if (!undoInside(entry.undo))
                throw new Error(sxT("sTAC5Ghw6BU-4xH2RFzwwNK0qVf"));
            entry.undone = true;
            host.changed();
        }
        catch (error) {
            fail(errorText(error));
        }
    }
    return { run, answer, undo };
}
const runner$1 = Object.freeze(Object.defineProperty({
    __proto__: null,
    askText,
    createRunner,
    startSpend
}, Symbol.toStringTag, { value: 'Module' }));
const LEVEL_HINTS = { off: sxT("s0w35N3VA3ky83i-ZBSIZTIG"), aesthetic: sxT("NhImmi3CzrzuT0dnOTOnYkVv"), detailed: sxT("Gwt4tBur-lX_Ee0xU27"), explicit: sxT("SpsGJDGuqnnPESJN") };
const LEVELS = ASSISTANT_SETTINGS.find(item => item.key === 'adultBodyMode').options;
const OLD_LEVELS = { [sxT("4B8sK9BP")]: 'aesthetic', [sxT("ELKkY4")]: 'detailed', [sxT("Ql4L24")]: 'explicit' };
function levelQuestion() {
    return { text: sxT("T-g_C6LcEZL8TdsIYUNwlr5ffYdKoXFkHby"), max: 1, setting: 'adultBodyMode', options: LEVELS.map(([value, label]) => ({ label, hint: LEVEL_HINTS[value] || '' })) };
}
function prepareQuiz(chapters) {
    return chapters.map(chapter => (chapter.adult && chapter.questions[0]?.setting !== 'adultBodyMode' ? { ...chapter, questions: [levelQuestion(), ...chapter.questions] } : chapter));
}
function chosenLevel(quiz) {
    const c = quiz.chapters.findIndex(chapter => chapter.adult);
    if (c < 0)
        return '';
    const label = quiz.answers[`${c}-0`]?.picks?.[0];
    return LEVELS.find(([, text]) => text === label)?.[0] || OLD_LEVELS[label] || '';
}
function flatQuestions(quiz) {
    const off = chosenLevel(quiz) === 'off';
    const out = [];
    quiz.chapters.forEach((chapter, c) => chapter.questions.forEach((question, q) => {
        if (chapter.adult && off && q > 0)
            return;
        out.push({ c, q, chapter, question });
    }));
    return out;
}
function dropSkipped(quiz) {
    if (chosenLevel(quiz) !== 'off')
        return;
    const c = quiz.chapters.findIndex(chapter => chapter.adult);
    for (const key of Object.keys(quiz.answers))
        if (key.startsWith(`${c}-`) && key !== `${c}-0`)
            delete quiz.answers[key];
}
function pinLevel(actions, level) {
    if (!level)
        return actions;
    const modes = actions.find(action => action.do === 'modes');
    if (modes) {
        modes.set = { ...modes.set, adultBodyMode: level };
        return actions;
    }
    const at = actions.findIndex(action => action.do === 'symbol');
    const next = [...actions];
    next.splice(at + 1, 0, { do: 'modes', set: { adultBodyMode: level } });
    return next;
}
const NO_CARD = '_none';
const listeners = new Set();
let controller = null;
const state = { card: { available: false, reason: '', cardKey: '', charName: '', sources: [], bookCount: 0, mark: '' }, record: blankCard(), key: NO_CARD, status: 'idle', kind: '', chars: 0 };
let loadedKey = '';
function getAssistant() {
    return { card: state.card, record: state.record, status: state.status, kind: state.kind, chars: state.chars, handsOff: handsOff() };
}
function watchAssistant(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    const snapshot = getAssistant();
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function changed() {
    saveCard(state.key, state.record);
    emit();
}
function push(entry) {
    const full = { id: newId(), ...entry };
    state.record.log.push(full);
    changed();
    return full;
}
const runner = createRunner({ card: () => state.card, push, changed, spent: () => { state.record.requests += 1; } });
async function openAssistant() {
    const card = await readCard();
    const key = card.cardKey || NO_CARD;
    if (key !== loadedKey && state.status !== 'thinking') {
        const record = await loadCard(key);
        if (state.status !== 'thinking') {
            state.key = key;
            state.record = record;
            loadedKey = key;
        }
    }
    state.card = card;
    emit();
    return getAssistant();
}
async function think(kind, build) {
    if (state.status === 'thinking')
        throw new Error(sxT("0CTCfB2CINvlrbWjwzmHwtz6f8SSctJGftv"));
    const request = build();
    const own = controller = new AbortController();
    Object.assign(state, { status: 'thinking', kind, chars: 0 });
    state.record.requests += 1;
    emit();
    const send = maxTokens => sendChat({
        system: request.system, user: request.user, maxTokens, signal: own.signal,
        onText(text) { state.chars = text.length; emit(); },
    });
    try {
        return request.parse(await send(request.maxTokens));
    }
    catch (error) {
        if (own.signal.aborted)
            return null;
        throw error;
    }
    finally {
        if (controller === own)
            controller = null;
        Object.assign(state, { status: 'idle', kind: '', chars: 0 });
        emit();
    }
}
function stopThinking() {
    controller?.abort();
}
function newTurn() {
    state.record.requests = 0;
    for (const item of state.record.log)
        if (item.t === 'ask' && item.state === 'open')
            item.state = 'gone';
}
function oops(error, retry = '') {
    push({ t: 'note', kind: 'error', text: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")), retry });
}
async function askQuiz() {
    const { card, record } = state;
    newTurn();
    try {
        const quiz = await think('quiz', () => quizRequest({ references: card.available ? card.sources : [], settings: settingsForModel(), asked: record.asked, target: targetNow() }));
        if (!quiz)
            return false;
        if (quiz.digest) {
            record.digest = quiz.digest;
            record.mark = card.mark;
        }
        record.quiz = { opening: quiz.opening, chapters: prepareQuiz(quiz.chapters), answers: {}, preference: '' };
        record.plan = null;
        for (const chapter of quiz.chapters)
            for (const question of chapter.questions)
                if (!question.setting)
                    record.asked.push(question.text);
        push({ t: 'ai', text: quiz.opening || sxT("WqDI89-yGtuRKrOwx1ZgFc0r9boF_4"), quiz: true });
        return true;
    }
    catch (error) {
        oops(error, 'quiz');
        return false;
    }
}
async function swapQuestion(c, q) {
    const { record } = state;
    const old = record.quiz?.chapters[c]?.questions[q];
    if (!old)
        return '';
    try {
        if (!record.digest)
            throw new Error(sxT("aQQ8UWKeHSjceGmItv7gTXG51iHsvqpF9MLMmJbVUlP6ySfTkd0aGH5c52t8WH-u4VYARVG5KDGKCI"));
        const outline = record.quiz.chapters.map(chapter => ({ title: chapter.title, questions: chapter.questions.map(item => item.text) }));
        const next = await think('swap', () => swapRequest({ digest: record.digest, settings: settingsForModel(), quiz: outline, replace: old.text, target: targetNow() }));
        if (!next)
            return '';
        record.quiz.chapters[c].questions[q] = next;
        delete record.quiz.answers[`${c}-${q}`];
        record.asked.push(next.text);
        changed();
        return '';
    }
    catch (error) {
        return errorText(error, sxT("8vT_m5cbW9mlEqAPvdDBL4FXqVf"));
    }
}
function setAnswer(c, q, answer) {
    const quiz = state.record.quiz;
    if (!quiz)
        return;
    if (answer)
        quiz.answers[`${c}-${q}`] = answer;
    else
        delete quiz.answers[`${c}-${q}`];
    saveCard(state.key, state.record);
}
function setPreference(text) {
    if (!state.record.quiz)
        return;
    state.record.quiz.preference = String(text || '').slice(0, 600);
    saveCard(state.key, state.record);
}
function logForModel(skipId, fromQuiz = false) {
    const { record } = state;
    const out = [];
    const start = fromQuiz ? Math.max(0, record.log.map(item => item.quiz === true).lastIndexOf(true)) : 0;
    for (const item of record.log.slice(start)) {
        if (item.id === skipId)
            continue;
        if (item.t === 'me')
            out.push({ who: 'user', text: item.full || item.text });
        else if (item.t === 'done')
            out.push({ who: 'done', text: item.undone ? ("" + String(item.label) + sxT("vNy44zy8fVu_Yj2XJQa")) : item.label });
        else if (item.t === 'ask')
            out.push({ who: 'done', text: (sxT("qFSjGRcuZ6f4qw") + String(item.label) + sxT("PFu9Hw") + String(item.state === 'yes' ? sxT("yXk7MMA5j6WNuy") : sxT("yXk7MnZPjdmXb4"))) });
        else if (item.t === 'ai') {
            const parts = [item.text, item.direction && (sxT("szWJZaUH") + String(item.direction)), ...(item.directions || []).map((d, i) => (sxT("eGN-qI") + String(i + 1) + sxT("XOk") + String(d.title) + sxT("PFu9Hw") + String(d.pitch)))];
            if (item.planId && record.plan?.id === item.planId)
                parts.push((sxT("6AeWyHIqmN4HfezAZ1nodaan_tG4GlWC3rjCjLz-XisMzY4nFLmNeBAdeU1Nzxf2vj55g19n") + String(JSON.stringify(record.plan.actions))));
            out.push({ who: 'you', text: parts.filter(Boolean).join('\n') });
        }
    }
    return out;
}
const targetNow = () => getSettings().modes.targetMode || 'user';
async function converse(userText, wants, skipId) {
    const { card, record } = state;
    const fresh = record.digest && record.mark === card.mark;
    const material = !card.available ? null : fresh ? { digest: record.digest } : { references: card.sources };
    const reply = await think(wants === 'plan' ? 'plan' : 'chat', () => chatRequest({
        card: material, settings: settingsForModel(), symbol: getSettings()[symbolKey(getSettings().modes)], relations: relationsForModel(card.cardKey),
        result: resultForModel(), handsOff: handsOff(), log: logForModel(skipId, wants === 'plan'), user: userText, wants,
        target: targetNow(), count: getSettings().modes.npcCount,
    }, knownPeople(card, record.digest)));
    if (reply?.digest) {
        record.digest = reply.digest;
        record.mark = card.mark;
    }
    return reply;
}
async function turn(entry, wants) {
    const { record } = state;
    try {
        const reply = await converse(entry.full || entry.text, wants, entry.id);
        if (!reply)
            return false;
        if (wants === 'plan') {
            record.plan = { id: newId(), direction: reply.direction, actions: record.quiz ? pinLevel(reply.actions, chosenLevel(record.quiz)) : reply.actions };
            push({ t: 'ai', text: reply.say || sxT("cuG9C7TEtZRbvjw7n5rxhR-ajpzM-inBftv"), direction: reply.direction, planId: record.plan.id });
            return true;
        }
        if (reply.actions.some(action => action.do === 'symbol'))
            record.plan = null;
        if (reply.say || reply.direction || reply.directions.length || reply.choices.length)
            push({ t: 'ai', text: reply.say, direction: reply.direction, directions: reply.directions, choices: reply.choices });
        await runner.run(reply.actions);
        return true;
    }
    catch (error) {
        oops(error, wants === 'plan' ? 'plan' : 'chat');
        return false;
    }
}
function sendMessage(text) {
    newTurn();
    return turn(push({ t: 'me', text: String(text).trim() }), '');
}
function submitQuiz() {
    const { record } = state;
    dropSkipped(record.quiz);
    const { text, answered } = formatQuizAnswers(record.quiz, record.quiz.answers, record.quiz.preference);
    newTurn();
    record.quiz.submitted = true;
    return turn(push({ t: 'me', text: answered ? (sxT("0JEmEie8S55Kurqa8VhJ64") + String(answered) + sxT("IhmwQbyH")) : sxT("jEWe62vHD1FxiMRzjWsCFbR40jS0zy"), full: text }), 'plan');
}
function retryLast(kind) {
    if (kind === 'quiz')
        return askQuiz();
    const last = [...state.record.log].reverse().find(item => item.t === 'me');
    if (!last)
        return Promise.resolve(false);
    newTurn();
    return turn(last, kind === 'plan' ? 'plan' : '');
}
async function acceptPlan() {
    const plan = state.record.plan;
    if (!plan)
        return;
    state.record.plan = null;
    changed();
    await runner.run([...plan.actions, { do: 'generate' }]);
}
const findEntry = id => state.record.log.find(item => item.id === id);
const answerAsk = (id, yes) => { const entry = findEntry(id); return entry ? runner.answer(entry, yes) : Promise.resolve(); };
const undoEntry = id => { const entry = findEntry(id); return entry ? runner.undo(entry) : Promise.resolve(); };
function toggleHandsOff(on) {
    setHandsOff(on);
    push({ t: 'note', kind: 'ok', text: on ? sxT("ne38E1qVAK-mQwAIonsVRslAR0zIUyyo90QOj-5YZE3feSIKhDduJCtgDDcfB3Ui") : sxT("zaHpSuJnvZW1oPTVJxy3-ludtCJJBit2hJHpyxnKD5s_jonHdX8T7LY5") });
}
function clearChat() {
    stopThinking();
    clearCard(state.key, state.record);
    emit();
}
trackHelper(getAssistant, watchAssistant);
function rereadCard() {
    state.record.digest = null;
    state.record.mark = '';
    push({ t: 'note', kind: 'ok', text: sxT("JUtQyv_rCkmUv7NmuyQwiDwn_Y-VG-Kjftv") });
}
const session = Object.freeze(Object.defineProperty({
    __proto__: null,
    acceptPlan,
    answerAsk,
    askQuiz,
    clearChat,
    getAssistant,
    openAssistant,
    rereadCard,
    retryLast,
    sendMessage,
    setAnswer,
    setPreference,
    stopThinking,
    submitQuiz,
    swapQuestion,
    toggleHandsOff,
    undoEntry,
    watchAssistant
}, Symbol.toStringTag, { value: 'Module' }));
const NUMERALS = [sxT("4L4"), sxT("ML4"), sxT("Ts4"), sxT("DgI"), sxT("3L4"), sxT("hPU"), sxT("404"), sxT("igU")];
function answered(answer) {
    return !!answer && (answer.free === true || !!String(answer.own || '').trim() || (answer.picks || []).length > 0);
}
function progressBar(total, at) {
    return h('div', { class: 'sx-quiz-bar', attrs: { role: 'progressbar', 'aria-valuemin': '1', 'aria-valuemax': String(total), 'aria-valuenow': String(at + 1) } }, Array.from({ length: total }, (_, index) => h('i', { dataset: { on: String(index <= at) } })));
}
function ask(ticks, text) {
    return h('div', { class: 'sx-quiz-ask' }, rabbitSurvey(ticks), h('p', { text }));
}
function paintQuiz(view) {
    const { head, body, foot, quiz, index, busy } = view;
    const list = flatQuestions(quiz);
    const total = list.length + 1;
    const ticks = Math.min(3, Math.floor((index / list.length) * 3));
    const back = iconButton('back', index === 0 ? sxT("2NBadk6F-2f") : sxT("e5BQEUjv"), () => (index === 0 ? view.leave() : view.go(index - 1)), 'sx-back');
    const where = h('div', { class: 'sx-quiz-where' });
    const prevButton = () => {
        if (index === 0)
            return null;
        const prev = h('button', { type: 'button', class: 'sx-btn', text: sxT("e5BQEUjv") });
        prev.addEventListener('click', () => view.go(index - 1));
        return prev;
    };
    head.replaceChildren(back, where, h('span', { class: 'sx-quiz-count', text: `${index + 1} / ${total}` }));
    if (index >= list.length) {
        where.textContent = sxT("ykyHp09zRyn2EhNLU4Tyvn11");
        const input = h('textarea', { class: 'sx-field', rows: 5, maxLength: 600, value: quiz.preference || '', placeholder: sxT("21v8t2fmljVpNqeXtxw"), attrs: { 'aria-label': sxT("nKFBFhA5Yo_jOw") } });
        input.addEventListener('input', () => setPreference(input.value));
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const submit = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("FSgt4w"), disabled: busy });
        submit.addEventListener('click', () => {
            note.textContent = '';
            const problem = view.submit();
            if (problem)
                note.textContent = problem;
        });
        body.replaceChildren(progressBar(total, index), ask(3, sxT("eK93lIVypT8aKiEPLOQcu_TslVuyzy")), input, note);
        foot.replaceChildren(h('div', { class: 'sx-row-btns' }, prevButton(), submit));
        return;
    }
    const { c, q, chapter, question } = list[index];
    const key = `${c}-${q}`;
    where.textContent = (sxT("Yba") + String(NUMERALS[c] || c + 1) + sxT("EG_7SC9Dwe4") + String(chapter.title));
    const current = quiz.answers[key] || {};
    const picks = current.picks || [];
    let writing = view.writing === key || !!String(current.own || '').trim();
    const next = () => view.go(index + 1);
    const save = answer => { setAnswer(c, q, answer); };
    const options = h('div', { class: 'sx-quiz-options', attrs: { role: 'group', 'aria-label': question.text } }, question.options.map(option => {
        const on = picks.includes(option.label);
        const button = h('button', { type: 'button', class: 'sx-quiz-option', attrs: { 'aria-pressed': String(on) } }, h('b', { text: option.label }), option.hint ? h('span', { text: option.hint }) : null);
        button.addEventListener('click', () => {
            view.writing = '';
            if (question.max === 1) {
                save({ picks: [option.label] });
                view.repaint();
                view.later(next);
                return;
            }
            const set = on ? picks.filter(label => label !== option.label) : [...picks, option.label].slice(-question.max);
            save(set.length ? { picks: set } : null);
            view.repaint();
        });
        return button;
    }));
    const free = h('button', { type: 'button', class: 'sx-quiz-ghost', text: sxT("gP7ETw"), attrs: { 'aria-pressed': String(current.free === true) } });
    free.addEventListener('click', () => { view.writing = ''; save({ free: true }); view.repaint(); view.later(next); });
    const own = h('button', { type: 'button', class: 'sx-quiz-ghost', text: sxT("o1Kppv2r"), attrs: { 'aria-pressed': String(writing) } });
    own.addEventListener('click', () => {
        view.writing = writing ? '' : key;
        if (writing)
            save(null);
        view.repaint();
    });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' }, text: view.problem?.key === key ? view.problem.text : '' });
    const swap = h('button', { type: 'button', class: 'sx-quiz-ghost', text: busy ? sxT("yEkwQlWi") : sxT("yESQEUjv"), disabled: busy });
    swap.addEventListener('click', async () => {
        view.writing = '';
        view.problem = null;
        swap.disabled = true;
        swap.textContent = sxT("yEkwQlWi");
        const problem = await swapQuestion(c, q);
        if (problem)
            view.problem = { key, text: problem };
        view.repaint();
    });
    const parts = [progressBar(total, index), ask(ticks, question.text), question.max > 1 ? h('p', { class: 'sx-quiz-hint', text: (sxT("rnN_fPu0we4") + String(question.max) + sxT("v_uaP4")) }) : null, options, h('div', { class: 'sx-quiz-ghosts' }, free, question.setting ? null : own, question.setting ? null : swap)];
    if (writing) {
        const input = h('textarea', { class: 'sx-field', rows: 2, maxLength: 200, value: current.own || '', placeholder: sxT("GwtQBIPZp9Z9XkSDtOQ"), attrs: { 'aria-label': sxT("o1Kppv2r") } });
        input.addEventListener('input', () => { save(input.value.trim() ? { own: input.value } : null); nextButton.textContent = input.value.trim() ? sxT("e-BQEUjv") : sxT("ksnpVw"); });
        parts.push(input);
        if (view.writing === key)
            view.later(() => input.focus(), 30);
    }
    parts.push(note);
    body.replaceChildren(...parts.filter(Boolean));
    const nextButton = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: answered(current) ? sxT("e-BQEUjv") : sxT("ksnpVw") });
    nextButton.addEventListener('click', next);
    foot.replaceChildren(h('div', { class: 'sx-row-btns' }, prevButton(), nextButton));
}
function paintWaiting(view, text) {
    const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
    stop.addEventListener('click', () => view.stop());
    const away = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("PhzB4w") });
    away.addEventListener('click', () => view.background());
    view.head.replaceChildren(h('div', { class: 'sx-quiz-where', text: sxT("vGV4kLKi3EdJ2QqJfaBBty") }));
    const line = h('p', { class: 'sx-as-live', text, attrs: { role: 'status' } });
    view.body.replaceChildren(ask(3, sxT("_o9k01xC5t9erw")), line);
    view.foot.replaceChildren(h('div', { class: 'sx-row-btns' }, stop, away));
    return line;
}
function paintPlan(view) {
    const { head, body, foot, plan, say, busy } = view;
    head.replaceChildren(iconButton('back', sxT("zRDQ-yhBMft7lw"), () => view.back(), 'sx-back'), h('div', { class: 'sx-quiz-where', text: sxT("cJ12hzJe_iNPUEoA") }));
    body.replaceChildren(ask(3, say || sxT("cuG9C7TEtZRbvjw7n5rxhR-ajpzM-inBftv")), plan.direction ? h('p', { class: 'sx-as-direction', text: plan.direction }) : null, planTable(plan.actions));
    const chat = h('button', { type: 'button', class: 'sx-btn', text: sxT("YB1TBOEa") });
    chat.addEventListener('click', () => view.leave());
    const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk"), disabled: busy });
    use.addEventListener('click', () => view.accept());
    foot.replaceChildren(h('div', { class: 'sx-row-btns' }, chat, use));
}
const THINKING = { quiz: sxT("yq1QJjZkQBWaHw"), plan: sxT("LncYwwid6neDZ2Lo"), swap: sxT("WuHeDfjv"), chat: sxT("BZqzvI") };
const MAX_TEXT = 2000;
const whoNow = () => { const { modes } = getSettings(); return isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user'; };
const HINT = { user: sxT("1Hr1vGOXjBYBZkqJlVJP5y"), char: sxT("1Hr1vGOXjBYBZkqJzZsYEI"), npc: sxT("21Bn5Tfmljjl7bSZj1w") };
function hello(card) {
    const who = whoNow();
    if (!card.available)
        return (sxT("CpIzpuRRBLDwnFrJn-URk_68") + String(card.reason) + sxT("2RwgIeJujao0IVuSAWNiS-Zr") + String(HINT[who]) + sxT("4Kk"));
    if (who === 'npc')
        return (sxT("QXOOKjg9") + String(card.charName) + sxT("T4bN8lXaTvj1B6X4oMZlx-dJ0CPRuOEp7Y6shrLbfvFIMzxyi6oUhVkzAJmkDzeazKT6unJ68tnfgPF0jLXjNLv5KN9"));
    if (who === 'char')
        return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("HKwYATVX_H0HuNj2MrMFDKaUeXZJFrY-Gn2iaKFZeOLu4lqvMh_iy2c7qfaYAEpMDomQ9d9_njaeNF-sxHf"));
    return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("G7Ls427Z_JfABspUz5fB0KYvI590eaUL7n2J2QfOEoMNKW8jygfMCV5-PRQ3mRkGZgvzgTP0"));
}
function renderAssistantPage(api, { docked = false } = {}) {
    const head = h('header', { class: 'sx-head sx-as-head' });
    const body = h('div', { class: 'sx-body sx-as-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let view = 'chat';
    let quizIndex = 0;
    let writing = '';
    let problem = null;
    let scrolled = -1;
    let shown = '';
    let live = null;
    let jobLive = null;
    let painted = -1;
    let timer = 0;
    let frame = 0;
    let alive = true;
    let ready = false;
    const chips = h('div', { class: 'sx-as-chips' });
    const compose = h('div', { class: 'sx-as-compose' });
    const meta = h('p', { class: 'sx-as-meta' });
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("1Hr1vGOXjBYBZkqJlVJP5y"), attrs: { 'aria-label': sxT("ZSSHFaKf3Wf") } });
    const fitInput = () => { input.style.height = 'auto'; input.style.height = `${Math.min(120, input.scrollHeight + 2)}px`; };
    function submitDraft() {
        const text = input.value;
        if (!text.trim() || getAssistant().status === 'thinking')
            return;
        input.value = '';
        fitInput();
        send(text);
    }
    input.addEventListener('input', fitInput);
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (window.matchMedia?.('(pointer: coarse)').matches)
            return;
        event.preventDefault();
        submitDraft();
    });
    const later = (fn, ms = 220) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (alive)
                fn();
        }, ms);
    };
    const show = next => { clearTimeout(timer); view = next; shown = ''; paint(); };
    const liveText = snap => ("" + String(THINKING[snap.kind] || sxT("BZqzvI")) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
    async function startQuiz() {
        if (await askQuiz() && alive) {
            quizIndex = 0;
            show('quiz');
        }
    }
    function send(text) {
        const clean = String(text || '').trim();
        if (!clean || getAssistant().status === 'thinking')
            return;
        sendMessage(clean);
    }
    const act = {
        send, openQuiz: () => { quizIndex = getAssistant().record.quiz.submitted ? 0 : resumeAt(); show('quiz'); }, acceptPlan: () => acceptPlan(),
        answer: answerAsk, undo: undoEntry, showStage: () => api.showStage(),
        retry: kind => (kind === 'quiz' ? startQuiz() : retryLast(kind).then(ok => {
            if (ok && kind === 'plan' && alive && getAssistant().record.plan)
                show('plan');
        })),
    };
    function resumeAt() {
        const quiz = getAssistant().record.quiz;
        const list = flatQuestions(quiz);
        const first = list.findIndex(item => !quiz.answers[`${item.c}-${item.q}`]);
        return first < 0 ? list.length : first;
    }
    function openMore() {
        openSheet(sxT("PYdvT4"), close => {
            const reread = h('button', { type: 'button', class: 'sx-btn', text: sxT("DDwaMQLE45v") });
            reread.addEventListener('click', () => { rereadCard(); close(); });
            const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("7p-u9k6F-2f") });
            clear.addEventListener('click', () => {
                if (tapTwice(clear, sxT("5prpO0i-mkcg_WWZ"))) {
                    clearChat();
                    close();
                }
            });
            return [h('div', { class: 'sx-menu' }, reread, clear)];
        });
    }
    function paintChatHead(snap) {
        const toggle = h('input', { type: 'checkbox', checked: snap.handsOff, attrs: { 'aria-label': sxT("Y8Yjv4") } });
        toggle.addEventListener('change', () => toggleHandsOff(toggle.checked));
        const { card } = snap;
        const sub = !ready ? '' : card.available ? `${card.charName} · ${card.bookCount ? (sxT("4Y-GgqRkwe4") + String(card.bookCount) + sxT("v_uozw")) : sxT("C1xSB1oP")}` : card.reason;
        const target = h('small', { class: 'sx-as-target' }, h('span', { text: targetShort(getSettings().modes) }), h('button', { type: 'button', class: 'sx-as-link', text: sxT("8mm"), on: { click: () => openTargetPicker() } }));
        replace(head, docked ? null : iconButton('back', sxT("KDRIq4"), () => api.go('main'), 'sx-back'), h('div', { class: 'sx-as-title' }, docked ? null : h('h2', { text: sxT("PYdvT4") }), h('small', { text: sub }), target), h('label', { class: 'sx-as-hands' }, h('span', { text: sxT("Y8Yjv4") }), h('span', { class: 'sx-switch' }, toggle, h('span'))), iconButton('more', sxT("QrjHUbrJROZYve5eVZWQmUiwRYnlYSGn"), openMore), docked ? null : iconButton('close', sxT("8YJxKy"), () => api.close()));
    }
    function paintChat(snap) {
        const { record, card } = snap;
        const busy = snap.status === 'thinking';
        const job = getJob();
        paintChatHead(snap);
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 120;
        const latestQuiz = [...record.log].reverse().find(item => item.quiz)?.id || '';
        const rows = record.log.map((entry, index) => renderEntry(entry, { record, busy, latestQuiz, isLast: index === record.log.length - 1 && !busy, act }));
        const last = record.log[record.log.length - 1];
        const newest = ready && record.log.length > painted && last && last.t !== 'me' ? rows[rows.length - 1] : null;
        if (ready)
            painted = record.log.length;
        if (!ready)
            rows.length = 0;
        else if (!record.log.length) {
            rows.push(rabbitRow(h('p', { class: 'sx-as-say', text: hello(card) })));
        }
        live = busy ? h('p', { class: 'sx-as-live', text: liveText(snap), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(rabbitRow(live));
        jobLive = job.status === 'running' ? h('span', { text: (sxT("7Am7h3x-rWh3P-Qu_P4S__bzcjiA24") + String(formatCount(job.text.length)) + sxT("v_cnTw")) }) : null;
        if (jobLive) {
            const see = h('button', { type: 'button', class: 'sx-as-link sx-only-narrow', text: sxT("efHHmFNK") });
            see.addEventListener('click', () => api.showStage());
            rows.push(h('div', { class: 'sx-as-done' }, jobLive, see));
        }
        body.replaceChildren(...rows.filter(Boolean));
        revealNewest(body, newest, nearBottom || busy);
        const unsent = !!record.quiz && !record.quiz.submitted && Object.keys(record.quiz.answers).length > 0;
        const working = busy || job.status === 'running';
        const quick = (working ? [[sxT("PhzB4w"), () => api.close()]] : [
            card.available && ready && whoNow() !== 'npc' ? [record.quiz ? sxT("5p7SJDi-XSQv4oLo") : sxT("L_K0YTNP"), event => {
                    if (!unsent || tapTwice(event.currentTarget, sxT("3UHExUoraeIOnA0l7Fm9uv-JftDIcJRQBU4")))
                        startQuiz();
                }] : null,
            [sxT("eZZObQiyDNthUaBb"), () => send(sxT("eZZObQiyDNthUaBb"))],
            job.output.trim() ? [sxT("ltZObr_72k9ZsS_A"), () => send(sxT("mvk-mzZo-E6wXYhqaRt1Ltq0dU4"))] : null,
        ]).filter(Boolean).map(([label, run]) => {
            const chip = h('button', { type: 'button', class: 'sx-as-chip', text: label });
            chip.addEventListener('click', run);
            return chip;
        });
        const go = busy
            ? h('button', { type: 'button', class: 'sx-as-send', dataset: { stop: 'true' }, attrs: { 'aria-label': sxT("xZcCBw"), title: sxT("xZcCBw") }, on: { click: () => stopThinking() } }, icon('stop'))
            : h('button', { type: 'button', class: 'sx-as-send', attrs: { 'aria-label': sxT("yHo5yI"), title: sxT("yHo5yI") }, on: { click: submitDraft } }, icon('up'));
        chips.replaceChildren(...quick);
        input.placeholder = HINT[whoNow()];
        compose.replaceChildren(input, go);
        meta.textContent = record.requests ? (sxT("vCO68KculACfzw") + String(record.requests) + sxT("z-LrIG0EQvy")) : '';
        if (chips.parentNode !== foot)
            foot.replaceChildren(chips, compose, meta);
        fitInput();
    }
    function paint() {
        frame = 0;
        if (!alive)
            return;
        const snap = getAssistant();
        const { record } = snap;
        if (view === 'quiz' && !record.quiz)
            view = 'chat';
        if (view === 'plan' && !record.plan && snap.kind !== 'plan')
            view = 'chat';
        const last = record.log[record.log.length - 1];
        const key = [ready, view, quizIndex, writing, snap.status, snap.kind, snap.handsOff, record.log.length, last?.id, record.log.filter(item => item.undone).length,
            record.log.filter(item => item.t === 'ask').map(item => item.state).join(), !!record.quiz?.submitted,
            record.plan?.id, !!record.quiz, record.requests, getJob().status, snap.card.cardKey, snap.card.available, getSettings().modes.targetMode, getSettings().modes.npcCount].join('|');
        if (key === shown) {
            if (live)
                live.textContent = liveText(snap);
            if (jobLive)
                jobLive.textContent = (sxT("7Am7h3x-rWh3P-Qu_P4S__bzcjiA24") + String(formatCount(getJob().text.length)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        head.dataset.view = view;
        const busy = snap.status === 'thinking';
        if (view === 'quiz' && snap.kind === 'plan') {
            live = paintWaiting({ head, body, foot, stop: stopThinking, background: () => api.close() }, liveText(snap));
            jobLive = null;
            return;
        }
        if (view === 'quiz') {
            live = null;
            jobLive = null;
            paintQuiz({
                head, body, foot, quiz: record.quiz, index: quizIndex, busy, later,
                get writing() { return writing; }, set writing(value) { writing = value; },
                get problem() { return problem; }, set problem(value) { problem = value; },
                go: index => { quizIndex = index; writing = ''; problem = null; show('quiz'); },
                leave: () => show('chat'),
                repaint: () => { shown = ''; paint(); },
                submit() {
                    try {
                        submitQuiz().then(ok => {
                            if (alive)
                                show(ok && getAssistant().record.plan ? 'plan' : 'chat');
                        });
                        return '';
                    }
                    catch (error) {
                        return errorText(error);
                    }
                },
            });
            if (scrolled !== quizIndex) {
                scrolled = quizIndex;
                body.scrollTop = 0;
            }
            return;
        }
        if (view === 'plan' && record.plan) {
            live = null;
            jobLive = null;
            const say = record.log.find(item => item.planId === record.plan.id)?.text;
            paintPlan({ head, body, foot, plan: record.plan, say, busy, back: () => { quizIndex = record.quiz ? flatQuestions(record.quiz).length : 0; show(record.quiz ? 'quiz' : 'chat'); }, leave: () => show('chat'), accept: () => { acceptPlan(); show('chat'); } });
            body.scrollTop = 0;
            return;
        }
        scrolled = -1;
        paintChat(snap);
    }
    const schedule = () => {
        if (!frame)
            frame = setTimeout(paint, 120);
    };
    const unwatch = watchAssistant(schedule);
    const unwatchJob = watchJob(schedule);
    const unwatchTarget = watchTarget(schedule);
    paint();
    openAssistant().then(() => {
        ready = true;
        if (alive) {
            shown = '';
            paint();
        }
    });
    async function quiz(mode) {
        await openAssistant();
        if (!alive)
            return;
        ready = true;
        const snap = getAssistant();
        if (snap.record.quiz && !snap.record.quiz.submitted)
            act.openQuiz();
        else if (mode === 'start' && snap.status !== 'thinking')
            await startQuiz();
        else {
            shown = '';
            paint();
        }
    }
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, head, body, foot);
    return { node, quiz, dispose() { alive = false; unwatch(); unwatchJob(); unwatchTarget(); clearTimeout(timer); clearTimeout(frame); } };
}
const page = Object.freeze(Object.defineProperty({
    __proto__: null,
    renderAssistantPage
}, Symbol.toStringTag, { value: 'Module' }));
export { CARD_NOTE as C, PERSONA_WRITE_RULE as P, SUPPLEMENT_LIMITS as S, targetShort as a, readCard as b, cleanGeneratedContent as c, cleanCard as d, cleanEdit as e, apart as f, assistantSupplement as g, handsOff as h, isPromptExtractionAttempt as i, runner$1 as j, session as k, loadCard as l, openTargetPicker as o, page as p, rabbitRow as r, settingsForModel as s, tapTwice as t };
