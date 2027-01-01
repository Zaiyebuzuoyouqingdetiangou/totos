import { sxT } from "../textTable.js?v=0.84.1";
import { b_ as extractJson } from "./ball.js?v=0.84.1";
import "./idle.js?v=0.84.1";
import "./boot.js?v=0.84.1";
import "./chat.js?v=0.84.1";
const TIDY_LIMITS = Object.freeze({ personas: 400, name: 40, title: 60, card: 40, summary: 160, links: 4, cards: 200, tags: 60, tag: 12, tagsEach: 8, suggestEach: 3, groups: 24, say: 400 });
const SYSTEM = (sxT("oXnUsIodbQgDcfVqIVRVkAgZq_TMESaVfCvF0ilp-sTdunve8zPbPfaM7aEkJY_EA_2uB9cfrExRzjSjXIDb1mhgyhV3FKnaQFj_Y3boFWebnZlknTKE_XVv3QXIlsUGrKrkYju5Kl00kTgg1DU_AZI6z7lP-0ABuRSzXnHpFrFmr3aceryq3-wC5JQAb6R2CeZxJ59dh97mmHJCq_rDHts5yX2JIkwArIfkoqjFq3en9Cs7LHaNHefJk6M1dwytrUGzd0WG6NG9y54heZn9_b0L0qCjv8blnmqE4lB_P9Q_gciUbwLMUQ8ewwWcmMMDkMzRSDzA95DALvOpOOruavfK6JScMMs7KysTMPeaWWFxt7MXyv4U9HTJFE6FzbfU1TrQmnyx94iZMpvveBBZwfX3hPBdy5WZpTIs3Ob67LQLQ36LHNnWxg_4O0eU4wQuz_NiK5vTkB-SXILPHbV2RT-XXlU9XsL2Mz6ZzGLNv0U07jJRsN12u5n6yvLUYxtvREAN4e7hlbrIYH2_GZslhNSQ2eyrzlH7b3Pa9wayR4_NYjHD5o7MhhAhY3aNg-uzGCncjfB9U7OvCmwc25y9iKL6pKlVjlvBbUF0Cp08o1F-Re9VL_rsrCCFAVpHZKYCH2YGdWvyGhhi9aApPI2hhAAqf5EoMAPJfwaOIsfqdFOcBudd9n8G3Ja54uV7fp3C8Sm0E7HZ7Ab7nC1CIu8BCyOvV61pGsOo6VbmT6gCFszvmICoLpF_0JJOstpfu4ieJPamGsdOvEDsfyKhudjL1C2I8WMDzt02DCxxTb5dGx-iR4AyO5O4cmf8kI2FjmRwLtKmchudDKynXuFOLAoaiQI6Fk4ZnINlzfKJ8WQuh8eF4mJ5saqxNGWBAPuld2OiNywHIlb87BOo5QG2MkMTllJcL493vjK8dhrH7nvv5x7Z9XWgIZjvLOszKTqXBGlibx98bjhmLci9a8Jsd7C3RDOE87_7D1EjxId0SAYEL3REMoonJ-ho6oBfugVagr6pIMPHScCLOHOtzeH6dEswZShGOU6JP7OGkSkP5YC3GNVRypuk-Bf08JUKMA_gbEGBe9km5R9DaEuouaELguRZQWRJs2WAZqkdlKTRIdlY5WzdQbRR64tloDsH2kgALVH8gUj_EIwUmKDtZ0rhOsTFwcN_zbqZfKcuJ31zjbnafbsz4wrje7x_zJy7Ncx9l12Z8NL_yTd2O_cz4S92zGRkSpxqzvrMlgn7CUjV8WueFmPJNsxX5peUUN_LTwTkVvRXcKH8Xl2UqeuCYEoK6JWZ_cBTDqARPuPHc1tLEz53FH2wzQoGO621G31Mir-XPW0wFvkvvBC7MElA6-rzgt60EE7jBsdfglHrfH9BFhiIgGnoXipBcr7RAhCSxyM3F5X10o4O0tuABnieXi_CsBsVJtTBsr2cmqtuoQgKhZRWFXI07nwuE-DBv6PzntdGnxxACfq4DE2mCnlLpgPVTKwtkoI0Imp-O-ZS-mhQDZU2MsvJik6mSP7ncQMZGDKP1EKfwTeFiPbgMs0do1fXjfHubKPeVInroiLOltsmyZmklB8gWE9jV7J4dX6XD-RyppvEJQbdVmis22uKmokzDj6inqiOqUQtllFIQp2dOILzCNubrt6a0L92NIoOsddTNCcYMChn4PwqewhvA6Riu8flSk3m0mVUyGRbXiDQ1KOZvJgKmi6POcsy85F7Dkqas-F4l6toFEuY4_gEBUyA58PlSIL5O1DwfLkXlUWx5KbS3GJ_TzE5z1MfV46zp17Y9RlZWZI_t6YhxsMWqwerv50mH5amGTF2DJ0V6Ruuj-cWsmTnqseB4kkTvpGS9Fui39racVj6yEPnrl9b2887z_lG65blkv7lRBMvw41LoQjkbC-TiYf0GgaRzWev4D8kX_uYbsaH85J0aAvYO9wpqYG"));
const clip = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const names = (list, each, max) => [...new Set((Array.isArray(list) ? list : []).map(item => clip(item, each)).filter(Boolean))].slice(0, max);
function buildTidyRequest({ personas, cards = [], tags = [] }) {
    const list = (Array.isArray(personas) ? personas : [])
        .filter(item => item && typeof item.id === "string" && item.id)
        .slice(0, TIDY_LIMITS.personas)
        .map(item => ({
        id: item.id,
        name: clip(item.name, TIDY_LIMITS.name),
        title: clip(item.title, TIDY_LIMITS.title),
        card: clip(item.card, TIDY_LIMITS.card),
        tags: names(item.tags, TIDY_LIMITS.tag, TIDY_LIMITS.tagsEach),
        links: names(item.links, TIDY_LIMITS.card, TIDY_LIMITS.links),
        summary: clip(item.summary, TIDY_LIMITS.summary),
    }));
    if (list.length < 2)
        throw new Error(sxT("hglAQjHSKfrcslk-fRo7HudYWeLG4PLo"));
    return {
        systemPrompt: SYSTEM,
        userPrompt: JSON.stringify({ personas: list, cards: names(cards, TIDY_LIMITS.card, TIDY_LIMITS.cards), tags: names(tags, TIDY_LIMITS.tag, TIDY_LIMITS.tags) }),
    };
}
function collect(items, nameOf, accept) {
    const groups = [];
    for (const item of Array.isArray(items) ? items : []) {
        const name = nameOf(item?.name);
        if (!name)
            continue;
        const members = [];
        for (const id of Array.isArray(item?.members) ? item.members : []) {
            const key = String(id ?? "");
            if (!members.includes(key) && accept(key, name))
                members.push(key);
        }
        if (!members.length)
            continue;
        const same = groups.find(group => group.name === name);
        if (same)
            same.members.push(...members.filter(key => !same.members.includes(key)));
        else
            groups.push({ name, members });
    }
    return groups.slice(0, TIDY_LIMITS.groups);
}
function parseTidyReply(raw, current = {}, known = {}) {
    const data = extractJson(raw);
    const cardNames = new Set(names(known.cards, TIDY_LIMITS.card, TIDY_LIMITS.cards));
    const tagNames = new Set(names(known.tags, TIDY_LIMITS.tag, TIDY_LIMITS.tags));
    const has = id => Object.prototype.hasOwnProperty.call(current, id);
    const placed = new Set();
    const cards = collect(data.cards, name => { const clean = clip(name, TIDY_LIMITS.card); return cardNames.has(clean) ? clean : ""; }, (id, name) => {
        if (!has(id) || placed.has(id) || clip(current[id]?.card, TIDY_LIMITS.card) === name)
            return false;
        placed.add(id);
        return true;
    });
    const given = new Map();
    const tags = collect(data.tags, name => {
        const clean = clip(String(name ?? "").replace(new RegExp(sxT("8jvkOcnNs2zFocgzvPG"), "g"), ""), TIDY_LIMITS.tag);
        if (tagNames.has(clean))
            return clean;
        return clean.length >= 2 && !cardNames.has(clean) ? clean : "";
    }, (id, name) => {
        if (!has(id) || names(current[id]?.tags, TIDY_LIMITS.tag, TIDY_LIMITS.tagsEach).includes(name))
            return false;
        const mine = given.get(id) || [];
        if (mine.includes(name))
            return true;
        if (mine.length >= TIDY_LIMITS.suggestEach)
            return false;
        given.set(id, [...mine, name]);
        return true;
    }).map(group => ({ name: group.name, isNew: !tagNames.has(group.name), members: group.members }));
    const say = clip(data.say, TIDY_LIMITS.say);
    return { say: say || (cards.length || tags.length ? sxT("s0woD9EcN9bl0kWy6XMe7uDl") : sxT("J7RJ5pQnc_6qzr7ApQNrPvSyjHastgLo")), cards, tags };
}
export { TIDY_LIMITS, buildTidyRequest, parseTidyReply };
