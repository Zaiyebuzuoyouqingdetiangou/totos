import { sxT } from "../../../textTable.js?v=0.52.0";
import { getModeLabels, normalizeModes, MAX_INPUT_CHARS } from "./personaRequest.js?v=0.52.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.52.0";
import { normalizeNpcCount, parseNpcs, wholeNpcText } from "./npcFormat.js?v=0.52.0";
import "../public/char-reference.js?v=0.52.0";
const { normalizeReferences } = globalThis.SuxiangReferences;
const FORMAT = sxT("0kyw4Dy48fFa7ZgjNIeph-_DEkSl7MYV1qwz3MAUEctgWEKIDGK_x1OGYVw7QAp6vaMuBorUjBpIJyUJDTf0VB1k1wsFr6VKwYGPDqa7g0eDk3x0mNRXld45NDpFDiLHxHLhlgQjVY09q7x1RaGKYzfQTxHPons7iqYcJLkF9H8Nm7-gkvdxUz8kgLcjwEI5uTwmX-0Styp3fF44XH0jdvniNYKwROUdgqrLPZXooChdfrVBivi_A3FxgFcjVc7pLFJgcbonedYgt7AKBAX7hD_Pm4v_d_Llju1YXWdfX64k-kFv5EmHYJXo8avkBEfw");
function buildSystemPrompt({ worldModeLabel, byReference, hasReferences }) {
    return (sxT("WRmp9-EbtvMzQ1Qf88o50pPbJgqeCHb_Hp7K-qppyPg6mxwi34i_wRbAwDR9_7KJgZV-J6oJ24y-MteFTVedlZRhDPKYGosKEIPUr78m2dMiL2MGjyqosmqVpq_UUEsLO6lykKuWcDRva53SjTH1NEYJRZBydvi6-6RyhC_16hVQ1GYFkW0XWc7E3kTL48Zy8kGmj58Erq5MnrHZkp9YdtY3M3PLFmSd3OM4z7qYb4GIGAi4gR0drOupl-8T2yirpQPBW5hA29sh56fvjrGg-cwpvrtBtsUZNkgKwS7atRZXU0nUFwsx2t_kodS-oyNlZJX1WDfQQMuknHNhE4IbPXvRt1nxqhiUy0eE0POntMFn4BbRRaaTQCHTVyanU-SrMK8wGZokjpaQXPnEuyAZGu3TFAcXklpe2DN5YSWw8IF7dWHF18_BP0IDorfn2BJ07rCCSUKdHc7FP0zpTj50QEFgTiQHTTfs43dfFtzo54lU2sAeqwAGxrSGFhCIoS5y4HJUr0ax0oPgSR_c_DQKl1as1IJxy8d2B3s2KuKLiQagc5Hl64ptObny8Yo8XZdSViiby4nYkDa30sUmvOh1vPOj3iXXEY43RgWZxzpcGqFWYY1L2BkDhyzuM86raHaVGUU3ZI61ewfSXaV76or7Nizh1icPfmFfVHhbfsn-a4FNeGxU8Yw3Vml_cu3FaXlXSsBIbqepU0_CZoMkceuMdkh9NHz861SlUBmcab_vedrZIbQvYFZiw4r3_QeosXy3zI9VsTrreqUwJ3UkukEiC-BZac3ct4Lxt9srKfORDfOcygSXDdnEPccneN4-UoXs6wr1TQDNbrlWi1WF0FbU2LvwRqRsJh8-QVRISUdb3XPxWpf3vX-ChncI9jFfE1z8AkPHLoHtl99AUd2q-VoQwUVs_alXUfbPatjN4DKLgNn-WYYtDKa4Nq34ZqyfcYxLWCgBsm7pyH5XvfrToNgiCi5cGA1975Jc1R4Y6_3L0fgA97AkV0SK2LRDtmsSJwXJ2R1-0x0HPW88KOOddKzsUzR_0kE8aZC86h91dq3p9v3DwfuDzyMzeVB1vOfBrpbNqiWRUvwcSm6H0eSfPy3z8LClYMPXUseITjrTRu7FbmqltW8mOC2EwewePemTqYbe74FxbWCOpsd2Z7IvtD89vlF3JyACH_0srJ58GnXiM4YPOCvLzbrpbnOebQv6UkY8GHPYj350SLCre8yoH9eFtULzKDIhFYcqebgqqi0oBiOsOVdL9GIJTYV4rUzez1FvJV8caPdQE1B-6IL-67zsXvfsR3_6FDyAHAgYIHw8hUv5Y06wdza4nH1MotUpoO3nrpRki22rRIn75jT1Y8Ah7hZ7cydCj17VCj-rZZarEJzbw2V9zjAUcQdx3wYBpP5qj6P3A4YCOJ5fZkzJhKMXSET6-xcmPCct_1tCcnXmfIGO1a4p5eD8v9LqnMP2YytOjQavpSLztdnI5sDmvZ_hWg-u-GL8hJSxhx4vjwFRqUXeHMhkMRF5uZjoqguO95EO0dPpV7a5VPLlSCCQOIaffRNyzSRNXW5ZzZyBeUGz-nF9E-4qfhhEBzgy3O4tD7qYdIK8cSNfcQ55ldMLaojRebLSUdlOd0ByLYtXvBAvvCiKgjFlnVF9770qcpVIfjheSMBOuKEqUr1oZSJq_5pBklCt1SKKas6YAAInr6dLlFuqrohjwUzksbjSaBkLOqYGZFiteR-mDH8WDSEGGnbkgMy5jg76BgtXSKBvM4_S4XLYYuVeD0QeTpRRU8dqYPlNwhivKJpBSVm5IxNlyTFaV25oxRlbC1f58ZLsI6u_itFaIZ6I6gImrExUmU9lYrfbrx7zPiTdbBU1i3MrVaWvh-jBhZ6ThYuMCMgCCyfzBS7hsZprAI1QU5f5xQDDM3ouYM1c75qnbfkIfzAyz91e7UvEuXbm5WCCW8x5bE3SD3e0hZqYJq3k9mU6NYSvuAp3E9lUnjUXCnNAjDiN73fnu7kf5fkTIYy780kCxkYu8s_xNahWcUOCWj6O_IbcenEb8fMI3zg-ilFwVkRkeQcysLbuZQvp8gSItlXXNqh0dP2noiL3fpWz92_XbO3SDKK2U3JDc76twO_qGHdUaeHE_GAYpKwt1TD3HkHSCqjjuTl0dHt3XWsryGx4jsGYPza1ufuNBZJJ15oxswHpNu-DqjJwRfe21jqyGo4Fl-dBRTj5pjJznz8OojgbTYFoCP1ul0e87_b9PC56Mq2ZyVh0HXLSdeeYlqJd8s08YMYrtXfQF3vdDWWk17L8KEbGfLaZ6n7VbhVjdMDa6qGNI9XM0fNj_FO13wW-9sDCAs89-vOxFai9QL-yQDlJ-ijC9kQVciZyRzDSshW6DFl7HweFsY8UttxGTurmci8xopXXQvUUXJojz8D7DNNLEmDXPCUZRiotL-Qq") + String(byReference
        ? sxT("ptHE4EzSQZ2IDJBPb6c3iuj6lHB9WrNKbuB8C4BeY6r3W2pUPD-38uUvUxF4nIhwt2uGp0MO-qHyxuNi7DwEMDuR3s6Fa4CTlH-Eq5fIGCLicW5wZKsi7Q_QmPGjVOJcz8sazSdHnOy9aQRUEok") : (sxT("4Y-GgY25urU") + String(worldModeLabel) + sxT("qHVW6oDf_onT618ceukhYMfAllBRd0ErNze7UqInDqeR9whj7qD4MuF0cUx407cEQta-p4"))) + "\n" + String(hasReferences ? sxT("8xS-T0lxH5HIsoXkD1QGOiCmyiBR7K_TzpDLcxAjl8INO1I7L8_DtH8PDG06k6tZH1X-drGZGfPkZF1K2N688Qwvs1Lk18ZYY_vFQvCLsf7mEvagqQR7HdLqvC8MfSSwuFwnPQS0HC-rRfAp-DZ4iX5YLOAaY3_cpBt8Mg2DS6-ldSD4DzW0nIifZvHcZJj-PrAL23veXB7obIeAPTR5ze7V6gbsV8_5zQbyGccsEMNPQLOqca5w6rOSqfItLgeHYcEFqgFOrSz9kugfOv2yU3CvzcWDTssubQz88dBEw-6L8Z29ETo34HV8TXHbzqY2sDhzxPkluNWsSxO9PQZc8GFtF7yZ_Pm-S7X6X6HScBc0hSjqGcUhbF-Ym6Hy0LKxSXJXerbRG8jqpLv3XYUFdbVt1LtxEdWdOqhuz9e-o0-MJ-oniOAEKvu5hFagIygjkBp7_EpCTHq_PJYzr7VcxryS3OlZeNl6ShQ") : "") + sxT("EpBqY2UUVdsvyuMPVdrYnRoBhIyjiOk4zdEmK4H4h5gL0Z-irnMomaz5a0XyB7rJ1GyhaLOIESWqnxOLy2eMhbiNL-KsLsM1qd9OCh13Fwrb0jXG55t0Hnxpvj34GwmCqDeojgI77lh2MKszjXZQgTIawcDdFJZI_fMSSw-KBePzOMh4L-ST3IOIf4IsXKjjUqWSZ2ik5pkueOvJ3hz-O-nu814YuAyGAxiMuDlW_5yuVhM3017hucBY_9FbNQtodsZGZRmfiw8R2tbFXxshbQonV945vCgJC9B7UE74wcs9Odk__E9DJndlLwumLX8tDqkfxAI__Ci37FZeYZ4oUdQe1cTnLA8BhsN--oJTK7jeq9KalPrJ5ERa3AuNncMFU10_soLIoeS39vxpJJGh3EaqmdLchEuUUBjE9rMX5xSqUc9qCUJhNkMOJCzMfuEb_2dMDMyKfWua6os5JOdE8npY11b9nL3h5Ia9YZ6P3z_omKA3UQQ") + String(FORMAT) + sxT("XljPvipa8euPlBocs79SeWKhIIpbuHfn7qk0iL_SDrF4cpb7TIUfjgmUUB33OS3XDRQy-4RI75MHye1TUzBXzfZ8bJmi_AOKhhATGrSsXQilHOi9bhqFF9G3htyE6itG1sXN29o3ILb70SHs-XuVaenF9AW-Ly6d05HCMA1xrSSbxkHOTgnvU-2Ni5UQJEiuMYcSY6cBPSJmJdjQE5o_nPd09tEIbJrQMMnLd1VDdYfsNSKgrHyoetmMb5pdx0WltkqX0ZxC0Karlt63g6Pk-NsQrhg8u4Eq3_iAbkq5tTY0lX-oViQ-t-yMVxJJC8bSz9b5Y7dmP33cnyAMG2WXb2kxWNQ_VWr2IecUePTZmtPGa781MVS2F6UYAAQlqkluz4LwvdoXG_vCXQbN3iSV3u0WsqnJNO-G7OUE_xSj4sJm_21XYUE5_unw_VkQYNUYjN0KcROrkdhWiTyJD_0zNBNR71CL7T2dKl2OSjrY6MTMAqjgA_kxVmVm9RBGaYwhhGpL3VSQ5rd_V42SF7-lodi-KYk-dokSJ6Ino6jvpJuggQ26ltc-lRTlRWfU8X2GF3xAx7VYUJm_7Zvxu-FIKlCH6xes7P86K72miUHr_oAt2_iu4-ImNl7605IdRp134PrS6PQq_GpR87i6qQE1wNtxID8qgp5g3SeQMdD_m4YHcYWFb6PmfDbl8tedeaDGgdq-H9J4rrH2V9HAfsLvCO665z1FofJMqSUVw88yaEVzptkugizhdu7emh1bHcIxuWX8odpg4A94ZyuKr5_5Xn6OJwQeuk8MeNVPUU6bEXTAPlBtob4V9czx6OpXwSYiCfFv-VihlF9Be1HJUXbPl1252icA1ocQscV-l-ZH-t8aL0W6bt-wyMTkXmT_uy_VZrZByhUJ70MWwYDT7kuFho1F_zg0oldR4JacJIyMp9rc8VRbOaaQwvUnLjbelfkQQ4v00WSzPBlL2kZHibD8ZWWLOX-RbMB23YAz4WCaEjEBEcZSF1wLTtcHQHwHSdHrglmaxj0DHAfTNAX99LE344MvFeAGWeHB6OopjpWFNNZ72ajGEnpUHSaF0HxkMztdte-dmijSl8VdMHSZp49BFKgZTFKmIAGcCPickPhHLz-wm5OS_WhN7xjoqohoWrMbVx_CQ0lIup5SsSaGQi95VCosU2NGjFlSDt2p6lDjVLT_vWaS2iIJkBbQp-8BWeWqaXVtr6nUfId3xix0QDSqBtvLomFsI5wdXExpvGFAODFOWye2pgUVcEgt_Y3G-T1DATY3PZ811hQlBXf3jSHBFgzuERPL52euPwIgkiGziZ1SM5nSt1FYBqkcsgrBXqKK0pecJxjF9oenjV7Lqf5WlBeUvsx544CAVqfPa7lCdYkCzW0pTAO70v4Xnm6GNu-0tOrehBKZe5UmshvvAAhZ6snHvcxwMYIj6DS8tIQDwqKmFxP6ivAug-pCXniiNMyK7OP9y-T1V2ZkRG7j70KlznA_eR19z8mSVokhwzTuKBkvMTpXkX50290uPI8vjNsDj_dG_tgPOpbctZwBqL19_pbDrZk24DByyVM_KfotE7gQ6GTEVg4pB7xkttjKSVa-2o6js7OUUc9P6VxutF1TZC_PixQ6KVWItvAT8SQ62Mj8zFgbgCpwhACMiBb4FqigxUJHCxwG0k8eC-10b2HS3xzvQ4DRxuvfAi6nxNHg9aI9WLuogs1fJ0TOwIuCG9SunVEPliFwOPdjlaKv4VnZvbRh9otG3rqyvMcAYV7SrJVP8v1u_IrHZaK4SdAjTrfTFlbChH60gGG43uWnYLzd7OVEHpThrRftNQjCMzDLt5R66gyrYJYuN_-HandeVdgsahQ7foOw5brlExVc60dc3ghU0kbpBfdkXETctK8sOoxECw2yRd6FpogrOLuIGprdjD429e_JVGm1ne3P9kRPBZTH2wHNqsbm8rrXYVpPYIHjCEbdJdNNbnXsLDgTnRTS09uo58PrfF1W7xyu1WRob7AaNRTury6QwJutatmccecxJ2cqNw-lGDNdsvJ8bjDWSrywEO1wDxN4VgF1I-NSWe4ExHb3BAuhlVlaPI61EO2lyBofhyOqgDJoh8AlpxfM5ecq5oUIRs30FaSn0lLfLeghuPQUMdt-Px2Xyv8IufYGVLTXQcDvKRhjd3PM6F8eWAhNzUhrV-bGqLxnLsdWla3W9-J6ZlsZTWWEqMEd9ilCoDGIHnhC48ThpEk9p1za1u8OJ88Pld_BFTIFDfKkZ4UP0krCCk-Krx3H5MKOB2JID_fNOxeHWh3dTwCxI7h6nkH-eWSNWEI64-1bp3GDmjJHW7NWeMayzjrewH6UtJCF65iVX_btIIaFkT1TsyBydgXXOHCtVTMqJmMXNN3TD9h1nEuecdtc1K-8uyyuQ0EkK8pBeGecLZzI4Xpee_nN17ih9txAGrViofaSnxKfUI"));
}
const referencesPart = (references) => (references.length ? sxT("9fyJ3oJK35yUbDklbYDI_dwHul2M9thXRjhr_m05ZEgBgr4rq8Wb_6tc65df3bCe") + JSON.stringify({ references }) : "");
const wish = (symbol) => (sxT("1Hr1vGOXjBYBZkqJlVhMWy") + String(symbol || sxT("bg-NcORNMBPVQ_unEDpRmG3JX6QafvkWATGfrQip0kAsvLUMMPjejowd3rI")));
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
    const systemPrompt = buildSystemPrompt({ worldModeLabel, byReference: safe.safeWorldMode === "reference", hasReferences: references.length > 0 });
    const done = kind === "generate" ? 0 : parseNpcs(whole).length;
    const fresh = kind === "generate" || (kind === "continue" && !done);
    let task;
    let expected = count;
    if (fresh) {
        task = (sxT("23GHKJDTFdY-2aRicsgJ64") + String(count) + sxT("P6P5ZDwzme2nRmC-pyM164") + String(wish(symbol)) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("fYLuov4zXeQyVrBvoyT4yrKyhVDVtiUOmgsrbrmb") + String(count) + sxT("tQj26Lxuwb2N_izO26SJbyWXv9Bn2AwYxBeucxFVC0kXUKuo18Dye1kLLvOAR2Xiy8w-p4"));
    }
    else if (kind === "continue") {
        const left = Math.max(1, count - done);
        expected = left;
        task = (sxT("prZ2Exj-gBNQjGL0csgJ64") + String(Math.max(count, done + 1)) + sxT("in9KhElOnSQDQGb3uZ5YV4AIvOeeTL3y-FyYJg1Z6Na") + String(done) + sxT("ap8RhC_BL_A_EntnjWr1eOKu8gsA24") + String(left) + sxT("_uYevI3e6ySNyYDWUg3946o5iM_flkBIzdx5QFnDZsN4cf0cOePGeOjRIiTymrVChjjfR_zN_9HWGGM4p6YUPkx6AfSkEziO_Oi_r5p27P1RUChJ3p56ogCMmrQ") + String(left) + sxT("0HLOoNf2T1ZV2QBF3WjWSnyup9aoPQfCK8REzlCb") + String(wish(symbol)) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("2uf-fHFw5VxYnrSTU4qtgdLg") + String(whole));
    }
    else {
        expected = Math.max(count, done);
        task = (sxT("fc-J96vXEJy7VRLMpMG_1pT-900HxupB7ckUqlle") + String(done) + sxT("lf-6IIIeYr8jiVtrPy5VoZoqKFII2BBTnyG6wWKl2slYpO4lGay") + String(rewriteInstruction) + sxT("799HK356kbwawewgVBuHcwonD330eNTPYQnPjoTCTkNGjONs7GtTVu4la3YTWyqkf5g8vsNJsDqVOSInUCHN_GZh4ilIKDdwn_3gQv3DgodbsH3YjHMiaWI_BJ9sX98KB3tNBHVUpeFmZWpF2IQG7s8Dkv3wArrftgNo12W3Bn4q5Ek02msKfwlMgVVDhBD92evepSTv8MZOcJjgyemlMR6XBU12ZQGYij7o_aJ5akSRIzhJzVgus5qrAMroCFL1ZhGzZJXAUNPpUghMP7M38aFVstNRlrl1SfVT80d3Vl6fMajQpu6LaPP28uAl4rYvBR96Q0TNFF3AmJiCO6i0H6fxgjr6q6B39nJHj4") + String(worldModeLabel) + sxT("uJ80Bx5Mnw5ck5Qu4lqN_jww5AW324") + String(whole));
    }
    return {
        systemPrompt,
        userPrompt: task + referencesPart(references),
        maxOutputTokens: expected <= 5 ? 8000 : 14000,
        symbol,
        modes: { target: "npc", count, worldMode: safe.safeWorldMode, customWorld: safe.safeCustomWorld },
        finalize: (raw) => cleanNpcOutput(raw)
    };
}
