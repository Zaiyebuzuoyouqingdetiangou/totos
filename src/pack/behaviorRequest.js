import { sxT } from "../textTable.js?v=0.82.0";
import { cX as wholeObject } from "./chat.js?v=0.82.0";
import "./idle.js?v=0.82.0";
import "./boot.js?v=0.82.0";
const MAX_PROFILE_CHARS = 60000;
const MAX_MODEL_CHARS = 50000;
function profileSections(profile) {
    const sections = new Map();
    const headings = [...profile.matchAll(new RegExp(sxT("vgu7KzVbltMIkH1Lahwh2t9x1c654AWzM2JmqVvrmS-2johMHxZgPhb79Je4mGYhnF3gicLMAZQU2trPIhVUTqArC7VTf1-h_5bzsClCeqdVXyyTYB4MNSTG_W2q_8psxIQoTGjCbghSYmhIgxAWKgcWMDqu3tuwqOQ3PA-2A_hccUp3WCAK_KMjZDPsdiCXAVBXy4"), "gm"))];
    for (let i = 0; i < headings.length; i++) {
        const name = headings[i][1];
        if (name === sxT("OSjCgpD5UfC"))
            continue;
        const start = headings[i].index + headings[i][0].length;
        const end = headings[i + 1]?.index ?? profile.length;
        sections.set(name, profile.slice(start, end).trim());
    }
    return sections;
}
function buildBehaviorRequest(profile) {
    if (typeof profile !== "string" || !profile.trim())
        throw new Error(sxT("QZ4p_bxxLBjFzxUptZHi-QSfOQkw5VLo"));
    if (profile.length > MAX_PROFILE_CHARS)
        throw new Error(sxT("-VFFdEbJIaQXBil4LMZysFO0lh69sH2nKi1Ys0twO-glgjZo1B_6alkzT22MP1J72i7p-pjyy9G6fYrba9-D4f1IKN9"));
    const sections = profileSections(profile);
    if (!sections.has(sxT("ZNY99OjuNfI")) || !sections.has(sxT("zQuTBI"))) {
        throw new Error(sxT("vmzhz1r_2iYhomI9HJOCjfvVXSZL4ywxuyi5PFqmyr6N-xx2u7rVXH5cMc1wRZMaxZwQRyg3V3GKCI"));
    }
    return {
        systemPrompt: sxT("dHs7ztHKAELIuPnjFx33SguXvsPk1LFdAnh5e8ZwVXJnHWicb-Ra0uxRcEaJafTHu1NoP5ihA2dUoaEPq427nIwX5piWfTt7eDu-3m6Lg8KCe7FbosVuANBE4QssQa3YBBg3npC_uUVrcJITXQLKKcYJ13twhy634yF_8jjcCJitQ1r-_fqZFsTJ-l6KbsvAUO3vHMzhNO__PxuYEVEata-n54dD07PK6uvIGUJxh1ik71WCOejLen6lNxkqju0JlftfMz5CNc4uX-e597QhNEvh70ODBI6iX8aah3tuNE2wMAT-6BsQz5oJjuPqGwEvOL5O88DYzqMwjdTeOAwft21HF2GDa5edhj1DV68rKd68CTysU_hB4fK5h-Fhe9tKJDVRwhCkWi-Qr-yUjuBbXwzb8tdqKSLZ_rD1or6m9HIwtvHzOUrk6rIib87uncxNj5UGRoR9CB9pmhXthH7Gox1AkD7IlsHqFtimgoGolfxbGAqxVREsWLwN7-LsGZK3HenHgAqrLlTbxwlCdMuGPh1ZHCQO1wJZciHcFaYObxk6B11uCHxB5W0V_bsJHl5_EiJdV7xkj7n_W2P0ATdz7MqIsmtZ8z6CYaQpqmH1KqdVdMPrWTkfheyzfB_VhRTeL_p2ESjWgOtO7vhLkTG1-o6vIVyt2PeVugDmyo5_wIUg86rDubD1Ok65JLSroftQ7dfZl0GIAf3-INprGobmRPj-fR4xoqI43uoaVURkPBrRCGu1JeD6oGDZMWZrv8lgY01g6vML5NDZ6YH6xX6_pw6qUhh7Ip4tpu_sX6hRxFuSlvLG1P_SbckHMR1R5KlgSdk5-sWJRcHLdXJza4gpg0Dr-wowhBcJewrobxkOFneKe2XXazlFcsJ1gvBMyAKVQHI_AHJXZgLJ2XL9SDtudvRIMXS9CevyWqHGqhnKyShw9ay4f8f_P-8CvuDIAypnVgXMEwpIPz8IiBD9gpzmldgVNTbQwtL4RBpUkuxEJGcm4EMR_1AmfD6_MnqCPjRn-u8uaBo2Fnk4wX9m4ccof4cOBvH3t_Vo8u_JCl24FieDN-enHR0HmwWVMbIAB-uhRBT8o548L7IoTXwXAvaENQwUajoOhsjJl1pIUqSDLsw_NRbJomvGyOR6fXZ9Pr8CA05zSJUrT2NK5yMJuEfto5BsCjtLlPI7jAgicfFgGf6ZFfbbHCaagrriSK05H9mnmjbdf3E-y3M3dtTdTVMxtR1frOqWfG0BtitDtwpJAmbYv7zhjrEIWlcifLhPkg0GNmzuLsGlAI7p2mr9FE54hzMlXRskpJcdEnkn8dRdmZlzr_9XuVtstZBUHGE6x11ckBKqz__NuLPnhi39FsW9zFtDuZ5a72NlltT9fBPf2_4_1kv1Djq9FwOMBNvPhqNAtPxV6KFwY4M7HYTY2n3mcty-2t96hacz_7JR_6ABko5o-Mppz7W49fLy5j1BOaOsjxsDMquW8uY8KDYT2Dwc3waKgiPsIFA-xvswJZ5O-O_OOY5yyqXLoLCB0jgPVo83uxIHAVNPthp4axXEzxv5CthTnrymJQz1enR17JGXu2JhkIbSITdfvwE2btHU2F0zN3d_1f3Bq04bRSKgVvSpQpL2UtGiDg_AHiE99f5I876wOsklraNl2Iy8Kp4LvlcomzOQivUX8HtfvcOFK5hFfIPw9IuuO1kZx6Y0C8-HZZPFvSICxXJg1KYHPeiK6EQoMm5YdHwYgEFObMUlKdsDYqjmd4W-K23m2FGcnBmfA8ItmpX1LRM5t_ecCBSj_KZatTwIW4KQHoRQlGKtto76xyAo6cjNxtowev1ghQTm9xD9NgAMBr29018Hs-C18IXmUpEetCiJPvjth7RKWixXXZEospQHeNdbjYwKcVUQsecGicEQx-dUc_n3s8zmqxdxbitOZAIOv1NH1oE70SgaadM6zxy6Rgt9DaXj9mZpQKa8QcYeqpXcfwyuKuYg2nfexTK7mJh0xgsN0U-oTCaHCZzAbJqWArhhSQeXnr8KsDozAAdeUtpAZv0xOaDjBewELBc4j7Xo0jL6J5xpFQ0sSzI3dBreNNm76tXEmJX157P9J5pJtOj7F0FHCwjCgWekmo5C_WoIo-I_QYVzevUokm0aRGDhA3g7OUHAoZT9imIMQGExstklr_06ZCY9pJSxiDUvGkF8QKDZiCWBCXouqAtNm1mD1NoevlE3RyKbWj5TuHT4a9C0b-zLi0xT-RBH2CQGFKgK0d5zbGuxXWF55caRjzPgo4W1aD3YwzKNC5ES2FpajkF_rgSWe0QYXxUxrnWA0BHJ50g2UA8ulOceRxuk5ODiy-AP5eulGKxIMX3XcAw_8Bbvp26DT7warEHJWIKQmHblToKiSlHT5Df6vusOg74618LSQzi4VYpiX0j6k7z_K3tHRbp3e5qbRMCHpM4aetnlwWA6ieY9M5N6BXKWsL7poFIaUS0XNzXdRbNDwB78KaQhjJdHQQFiobhfBnAD6NtHoInOHYZPWOX6nweoQD-tz40YPnriEy9ABIxjRwJ4qSUdpWV5KRFiiG4_Ol5ttG7bBnhw225x5o1l3I8wN9NKNTA3jxOqjT154zjAIVDWcV8afpz6WJPROxBVsdufIfNKpsL0i2l_uXZnSkgewnczLdIfU8oFJBvCsQqUxDmBmAeY5gEmiMrm4yPhnfSS6vHtyvQgt3rpbcO9MGfrddECblplhE70mhu5z8No53MS4JMbOC5IcEwK3BM7umTmOmb6_O727FQ2fVYTRj_Z9iS4Upy8K7hrbWQ2qQ-N1hmsRRTytbTyXVGv0k7jCrGCnF3xiEUgxE6L_m-CLUQNrCz4d0u96l3UNl28OssaImdZYE8_wCVLzP2h42j0MYiQkjoaD3SmMU9ttQKVeJ57mh7OGhotxLrfBKzoJK1d7fc1Xdk8nV9t4jHzPtQ68EbKZR0PjjEPl1GSdPAP6JnVKhjbObG58P6dI_z1f0G8YNonFtggdbTT3dWMs9QxEmPAWBWjhQ4RVlgRBKdhwGZqrbCdcCbZmfphoFCN0UhZu7DQcKkWK-A4V4sGYGxtZ0coJ2Aqp2s-ZGJ9uTwF79e475P_59tFa471zv0QWe566TNG91ZhI5FL6fH90w5zfPPfeOW3pY4CVaVu4OjZnx9WAgE5GpVVdg44201Se_6kaMSzHWiYNw3zj6DVjOI8cGxQG1h1UT9DlQoeaJ9N6D2-faclMsxnXD6LqncKeQVOTR2cZcFXmGvGdm_rlagTifBjpuE4KAl3cv1HBPQSWYRkRzD1MUTVKtsb9_4GLuqUk-9rOrWJFv6fMcxHEm0bmBRgHsRFvZKg9n8-a3D8fzb1E0yHetaFSNc-Qx40dgM_Gkf87nyX2z_6R52UBM0JK-mHoA4_YmSADXcIPGC6YYWaYJI2GX2p636EZwO0BCWgwxdnLiodNHhpNBwq43z9XEEmLQuw0MZ9DW-S0Mk0c1ELXwiDuuGM7sZQOZsWhvf4E2rbBszIAIBZ_bUFnhsXAG7JDKzmmj9UNWmHK93O1229RIDxuIoptq9lvymtclarBprujrI7qbq51ugoz1ZoocjBBHmYIhMHvAmTPFBRR7Q5GtsHK0uZoZgBU0z-1CsjEdX6B1aKtwRVk7bJGxguHiKFQiqlMex-EhvDT3qwAArEeLDW63w0_M6a1o8nma-DrW66YEDY23q6Wwqm3rDHpq2dM_6RoiWCMLeWrUSC1EacYvW5B92QeD7tbZjdxl2n3dtCtcrqgFxc9FzLR7pp-MaAp3bxe0J6Pw1GS8dgcuwx2Lt-mWmXHa285gEFD1eUW0eILAUyptJLGWEnx4bf_o6XEIIaMdMfZxo8NCif9apaa_Ws6l-HDFUobkhmyr0wJlCUGhUetIqZlYgLuWu_6ouzVtqXjpqODHa9SBsPREoiVT9d53C66tnEQe_SN4HvW5W7Ipb4qpfeGvTJOLl6WChEUMklLnz3ctZV0_x7DG3yTv6dmcw7lhOo3bDR_VvEIWrzw9reVVioyrQnN7iLiWeS8lEwxOSsVVa2G0_TXZouUq51TdmCzO_2gb3TU0ko4QCCDussVAYKIPYOSnw9lD40db2PPtCmlzptHOQI1oz7GqHZOgh_AI_GEh77Oyz-LoKJD4DQH9ISOLQ06EqJc9FAemv__SK5yxsksUbp995fXF-zNJOYe9-rdn1rPXca_v8j9ZFL-WoiRd_of2dYUpOdePEsN98oy7HQFE00rYJM6hu29Vm4WuBoCHxGInFIj6NOdLpNnkFZRPVjKLurQcYoLAaaJENK0Tm7e3rGQpI1Ag-GPmHHkyiiSVuEwgmL2RVgSXKlQ05eEOqCPpdZi1KjDdxJJNCDqtJ7St5zTC6iL349K94JN3uwrXVYVsqH0UeEls21pAMx5C53Z4JtZoQcUjzjES7KCHQaEemsdJ56j1m8G3GdEBhbnr2pNAlNyIhWW-21AzyNIk37pgV5eoOcUB_reop7_3loOsMPsSO_k0tkzmVrAJG0uyXeIKppdS93DGaQ9Mh72Y989QhQFbz_WS5kjyRfojpfhp3FYtWeKjZRMMpBF2cTnfFqIrqWKVv_Lmozh0WzLMn7IVbu7KL6lWjSYYONAHewBklVWfZckl70RrO6Vskk6O7E3G3Yz4oY26qDdV0nmdgNuwuGisZGMB92GsgtGiNIU25hPJphOIR38iZHrlI6TtB7UxAWuXlyVZL8IkZ33rcqOBg02CrHnxBjE8OXWB8Xg6dx27tgigREVhz6ZJ9AW8TyVWWW6sXXg-8MvzACoQ9hn_7Y3MI3_vVMxnV3EqYz8Q4pfVHnCBzhaYXLk_86PtX3SZMH1TUqu79sQHpXQf9wzWqyDhhPyqIWtDmIF0OZRjjM_604-iz0m9jrPTfpka94QfVvJYNIrzYQzUh5BmpknkvBLr6VBo43Vq-GcfCiZN8nf09qUJOXyvtPB6PKIUkBd9lvT9ozmNjdTeVf5todXo_8Cncq-Wig5QMuRa_0"),
        userPrompt: JSON.stringify({ subject: { role: "user", token: "{{user}}", identitySource: sxT("ZNY99OjuNfI"), counterpart: sxT("iH0oph-X0rVG_v6Ydbo8V21c7esPKrqkdRrfJHUNSqvkZl1OVbTCyy") }, sections: Object.fromEntries(sections) })
    };
}
const normalize = (text) => text.replace(/\s+/g, " ").trim();
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function profileName(sections) {
    const basic = (sections.get(sxT("ZNY99OjuNfI")) || "").replace(/[*`]/g, "");
    const match = basic.match(new RegExp(sxT("d-a_QgXf1fodd4pHJSauEgC-JpB8hrAmNxvtp8XyRRk4KX6houMKmrsN2OuRRcSRZuu_3aRmKtWkhHNer7MHpEzFUVQSjiwloG6rvmRHPGbJaNlyKBOW2pzDV9cRo4ai0_wgPCqZ4D9Iockl9gDL00XQ"), "u"));
    const name = match?.[1].trim();
    return name && name.length <= 80 && !name.includes("{{") ? name : "";
}
function hasSelfAction(source, quote, section, name) {
    const pattern = new RegExp(normalize(quote).split(" ").map(escapeRegex).join("\\s+"), "gu");
    const subjects = ["{{user}}", ...(name ? [name] : []), ...(section === sxT("HY-Rcyjg06y") ? [] : [sxT("uPC")])];
    for (const occurrence of source.matchAll(pattern)) {
        for (const clause of occurrence[0].matchAll(new RegExp(sxT("YxLzvT1aPCm-KH54i4ZqpcdJxY6Zs-4zDzuhpc-hn8b_pPWsWtHxv1pSPLt3nMwk1i7bUhI5v1oBkfCV9okOxr3HZp9"), "g"))) {
            const body = clause[2].replace(/^[\s*`>•-]+/, "");
            const subject = subjects.find(value => body.startsWith(value));
            if (!subject)
                continue;
            const start = occurrence.index + clause.index + clause[1].length + clause[2].length - body.length;
            const before = source.slice(0, start).replace(/[ \t\r*`>•-]+$/, "");
            if (before && !new RegExp(sxT("spD7D8_VJuh7YMaERidHZXNP06EbEezOzs7ne4"), "").test(before))
                continue;
            const action = body.slice(subject.length).replace(/^[\s*`]+/, "");
            if (!action || new RegExp(sxT("hpd8poij8AiFzHUJCGAR4jK3oWHNbPYWUpNuwEX-fFL2Shg34BuwZSGT0RosAmAdqsqgE3ZNs2WLlWuxBzTxWPlXwHlAShY831NDzMUI4AYtEuvi24ZVPREymPugwTxwfNrWZqNH3PlWQI"), "u").test(action))
                continue;
            return true;
        }
    }
    return false;
}
function validateRoles({ condition, behavior, variation, title }, name) {
    const fields = [condition, behavior, variation];
    if (!behavior.startsWith("{{user}}") || fields.some(text => text.includes(sxT("uPC")) || text.includes("{{char}}") || (name && text.includes(name)))) {
        throw new Error(("\u201C" + String(title) + sxT("FdwYI5IW0PBIdjhgkbW7kW7-RBnvofc2EdoArv1R5dCzrJiHFp3F1UK-iw7fS7dQzQ19nDjrln-ZNNTQoLmcoQHq472pV3B8WqcIzrZKG44X_6LxpRlKFsuz-O8TiVyOVq-iXCqlH9VBq7VM9DXII1QrDHNZoSIGmdiN-A6vPh4G_MEwIdyeuqAJN9vExMlqTUDQNnroxUl98IKqXmBMQpvbYv5h24")));
    }
}
function requiredString(value, label, max = 1800) {
    if (typeof value !== "string" || !value.trim() || value.length > max) {
        throw new Error((sxT("nvvtG-fWDxeQwy") + String(label) + sxT("Z9O4UbV7My47y3WuoLq7CgBhkhL_rgLo")));
    }
    const text = value.trim();
    if (/\{\{(?!user\}\}|char\}\})/.test(text))
        throw new Error(sxT("_0oGJIH8_a7MssZt6r9ad8kxLS6CmWEE05ufNVA1lERP82kG"));
    return text;
}
function entry(uid, title, content, keys = [], constant = false) {
    return {
        uid, key: keys, keysecondary: [], comment: title, content,
        constant, selective: false, order: 100 + uid, position: 0,
        disable: false, probability: 100, useProbability: true,
        preventRecursion: true, excludeRecursion: true,
        matchWholeWords: false, caseSensitive: false
    };
}
function parseBehaviorRules(raw, profile) {
    buildBehaviorRequest(profile);
    if (typeof raw !== "string" || raw.length > MAX_MODEL_CHARS)
        throw new Error(sxT("XqL2isC_JraOl-oaQcGFFKvDDNac34Hur-wA04"));
    let text = raw.trim();
    if (text.startsWith("```"))
        text = text.replace(/^```(?:json)?\s*\n?/i, "").replace(/\n?```\s*$/, "");
    let data;
    try {
        data = JSON.parse(text);
    }
    catch {
        data = wholeObject(text);
    }
    if (!data)
        throw new Error(sxT("tucxhsSpe6vVHmCNVY-WvsX0DXL7wNzrZLBI5M3VP9p2UDioGkVH4UbW0qF0fKxEbJ4-p4"));
    if (!Array.isArray(data?.rules) || !data.rules.length || data.rules.length > 20) {
        throw new Error(sxT("dD8CueKkLGVPhY3eEb6KTS28i5LDIgGtm6TovMFXLXF_PJoa9OV-ZYC1ks6Odb3qT08DK7qTaDQ"));
    }
    const sources = profileSections(profile);
    const name = profileName(sources);
    const entries = {};
    const rules = [];
    const seen = new Set();
    data.rules.forEach((rule, index) => {
        if (!rule || typeof rule !== "object")
            throw new Error(sxT("AKkL6y9VH_fSUMKGCKIbn4SrT82F_4"));
        const title = requiredString(rule.title, sxT("rQU02I"), 100);
        const sourceSection = requiredString(rule.sourceSection, sxT("CpQmRppvkTQ"), 80);
        const sourceQuote = requiredString(rule.sourceQuote, sxT("CpQmR_r3R5v"), 1600);
        const source = sources.get(sourceSection);
        if (sourceQuote.length < 3 || !source || !normalize(source).includes(normalize(sourceQuote))) {
            throw new Error(("\u201C" + String(title) + sxT("Ru2lkjbAZytKMcgsdnJMDQ4tnl1cosy88DjYkfATD-U8Gu2c6gbcTkJm8ls0TrUi")));
        }
        if (!hasSelfAction(source, sourceQuote, sourceSection, name)) {
            throw new Error(("\u201C" + String(title) + sxT("w_u3S_Kc8YXRB0XSxZJ5yf2HcTsjk28iyFCEeRO28pXuFPxpv4kERuHSYOBL8eCDEs_AHbEqXyoVX0ss27x-e-Oxd67_6YXJ6kzhLdr133CRza_LjYn_gnzWzx7n5p0KFKGNfSh7aQ0vYP4-fAfMGnQ7lLOoQhUKlnZUlG00uFxFQWdouPKPxUWlidMea5cb4q0XsDZk_QArIX3vJy9PMw")));
        }
        if (!Array.isArray(rule.keys) || !rule.keys.length || rule.keys.length > 8)
            throw new Error(("\u201C" + String(title) + sxT("Vffc1bROBLmi9XOwnoLuSdDl")));
        const keys = [...new Set(rule.keys.map(key => requiredString(key, sxT("O1OJSnRc"), 40)))];
        if (keys.some(key => key.startsWith("/") || key.includes("{{") || key.includes(",")))
            throw new Error(sxT("WaT-0o0Iw4X8C7rKC_b3n_Ohox5TuzunDga5zm2ynbtCXFmId8v"));
        const condition = requiredString(rule.condition, sxT("rsLvgqEO3Bk"));
        const behavior = requiredString(rule.behavior, sxT("LgDunmq0C5w"));
        const variation = requiredString(rule.variation, sxT("mpagfiJ36Av"));
        validateRoles({ condition, behavior, variation, title }, name);
        const signature = normalize(`${condition}\n${behavior}`);
        if (seen.has(signature))
            throw new Error(sxT("O9_itfD7QfLHQ3TjYzekC8F-Ympyzh4YOicXxSo119vTm4"));
        seen.add(signature);
        const content = (sxT("lnSDGkPS7_cvGCKh2-fJ1j6G6hmHzH0iBC7eBQKdTvvU8rPc5tUqlAYkBzlfto6c3qnA919bO36d4gg7") + String(sourceSection) + sxT("TSFvyrd8EN8Qqz_ud0K3w4xFytjXiJxJery") + String(sourceQuote) + sxT("uvXTn9SazkKR17I_") + String(condition) + sxT("v3z95avGsbmQULOT6ka") + String(behavior) + sxT("uv4rbdLpNH5mKmI_") + String(variation));
        entries[index] = entry(index, title, content, keys);
        rules.push({ title, keys, sourceSection, sourceQuote, condition, behavior, variation });
    });
    return {
        name: sxT("9Aw9KWa_16UwYvsLKKLmLBSRqfI"),
        entries,
        rules,
        extensions: { suxiang: { version: 3, roleContract: "user-subject-v1" } }
    };
}
function buildBehavior(profile) {
    const request = buildBehaviorRequest(profile);
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: 8000, parse: raw => parseBehaviorRules(raw, profile) };
}
export { buildBehavior };
