import { sxT } from "../../../textTable.js?v=0.49.0";
import { extractJson } from "./assistantParse.js?v=0.49.0";
export const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 80, storyItem: 2000, storyTotal: 24000, edits: 3, fixEdits: 8, cardDescription: 6000, cardEntries: 40, cardEntry: 3000, cardTotal: 12000 });
const SYSTEM = (sxT("nSIJTt0gqQmTs04QQCYDGyWHiOAkrZ9HyxBDZp0NYkz2ARqjCsB21ifOoqcdyaSUKQqw0aFidrv5scJdS3KMBq-quFnLHxubBZEyBHPZEmdvHmuo7jm92Gpx2rWgzJ5ihI_CGODsDvGZCPm-M_FB2yOwJtjOZXPCLP21CcESwMvskW5EjS9GKFQtRsvfUMNG53SkPMpsSBDDZOEJwM3NkmITvAYsFUWl3T5HnD_ur6UveHowSoT3hkhSXkrl8Q0AGaOQLotvLR30NKV17tpQxU5cUorJzNQnrMplPP33xN_VSJNE8IQqrTAdjcZP0pnyNXbn5OXf4p2SDatA-hzQRs8D_u7ESYs70sEFNhDT1ZsaDM_ahqAzHA84aHAZKzpQQBW72sPb5F7AWKasvEr9s9wilqOAxecDYRPdeo1OrrN02lgwVSK__PZQsRV5fIB9DNUCnhew_ZipdiKCJDVtrtdN1NXlhQBLBUXsQjHaII7zYkwjEoMsOQf5gImwna2bQWzVOzZMgJAjLXv0tNqC37GThJXAiEHYLt6pv_-B8iqoF0kQALSrdJ-B1XzdGs9hsX2VTFXgu1pJ6VB5wCn7hNTv8Nni_HrBK-AE_3yb8IgOoKG18O6HSwKCkISuXpNuPhMRGlkbaGpFoRoKTpw5jwug32uqhbGdWDJpOm8j9cfuasgg0PqWRjx3-a7q_vGJMZRrjtqhnUeaGrBc-govy-WZ5qYkae95qRqT23TpTZ6jztVIOBM-IOmbKD_DHq9BHRKSZ24KRdT8vtyE70fnkdkCg1P5-54elIrcHiCafZvbkFQft6H4ZsfJHzDeQNLBSteZFbS3rvpq7d4vI6_b2QudwGy9j89I9ktnlrWsj-2_mfIBOakdo6DhqW2eD1C54EPXxKX6Z6GqbdB7bTKrcjl-Jjj_pRzGaWMfgBPCczecbqHd_QGwxro9lXXkL9RDVRZuhU2W5r2VabI_ScsGiA1fM_n87UV4qI7aZCqZtvGWbd2ifEYS41qLm-kNsdzFkIQyMruz0vz4P22JOwNCU4AULzfPLdiwTrbnG0f0-UbpClzJWfpq95gnyJdcVCNO_whQ3UAwRE6A4x70slD5wot5EtZAQts6sGvow6Q3psnC6miAOMJgi9laxMy_yHMBtIRDdJxcWB-LZM0ZCOGWB_rnv7Ge1B-AwNKLke8BU3rjtr-00CpD5sEH1Np8hA7hR_GlUkPR4C7S2P5GgazdzIUo2nY19ibpCSexqIiLOND5QUyY5HnC6EHvS03NBYbBcxcRfICZR_XCecB_gVZ1j1mwxH70fxrhIK9_LUFxIm5JxStxGkgWvuX4fQ3fJokj1MqeHa6Nd15PJXIrvr85msqYLWTQb2J3pvhi9IH5Ew6qxQctNfgZWuvdu9KCl1h9NALmk8x5TSruSmHuvjUUb-4UquzKf0huoEqaqQdC6vuQmsXWfHHzuWQ4_imZqY-adU8Mxx2S7_A2NkWpivPkP0YtZ8wDxND6ejWLQdgeKc1Ljyw9Y2-F0y5uxJpB5NB6RB6dU_o4VaPz7yWt8MKX7noKbYcy-diy3XhSLTn-VQOyJYOYPanP0URxDpyKuzAU3wwV7rbqWGDyQZpOlXhkmo_ENRipM10WwTLRqePNr72SBwMJqN_uKom7lPfq8ypTkCS9Y3VO7yjnvNodKZun7g9oJRFsuMq72gadGB3t6f1FpJIQ9UZl19rC7UjxSAWyLGlq58pAdHdKfylOtFuMLX2z18aLtnZg7s5SmliV8CmxdqCGOWCJ67y9-5cdynYtp3EwlgyTytbGQZZts0VQWuKJsV0zFb6sS_WimYApoLdsifk5_ur1bE0STa_OFPbl7N_R0zxI15B2ZaIXJE5pIMNDJnMZV1kTwRNSqr9q5-8pSx42ewePar0Dj2zz6Dr9oVmhOJXyXAeqO4oYn21S4VkR4SlvmMhDAdvJF3chcFBBqiQQPSprO7m7ODQaVLYL4Ds1_Ord0rEG7Pean9ICAYdJFVOZSDpGo3BIpry0t3jIu-k1idf7nfcKvIcpJ_lCm1nFpNbGdmBNQvW0dR_TW_VM_aVI21YTUSTH3MvaXS6XXcpm5RsVZ5Krk9Wz4yzR0E-aBS3qgnoK_UyzCnXyNSBJ7h7DZRUYsT73MhE8CS8sAMbDqQBdwBNi2DWJahwhiVTDeAfiDI-uz0wV644NYCgWz-Ma4uoXaYKn9HLuHGiYo0kLr-4-Z7SR8YDAqhES2yTU4JjR7lGNo9xFCq2faeH0BRcCiS-AJ3i_ioQmFqBDhGDue6gGqJfJvLruwR_YsTd6a6JEbNEpgC_-SYQh62zLqYVhKK7dtgbtVW4-ADxQ0VaF8ZtxDGxMkmHWW9fUz3V6VAfcj0i64rjoQJ6b5nEnb7Pnql0Gjc648Swoan4UbTNRBply7wTZMPW3TXrWLoAeNsh9DBWD0H0tBhuK7jeaj_swMkFBZG6HAvp8KrrOEC9F_NGV7INZDcQHlVnRun9P59qWtUkY4wCGyoZ4Zgl12ijYWD-Eh4mX0hHJZ8H112CeYnWaH0hLDGQRbBxiNd06OP7OpLSbYJuuv5dZLSqDDkt5GM5wqb5IboDG8ZBVGQ_YUi5HKggD4czYDWrA_5tSbWmfAr8IoGDJmZpcJIpAtTUUJuv-MVNPaiorm-dkugu2f-Q4HCN6HKwaKv1PeO0sXXyVRdW47oSaEjNCPf0IC2Ioen7BwQdXW853FglCd7AUPvewrJVvPQox73Du87Ta3CPkHRXRLxisYJ4zbpZ_IujiqGDNuUkJxoat37YLI_OnCEEkYHI__Z5ayZqNpNn4nE_Pu3PU_QUJFfzhZyke7YS0tNhDJeC4BI2mRIdLt7U0RJPgr_W7ZSnqGAKWFdCN8kzL3Mmj9_ujDBcV0M0DKh7i5RhxNfMMbNXVkiC5zggambj9OooY2eW8487b5xeuRWSv1WbVuNacT9DuYfV0HasDpOWxnik42qxISs0wSNVtEH5_0ol2ityinKzJ2Uu9bE-RWJNOI4dVMVqaU362CnUJX9_OvOlJIYkdVcR6zHNW9fg8xCxVWERlAagQCjOa63uMUpvWaKTP40DbFHFFJ7jmiLHYtkNlGX1NdLE83hp3DDkoPVqQZQ8qDs3rrQLbuzg5O4Gpl70VpUIYa_Vo1vmKUiKBn66M8WQ9_6R-6fl68T4ZSntzvDnC8CCldSQgja1D"));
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
