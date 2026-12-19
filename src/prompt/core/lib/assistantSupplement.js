import { sxT } from "../../../textTable.js?v=0.50.1";
import { extractJson } from "./assistantParse.js?v=0.50.1";
export const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 80, storyItem: 2000, storyTotal: 24000, edits: 3, fixEdits: 8, cardDescription: 6000, cardEntries: 40, cardEntry: 3000, cardTotal: 12000 });
const SYSTEM = (sxT("CUSvMmpr2fuH6U-7EuKilb_LzYwqmJ2hQT3nhi6YG9BTo0TFK9ejRxXbxxCu2g5_UUFbhctH4tBufmFI0WKTKen2srUHW_FjU27L1tlg7kKv8mHyD-NeBdQPq0jUDr6Rb2PcEabq2Iqd104hA_Hluy3ntD3VpD5x49431Ag_FuhveWvXZxMWIojQf8FYUdTmuBfXWA7cknqsrPHWLBZYxaatHA__4I1SAThCutY7WGKbqowkE9r5QP3c-XbrW1uU9_4Y712R059xIuTST0lYSHwdZGofWfPm4IPFGwInDL6-h7U4BBo6g5RU3gdTtGLtgWPGCHrs3SFHddJ8GaWMBxiA0MnI28MWo-7tgiz0_VP8_qHI5XjiUNZ2ZL0PXkzsue_wekUiVsTotuhHGP1X2DQ9MVo5VNFm7ikM-BkQTpKiukIUhj0UFlmxsp796GOQr8APgQwnr6G6tc7hfjf2BzmaKEuTCp_2GdqBRSn1HsBDBm_LrcjzYde8zkjwhGFkGHkebEAiT9hS9vzxRXHTXuSOhHUcF7Qido6jeU4oTzDwoT31m_GsgHW6l9dDD1Ttt-GTMhuuP4RsYHDK5TvZb3HDVQE6kLA5k4E1tKcjZNYUTJb4X_Nf7z-6xMY2Wns1fCCHsMX3IsPh8SPagMFYfe49Oj254-kF7ibp5zP4yOai_J42QVUnW4_ibP97TKzfzLAXcyS0eVU8q46YjjbCOsDJhjtF9NuG62BeQfGKFJLfIdhzJXvrWS2kQ1kD9f-248wJ7tManilUSfgcq40ip0kvtr0jLBDUPSHWI6PMqOgSyqkY_zMYHkZU-LuE1XpPJKb73BWlDp8a-bv6ibJt-NF8FBnOWHJDB_A1yz_VhCFGyg-bRgDFdVoun0GQaV14-37Fjs8jrUbG2zI0JF-wUyYwFVH6uiEHfeUq086xLtpuhkZARPwA1yWsES-TnJ5OQb50IxKCqLsDbICZevndKusoPTib-yG4yKOfiEIEyVCrfrGhNcBT_bRLtMlZ8CysIGVVgW8bRau-fv3f9Cb2aq9It4osl7u4m_lK1gTaqpijMsqf93H7d8uhPEbWPKV51cdfkwAaqG3VAKN1aAXwDLu_Svx6qniSVJ77hwdTbXRoqDtk8GKVv7l5ugTUKwd_MxrztE_cSakYaGMhnPbNKfVsroTlkK_EVuOOreLLbTTqJbRYF8Z8Bt665hpDNLcMuKncPSm3nBMCh_IOkSXtdZgQ7y3Q-Epke5WMskH-s_ihLkUQGqanlAY-QpzummXpKmHFhbDc_F5hDbXOT_eCFX1m-V-bu1Y-LymBWYc_u55BSTYDV8PSJ2Xe8yMDnBjskAWvY9Pg-vhrAeZMH8abpvk32gabZdMkqQ3t1NCQAKLLuOaZBR-be8M6DCZyAYbkOtck4MuaBwAfmRElwUhnyFX072ehROMKjLz8xFiVqIICVFznRGRgTxJq7wYdfSuBBb8-1Qutr-x-ThlA_-V2zJ8Z1KjMt26-1ISWaeLB0TzXfCiL2TxAc8XuAxQkwlWX5ups7mfKKtM29xgtA9h1pa5QI1CofNHxGwX5naAneifVeLHrb6k_-rVSgp8jGVmu_pw6GZp0koWAeXEjoBe8jAEpRW8iD9P6456C74JtllqGZyRRAhFTnKmgD2yeDW4XzLKz2ao4UFev6Ssjl4QY-RzHhi0pJddqUosEjidzFLzdV1DCB5MCGq0Td3ZFSyNOErZy-qrezNuzfKusnAVdkIZTjb70Jrg4oXtKpn4D6RVagtSEyopTrpTy5HeyS9AysLyFFxFmT1z_Ah15IZaKou7Y0N5Ikgem5Pz9ix2DxZsKvD98iNeWMWcJDaqJaJSF-IrfsNoEOIev1dgpSxjknncPsP1wVcO8rmkrL8S7CnLav80_LqbZb8z9uTV19b0L41HcxQh7Jj05z5QmH_N_zHG3IpMQALuHAzscNH1Kv1T2BD2yqeF_xfLMk2sUTdwm282uFAoLqN-bNNMou2yMZODVp781DpRrd8n1ZT_xEUeapeVKgS5yFvO0LOvPngrHO6LmysdDcbr6azWpKDEjQ1rF7ck7WxKq035IHgCz79Tpnx9uCfslbXcSCriPHcbRkfESeaj5ShNnitAH4IXEBf-HyjoooU5m6lJhs3mAUoAc90ChGQimAtpXn9z9lfki5OeXa0TT97EAMyvR1E7usQ_VBPBAUEHnJ6P6c1zM6VVsRueSyOnIDZfGg029bItog2k5C7jkillzXJYh4bnRzUPphvI9dm40AERJiZtNzQMcSwmnGf2LslPwU_lX2wf9v85_pCwKFY0grIVmaH3trb_XGSlBQxehB-dnzDRIkAoVh8Ti73GRCBdtyWVWPVKsO98XHUMGKBSfua2laDxCJG_0LPn9PmmLa4x6GivJJ_--Payrz5tXbX3naXA0TtjDA6OLtRt4nZaOJfe7pANG_3eg7NFQwnl39N6d_dUd9SHSG9eZa0QbrB7qq0zOH-S88OLLUAlGOLelx27D-RgF9Q-JHlIVE739OgEJzItbYGUd3gXPJFSnAvi9kfVY6IIk8K7UZhl39eyrxz-g8nVh264rQv-UQOtu6RMpHoyImJjDwlphDtu7vrNV8l19e3jjU01cVFFkKrJGQjDchQg9ni2p9Taj3eitzLn0btJCiv2zUjs3MrfCsSQxsGqkYGGNr14TfOjjVlFn7PCRN3gRoiYK5t_dItFhTU_cSti1a1wTURu6hOuTln491K6e0wCNjLnruGoMiNg4VU2853tOLv_I0bo5NTvzmKkAXXcx6niTBzpStG3HrL9EhilNmK_quTJ6JV24lzDSL0E5-i_2VOxFB1Z7XSKXxC18h040yuv5bknJ_m_HlRuf0hqS0dlfemX_1ZA9FqCTIl0rG8XUP3149qjuzkRcggj5yE2McsVOj2oPkyxTqbOoAfc41uG3Mo4a4EkYmqfUUlg0aZ09e76aYP0uaSgymyIRuHwE45eUEctx2s2YjkDBZp6v5cCEqTP3U9YhLgqVCPyOhVzLkVN0Qzs07n4sDi5VD4CTsFDp-sQZJjbc2xpliVW-0boUq40LzVybbLIvo3ILZqEHyR_IsCPu995c3RCz9DkAiUWEGdVLjQLg40DH20mKGjI51QaNvMlCLMTiq7IeX1xIj35pZXR6xKhcSa73nSLgwPStQt95hP36GyeRAde8nHUWMmeQjt4hau-8gDII6pNHByEeuHaebgj3LhH-QgriHnkD0cJaNhuTiJ0408ZCT6JA1ERHBzTqy-nALGgVM6fMtxLI-erFJY45CmPtLj1g5AkZHfQs9ZwOBax39mOPk5d4XO2EMKm2nENYXw"));
export const CARD_NOTE = (sxT("M9cN086SEiZzF7MSY4CBL-duZkbitv9cDiMMypXXGIPqpXcukDFrlXK8iVkDIlI8JqguKxxA7UIyVsWi9cnKaaaN_-l-UqVoG17hE2NxC3_wCM0jcDWknOl0_16LV8yZD2_Au8xpiHtYg_FOR7p-r4oLl6b083wVQkgSjZNNSUbOi8WmfzZANksSf-Mmknhb53KrSTME5ap0Lmf-Pm3puZ6V6wNp4yQtj5sgqyUENJLsL7CvB9_hPpWnGp44I_AJvQDh5ZeaVSE7sTChhZl9oGWcteEVF3kNR40z4XHUfI8sh-AuqHc9Epik8q6T3ahYDBFklGAw9d7uEYEgM85xYdCWTM25wm1u3kTLD34MqEieRoaFT2W8OsdurDoQH3YxCVGmWo4PHdhJwEzgXOlt-BRiCVcAyTkluL9qymmQP764EYSh_MW5ojEt9d42teT8xuZyD63uVyvnxpwfvCTTyD63Fde-cXU-_B-8xXfLJ8iG7sxjqeZvy0lp-PiGDY25189u00FUyUnxhg63als5wi3u2lpZl4kpTM6jfUzpqT3qPon4W_rgb-88dOz70EUs0gPvc0dci_fjW6zYc15qgbPQba5Eu4"));
function toolsNote(tools) {
    const list = (Array.isArray(tools) ? tools : []).map(tool => ({ name: clip(String(tool?.name ?? "").trim(), 20), note: clip(String(tool?.note ?? "").trim(), 60), where: clip(String(tool?.where ?? "").trim(), 40) })).filter(tool => tool.name).slice(0, 20);
    if (!list.length)
        return "";
    const line = tool => (sxT("XOk") + String(tool.name) + sxT("Xqk") + String(tool.note || tool.where ? (sxT("T67") + String([tool.note, tool.where ? (sxT("Nl9") + String(tool.where)) : ""].filter(Boolean).join(sxT("sF7"))) + sxT("Tz7")) : ""));
    return (sxT("4o_kWUOIx8q3tnDcdW4FS0BytE3OinLVqXOH_HB8uvZD2f_yWooE7gGy") + String(list.map(line).join(sxT("4qk"))) + sxT("sp7e8nCEOaosuJcywMsBis3x5dLdHQBv1rMepETarkMv-vTHVHJd-NCM_oapqv1LkR0Hd3rQ_PC__FwZ0ziQ3OIMymmhVLUz3gd6qPAArHv_yVH71QDQEGK6SSxc3o3ngam0zNlsSQa"));
}
const STORY_SYSTEM = (sxT("G1u-_Ms2dq_T8E4CXnBwyAIgMbIUTJKFXnoRd8vSFzvY9VHJr5dsUymSsH_1S14HrdH7bLX-lbp4D0gCHiE8MJIF6echCSWYXtfM8URlqk2bRjyTlnyxjs5pxUHJz0LTRyAnJZ5rNizBPFY9VIM4jkQY0OA1x98ue5tWLWFx_Czl9Wet6GmzmDx9Us6g823BKJlihUvSWvP4xwrBXUNYSs0XLlrx_5SfLY5xaWfOn5yMtWqxenNCZZLccKbDmReEELUgawKKRkSdnSuDRqjDbU1kC23sZDYrwpIgwSJC7TkPjxEHsC_4LRAAIhW3wKaY64QbtTEBncnByCxs4x8j36J8Yh0NbGvqL4Mb9AAe0oz6z3UEwdcr9PPAkHJC8d_2FKHfZ4b-TaI6OWdTJZggBtAJKwfWtn-I7pWj2c_ZwsMWd8KUHN19xUXSvO8UagIyukHFcaw8qa7iHLNqNnWzFqpwMX9GD8f5pr7lQs_UxTGrQ6LMz9qcXwKCaR8P_Si6huld5M3TL5KVJOTAOgCiin43KxkwJYTQc7tUQHkRPP3QTALI4c3MzXK6-1OF7eQw8sWwRNLRDlxZjBxuVnMpJGciVji45QRnjWLhqhtz1IQ2Xg1z3XlVgDWGu6ATPlHOLclpQhturHUGPNFUwcXMJTpt5JHPznnvnfd_tFvqAmEOpiUfUGfnU1rdx1MTAL6gcS1xAtspGtiSRizM0bZ7eCp1wbapNwDUYTHDDfNTffJ7QR6jwDylK4t_6ZeYRn8om-1WrilBYg5wuXxYdi8SyOGe60PTMDp4diLuYce2Bol9xTcu8kGLlHkC6_ZSS8d-WkF2glWFx-IHSUlEOXxp7FhZY-Jw97xPmaUHXqkRH-Bk_6JictBpqbeZY41JL9cxdDa6m3TK-QG9A8n-CbCvuPmq8XSWMR_-oCHz4jOm4sBqIBIKEMVFjIAvQ7HJfLFRBfTVFU_eNk1Kq3i2ybE-h3QwuS4l8d9P4pbcXQGdKp16g57TuiqskSWZrvDIu7LejqSocOK6J1fRfDopVENa4DEinu_fnLHpshhIYE4t1EL2y_Rf0ZCeotbiL_p06fxRsVmxXf2CckOxYNCTKwMC-u5BvFmW4w2FXhBktzVBdrXCxBROZsy29fsRLqDCc_1sZ1MWG2OynfCJteRkdcEWwJz8xDHfl2j3IZNdXQw7mhF-AVuUQF5e3zblBqd9r58wlxkPaR85h_LLMSN8UTazs6qBWne111cRzgQib21zJ_-XP5wn7xmSIJ8F_8l31EqoTP9BsU0wdbIYoxB15K5sFF8Hu0S9t55CCqUV8IAQGT5PlLPhVUJwPGdURb28gWq1jruh9NsscecGwNgHsXiN1lN4ghVjts8qWnpIIufd6rGnZg9qSIw7gsGb6uUn5sT8_gvnPuWMCjLb0DrXXyh0D73jF6KxCYMVGPSvKFxOePWPWYXJn0jwu0zss7hN-WZN3xJ0y47d3kWJeLacLiOkeek096lV4EG2xG02ERT-4iqyO5xuDoyTYw7ID9Xncefkgf4diKONXWvsUyNBP1rJifN2Gx1p8mQ3GXvzzFgKxpmLa0CVlWRcXP1HCIUttOj5CYQM7OwKQixgAo_PhNLRyeBKyHhdLqiBeToYOYFwYpuja1FW6qr8x-0CnPvZQMbP0dyFFrG6PnFziS-R1VthzFzIvFyP0JpUnJxgQKMobGWxxQsCi4yulsd9Lp-9ADHwRtgbYsefoiuepEaAEUYtSwryr8qYZIYPdudKNbYvE6w5XfaMYX7WRvzE8HKrIEm5977WmJmPs2_c81tIDY4ewKig68GZGs__FZmPFp7NMopESl3-UyU6FduleVwI1fgWzYgEiy7ZPHmJmw54GDF4xChDb4hrxI5EdrW2GxXX0LPXcBxcAGhGWT5PG5dLiCXx4470vgqG6SHk7nhlxnMHJKjlWrwDIKJmxDiQW4Tg-Tszsu6jpz7Ri85hMn-jIpHxxTuyvw6SdODO9xXTbYpG9EQT7u4Rs9ujHEg5xLNmfDPPKg4zOixX_1EQZ6zt6sFuHYVr3BBvV-EHah6RXCq26CchDBbvEqiQGBfWvcSTjcx0yDpetD2sEIA3j-f-s2nkCyYnc4ioJFJNCRUj2-oT5tinHs40L8dDIqSvnVM24SETnLI4cPjtrI9qzUL6bCm1GVCA643_19IZlytfsGDEbFyneF1wPvaHhagX7oG-tgl8trY4POiaPwg3Hq4-1ujE77IdyfcZhTVcxaM1EVeg7IhUZHqJU8tFUPs0bIwGvBwe5jqtXjpDA9bIL78Phj2yWInWq-5rBjaIuVFDPbSb42Wq-Kq1WhYn4M0iIqA5WK-3rRv3q1Le8vuILIVXuCp2q73UmeR3QksbkzU_2uz3DgFM8iMS7RipwvofXTMeZ1EB1pgeQkYgoIWAyG7bgZ-ZAU7nTXvvbtnay3Ls7-sj4v0FQ8XiYDQWWbhjxWK3AZ7JnVwrnarZS3P9tPHGJ45zCkfRlD3Ui39MB-1iK4AXlNviIcUFSr91F4H0bOPjFn8TgwjvC_XGjpp9JFgMpNoN6HjLS_mUY1PgsReiMrYf4UzehaAyQ5afw5nKnHedYFcYARz-Bf0OMGVdRC8cDqkXcct54yyCpiukPE0eu2wXqRcdXhLJzsAy0nKdRKLF065tdrt3L5Qxza6TtVNkd_XjIGI06SiDtTUaU0mg6nqSRRhQw7UzF6VqI4C-ugFpRJOQqork6dSHAmFY6Pn0zNkZkI-rD1ZA30Bq9nwA-Rk0ERzoriUaj1RhgiAhh1L99wwmZxRy0qYI8Wtx_gFxdJXwwoIPHkcLJ1r-AL-0ZPNB6aESN77hfa9X839HHJUt4BxZ3Yqj43ceBdA2AohjCHEntsyJaidakmxCP5sa92dTfG6rwLMKWI"));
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
