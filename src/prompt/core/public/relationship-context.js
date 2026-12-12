import { sxT } from "../../../textTable.js?v=0.36.0";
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
            system: sxT("XCAmOu8CXwf_cOL-ZtV1U6JJFgrbzl6RUHwqdR8lsxUYDTNnoBdNXaQA3xukf8uqosrtZOHimaB__LJpdvkAIv70wQLDUzORZZZ354EUdd58cbDw06l1QIDbSTcT3lgCe8EIJk6mGRqvQM2R0P4biRR_3iLMrlmqhNVSszLqzHmGOZlYaXvEytNJV2qZUIaByGDux7DP1hWo8a3To64hTDuvoku3NF8sZYD8FsnwN8E0w5RjkdDm1aUg2ifuvlfUQEFOjziF7qLboP1Q0v3av7YfWz8cMol2joit0MMv1GBFrVFh0va67BiMgeG_z8RSn3gkE5SuTTB0qbTgXvRLs_bGFk8HaUdBmlOk44dOOqFrzbrPAjS3AFOvqynVMqJmdcNUBdzhJxoetjvto39hWlAEa6WRef7zW6dE-MSkrZG7wnq3Cs_NmxKnAuhJ6qE-Cvh3qqbp8HU7c6SOGyM5BwmPy_w6Pm0_ur9guse_05W87CVRbSGI7ZUIiQHR173Dv_4kPo5hhT3HYMEd20rtjTv2qOzFJs-x52JvLgEpBh06g9kvUDQnh8JQ7ZCqmyR-SB4D0QYRVJDyVnwNgUgQ1iMlq6_GFtu7sQWA8f0VVoDhcvcaIz69lyI9zCW_DBP20kZy-ibNiXm-XM8E6jZixcL9jgsCVmt6O4HXABv_7Al0N3jVRYGzNQAylAUrIi8Jpe8GRAwOGWIc6z5hCOyNGGY2Ml4kJ9ivCcFr0ANqtgHAkTfJR6ewXs8zHUS0NrR8mdqItm28qKUoYlByPDGH1IObJ_CUxipGNOoAWRVpSUSCv7bfr0_SyghL6O6FJpuiixz7BiX7mbzofFrOMToOx8Uvu36szngh-lUy0QM_T5MBQZ7qTpyAMwKKjjlduSQTzdN6bJ_1E4sgp5hE6BEdAveFd2PfADdpD0VuFrY5PNpFfQu7IUMwyzPzSmRfhwJ-wfHOK08Xg1_wZO5RUlU0Mzg6Yk0cydc16NfNSb5DEPFxr_8gLY7uMEdGDCYv-RGCc2PxlKnSwiDvO1mcTP1JAvlA_j6_cYJM10GIOhd9eT3MoIuXCnV67DcmUrZ4274ByFXeaUJAKMJLO21-kqm2S6c35qL0jDlk85LEBMr4J86hEn8dDtyErdro1ljNCz2mMnxxF7r1dSencdn3JKJ4wnzXVXFaMNNMI8SOk0vKeKgPsO9H0pgCo0mA6NsuM3svLum7v05yJ56Tl_OfuzKkzaTkO0EN0t_BXSqT_lKPjSvZ5ONQpiYxfIv43AuhStFTCWM18SB6DOTH9WIDKJar0zIMZWjQkNlciaAePBJOLFALIJ54umXL0UcmfoF9wW7aVJzrchmTGQ7yBWxJBTplex2GH5bmi5V-VFX7id25iDuNISF3DrjEBe89MJrTywnRJDkpz6PEswZdxlLJkjTI34uu_NYHpa54CwXaaJyjTxm6xTNOeQyN1mVd9Ak5dI-Bx2pFTydDfHTfkXLsoXqU8-R0Dp2Gu3MqpeHiVjlTYZ93WVjhTLJXZFsDW4cV2FOrONd4h2zymwpkdMKPTVJUrgb1NtF5W7MgUdwLxu0kr-ZZGVzQr8rnmnZCJL92pdF2fHqE5kJp02lraL1zJj5zJIWbjLnHYhw5cAlxdI5HSB_uqzZH2K9ZsJtceqjFiTKMYr-NS9M-1Yd50PobMDD1OzZASw7O_dETLvN7xE-8Z9Np3G0D2VIOsvMls9JgkVjzwLwsWMNcylpc03jN9uWG4ThhnqqoyG50wC7D0w"),
            user: sxT("2S1Lfv-wnE0xY0lezOhIixXlXmf") + JSON.stringify({ includeWorldbookNpcs: settings.includeWorldbookNpcs,
                relationships: settings.relationships.map(row => ({ ...row, relationLabel: relationLabels[row.relation] })) })
        };
    }
    globalThis.SuxiangRelationships = Object.freeze({ relationLabels, normalizeRelationshipContext, buildRelationshipPrompts });
})();
