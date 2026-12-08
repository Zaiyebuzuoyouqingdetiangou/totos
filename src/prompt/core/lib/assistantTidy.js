import { sxT } from "../../../textTable.js?v=0.15.0";
import { extractJson } from "./assistantParse.js?v=0.15.0";
export const TIDY_LIMITS = Object.freeze({ personas: 400, name: 40, title: 60, group: 30, summary: 160, cards: 4, groups: 24, say: 400 });
const SYSTEM = (sxT("MqGUeMULL0zawjgHSfekbf7kPDq9MjpwrRj64MJ9_mRoTNJcF2VDegvwaYTxVmZHjUYmOcnHJGoNyyK0XyVcKKsKDe8iBaK0sII2wnwNu9BBZF49vVBaizsNyapToMIqxDMljsGjBamnGOAAIIQMizkw9YkDDtSEoStk_LHYGn4UqDkp35VuW5t5h53hQQGliuqKNEaq3M7ke7aBwyv0cyRAwg_xn2hwIPYXztwEbxRBDqCxklCX9yaMoERrHA4pegvsNEHY7zOFvJE6RtiAadD0b6g6Ybcn3G1n6i0-NjX7BEeI3Y22z6nv0SYCiCjy9eRBTro6AJNn69VlZI3H2D0XMuFoHHdnokhUc8W9XcKVHNXhJ4uzGFgAPAKOR8rjoPnTOAqfGzw-mEdvn5srSnwRAmRaJyCvHaT9kK9iPQIfeMNCB3OM5CFx_G7KbKC62voACBgc-6iktETYWhJ5cOQ79F3FrTKapsPByQKUdWXdqHknUVNm7XFCGjNu3nXFc2ME_rnGPzFzzBZLhkpFQzLJ8Y9biAIJWM1ECIKlU3XmcVPcOxhK9be_cicnfZ_VOw15edm4K1NfPtSVtFEwseP8QTBXG4U01rmbp6SGm4aYY97AwQKeBd33RXyhl3D0UswiIuvuoabTPahzu1qVcfQ0TF5Cz6SwV_p4UtVkwbfBhc2CrQhkgPJp4UBRBW5_W6TC9eR6xpzu0hYT3qVjJzZfTGuWEP5cMJYWkhhTD6JJnffYVybKi_281oqVEHJJ4K3A9wsUtGNt5ltV4A3_k4j6xLaIHDN44EGmPC8LqHciXin8cdz1xxvsy41OkBwXcsONAkh3wU4D84prowgkWenyh7B-Kbt3qA6jxqkMOIVf6yHgv0fYlhrSgJWTc1Fi0P2S8tWNY8_pBUpyc860qvEA5dTBnyPaucWHWMrdI6q8KXvnmn3RRGONqm1PltmmewJlyMl88A_mEF_vsIAfMi_rkZE-vivC6qKLEp04Rv-ZUcef0FZyts1m87Zg1ue3e6Kh4DhujMZiDF-zOvIl3c2BewF0PLR9VUE6p8idwcL6jbydDgPlLPgEjN1Jd907cyMRA766juqT_co9UpWzZTz-Ti7x5vrEGnJg7oHv1Z21bUSoBx1EouegX0VYgeLqr3daHpswlBD8efciyLlJH_Au3JeohkaAVaw0awbLPHsliYd_CWh_4tczPiI_bFQiqeWo8tKaAPNeEM9aIte_TEcIxCh3alv24Sggn0cAdjXq41XjxmU7QYQX8PlfRXh0uuwKGt9_I76qD9PW4c8GoydooiGLAFCUVICL5TW3FYQIe7vPVHqxoxAvmMxrsJAEYE9"));
const clip = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
export function buildTidyRequest({ personas, groups = [] }) {
    const list = (Array.isArray(personas) ? personas : [])
        .filter(item => item && typeof item.id === "string" && item.id)
        .slice(0, TIDY_LIMITS.personas)
        .map(item => ({
        id: item.id,
        name: clip(item.name, TIDY_LIMITS.name),
        title: clip(item.title, TIDY_LIMITS.title),
        group: clip(item.group, TIDY_LIMITS.group),
        cards: (Array.isArray(item.cards) ? item.cards : []).map(card => clip(card, TIDY_LIMITS.group)).filter(Boolean).slice(0, TIDY_LIMITS.cards),
        summary: clip(item.summary, TIDY_LIMITS.summary),
    }));
    if (list.length < 2)
        throw new Error(sxT("hglAQjHSKfrcslk-fRo7HudYWeLG4PLo"));
    const known = [...new Set((Array.isArray(groups) ? groups : []).map(name => clip(name, TIDY_LIMITS.group)).filter(Boolean))];
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify({ personas: list, groups: known }) };
}
export function parseTidyReply(raw, current = {}) {
    const data = extractJson(raw);
    const known = new Set(Object.values(current).filter(Boolean));
    const seen = new Set();
    const groups = [];
    for (const item of Array.isArray(data.groups) ? data.groups : []) {
        const name = clip(item?.name, TIDY_LIMITS.group).replace(new RegExp(sxT("NCXwqgcO5F1-n45q"), "g"), "");
        if (name.length < 2)
            continue;
        const members = [];
        for (const id of Array.isArray(item?.members) ? item.members : []) {
            const key = String(id ?? "");
            if (!(key in current) || seen.has(key) || current[key] === name)
                continue;
            seen.add(key);
            members.push(key);
        }
        if (!members.length)
            continue;
        const same = groups.find(group => group.name === name);
        if (same)
            same.members.push(...members);
        else
            groups.push({ name, isNew: !known.has(name), members });
    }
    if (groups.length > TIDY_LIMITS.groups)
        groups.length = TIDY_LIMITS.groups;
    const say = clip(data.say, TIDY_LIMITS.say);
    return { say: say || (groups.length ? sxT("s0woD9EcN9bl0kWy6XMe7uDl") : sxT("edRfi7TE6JPJtLN8f5VSJpz6EhdoO1bmftv")), groups };
}
