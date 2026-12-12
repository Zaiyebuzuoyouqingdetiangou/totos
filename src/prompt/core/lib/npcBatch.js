import { sxT } from "../../../textTable.js?v=0.36.0";
import { getModeLabels, normalizeModes, MAX_INPUT_CHARS } from "./personaRequest.js?v=0.36.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.36.0";
import { normalizeNpcCount, parseNpcs, wholeNpcText } from "./npcFormat.js?v=0.36.0";
import "../public/char-reference.js?v=0.36.0";
const { normalizeReferences } = globalThis.SuxiangReferences;
const FORMAT = sxT("0kyw4Dy48fFa7ZgjNIeph-_DEkSl7MYV1qwz3MAUEctgWEKIDGK_x1OGYVw7QAp6vaMuBorUjBpIJyUJDTf0VB1k1wsFr6VKwYGPDqa7g0eDk3x0mNRXld45NDpFDiLHxHLhlgQjVY09q7x1RaGKYzfQTxHPons7iqYcJLkF9H8Nm7-gkvdxUz8kgLcjwEI5uTwmX-0Styp3fF44XH0jdvniNYKwROUdgqrLPZXooChdfrVBivi_A3FxgFcjVc7pLFJgcbonedYgt7AKBAX7hD_Pm4v_d_Llju1YXWdfX64k-kFv5EmHYJXo8avkBEfw");
function buildSystemPrompt({ worldModeLabel, byReference, hasReferences }) {
    return (sxT("WRmp9-EbtvMzQ1Qf88o50pPbJgqeCHb_Hp7K-qppyPg6mxwi34i_wRbAwDR9_7KJgZV-J6oJ24y-MteFTVedlZRhDPKYGosKEIPUr78m2dMiL2MGjyqosmqVpq_UUEsLO6lykKuWcDRva53SjTH1NEYJRZBydvi6-6RyhC_16hVQ1GYFkW0XWc7E3kTL48Zy8kGmj58Erq5MnrHZkp9YdtY3M3PLFmSd3OM4z7qYb4GIGAi4gR0drOupl-8T2yirpQPBW5hA29sh56fvjrGg-cwpvrtBtsUZNkgKwS7atRZXU0nUFwsx2t_kodS-oyNlZJX1WDfQQMuknHNhE4IbPXvRt1nxqhiUy0eE0POntMFn4BbRRaaTQCHTVyanU-SrMK8wGZokjpaQXPnEuyAZGu3TFAcXklpe2DN5YSWw8IF7dWHF18_BP0IDorfn2BJ07rCCSUKdHc7FP0zpTj50QEFgTiQHTTfs43dfFtzo54lU2sAeqwAGxrSGFhCIoS5y4HJUr0ax0oPgSR_c_DQKl1as1IJxy8d2B3s2KuKLiQagc5Hl64ptObny8Yo8XZdSViiby4nYkDa30sUmvOh1vPOj3iXXEY43RgWZxzpcGqFWYY1L2BkDhyzuM86raHaVGUU3ZI61ewfSXaV76or7Nizh1icPfmFfVHhbfsn-a4FNeGxU8Yw3Vml_cu3FaXlXSsBIbqepU0_CZoMkceuMdkh9NHz861SlUBmcab_vedrZIbQvYFZiw4r3_QeosXy3zI9VsTrreqUwJ3UkukEiC-BZac3ct4Lxt9srKfORDfOcygSXDdnEPccneN4-UoXs6wr1TQDNbrlWi1WF0FbU2LvwRqRsJh8-QVRISUdb3XPxWpf3vX-ChncI9jFfE1z8AkPHLoHtl99AUd2q-VoQwUVs_alXUfbPatjN4DKLgNn-WYYtDKa4Nq34ZqyfcYxLWCgBsm7pyH5XvfrToNgiCi5cGA1975Jc1R4Y6_3L0fgA97AkV0SK2LRDtmsSJwXJ2R1-0x0HPW88KOOddKzsUzR_0kE8aZC86h91dq3p9v3DwfuDzyMzeVB1vOfBrpbNqiWRUvwcSm6H0eSfPy3z8LClYMPXUseITjrTRu7FbmqltW8mOC2EwewePemTqYbe74FxbWCOpsd2Z7IvtD89vlF3JyACH_0srJ58GnXiM4YPOCvLzbrpbnOebQv6UkY8GHPYj350SLCre8yoH9eFtULzKDIhFYcqebgqqi0oBiOsOVdL9GIJTYV4rUzez1FvJV8caPdQE1B-6IL-67zsXvfsR3_6FDyAHAgYIHw8hUv5Y06wdza4nH1MotUpoO3nrpRki22rRIn75jT1Y8Ah7hZ7cydCj17VCj-rZZarEJzbw2V9zjAUcQdx3wYBpP5qj6P3A4YCOJ5fZkzJhKMXSET6-xcmPCct_1tCcnXmfIGO1a4p5eD8v9LqnMP2YytOjQavpSLztdnI5sDmvZ_hWg-u-GL8hJSxhx4vjwFRqUXeHMhkMRF5uZjoqguO95EO0dPpV7a5VPLlSCCQOIaffRNyzSRNXW5ZzZyBeUGz-nF9E-4qfhhEBzgy3O4tD7qYdIK8cSNfcQ55ldMLaojRebLSUdlOd0ByLYtXvBAvvCiKgjFlnVF9770qcpVIfjheSMBOuKEqUr1oZSJq_5pBklCt1SKKas6YAAInr6dLlFuqrohjwUzksbjSaBkLOqYGZFiteR-mDH8WDSEGGnbkgMy5jg76BgtXSKBvM4_S4XLYYuVeD0QeTpRRU8dqYPlNwhivKJpBSVm5IxNlyTFaV25oxRlbC1f58ZLsI6u_itFaIZ6I6gImrExUmU9lYrfbrx7zPiTdbBU1i3MrVaWvh-jBhZ6ThYuMCMgCCyfzBS7hsZprAI1QU5f5xQDDM3ouYM1c75qnbfkIfzAyz91e7UvEuXbm5WCCW8x5bE3SD3e0hZqYJq3k9mU6NYSvuAp3E9lUnjUXCnNAjDiN73fnu7kf5fkTIYy780kCxkYu8s_xNahWcUOCWj6O_IbcenEb8fMI3zg-ilFwVkRkeQcysLbuZQvp8gSItlXXNqh0dP2noiL3fpWz92_XbO3SDKK2U3JDc76twO_qGHdUaeHE_GAYpKwt1TD3HkHSCqjjuTl0dHt3XWsryGx4jsGYPza1ufuNBZJJ15oxswHpNu-DqjJwRfe21jqyGo4Fl-dBRTj5pjJznz8OojgbTYFoCP1ul0e87_b9PC56Mq2ZyVh0HXLSdeeYlqJd8s08YMYrtXfQF3vdDWWk17L8KEbGfLaZ6n7VbhVjdMDa6qGNI9XM0fNj_FO13wW-9sDCAs89-vOxFai9QL-yQDlJ-ijC9kQVciZyRzDSshW6DFl7HweFsY8UttxGTurmci8xopXXQvUUXJojz8D7DNNLEmDXPCUZRiotL-Qq") + String(byReference
        ? sxT("ptHE4EzSQZ2IDJBPb6c3iuj6lHB9WrNKbuB8C4BeY6r3W2pUPD-38uUvUxF4nIhwt2uGp0MO-qHyxuNi7DwEMDuR3s6Fa4CTlH-Eq5fIGCLicW5wZKsi7Q_QmPGjVOJcz8sazSdHnOy9aQRUEok") : (sxT("4Y-GgY25urU") + String(worldModeLabel) + sxT("qHVW6oDf_onT618ceukhYMfAllBRd0ErNze7UqInDqeR9whj7qD4MuF0cUx407cEQta-p4"))) + "\n" + String(hasReferences ? sxT("8xS-T0lxH5HIsoXkD1QGOiCmyiBR7K_TzpDLcxAjl8INO1I7L8_DtH8PDG06k6tZH1X-drGZGfPkZF1K2N688Qwvs1Lk18ZYY_vFQvCLsf7mEvagqQR7HdLqvC8MfSSwuFwnPQS0HC-rRfAp-DZ4iX5YLOAaY3_cpBt8Mg2DS6-ldSD4DzW0nIifZvHcZJj-PrAL23veXB7obIeAPTR5ze7V6gbsV8_5zQbyGccsEMNPQLOqca5w6rOSqfItLgeHYcEFqgFOrSz9kugfOv2yU3CvzcWDTssubQz88dBEw-6L8Z29ETo34HV8TXHbzqY2sDhzxPkluNWsSxO9PQZc8GFtF7yZ_Pm-S7X6X6HScBc0hSjqGcUhbF-Ym6Hy0LKxSXJXerbRG8jqpLv3XYUFdbVt1LtxEdWdOqhuz9e-o0-MJ-oniOAEKvu5hFagIygjkBp7_EpCTHq_PJYzr7VcxryS3OlZeNl6ShQ") : "") + sxT("EpBqY2UUVdsvyuMPVdrYnRoBhIyjiOk4zdEmK4H4h5gL0Z-irnMomaz5a0XyB7rJ1GyhaLOIESWqnxOLy2eMhbiNL-KsLsM1qd9OCh13Fwrb0jXG55t0Hnxpvj34GwmCqDeojgI77lh2MKszjXZQgTIawcDdFJZI_fMSSw-KBePzOMh4L-ST3IOIf4IsXKjjUqWSZ2ik5pkueOvJ3hz-O-nu814YuAyGAxiMuDlW_5yuVhM3017hucBY_9FbNQtodsZGZRmfiw8R2tbFXxshbQonV945vCgJC9B7UE74wcs9Odk__E9DJndlLwumLX8tDqkfxAI__Ci37FZeYZ4oUdQe1cTnLA8BhsN--oJTK7jeq9KalPrJ5ERa3AuNncMFU10_soLIoeS39vxpJJGh3EaqmdLchEuUUBjE9rMX5xSqUc9qCUJhNkMOJCzMfuEb_2dMDMyKfWua6os5JOdE8npY11b9nL3h5Ia9YZ6P3z_omKA3UQQ") + String(FORMAT) + sxT("PP6AsPmQrKXXdc4i2FSK0wWKWYFo4ZVo-p7BX_tXgkz6MbcHV-pSHPGfHgdEzcZhG23X5DqEbDKlV4TNoAgzezOVWN_m_nVKlUYRy92FHWkUJ2bdfaEtk6kRHbB_m_wbRZogiStD8oRY-JEgc6iH2Nq9PQT8YeqQo7D_wu6E-XyS8dP3TWP9BkA_hPMkTf5kdbqrlhWpxqTjeyV778DFZliTU0YLIusSsTm7KrAKSh4Vwj2dNVD5gPZR5U-yby_7oKPIB1Ne61hcT47bZOaBFK17DkrplL77u7zTCP0Y5vLAlZvAESrJNfyAzeVPAVWhLGpCCY8A6SMDvIiMCSiK_J09eUdSjmkFitQopIELZ5jYlp6soeKGwCSyE-p047rdRbaJU-2dZgg0L0VWcI5f3RC-eq1-0XgyfYOp8oS88qePhI5UhgRLVrdd68RYWzbHxle9XvRoltOqNoy9XzFQtO6dxYqpH30tRasEuc3f3CnOmOn6Zqf4xh3Qm9oYnRcPD3EoqeNO2L-6rZoqd1CPT14oLZfleOPzDq9kEine_oeLffuAe6paAwDvbg4xCKooDzMg2hDPm420D31dZXOaD35QAlnioqtt24WegOXhQgW1GHPYcxmZJXZJ7iBFxnTTvn_ORZjLcXwHZr51StBMt6IlavnQtMTNRfU3lJ1vT5KGrrXxsVmfL2IU5KjILS-BpyFJEIh5iNkeEPoXyRbAcNtH4LzCM66fNfVR_b2Ys4dLZ29p9JksjrxRdwITJYTNdD3riU1nf_RAscCSD7bonHtIlGqqT_C8oMrcnmji-p79phaM5BEpxliLVCAZMVOhjJdAgzxds_X3LKGJKkMNwhLci7AhbrWbAc9F2leBj0gDX_ObUScQh0263xDQzyTLT7tDtvHnTBxhosn6IlisoCqjVpdkJVZS0CoRj8-o1IigCy7W0iQ1RzUEkL1hfVWuoTgXZs8HMZTDvfYjWgnJma1D9LvYIxjeeP2nqLRgra9sUnc4F1Uds-juUMunKCAlnx_u9xm0CGG3w21PyBI6hcxM62SEEZDQe6pB7wK-JRieVc4xyI3z0Fcs69x3HBYPbMGOGKRz2hAFejTHj6-6S2bvpp6_eTemKfxVt0h3UNZmQ9xfNemgcI86_H1VAgXEJoFCST1Kpsdq4QFJuUQ_r0ifD6PQkNFeavOJO-J3D8vUq6SHem6oekc9F__OX_9FeGXVrqi90pK0h9kEjLORKECXnSQ0hSJxlWp-mWR9WmAclmE1M0HhouoH9gC83lRXJTe273qrQC63IH2qDztyCfrHU1QH2KLWhkE6t5c8iChrZaoevK6KuzRve70WDJXM_Z7LRv_K9a-v4AKH9zv8hyocx_EyqXaZxtcG_mmqOq98l2Kz7iy3GuZO5dsR0ccUGjJ1V1aPht4HdX0xCUzyuKMhpqapw59cts_VjDr50wkLKHt_-qfcsqXr3DAxjk_2fmyNB3fa7cLvoM9Y1Jo3jnRki_Qfc51OuYiJvMOVCdt95N4YSuiBBTWTTXM5IGwraZuLdqsoWjeBGdbY_LlB-4nSh2pR-jMA8OoAM9fOTWfbKNHYZeDFKmIF3Fyih-ffU9rg4x-soVrBP6fG8aUZhzX7D_-KAQSSHyPt_s2BMI7YoujAyJyNW4REzABUPjKRO_Al_9S356nknOhXnrwkFZj3yTPZ4Q0t00KsoHxx_HzjI22quplz6KKBX8YxVcBh_0ITuxQ7-UCh6IXuIAccvXZg6IC2jSuU0dfe4hxOOVX6THeyIsQXMRAva_dEqakN7Ruf_JjymaxAT4O6IQ1cD8M_2ZSzrI-8RMUE3DyLKNwUoUG1fABCy9f2t9A_zAunB-KBBu2bcApKtLsEB2dCMtqyycY_hhZplqxDDpc1tEtMtcm1WoGd7iAJWDIIk7O0pibA1E-TpGrmk65K3EMmm5HFxuUiJt7-BY89bv24d89TK6dTfSfaJbl61R5lmOKD1F6kU1cAinggqZ9BtTC5sXkdL5rArJ8iU36y5-RB0cYxnd84SnOiDWjnqh-cPygwjDwxg_EauaXb5Ij9umRSocC809xknKBBepTHdJsRzXZx0SG9ZOpLy9qTI3pUbXHNyLFzGdTKVR6faDKYoUGcrrwa_mwVENAKjOIj3SEj0C7zDpW9CVuA6JTMj2jUXuVo6YqZ7Sdh4uT6JBASyymyDpy2odUjqQmYKFFZokmz_A29aCb9CetrCgeAbxd_MP2na7wYwJ0X34IPBPuL-GAk_u5HDQBX_8crMiD69ay3xhLPyAs2JMmLrxBozgNG-DQhPvr8pvRTbjo8w3jAIsKlC2cs"));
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
