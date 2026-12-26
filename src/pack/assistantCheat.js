import { sxT } from "../textTable.js?v=0.68.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.68.0";
import { f as cleanEdit } from "./helper.js?v=0.68.0";
import "./idle.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./panel.js?v=0.68.0";
const CHEAT_LIMITS = Object.freeze({ user: 1000, screens: 4, screen: 8000, vars: 300, varsTotal: 14000, value: 120, messages: 4, message: 4000, rolls: 6, want: 8, word: 40, sets: 12, texts: 6,
    switches: 12, name: 16, note: 40, write: 300, steps: 6, step: 200, paths: 8, persona: 3000, card: 6000, entry: 800, have: 40, lists: 60, listItems: 8, listsTotal: 9000, groups: 12, groupPaths: 60, options: 40, items: 60, item: 40 });
const CHEAT_KINDS = Object.freeze(["keep", "up", "down", "times", "full"]);
const SWITCH_SPEC = (sxT("pUTV24VaeW3RyYxyR6Gq77_WUNGR7c7nWXwDMwE84VBqskoNBp6dpv3m98tgZSTcVQCIwgGRBe5_BOh6XuwYBX7AE_EH4Od_4OMzyL58gZXrAXnvrxFdR5qK2b7R9sV0U9dMC5n3_1Vpmczbgz9uokusO5CeVjHkpYigVbXv7Imc2Z7IpahKkmXpBoN768Ui0by2lLmw9tyK7RO7ql4wdGhYLHGMRVO88hpb7Ol5q_CMkt9In65DHoRmyfZDsc54Nw3ziboos7o03zfoqn8sL9GRH4W2Uue1TLdnjvNjWJVOVf4pFF_DC87MIwaf_xfB6esGQC-I1CMClP81fpEFTwLnymg857SnwRdmBSidJdtCSsqnzxnR_Yt6nZO6GRFgPaC_vXFEzIK6nyUfbjNekpEeql5W_wQaQmv4QoFCrKUUD15J90-AdI4h_GgLQayXVL-FXq3bZYz2CVKcQCmdCprNlof2kZp-XQ3jXsCluj1UGQt4HQ1w0HhmZZkFfKfDR0x-DSN7lH8U4-8zjksVith9OWqU3P_pZ7XWR7peuR4-AW3wiw6j6n7mmU5-1bNj0pKl3MWjcgWHpKtAn-EpADs57gp05vHoaqdjYZMyHaelPB5dPIszUpgTTcizHZXs9y9wdw3bOoxSI7Kl2-5MOZRYgP6eVIhw9J7r3geibOB7q-v98kiD8dm2PuGE0NLybWnIvVixF33Oen07WidGUZV21lp1GG6FMkcX6gG-1te5g_jNaXHSPdP43igEobV4DHNnWKKy_r9Y2NURrT1Txu1pJ8Wy0iUgpgZvPXBHc3hwtbKsCpRxt7LXlEbN8eM2UK2znLO0HUFP1GP2sdgvODHRlhhQ4_vCQ86M7EottA45Sz4h3MFEg1w70QJs3ur5JPnCE0l4TF-fmaaWDrCaTWMKSuVIcwdW-C4ytQ8PCZ_0eEbWimk5Rmj0d6nFT3TlaZs8bIx_l2Vi9xFqaPEnZvfxwn6Z6bkHAppwbc8XB-rM7REyhWMO_Y7F1dPVP7ookZ4YNI_xbpcneSjeUGIW6_JJNzZ-pLa2C1O3ZOr2YXTzBJTedggOyAV2hBHbGhttKMeSuj7HVqAS9bZmA--G1P30RlpZWV7baxIWeyE68mrfTY_BzTrwOx27cOcTW4EwO09IO7iz8O4gGvVhqWDZeznB6B6rm18TNrsS6kZnCyxIu9WBt4ehACSasYTh4Nx3Kqzv1rrT2UGwTyqZEHIvOgaES3Fgv9mpUanRtLjr6Crr9iY95JrmnJV0EWNXN321i6HxpaaM1_S9lRwp85RgJZoD4F7wlBGZ7PeEDM2sfYM_ElTPdKvWmGRtm1cxchG3l77qrZph5GArhAJ6-ogyx1LgWbuJz4DkIQO1QgZGzE_BK97RPkOYqT70iRxseiD1HCjZslhNLc8weEvvw_YRhKgGH9eZV9AsxCw5oAxquFpAMGLyJ_zQu6U8RdKUpHXzvhWgd7rXFtCdQEEE1g0mmbBp-dqOLdMSRoGOhoh7IPa"));
const SYSTEM = (sxT("N36ysczFLLYTLmJ93NE1W6fae6H80esRBdPmyWPyZ4p9UwYd8pMvttNakNLO_JxH6gH0TeiSHvlY-OU8sgFA0iqbZlFrnDfYYRW-ppN6LyDjU6UbmXmCcXXE__BXjPyLX6TzHoxwT_xEDSq6mEKALjMyQOt0u3xSNceqapMezQRkAYc-R89Ge_souT6TWFzLYU3VFPygkdYD_mApEWqB0TLRCSHVAfyeZ1DacSBvsE2IR_vIkd68DtBYON1m27iBQP6SAQtLqB0n-UtGsBVs1a5UK8u5ej7ru4H2ufkU5yZEcPHKhiiiqAgjmgC_42pcJl8NqwPeiEzYLGCN4877oVE9bUXCSVLLAvlHjlQCoAVJ873vc6ffH3L-S0EUmJ7a2_OIJjLSefgucucowDqUFSv-_rCqbEi6b0CyWpRaOkbdyuf7wJHkBydZUDkFNBOsIw8KfLxhCIaZFqWjcU0KxbllaMIvD6H_3rKOo-dgDmsG0vGRwpyNe9YX-mn-Q6bLvS6gymGNtygQF2CBy2JAFiDBmMA9gwucdG_lvN8ESW6lykagh-dFvZL-LcrQxJUYdYZOTf6akWZAsa14Mc6pyFK8dCF2nIC0f7PczNxv18NsmJugauu15ytZRdISH9_b0GizS3-RfrOljiw2PEzk47iBQ32e8Lz_VV4snXUm9MR_9W6R_qbkdNzQinshMAOoftOyJVZ4s-F8GRhDDtLnznnIgo9Ds8rvtr0GR_W_thKwLRT22lL361oDx5h9hU7oBqw-BkTWPYayKFfrHRmHz33xBmDrxLgdXbxg19f4U242Md8GyanNJuCTX8vmyx7qWIm--w1GE9W0_cCpCAnjX1eVmsKk1eZpQvsPlVdU5DZqSd_kzN3OI4-Z0UTBAM9LNPrYGr9Na5cj_iCPlEoTwG_cgOon2VyN1_P3in8RnJE4J7LukXcFKy2aOacH3__kYLF1cYx3tCAL-lLuvMa_23QvA2hfozQ-W7BmA_i9gTrZakoTFc6keOyIgkuDviE4-eNbM-Buhw2sLW_RSzLLoFne0aZqoq_9JNIj6VlMT0LvkaKx4dyTMlIW7dXC2CznErc2dWeVPHX_7gIefDQqjZlenQsEn1YsDoWPVeDNwMr45fRPBqdiYfWVYbyKMIz6ITE7ppwEt2V99VlL_PjJjzwHVQUQyPf4nmTOplz1vfdUAOprqyFftQ6yYo_G-eUSm9-PP_ILq70cMosY26ChwiAON1i57OTYvk1MX45yJeW1J5HJ2gjdPXMWWzSvNV1SVFytbfNMdDsvjEz-6sDkvdEtawdZmsjAQBwEhAQELXZGGCCzeBmUT4J4ZyJ9rE4LmawphgxR0loyA8DDpzeq0j1zoJZjyNZWYnuvI--PRDHqo84sqdYXpwo8ZBQHWaXvML9NoSY_UAwjheeSTBKkBQkEn8ZOnsWCiH7d_F6PVcabI3DjMneS_fjym5HcoH1hwHFciD95o_zyJvKCqMM01lvt8ho0fGn71D5Y44vKzwnjVHHV5Oqh4VB5PCrrk14qtRUH2boQCOUviBkjkyUIpDa6iuznIuWeaaiVc72NOsudc51eoeTLECrvH8KIbor3KuDh_5q-FJnBVkrEgz6xN4kk9HlRuojkYHUSaLB2Fb7bd3qT9jgup8VfSbnsXo2JhPjVV10CNGQ1x7SUIAJ05cf3HmjAw_dePm43QOidnh0nyY9CEhTAwFE95qH5mAsUgJoUakE-AG9kuXCEsETmgD9Y4sfA4agt2rgXaI0n0AzYH8paGMkFKG9WTKKbY3hZJao6dZzhssKNA0bAo9xll2TPSP2vuYzvYXReIjtFrW6dyOHFsfWI-FcBL4iXRRl5hY92mRJkMV_E7JkxGav0P8L93GuE9HJT3d01VCG7Ho1ZleG8EDhu4ucv5Wn8s7d7gXQ4oq3v7OIyjWRI1fWcAVj1w4ogzEfEDKJ8TmRUiWPzUyn0F34WJO91keVsNjQ8ZYfRzJ1oItcChomTU-Wt_GVfGHf9ysPlpnN4UEx0gFmhY3T3xEpaKVJgyggjFlBrFYxp2ebyOMVakuXC3YBW9ecDBn4GCRt3eSMMISNXXRN-C68DzGPeWf2SJrRuV9hUAcyT6tZJKHFDMnvtTsJbwWaf7Pa3nm8EKfDhslvp_XDPrwCRDj2yEeEt5pT3zlTdOwNEzAEs2zJM0mFJa0ppNWz8-IdsnXgEOcS1U5JMlpospPXdXMTEp7wQa_KYk2G69064WaYUxO7WTsSUPWCf6eGuL8O4xlpjcc9gbGi_3F_GfDd5ZxHHQYAFNv0WpGfZwMA2Em8p77Zxm9aRiMvCAT1QhXq6NCexwxwyQbKRqECKl_lcCptbey4BhcSAVaIzQRIuVZAauxHxriR-o_EnHpw71mIN81qheD8Pe_sDEA-KQSqRdk4okYMN-WP_qonNHNWWU7c5jpumZ-UoE7qD6DPpTFoIeImX2YECKFCKV352DibZL9PSyNMeaGkw6oc88kD-hXZ00Wh_G7s_TcXPdiHGrW2YECS8Ju76isbqr3RLwubtyQq2InZ2lI08cw0OgMjYUjKVYWWAxS_3JARwj1jCP0tBFxblXlaHfnChtaGH_ZIT3fFcF8gBcgw1voijzC2VgpjzVcXhtb2-xb8DVy9wPJaLVaoBpfr1cXPEWxA1jpT7Qp9aGy4D9-fN7KiyopXEbC4cDLmss8A57mI6rzMq") + String(SWITCH_SPEC) + sxT("r5Vd9L17dc23qhdd6WZcfxqAc-rnyNQENdwOoE3gWCNCbtNQbh_ncb_w-pR7c5IjilXSRtFSLM6avTK-HLozXT_L4PQrxfTAj3SWvvqHvWvnfpX7gCEPndOxdM8Zbywtv9u5KJD6R11jpCHGYjt2bgMua0AEM8wJr0KKxij26ahSckIbz4AP9yyL4xKgOyxfKBAOsKj73Kt4nlqq7IPMSzefaUeNte7sIUnwrh3OhIOQ1m5XA6_n_BeoRA_jFfmvuGcDa1pJ2pooTEC6AZdrDLNvNSAf286BkLswA1uuol3iTQgeFMaVGwtgNjq9HYOoSotVIzw7cDF0hyDBUWlANoEyxbDOco8MwPL0b2ENhSXvXAJjoroFVHYj80Quli84YrpI15MMR3DAsp-BRkf_f5hn7RPF9sGD3pMVXnzBD8X6_2UO3WiI3S834gyUcB8qNZJTQofIb7RoBND0TA0Wk0AFoszqTigAiYYA2GrjvpresXjBSHitx218Mq3fLnsdPlToU4r7pgXvsu5jo64iR9lcJqr0Tnt3vbUHg1J4ivk6Xe1x1wOGH493X1oNZtqWPDG9znQoIfDG1fob5GpaXmfapA3JrQq6zENlgucyLYYY6Qu8z-vFcwGQRpxHmDSC_pn9oRz5UcXrVTY9EitWytsa_RnoAxDrIEYFWxPwnxYg2f1NmVuO7G61FiZe_aEcBDJasBneaeEDJsKrH6B9nkDXlq9zqN-uEs2W7oENrO2QnSmwclrRgQba_oOaAWrK7QhIveNwrdEKCIYqSLh92TvDuYB0tytXjbv760aGQNQdh4pGrL0kr5VFzxNaUOheqdcqwGyySJdlgC7hKs9DokpOujvpzFnfufP7_9-z6YQxtnpyD5i5Jx5J7JXL-IHER6UAQX3ulEEOoSVxi3fMM2ntocEgvYmZY5ZikTTKHHKe9GIDmw0jdgMDIcCDOkJV3piBF8UtUgTf70Iw7A5jmKSxllo7qkmP0z1MTpnajKbprB3dr3acVdXM7QAhQMrGY5_fM11kN526_ETfBSL7-cdkXp0drkzV2K2ddPfH25QaBZImWOpRY0ZibvpgCXtUV_1l7z4UJbYc-c4kNMVqYnKHW8WKTglsbaHJ1NXyPpEwb7r24WnQxvwYTdv"));
const IDEA_RULE = (sxT("mnMQJaumRTKZfDpLGnZRk2GVdUU9M9tH6YCMkWlXTUC3YTen41Pt-fo-PlKAp21qaPI_CrSTXfZ70VI9WhSYQeLKtfHHbm9QZOmYPZ0qCkW9eET0plaGX1JU4bkHZRg-_SEICcxwe7U0vvd814yzL6h_zQzArNLDt38GMukP3ccexBeoC1KuVXYAWmjz44nQBS8jqRq4lwNx5ey4GK8KWcVrFiGXkIdtAMhNS_iJ__iUL2kssuL1d_D129h7IwAqJP3bPwQ98_sHiWA1g3KPUnnzPs858mBhXet9nbcw8sc1CtlBmU5VpRzdfJEHX6fsmcyL2TdKbp8EepvKnFTD5nSiOIHUciWDDn-l1E_M5Jw5U-FVgS5WX9bpQKFtdtrndKdqMCXXq5lnAGM1Tr5kqwbQLjptueoea1dnSrQ-z_CjT0rVoRkO0kfJ1ZYEo0GPZIT6OvJR1DtIdNaLRj9NgJYA7tWCFOHmPpekqT7L"));
const IDEA_GIVEN = sxT("jkyL4V84CvFt75cjtwHkhHVwd-d6CPSbT2N7FNd2m4mBWmCVSAxZ4PfQsdVS15bwXBOEoYI2ZOrgBuWsGTfuRQ8Pg2PWzhMKBBvAM5fASiMIiqoQBRgzNN8k_lq_D6hCQ9HCcW8bF7JQ3lreyM0gRpr5wMNJo3qhwkDxXLj2EFOkYmVPS8DantkTbAWWNhJIXFFgYHeiXwpFFX8rNNTXIXqOcqz4VsXO2x7XAE-o2SB1Z0tsCGRltF0DbiC1HYJ_s3JuOMXXphmpLWUBuEXTxmHR7vW_KiAy7nHOHgZ6ty5qV1f8aki985LC44jEaDr0");
const IDEA_JSON = `{"name":"…","note":"…","kind":"up","paths":["…"],"value":null,"times":null,"top":null},{"name":"…","note":"…","kind":"story","write":"…"},{"name":"…","note":"…","kind":"story","steps":["…","…","…"]}`;
const IDEAS = (sxT("kH78p2xHEXWCyix0ILT-kNsQ-wzJ4Q9LJgdXdyH5FihdTqDzr5RcXY4747e97cyHyN69R7PhhdlvqCEYrVRvScRS4x2xSHJH2neJGz6xg3rMYk1PlBe3P9EK1ACsV1HKEOBfAENdyMS6J6DRIZO_DbsCv35mDjC_98weizTJ07fAAkbQVAw9BVXLnAIEdpGFKkTBNY-KHcyuuNF-YJBU7A4GdPTzAQNcvF09KYbpM4JLfRBh3exibI") + String(IDEA_GIVEN) + sxT("GkDTdb5a") + String(IDEA_RULE) + "\n\n" + String(SWITCH_SPEC) + sxT("iZE5SILlZmYhKUDIAWGg-9haI_B1jkHmFIc_BzRmeb08gMdSHp7dRtINfcP9lE6s_u7mGqI99CITxJUckkrEVB4n9xkR7lHFNiXMonok") + String(IDEA_JSON) + "]}");
const SCAN = (sxT("Z-xeFU_ZX9OQyL6KJE65AGSla2BIUViVHdoaygfmBERuVNqUnVziJF-_ogkWMa_jHDKdpYZ-lFyNCx7uLOQEUv-dQlY3FNlSBYGIFd-Z9YDiqszp_9i8Bhd5HT0qB0wAI2I46LGByVtiRjQEClymskQn1oy1OzQzj7yLpFpketor6dIePy6occyUCYK-B-8QFsxt6Llk5KSpLdnhJa1i4U8vLO2_D_DmkPoZbgeGnZjM2hcGoiLCWJJdzPaRi3ERNvwySR_a34oHYc4ghupQjYjz6TJUlK7NyFd4OR8c1yw_7Tup7Dm") + String(IDEA_GIVEN) + sxT("ub3rghq8lfaQA2xnKAIvU-nbDk1NKhgKGiY3--qiHi5fHVuQXuPHRpMAp5unHYLdd3gGv4XnIH-2JW3n1jVADVLE-pizvxTklWR9AimVO3-RtPwlAKJMOAUUqWqzlQ_llXMvTaDKWkGPsDY2uiyq9z83KtoQztyuBSRfodQURDUGV7WdloqkYqgCWo9FhG2Ts3Fgo7NyDWuIZgTGfHIBb3tqZn9xNqoo6aGI9e5RJLARXFSFrmdYBqx-Px1W4xYtr0IKL8fsLC8m_tb3X0ePZpNdtvwu0oc0smvW1IX9FcrQfIXyTeRaWVTlirxWKb83mFWMxK82HzRFN7T9l9etugMErbr_kmFaVB6oVESk") + String(IDEA_RULE) + "\n" + String(SWITCH_SPEC) + sxT("sX426m1ZFPAS-uc4Wd4ymjbJ8piAZ0G1p4oT7zrxanbSsg9PWEih0AAzwIkyC06Kvqe_lC-Ql7l5F4nYEmtN4qCiCPesaqKgeMhxMXJ-5ir_yclZCwutR3cNIZyaQ4LhMoPJOfpdVmA263apN9TiuHXe1vYEthBYlR_IcsRPTRFk50RX2tNbgFexgAGytOdLNIdEg64jVGsStZd2EeImTjL-fL-ICrLafczMB4EYeNWivq9EX1CUTzJTveATUMJkoFzHQliv30usoLmA3mY9JWpdGN8duk3Wl0DpxAEcEleWveNY-zMqnYa9aVD3wwrr8oUp5zDeZrtpQtXOl8VtXeYpV-4WmFVeuHSbZsdIiDlgZBUrfbMHT2B7Uq-QcwgnNjEvCB8NqMlXYlEg_SiMalk5Qwbfyb_ME9Cq5s2dWI2XENr7kb3QV-D_tBWUfsFm3AG2PtgqyOQMvlcy4Mh8syECKCwhd_f6hKqmFfX9GUa14HS644EhjVgWZqp5uO2-J8I3svaQBFqaYndx4OZNZcK7zb5dRpvc3hINju0Dykb8L4V8xYtVHZL3ufXzvV2ORdv2Ya-FJUWjf89NPTr85AjT2d-ynfGmfykUL3S-mzMrqxYG4-dB5ujxKUFBmr68u62Sakz0waVuc_ancFwf8EenmldT3qb_Ucbao9bz7ZEXQeT51WMqbqLyEypyqkQyJWDMRrXxQyvSm3ce7GhMtTAwpOYBNpfygtxJlEhQp4x9MICvvebI1GTaiTp34oy9ia2tS6QqIVazNjaBzlD7Dyq9XLCEEu3LWR6HTt6T9iDAQdd5o9hqT4L_FDAevOp9tJ-9IudxtHCwcltZ7W6j4T76LaaRxTG-1vExu5Cv1-zNtHrgsdwQX2GLDx2XoulFG72Mm9RZp-c3ZBTa-GvOMh2LHZd89J8cDQFhPPDPFGXroZvu14n3jWVn4nFocPTMJ-lbL3tD2InRZ9RW-gfJ2-B0OnNXyEJrZy0H3S0InnQSjPSNtVOs0JqbNhamxnUy8z0t7NCB2UpZTWGeAJqDi8nFHDwlZNiJgzzIuZWZKxJR5fUZpsVc6V2g0q23CF6SynlnvsgQ-5Eg8bF__2errPRFs4ia0G6kUqhdWCqgZLr8HATxP9-kd9vATA5774") + String(IDEA_JSON) + "],\"groups\":[{\"name\":\"\u2026\",\"paths\":[\"\u2026\"]}],\"quiet\":[\"\u2026\"],\"options\":[{\"path\":\"\u2026\",\"list\":\"L3\",\"many\":true},{\"path\":\"\u2026\",\"items\":[\"\u2026\"],\"many\":false}]}");
const clip = (value, max) => String(value ?? "").slice(0, max);
const list = value => (Array.isArray(value) ? value : []);
function cleanVars(vars) {
    const kept = [];
    let total = 0;
    for (const item of list(vars)) {
        if (!item?.path)
            continue;
        const value = typeof item.value === "string" ? clip(item.value, CHEAT_LIMITS.value) : item.value;
        const size = String(item.path).length + JSON.stringify(value ?? "").length;
        if (kept.length >= CHEAT_LIMITS.vars || total + size > CHEAT_LIMITS.varsTotal)
            break;
        total += size;
        kept.push({ path: String(item.path), value });
    }
    return kept;
}
const cleanMessages = messages => list(messages).filter(item => item?.id && String(item.text ?? "").trim()).slice(-CHEAT_LIMITS.messages).map(item => ({ id: String(item.id), who: item.who === "user" ? "user" : "char", text: clip(item.text, CHEAT_LIMITS.message) }));
const cleanHave = have => [...new Set(list(have).map(name => clip(String(name ?? "").trim(), CHEAT_LIMITS.name)).filter(Boolean))].slice(0, CHEAT_LIMITS.have);
function cleanCard(card, room) {
    if (!card?.name && !card?.description)
        return null;
    const description = clip(String(card.description ?? "").trim(), room);
    let left = room - description.length;
    const entries = [];
    for (const entry of list(card.entries)) {
        const text = clip(String(entry?.text ?? "").trim(), CHEAT_LIMITS.entry);
        if (!text)
            continue;
        if (text.length > left)
            break;
        left -= text.length;
        entries.push({ title: clip(entry.title, 60), text });
    }
    return { name: String(card.name ?? ""), ...(description ? { description } : {}), ...(entries.length ? { entries } : {}) };
}
const cleanPersona = (persona, room) => (String(persona?.text ?? "").trim() ? { name: String(persona.name ?? ""), text: clip(String(persona.text).trim(), room) } : null);
const pack = parts => JSON.stringify(Object.fromEntries(Object.entries(parts).filter(([, value]) => (Array.isArray(value) ? value.length : value))));
function buildCheatRequest({ user, screens = [], vars = [], messages = [], fresh = false, persona = null, card = null, have = [] }) {
    const said = clip(String(user ?? "").trim(), CHEAT_LIMITS.user);
    if (!said)
        throw new Error(sxT("C4YC5RIi3neIzpNXhmG"));
    const shown = list(screens).filter(item => item?.id && String(item.text ?? "").trim()).slice(0, CHEAT_LIMITS.screens).map(item => ({ id: String(item.id), text: clip(item.text, CHEAT_LIMITS.screen) }));
    const kept = cleanVars(vars);
    const chats = cleanMessages(messages);
    if (!shown.length && !kept.length && !chats.length)
        throw new Error(sxT("E_0EXgBCfZdODsM92y6brBQD5t7RXBChAsKp2TiWjbwnwY_e8yaxIz7-qFdQYA4EGsbcVDqJtU4wlknDTiL5ORnTy65lz6V2Wzf"));
    return { systemPrompt: SYSTEM, userPrompt: pack({ screens: shown, vars: kept, messages: chats, fresh: !!fresh, persona: cleanPersona(persona, 1200), card: cleanCard(card, 1500), have: cleanHave(have), user: said }) };
}
function buildCheatIdeas({ persona = null, card = null, vars = [], messages = [], have = [] }) {
    const who = cleanPersona(persona, CHEAT_LIMITS.persona);
    const about = cleanCard(card, CHEAT_LIMITS.card);
    const chats = cleanMessages(messages);
    if (!about && !chats.length)
        throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6at2vJlU3"));
    return { systemPrompt: IDEAS, userPrompt: pack({ persona: who, card: about, vars: cleanVars(vars), messages: chats, have: cleanHave(have) }) };
}
function cleanLists(lists) {
    const kept = [];
    let total = 0;
    for (const item of list(lists)) {
        const one = { id: String(item?.id ?? ""), name: clip(item?.name, 60), near: clip(item?.near, 80), items: list(item?.items).slice(0, CHEAT_LIMITS.listItems).map(text => clip(text, 24)), count: list(item?.items).length };
        const size = JSON.stringify(one).length;
        if (!one.id || !one.count || kept.length >= CHEAT_LIMITS.lists || total + size > CHEAT_LIMITS.listsTotal)
            continue;
        total += size;
        kept.push(one);
    }
    return kept;
}
function buildCheatScan({ persona = null, card = null, vars = [], messages = [], have = [], lists = [], known = [] }) {
    const about = cleanCard(card, CHEAT_LIMITS.card);
    const chats = cleanMessages(messages);
    const kept = cleanVars(vars);
    if (!about && !chats.length && !kept.length)
        throw new Error(sxT("UdxGJAySqk5H5_DRPKlyBh0kp5wsP7f6atKmCgU3"));
    return { systemPrompt: SCAN, userPrompt: pack({ persona: cleanPersona(persona, CHEAT_LIMITS.persona), card: about, vars: kept, messages: chats, have: cleanHave(have), ...(kept.length ? { known: list(known).map(path => clip(path, 80)).slice(0, CHEAT_LIMITS.vars), lists: cleanLists(lists) } : {}) }) };
}
function cleanRoll(item) {
    const button = clip(String(item?.button ?? "").replace(/[[\]\s]/g, ""), 20);
    const want = [...new Set(list(typeof item?.want === "string" ? [item.want] : item?.want).map(word => clip(String(word ?? "").trim(), CHEAT_LIMITS.word)).filter(Boolean))].slice(0, CHEAT_LIMITS.want);
    const least = item?.at_least === null || item?.at_least === undefined || item?.at_least === "" ? NaN : Number(item.at_least);
    if (!button || (!want.length && !Number.isFinite(least)))
        return null;
    return { button, name: clip(String(item?.name ?? "").trim(), 20) || sxT("uXNQEDNU"), want, atLeast: Number.isFinite(least) ? least : null };
}
const plain = value => ["string", "number", "boolean"].includes(typeof value);
function cleanValue(value, deep = 2) {
    if (plain(value))
        return typeof value === "string" ? clip(value, 2000) : value;
    if (Array.isArray(value))
        return value.filter(plain);
    if (!value || typeof value !== "object" || !deep)
        return undefined;
    const pairs = Object.entries(value).map(([key, item]) => [key, cleanValue(item, deep - 1)]).filter(([key, item]) => item !== undefined && !key.startsWith("$") && key !== "__proto__").slice(0, 20);
    return pairs.length ? Object.fromEntries(pairs) : undefined;
}
function cleanSet(item) {
    const path = String(item?.path ?? "").trim();
    const value = cleanValue(item?.value);
    return path && value !== undefined ? { path, value } : null;
}
const cleanSteps = steps => { const kept = list(steps).filter(plain).map(text => clip(String(text).replace(/\s+/g, " ").trim(), CHEAT_LIMITS.step)).filter(Boolean).slice(0, CHEAT_LIMITS.steps); return kept.length >= 2 ? kept : []; };
function cleanSwitch(item) {
    const name = clip(String(item?.name ?? "").trim(), CHEAT_LIMITS.name);
    const note = clip(String(item?.note ?? "").trim(), CHEAT_LIMITS.note);
    const kind = String(item?.kind ?? "").trim();
    if (!name)
        return null;
    if (kind === "story") {
        const steps = cleanSteps(item?.steps);
        if (steps.length)
            return { name, note, kind, write: steps[0], steps };
        const write = clip(String(item?.write || list(item?.steps)[0] || "").trim(), CHEAT_LIMITS.write);
        return write ? { name, note, kind, write } : null;
    }
    const paths = [...new Set(list(typeof item?.paths === "string" ? [item.paths] : item?.paths).map(path => String(path ?? "").trim()).filter(Boolean))].slice(0, CHEAT_LIMITS.paths);
    if (!CHEAT_KINDS.includes(kind) || !paths.length)
        return null;
    const times = Number(item?.times);
    if (kind === "times" && !(times > 1 && times <= 100))
        return null;
    const value = Array.isArray(item?.value) ? item.value.filter(plain) : item?.value;
    const top = String(item?.top ?? "").trim();
    return { name, note, kind, paths, ...((kind === "keep" || kind === "down") && (plain(value) || Array.isArray(value)) ? { value } : {}), ...(kind === "times" ? { times } : {}), ...(kind === "full" && top ? { top } : {}) };
}
function cleanSwitches(items) {
    const kept = [];
    for (const item of list(items).map(cleanSwitch))
        if (item && kept.length < CHEAT_LIMITS.switches && !kept.some(other => other.name === item.name))
            kept.push(item);
    return kept;
}
function parseCheatReply(raw, messageIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), rolls: [], sets: [], texts: [], switches: [], pick: false, cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const data = got.data;
    const rolls = list(data.rolls).map(cleanRoll).filter(Boolean).slice(0, CHEAT_LIMITS.rolls);
    const sets = [];
    for (const item of list(data.sets).map(cleanSet))
        if (item && sets.length < CHEAT_LIMITS.sets && !sets.some(other => other.path === item.path))
            sets.push(item);
    const texts = list(data.texts).map(item => {
        const edit = cleanEdit({ part: item?.message, before: item?.before, after: item?.after }, messageIds);
        return edit ? { message: edit.part, before: edit.before, after: edit.after } : null;
    }).filter(Boolean).slice(0, CHEAT_LIMITS.texts);
    const switches = cleanSwitches(data.switches);
    const say = clip(String(data.say ?? "").trim(), 4000);
    const pick = data.pick === true || data.pick === "true";
    if (got.cut && !say && !pick && !rolls.length && !sets.length && !texts.length && !switches.length)
        throw new Error(CUT_REPLY);
    return { say, rolls, sets, texts, switches, pick, cut: !!got.cut };
}
function parseCheatIdeas(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got)
        throw new Error(got.prose ? got.prose.slice(0, 300) : sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!got.data)
        throw new Error(CUT_REPLY);
    const switches = cleanSwitches(Array.isArray(got.data) ? got.data : got.data.switches);
    if (!switches.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("81eihbmtEN7KUlr2fK8_1pyuPQ4sPPlrwhquhgU3"));
    return { switches, cut: !!got.cut };
}
const names = (items, max, length) => [...new Set(list(items).filter(plain).map(item => clip(String(item).trim(), length)).filter(Boolean))].slice(0, max);
function parseCheatScan(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got)
        throw new Error(got.prose ? got.prose.slice(0, 300) : sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!got.data)
        throw new Error(CUT_REPLY);
    const data = got.data;
    const switches = cleanSwitches(data.switches);
    const groups = [];
    for (const item of list(data.groups)) {
        const name = clip(String(item?.name ?? "").trim(), 10);
        const paths = names(item?.paths, CHEAT_LIMITS.groupPaths, 120);
        const same = groups.find(group => group.name === name);
        if (!name || !paths.length)
            continue;
        if (same)
            same.paths = [...new Set([...same.paths, ...paths])];
        else if (groups.length < CHEAT_LIMITS.groups)
            groups.push({ name, paths });
    }
    const options = [];
    for (const item of list(data.options)) {
        const path = clip(String(item?.path ?? "").trim(), 120);
        const own = names(item?.items, CHEAT_LIMITS.items, CHEAT_LIMITS.item);
        const from = names(String(list(item?.list).length ? item.list.join(" ") : item?.list ?? "").split(/[^A-Za-z0-9]+/), 6, 10);
        if (!path || (!from.length && own.length < 2) || options.some(other => other.path === path) || options.length >= CHEAT_LIMITS.options)
            continue;
        options.push({ path, lists: from, items: own, many: item?.many === true });
    }
    if (!switches.length && !groups.length && !options.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("yKO3bsLg6hcgTMDCd0KlROY1YlSScYKzftv"));
    return { switches, groups, quiet: names(data.quiet, CHEAT_LIMITS.vars, 120), options, cut: !!got.cut };
}
export { CHEAT_KINDS, CHEAT_LIMITS, buildCheatIdeas, buildCheatRequest, buildCheatScan, cleanSteps, cleanSwitch, parseCheatIdeas, parseCheatReply, parseCheatScan };
