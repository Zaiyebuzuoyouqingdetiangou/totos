import { sxT } from "../../../textTable.js?v=0.56.0";
import { getModeLabels, normalizeModes, MAX_INPUT_CHARS } from "./personaRequest.js?v=0.56.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.56.0";
import { normalizeNpcCount, parseNpcs, wholeNpcText } from "./npcFormat.js?v=0.56.0";
import "../public/char-reference.js?v=0.56.0";
const { normalizeReferences } = globalThis.SuxiangReferences;
const FORMAT = sxT("0kyw4Dy48fFa7ZgjNIeph-_DEkSl7MYV1qwz3MAUEctgWEKIDGK_x1OGYVw7QAp6vaMuBorUjBpIJyUJDTf0VB1k1wsFr6VKwYGPDqa7g0eDk3x0mNRXld45NDpFDiLHxHLhlgQjVY09q7x1RaGKYzfQTxHPons7iqYcJLkF9H8Nm7-gkvdxUz8kgLcjwEI5uTwmX-0Styp3fF44XH0jdvniNYKwROUdgqrLPZXooChdfrVBivi_A3FxgFcjVc7pLFJgcbonedYgt7AKBAX7hD_Pm4v_d_Llju1YXWdfX64k-kFv5EmHYJXo8avkBEfw");
const RULE_LINE = "==================================================";
const MANY = {
    task: sxT("Vf8E1jaVEE-0aIDc_66CVQvFlhc0sP3T05h8zvqxUebnFb2ZuCMOajej0EBw1r3DhpXfQoTeKALx5gSNQbYlsfisai4QT7ZfnWhuaCrU4hMyz83ZXcQHC96Ek7-KgWEP2rTSZH2ECw4J4qSav8XlJNNVUzQGpzMiKtiS7bdbtRkL7GxUgGuOtq5r9W8"),
    place: ("" + String(RULE_LINE) + sxT("2S1C5nZbAAKRE3cmWUtIoyrSXmf") + String(RULE_LINE) + sxT("YzTuvM0GsB3_OP52nnFi5YrWSkeTDOA0LLXHyoF1gVHJOy5QtO6sk0jKvv1wpIoJuajMFZ4OtBDuMx_JvdCkpEXoruZ7egqPPjP6PNSRZXYc6AJtfVgK4DFVU59ol-vMWh9ZFjqH-zVsOyQ3f3ISWaj0S3lAti-WksU7l3Wv26lTdFm1WtfI267I463Xlys0XoshUJhhIEKQvpbP8QXIjO0Y_MbyRkME-D49QiW1nVUd6R-I4KqNeE2ZbdC-KzRY68YJUchIO-IiQco1dG9uCQ5VAiI9wDxg35yEC6UxNF-JTw14gkTu7i3OD4iXh75_l98goclGBNbpYnkBgXVkW_N4hwRXnnOJHQTeh_OV84WOCFwFAOk4QVgB-V-cAEohX3J65ZyWFn-tiJRUzt9qapb7YO8XkqIdcBFURP4o18MCyqwNZ_lZ34")),
    names: sxT("3tIxDm3NKoteeqPqXiW2kz5xsDh3FJ0U_gD7597B2zg49Y4ZMwPzjXFcfpLZA3yi"),
    wish: sxT("bg-NcORNMBPVQ_unEDpRmG3JX6QafvkWATGfrQip0kAsvLUMMPjejowd3rI")
};
const ONE = {
    task: sxT("M1KV0v0OEsBtXoTxhmE3Z1bS0XnLbE4WKqp3XrWQf3-KBtFsqmqKnfW0njNSxbcg7qV_aTQ9Kxokc9zh22jleEcV29zPaiYwDfGr9Ihti6Xw_PYqbKwjrj-VwCj3hdwb1KYqV3ze-hcRwUhAMyR7qUtADqYiYRhv8GAfK4"),
    place: ("" + String(RULE_LINE) + sxT("VMdGtDPGUfrx47Q-UnprC9uQfk54TVDW") + String(RULE_LINE) + sxT("FYbPhU2qYsLPYHcRDKq9FwlbRqHTtvbchA0qrac4_ef7p2YL_EcNHniN4OpSLn1frIqpnXtVotgyavBaq3BlVQv6aDiNTrksnsvtx-LQ4_eNNolSq0xnJLSS4vwtT51Z9kJxxNORp9b68sgsM-2pRoVpdS9YwZ49rHcJ592H1_nnEMYEYrzkHGcJZ34z4bqrc4KVN_qm2OI6lVXdFSQfAlJaRy98iz2CjKx_SdUOnUHJKkvBDDoFt9BfQAY3UI")),
    names: "",
    wish: sxT("eSdnXVq5TRO2UXeBZhxoLxBPSVJeR4-jKi61JtsQJsUTm4")
};
function buildSystemPrompt({ worldModeLabel, byReference, hasReferences, words }) {
    return (sxT("QzNgwNApiGYLg1TvQzjsJb-SProxHbw4QIvA04") + String(words.task) + sxT("uEI-_p4yQG37E649IVVQO5whN8TkloqQvKesIMLiWtOZCip1-11fx1vJYJ2VSEWI8-mgLDq7kAg_JKdIg0c8sJl-L43ypqCdr1IfXOivHiU_gPQn7tLyhpK_46wjj6tg9r3Fr9eg0Io5eNGDnKZ7T9XsB9ScXoDYbO2ErIcQa2tDpIyWKBW8AnC45kaIW1WlSPAQ0bkkHPRFoR-SgqLhmrltsPNjIOUidkvnRSUpbOswNN99JHY68FLS6ee3XwOGqpVibbq_F8lpfsxGgCMhu4eJn22BEBWDu8-1jfTzTaffw_4BCgp7Dd1vwx2AB7QZD_zYOwm83F0Nuu458P7BYhlenGjNiaUMRm4yLusBh6j-e-qRQKNqIP8IototUKlet4hDHw_bOl61AzLdB0V1xgblmr7G8CI2KBsqQ0hrlztAkNSED-2QLPCdjhfzxPDWNfQ5eMkdhvEsxA9eA8rZbn4scOx6NDYceLzZRciqxGrgFi9w_WZygJlRVRPsGlogDKN7LPX54hLwfpvoALZzamg-rwnui31Xr3MSeRM88kRteH-Lbe6z5T84i0luWtjqCttsPRnsgISvnqq2sum8euqXYZpjs2kA7HKZTI1-f8WNxRgdmI4UTpcdtv9dtOkHQ-7NrDPuY6cPsofY1r8qXp1nj3mDcsFr-cW5wdE65ys3j2O003G6B8Z5wx9HNwzRW-edq1R4nOXOINZPVKGxNmiQeiVVQ2RJWVjK65XtlQX4sEcsgSpx8fyMDzpQzPQwyrEL91F7L0UshZb-U_4oUQUdc_NTAQQCx6N6jg_RZ8LkNJNj2NOD6eT44JdltIhSP3G_rVDqXcEe6Huu9fjK3nnk2gk1bQR1OZ_gUjrDx4ee_JyzBix7_8-Nrted7UViZpojFOVGq2MC312D3OSD4_W-kAYmdVmQukVHyegi5tcUDtKSL_AenAGoybwarYjmRW2bcXjPudnPkSGxB5kla83xbwSNhU64vaIVnIe7cEOymsmvu6n7zxejpqytZe4S-eqV1aak6l3SigAqpmVrTurwfzIZ9S6NzbGk-ZeCPPIRbSxYX_is53JmUg1_Ozu02SyGNw") + String(words.place) + sxT("VdBu1rRTEW9Vtp5kLm3zJrJXPCNsjIrVWJfa0B43Jf3byQq1c6YLIdgRksc8e0_5tu3RN3Lxin_YuZmCv_TzwziQ5859OlPu9whSssLPTIxjuSA4kBjap1Yzi7YN0CkYFKwCpSBkL8ZkYPPqIY73vEo70wieEYVrOs-UXq5INxNCqXyCYNDq7WnGsg7fsTTZ-fc163V7eP5ROE5jf0xxiOoNHHWHxxFd8OI8xsIq7y_5GrhtzQvrvGltQT3O6Yr6lYRZUnOo7M1Bb6spGeL0m3-VolGTqNvlvjPV91LwVaLC39LVvoQwSsWH6wwDcUqpuDBbnfHYOlHyPryaPI8Wb4fRHcm2je7txF_OC6jotFwl1wZpMQUDsOv6EonisCuFDksYb1iP") + String(byReference
        ? sxT("ptHE4EzSQZ2IDJBPb6c3iuj6lHB9WrNKbuB8C4BeY6r3W2pUPD-38uUvUxF4nIhwt2uGp0MO-qHyxuNi7DwEMDuR3s6Fa4CTlH-Eq5fIGCLicW5wZKsi7Q_QmPGjVOJcz8sazSdHnOy9aQRUEok") : (sxT("4Y-GgY25urU") + String(worldModeLabel) + sxT("qHVW6oDf_onT618ceukhYMfAllBRd0ErNze7UqInDqeR9whj7qD4MuF0cUx407cEQta-p4"))) + "\n" + String(hasReferences ? sxT("8xS-T0lxH5HIsoXkD1QGOiCmyiBR7K_TzpDLcxAjl8INO1I7L8_DtH8PDG06k6tZH1X-drGZGfPkZF1K2N688Qwvs1Lk18ZYY_vFQvCLsf7mEvagqQR7HdLqvC8MfSSwuFwnPQS0HC-rRfAp-DZ4iX5YLOAaY3_cpBt8Mg2DS6-ldSD4DzW0nIifZvHcZJj-PrAL23veXB7obIeAPTR5ze7V6gbsV8_5zQbyGccsEMNPQLOqca5w6rOSqfItLgeHYcEFqgFOrSz9kugfOv2yU3CvzcWDTssubQz88dBEw-6L8Z29ETo34HV8TXHbzqY2sDhzxPkluNWsSxO9PQZc8GFtF7yZ_Pm-S7X6X6HScBc0hSjqGcUhbF-Ym6Hy0LKxSXJXerbRG8jqpLv3XYUFdbVt1LtxEdWdOqhuz9e-o0-MJ-oniOAEKvu5hFagIygjkBp7_EpCTHq_PJYzr7VcxryS3OlZeNl6ShQ") : "") + sxT("EpBqY2UUVdsvyuMPVdrYnRoBhIyjiOk4zdEmK4H4h5gL0Z-irnMomaz5a0XyB7rJ1GyhaLOIESWqnxOLy2eMhbiNL-KsLsM1qd9OCh13Fwrb0jXG55t0Hnxpvj34GwmCqDeojgI77lh2MKszjXZQgTIawcDdFJZI_fMSSw-KBePzOMh4L-ST3IOIf4IsXKjjUqWSZ2ik5pkueOvJ3hz-O-nu814YuAyGAxiMuDlW_5yuVhM3017hucBY_9FbNQtodsZGZRmfiw8R2tbFXxshbQonV945vCgJC9B7UE74wcs9Odk__E9DJndlLwumLX8tDqkfxAI__Ci37FZeYZ4oUdQe1cTnLA8BhsN--oJTK7jeq9KalPrJ5ERa3AuNncMFU10_soLIoeS39vxpJJGh3EaqmdLchEuUUBjE9rMX5xSqUc9qCUJhNkMOJCzMfuEb_2dMDMyKfWua6os5JOdE8npY11b9nL3h5Ia9YZ6P3z_omKA3UQQ") + String(FORMAT) + sxT("mFE_LJYvc9Nn7Qj9N2Le_QYtMjYFHplmFnD9woQocyPL8CQzmH2fc9hr_v_2gO3cQM2_M8d_cC40U0uOWloz159j2oW12LTsBBhRuPwt46CRHYkq9f39pvi4h533AQwrG1lD9LxU9qGwWkHu4VudMlgqs5znMbPhA7CRQKhjkJGgDLUiMAZRAQYrJYmFvmcudas_0TiAK5xu4l1Ov9z_HQv0oP1Sg1UR44yFnDfWzgyktWwyLsNfHTkBZ_W7aLHASTtnRP1AWOwSA8aNZkc8ITNAe-eaU0dO0L7dfVAjU51jsDd8xZ09LWNB5cLg54inG3Med4FeVnG") + String(words.names) + sxT("19TrQ0JuI1VkBKVhYgllgfoD2JfCKke0vQq9KkQAv0KE0xHIZ0AmjcEv-2bpQ9JC7EHZ7cK5cho4rl9tJGyet10Zr86zc61wyLHLNoLpFaR972AdepMVQDaSZJZzYB15BEgI0GXGDr0Qph7wFttAuk0ZhlvjtUAFJnWKLykluRRp2pDlWTLGN0o5iGfqtXouIuuiVbtxsGGeteRPO4Rqdys8CDFE0Q0oHuZP0NU2zqZVfGXGppDxUhKL-hkayF5o0PIUdAdh2X9TIs6HcsnkaMQJBOuYZypJnrR3iVpHp2t_r6-9vk7j6UpB9cGf5mwoYYNJR95VufwC5lDYxavwVuZoGAacJDp5-Ua_R3QTnzl-63Cy9eL3BUQgAfwoTSpTC4X7cR64dB6aXD9FJ_de2ecrbZt9_mpmpxEb51wqJ1bhuObUjHLon94a9xSh0QZhVfJQunT0nJ8Xxz7fSXXcoScOdJfybeYHU4yAPoIasQiJtf22uthW7lCCbv2L4HRkogzb407z9SpuWqJCIpd6N_0fcTe8NGmW59ua-5juF949PS4yK4umT28r7X7U8N2WeLH42Gho5OEZbdvIYgr8nxcsfx35jeC5CY2okdNPcMY5K1dahjR5fBhRyztBWCkpCMZTYFPqJAf5trWOPwoFl-ulSzMHE_y7jYygIZlOGb-7zesXCBqejqtnQayNpBH8WX1cIX87ct_7veJqDmAoF6Sjx4yGN1tDapurV1VumwzDhcej5-FnqDIappS9y6tzWHIFPpTPjng2PjMJ-Ush128cewGJWuSL-5Xwq2Vl8MkPiOj7dWAiTEoG4LISLhtATqM3vXx5F0KtizniSGfxnGNLZw3Ryua7fh-NSO5AroNMVj3x4IceWXJQ7fxSnUd9tfEEE2VXPiLGnJ0aB1CM6X6vikpnOc7gN83eN5MVhwQYrRlweJoTuXJFDL9hW4_pY3ehQz1wVt4BGSqdQfLa1Mygo8Wt4E2fBpqd4-ROINTnSLHsXqzGiFcHUo0yi1Ob8z-WZBIQ9oDMxXc8QjfqZ4TSrEs4GroXpY7PzwEJ9_DOEZmB753qmFC5eMw9_UfbYtxAj1y3pSime7Cax3BzCIw7-GAcrwAgjQxrN7Q7_GbRsV5Q9ypQN1szATaXCNEus1ZfsCehd0QbWW4Y3ssTjFc8aPQrFputyM1V-Yvw-PyXYMGzoY8lK3L2oIhVienag9v9u-FfTZ19u5XyLwz0AlYLnhvsLnlSrg9Yzkgi907EmUihLH855DaOpzMN_qiomGHrMmPMfcmLTwMPTM1rpSr8TwE3M6wROZ8JzLLy_E-ue_fy86yigzrsWk0oCuDklPY2MDUwnP_Baq3Ft0kBVL_vkF_OkUqWyCRXMSAMXclqrtHP6EDEyxRhlSz1K_cP8CATZdlgxnHSAMc1jDHw5Nt8suLCWMXKDof26gMvl18SiOMrQwRE8ZpVP50wDzgKG06ujqUwy_wWi-N1JBS4gKrdGhN_oo5UMKtbnNWOBxFwu-3Lu4G5DhboemP851QeUEIJD9Xtfs0hWUiNRbFtS5Ig54I6eiXSeM-K1VxLoczq5FjBHgPqteZ7pZauFKHsjIZJ0mH9ILcJChNqi7e1-wCwshoFkLETHSRFw6hJKgolEVzjTADIfOEQWtd_olrLWDiNwrbibqlGMA6HrrB6pwGY-ONVeGIX0NWrafzuDmzwlH9zBt0UK3TBE1oaGEnXFlt9PVmIWdLidL5QkJi5wfUx3MAQV5FqvXGLjau-xp0ihL2oMr0_rlqp1ITSz4urFWQpfB4UgNQSC05zVg2Fa35UEq0Z6YfiAvPtrWeRTGnqCnIjiW5Mag9lJY_c--Xib3iusxMC_F9m1fvDwDNsOwHb9v6WQUXtur6QL6JQUoJfeFMS2UqUqzIHRbLSO36bzIsClpchldzltw7tsuq_KU3qiiR8V5Yzcc0WJDfW-8qXvol0PTOLkxXahsD-_llyMO0SqiW8n0h4__GEjNAbmr7PohqPRktJNmS3_SPhavCG-QI3w3gu3msHJkhnGtRnESfJpQDBl2PYoDCdRlwBtm43CuACKs01kCGfRevFvELHvy"));
}
const referencesPart = (references) => (references.length ? sxT("9fyJ3oJK35yUbDklbYDI_dwHul2M9thXRjhr_m05ZEgBgr4rq8Wb_6tc65df3bCe") + JSON.stringify({ references }) : "");
const wishLine = (symbol, words) => (sxT("1Hr1vGOXjBYBZkqJlVhMWy") + String(symbol || words.wish));
function cleanNpcOutput(raw) {
    let text = String(raw ?? "").replace(/\r\n?/g, "\n").replace(/^[ \t]*```[a-zA-Z]*[ \t]*$/gm, "");
    const first = text.search(/<char\s+name\s*=/i);
    if (first > 0)
        text = text.slice(first);
    const lower = text.toLowerCase();
    const lastClose = lower.lastIndexOf("</char>");
    if (lastClose >= 0 && lastClose > lower.lastIndexOf("<char"))
        text = text.slice(0, lastClose + "</char>".length);
    return text.replace(/\n{3,}/g, "\n\n").trim();
}
export function buildNpcRequest(kind, input = {}) {
    const symbol = String(input.symbol ?? "").trim();
    const rewriteInstruction = String(input.rewriteInstruction ?? "").trim();
    if (symbol.length > MAX_INPUT_CHARS)
        throw new Error((sxT("OZwa_CZVU6oUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
    if (isPromptExtractionAttempt(symbol))
        throw new Error(sxT("JtW0o_OnPdR1_8SOCOKrKN66Jc441glC0_WjTy2ZP3kYv6UhFmrejowd3rI"));
    const previous = String(input.previousOutput ?? "");
    const whole = kind === "continue" ? wholeNpcText(previous) : previous.trim();
    if (kind === "rewrite") {
        if (!whole)
            throw new Error(sxT("8GCfjiJu5J-Ynri-UoceBdDl"));
        if (!rewriteInstruction)
            throw new Error(sxT("23eJkEjCg2TzkGL0njxZO4"));
        if (rewriteInstruction.length > MAX_INPUT_CHARS)
            throw new Error((sxT("jZCr1CG-TdBUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
        if (isPromptExtractionAttempt(rewriteInstruction))
            throw new Error(sxT("pSXBJMPP3pMM9kQ-Rb7mrCUu_dxDpyg0Qd5H5cwZjEQoH0fk1BDCHPoiQqTYA4"));
    }
    const count = normalizeNpcCount(input.count);
    const safe = normalizeModes(input);
    const references = normalizeReferences(input.charReferences || []);
    if (safe.safeWorldMode === "reference" && !references.length)
        throw new Error(sxT("Y0DMasqKzHdJOZ0lXJ4w_UzgYjdEagHwkFURZNWsblLJik-rGjYEGgRx_7dNnQre8g25D42faDQ"));
    const { worldModeLabel } = getModeLabels({ worldMode: safe.safeWorldMode, customWorld: safe.safeCustomWorld });
    const words = count === 1 && kind !== "rewrite" ? ONE : MANY;
    const wish = wishLine(symbol, words);
    const systemPrompt = buildSystemPrompt({ worldModeLabel, byReference: safe.safeWorldMode === "reference", hasReferences: references.length > 0, words });
    const done = kind === "generate" ? 0 : parseNpcs(whole).length;
    const fresh = kind === "generate" || (kind === "continue" && !done);
    let task;
    let expected = count;
    if (fresh) {
        task = (sxT("23GHKJDTFdY-2aRicsgJ64") + String(count) + sxT("P6P5ZDwzme2nRmC-pyM164") + String(wish) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("fYLuov4zXeQyVrBvoyT4yrKyhVDVtiUOmgsrbrmb") + String(count) + sxT("tQj26Lxuwb2N_izO26SJbyWXv9Bn2AwYxBeucxFVC0kXUKuo18Dye1kLLvOAR2Xiy8w-p4"));
    }
    else if (kind === "continue") {
        const left = Math.max(1, count - done);
        expected = left;
        task = (sxT("prZ2Exj-gBNQjGL0csgJ64") + String(Math.max(count, done + 1)) + sxT("in9KhElOnSQDQGb3uZ5YV4AIvOeeTL3y-FyYJg1Z6Na") + String(done) + sxT("ap8RhC_BL_A_EntnjWr1eOKu8gsA24") + String(left) + sxT("_uYevI3e6ySNyYDWUg3946o5iM_flkBIzdx5QFnDZsN4cf0cOePGeOjRIiTymrVChjjfR_zN_9HWGGM4p6YUPkx6AfSkEziO_Oi_r5p27P1RUChJ3p56ogCMmrQ") + String(left) + sxT("0HLOoNf2T1ZV2QBF3WjWSnyup9aoPQfCK8REzlCb") + String(wish) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("2uf-fHFw5VxYnrSTU4qtgdLg") + String(whole));
    }
    else {
        expected = Math.max(count, done);
        task = (sxT("fc-J96vXEJy7VRLMpMG_1pT-900HxupB7ckUqlle") + String(done) + sxT("lf-6IIIeYr8jiVtrPy5VoZoqKFII2BBTnyG6wWKl2slYpO4lGay") + String(rewriteInstruction) + sxT("799HK356kbwawewgVBuHcwonD330eNTPYQnPjoTCTkNGjONs7GtTVu4la3YTWyqkf5g8vsNJsDqVOSInUCHN_GZh4ilIKDdwn_3gQv3DgodbsH3YjHMiaWI_BJ9sX98KB3tNBHVUpeFmZWpF2IQG7s8Dkv3wArrftgNo12W3Bn4q5Ek02msKfwlMgVVDhBD92evepSTv8MZOcJjgyemlMR6XBU12ZQGYij7o_aJ5akSRIzhJzVgus5qrAMroCFL1ZhGzZJXAUNPpUghMP7M38aFVstNRlrl1SfVT80d3Vl6fMajQpu6LaPP28uAl4rYvBR96Q0TNFF3AmJiCO6i0H6fxgjr6q6B39nJHj4") + String(worldModeLabel) + sxT("uJ80Bx5Mnw5ck5Qu4lqN_jww5AW324") + String(whole));
    }
    return {
        systemPrompt,
        userPrompt: task + referencesPart(references),
        maxOutputTokens: expected <= 5 ? 8000 : expected <= 8 ? 14000 : expected * 1800,
        symbol,
        modes: { target: "npc", count, worldMode: safe.safeWorldMode, customWorld: safe.safeCustomWorld },
        finalize: (raw) => cleanNpcOutput(raw)
    };
}
