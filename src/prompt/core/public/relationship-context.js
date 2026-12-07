import { sxT } from "../../../textTable.js?v=0.8.3";
(() => {
    "use strict";
    const relationLabels = Object.freeze({ stranger: sxT("Zodl1B_i"), acquaintance: sxT("xvXjJVg9j5uxO4"), friend: sxT("sQqj4w"), colleague: sxT("1Z_d5s9zPyn2E6ezNX3NYF-G"), classmate: sxT("PZA8Tw"), family: sxT("nhy7P4"), partner: sxT("LQC7P4"), spouse: sxT("Xq2YBfFSBqz4uJ6Cs2G"), former: sxT("lHbrP4"), rival: sxT("SH1jv4"), custom: sxT("lJCvdKbd_57") });
    const text = (v, max, label) => {
        if (v == null)
            return "";
        if (typeof v !== "string" || v.length > max)
            throw new Error(("" + String(label) + sxT("4hgEprD8C2c-pCBI0eVZO4")));
        return v.trim();
    };
    function normalizeRelationshipContext(value = {}, references = []) {
        if (!value || typeof value !== "object" || Array.isArray(value))
            throw new Error(sxT("fYHu1-uslgbdg6DshuBUSdDl"));
        if (value.includeWorldbookNpcs != null && typeof value.includeWorldbookNpcs !== "boolean")
            throw new Error(sxT("AJJUB8S_MsRh2erACKIbn4SrT82F_4"));
        const relationships = value.relationships ?? [];
        if (!Array.isArray(relationships) || relationships.length > 12)
            throw new Error(sxT("wAeocKmUTig3mO-T3edmZ4vDm8Z2WMwNTBmA04"));
        if (!references.length && (relationships.length || value.includeWorldbookNpcs))
            throw new Error(sxT("7Sc2a9ybfNlsyvnZJEyLC9eb0QMWFuIMRv9akId9bBA9i1yWj1r5coDr8oNYA4"));
        const chars = new Set(references.filter(r => r.kind === "character").map(r => r.character?.name || r.name));
        const seen = new Set();
        const selected = relationships.map(row => {
            if (!row || typeof row !== "object" || !["char", "npc"].includes(row.targetType) || !Object.hasOwn(relationLabels, row.relation))
                throw new Error(sxT("nDeNjYYENwzFzoCyOJc2gmWnPel07lLo"));
            const targetName = text(row.targetName, 200, sxT("ZSZrJlzW9F9"));
            if (!targetName)
                throw new Error(sxT("WaTZMnW7X0ivkTf0lkBMYMRC6vV8p6zVxrIVw91hj44HhTqZd8v"));
            if (row.targetType === "char" && !chars.has(targetName))
                throw new Error((sxT("0KHQ9vhyd1afzw") + String(targetName) + sxT("lf-60T0Tcx0AfgNDvCmPLBuqEMi-jAuneClI2utNXsbX5YfJd8v")));
            if (seen.has(targetName))
                throw new Error((sxT("0KHQ9vhyd1afzw") + String(targetName) + sxT("aphRevXgGtufPFnNBokIFO6uRDTF_4")));
            seen.add(targetName);
            const customRelation = row.relation === "custom" ? text(row.customRelation, 1000, sxT("lJCvdyjg06y")) : "";
            if (row.relation === "custom" && !customRelation)
                throw new Error(sxT("zWuVSPZ016qQYuVPCBrSgoOBqVf"));
            return { targetType: row.targetType, targetName, relation: row.relation, customRelation, notes: row.relation === "stranger" ? "" : text(row.notes, 2000, sxT("4J7Zoe0c6Y_PPquw")) };
        });
        return { includeWorldbookNpcs: value.includeWorldbookNpcs === true, relationships: selected };
    }
    function buildRelationshipPrompts(value, references) {
        const settings = normalizeRelationshipContext(value, references);
        if (!references.length)
            return { system: "", user: "" };
        return {
            system: sxT("pUsET8pem2GEdrLRrj-YXAbVkgAoG58mSEXRnucZnwaQtcv3pG_zvYK2ojRJ3DDSbaDEDy1y5lRcqh6LHlxRjEjiEjzAEcxO2BEQAocEcr0PzffmsX9hI9odnyDogrQ08NqcMVO-klrXJZVpP4VEVwSeMj9657Yd5ap51pL6_bbpmBfCpcXAvabRQ0DfD3Id1WUCQ7Na4oEdNPqS93C_smu0eTaHZvxqbQSl1cgzfJkeCiy4qa700d7sDiK5EiSXRisZSlgUjlinTOLYPNHu9nHpiYCkTy3Z02dYbOxQsK6N8Sa1OD5tah5N-zJBMJ4EQNCG58m5hrEH-vlOfedoltMQULvTEqiNC7ldbA--PzWXU4QUbj6EB8inzYRAiwhOux2xnqC49UubPs7lZal4dVCTrKdUJ5j812Vw--i02DDTFV8_dhGYo1LqaUfzWQ0U-nxjrf3Xrqcewu_wJsZCzaoJJTvQcenzl_GA8imqlCwnjJotG1uQWjq22BWisRiAbMT4nFsGHB4-nQDlgRfHV9dp1a0a4Gq2N34D51AJNXN9EEzd0gmc5-YgwRy1jYDfj2r0I6AZQJrxR2115COZTbaAzhQFZ5Ine8DIauBn6Bu8vBO6D4DjmgfqdaWpSUvDiHoXPJNOI6h56IiocivPqLe2gifzXvkwHE3E6rpe1UpoKCFtFrBDDmAli3iFHccqNXmuwlJyQ0QKaxx8dzGLncVOgXs0ONhf7QuXcU8Zg9TjWDJrBxWDWlKICW2iIvXoFFiGQkstUPVIR12-QjOfz0D5-9BCYWe9DQvFgJAU688bYX9mP3KkR9zFm0UqJxhXu4Kp0cJeyVRqVE6fa09xEHuAmsHuZo_lrpvdW3OmG3gb9VoM1j6bWtlL_x99kW3GBb5EEJjk6oYH19fkZEsmGZOf6eSAA9Hlf3peyHutVQz3U0eV98u-DGj5P_z5D-dwxNVSSbRR1WodCfrciWFlgjUxfq99ZHblify4zGQ4esHPFxx7l7Fo9j0YUIG3Ngas7qdoa9Vk7ZFYO_e73dsxzO8Bg7JH7Va-eWggsLCSA0X0pU2CSOU0n0jmjmXdRS-xRGdVCb017zXc2w-cy4s9AW2po8dIPbrcLiZ-Ga9Qy6m7lIshFFWerMYoXtOFudES2Qz6DGbvTIziLTkiNyPtBYXF8mXluzBYQPODJ7bfdtyv4L-JCz1XY2Co5xfB3RtMrysxqNd3d9unT97DPdSeHSVqLq95cG9DBFflnMvK0Iylr2q57A_z09GMBzNX7F2hciGr4Js-E1eVH87sHQnO-9IZPyMj6j1F7AWfCQm5J-nO3kulNb29V32B10IgHjJCxgKxh8DHD6nRX-RK4o-rYIXDmouRNViR2vCKJGoP2cLxATuZJ7JUfbB_j41FlP86C-5VgH9XbREH7FAOMlmRCI5P7lSJSNx6wcBH6h08JnPppFDs_XfpZdX27oBvCvfh6zAsjpGEmwmmEeTfMsj5Y-swMVBodVpunHbFg1LkbuNOFzyERJ8OF_Yl7HWvTsTZJm7kkFZb2S1kBAvdeqdeOgcbUETlFdADTzsjiw"),
            user: sxT("2S1Lfv-wnE0xY0lezOhIixXlXmf") + JSON.stringify({ includeWorldbookNpcs: settings.includeWorldbookNpcs,
                relationships: settings.relationships.map(row => ({ ...row, relationLabel: relationLabels[row.relation] })) })
        };
    }
    globalThis.SuxiangRelationships = Object.freeze({ relationLabels, normalizeRelationshipContext, buildRelationshipPrompts });
})();
