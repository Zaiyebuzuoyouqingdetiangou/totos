import { sxT } from "../../../textTable.js?v=0.7.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.7.1";
import { settingsGuideText } from "./assistantGuide.js?v=0.7.1";
import { SPECIAL_WORLDS } from "./worldview.js?v=0.7.1";
import "../public/char-reference.js?v=0.7.1";
import "../public/relationship-context.js?v=0.7.1";
const { normalizeReferences } = globalThis.SuxiangReferences;
const { relationLabels } = globalThis.SuxiangRelationships;
export const ASSISTANT_LIMITS = Object.freeze({ message: 2000, result: 12000, log: 24, logItem: 2400, asked: 60 });
export const ASSISTANT_MARK = sxT("GuA1jddPj_G8TJB0OyyN8TbmzK7");
const BASE = ("" + String(ASSISTANT_MARK) + sxT("zkyvRFy8MdYTv5lGgqtZTsNa505TWfQAq64wO_cSr5KeJ_-pNa7c_7fOwxjtRr3K4a3AnjWXohZsfJX7spx5vm3ozNtlscQtiHCwmS_gZNzXNdRRppiykxZB2dFCsoFJj53AgzXPJY9LMOBIi6KQOT64XrnN3sFvToiiNIj8vJUoCBlbQcUR_RkZ484Lhx6SwJ_Fher7RmDNhPpOLAWKj7xxuze9LbGJUvSJykpyzKZlLPdv-m8FolH_AAXtwStUqnPb7IeHzyE9Q2gHtPH5EeqTB0Ay-YR-LHzQSYTStfFFJ3Ry_SrDFCNDZ5eYn5J4OgvM_zbhhNMsjnFavNuK8hutUiwUeAMgLHv88tXEzHhUxqmfY_N_yMaIWQSIQNc5TleagAahf-gveg-EJTzmsQljhVUgYImbwomiX6R5zP7vn8_Ihpuu3uxYhV-t1It6NL7wgXPseuUQjesnHYULMqLNS-RPFOzSwEP_-K1BZ1VUCU47inepd9C44VwVpeHsZGXZ9sCfNIiODGzX9ShePEiZNlju2c3okXvtOzFhKxP9KlOJwLKzn50AqIkw7OTk7_xilPM3Yvea9S6Xj6As5Z1XqppTEYGbPgXNPfMdU45aB5f-QkiD2G9lF1cnRvPc_jsb_5pkamE0ZHP5eqQDFgCk6bliO65gFKGGKOyaXeaSh0CpXFRCX2t6D_aJcVlpdGg9-udTwJ5ABA93d5mbkHeS9L7KwiNXZBfuYpMNyCV_2fjCzD7gDQuwYJI-VwAu7qICJs-uDgNwJixo8CC_rNyJTS4qeVhzmi5KNtjmPyu-WZZIBvyGm6sCSvswWeJq_qX8hkv0f5AdL4f4HjF1fk7qvHS0kzLZykPObWq3YZmeDzEMxB_8HVTLO95BeNBuq8ZtpoykGaEjCO0akMfzaLqnRRJvfVI0mWwkC5TirsZWQaqFlv_mShyrK_RE8rOCuQuOgKaOs7ooYSB8iLtn2ezi42HiCpQ8be04sR9gYNqueu_jgj6gDAPyRp-AYn2FYtvf-7IVCaJJAlVSaM2u65_INIeKp-WqvWectCqjw5i0rq5CMAG1oq8jiF6XQk-ciWSqle_z1lj9th5pRrU2edDin0j-tRevPVkxT4_2J9Ap-ugKwP1dEAf4dGFbhkQZkMc7N-gRPGfQBbyU5lx55hZEPS2XtcSO76Le-E2aJ5oad3JEZJijdaLq7g9TX7s3q-3dI6E2RugA1H8MgkMXk_oBfFk1DoyF7Dh0jLzud52pXex-HJCIk-7lqRYSewenr68-RWiDezjb9tvZ62H-bvD6aLr6B0lwOGUMFMNY0EQJ5NT2bTgdzb09ODwAJcentsFptJHOswgjNf1GrCl82u39EzI"));
const DIGEST_RULES = (sxT("vylgFxdS7ZoPLW1370v35fC8IDTdCCGcoJ_e_tpvgSJKYAAdppyfyWAsfPAP2Pl-VVIiw-vGtQBneH5lJ1SEiW-eJdc32aQfKPkDpgHLp0Dn7PcyGZIRzhKBx7jB3vlC1SlOl9fgHxAKFZADrnLJtA2_qeFouyN82FUsgg69r8jKmhr41eVGXFeSlj-R-l1dA3TheFls9NRhK9IztSnUeaz4hOK9pjBrw2zuUBseZkkTe5W7ZCWiR1AKgBWTV_TJhtb1RPdRBI4Uh9YZMUxSzvq2tIlJ08D_FfJHsUf3u8BlMBSkGXDEjJamNL3_9ohfvoZJldEXuoaYeh4jReXbeilWMiyaxkUoKlg38Jyb1594o6VmxJJzcVt1ABPq09wPSvQLM2Pa1-ic-8dXONQLseZD-vC6XxwuvX7PVSYpZ7cvMXI0U1SDSFUNM9AclHQXjFV7JorysrvbS1aRDTCybep9MsHth4ZV809LwDabkslZSyUV8jagCctysB2ESF3IsuSRMPeGwurD8RWdn9FgLrgb2hi0UNyRvg8nzCbDUMIta53TZNEhLXKRmvFhCQkYr2-cpvba5KeFmtv-TkQQ-mn83iKCEAgVwgwG9yvQeCf_kGj82BwD7TqbqOU8HiAF0Hd7UXhyZSr2l0JyWSRgpoL6hjQtZxgafmAc6wss35aedBiB4wr-ylZQDutDpjXD7hVHQrbhlqpv2s13Mir-CbraIH2g2mIrU_JEmBQo9QLDzHkJ45cEy7DB3Ih0ZYa0snBW6zmhDuBXwOW8CPuPI-s0tiHnKi4-OhVTtU_1Tn5z5SLo1lLL8Da0RszsppfiB5DDGYZyLCKcJn9CaaYWMQH8BX43T4"));
const QUESTION_RULES = (sxT("rPmkFwrL9lbhvCZTgz7wiz6WJVicX8zut5IAvAjjjDFFKf3iTNTL5cYQhlqyI1QQvy1LLRlixqC3OLAgXQxv25qec5kBm8jroIeADD82Q_702d4B1P1JnKwl5oKD6wLyu8FnxFcWw3AnV11TQVuJzBYZk1YPnTrf-NtKVpKPmYz9yzmDlHFs5a2_Zf8I2p28CqexPJR9xc1sH3iQsDBEKrn_j2vhpyqJ18ciC5yVY0QhUkc04o8S735IYR8btvAqyyZZK7xY5H_hE4c7oDp4TBFgLHzftxncciLbQjXnBhbw-18MhCBmZtQYs969PeqaC5vvW-CYH2Zt8maK219grwxWPR_BtV3UKarTRTWNCTgZppp0CUVqAWqoFEg_mzdutfuA8aHGTfb2mJ-SZwGumYeNkPylP-GpEfDOoHZu9GnZDR2lrjwBQwO0OF8quC1jfwtTpBZCaUuFqR-nxOASqhx03fNYthxJsNmy3dtMjJa525QNPz49PjbO7BR11ChlXHS8zW4jnIdB0WvhJ-hmgqmn_QKoxZQk4tUPUamxOAOfBEkR2ACKtGOeVqg2ibeM-1poTGZ1fhl4K_32-A_Ht7PrVH9YgcBK5rSXBx6RW2mxPagMD9lQgdXongq-Sc9fih-Tb21eetjQGBYuJNX4bt1tIZdi3eXD0AlOnWAK6I-bmK7U7330aqD9V8OoAemuO5P49orgdyfrx-0wk5xcxyK1"));
const QUIZ_TASK = (sxT("jI2jcYrSR_yGMFYdbC0OlaANWPg3Xyf1Nl8q5J30aURXjT7dIyj0UpAZ-q_X0ongKa4oi2WlzRjYtbVxBvj_eGxKTu4yfeRcjg5MgFk0lZvqEGmTxoZm4rQms8PFOCyXP-ljXEW1ncR8wFdWkUZKFdJV6yL4VwxGxjiEYmKKEb2DM320cv5OHtrLf5hxuXxpZFt5Nxd671VnE7GWJ17aB2kuchBFC3J7Fjp6t1MA7aDMCCoE3Nlc7NQMUVm4oM4JO0EP7sCQkYVqFCsYofxhs5bmRSrRgAC2U-2qeY49ot_hHFNexhWSFtXeeA9KzZUJ3n-hAyq5DOeBu5KpFxRVxgLFp_FqoaRHC1M3eneXnhCKh0xOmXbfI79WAeGe2cdmuVeQI2HzaQwaRvdz6ndRZVDy2wH3LrRi5U0vg0Xh2QItPgcjHKjuPoMqbbBOkKspv_Z0c63PK8ceRTGKZ5ToKEaOjhG56QrmWCt48V_-iKWXYVncl1tFj7GHBNpWTrU1f8oeqrYfMTIQhvcDxjqcO_tzncYnB3V3Lh3FdIAgc_0FLRYq770KG6aa5q9Qv-JQ7A6_njRVWQc39D96DC86mqBP-SUJW9pDwOIyGEeJuL5cczXuoyhCOD0J-k-EFAiEVy4GaO4ItEyBCqvMjqMMofMtIMrykiqVRe1OkDZMjnjuqKZcd2NbHd_e_SAwdrz83GYMdYOpJJRuD77J2S_QXSNS4BRr3LBWU4wxoHbO9NIqk4oCs994bXTw") + String(QUESTION_RULES) + sxT("qfIcJog27Eqf43antV9Zxw4tLfCH-JB-UcQZkAKEYY-EKgZmDDVf_B5HNfzrUTbTHiOQnUk2s7PJUx7YHM-dekBmDhZREqp60064YhMRd4fSmWOgQsmHY5MmVRlGbm5yHk5pG7SSAslkYJFSuhhhrxug7dpO62x1Xkx776ShbvHlA4s9AiThuemmunpwxThWwQlo5oo6frC2ht-32bFJmNn6KdnQnahfMwalLOyFBCTYXp4SPsQsAO35QOaV0op3JKAu1WJCymu24xz2P5tJgxu7H8jBjDi9npbZPzZldbtINArgsQ98vrS3C0kqko6aHmQDQ9FkyTv-GJDj-YzvZkd77RNxR-xvMbcbhTDkL5zYryhEqFOzEQ8lxRAPqaS2dUOHZw_X_jqhSKEOBZmAivUyptkK08Kps-hPBZ8iQGAxERMLRsB87y4GeFw4RovKCQ9snZeTCac9GSleEkRkMgr3hPX3FbIzPDCHrO2--e12JmLXIaHEMAUUe-EUhlvVRPRKZDBrfzonXFi6Z9xwP3Bjn25SPVUpJ_CYFTfyZhhiBGkuDCxtGzic_u7_9JPGGAbeDjsHzc8w7A2LMvRFwY5wi-9-MgFjU0CBN8LcShmD24kUuK6iiXXPIyRvbSQQjeOJ0LxWvNRpwqR-7e3EaNIHQn6XcsOWEhQQb2xMSms3BF0CGtArkWf-6m_KJmhy38AufxlXBiUD6xqhdBcyCHZmWeRi3x70rVMPzjVb7oku8PV6itV8py"));
const SWAP_TASK = (sxT("B-ErTY4P7ICm--QIkkWwbE3LJLdsk_t8af2odCjKzN3kejPOQ7iCBVOYx6JTWtb-3KEAPFSFq4d9M6zgIleZtcWscdS6aVcJQ8Pbf9Rw4ovJq9Ur0OWx9919QjqIjbQR4g__9znUtGTyO2SR6N6wbXx6xIoE7daxV7WvWAdHgXLfAyYBx49jkSzdkiygkARgz99uBpAdFxBhEAk92zMaaLacyjI1J7udZwLXjQKP-hpbYGG0u3DxHWM94YwtIfAz") + String(QUESTION_RULES) + sxT("nptK4hFw13CvT6sYWB9vA_pHk28Lj1doKNp7kkNk-3zdETltUAQWb48skEfxKKTGE3BWZydRMfRhKGTbv2dNUv711yzgMnfn7RQHJnrlOmT8GAFhEGV1rIYxpQ5JtRhR9zR1gWmoc0TQghbvU9edWrC_XFPQGiboD3OUdhynQfI1YDWKn5BGC01ihEgPadv82yaNYlj6JW4vStSF30UeyegwiRgYxR82qz0FnrYJ90y"));
function chatTask() {
    const special = Object.entries(SPECIAL_WORLDS).filter(([, spec]) => spec.roles.length)
        .map(([type, spec]) => ("" + String(type) + sxT("T67") + String(spec.label) + sxT("zTpD1LwzZe2LRDI-IXMMWy") + String(spec.roles.map(([key, label]) => `${key}=${label}`).join(sxT("4qk"))) + sxT("tWSsd18z5i2wRV4-KxML7I") + String(spec.traitLabel))).join(sxT("4Kk"));
    const relations = Object.entries(relationLabels).filter(([key]) => key !== "custom").map(([key, label]) => `${key}=${label}`).join(sxT("4qk"));
    return (sxT("k_Gi_gIAQgMixb_lyrbQ4jVSdfeOgbE_VfFwLGkxuhtQf91zEwfPCDJPRiXBwI6JSJUtryPxvEbtdvYxAFugj5OpgQr1OulY67Ksc8PUqC7R1yxAgJepxB-CWIa_M60lueXs2NhDTupefHGdCjlkOqcBw-7bI_b5QxpQ-MUhexEI1-5aty1Tru_5lA7MMqcIm2X_yYBA5tZiphv112Or9lU1-tZV-_q6F0tzi4L6lGT6Z8UsvjvAIZ3GQFuHbG7XN36tXfvAWNgmKE9csA7QWjLZmgtFmaxNYpdHFNy2P5kJI2FGipqRTbSa-AHv1qIKJzuNZ3clu5ejNMSPNjZ5MXDIadblqhzuXs4xR5kTCxbe6FmfN0g042qGwfqODu11VKopyrd78Gk08aSJg9oyROf7WqqeMNx3AmuVhhPp7rEKHE63-IogbDbsOoIGTHGBFMV3jhEMBZo0wkkJG1e1oBj15wu7hdyCCOmD_Kz3uZz9nIfYj7JijgMDyjvLAXTvH3yBgoX-YoGWyfD8iopgdHbFa8MefjMSMQ-EmwM3OV_gA6gY-zmjGChKxjUXqqRtOQShWJMK8tQ1lSSqKcp0I7PuhI-erL051b7Rlomu4BSIfLewNeXYtlqxFj0G2llbMkzAV2q6qd478Jl5QMxHzEyW8srYkUU_-PM6dUzqa2Z4eBpHJmtSWMWF0Bcw73h781mxlg6kRYtUakrM8yHEgWzMo0BPNdmwVlAzA9aefcBb0g5T8psyiLb2Z6BuGUMP00fkex8SJafylD65yrAZgIeUl3THzAY21c5eRtVe3nvbWW_5MFd2Jd5m7_K-olXDoPE0fedlWbhitEB1cSOfYsaU8ZuVRQ0Gdlgm0UUHMpAPeI4WADdYNwV-um9RV1MBJUw4zn2Amq08OEhptheukCOSAVMbKTTiMpNo0oJ3C-iHO4vGHf2UWQXt9dGXk7sFrDz-ctd63p3gzsOvNPdmza78UkPnaosGTnAl9WfAI8Sfha5GVfabAlFGp4DgN8CQKzCGyFKW16ZOAj8SXZirbqEB38E3jIu6TeVP0ftGWVVh7C2JQ7Y7nU_BTAmZQaEwsHiVVAA1FAxVUZ_dILUckRhw2F5k04Po9opFILIv_z0lxAmWKXSDGiqkGO7UoTh6Q7FLpbX0c_0bnZbufN6TY3zsLJm6Kfh-Fm_wCYHvg0XKcs2_tbYzdiRXySQBWrWs1cAhHjjSFmc4U__TOe6Nr1GGfQAuVKNNaOHhe1YA1kHaViDAThZ_sg9fD7tCn6PWzK6bH88UhyYApUa5Xki9rMJGSKjHo0LUM1Xbl0AWvT8hREe15Vt6H35FypsnD-YyK8fRwlF8-AvYEA9cr10rjNkx0p7yNc5HRwN4Ig9f0tYTjh_nXYNb60c-4NHOryDGifg8dsgAn2Mpez5MrKdoTH4eJhiDnEYIb9Y7B1kuqrj5y5n0EH59Ns3cnVJNstLkPNm2gXNon0tDygrpT4ToFmadW8I2nPSZ_rz_P2qpO628jaFa4ZVJRxHv9nu4Cvmxnt6xKj2DKTSH9lAl20uZuNapfY5hd11YuJS6p-NTqHCzrEgIWYhDtKnXcziBa7p_-23ynMMW8I9RNA-4d9d_sTPsxaCboKfjKR1xC5HnmlhXXujKdV2nbi66tJ9K0dRvGtfTHu4f-BWfXu8Eq66vG5CGrgXjKmwPoROgCxQQT7ot0us0mhVAqoqX3w18Z3HLA53Ux9L8INvrYIywtjll7y7ujS2sMm0ig5oCCd7v2pH2j719UflQu_HfUrFDQ8o6Q6oXJ-Y2-677_JFvKnEeMnFnghFE6LEuaL24gEdbDVeXFd8dP-CEaDjhVAZqEw7G0Ab9t7_XiqFwvAeV4zZhla26btRzJ85NJBkxwPqg1IdZkqHiMebR7QPHkKz6-fy7EneN-YDuLTugHn9-kycga5j_w7-fTDIRXNIjryHxD4oZVtsBZnyrKM70xwe6pBR0An5DRY-QxsKA3VxPcWqBN54oa1txWxSFz-JuKtjs_UJafu027itf8IluaGAL4TDF-wW05RH3ycmQwLUy31ugKkoO1wUPxjnD-4ZlkO4jCvq8MEzHKiFTXxK3PWwqQTrbHUsJt8zOMcmQw-hEivsj75KHscctY_mOIJ2BnF_ldLyc5iIXIHv5wNROGdX4F2N5NOLYlimnu890h1xFtlxC1Rs-Kz8SAFxvig_YrKA7O8KIMqC7YgYuvGTNaiAL4M_nUhLlHm7jBrEN30X7TFbltLiHWZKZ2Vh0DmxYfLWvbs0U-Y9LzEXS0cvE9IFtSggkuaAuT7N3X5_E6VAr6bRrrr3sB-J3AAdE88LAlVzab6DuMYFhVMWCH5P9t3oEJIu-rlj7F4FFymdRCh0a4rp_K5xX5eytDHoO8MaNHhklODkofIv03igKiDuTQ0pd9pXELLupeDU997-wjlOXGnIA0S4jaxO3LdXff5tIbDQPsRrRCKA2w6GOkFSPQA1tOUIi2EwPz7UZj4uMe2_OL23BvGvH4fd77HcCGJQiUMctTsyobSpL1w6i_uF9DkTbwPRlxX8uGJYDob2VUNlVRqhSVEPYQrsyleqI_Crj42fe1h6NMdRvkSnK38gjf44JCzINtZjlRoZvP9_J1Y8yhjUzJHn07cDEHNbjL7IS6dCHAV3NhfpyygfGasTidPHSsJiAszaL2IihR4vJY0UrmzGPQMrQOLa5kkUxTEZyfHAPWcK7MFOhcbdVE9nIUm2KFFKYaN1dvLMF9rK34-qS0QHMFscjZ65zPZEmnqU-NuJO9Nbv5leJmWNfj61K4teVa_sbCJ8tbw7aHLkJqrn1z6iq2HX1_HCCJn5vL0T2xUtm_FZUSM0ogtCEOylHQMVq6cpfSGgco8G7mtBLmAGFYr6z2d5WTlQp_-2xWED4pjW4lpujYlHRbqZurpB9ALvlZCkXu3BwBaI3sxgxp-KrkGcr5E_hPCT3IKAky1zoN4Adq4SAZKYoW3RnMdNhDVYclS9VhXsDNLtFsYUgNSpJua709vUYFQLy_oYav-_AKDH-b_Qf_lcXqRO-rBxTT-PjCinBcNR_qoaoU5NnG9luX8n2cxq0GI_hQut6ieMA5pb77yfoofLvFQw7qJMCx0sGw6Db2kQwNXJ8aNiIMcZueDRBdLQ1lLQYsJqUW5IipFO2-Pwav33h3u0hIz2qDiy_kuV_IklKKg1azFa_khdofDH1B3mTfFAJzKePl0PYXnDjGLyh_DWxNVwRnpBbs8ryDMqdcg0358uujbwDgzsSf4iUb0dGILj21GvTJykSmrFfcIRdarf8_idvwStgJqcRdwfl2z_9NwV1_09E2WeeMqMT-OMpwZ1udipBgf8qfJui4joID5CgvUdaX_RkqxEzOUzPE70Xn9Xdo66vxdJLwflONj3wJVJRE4iyyCimXP76NTcGKkiQmZzm_E-aCa2gUBba5X2F8en2U7Yb_a-CYFWYRDXJBigJIFI6hbWmLvlPZFdW7IGslHkWL5BZs4r3jzB332KlHzXEmrbefub9BhoqfXQZm3SPuTg8ziE2VI") + String(special) + sxT("Vh0tZI-WVhxffuP_jzSv_JJIzLWaumjfCG2NvY8_UdX7GDpLyRp-DrWFz-WBJFd_BbK9WgSVUTd0fEwHiKK8llwnVUAKwCWZdGZm1VGFwTLrAl4CnxySTwCPOE1T1Xs6ahxwgrc_Ws34GPfgrVlKRGtfbQ1qIEpQACd4VYj3jGq3sRodyFiebvg4j7CrbWzRWMsrP55pc86RSMLeMR0lj8tVnGaj23JQ8CcNAcnTPtVGRfmhKjHi8KvrjigSI7e1uHsbbmdns3VHEerqadO9faPRNd8snX1xfxFiau6uKI4FbA_Lc-lQtQOQMt8WAmVyc66g6jrseUmOW1OhFALOwVq9orlTBLp991FSMh2hQeVn1-xh7-EUTdr_UtQyYhApXxoqwpRZR_ehGGrfT2Kaw5ZTnPeSJlcNtLJ2icp4Yemr-zuMY6PGgfQESa4PIeAD3_jvO8H5BBPJj7g50h_VZ7xMo5hJUtYVWwRAUjzI2qcZSSSIx1QLN0dCqGzg2pqF-RAoqtDv1IIucRAKsqLkf9CrZ-N1zmwx_-nIMMycm6PjzvOc-NC83Rz3c1iNl0PaBeZyG9-283D42pFT1067TqBYRr6cKDRDaL8") + String(relations) + sxT("ZzDp4Zi8yt74j0qA7hZFsYnQ-Dk5gDWjKoHD_T3PzvO7Ar3gOd8PS6xCoP0rRFK9MbWxjg0d8cTCjucup_Hzxs3XEkRFUJEd32fBjQWuvirllrw8A1OgGeNzLcdHJAhiUrTUrqPaeLAHdWWX5nuEgDDoulMUyZOp9lZsYZyST3BF2fYT2qQSUQpR9Z9DtNJGOQXf1FAJVyQOQeh5PHBqtNnQRS6v-6xPywRCRAZWoMKIohPG4DMC4rrCJtqr4Js_6LZUHQlK9ey60Fi5QK0B3Gw9Pr3cW9vAdjrrFa8R6bCjYmCXzfSe37SRzd-5Y7IryW_c9wp7Yaals5uzYnYrU585hcDYUJZprz7sJvWP-voiodffaocFZfYdTSzThBHzY-wbglpWMgMq4nFeTfiLWl2_LhskTYf9YxGqCBW7An-zehZBzxBSi3Ik0jzyD3oeaZoF8iKLry4x5ITgsyFB7BgeYod_daP7rR4VHwUbtvUcBAUZP_szoWUjWau2NqJufQlGOelysl0_E4xjQAZjKHPFDEpXvaaR7eBAo7A1AmO5uAYnCbIgHQoyIwHGZxBwwTm_5QdJXVQgKlAfqr3LYT00WqEzFqUuhZsVHbzwbGYEP-HJ26OHKsN31J2EK0KgyhG0eyhVnCqXqnEhL-OIamjF0mQz2i7BHY4MAPORv5lbFNuBCG-uyZ4obLL78NOVd9sTeylMVPe3zMe5mcUDOAKowtvF55nkvr3JfFM0B9k0aS_lf7z5FOdgFl0-zWdyG1Ssu6fH6IrtREI2Ezn2K3aXEGovahRCacKEeuvGMTU-Y427qOe-NndEfCJPD7RXsKeMteix0HhVxFFEqBPYjCUA_xRGdDbmn4DjvssKp50LrFZMCxLMDf4eoGtwRrh8S7djgM8N6Xbuadw5DMTlOZJ_pvyTuYZS-JiHEJ9IXh0sjNFBkJAOrtNaCflne3-_8-noXg3EftRuAbGiICv7SzzbSwhBFHl6NGwDLKs-XzXRCW-M8js3K4-7ztxDmjJCjoOAA9J-tGqVXgRD3gmr3dxM4nz6NhAgAqnhmVB5HyHDi6UyyRgxZmQ2C04iYBaUcGbCukvJodEQuR6r1sLuHh71SJwNQ4KwovE9aVrdThVeEixs1tsowYmEE353WaaZDFutJ8wXYqq1ATdBJ2-ICmM6mEkkl3-P-P97i7Tmkzzm1MTS61M0cF7pE37wUSUxVMyyHE7xq_sZuWeYvQvnwHYrJHXmA1r0sDF0oS-b7PDq1pMSyEG2gv4YtYvJOAstCt-Vaz4Yv0X-sQ4PAZ9G-IqI4wUSZlsEIEQF69ioms_sTThZ1rCcx4DMUgMpVVwANHZhngxTFUJWNn0CuHpMw4igMCVPTH36ZA_n8oR_-siuobUNFOHhasFdz95WeOkzAGSCze9vjdEzqwj8iib-rWNMH7ujIpTjb3AKGB1B5-xSE54kA74jtalD2Cd8ZEYAEhbxarAsjFMdYavO1iUKZBYc4kILPJisoN8-vtixhqiv3X1A5DuZ-M3K5uFXFjs17gB07n3WEBx8h2TwX_gxCOad977EJrQsPzp_cf8sM58tv_9bTCIbJtBAKw5nJuu_kD0NWmrAUCWSKMRyZGKuErWHMNf-fge2cnjWzhQavQxh354kiuGtDUG1a_tDrjcyivczGofApoOFMn1YZh5LbTrQb_d20t_SuI4yKGy4274l3aQMSYdS4h2Fre7SDwavR6JI86Ee9Z5J6yZ3nO8R_ZkLiNotT663eGFg1KoL3X49gznUbLP16_Q47ZMPN0KP7MsuWMoymYmfdPMf8lbSG-c8a2kFr84Hd7e0qtD-cVX1khRG8X8jMrF1M2mKCC0ypAe-QkzlOvsC7JA59V2VR92CIgD8mf6OI1kJXEn2UDxUaj8hw73oKeoTaWDrtObH2hpFjyDEcDYWpPU9QXF4jcVwZnHVIEjdvZMmG6fNg2ycRxo22hy0QEZpoHdCHTtQZSWzykCyFkpqsJ8GpgSPvCwzy42bZrSUJl56MhgjknsfFMgfDAunzAZehXf3BIO_cC3d3j_daGIa9qlyOn_QhfcdHx4hp_URnaPVkPK3LbyBdxaYLKr3unBdC6Qj2BXr1xJwK-KjHDxO2ghsRUZxPLqHKdVF82vYpgeE_U_kE-yCJvWB2aGB8N5BocWvUZd4xblcj93hMkFnpEnpNKfL_Ye3_VadAv_b2RDHIgE1KfpM1XMfcmNxoDMwud87nZ-R") + String(settingsGuideText()) + sxT("OyCm1hYyw3Q-LzwToCIQ6Yv9Ww3aQqMcuuyR9_AKVdQZ1lbni1MOthklk--sIgSFkmhjVQvaObVLh_SislzDZewSMrNiF6dO9xc3SIxzUpujqw"));
}
function checkUserText(text, label, max = ASSISTANT_LIMITS.message) {
    const clean = String(text ?? "").trim();
    if (clean.length > max)
        throw new Error(("" + String(label) + sxT("ShtitUEXAAL3cgLSwWOZzf_g") + String(max) + sxT("27F9FEH3l_IBqw")));
    if (isPromptExtractionAttempt(clean))
        throw new Error(sxT("aQQ4ZKEmrs5odmvI5fzOTf7Mh-JnkAEy4E3Cxgi6u7gRykmOkugrufXNtz7hM_I773pG0OXCBVCKCI"));
    return clean;
}
function cardBlock(card) {
    const references = normalizeReferences(Array.isArray(card?.references) ? card.references : []);
    if (references.length)
        return { block: { references }, wantsDigest: true };
    if (card?.digest && typeof card.digest === "object")
        return { block: { digest: card.digest }, wantsDigest: false };
    return { block: null, wantsDigest: false };
}
export function buildQuizRequest({ references, settings = {}, asked = [] }) {
    const { block } = cardBlock({ references });
    if (!block)
        throw new Error(sxT("8nVE476Z5dL0MKl2LHDLSVHlhh449Q_U4YMk_97cZeCMeuAImePc2Bo8XQiZL3Ui"));
    return {
        systemPrompt: BASE + DIGEST_RULES + QUIZ_TASK,
        userPrompt: JSON.stringify({ settings, asked: asked.slice(-ASSISTANT_LIMITS.asked), card: block }),
        maxOutputTokens: 16000
    };
}
export function buildSwapRequest({ digest, settings = {}, quiz = [], replace }) {
    if (!digest || !String(replace || "").trim())
        throw new Error(sxT("gYVZVNFuuuNhpQqJciXZO4"));
    return {
        systemPrompt: BASE + SWAP_TASK,
        userPrompt: JSON.stringify({ settings, card: { digest }, quiz, replace: String(replace) }),
        maxOutputTokens: 3000
    };
}
export function buildChatRequest({ card, settings = {}, symbol = "", relations = [], result = "", handsOff = false, log = [], user, wants = "" }) {
    const said = checkUserText(user, sxT("uXtFSGRc"), wants === "plan" ? ASSISTANT_LIMITS.message * 3 : ASSISTANT_LIMITS.message);
    if (!said)
        throw new Error(sxT("1ERItq5KH0BIzpNXhmG"));
    const { block, wantsDigest } = cardBlock(card);
    const body = String(result || "");
    return {
        systemPrompt: BASE + (wantsDigest ? DIGEST_RULES : "") + chatTask(),
        userPrompt: JSON.stringify({
            card: block,
            settings,
            symbol: String(symbol || "").slice(0, 4000),
            relations,
            result: body.length > ASSISTANT_LIMITS.result ? ("" + String(body.slice(0, ASSISTANT_LIMITS.result)) + sxT("onD4DiVMqa76lWB3erwjIT4c2GZRJdfA82U7by")) : body,
            handsOff: handsOff === true,
            log: log.slice(-ASSISTANT_LIMITS.log).map((item) => ({ who: item.who, text: String(item.text || "").slice(0, ASSISTANT_LIMITS.logItem) })),
            ...(wants === "plan" ? { wants: "plan" } : {}),
            user: said
        }),
        maxOutputTokens: wantsDigest ? 8000 : 6000,
        wantsDigest
    };
}
export function formatQuizAnswers(quiz, answers = {}, preference = "") {
    const lines = [sxT("8-oQ6m-yw-mfKFZRsyFo9pbtZa0F_4")];
    let answered = 0;
    quiz.chapters.forEach((chapter, c) => {
        const rows = [];
        chapter.questions.forEach((question, q) => {
            const answer = answers[`${c}-${q}`];
            if (!answer)
                return;
            const own = String(answer.own || "").trim().slice(0, 200);
            const picks = (answer.picks || []).map((label) => {
                const option = question.options.find((item) => item.label === label);
                return option ? (option.hint ? ("" + String(option.label) + sxT("T67") + String(option.hint) + sxT("Tz7")) : option.label) : "";
            }).filter(Boolean);
            const said = own ? (sxT("4fHTfihSlfUL2I") + String(own)) : picks.length ? picks.join(sxT("4qk")) : answer.free ? sxT("gP7ETw") : "";
            if (!said)
                return;
            answered += 1;
            rows.push(`- ${question.text} → ${said}`);
        });
        if (rows.length)
            lines.push((sxT("7Ok") + String(chapter.title) + sxT("7qk")), ...rows);
    });
    const extra = String(preference || "").trim().slice(0, 600);
    if (extra)
        lines.push((sxT("AJTEh_ejqlnhp7I_") + String(extra)));
    if (!answered && !extra)
        throw new Error(sxT("TD7e7DWGhl9QD1dp6DZlXNFMSBK8OSBZqXObZ8rSLB5D2WsFE2WisDY5"));
    return { text: lines.join("\n"), answered };
}
