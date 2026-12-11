import { sxT } from "../../../textTable.js?v=0.29.2";
import { extractJson } from "./assistantParse.js?v=0.29.2";
export const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 80, storyItem: 2000, storyTotal: 24000, edits: 3 });
const SYSTEM = (sxT("TkJqmpDKfqnDDmTKFGMxT0xaNQl61rqqeyEGuq_N_cjsAjGyPXDvoSUN4QZPw-INgotMNJSsV2WvkfhyUDUpCsboEEb7Dyo0Ljw3MZR2vWTKmg-qUlhhP5tD6Ed8hvv403NvKV8oAhEMrxcqG1SNduCgqIolxMrXW8PLWhJ-yFiWttDN5qapN9Qv4SsaH9yQrqe-N1PqQMBlz913_l8-eiwX9S28Hxy2SwE6Q7vCz-p2oBlr4Llca51spkyTPOxcFeRADriaBH0LBinmdO-anLvmjhtqI7tncaKyPp6ceAuScGnxB-r197qduo0gR9zvGbNZgePB_JXXbe_E7KrhXyFIrfya7TPtvm_LjpjfVNqSEQ8sI_RKycX8UI4xufyutspX8XFihsvLmjDecWV98AzWbPWmtOuhxVFeqQbfo75DieM2icggm0WMF2AdxWoGCH169zKqNdIL2vXo46LK7DGm_l7c_XMMIf9MsLe-sLEqccgsGAQSu-X-5RD7TOvan-bKep-PYv134_xf-xYwczuSZ8Y_45FcLeIbhJmoQ0GweBOTnqfm61KfDoCUnbuTY6Mtx6cEBiCKel1_Rt7vaqWY7R97wgHz9wpYvwJEkaS4Ge29wsjvzkUxlHCqKXAv_XDvze91fTYc7Ia2_FIkAzzqWEvmA7Z_qjmWmlxG73uAEpeMM1_gE8O3iQDmYqarfP4o2wyL4wlk1SXyCzPRkslTapvgbDUhlDA_pWJ3075kPtk7b5s2Byf5iQborM5sYwey4jHuRxcn6U8E7Xe7lirx6yNwimRBBki01w1ypaTgwIWUpv3GkSa1-TCiN3uwODZ0zhBbn0MvQvuVCeaZ1lSOeJZjSW5y-cCheuWAfNze8dKoRK7UZ3SNOHqCOasmycgNHcNVUoy0bEZWV6GQP4vv7dzFSIvinD-356HCmv_cvGKop0K2ozyIqC5NZfjFdSLKXGIZ1c-IgQfixo4efpJvqPSZqkHFpoIoRFvUp-0bHKv2apJ-FTRWXViHEOUTtfnxdfeFkvuLa1BGr6NXBlby2AC-4t-ES5uQXDIpJSj4RW9IXlgsPzIYSWAjUGiIKnWosknO-PBiocMHlGE6KiZfeL5TZtdSSpjWDxxFtYyP58o5BK7X-3twY5NEWj-oQ4UCcwi5VJYgK4l87ihKKYM3uwXKC-tAncNq-QHR5Qw2cie56MxcpyfF_AYgoAzjA9YiLUDY5F4T72zpkLejirLufin0o4ggZ5mvNLJZyhNSvBpSJuRr873UzY30PAGWhBSWivSPvXwx8MEs7TS0OoBlvjIXOb54ErLUlwBTkKwsxX-pwqzh-npO4LCSt1AMenaJzey_kkEDmE7Ah1WFST4jI5js60SK6xvePpueK-xgBdau4whH42-oFur0OFWhbADcIdz4zhtYU2EDr8gzXOiU7blgMczITtz9RysR5UY4V59finTp9-lVyhc4O8wh3zjGGpUqg10e5zEhE1xJxdY2jKzwnzsvmMvQRyKvbiSMcaViaA13ncYwxDeTum0Y2DdovE7DSyiwqcUO0LNWApochbmpK9gHxHPQHNcSSA1H8bn9N4Aon67Bp_1PNKPDFX5DsZlRXLS4Ndv26GBakPCajmuk_VbfOMILp8PGLJ3Dj07CnLf6DOf-g12dNoSjz85mrZhSiq93hGaAEEHR9nn7fVbOCr36xEl7kcYyDUA-ZJoLFmKo_EA79_AWEUCfiZt0rw_4FTpRNCr3LaZTUdexSwLgowcyl3gSiDtyIonA8t7dlZc0aH1zpHnfPvcXSlrWpD7tLiRQgL247iU0MCcyHLNU2biq4NGhnL18u_W2wjKNXkwWuQDYQ-ieQB8pen34ga7Xv3ayUE2lWeZtQF4YLQ77O5RmwBvzlsL_GKOEfThMH1ok7lLgo88AhKhngZPp7NZ_WRdUuWQS5Sl1sOgEgkOBTwH5ScULLHTlfew-Ah_SuCE6pKOKWTHDj0BUaAAb3FINoXRo6-i8HxMjtLIai_fKntwSuBUb5e2YGY_nKuuZqPVV361neuvpJsFcuFrGtfgdAK_h_3iIf4zeWiYJAn22QiZjB8egVzQJOHekOpcotYXUxBfhCP257a0V85l9c5qb8b2QCoWo-KjSfvHnVtPZ24Ko0PfgHNQ_cc-_JsUu52nakhR9-w7CAngngPnKKuYqo1zfPy"));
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
export function buildSupplementRequest({ parts, user, log = [], story = null }) {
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
    if (story) {
        const messages = storyWindow(story);
        if (!messages.length)
            throw new Error(sxT("81eOoYh3YnIPvbOEBI_1Vg_2X9aZKWwkte2SJlU3"));
        return { systemPrompt: STORY_SYSTEM, userPrompt: JSON.stringify({ parts: list, story: { messages }, log: recent, user: said || sxT("WzIMB_f6Kn19XZDceqG") }) };
    }
    if (!said)
        throw new Error(sxT("684svY6F_ooUjfORHlhZO4"));
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify({ parts: list, log: recent, user: said }) };
}
function cleanEdit(proposed, partIds) {
    if (!proposed || typeof proposed !== "object")
        return null;
    const part = String(proposed.part ?? "");
    const before = clip(String(proposed.before ?? ""), SUPPLEMENT_LIMITS.snippet);
    const after = clip(String(proposed.after ?? ""), SUPPLEMENT_LIMITS.snippet + 1000);
    if (!partIds.includes(part) || !before.trim() || !after.trim() || after === before)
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
    const edit = conflict ? null : cleanEdit(data.edit, partIds);
    if (!say && !edit && !conflict)
        throw new Error(sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || (conflict ? "" : sxT("oq9hd_89rWIBqw")), edit, edits: edit ? [edit] : [], conflict };
}
export function applySupplement(text, edit) {
    const source = String(text ?? "");
    const at = source.indexOf(edit.before);
    if (at < 0)
        return null;
    return source.slice(0, at) + edit.after + source.slice(at + edit.before.length);
}
export function addedText(edit) {
    return edit.after.startsWith(edit.before) ? edit.after.slice(edit.before.length).trim() : "";
}
