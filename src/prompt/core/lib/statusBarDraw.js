import { sxT } from "../../../textTable.js?v=0.22.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.22.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.22.0";
import { STATUS_LIMITS } from "./statusBar.js?v=0.22.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
const SLACK = { css: 1.6, full: 1.6, strip: 2, item: 2 };
export const STATUS_SLOTS = Object.freeze([sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
const SYSTEM = (sxT("-jbiHaVn3WZDigJmh9Zc67wN-j9Eq2F4nzPrqIQuAsLJuDK31fYslPZsaepsKGoVSdh6UsseOHQoFTYiXKGSt5ESt7G19hF4Kil758KpWywnzlLFTmw4iSPYY4Opi-oWhKFIxfkgkLl0kkYGuhM-4cC03TObzUQPDM60kqEChiTbyeSaHHmtIpkzBtFh9viIbelKVgpfoavZyLoCa5L_Km9y71PtvTBATpx9LXTltruwdkTh1qSU9tXdfCA7hj7UD-04vakkYuNyKQMhmuSU_80crOScvtHubfEkEk058zAvlN_WwDpa6Pin7UMHml2Wh8TaYh9UQuM43-yVvc0wKY6q-0tuEgnYSIUVh7hfaQDoEeBPnScHTxo-8JtLdhbM4uhn-Cn8dil8a8MqyDVfQ4mUDzbNkoMFwgM_ky4G75aIsp-m0Bqcl0_ACQgNMuSvCAELZMhodHnva-3BX_yuaTntQhQtHVK4_R1JgT_MjKi3EyrepixyiWO1OZABS8ZE_uhV9Frzp6g3031l2g3L0pfewIjZvlIPYoi3scyRUFsyhMMSpLa34R37bPXxilSXV8NFsI3D796rYl_rtYSZM1rBhmBdlD75VykXFuMeMe1pGAVzmMmfCXGakHdyqbwVS9Ud0fBP5IBz0QLSLBgixmid4yaaN5uz8ysZFSE0IWWLNT_IuByoEdSOlM94t4_AyejRqeUYhvj993IZ_Tg8zzyQug-Ugdxh6jOWHfZbL6WOGcrhPGBfpx7Rf8G76wqVcYhHy0AqggExOWXHRdNhOpmbX79wqO13DFGp7vOvcy_5YTpPv_CWKFzVmpcTSzlWzaRuzuEAIx9gwVziOziuVMHLBW_vSO-cVmyRK-yDvRU_QQmrKrBk9_efES4o6gzrlNOrCWlfdnMT4wC0rU9yv56veWenMbP1migx1bM0ZU11N8RHlAmu_CNnOfHHT8NO0su31BYCNetFBN9z2xvjM880du1N3wMM64aRukV_bup_zJDKpjaXGQ8TALA2x9m_Txbo5-iRUtum3lwLeXhx8m4mwo2ZYZpgS_HO1J9MQDpVnm8mQ8LjdE-7d1tZV-WT_sfTFDW7GOOaoy1Bh8HM0OCpN58HAP4VEZ4jhfiXGUmMP6RGIwvdbqHLtm1uBzNpLvkPkYl1uIqgEt3og2juLtLzxRuHnP_FjkjjfTKGRkCvyROLcGWxys-whHDxRwrcrZv_gjOpdCv3f85MbHyAnnEUuZzot4RIaZ7vGEsvUmxGOetIJM7i9yrwwURykIPAIt5XmmRy6Lohbk7WvLw30BzufWxEeJ_5zTAMMNhIAyWjhOSyjYsMv3lhXaisZhQpUgRDH4qy1oDhfTxhJpcN9w_lycHpkQb1OWq2V8OofEaTFw211phFXLU95cuExUoFDX-D42z9WZIgHt9OPylhIDFIz00oRj-ZjHFMfagS2ot0rcHfu9YE7stTk-AWSGoDvTT9CibkqE-Kvopm3_NzadFahvgYSwK3Hmyg-DhR6BUUgCVrPseX59WEDM_bsUarkiTWaLyJHO2Y8URG0sXMavz3wNis_6ZQGvMNzi0SG_KeZ52TD8PoDQeVau7CK1p8Rqh3MR-wuPYp2foVjh92R6RSfX1edKXWWVdB99_F6y-F67MWi03D2V5T39NCP5uKRbNGQkxOfvd_UDqWVP1wIr6j2_F5RX2sSgym9fRKMUinJEoiMtitfESgMtr-ZwuuBgSqMxbeKgczh0r_u33A9rWLZmc4t2nJ6L_vYqS0Sb92KeAkj-xBh7XxXbS-hV-XwykYBKVpPShQo253wzyuK94Dkzp8EXVYi-zIUU5aBNZ_fRHjiVIhM3i_C5uVB137AXyO9-5IPeEksrUwa4fMGhTobviaXpPsxXvkn9mguGDysGCZ40Ds8ipqhYmxpLTphoAbQL2DyEPlO7dMNOoBiwvRj92I1cMoDch2B5jVFe8kYNPrSuFrO1BfoFFz6BuNSzV8groUjCyFqwXW4TdtTh8ez0UX3lBM0mLLc5MqJJ3zRua1wLh_7dQ7cvYFtOTdQFe2soOwToxJdDdW5zIEcz8JZrN3_3cHoLWhijscbf4JyGVwZ--k4oGh0R1er-16eHw9O9nM-5KJCcE9nfIJo601gIRqo4W2etF3bPqpoFIcEKq9EoYI5eC9KJqx69v-p8gTS8m0t8ddnrGQSVWdsMu7RkP_nRgiIgO2yTmOLNyZ-XI0wTIcsY_Cmc80566kLk4nfMt-Javde5ktY40pOs_sMnu_G4ObYNw-J7eUQMtRiLeiRIZcy9XXCJblLmlHHX2fx05uWWM79n5BjumBhhiaI06QjzOAxXMMUFZgkPpS-5frDj3jkwDjg5cbeu1cHlbh1cPYHTwCghCCgwteSt9CvnMSJQdLyM9qGWE0KlEaRMeXNrfA7KykHuMw_PzgHXP8EYuYzQ-bBV5Fuv3kSdPesJsoLlayBDpeZpZsgomZvaoyxLGZg928PiiJc0D0F8WbB2SdQ29rGSiOIMIHn20gKiC1SgKbaf75bH6r2buaJ3r3w2D9K4yLQSuy6CLexHtr8fXAQER7yJ__ubC95xYgRKJxQcAJlatlf4ZhbvtbKvU_6cFzeYROs2jj_UNiBGbHogYCekJJVv9EjIZTkBZNFFC7W7rKZo0KyJ5jEL7NLdOyfe4TwVT_APKC9ig2mvrDaxegwDitGdD98seRkB2C0vkBMjl5asABqom5j6rnWEg0JQSwtUDOGsEu7gOYgFM_bXRMzBN1jyBIiY4bsLgMci3QFaarB4FXDrungM956zAoLP30Rf7RYAFVbiVsyhZpS9NOalcEdK6koerPpMCgyKOOFHr4Onzq2L8jYjXXnXZuQZ9jxDXqfflksi1wo18ZEsvGj90GcbkW_myFV8l0R85SN2Td_7NNon_lqNyjvAhcebV3VLQCdgZrNgygcYVHP8eyk73m65sT21Gm2QYR7M4sGk5VoyhkyD55iCjRF0SxrXILQ0nkkPhHrmjYhRnLb8GTT21qQzHvuQVYwREXugdk3CT7xKm2n5oGE0bfvrfFkv5DVDvtDWDEMhg8j0V7SEo-tUqSi8SD1FeuJB6kxpTFeq8sY6z3Wab6DUKUUSXgl0ZBjtFVeez4-jkc4VSlF_eviRjUUWts2G4qT7VVWJ6sYE76ErBrEWQlshR9ENBVAlc08IFIjzeHVSMRUxQ5bs57upxVV1kMrm8UTS5Sr-tv5ETf2rmuQs1RL9YweqKFQje8Abdn952d_8b5KRJa3EpmeXSrFdp-EMR3xi4A1Fak8sJq7c9ErD6yFnvndG6ZxbyS7TuEshT1ubBd69defmYm2jb_GfRE8_QAxr7brNZkKt4PBnang77gNKshuqeJMEFI2ZkdoNwYXuE4Yi_dtq6WcBAfqJ5pePZubrvkvEfn5aKKpddnlN5-0yoTN6QxQZbInlGd_ZYaBUNcOHMXxrvEF_-LQsZGDnA0GpjniZ5eQQXMBIMJf89Doy-LoiaXCKVujf5LHjXAAumsIhTz-kWl6My8BzCfwS6L1jU1WqS47vRtT9JcIx6QlW_1VNECt-2yWFofHyjkx8AM3GOrEpqtLrifWCAy50IUJEaAQUk6AGWcLefWy8YLweZOyijwqz8vnOPo43yjFjaf45bGxYxXPe_iWqwQSfS45YL3eEhhDYRjcBZ026eTpNgnJUagdpOJnK0Xw8NrjmbxYCGjK4WjbmL3jrC-j6GDJUYe_WZZC85TF5dJ0aCDlBny6bVnnTWOCtC6vQIMPgMB6UAks18cOFdg6JAXmxK6MJEx038mvuqSCO0Di6IDlKqkFoEs_dmvgqwB8qoOzIveBHHVeoQjs6GbM82KwaLspS9bQ9tz1fTFSPdx7rwvwtZcIRhkHzhDAPEDiJOc6CxwCUMsvb7oBIZ9KEyJD4b0SqzRfSl9mErxRwBi7t9D2x5bsQ7yXNOfD8UYqBzFQ2h8xwm57HSSusBAvTvoGLOu9yJk7y50IqP_zVIyDEcOfJnXOadughWNkkMk3uM2dNvwpfcSCSzMAF6HQwO_70xKPge3GNn99pSDlh_IsdF-3YTWTYCosVgFUl9JIU76YDzdOlDHzYqUBcDZOVyAjMRlfLCqFszi1yDjemygBhDRpYtP6dRXA6rF4N_cAsYF-g-TPe6AyPYjyPgc8Iss0rFlUezbLD1xvpqbybxx6Mj2GzRJWcEoFIg74Gp4kM9Ie7CCugIhE8ZMEWCnVRBmV1scJ1ak9sPF5F-zv_A-04K8xc0Uky36uAXEMHlOXbEuTSH4d0_CutBYH_LEt2HQkhC7SB4fmsUDhRQCUXy-FKeWEoTjwexXeBgEETa0sGVTsnGDn8oPUF7c2G25n6lAWVjyB7XuHLsnZbQ81cqJnIE2Xen11Zy00afW1t0hvabs-boJA6HHNZfQGYoNoZg3v1sOV1otsGEBRjTuqkgsWUAFth6pV1GxW2g3ow8x06tZvKgBWFh6wsDBa8t66EQbAwjR_M8f-6Sbfaftog9_hubVz_4RfkeF4k-gzZMT23ctDSAnYtEgFuxje5n3c87isLmj8dz9fkOqIufSGjeTobGWdmHEgkMOmo6HMpQ_1ngByVBzvW0WYWKu0cN-rmn3PfEjH_8SEuo2GTdg5b78J6o25dnWnulwuOADpJAK8XaGv71_lcuXuLI0yMs4iWLXPgUtw5yJ72tia8RLG4hQDrJB9o0ynNbgDSwx0SIGvuV6nHwgHeZoArXjGgJaNl1-OXzLWH7T6pSWzFIJjUUDq3foZvwnuDuar09MczRxP_oGiRRA7eCkcF0ChpTLaBfh9ZFnIPIB7iINiYkLjxKZ8qJZgCk-AsUqlo0IEkEuC1ZnNiXH_pRr5UNSQSjfps8om5tj8sVhzN82CwKYZDIP1bUu0ay9yU3OoBv6X3WPDt7plNI0hiVVotvIIs99apjJegUzZG9LCxEsQgABflNIa-VKHKsos84x2I1feon6373A7U4hPjPqIkXghpYtgtxjho7AD7vZ4ZgVqpE-Aem9BuMIu8NnzG_34XUFFV9vy14RO9unSQ1i_yFnmw14A2J-Qv5SRu-cYvdsvi-R7tq1GS7dntVLioDgPKeJK0VYpqiMMKFszJvPdBBY5QXfH4jQmOI5fbx7Z-NLd3gZUWnRJ92FdPL8XySVTqi14gHeZC-gbaHExPAf9aVHq3xV0Q8VhM3avgmOyX6UgJIEti_HdFga4bWZZajZ6fIYWXdV584x4qVVPy699XkQ0zkPeCOxU8k9kIvuN0ma8DPMN21bkbBUgU7jIfXXSUgoRh0ORZHtRyAU2GO4IrqAeCHyK9NFf7NWWtjXywvDiQIyy1XT6oGb7RxBQwgyBqf60tWU1RjkYW3pGa7qFSBwdQ8gDngh6dGBjFfWvm0eRKX98-xj_Z9Lge2SlDT2znHysHsU-r5k4jlWZvUQ_fDpRerBXx2DsEQ9Kyzc6jtHfPV7LBmaFo--E3XCcVTFSUESUd8E-oeA5gzx3fDOuPtj6ibLe-8ZpvRKMCipU1Jj9DebVnDxiiMNXjczKZNHLHZWZkmm9phWcnNgBiu7OAVBOyTM6tOaUZLu-Sta_qwkHtRy1ZOgZADfMUbFXS_i4M4W54DtxRmpSnX0_DUYFwUAXW3Zc9NWDRmfjmuVbDJ36QimsPEBRo1-K1EBLwUK3l7jjSj69yp93J6VDrI_yu3gWf-in2tCKKaQKvh2jNvwwJ7xkA3Lqylxdyed67vJG38JAm8G9KH_EwOTFbA3HEc4t0x8AwPOuSiKuwmuGf84EekLp5vaGcUKkXd4G9ZTTGAYJkebDFKnVhXqZU7BnFfOXpolVW-iLKVTnySkmia-EYle14g23qjeorckZwlcx2qdKqrmg7BkAZVZBLbGmBc4DeKY8eI7T0FRBYbrkXK41K9oWmMPQCmgiHi2L19o3OqULo5GxjOyOzYe1uiorz9Vyq1S2yIGUDLWmuZqC8bFtGrkyjvh9dpMLcHdJrKBcjA_aRFF_Z3DIrEidIVAzSputyOKxfn2kox9kmzaxjaY2UYK00KctR52By-7zIKG3Aa2ED9z5RyH-KQjqNfg3QLgAerhs3vfwneC5wB5IeOGjHPTu964f7m8wsB7psAuhTeY57zCxKd-e81m9lme0KvzhLymjOuIvYi8I3qBSEjpIjmK9I1IMGuSzFr2jQ1SwyaRfMduRgXtiAJi3T1HId1YviO95PXGi20BkKMFUlbsVMz_2N5YKFrm-IFgrkX9CuASKY4oD8LfgRLiNsWiQygXUTmn-ApV2zrDY2miKtmAqKV1220WMN74PInOrA20XMzhNizKcFQajspUaB5fKUDP59q3zs9U44x3ZkNX1ryk-6u_c1NBURYesnNpmZBy0ow79u7NhXBuBFm_5ccFaH6haESDmkzxaqQEK-hWeNdwgzIMPEHDPl4XRriK2mQqQTUiAVH357z0Red9Thk8CquP0gzs1UhbtVj24OYzjRyFBTEVWhWM6zTeKJHy7mG-x61_dUlMRFoElNoVuvf3mBED1_xVN--EdZZ6KX7Nc5Zi2Uc22bIRDdx0yAFl_OV2hivFTCdWsN3V156_fWure3EpOHO6wPk6VkKlZ_yN9U1PHA6VgC1YYJwZQNtk7Y-pQDv89htQVUQ69jQ-M3hYS9xM8hw6BYKk_oI0Nz4_PSXux3CAgBPch1xFQ9XvMxUNHlLloICXrT1y9UQJ5qh7qxJ2GRARm__deOHFz67s_8q-ZThbPm_VQcj6FAu-v-c6AxxT-KYw5iXt0fGydk_6lPD0vB01sr14q_w0cObqp0MSYpyRJb1E9R75NkMJk_A_SyHlt903O4_lxPUp4e3xXLXjDiu4zFQKF-z3UZ-kFfRSgCxZp43wmJfU-s5vlMNP6mGOojs0UF3XEj-R8MUQ0UChyDfB4Ht8NMuLIrhTj3MkEL2RSt0pXmPA7stuAsHe9AUSQCZ5NMRX9lFFeBrJsTYYzlCW8C3v7jdaNPqPtykWnDB56H1ZXaG2jKxzZzCyTL-bd6dxFjv2d3XKzEq4eJC1VkD1MA5O8xVupqO6Pfc2FepZmSur-BJmmjXe-lF3DCCeiRXPqAjupcuDEZQmQL1OfMz5i37irGf6CFVhYEwveGdpIkWbTOVzT8Dt-PFNGVy-b-kpJv5CrMj0aemwegvzPVbOYh2fLUvvmg3AILMIuh3z9EbE3CixOIG0kSev0WIhJ0Q7gzRhQuGkold4AoiwUYS6eGqQWAHLPUX0Xpm") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("WcEDWtO3uXkGD1UGaNgmTTRLfuyhazH8Kwhyl_FoQeZCUG64FWthxNtt9EP6bBJTXS14KmArEHsV7N8OJAoPZT9WsGJe3csu_SQp1EF3Hg56NQMiqH-slSJ1Rd_kPkFB-6jlyXhVZljdfGMZ1bW8NPcbleEBSLmBeFGamxUJhkMe8v5ThqCw_iZBSp2NT97t"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusDrawRequest({ plan, look = 0, persona = {}, wish = "", last = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("h0v1OvCD8t3h7-A-uPCmF4fsJHohkoEEtTmZSd5FwBv2iWkG"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = {
        plan: { items: plan.items.map(({ only, ...item }) => item) },
        look: chosen,
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
    };
    if (want)
        data.wish = want;
    const again = clip(last, 300);
    if (again)
        data.last = again;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_DRAW_MAX_TOKENS };
}
const pick = (text, tag) => {
    const found = [...text.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "gi"))];
    return found.length ? found[found.length - 1][1].replace(/^\s*```[\w-]*\s*|\s*```\s*$/g, "").trim() : null;
};
const has = (html, slot) => html.includes(`[[${slot}]]`);
const rejected = (message, last) => Object.assign(new Error(message), { last });
export function parseStatusDraw(raw, plan) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const parts = { css: pick(text, "css"), full: pick(text, "full"), strip: pick(text, "strip"), item: pick(text, "item") };
    const missing = Object.entries(parts).filter(([, value]) => !value).map(([key]) => key);
    if (missing.length)
        throw rejected((sxT("_F9TpGYw4fxFvchPIDNcoeK0taf") + String(missing.join(sxT("4qk"))) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("2ia7DuRRebfSnzk0JoHbYU_g") + String(missing.map(key => `<${key}>`).join(sxT("4qk"))) + sxT("96YyjnHt3pqIrWjYxFuZyNMiPR41_gcR-XBc-8UY8pFPMSNmfi5fUy")));
    const full = cleanStatusHtml(parts.full);
    const strip = cleanStatusHtml(parts.strip);
    const item = cleanStatusHtml(parts.item);
    const css = cleanStatusCss([parts.css, full.css, strip.css, item.css].join("\n"));
    const out = { css, full: full.html, strip: strip.html, item: item.html };
    if (!has(out.full, sxT("EGNjN4")))
        throw rejected(sxT("vht_A0KenxqorlsrV2pwxur21CuYw8GOfmBenhdQ7jITm4"), sxT("5bgWCubBRZzNefArMnreG11LsJyW59ZsmzCoAE5hKzuwcVQyWjB1GUzI3rI"));
    if (!has(out.item, sxT("0NgP2I")))
        throw rejected(sxT("1sQ6x4OcQULx1SS5zy4sZo3BR-4Y0hy2_-bby-v9irysZeyILihdZbvJ3rI"), sxT("5bgWCubBRZzNef1rMprMG1VLsJyW59ZsmzCoAE5hKzuwcKyh_hs1GUzI3rI"));
    if (!/^<[a-zA-Z][\w:-]*\b[^>]*\bclass="(?:[^"]*\s)?it(?:\s[^"]*)?"/.test(out.item))
        out.item = `<div class="it">${out.item}</div>`;
    const extra = [];
    if (!has(out.full, sxT("p8Nr44")) && !has(out.strip, sxT("p8Nr44")))
        extra.push(sxT("FwDq-N-5H-ZZVNeFmixPIcqAPUiMi1CMRbY4YG4aVME3MLWidE0z3sPXhZBjZVDAYXKL2cDeKM9zwI"));
    if (!has(out.full, sxT("8e8")))
        extra.push(sxT("7P-wLILBL3FDbDYlCs3WH0cNPhD38pxI9MI6y7hWMTCE894knO4ECj1aO4OlQPt0RVMnROKQBbJGxN-cFgEUqaUGueSuPpJJOHXwRwZeQKEFmFT-_iRaMqN-"));
    plan.items.forEach((one, index) => {
        if (!has(out.full, (sxT("uY8") + String(index + 1))))
            extra.push((sxT("HwP-tcaetue-TJhWGK3KhXPdr4nUTxDqpGrPcAYQbVliikcrGjYZGM3xy2geS-4ctMNIbCZtNvG") + String(index + 1) + "]]\">" + String(one.name) + sxT("X4H5SoaDs1I") + String(index + 1) + "]]</div>"));
    });
    if (extra.length)
        out.full += extra.join("");
    if (!has(out.strip, sxT("GpoLqw")))
        out.strip = (sxT("H_t8IzDRTyTAgkGisoRp9cluzIglWWQue0HANBJ7dqvvZLPOR3XByy") + String(out.strip));
    const known = new Set(STATUS_SLOTS.filter(slot => !new RegExp(sxT("YvTpH9ZRHd2s3P-q"), "").test(slot) || Number(slot[1]) <= plan.items.length));
    for (const key of ["full", "strip", "item"])
        out[key] = out[key].replace(/\[\[([^\]]{1,8})\]\]/g, (whole, slot) => (known.has(slot) ? whole : ""));
    const over = Object.entries(STATUS_SIZES).filter(([key, size]) => out[key].length > size * SLACK[key]);
    if (over.length)
        throw rejected(sxT("etuUVkckrJbgmhM37Y09TQ9Uqq7TjOpz0nalGjMbUDim8I_c6ogfUy"), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key, size]) => ("<" + String(key) + "> " + String(out[key].length) + sxT("afTlhLkuCDlNyVYq") + String(size) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    if (!out.css)
        throw rejected(sxT("MJ3vcefDcHwOQmHT7JUad-aNLScc6FwtGuji1KGJwBBiuTkG"), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return out;
}
