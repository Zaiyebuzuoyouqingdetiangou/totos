import { sxT } from "../../../textTable.js?v=0.58.0";
import { looseJson } from "./statusBar.js?v=0.58.0";
export const CARD_BAR_LIMITS = Object.freeze({ name: 60, text: 16000, greeting: 4000, lore: 16000, wish: 600 });
export const CARD_VAR_MAX = 7;
export const CARD_LIST_MAX = 2;
export const CARD_FIELD_MAX = 4;
export const CARD_ROW_MAX = 6;
export const CARD_PAGE_MAX = 2;
export const CARD_CLOCK = Object.freeze([sxT("p8Nr44"), sxT("EGNWTy")]);
const TAKEN = new Set([...CARD_CLOCK, sxT("tZpK4I"), sxT("XPG"), sxT("T79")]);
export const CARD_PLAN_RULES = (sxT("jthJ7c4_qWKNtvJa71kFxdHI_p8rqKyqeuhDfcYVDdnvoeh4oBxBEq1y8OwK2SxOFgHI9-HiyXo6lk9_Q-j6qKb39y18wPftzblycMIlLQJtQYFQYLMyHWL4KrgNMkZ2qO3pcfAJdYXrA8rYXQH_BAi2Iq6DDgKvJvYbMboBhpHq6WCYk0IVk_IwHSMYiiA4-NaswPJ1U9wIwsM8WmSprfxY5wV4aNQwG3i-0uLtQ5jIz22cphrtIEtwcBm1g7Cox5C6JtPtBqlk-UX8degCo01cwgren_hBpkAvYdXF9cdiyu_deZZfO9HgSvWnET0pI8aU6VZcIxp1Lmlw1vM_iigK5AgbTx0zo1WSl_yFRLEf50cQc_axUpq_ldHHe5HJotETBCFq8cdbc2xb2qpHia14LdpP9BppxBWYFUxh2fMELMPpsAZAoZ5kt8vT29VU1oCngRjr-aaXHGaE1l7JWWYgS3alV8SkJ76jikjZF8ERpVFiT54AIDUQIuH0Oi2aAb-CoWvscJiEyf5AlSyFLqJBkAd_lIdhUYWWmFDQi9C1fQE5b3nGmTRH9UQz1JjflBizOHJn74iyGI7wckJ7PJLHaubc9bVEkSc5GIPYb-V_Wa5CgAzsMbG2VHTIJThAS-dMfJJYLLf55OTH7m1LV92oG_f_iVeSvCmYYw1-vCF3aJ2IRHIcsT2KaBHo978n_2xF8kgRFGE1kn_vmr1yhN3-ue6X8Q7uelRKGqFS5G4t55cCDd0T_mMpvos6tsZcY5XYsTSA0tnaIxiYHBy6KUCDszpEIUkp_zRcsiSuNNDAuosnD_nCVNjbVIoWOKFf1DOLDO4d3uYL3AJyjVMwwcfglnYUGn1kmkDU2Ca1K57doqMgbMiFKKuP-U74kuz6x8a_oZS_tCsCXjBpMa1dq74Tuji1F7q6BM-oQL9p5893pNGIG9hCazdu_tCwriwpTemnyhpajzqqyth2d6hs9bAohkPUmy7aMqDSBN3M_5s-2aR52_J7qrM1o8qnyfebCiQ21MTeCcqz4sztB1SgL7E1T57W5bnOMZ5scxQjP0T0xKW_6zjgmQkFUWr3VKeV8w5Rj-tk-CxmNqcfUIcK4z6n_iWUEmQsd_A9BYze2Xj_k75LMBS_SQuKh6tWkQKE2ZX2mf798XXfMpo_ztj6HUij1qZUVI3Ny92paclmT2fOvtTbTbyaj77R3scVF_KMcis9OM2CysV4oIh4U8j1C-aG5vPY-qDQVz1OcoALWXpgx9ysLPskkqIzZCeh_FKSmBFUfXWOYPB_XJRV0gWUA00t5_d_im6aIIreWcZeiol-EthGpxHHfspYf7U89oyTNKriXkdH7Ou549uLpHo5BSEBjeuy8ZHYSeVr_rHkpyrV0hpaPoWC2uD8GpGEvM2_DTVb5u24sBNksbLtgIAmOfv6kaFtd0Cm1h68rEtKrCz9CwZ_crFhA8CIu_Mby_A1guFuzWLO7yQuxU9W29lBXsVnuJy9-B-B5KRs2455ZGHTXIhHxSUuh1X_6fmi5y8G2NWp7HTZ4fyk7o6wYn2AfIZick_zNiVYx_66fktmiSamLJiP2t8Zm2irOMvpv3Wnhc3hApGLpU53Lgqm-fFOFNphFkfYIwHpmkA-NewUCfzhihQ0FbjF0m-cR_PGKP-GKyu4tRHibZB8ZtN3m1TQeRnFRqjUp3LeqlhLd7kY18zNgX6g-eifLkVJM-O49TB7fZIBarkl8x4MaUfNTHn8QSoLE3dXG95pY_J_wuQR2ag5hlYvO3eERZVSRWsA5JPJZ8OdEODApSM-K5lfsuGHPfL7JMKI8-Ftm39WTg2G85Db9p3TaO_082SIhzpvrNwiBdVE5wnaOATKu23K8Rk2ZF0x9NdYbfphr9U5JZCzyR7Qqba0IOlrAEfZeHCAyV-lBdEkkwGiKDWsCMp_KoJSTLMo1gop1oIUX7u4XgUe-u2iKotZy3z7-iCMeUFw_kr1JKR7-XWQKQkQOHft44NekuPjHRKh5Z0gwc2Y3ai1i-0ALaaEfFvHQ3yhwA99NrIvsC-MNYUMoJaBSXMbbFc53FfR1uYHHFKp_kPr6BGT-OTsesTOeF7shK_foIxG7tCV2fTCKmYAzVUsrX6nV1vAOIpoR1tV_ESdXKzYmIXb1J-ZA7Qvj3Ts52EAxUCCGskTS3nWgwpx4Zp06TsCWfmdnClH6Xl14CKodXEBksmPfCyrzXCMdnX56zjEVML2vIdfbrYruFd_l6MCycUfBPmRgsdGzLNO2CcjdAWwz1iEyZs0qqM099XXP6Gx1rYNbRGLd0DPVsyb4RweYCPF-TYjMuYMXQU7yhrynfvOkEBg4bs7fEtju-3quWQjBWoplEkJyldSQriTZe2qD1vCfFnqDzmMjQmf_4ox0XPpGtbkLS__-3UvzsTschJMWdPqscmR_omt92aoBKcOx5G_7_ukMOP1ficNJtiRxR9Q7r2V5EAmG4oo2fSt7BqbSPFmg4kBuBYTB6K1peH7yzoBdQ9SqLvD6bwFYhFNE0VXizPXbv2jS2RFNMvtDlEnw0sCyHdxwEW0f2UrTYtPFRRyOeIV3Uphdew-qmRtpoRsuoG8nSY4NTHVXxwYWpOdN4mS0C9CjlnNS8dWQCa3ETPxyUyURd9FZtDrfS71koHjuBevKmuMnvqXSZ_0WyrSTMvw5V3dDPD7V4gwStbFbPayemAkS0dc0nVKLtFebqW7uaCMceVGWg4hgDGHx_YJBAkYC2LWn_UbH8HrWqW78wLpX6vjXO3cQdNHJfJb7hp5tuMK17e1-JCHcZGX_0taQufD_DrMfRcaio_HpbrHwoRMbYRXnudZZxDGl-_InPmnf0yAnyjnHWtXc82qiZOTvsxg1ig-1LM1otawHnbI15urcv5F2uMvrSKR3cabCzdACoEbGC692UGi2rhf3K_TEzUkRUsfGQNJ2qr-ZS_YPZhVcumefzJj7CWxA-DTOSBwEd8nVheJWR7lHsZnZmhRkJ4VdsyjfX60UFsU6UvDQLlLPbibBbRWq3FcQ9zrHv6sM6YV5YHzCXp8N2GpUXQTb9p5P-r6aTKuCfoIeDz4TRjRgi9dU_VmINpU3lbzV3I1zt4fHnlmRYE7hSItI9TLtzxp8e5pk5YH3Oca3bgOPuNXZfIKdxYM4I9w5uCD7HxLOsf974-IQDBGnuSANsv9CUP6qr8VzaEPxXhMOZwX8JONzfcksPpB7MvogHY_xpbomuZu8eNTL2pvjGoO-G21nIPSjDA5WjI4IjQ4lEyBMtfEbrvI4lA1igas3LA9N88Ow0_AGui4i7CyN9vUxfIsuX-x6wHfUBpXJlGOU0TBwMnFIVDRD8kca_51tNwkp7J4EiL4LMfR4Urjoebv7CzXCicTPdbvCpFPoO-TeLkGFBpznXpoyGYL3_jDSaJFxGAkovb0qGDVZuC-dh4WJZg3TZDLGWGKUm5dVSMSJmuOtMZILvlMYbnGtSRg2TmJ0Q7fgPj7cttVtwZS53DIArHNcb4BhnQU8gdlUgT6AkqdU-IvFy43I1kL6Q3UIxQJyjSPAQO0h22DpKeetBt3EphH_sqiJF0SJHyjPGrzPQTdWjdvRKaqvoZoIsgBNUXS3_AJ7HBA66LaUbWZu67-0Ja1BIGtH-dxUobMfwU-mAgHosHm-bV3SxLZCV7xl8U3MqpUOu7zKrV9LEfCdoiZb1bVmQvmkU-bJ0jAGNkh3NkvPKVlQu9j_dGwK5dNIr14e8fty8-UHL2S1RzAhUcmjmbjISV9wZq5wj0lhuyDHuQarXsnsU3XPZaznxVsG2K5T606UJwzDcklBJ_RVSfAAbcG446OrTWuDn5AMfZt_P3RDofe6UKMiYXDrEZ_peofEtDJVU3-2cbKB7i-mWWtRvblRQ_iM_y1BfaIlJ1SOzEcVfaytP8lIosxn6xUEe-hwyxLqUMAvAETkaOufEPZSGp9lHhIEWXklNUYXoiBf2Nik6NABHrse4tDteht9SSSzMw-Yzenc2ivmvy132p2Lqb9eVMFdc8vOI83_B1wvf5r6-BIC2wXsL6f8LcVwIGfFv0o7mOzJguWllkl9r8lIyHDyHyBlagNKB7eFKFg46dLHdNI1wUPMBg-KzLFcDRLkmKiNS3ldxdYXrnxBzELOwaNYU8M-svtmdzo8usPMwxq0P-srRKIZOGsr7tprvcvVBfqqu53n1LqVg8ObkbLTpasD4msIia658wKgrVdhgNMh3o_iu1eO2ya9MhPwdIgYzYeRlDoA8SnS4Rq2meMjYBxGKoX0XUrQ0wEnd1m-WX4BKTCxWKcz5JRYn1Ltb_8FiIMAhxZgmTO-XwPf8-e9TYJbaapH63U3-xdGeCU02pwcHVmMmp-0I8SoKo9zzAqv38HKJL_PDOzE6WZyav6N4qu8GC5mIkEWWbwgCyQ4Zy5NbIVgVtX5q3_Wzs8_N2GUb3zbVHL7JpbgW83xvqIjXApwGeXwnrcbBVDDdATsLEQZi_exWt93AjimRMitM9KB2WiIP02WnQ-47iiWD5o2m_1Ie20nyzSzEAq-NO1Ckpn_ajWi1F7Rey8ULrD8HgyPiapxPfYOjp2fy78L3FRfVxldWTjkBuXB3k8MBlcnNstPR5xRTgXvcAiHzgEo5Z6ZPdhNhOPaaDBKS4qkxCYz0qoln6u3aJL8xf0ijvsxvZ2QiXWpknjKeOsrMgsc7uCXYZFJZOMf4EtEcInoT1l79_8cN88xhPVmYrW7tSV182AT0PU6a7AmaLEbZqAZQNfHQZ7DM0R0o3uHleavgJbJQ-MGjkUqyhuX8dmuHiPn6T4HOJ89KnpuQS5YAJ30yE67n5lO_EpffjjHYOBR8uH8PVimwNwya3YVvF3KvQOZTBDOQE6eXt3CUpC_JbYHPilJXDK_R6PF7CGirxnB25SWVn5Honpbu0rkazaYGfGvtfPF7G-gi8Itz9emwbg57PatntkN97JuSKOtCEst4rcQL0BWeD0irZdb8lG04kfPNoFh2R5kkk8Q76e4H9Uiuwx4cjfrSvnUvSdtZTeGvHcKjoI460s6FB652tfTq0Tzh5uOYxQHWrZRKF33pYFyND92D0rthr-2ljjwibhy-xWYccq5SuQlHNhIn7iWz_lB7m9Wg-nd0H7vRXjBDXeHq_3vwDezReOFHRAvtqAdj5L616ml6ebaHXHEmKs-50PsFUp09PwzuWgcaLEh3gioJDRZ8ks4CfgceUSErAkw6NHi0BrQSMeL_rzBXhNQsqLDE_DG2-Po1CRnTqeP-i-WUUvIrG_kNvyHluay22wdOaJ3AplpzIiTCaIOXn5omwtGHJUzbdR6UPqvHkW9MsZUVusRbusGMGFpHv10vXhf5jgHczAPUS7dETB0vuq1gwY5xkUhMZftC36CDU_3P3z1-MDHa3cHuCkT6kogNugw34fOaDMwyVCUpOv_AXqxZRBVLZVeunadmsF-GyP1XwCcDGn-Yu431UNiBLWYkEIJqWcBW2pvbpjBdP5r-Txw206CtSRZR5UlwD6e5kBzFQjlK1__AmIkYD5wbr4lsticYqpBLnqZlo_0WvMsKhymSy8wUcpdUPy-hz0ANtoxdf_MCIPpLE5a4edgK3xF-sMuVjrVTtlrO10YZJQHBhJnooZpObGVI-8BBqqpwL8EBf8Dwgb_IMRXfkMyZUFbPXEiPaGJdyRBb5akLUnpuk1LUsYmsx1ogNJG_3HRsMtQQiGcrTSSpm-RHS6z_tM5EL_0sw1s_qbBpC8Vb-ZNc3l4npeU_-kd3ur3LQxaPK6MyRKtWK23nN97KaSgL7eYMfn50Pou_fu1L3-DdugX3z6WyqMalAMQgxRgnoLZ7UIpLrgbq75g0_d-Cgd8WbI9LlnVH2M5KswfJ2oD2g7J5bt87ADWVEweP1qAClNoVdfvUjuSXkkN1dzluJlsaDgAIaanRllgih4lVCG0nWyUmkuox-GbyUqw9QOFpcmRqA1RtMgzAUhWCn-MvrX1R_2CWqDjtFR9r9S4xsK5ob_yszJOlxd1JLHx_y1dRghGeSrG0YPZxmJHd3tT5K9tB-uvPmkocAWtpqNYzrb6-KJwptsqoWTpWL2I4"));
export const CARD_PLAN_FORMAT = (sxT("WpDJf-cmQ-DIXbvaFeDI4-HvES06HtDiztPn6VdUIVtKH775xrejuYiM3MKy0sfTy5TQlz46uu11Tj0wdtiPtp2agc6hosya2_paKF5AIXfip11BS4tU5wvrgAHM0daGHW5_YXLfyHFchOQWkDs0DYVeXLL84Yr5EmxQ1jd9iDGYbEla309qOUqaOrrZIOyEQsgNYNaPQ6fCCHJ_vgzv6dw__lzHwvSDi1wH7Ni-bL-NVdXwIpcTpjPl-YMST7NO37SpVZuqLwxZqJOgONxWhDaMheI13XwWbAQoDI2PIy3wpq3odbly8i5klxGCVCXwuBof9csxw3Bd8h59NFr6E-wnb5tWgAv1-WmNFvTpbgN2N14bQ8azqxw7gWwkHt1SejF3OJkJQtJSJodlIy5mH9xk_YpRyTRyAZakBdT7TIbTZKTlcg9XmLG2ez3vSlTlxAtBPE8KYenC5uTpmWj41Cl_4gfpeixup0jrt-Hmd6XHaLfaL4jbnJfxbkg6j81-BTb_OwAcaf_tqwbYHH5T_qZgX4m2VMrRLq0VYSAaWQATBylvNdFpQdJuCc_bZKerdKQt8HKvnl29fKSYoYASV443na1xwEO9cCMQmsC46q50_U9QSGymeyN3GVW1GcSOSHHOKpPBZKTSRHWE39vnDfIbbIheST8_MotlvIdu7RF-BpQxxCyktE0adxS_wNDrv6ObKtAcxYGb1k7lL2lNKd6n5vo4IcmOf92DGTrRdyCtQtKJjPajEzsFkAUuezx1--oV5yXbf6zI6yAlZ9e7ijB88v_ZtDTWDzqu-1dXhP-lbEmCxRysmMUIWR9RQIco90B8kOOKN7wyQIxSl1l6QaQMEre2d_GgLrnJ45YUyXmm5ZD4_hWQpOfDduU8i6wyhI_CIB0U28uQM9JoVP6EpsuQFmoEiUB2uBp6grOBxPPxJOfKP-JNh0jShitJmy3TDPekIojTOcyjUeecuEypW3Q1fnMgUuB8lx0N3GrD2vFOvQDjHa1lz9GgTxzwbZRwCWUZAPvwB7hNJNyL3T43mfmJeTRixo5J_FWk8TJdbggqSU73FMtxdZD7w9FJ4r-6hhVluBfM43EsTtZ_uVC23FGo50Clf_qA4Qv0Gu3HzHA3ua051kqtQ01DEYdsD0nzwz-wZG6O4QyqP9zyNVd-hOF9WHQIO4"));
const line = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const WHEN_MAX = 90;
function clip(value, max) {
    const text = line(value, 1000);
    if (text.length <= max)
        return text;
    const head = text.slice(0, max);
    const end = Math.max(...[sxT("4Kk"), sxT("sF7"), sxT("4z7"), sxT("PF7"), ";"].map(mark => head.lastIndexOf(mark)));
    return end >= max * 0.4 ? head.slice(0, end + 1) : head;
}
export const cardLabel = (value, max = 8) => {
    const name = String(value ?? "").replace(new RegExp(sxT("oyA-CP2MLxJ5qiqdXrCGEn0rwb7r6QGAOuhXZdZxfhSh8jT9Behwe6F8e7JMD-BehZYLUAeenaofx7ECa9gT-Z2fqy-hYuZR1cwg7vFL1EWOOULllgS5pSqHHC9jmab_7av"), "g"), "").replace(/^_+/, "").slice(0, max);
    return /^\d+$/.test(name) ? (sxT("Yba") + String(name)).slice(0, max) : name;
};
export const cardValue = (value, max = 60) => line(value, 400).replace(/["<>]/g, "").replace(new RegExp(sxT("gi2-fvDVVhNCcUtnjnVor39GYmf"), "g"), sxT("X67")).slice(0, max);
function kindOf(raw) {
    const kind = String(raw?.kind || "");
    if (new RegExp(sxT("sh4zeXW0AQUib2qRD_-jkSh_9vXh6qeW"), "i").test(kind))
        return sxT("1Na");
    if (new RegExp(sxT("vAMmtfDV7FiGmbhTyS-jZrKkK6EfEHrOaMBHEI"), "i").test(kind))
        return sxT("Caf");
    if (new RegExp(sxT("gOhmt9h9sEJTFrhTmN-KZrrkjFEjEHpOPLr5e4"), "i").test(kind))
        return sxT("VNa");
    return Array.isArray(raw?.states) && raw.states.filter(Boolean).length > 1 ? sxT("1Na") : raw?.low && raw?.high ? sxT("Caf") : sxT("VNa");
}
export function cardVarValue(spec, value, fallback) {
    if (spec.kind === sxT("Caf")) {
        const number = Math.round(Number(value));
        if (value !== "" && value !== null && Number.isFinite(number))
            return Math.min(100, Math.max(0, number));
        const before = Math.round(Number(fallback));
        return fallback !== undefined && fallback !== "" && Number.isFinite(before) ? Math.min(100, Math.max(0, before)) : spec.start ?? 50;
    }
    if (spec.kind === sxT("1Na")) {
        const word = cardLabel(value, 6);
        if (spec.states.includes(word))
            return word;
        return spec.states.includes(fallback) ? fallback : spec.states.includes(spec.start) ? spec.start : spec.states[0];
    }
    return cardValue(value);
}
function cleanVar(raw, taken, { field = false } = {}) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = cardLabel(raw.name);
    if (!name || TAKEN.has(name) || taken.has(name))
        return null;
    const kind = kindOf(raw);
    const spec = { name, kind };
    if (kind === sxT("Caf"))
        Object.assign(spec, { low: cardLabel(raw.low, 8) || sxT("xD7"), high: cardLabel(raw.high, 8) || sxT("Dhw") });
    else if (kind === sxT("1Na")) {
        spec.states = [...new Set((Array.isArray(raw.states) ? raw.states : []).map(value => cardLabel(value, 6)).filter(Boolean))].slice(0, 5);
        if (spec.states.length < 2)
            return null;
    }
    else
        spec.what = line(raw.what, 24) || name;
    if (!field) {
        spec.start = cardVarValue({ ...spec, start: undefined }, raw.start);
        spec.when = clip(raw.when, WHEN_MAX);
    }
    taken.add(name);
    return spec;
}
function cleanList(raw, taken) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = cardLabel(raw.name, 6);
    if (!name || TAKEN.has(name) || taken.has(name))
        return null;
    const own = new Set();
    const fields = (Array.isArray(raw.fields) ? raw.fields : []).map(one => cleanVar(one, own, { field: true })).filter(Boolean).slice(0, CARD_FIELD_MAX);
    if (!fields.length)
        return null;
    taken.add(name);
    const count = Math.round(Number(raw.max));
    const max = Math.min(CARD_ROW_MAX, Math.max(2, Number.isFinite(count) ? count : 4));
    const rows = {};
    for (const one of Array.isArray(raw.start) ? raw.start : []) {
        if (!one || typeof one !== "object" || Object.keys(rows).length >= max)
            continue;
        const key = cardValue(one[sxT("XPG")] ?? one.name ?? one[sxT("PHAnTw")], 16);
        const from = one.values && typeof one.values === "object" ? { ...one, ...one.values } : one;
        if (key && !(key in rows))
            rows[key] = Object.fromEntries(fields.map(field => [field.name, cardVarValue(field, from[field.name] ?? "")]));
    }
    return { name, of: line(raw.of, 60), max, fields, start: rows, when: clip(raw.when, WHEN_MAX) };
}
function cleanPages(raw, vars, lists) {
    const names = new Set([...vars, ...lists].map(one => one.name));
    const free = new Set([...names].filter(name => name !== vars[0]?.name));
    const pages = [];
    for (const one of Array.isArray(raw) ? raw : []) {
        if (!one || typeof one !== "object" || pages.length >= CARD_PAGE_MAX)
            continue;
        const name = cardLabel(one.name, 6);
        const holds = [...new Set((Array.isArray(one.holds) ? one.holds : []).map(item => cardLabel(item)))].filter(item => free.has(item));
        if (!name || TAKEN.has(name) || pages.some(page => page.name === name) || !holds.length)
            continue;
        holds.forEach(item => free.delete(item));
        const tap = line(one.tap, 100);
        pages.push({ name, what: line(one.what, 120), holds, tap: new RegExp(sxT("OtFfA5-YoCAEAWxZr5_niuBWunzibZw03ev"), "").test(tap) ? "" : tap });
    }
    return pages;
}
function cleanLook(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = cardLabel(raw.name);
    const shape = line(raw.shape, 600);
    if (!name || !shape)
        return null;
    const art = line(raw.art, 80);
    return { name, from: line(raw.from, 80), ...(art ? { art } : {}), shape, face: raw.face === true || new RegExp(sxT("PnDItn2Vl6iKmbMTmi-KZrbkMh3jE-vmws7ne4"), "i").test(String(raw.face ?? "")), day: line(raw.day, 160), night: line(raw.night, 160), motion: line(raw.motion, 100) || sxT("kaf"), strip: line(raw.strip, 100) };
}
export function cardClock(text) {
    const [when = "", tail = ""] = String(text ?? "").split(new RegExp(sxT("xcl8SoYtAS4"), ""));
    return { when: cardValue(when, 30), night: new RegExp(sxT("8jvmYY7CoRvCuOiCqOy"), "").test(tail || when) };
}
export function parseCardPlan(raw, { pick, before } = {}) {
    const data = looseJson(raw);
    if (!data || typeof data !== "object")
        throw new Error(sxT("qPB4maFdmt7FyLNvLMI9ym6KvvyfhYEbfikYpkIrzMbZjOrjdXhsNLY5"));
    const taken = new Set();
    const vars = (Array.isArray(data.vars) ? data.vars : []).map(one => cleanVar(one, taken)).filter(Boolean).slice(0, CARD_VAR_MAX);
    const lists = (Array.isArray(data.lists) ? data.lists : []).map(one => cleanList(one, taken)).filter(Boolean).slice(0, CARD_LIST_MAX);
    if (!vars.length)
        throw new Error(sxT("qPB4mxOa-t71ZtLxHz77mFFfAOZGIHEbrQaUqGIrzMbZjOrjdXhsNLY5"));
    const listed = Array.isArray(data.looks) ? data.looks : [];
    const look = cleanLook(data.look) || cleanLook(listed[Math.round(Number(pick ?? data.pick)) - 1]) || listed.map(cleanLook).find(Boolean);
    if (!look)
        throw new Error(sxT("xUsSc4Yh58DkWX2hJWN87EZ1YkZCcCmco4GA04"));
    const root = cardLabel(data.root) || before?.root || sxT("uXNGpMoP");
    const clock = cardClock(data.time);
    return {
        root: TAKEN.has(root) || taken.has(root) ? ("" + String(root) + sxT("tCf_2jom")).slice(0, 12) : root,
        time: clock.when ? ("" + String(clock.when) + sxT("l67") + String(clock.night ? sxT("PlC") : sxT("p7f"))) : before?.time || "",
        vars, lists,
        pages: cleanPages(Array.isArray(data.pages) ? data.pages : before?.pages, vars, lists),
        ideas: (Array.isArray(data.ideas) ? data.ideas : []).map(idea => line(typeof idea === "string" ? idea : idea?.idea, 160)).filter(Boolean).slice(0, 3),
        looks: [look],
    };
}
export function cardStart(plan) {
    const clock = cardClock(plan.time);
    const out = { [sxT("p8Nr44")]: clock.when, [sxT("EGNWTy")]: clock.night ? sxT("PlC") : sxT("p7f") };
    for (const one of plan.vars)
        out[one.name] = one.start;
    for (const list of plan.lists)
        out[list.name] = JSON.parse(JSON.stringify(list.start || {}));
    return out;
}
export function cardInitText(plan) {
    const q = value => (typeof value === "number" ? String(value) : JSON.stringify(String(value ?? "")));
    const start = cardStart(plan);
    const lines = [`${q(plan.root)}:`];
    for (const [name, value] of Object.entries(start)) {
        if (!value || typeof value !== "object") {
            lines.push(`  ${q(name)}: ${q(value)}`);
            continue;
        }
        lines.push(`  ${q(name)}:`, '    "$meta": {"extensible": true}');
        for (const [key, row] of Object.entries(value)) {
            lines.push(`    ${q(key)}:`);
            for (const [field, cell] of Object.entries(row))
                lines.push(`      ${q(field)}: ${q(cell)}`);
        }
    }
    return lines.join("\n");
}
const kindNote = one => (one.kind === sxT("Caf") ? (sxT("CtDGtnA3OEhmmOHT3NdmZNmBmHGrTcjOoL7W1I") + String(one.low) + sxT("cM5Kz3hRyd1T3PDg") + String(one.high)) : one.kind === sxT("1Na") ? ("" + String(one.states.join(sxT("4qk"))) + sxT("27-5cx8ZD-C0uy")) : one.what);
const end = text => (text ? (new RegExp(sxT("8jveOuerTBKZRGczolG"), "").test(text) ? text : ("" + String(text) + sxT("4Kk"))) : "");
export function cardValuesText(plan) {
    return [
        (sxT("7Ok") + String(plan.root) + sxT("Qe28qfvF9DLkNRbCc7G")),
        `<status_current_variable>`,
        (sxT("PFPodSd4sAv7rUnRKxML64") + String(plan.root) + sxT("BcL7Slpnec9")),
        `{{format_message_variable::stat_data.${plan.root}}}`,
        `</status_current_variable>`,
    ].join("\n");
}
export function cardRulesText(plan) {
    const at = name => `/${plan.root}/${name}`;
    const patch = [("{\"op\":\"replace\",\"path\":\"" + String(at(sxT("p8Nr44"))) + sxT("0YLlqFp3CCseGBX2Z0AcdhYRmwdnxO4HK8R6qw4b"))];
    const first = plan.vars[0];
    patch.push(`{"op":"replace","path":"${at(first.name)}","value":${first.kind === sxT("Caf") ? sxT("76Iv12LK") : sxT("zAaaMAn4wN4")}}`);
    const list = plan.lists[0];
    if (list) {
        const who = Object.keys(list.start || {})[0]?.replace(/~/g, "~0").replace(/\//g, "~1") || sxT("PHAnTw");
        patch.push(`{"op":"replace","path":"${at(`${list.name}/${who}/${list.fields[0].name}`)}","value":${list.fields[0].kind === sxT("Caf") ? sxT("76Iv12LK") : sxT("zAaaMAn4wN4")}}`);
        patch.push(`{"op":"insert","path":"${at(("" + String(list.name) + sxT("BcaaMqFOpF8")))}","value":{${list.fields.map(field => `"${field.name}":${field.kind === sxT("Caf") ? sxT("Caf") : '"…"'}`).join(",")}}}`);
        patch.push(`{"op":"remove","path":"${at(`${list.name}/${who}`)}"}`);
    }
    return [
        (sxT("7Ok") + String(plan.root) + sxT("Qe1ytWxHslvGzDnsc7G")),
        (sxT("XOk") + String(plan.root) + sxT("kif9aCEMapui2_fXZ-W3aOJm0RWP4sTOtWYu-0tPAb8oCUH0equu-vKTYE98WDkENkPuJR5xi-yRKF0I-3VbhhsVmEV_hT6rPx4toW4N0GqxnUNw5ckwLy-MPK9IysP2VvkqFeJoh0_3NtThHg7dS10Nhn2MqPMj2rTrwIUq8oLK0pO6RniaCiJpNP7skytx9-OACpxnh1svn91ETUhfI7_aEuiQOcBe_6fTV0jEPzhgb1y_gV0Y4H6wBBxhBx7eSPR4ubXV5ehSkeOMHga")),
        "<UpdateVariable>",
        "<JSONPatch>",
        "[",
        patch.map(one => `  ${one}`).join(",\n"),
        "]",
        "</JSONPatch>",
        "</UpdateVariable>",
        sxT("kojKiPvHyUswyIgHmydE_DflVLHfykk3H-2dA6ftERkRk3PnvqaeD8KWmAHphvm2Km6cKgqagOa2h3j7md15chBqyikPtzZsZCGfjI"),
        ...plan.vars.map(one => ("- " + String(one.name) + sxT("sE7") + String(end(kindNote(one))) + String(end(one.when)))),
        ...plan.lists.map(one => ("- " + String(one.name) + sxT("PIe9M0O-we4") + String(one.max) + sxT("z-lrMgcturU") + String(end(one.of)) + sxT("DJZrMfSEurU") + String(one.fields.map(field => ("" + String(field.name) + sxT("T67") + String(kindNote(field)) + sxT("Tz7"))).join(sxT("4qk"))) + sxT("4Kk") + String(end(one.when)))),
        sxT("EBYPJd7tpr57eKHPvSJh1Oi8oxsSx8BI3jl_92RuwX8FvrZO5MTL5LBuG-MvkQFofRBujUMb2D1VnVSBCnKBccsTGpADneiRMRhdr5p2c30KQcgGeSkluLwdU0Q"),
    ].join("\n");
}
