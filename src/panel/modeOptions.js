import { sxT } from "../textTable.js?v=0.36.0";
export const MODE_FIELDS = Object.freeze({
    genderMode: { label: sxT("zQub44"), options: [['female', sxT("CgC")], ['male', sxT("z3f")], ['intersex_f', sxT("-UaYLCbqk1IG1TnGOG_F_1Cw9slL9w")], ['intersex_m', sxT("E44AruBrL7zlXTNZJQa")], ['futa', sxT("JiyAJm3XT-8")], ['cuntboy', sxT("Q84AJyj-T-8")], ['custom', sxT("lJCvd_Dpq57")]] },
    healthMode: { label: sxT("-lFgFfTE_Af"), options: [['healthy', sxT("MOd7f3PzyT0Duy")], ['tragic', sxT("JMwtfEcY4_ePuy")]] },
    worldMode: {
        label: sxT("F5A71t66"),
        options: [
            ['reference', sxT("1i1Gw1L_-ZkyPoqX")], ['custom', sxT("lJCvd_Dpq57")],
            ['modern_cn', sxT("yHvMu7d-XZHr1OOl")], ['modern_hk', sxT("nGJPn_u-xCk")], ['modern_jp', sxT("nGJPnpFxxfC")], ['modern_kr', sxT("nGJPnpuRg58")], ['modern_west', sxT("nGJPnj36ZzU")],
            ['future_city', sxT("AtYqMGB08Ak")], ['cyberpunk', sxT("xlM_dgbONc7")], ['space_colony', sxT("VQjIts9zPyn2EcW4XI1rT-ZY")], ['future_zaibatsu', sxT("S6yT7Gk6zJpIZ_om61a")],
            ['western_fantasy', sxT("hsZrX4")], ['ancient_cn', sxT("UeJPnjzkhcU")], ['medieval_europe', sxT("Kwa3Gnlbnx4HlI")], ['cultivation', sxT("5iWRtw")], ['xianxia', sxT("2e9uPw")],
            ['apocalypse', sxT("BQTGP4")], ['fictional_city', sxT("GtYu9kB08Ak")],
        ],
    },
    wealthMode: { label: sxT("zPRGfM6zK6k"), options: [['poor', sxT("mZBCDswzfS1JRmnImjDCtw")], ['ordinary', sxT("utB_uaRxq57")], ['middle', sxT("BZfXnmjv_Af")], ['affluent', sxT("U8GgvDwzfS1JRE2jtLgrt4")], ['elite', sxT("8smX3ZtFTTy")]] },
    villainessMode: { label: sxT("8tllf7q0C5w"), options: [['off', sxT("8YJxKy")], ['light', sxT("isI8X4")], ['standard', sxT("rQEk4y")], ['strong', sxT("NhRDQI")]] },
    detailMode: { label: sxT("mQf0iZRFKAk"), options: [['simple', sxT("9p25Ay")], ['standard', sxT("rQEk4y")], ['detailed', sxT("ELKkY4")], ['ultra', sxT("tXqdvnBe")]] },
    outputLengthMode: { label: sxT("RlnudY3zt5k"), options: [['short', sxT("bUNhq9F3tUPkGY12eDBNdCkuVIdZxJqBCcpcqonB")], ['medium', sxT("35dhq9F3tUPEGY12eDBNdCkumIdZxJqBCcpcqonB")], ['long', sxT("AyWGtRoVOEhmmwHTG_lN7KRkMzUEEdjOhWEiUy")], ['custom', sxT("o1Kppv_A")]] },
    adultBodyMode: { label: sxT("8etSuvj-GivFEUdw"), options: [['off', sxT("HABl17LD")], ['aesthetic', sxT("BYzSjI")], ['detailed', sxT("fhKUDy")], ['explicit', sxT("ppPXt4")]] },
    nonHumanMode: { label: sxT("osQunjtOvuU"), options: [['off', sxT("HAAtSBjc")], ['on', sxT("aH8sDw")]] },
    analysisMode: { label: sxT("OSjCgpD5UfC"), options: [['on', sxT("7ZWOqI")], ['off', sxT("8YJxKy")]] },
});
export function worldModeFor(settings, hasCharacter) {
    const modes = settings.modes;
    if (!settings.worldFollowReady) {
        if (modes.worldMode === 'modern_cn')
            modes.worldMode = 'reference';
        settings.worldFollowReady = true;
    }
    return modes.worldMode === 'reference' && !hasCharacter ? 'modern_cn' : modes.worldMode;
}
export function fieldLabel(field, modes) {
    if (field === 'villainessMode' && ['male', 'intersex_m', 'cuntboy'].includes(modes?.genderMode))
        return sxT("8tLxg7q0C5w");
    return MODE_FIELDS[field]?.label || '';
}
export const CUSTOM_LENGTH = Object.freeze({ min: 1000, max: 15000, fallback: 3000 });
export const cleanLength = value => {
    const number = Math.round(Number(String(value ?? '').replace(/[^\d.]/g, '')));
    return number > 0 ? Math.min(CUSTOM_LENGTH.max, Math.max(CUSTOM_LENGTH.min, number)) : CUSTOM_LENGTH.fallback;
};
export const CUSTOM_GENDER_MAX = 200;
export const CUSTOM_GENDER_HINT = sxT("BVaPMcACPSOv2bL_9kA0k0M5k4m-lhM-Br-cdwmcPLoo4YqpeYU0_ZlAUVZwN3Ai8XnzZ4hJX7lm9VUNwhf");
export function lengthText(modes) {
    return modes?.outputLengthMode === 'custom' ? (sxT("FJ0uaI") + String(cleanLength(modes.customLength)) + sxT("v_cnTw")) : ("" + String({ short: sxT("Zr9"), medium: sxT("Ys4"), long: sxT("cHf") }[modes?.outputLengthMode] || sxT("Ys4")) + sxT("K3a"));
}
export function genderText(modes, cut = 10) {
    if (!modes?.genderMode || modes.genderMode === 'female')
        return '';
    if (modes.genderMode !== 'custom')
        return optionText('genderMode', modes.genderMode);
    const own = String(modes.customGender || '').trim();
    return own ? `${own.slice(0, cut)}${own.length > cut ? '…' : ''}` : sxT("12f8-dC9uELbJ4");
}
export function optionText(field, value) {
    const found = MODE_FIELDS[field]?.options.find(([key]) => key === value);
    return found ? found[1] : '';
}
