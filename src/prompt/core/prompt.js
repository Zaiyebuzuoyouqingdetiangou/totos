import { sxT } from "../../textTable.js?v=0.32.0";
import { PROMPT_PART_01 } from "./prompt_modules/01-safety-intent.js?v=0.32.0";
import { PROMPT_PART_02 } from "./prompt_modules/02-core-priority.js?v=0.32.0";
import { PROMPT_PART_03 } from "./prompt_modules/03-mode-controls.js?v=0.32.0";
import { buildGlobalBaselinePrompt } from "./prompt_modules/04-global-baseline.js?v=0.32.0";
import { PROMPT_PART_05 } from "./prompt_modules/05-plastic-core.js?v=0.32.0";
import { PROMPT_PART_06 } from "./prompt_modules/06-worldbuilding.js?v=0.32.0";
import { PROMPT_PART_07 } from "./prompt_modules/07-gaze-filter.js?v=0.32.0";
import { PROMPT_INPUT_TRANSLATION } from "./prompt_modules/07a-input-translation.js?v=0.32.0";
import { PROMPT_PLASTIC_DECOMPOSITION } from "./prompt_modules/07b-plastic-decomposition.js?v=0.32.0";
import { PROMPT_PLASTIC_TRANSFORM } from "./prompt_modules/07c-plastic-transform.js?v=0.32.0";
import { buildVillainessPrompt } from "./prompt_modules/08-villainess.js?v=0.32.0";
import { PROMPT_PART_08 } from "./prompt_modules/09-anti-symbol-pile.js?v=0.32.0";
import { PROMPT_PART_09 } from "./prompt_modules/10-anti-ai-template.js?v=0.32.0";
import { PROMPT_PART_10 } from "./prompt_modules/11-relationship-tension.js?v=0.32.0";
import { PROMPT_PART_11 } from "./prompt_modules/12-user-input-lock.js?v=0.32.0";
import { PROMPT_PART_12 } from "./prompt_modules/13-hidden-rules.js?v=0.32.0";
import { PROMPT_PART_13 } from "./prompt_modules/14-prompt-extraction-guard.js?v=0.32.0";
import { PROMPT_PART_14 } from "./prompt_modules/15-output-format.js?v=0.32.0";
import { PROMPT_PART_15 } from "./prompt_modules/16-output-density.js?v=0.32.0";
import { PROMPT_PART_16 } from "./prompt_modules/17-content-structure.js?v=0.32.0";
import { PROMPT_PART_17 } from "./prompt_modules/18-output-style.js?v=0.32.0";
import { cleanCustomLength } from "./lib/length.js?v=0.32.0";
export { CUSTOM_LENGTH, cleanCustomLength } from "./lib/length.js?v=0.32.0";
const DEFAULT_MODES = Object.freeze({
    healthMode: "healthy",
    traumaMode: "off",
    wealthMode: "middle",
    momaMode: "off",
    villainessMode: "off",
    detailMode: "standard",
    outputLengthMode: "medium",
    adultBodyMode: "aesthetic",
    nonHumanMode: "off",
    analysisMode: "on"
});
function safeMode(value, allowed, fallback) {
    const v = String(value ?? "").trim();
    return allowed.has(v) ? v : fallback;
}
function normalizePromptModes(modes = {}) {
    const healthMode = safeMode(modes.healthMode, new Set(["healthy", "tragic", "scene"]), DEFAULT_MODES.healthMode);
    return {
        healthMode,
        traumaMode: healthMode === "tragic"
            ? safeMode(modes.traumaMode, new Set(["off", "on"]), DEFAULT_MODES.traumaMode)
            : "off",
        wealthMode: safeMode(modes.wealthMode, new Set(["poor", "ordinary", "middle", "affluent", "elite", "scene"]), DEFAULT_MODES.wealthMode),
        momaMode: safeMode(modes.momaMode, new Set(["off", "on"]), DEFAULT_MODES.momaMode),
        villainessMode: safeMode(modes.villainessMode, new Set(["off", "light", "standard", "strong"]), DEFAULT_MODES.villainessMode),
        detailMode: safeMode(modes.detailMode, new Set(["simple", "standard", "detailed", "ultra"]), DEFAULT_MODES.detailMode),
        outputLengthMode: safeMode(modes.outputLengthMode, new Set(["short", "medium", "long", "custom"]), DEFAULT_MODES.outputLengthMode),
        customLength: cleanCustomLength(modes.customLength),
        adultBodyMode: safeMode(modes.adultBodyMode, new Set(["off", "aesthetic", "detailed", "explicit"]), DEFAULT_MODES.adultBodyMode),
        nonHumanMode: safeMode(modes.nonHumanMode, new Set(["off", "on", "scene"]), DEFAULT_MODES.nonHumanMode),
        analysisMode: safeMode(modes.analysisMode, new Set(["off", "on"]), DEFAULT_MODES.analysisMode)
    };
}
const MODE_VALUE_LABELS = {
    detailMode: { simple: sxT("9p25Ay"), standard: sxT("rQEk4y"), detailed: sxT("ELKkY4"), ultra: sxT("tXqdvnBe") },
    outputLengthMode: { short: sxT("Zr9"), medium: sxT("Ys4"), long: sxT("cHf"), custom: sxT("o1Kppv_A") },
    adultBodyMode: { off: sxT("HABl17LD"), aesthetic: sxT("BYzSjI"), detailed: sxT("fhKUDy"), explicit: sxT("ppPXt4") },
    nonHumanMode: { off: sxT("HAAtSBjc"), on: sxT("aH8sDw"), scene: sxT("0LB9F9ORPE8") },
    analysisMode: { off: sxT("8YJxKy"), on: sxT("7ZWOqI") },
    villainessMode: { off: sxT("8YJxKy"), light: sxT("isI8X4"), standard: sxT("rQEk4y"), strong: sxT("NhRDQI") }
};
function findSection(text, startPattern, endPattern) {
    const start = text.search(startPattern);
    if (start < 0)
        return null;
    const rest = text.slice(start);
    const endMatch = rest.match(endPattern);
    const end = endMatch ? start + endMatch.index : text.length;
    return { start, end, text: text.slice(start, end) };
}
function keepOnlyBulletBranch(section, selectedLabel) {
    const commonMatch = section.match(new RegExp(sxT("gS2Fku-MwM-pY8OnjpVErI4GQaf"), "m"));
    const branchRegion = commonMatch && commonMatch.index != null
        ? section.slice(0, commonMatch.index)
        : section;
    const commonTail = commonMatch && commonMatch.index != null
        ? section.slice(commonMatch.index + commonMatch[0].length).trim()
        : "";
    const startRegex = new RegExp(sxT("pYLLqeq36vPRGNx2ysA9d8GuFy-3xcjBi-pLqLce"), "gm");
    const starts = [...branchRegion.matchAll(startRegex)];
    if (!starts.length)
        return section;
    const head = branchRegion.slice(0, starts[0].index);
    let selectedText = "";
    for (let i = 0; i < starts.length; i += 1) {
        const current = starts[i];
        const next = starts[i + 1];
        const start = current.index;
        let end = next ? next.index : branchRegion.length;
        const divider = branchRegion.slice(start, end).search(/^[-=]{8,}/m);
        if (divider >= 0)
            end = start + divider;
        if (current[1].trim() === selectedLabel) {
            selectedText = branchRegion.slice(start, end).trimEnd();
            break;
        }
    }
    return [head.trimEnd(), selectedText, commonTail].filter(Boolean).join("\n\n").trimEnd();
}
function buildModeControlRules(modes) {
    let text = PROMPT_PART_03;
    const configs = [
        { key: "detailMode", number: 1, next: 2 },
        { key: "adultBodyMode", number: 2, next: 3 },
        { key: "nonHumanMode", number: 3, next: 4 },
        { key: "analysisMode", number: 4, next: 5 },
        { key: "villainessMode", number: 5, next: 6 },
        { key: "outputLengthMode", number: 6, next: null }
    ];
    for (const cfg of configs) {
        const start = new RegExp(`^-{8,}\\n${cfg.number}\\. `, "m");
        const end = cfg.next
            ? new RegExp(`\\n-{8,}\\n${cfg.next}\\. `, "m")
            : new RegExp(sxT("PtV0tGSVPzhEmwhTDi-QZ76kuG1sJEauQxTejI"), "m");
        const found = findSection(text, start, end);
        if (!found)
            continue;
        const label = MODE_VALUE_LABELS[cfg.key][modes[cfg.key]];
        const trimmed = keepOnlyBulletBranch(found.text, label);
        text = text.slice(0, found.start) + trimmed + "\n" + text.slice(found.end);
    }
    if (modes.outputLengthMode === "custom") {
        text = text
            .replace(sxT("bui23f4jA85P9ssrdDBbdhXRK9LHx8EB8ck49P43"), sxT("pP2ZsS3GMZW3RkNjbbkYMJG5963kTOwMNvfUsexSZHZLRTp5oobEsLV5"))
            .replace(sxT("J-4PxoB5nhuoUacK"), String(modes.customLength));
    }
    if (modes.nonHumanMode === "scene") {
        text = text
            .replace(sxT("HUSqFn5glJMtkouvpcGfJy3kM6UnEGy4muG404"), sxT("pP2ZsS3GMZW3RDNvz4_CqnG59p6kTln2f7qMMS-Skhpp7foRIW_izsV5"))
            .replace(sxT("U99bf0R513iJ3CEDe50jCphQMX-6pWPNrwiAog0baE1P-rQPmeRdseb_4jfOl9l4mKw"), sxT("LLa9d58EQzMV_JQUAUS8IXePT_LIsnPFa0zBwumiTJw9FobLR7n1AtBeto5Mhixh97wFzBpx0-LuVqISFs6HAcMFmPl_Or2a4GOCVCI8JIN8EWLGM6q5kymI-QOf9UuMxKJLxJPE36By7G4fIZxdWCmRKnvmUI"));
    }
    if (modes.momaMode === "off") {
        text = text.replace(new RegExp(sxT("jyVY-BM5FcSmVNoFVNxHIuKATvhZi1aMPwsfGGzKWDkQy9XYsSbL-SMvBEwQdLP2Yxy82CWeVM9vwI"), "m"), "");
    }
    if (modes.villainessMode === "off") {
        text = text.replace(new RegExp(sxT("7a3PzAKpa-XZKLxqQ1OEmkjmLG-Ra2HAc5wwqZ7_PQn_aL8kEgF-smS4CQ5zT2EnE8XlQh8k4K5_DDHkzeree6eD"), "m"), "");
    }
    text = text.replace(/^(-{8,})\n\s*\n-{8,}$/gm, "$1");
    return text.trim();
}
function removeNumberedModule(text, number) {
    const startRe = new RegExp(("^" + String(number) + sxT("Yp8TBuD_-rI438yu7Vqm_mGw1wu__4")), "m");
    const startMatch = text.match(startRe);
    if (!startMatch || startMatch.index == null)
        return text;
    const start = startMatch.index;
    const tail = text.slice(start + startMatch[0].length);
    const nextRe = new RegExp(("^" + String(number + 1) + sxT("Yp8TBuD_-rI438yu7Vqm_mGw1wu__4")), "m");
    const nextMatch = tail.match(nextRe);
    const end = nextMatch && nextMatch.index != null
        ? start + startMatch[0].length + nextMatch.index
        : text.length;
    return (text.slice(0, start) + text.slice(end)).replace(/\n{3,}/g, "\n\n").trimEnd();
}
function pruneAdultBodyStructure(text, mode) {
    if (mode === "off") {
        text = text.replace(new RegExp(sxT("B6TYZrnUHHyCY_GaqVX03BPR7uEv2un3oi8kl1GExS2-PR_mu6slj_sc-pfmaylld4jdBZNC0lwig9Xm"), "m"), "\n");
        return text;
    }
    text = text.replace(new RegExp(sxT("BEqgFw6WoBcLG6jh1Afw1jrGoHmpzFb3hN8sly9EuN2lPRLmct_MEEAOgupkvlhVGeFGhq9bRKRd8bhm"), "m"), "");
    const selected = MODE_VALUE_LABELS.adultBodyMode[mode];
    for (const label of [sxT("BYzSjI"), sxT("fhKUDy"), sxT("ppPXt4")]) {
        if (label !== selected)
            text = text.replace(new RegExp((sxT("1uNnDxPsoIT4gE4iz2RB9xsFlrZ3WRfuZDeFNAn7HqvQZo5OIRZ2ky") + String(label) + sxT("VffnxLCzsIGBEh1JNP8E86Tg")), "m"), "");
    }
    return text;
}
function buildContentStructure(modes, operationMode = "full") {
    let text = PROMPT_PART_16;
    text = pruneAdultBodyStructure(text, modes.adultBodyMode);
    if (modes.analysisMode === "off") {
        text = removeNumberedModule(text, 14);
        text = text.replace(sxT("G4nRytKlQMlvknoIPlpRfkB4jFmJXTcXhvYCX_8vU9bkN04OQ91jot7GKdV03ubcf9lCEOlK2GnSdPShGFSaTbimv0OolFQoZuXaa_JmXk83R9-lTnoFeQciAXobFrDUjqRJBk_n-pZGem6XR6SJUQDneFrE1UeAl7LYoqF8w9kJh69ICKBUBOjspxF9I4"), sxT("hOQ2UqFplEJ1SxNIU4-NzIWX1GBJkkxu_WKkg-AQ3CF8kxvMe3155ls_Kw2h5Y60haCZ9yTRtEVI26L81cLc5xoJ5OzLIw"));
    }
    else {
        text = text.replace(sxT("G4nRytKlQMlvknoIPlpRfkB4jFmJXTcXhvYCX_8vU9bkN04OQ91jot7GKdV03ubcf9lCEOlK2GnSdPShGFSaTbimv0OolFQoZuXaa_JmXk83R9-lTnoFeQciAXobFrDUjqRJBk_n-pZGem6XR6SJUQDneFrE1UeAl7LYoqF8w9kJh69ICKBUBOjspxF9I4"), sxT("NOEoAgPjCj9sSennquXFjuf0CzKRDrmC-dim4thfAVx-Ti1o4i0-h1ju3DRR7IYQcQnlhSlGuRqxfCh4tLbFMza6U8KUGORONegI0N1i1Pom9xFXtYIgLI"));
    }
    if (modes.momaMode === "off") {
        text = text.replace(new RegExp(sxT("1uNnDxPsi35B2kzq8WRl9xiFujZkW3UuFyX-6p0ZpRzPZbAOj3XOyy"), "gm"), "");
        text = text.replace(new RegExp(sxT("LGVi8FWpaIMqM7mcC7wDqdkNc7Ba2Y8YTunZp2fCx29qHYY4bBMDeXkLukHUj3uQN5Qoj4"), "gm"), "");
    }
    if (operationMode === "continue") {
        text = text.replace(new RegExp(sxT("YJhhfdMy94qoEM6wOXkS_19w14uY24"), "m"), sxT("EaDkAWZtC0P0Fv8RYBJI9UhL1W5i7KOCsDhOZFB7fFbLvAZek--S1g7txODZHPYADMmy-Rl9RZf7ySZ28qlqDNf0Pn89L5TNhnrbZpI8Na9VrIHNFyXT-vIUTYUbO4VLxgv"));
    }
    return text.trim();
}
function buildOutputStyle(modes) {
    let text = PROMPT_PART_17;
    if (modes.momaMode === "off") {
        text = text.replace(new RegExp(sxT("3ICk9RIdNFDeFO9xtb5XOkgWfyVDgbE6D9MwYa5i461v-rzFJZ94dnmF8o3RBxhIZWw"), "m"), "");
        text = text.replace(new RegExp(sxT("YJ86Bc__UsRj3cQuxKcoR8ocPriTRI"), "m"), sxT("Udfaf0Cz74no9Regp50nvvYn"));
        text = text.replace(new RegExp(sxT("bo_XWS8kSciPFm5TNbpcMu85KpCFTaIMhCfKMEMS-YSeRYg_C27-Asuf"), "m"), sxT("WZLtqFt3tUsyGAc2Z0AtdclR0w-Dx6jBWeuVuVnD"));
    }
    return text.trim();
}
const CONTINUATION_OUTPUT_PROTOCOL = (sxT("8YikZfANCQl_29-Brbr92Oipg4zheD0-c0vrJkDMY9k8QGjILi87VYUVfcvUhVc6MrHkP0zs9jav_LE3GzoEv8SLp27avNtBo09mgJb1OipNlwpDp2jvojqx_yGkNLoVjyDYGwkkSaktupTundpGWthj0Yd_h93sCRGDxfr0hqDXrQJrmsO7AsKCwlBjk2xEh-rygSq6SOBuzQUUGe8uuj6AiCFFjDmuwXjaYxGaOOoS0gk_iNj0WYjgJWM75xmm-HCJs7tzORPwu60F310Jbb2tjXn0G0CseYbMEfEsYkBjBqpuPG7aiiore1ff0yTJuH3oFyPZpG29LkSkHh17ytGK3RTaz6wLSf1l1P7Y74eCZFVvgJ0OVXS4fl5KMYcjKop5GoY7zS9R3urGP4dJfCz91wosKXx6m5kDpbFaDdo-Rd_WrWLr03RpOn3jq88LaaoXT4r_3d4130iUSylKze-hP7guWG6aA2vG8eSQy8HJVW96BEjwE_rLk_jW5Rkukql3myovWnuLxtCAW-6ZS0g_qx2C1k1z2WKXXGOiuxJS6ZSi5-l-UQ2VLR0DxTXz0xEfQz1pxxArPZVC9JHriWKUNqYWLGiEnxXdhjCOVfZUvNxK5zgx4REvII1bV-QR3btUM4V75rjOLMllm6jXaQbUo5F_GUoNotPiTrUu1ABu37-ZmRjYGDqRQ5g4VYcWI1F8ez2mlIMrdWKQPSt3dgJmhbwcXub3dNNKB4vxIyVZh2UPRIuFHxGXEQzWaCb9wLCHltWh_rz24FZCyKW-X0idprJHSdbM_eVvaCAD5bzECbGD1_HzMk8SS5m7ayA0Ua8QH0TH6-27ywB0zbZHowj9tkO1FATE8H_eKQ5WjPVslYqphG1oIlzADM-Sfw"));
export function buildSystemPrompt(rawModes = {}) {
    const modes = normalizePromptModes(rawModes);
    const operationMode = rawModes.operationMode === "continue" ? "continue" : "full";
    const parts = [
        PROMPT_PART_01,
        PROMPT_PART_02,
        buildModeControlRules(modes),
        buildGlobalBaselinePrompt(modes),
        PROMPT_PART_05,
        PROMPT_PART_06,
        PROMPT_INPUT_TRANSLATION,
        PROMPT_PLASTIC_DECOMPOSITION,
        PROMPT_PLASTIC_TRANSFORM,
        modes.momaMode === "on" ? PROMPT_PART_07 : "",
        buildVillainessPrompt(modes.villainessMode),
        PROMPT_PART_08,
        PROMPT_PART_09,
        PROMPT_PART_10,
        operationMode === "continue" ? CONTINUATION_OUTPUT_PROTOCOL : PROMPT_PART_11,
        operationMode === "continue" ? "" : PROMPT_PART_12,
        PROMPT_PART_13,
        operationMode === "continue" ? "" : PROMPT_PART_14,
        PROMPT_PART_15,
        buildContentStructure(modes, operationMode),
        buildOutputStyle(modes)
    ];
    const prompt = parts.filter((part) => String(part || "").trim()).join("\n\n");
    return prompt;
}
export const SYSTEM_PROMPT = buildSystemPrompt(DEFAULT_MODES);
