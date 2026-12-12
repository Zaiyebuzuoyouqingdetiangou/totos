import { sxT } from "../../../textTable.js?v=0.38.0";
import { extractJson } from "./assistantParse.js?v=0.38.0";
export const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000, storyMessages: 80, storyItem: 2000, storyTotal: 24000, edits: 3, fixEdits: 8 });
const SYSTEM = (sxT("yDx7YDt0XVXLflSrG8dPG_-29TzyfzEi4UYwuLPrk2oyqXh7UXHNIeM4KD68DJ6190qPg6giB2PAkHpSnijnvDTi90RlERxlLP4VnXeCdDtIKndcPIK97CK_KrWsCrUVnW9zQq-pGuby0QwejnblCuml_0F7xkUfrUc-KM6iGpLlOKG5eB7Jz4sVfgtokQ0rKtkW4VPbaWbK-1XeNb9VdAXETskWuM4-WpefxpApsSqi3mB5dqFdov2G7Eg_cSBQ-0Pm1I_orGV6QREDdi0d5L5T1_PnKjAHjNcyChmSZtcMrZsD4-eXMvB-JRMhu2sjAI45Ag1erPfeP-drsaZL5ORAoFJ4qe4zIeD1AibRV9Jy0JnjxRSG76t0Jet2wgj5P1CIaRPSlOl4yVwNUH1UZZZlyHbo8JfOVVguTlMVWIDLzF9VZB7Va-mrJsaxrwmyzf0Uw3uUxOgPEbpPXXZUbRJbNYLgloVOCon7rKNFk1eLQ_-1d1HYDS9RRNgPC2hNUMXobpzDpThGiBubgiF2mqiOVFtEdhJ-OlZPWZWtVYI6Zj-wWhLv5KDcBGuk_QzRez_Mfc9G1aaLl5MFcXmNGLynf7k8LqFVqAGGTBoCS8o87tyovYg2boRPb2YcXd0g1Y1oxbZO5Z0Q9iKnO1cCaYJlbw71EjvUE-T3rH6xAlQjubbBFUUSuJdj3GWwWDwAym7RbXfex5yr7OJ13NOU6bL9s_HmEM_HKnwnnu2mlV5rEQAboEqp--YuzKXofiV8cQNxl1wCvpmB90GNNfEIlq_B4wo8UXBvNdiDpTWa4qlWu57z9rDSqRm4hZD-biN64pUY9X-VaGMn5lc2XyvF-ni2-nvhIOy1V0VMe0mE3jKzn2ZbdSEjqZX80eSaCHEjp-z1GvvYXvh7pS5L6VW0IwePW7WLubZ93Lh6AVVX-hYIXi239gjZVVbgXUOl0UjwVDywlD4L4wbrwkk7Mvikshawd8TD36sNSpotc0xaVPBMKZPjt78WbkRLTIFcHqSdoztuUfFGC5yspyEE-GTP5Fj_9bUDpI52Ci9hNCWW2N0yj2AEWAUk5jwTMXfViShJumDk60AfDnxffhfZsxXDZS8kFhZ1F-7Q0C273VR-WJ6VoncmqNCXVq_NLlFIMKhQqKg5ZjvNbDZ_a_u8i57RRSIZ1wN2u3eBs60G2V_IiQ42CR4DN44C5IBTPlPAWDxG7BTiEecxqS-RwxOsmmgpVRCwXheIXKzczuHXbHBuSZ6E0Vyi_PeEq7HVegsLjlRFXpVVh9g7qS85qIwZoD_x61HvR8aSrRHkU-YKUcEzEUFqj9CC5Fk9N9J6CqDjUvtLwNSPyhdDyWVCHaKKdxJ35PTiPnmVVKRd1opMvMgAwVNECu7C1nvN4AmvHAO92mBefbFUDf1LQIr3FGUgHKA9QsOblytnqn0XveW0oG4bYZhDy3KMF2pf4Hhx1gzK6g3J2lviUDxqhA_TczfouTbyrJXlTCpKkggHZ8Y9mAGaHqvjJJj9_BHLaLfJehIdkMtcqHv-ds7wmRhtL0-uG2e44vxSuViVu4qBY0dqkC19dVRXvks6O2uDCnGEtC7g4lcxMduKiR8dTEtfmZ7cMVAcX-c_aNqX6SGBmE9I2JMNKX_KWwMQFmatzgSXuFnIcB8T6tZCdCHK6hDNEdoju8lM70v7MXMxD_yzoyTcUV_e2cfLBxHjox8DHFup0Jc6MQChXHwUlxz5GAPTtX_MFVCPq--v01wssXYFMm_Oj15WwdTzMBCsDYZmjusDY6rS4Pf6eKywCAXNu3S2CRYk4WFz5cy85UVQeyXd7mFH07SB0HREqwMnkZfN_T3akezjmnYmh1gJTUsIB8OSqBGkNxQ1qYe31-YfSVbk4Er2IV3nuMhsXBKypOGP-LCtZrB6D2g0zT7YuXbd7mcB6YSVF984hm8sdlZSCOprJt-RG0HjorAjdwiqvn5eFbxONNQTlHwDSziSC1E64IzwQYoL07IxNcLraJIoTzz1d0Qppuhc7drFBHMJgqjn85iC_8ug1v_WUum4beKVKN8DVcOWqSzyFCNeFVSLaTk8GFcxVwJCRsPfZE-MjrpQrXD5JBqNqwu8i46KIkBn-3MPEnfPyGoLmIR-AzH3EYuG5m9oyiJ-OXUselBy45nr55k3-wO-Davh1sZWFbM1Yd_shSR9E2ScjUlkB1MdHx8jHMUUG7iK52zZkuIkkLhd6GsZFZMoERLn34g_kfTFj0kNJ8jlpjJZDcSElle2SSMeheCQM6RyVJipHkshhTo-RKagGdiswcu9ST6PzwfXjLNMg9utp0OLAVku7kg4XWy4BBhAMaQyrPSLIDwqU8Dc7iiH7ckpb8IiZXdzFAhxvzeLBx4UrlEbfUrXjMkgN5c7efTiLZdAnuQ3tKwmC8IU-8q66XCfshq76uAGpAg1SyLmjRiHxwiHEcEXj5c2SuyMWe_oQR6JPWofiC_9V4HKc9GeFi4KWfjrG8h5Grn8u6pvxrMCUxHv_WvxtWybyCHgFMDeTq2zQIpwj-mhi9NBTdWq_AGMYF_n93LZrkAiTI1iC6Xi7QpFQ7HHGwrLld_Xrtr3pFbfOis1llRParcxfrAaV1Dgo6oihQX4aax-8beGmLF0EhiFQvXuCLTY33Tz3p5NVEQkstT3CLiqCi4teNQXhoR5Wk74RAYKZHU2u2qEuWdXZl2VDMEARHSer7eKuyh3wkblRjaemGe1NXrAiZzYdfZS1rNeqUjMN5y93Cmp2xq4tkqakJXiqh_YidPozOZG1vYIqWWxbZJZTiaCVFJpt_9z7N3D-PY7rjgbNtp-X3vg1qIf4HhshNS1mW6xS1NBwmxMfOsF0FYhTeA5TdbqdeyBkk7_JstPodcZElwBegK2g2oinPpoKfgOpTxQUM7"));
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
