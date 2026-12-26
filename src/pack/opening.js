import { sxT } from "../textTable.js?v=0.67.2";
const OPENING_LIMIT = 30000;
const SCENE = "scene";
const OPENING_SYMBOL = sxT("tn9DYXqZwpyv7ieaguToAO801nIRXAfNuhQuwh6URgRUwlzjxSbQgopJzj-a685TMqSdRt9-LnEq8vJzwlKrC7dGOzek7tVQIKw");
const OPENING_REWRITE = sxT("pfLQb8HthQVfc0q8MbSw5YV9_lUBPp2Z4iJqTpvyJlVUW2f48bl9LP_1Z_T_DWURdy6ngq2jAuBrAv9PCDaiwZdgfa9VZ7iR5zlNDW0G1ybYmOXs6-vjmvD8yHv89XxUrAqPs4");
const SCENE_DEFAULTS = Object.freeze({ healthMode: "healthy", wealthMode: "middle", nonHumanMode: "off" });
function normalizeOpening(value) {
    if (value == null || value === false)
        return null;
    const raw = typeof value === "object" ? value.text : value;
    const text = String(raw ?? "").trim();
    if (!text)
        return null;
    if (text.length > OPENING_LIMIT)
        throw new Error((sxT("owmvaPGkqHPrMRTbD6D_FbhFtt7qTaMCHdkFe4") + String(OPENING_LIMIT) + sxT("k_F2SaX2AAay3FNlrOrmzuDl")));
    return typeof value === "object" && value.adapt === true ? { text, adapt: true } : { text };
}
function withoutGreetings(sources) {
    if (!Array.isArray(sources))
        return sources;
    return sources.map(source => (source && source.character
        ? { ...source, character: { ...source.character, first_mes: "", alternate_greetings: [], group_only_greetings: [] } }
        : source));
}
function resolveSceneModes(input, opening) {
    if (opening)
        return input;
    const out = { ...input };
    for (const [key, fallback] of Object.entries(SCENE_DEFAULTS)) {
        if (out[key] === SCENE)
            out[key] = fallback;
    }
    return out;
}
function buildOpeningPrompts(opening, { kind = "generate", noSymbol = false } = {}) {
    if (!opening)
        return { system: "", user: "" };
    const adapt = opening.adapt === true && kind !== "generate";
    const lines = [
        "",
        sxT("NsvRrdf3Yaw6Xp6Cc7G"),
        sxT("JmvXaDs2ABMTEALQ4cUrF6Sejivy7DtFkbtc4Fxw2sSTVzy2s2e_jRo6ZbnJzqNPqHW0Ee7t389ESIn_y1NkfkedZl8XQRe-WmYSdIok7f9yq7wbat2m56QU1Xh2yc8v0aCd8L1uJSvfwqKv7RBOS2oCJMIPvT_s22pNODOlmQSTplIHNTTOOr3X2T9RWsv_IZibzsoLfd9MNjyQZ8-K4Enx4CFMqcJ5IGJD4UApwV2vQWhJJmJo_KfLgj9WyFro2qVmzeMYdlyfFaGZZHvyPEIhCzGcgdg_F_2KBw6D8KCNrJU4r6PCs8nfNA3hYa85DVlDIvwhQ6fO5jqcyUlii16SYhY6MKA_qXFyDrzotxXGLLWXnTxEZ9csYjZX1iisMqAuTnl3hi4"),
        sxT("5y-IQqFHhkIFq8_ALCfxz9PxZULmzS05_eslRwR8-nQJPo9szbo8zy_QYPx7pl1HUA9yEGhgby8-JSyraSoq-ougK2fS6TX9mHHMVBmn0MRmIWI2Qufxlr4iEqvN1N1FH5ftgNUdbEApnRIJzrOEJnVu3BLe_Lt-p1IxZPFDSZJ0Wh5XMzfUSg_-lRhIX4xBPfKIq6va7Fb27tW319W6UV0iZFan3koB_bxEbJnRR09MH58JurDzkRKIU1I-zjH8KGVg-Do5wuaDbsvWMj1ZRcyY-IZOGD6_z-uHF-G2"),
        sxT("yDJREVp86Drlvxtl96O3P22FyH8-9rmXgbtdJqU5ptQ3Xzd4KUBWH-XbCFFZHQaf5gc6bburxnXI_z5fMFxx2OTZLunBwPE8d06p0AdVdtmt-qjuVK6C-6-K4oVIVBMJbnymDugiSBeZeGzHXZKqOq_uXHNoRQKsJ1P3hqQPC1sGcV8KcUE8cu_x5JraDQ2s21HoBvqpRhtqkl_CD2bpaWmiSCK04XJZg8yf6Z_ZOmubUT5BOKGKmjHLxjm"),
        sxT("EnFwvh7FrVrr143_0tYV-a4UoQ4vH-RiJ4AezABDwMhYe29YaiKpQq4Dqrs3cVn_KWj5uGvAynpI6Djb5kPVWtGQxHj8_DeasT3hBa9L2EH3N4maK-5yIP1qSGrqF0WKaRVOb-cxJjxeHJOiqQLcA5KKBC8CMw3C"),
        adapt
            ? sxT("IS9Yn7BiGAsVpBeLKEUOCvHDR30L30rDlsws90Jn6YvmAwCFz3gSGXpzefMb89Uy7kuDUGyGoIG2Rrvj0QZNxrhDZvVJiuh3OuiG52WeSBslfDyAyA-M1UFozNje3-TMXR0OoJ1vVPi8gQOoVxCXHWmvVEAngdaIzOiuV4IwcdkRfJ3K") : sxT("CUCqgibcmhb95SgdmlItSKdfn2djkkfqlrZTVWJz8YclsYHMD3VgSJW6a8Apw9DIRMXQ_3UVvWwcPE_C5bOBqDRec6FOZMHc9GEFUnrY9G20sLl8hzUMmB9PAaoiSVbAX-gjfKOI3bbZYiXhY1le-9w27SrqTB9nkNh_wIux6qFCYM03lSrX31ZN82_BwocXEXTvxOHoFGcpI4JhT6GPMw"),
        sxT("zeR719PIT7DXA1Sky1YpXabJYT1gFdrtbU3QE7itohcPIQ48_Bo3GgbDlsH5ftVyNTJjVAbPlVAoKKA2gg5sco30-GDStZDE3SL9V3iyXN2T43QlN2t6urqwX13DmpeENSrQKnv64nsqZrSKMw0U8ajj4nVsObNMvRMbOlJ2G0U"),
    ];
    if (kind === "generate" && noSymbol) {
        lines.push(sxT("9ZbNhUxmyGIvX4xQNMgf8Mb9DIb4PEqqJ64_2gGvOtv2eXun4GzxYyYlEDWvrBmx_dAj-0vp8fstHkwJiyuuVQa6LDJuOWO19yh54tzVt-BL_61-NXnuEt5vONyUaQ5YSF_FrTroMVqeMsCtWhNrpIDuJSnqb2Rr9tpINajf4EYEXn1rMuYE47f0NmXTc2JE51DNwqRrz6eQ6ykHUKzAlzKy6GXVPWdNgPwnRNVmH-1JKjHTU3TuNtW5AX-3UI"));
    }
    else if (adapt) {
        lines.push(sxT("avjAFQqunyQ4xZc6f2TNgXl1pSjT2H-GH729I5-uva_-1UyfPHmGUjD01i8zR-OIAtOQpdjgWaJFJr-ZiUuM6gvP-loaghQmUI94MNxLH00wRLKtKhgRC2ZuUFpY4-IEg4rNt9DOUTkXSyjTT72a25GcGPd8xk3QAGWs53os8Awg_XUFMnUe6scDcApX8uLBioZegn5hbglVF5URb79RSWYW6y-apyD9xEbBlLOcCsCtb8K41rkkFW8wwvlH-EKbDs3ypwbxCydM1lpZOs3rkPtlI0uwBJh1BbKsfGE5-WRf7lgBzx7fr78r5wLq7LEkqTPg-Yg-AOVPs2y5M4tDHDoknJFLlftbade2lirtLX-j0ffDay7FYgtw_y8In0NL4vJB72cfT0s6dZBoSaD76SNQc1rTFXy4sj-gSpVn11wI1tGh9trVZBtbpl2Xyr4PaPY75JqHAWivoBRVJwZPghybKKaFiwAOxnYP_7nNsJ7PYFAos0kH_oHGnle7SZ1mScr4krfILVmriJgeTofc4rdROKjydnl6RHgnNd925r8neuYaMR5eEVlxJKL1lg8yfBsiyzuuDSuFoVJzoreloJ_qRMt25KtOfjd1G6YQDwU"));
    }
    else if (kind !== "generate") {
        lines.push(sxT("ozXrZzJlZktr5P83ftW3wTa0luAAJVhesbgdATJNRcV9cz-ZcZOtfIAwI5M9qZt8HRGxvfnBx7CNYD-7"));
    }
    return {
        system: lines.join("\n"),
        user: sxT("9fyJ3x0kpx6eeq1N8NxYyeTRTLdta5wwfZk25aD5ZEgBgr4rq8Wb_6tc65df3bCe") + JSON.stringify({ opening: opening.text })
    };
}
export { OPENING_SYMBOL as O, OPENING_REWRITE as a, buildOpeningPrompts as b, normalizeOpening as n, resolveSceneModes as r, withoutGreetings as w };
