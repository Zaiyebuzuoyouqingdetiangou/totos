import { sxT } from "../textTable.js?v=0.61.1";
import { d as readReply, C as CUT_REPLY } from "./ball.js?v=0.61.1";
import { S as SUPPLEMENT_LIMITS, j as apart, g as cleanEdit } from "./helper.js?v=0.61.1";
import "./idle.js?v=0.61.1";
import "./boot.js?v=0.61.1";
import "./chat.js?v=0.61.1";
import "./panel.js?v=0.61.1";
const LOOKS_EDITS = 10;
const LOOKS_BLOCKED = Object.freeze({
    photo: sxT("78In1uJ_LhdhyGz6yPC8aGbT9Ou0F1Ue3WDRPaWpCpYvkm329H6nQM6hFl_yiQjHmKw"),
    unfit: sxT("9K8CJ4dPpBK9ffkK7Xs4pbIo7GvSzSJ4qEQNhTmsbna"),
    unclear: sxT("oQSHu0tULtDTO5Tv6bCC9_BTf080ur5DHuwexBuH6x-izBW2bwDN1sXo8gDGfKKvI7ODq7qTaDQ"),
    noimage: sxT("XO75XJIrMx66QXsrkMUJaiopOdeyrMNLybYp3196d7ayY7WVPLn4MXTilDPc6IIae8uTjmFkRrswY5WOFOltaWsw4MYrauClDYWsUeDU0D3MdX5kPcgVq2Sc")
});
const SYSTEM = (sxT("oCVI_CYPazEQz8kPmCHins5z0qDnwp1dJabIGL-PLmI3CUvS5YiNRR_HLdQyNUovvgwJxXGABctEGPIHW08ypjOmx9c8eMRAXF7rgrigaNI0PYmqkfMY7irDKY6UEqwm1KYt5togak4CjGsuiS5q1tmvohhxCRL7W-8l5kvVZIHP6Tab8C8h8g6-C0IQ5fcPPjmFEp4uE4h8TK4lSbdWxRpkpYFQ7bf0-Lfr5wlLG8fWFjVKLr0qUsoONMKC_HtSPHhOSz4lFwH9wUNPq2pg53gYqKqXeGeAFctnw92InSpmV9lxhVqzLKU_kSzgqwXrIQIAEVSaIwIYDQbzwNGbYWx24LPEf02rXSZaDgOgs8y1m2o2kH3opKV4y90eYUrPM9_ipxYQtkOja6ZAj2MYRj26ZsPL2BUyLYZdH9YALUR0VBvqgRcaUbpOzPbx7jf556IU6bg2DxHCYlFoHMdKwen-Dc5subh5jYcimjgNWg-RsaRHctkg6tHuejKDTXq5VMrxyIRJwdeEk5IhLLaEJ96wD6xfjF9qt1sntrx6ufOTcz7zmUr8mrJEh2YT-xiHkdkND3b3OsLSxD-e9CFSjyKpJYAkfxxhxxGDfiCS2ReIh5GQDPYoZDr5wX5NLepjQn0EZ3-i41z0ko-FiQ75zKFnNm_JVG2CLHoyfm5VgDObcsDJG_yYM3CiabzRoVHs8_VHq09RtbiOaUMPFecAadybDmNAs4ZqYts8LxSuneefrdhAc8B1n9hwqOEpeNUsNxVIOqjC68cSG7BsJIBJQK-vnRpJxMbiy0Ptv40J_IsM8lS7jV1KPUfujqDjt7VlhW3-ibNKRkY-6detTDS7MPH5-2pLmfnenKc0ix7g-NuuEXi_OfwBHs0VAZXIh3zZNn1XpRS2h1M95WmIVsLe94IC_5f_CtQhYcrdxfJRf22VvTvaPBQXPvvECjQ_2atyDTb0-FFJcKcAKb8n9QUvQtYWPoljsEQ1JpgDv-pDT0JqxXkz43MmSSK2GxTn44u-G6Jor9wKb0G7v9VSL38Fvs2zPtBKu11-uF_tPggyj0ocx88ctXuFPCZzHoL1-32E0rJzJZjYdwWOjOIaMKz8pK5DNe9y1XA2ecebkjBrMfy7V5G19GFmoGSGg-InGkvbX7Coik6ZuEpI2zo1frTzI1-0JQqQI1dN3HS0u2wUAgj0wchsOpbZP6PG64VDeibnRiJ0Abj3enUEHY78_KRnYBaHb5ITLEhhLSu95IcvVev17BP9X-BE-88xxUDW3UgtTpaxUmX_2YsqtNWGjZbb-6lE1cN59omom6Qh9_ijRDyTUkkb7BZoysJLADm0gkZx95ixK281fZsxPCLxbefP-r-WzbtC-r0l4cABqXKBe2RKTyBxcreATc7u8oiS-QNvhqkTa4") + String(LOOKS_EDITS) + sxT("L8yHzLtKgsY2Pa9h7IsN2qb0lWNgPPlq_1I20HJ3RJUk1rXwMeCQdARmQp6LDeXe42dwrUi3O9h9C5Dlitc4yHMuDZUWK0wrAvHI0pR_uZMG0Zc6d7Ar867fFBrrKlvRbWJfT0akJtjYLNiU8qaU_OS9P0KuWI4nHO07qjR6i2bkDgcZfPXJDxlk4CnwJryMtAQOsk6hppuLz-6nBFKJvyJLVs7d_Df7vpY1wu-IHlTs2PGZEu0XM_fW5ybiAxcqu1lPIT0Rlxuk8MvMBiWbw_nSH1WpPkbXr9gR4GPHr0ti5FrkSZmxP_K38Qqm5cFTgwN1R5E2DpVogZ-6kyGtqPhFQc7c1dnc8pn2U3qCdD2RmfCdjwFjIQ84IeupTFlK-gp395nsSdE27Ccz7d4veTP4TKIxTrsBz5k4UtX5rfVLmb-byUNdSKr9SiejUedO4Hp_U3pWsdmJVSuFrCWgSmkoz-YZ3xl3qcYG6Q_HwBaPI-Dy6BuhyW79IJpCTZc7GCrzre8PnzKGdArIA4YSvWMD4bhQNc5zfSUGbnQ3RtrKbHs0xZqVD9MleInUddCvNx5PgX2P3oGd7Vl0XO907pQernguuJf0beYa72dTy5Xj0pye_JIZsBPhDQIxILkgr9eN1r_MlMeN37Rjz7J4QJpZKoTYwjIVi_hb-9AB_RkfFZ32UJDePxqIKzmj9chsV4-LqB6qqeL4plAi-oHoVSFnONvZDHE6jnMG14AdBrahJRiAA90WZi45d1eE3q9pfuvfkPGbmkGzTBVtu2sEVAxyKlMjt1eBcFxE4vXxs15fd0CGtGyERFZ8o2s73uzsNLEoosXMbEcaxRNYNFVrCIfm1_2_j6CeoH42NjnpHVKBjw67j8qWgk1aEA6iCWDRYVGi-AGCUCl-M8dZkNrkuiWVKP_wVsfe1x7SSxZigB98lOnTEbRbn9EqEq1qWwsO7sZE0tM89FOixojKhiC6GaXsFAl0eu4RHs_zWgYcXhPmKeR84oZm5juXyx-chUOr0AefYPJ_iqW2bPh17Lgf4X6H0VsK0JFEMK1UeURD"));
const clip = (value, max) => String(value ?? "").slice(0, max);
function buildLooksRequest({ parts }) {
    const list = (Array.isArray(parts) ? parts : [])
        .filter((part) => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim())
        .slice(0, SUPPLEMENT_LIMITS.parts)
        .map((part) => ({ id: part.id, title: clip(part.title, 80), text: part.text }));
    if (!list.length)
        throw new Error(sxT("meT8KoEDTVjKB7T9X2oI_Zh4PcFOhet26jSZ_wTvUu3AkodFlxhutDY5"));
    if (list.some((part) => part.text.length > SUPPLEMENT_LIMITS.partText) || list.reduce((sum, part) => sum + part.text.length, 0) > SUPPLEMENT_LIMITS.total) {
        throw new Error(sxT("XhOhp-PGEIOOXW-mBNLrPvWtUkkWYVLo"));
    }
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify({ parts: list, user: sxT("Le4HzsOoeAaDj1jN0emq4I") }) };
}
function parseLooksReply(raw, partIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 1000), blocked: "", edits: [], cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const blocked = Object.hasOwn(LOOKS_BLOCKED, got.data.blocked) ? LOOKS_BLOCKED[got.data.blocked] : "";
    const edits = blocked ? [] : apart((Array.isArray(got.data.edits) ? got.data.edits : []).map((item) => cleanEdit(item, partIds)).filter((edit) => edit?.after)).slice(0, LOOKS_EDITS);
    const say = clip(String(got.data.say ?? "").trim(), 1000);
    if (got.cut && !edits.length && !say)
        throw new Error(CUT_REPLY);
    return { say: say || (edits.length ? (sxT("sGTuaI") + String(edits.length) + sxT("27fVFhkWkEyBqw")) : sxT("UzuTfX34CAAWb7GKWOhNVtIfWozoseHKNfB-ovPGbna")), blocked, edits, cut: got.cut };
}
export { LOOKS_BLOCKED, LOOKS_EDITS, buildLooksRequest, parseLooksReply };
