import { sxT } from "../../../textTable.js?v=0.22.0";
export const SPECIAL_WORLDS = Object.freeze({
    abo: Object.freeze({
        label: "ABO",
        roleLabel: sxT("BGkGnj3LocQ"),
        roles: Object.freeze([["alpha", "Alpha"], ["beta", "Beta"], ["omega", "Omega"], ["enigma", "Enigma"], ["random", sxT("gPs7zw")]]),
        traitLabel: sxT("wAYgDlLn")
    }),
    sentinel: Object.freeze({
        label: sxT("_ZB-qI"),
        roleLabel: sxT("ds3XP4"),
        roles: Object.freeze([["sentinel", sxT("_ZAY4y")], ["guide", sxT("4HzTTw")], ["ordinary", sxT("1EdoNu_i")], ["random", sxT("gPs7zw")]]),
        traitLabel: sxT("PUPLy4ih")
    }),
    beast: Object.freeze({
        label: sxT("hH87P4"),
        roleLabel: sxT("ChW5vI"),
        roles: Object.freeze([["human", sxT("HY-sF9OkLuk")], ["half", sxT("LhxX4y")], ["shift", sxT("xdZjS7BP")], ["random", sxT("gPs7zw")]]),
        traitLabel: sxT("hHJ1Ny")
    }),
    custom: Object.freeze({ label: sxT("o1yokR2i"), roleLabel: "", roles: Object.freeze([]), traitLabel: "" })
});
export const SPECIAL_RULE_SOURCES = Object.freeze([["reference", sxT("2lW2n1tXqBk")], ["own", sxT("o1Kppv2r")], ["common", sxT("YeF38vTE_Af")]]);
export const MAX_TRAIT_CHARS = 60;
export const MAX_RULES_CHARS = 4000;
const clean = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
export function normalizeSpecialWorld(input = {}, { hasReferences = false } = {}) {
    const type = String(input.specialWorld || "off");
    const spec = SPECIAL_WORLDS[type];
    if (!spec)
        return null;
    const role = spec.roles.some(([key]) => key === input.specialRole) ? input.specialRole : (spec.roles.length ? "random" : "");
    const trait = spec.traitLabel ? clean(input.specialTrait, MAX_TRAIT_CHARS) : "";
    const rulesText = String(input.specialRulesText ?? "").trim().slice(0, MAX_RULES_CHARS);
    let source = SPECIAL_RULE_SOURCES.some(([key]) => key === input.specialRules) ? input.specialRules : "common";
    if (type === "custom" && source === "common")
        source = "own";
    if (source === "own" && !rulesText) {
        if (type === "custom")
            throw new Error(sxT("1pk8wEIcFHc9y9yz5jgOlOaH3n5c6FwttTVkSZZA5WhzLWkG"));
        source = "common";
    }
    if (source === "reference" && !hasReferences) {
        throw new Error(sxT("iYq6BSatYMlHl3kcyApbIIffY_oxIAExZWLqteSBcg3wwxbskeHto7p1_zbzeaIITaqy_7PhixL9lUGcsvE_KYDU_6nQ0iTEFMk460vKPjW2yfLE9PI1DBsPXgpy8sKto0WTqC_c"));
    }
    return { type, role, trait, source, rulesText: source === "own" ? rulesText : "" };
}
function roleText(world) {
    const spec = SPECIAL_WORLDS[world.type];
    const found = spec.roles.find(([key]) => key === world.role);
    return found && world.role !== "random" ? found[1] : "";
}
export function specialWorldLabel(world) {
    if (!world)
        return "";
    return [SPECIAL_WORLDS[world.type].label, roleText(world)].filter(Boolean).join(" · ");
}
const TYPE_RULES = Object.freeze({
    abo: (role, trait) => (sxT("BxUwwTbqHyQJWq5XEdie-mnuh0VDuAuIpUHGIuiAO80zxMGIHhLMpcqaakDo2-xPg0XhrjMcmS5dW0vepdEEkVOFbuSXbTPIL-iyMdgO89Cv1TVNOgPpbuhyeS8htysvh_nEXGICROX-7pZujEL6N08BdKaPFF4SWzEjSOzTs-irlmUDkWrBEUdEsmYUu3ArFBB-N8xvcADhuDmDh-4HurHk4-RLMeHPveBh-bp9PCX4MGIr1SKLkdTp-KHZfyvVR3OmiapjRf489-8T") + String(role || sxT("g4q9y34U3GipWcjcwETI03wSX-fE43Dg3a1o7scA4x3l_KvVtV0WghXXvwk7SOkGESD1LuS-")) + sxT("TAueiTwz4aiQuwAW37-sNQUQf1Iq2Me4X7ToJ6o053yiPy") + String(trait ? (sxT("XOk") + String(trait) + sxT("q5uf3ETTXWXhX7_4pWI-CDp_HaXVRzghRvgfu82d4DpJ3w")) : sxT("SNdAgY5nkr_nDVfQ394sQ32AKFE7Fewcr4SC5S5mPDXKdZt4EqgBY_lixK9eARC3yQdBasGREmYC4J1hTeb0lPpjNEd_eMmRLKrLlqbJybluT9x9")) + sxT("3_dr4Wjb_zphYN_el6GA9PU2Q0TXj0bX10AC_DDmgOntBHPQOSoL3o9heQZcXAMgyWDoRT2qg6CVdlxKuBVR_GVpuuUbVPIcpaKPa0xmrJNKZ7Ya9yrk3hW1XmijymYQFLoha2BI5phDwrJdm0-YpZNX-FoPY0gMxHoO-XZr4PlKAFPx--p7O-ij6aktr-L08p1Dewb127gxN7DON01A_YArwMY2I76waG1k99TLCTqMfUae0ULMGk2j4WL1bdaccz_Gm5PxdTENz3itR_ThttnjEaqqyt7b-LVBsuhHEKeZYh1ojc6kLh_yXpsN6BlE4WpZ0DBSmqDYKM_jEPitOIVgu9thhgmKmgvxtT6-MV_RrylhLka")),
    sentinel: (role, trait) => (sxT("YkWKgL5Q4fYP6yWVyyG5T3A7mkAa996SpvnZ7MD65NI8fro19LJQoLlaDpDxI_cDfo_yQkBSKAbW9aEGIzfJhVA6urEgL9-lbGYvkczaEHY6AY-huIDFUHmQhKTimzwCY1YB7ivIz17AKNoascZYNfATP7BH9dONfS8suRxhZ3TLIFiiTnzBErMrWd9") + String(role || sxT("jb0qxu7LDZnCMf4tuZ99AJXDwFgkNAvM7TYLtyZYD6bbIMaA41PkW5j70Rq76w")) + sxT("TAueiTwz4aiQuwAW37-sNQUQf1Iq2Me4X7XzbdL5MLkiPy") + String(trait ? (sxT("XOk") + String(trait) + sxT("q5uf3ETTXWXhX7_4pWI-CDp_HaXVRzghRvgfu82d4DpJ3w")) : sxT("SAieFVgko3ELciUf5LoftTITOVY7H9xSwajtjCPovBu3NyWl2bwcJ2n4rzzuWn2n9CIcDm9fBIKAohqJ9WLjsqi6KM-XHxJdUgdxTUdIeXDNVGsBlabvWeuExthqrdxf")) + sxT("BKE1j5ND56qKr_rX9tMtmpqQybXd0fDjeNcsgrOx6zGeW2_8Yj8P-9C5JycKYdFTmpvE455H2YnrI7JsuI4or36KfSE41syRt57A0As1wXdawXIgSLnnVvtPG8zNyZ7xa61gr-PlqRxy3XOlzqLBuwfSBLXSaqM5PECNoaGDXkYIj3OVljg53kMJ-zzgN9FTLKw8fIAOhOe7KVDk2IGmB1bV3NMob-lOpAOFvCbYYI4_tPZXSQWh8RWBN6nkN6bpF0HNB-BYGOxZr4")),
    beast: (role, trait) => (sxT("m_YNJWFiaL0seZY7I08xV06F4M05KKs8yzU5xQEMosryhW2DQDNvMV5faiugII-oR7ql_h3ZnPVeIBx4TSy5ci0TUtAGne_RRRhIrZF2WTUAc9sQGky0OAQjSem") + String(role || sxT("Uzgg5Hh-WAKivcc955M6L8tY5KG")) + sxT("oN9DBEMO2iQ6QHj349T19IOVhPy3bzfBG5-ShXlmx3G") + String(trait ? (sxT("XOk") + String(trait) + sxT("q5uf3ETTXWXhX7_4pWI-CDp_HaXVRzghRvgfu82d4DpJ3w")) : sxT("_hXlnnH1VeXqEmzbczPynU6mS-KEP32YC2EbOBHN26Z31RHJK1U18pl3qn729y7IKCRvyqwwsp1BM6CI4iTT03nfsEpgAWy5KgpZk7OhTyf")) + sxT("mX-NQX8m66UFQGpgxvpqB1d1MGeyiqcHsEcbmfyE2DDdSpyaeMESKRJiAoJxm43mDJSmBpldbyJDGoyUgpyVfhd_vF_xr9L5ttsG1ZQ2kyq7Fx89muYn7T7d_1OP7otYoAajMsQMw0NAxzDIGbQk4LSycHKbGWVHPYuRA-emxIVXW-S7xQSJmaeWrDRCELYaJAKGbrjGJ87DuHV2eY6QGOY8MfwmGqBHPJQlLKIi3Vg1DDak81q23rCVAjD0JG_HdPNlUJA6OGlVHAmwfj32-qxyG23dRUsLhBny6AG2")),
    custom: () => (sxT("tsiSwq9CFGbUQ34k2M3CAaM-Yh7-7umhXpTR-0QvUL6SatTTIKwSgbOnOxKYQLuvYJcrjdMweUwkaWzzHZFCOOnTVB4sN4HqWzf"))
});
const SOURCE_RULES = Object.freeze({
    reference: sxT("DW-hzE4rpp_LJAOkWMf_NbCxzFVXSua_C7v6Ja15hvL4r3qgSWbzTj3gmQi87HlvE4_r3Uc-qxpQEhTYFdAjKWuSYOpmlOF-tGRixTrbt1kkU-s2RocVtBbNiidf-vGBZJbxHPnq2rvN5WuBChexfqMRbhxNJdeYA7JFiJm6WcqWp41elpOwlegA"),
    own: sxT("YWqK9hvSKfUom3eeqmL1HmvwS56VtJ5wvwfGuE7UWEI0AyPOdjFD6gWMT4FTHuUJZUJKlWLjnc8Y92FvrnWvg9OT7XhO-Vc_vjtcFYji3VGzihcZ7POibaf8Oc5OToNvZTFQcqiOSe1nsBVv5VZqYzLjI9a"),
    common: sxT("QHZm-P6AvWfMfEjiDlSHHSC9mpBT2w31X83mCinvp-oSXiuZvH9QHUblpEcdVIuz3aIpgEmK40s-GcvTOgnLHclkVi_vcz4LyS9hwTRFi1X0O9XH8rpWX3vpg6hqtRvyTN1P0KEG10G16kCO9o-mIPie2sCFowCDYsgOdQJSC1roBAlxhUsEXjXeiQYJhPwBWTSrpJFgSjb-TDOF2gDavIDFd7FGCA0AoI_lYpt3vpQyh9JOqvM0XA6n5fssePoEzZfYt7-KJYk-3R_TN0J_HA51L3ABTA9j4uzUAWOVhoDP2DleC-_uPtT9UOXl59yzehC")
});
const SHARED_RULES = (sxT("_hPcs4iNMoWBG595vtUcpDA7WG0GMIeGnM82vXao5fWGQw6xutAHs5Ql3EITgpyFYJ82Q5tUHnuy49xZ79TE4_UNnNzOMwmEPQbeVM4eGbCRB2z2XAYwRbGButuBmDDULY6kq66G0EinR-3ai1G351mWMXEVS5dsd2qhQEKflMF1P7-_cxS5ivIJGHt33-_SQ6Hw8FAvynEO8fVFj5JUcVglWl3TU0aC-gyHY70HU-If5XITJGAHp7FcgXDLErThEgCcDYZmDPveAh4WcybMJ3NoIfsqc3KfQ-drG1jQD-Dflq3fmbiR17Yam1V4wN8PDMEWnifihLow9QAbxr0pl0n5wM7nddv2TzONSZcAwcAfGoMCyK8J5XATYfikHGVqMILUB6q2mtOb-ux8O_-a85FzrPy_Cq8Fc9EDvCdBfcnYzZ1Q7J90aVv0JiTfwgcK7i3FKvycP9mKipRS-Oav-1YbHkQYln0tBk6qutKTLMPUvX2aksjnRgecBoC6sfnOTiEicRydyvDW1wR4OeiylM5bXOJPteYtxCzPI9sDenHJPCFg6SuLLvayN6YAcWELHZFjNV09BOpNi5du3kEnzu-kFoaBFmkpKxmWBi3UkvAcNyBsSVFrDWJgNW3aVxPGYvNTqKZehag5GHKmIuTL0iqLITaNHpoXbmwEPOENic6aqRvWpkhZdesfdYrEbe-j3dFo-dmCxkjQurp_c8jv9yNe73aWl7m0mGMI-yKUwoP3a3CF7uJ_7UzDTEh-sQDRZ309E6DyF0tjJupVybqZNTGFs9yf_kuq2uK1lF-RB7W7toowCo2XjE2jTP3ZIq0NAuWzhUd6EYk6fVmcS_akTpoivgukSF8j1cxkf5lw3dcy1r5QipXldnX7ORPS-ulBgwDrobUWb_HIagqiJ1oeEIA1xzOWp2QN5IYXqCFfqHMNuckuzIk_61QR8g-0B89zRhpIMw6Yg21y_jBaFNSDh2985v_mOeHaHvSFPAQa0G33pVOpl8QvJ1aFOR6eWuz4"));
export function buildSpecialWorldPrompt(world) {
    if (!world)
        return "";
    const body = TYPE_RULES[world.type](roleText(world), world.trait);
    return (sxT("AmFcECvEUJ5isYRHBDTc4FGQIN5XDRZrO3qiKZai683nSHgL8w116ThVPPMxOxT3euegwgs6GHDgEKdj5r9JImEVid2qmZt_sbm0p-tiQPDq4Yvc369EmqSKq1pfdyl6nEmfaMjMxlY2eAbFJnnMzHAbRCFDA2gFwy1hcI5mmf81nQbuYEq6umiuitexrGALz93cUnaeLoHC6GFl8JpCQ2lf5r6hACK_21GkprQxs5AIPuajIgwVmZjLr0x1wfpc82uIpUQtsehPWYolC-7DO1oq6UL9izrADSPch_Qafyf") + String(body) + "\n" + String(SOURCE_RULES[world.source]) + String(SHARED_RULES) + "\n");
}
export function specialWorldUserLine(world) {
    if (!world)
        return "";
    const parts = [(sxT("ZC-EDyc9tdTJXOxEg6AT8_WRPZw") + String(SPECIAL_WORLDS[world.type].label))];
    const spec = SPECIAL_WORLDS[world.type];
    if (spec.roleLabel)
        parts.push(("" + String(spec.roleLabel) + sxT("sE7") + String(roleText(world) || sxT("WEeADf_A"))));
    if (world.trait)
        parts.push(("" + String(spec.traitLabel) + sxT("sE7") + String(world.trait)));
    let text = ("" + String(parts.join(sxT("sF7"))) + sxT("EoC0btn7uvD02J_UjF_TjaX0ldSQ3JwJACZdm1FoRGlixSmhOgMf9pOIgsI"));
    if (world.rulesText)
        text += (sxT("mJ23y0VC9A2fT3yczO8axxf8Xmf") + String(world.rulesText) + sxT("onD8rFHrZhVxgDiVJWQeJZvMCirL96KR8D7Pe4"));
    return text;
}
