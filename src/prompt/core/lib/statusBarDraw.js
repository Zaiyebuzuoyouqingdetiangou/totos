import { sxT } from "../../../textTable.js?v=0.24.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.24.1";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.24.1";
import { STATUS_LIMITS } from "./statusBar.js?v=0.24.1";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 12000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("nRdoVy6HP8qV7WhFmtUllsftYu23-ERugkL5QMvcmqOgbpv88rNWaOFdMcScaDs6vc8DV6quLqaKtkknP46_Vi7WluuzYDkORUwqJQQ6WRCTKQuU4OWP7inuqhBrAKRfemnFIK2u3Xmzz6ko09UKEQGjpT6v-fUlAay1oGquKtpgU5talGYg8yv0J7bFCZ4jcLf_iFh6tRFywIzIXTX4hF4-brlqBBXznJD21FffOYYhCRg4x2hKfBVDX0s5Sv4Ysu4K1Vp92pfCtKEOioDOwUVeKvjMpgfiGu6Y-anVDGZGwqjcy12lQedgUjTjL--0YtEqDv7VJOQFNoIOflIJJd8lZegeP3wcBDjgQ0e6r6eEw0MOb-5XmWfmOjsdYEE65hWea51HFlo0H8wcvvzdRsniRoFaYMHYeUlh2HU-2CIKy0fhzfJtw_qV_Ysu8hEzCqCkcr-HIJ8wgwuJqb9IyTjNiE0PmvSJKzoEEkUQI0VTEcIKnDw1NZfRPmPse0DtPkCi90Q241l34MzKJA2li1HfHo2j9GZy6z5nLOf3O6ltbu2nr461ErGMW_YdOzzBtkAVqS9oGFVAt5ByTa6P2xlSUnyHrR5lGPmY_Fxuur7wQ9zWwalzueMjyYJ3iacSj83iOFLg2i_7QeiaqrXi5zC-UEBFW5-WWiZbG_WWbmCE8fUCWQNx9g3rtbYv3q34lKh8yDpb2UhY3e-r1BpcIBVfYuGb0sSdYBuciwRdIRB8faxezvA5CrORD73D5FH-ox-1Rb3WkIjdPBhR2fDyVtx0XxXgaJYXrXoMQGX-vAzxCq9j4PKUC40y86tXT-Llzf9t5Lo33czDNRkgRwJD5b_Snz1FX_vDD9wircqmqV8KJ-Dc0s0HBF7aLATLjD7uRrNtrysnlXAfsHbC--kM7ShH7ftzeOeP_OSv7GRN2lOxyutFBahg5CgNUgxQYNPXlRRzXr4yC9q2KvlhMvlYTP6uN5LaHj_UAORFOziYEfKvpIpkziY0Em7n_CN4HkS2oxK_sRXLKFPEJtmI-1lO-tStoIc06YDz4hDHNnTgUP8ZrWp_zMhbYYzOjbEmlDGt05XcUKNMLEi_6Cdw11cMgtiLAl9Z7gDtxIP08RmGkTQTHxq8NiauaX74nB1k3RzsGUqTIF9Tb4xFoABk5wugb1uJawcAHhIg3pyvmJD90hYdwxV7mrBUuy9PfeBRz3_CL2bS_l9m2Rz205UgcCW7vI0hyznsArsHlBicDmA-1uEXk9mUBFq_yEAzLwI0CyJzKe7id8xUwtwAqVlU885NJ_SOW1xNmgp72qhiaXfknydRXjCwwtz2vv9gvWACTZ-AXCEmoEgpKCAx_E6_35dvhPxifIOGeDA8CWaxuR8VLKTB7MIrfZrcFmhwhgK9U1wKSvDex-nvXQXKv1CNrcVISleNADgDCexx_fsCaslHvyk6ZR0Tanw7GN5alHNWMB2P6yp5eVhRjXRfGC6N-u_9nBxhEoNRsO5TAAjvrxKwk08X1beahMYMRfLLaqdfgd8FofQFVgvB8lwKOKin7hmBV7sovZaCOXAV_pYI1fNjWEkFOwwfdIMKUFkGwxxz6an6sQEexc_4j1U5XAUvMdJOxj8DHd85KM9d9TfbqPwIQhP_qHr1LKJ9E3HBfTbnUgICqk26Q-Wb_uJ5B_d7HAQ1ZUlaqhaIMDple1C1XA0AL-o44kY8doVndSrWHPr3PDcBrVerwjMSC36WZL0rZVjdKRIWvjh2auWuUL_uC9PptjogHs0Mf3o3pki8w0a7bx5aTqHK9yvj24EeLclzxZ_kUE1drb9m7XRqAIFLqRcSm7vwsBYMd3C9qEFM4zHlqutswm6eVJaicvhXQZxlWBm8REX8zS-lzFs8qFLIC3qrJKdqYdM_zw3D4P6wdIVmSLzjRsGw3gGAEf4n5zQvMZsjwML5B-BqfNgm6_3ObGV8osYGwAwkBQAy-EXCCkRpZffcypB1VfMdSrp4A69940LShKd1ly2eNCIL9AVnLFd2K2JiZYexUbWHpQxmumc6yYbZpQ-SBp_behi-8jCgY4BFLlwBrJ7bxJ1I_VbcNpZIw8R9SPMbh6RenwMnwEQPXroi6_DwY4Zk6wN87JYFtTbsChAKHCGxFy1-SAtGfw4Rm7Sob742exLEBvncERrbqDd48TFGPqLetrLLPE0YG7YI8XLtBfPS5UBUupueURSAiY0ia8IBnrM3HXLDfQcFFdHjKAnLKgzzEITOtTVXpgzszGrlOyoSAOnmoJ_IqG76mU0LzR9u7xagUD0evelwRHNna79MT3nuTztcTD5gmerKTsUdBFxY8p_QU0ccTJspimHAFURgTnNQ0ptOPwipX4pizDAEJmas2ktdPYizbKEFuqVqS3xcnExdvkIRuit-Kmbeed10a6qyRkUwumbGG1sG79uq2JuoQPt5vTDorm_W3Vy5vv8d4zukdiaFOGhlLA9H1tpTsSO3Qg8A12pGF56llVmcxj3F6PcaeocIjUuB2wEJVps6xtJoDak6Xk_sq3y1zyBPsW20cMkyOkblUtHq-3A8nXYbJVuHXApIKINA9XKxAIWSK0JLkFpt3HpTGtRR6igVClmALa0GbnNeLIJ5LwgyhbLy2HCNe8FAaP1lF-JtHqQ07YRUuYf4Cv9MbsrookFPq04Ofd-V6axLezVsOVOa1l62kgtpuqxKlao6JlfhkbmzITYFcgXeR92CmKIrUp4kwMUbqgkr1wP2pn-bAcCAvj68L2hbuSAcbbCfP_RudXuG-om3Z8ILrk2doyluxtYoGPn9vemz_rbQlgZaYOS1PbAJC8omNSjiTp4KcrYMvcDm4qBUkjaqAmOtroG0gaE5-f09OAJ3ZsCwRKMzjQdl3u_XYoby5Gc7llWsYlVMGXEz0gN_b4ZK8r2aeEIAdfX6cCFU5kECkf2UzirxH4vWqoDzgHKeU-8cUBLO2NFKXhwkY-v5nAOyZRvt_dSBYJStTHJht22CoC4-wFX6w3z1-sC2VrtD6nWCavF8Rn6oXTIqzjACYEq0FfCYgYmSz5gOcfNGjzmxQHHvqtxQacxOMiSROKlx2LxzX8c-dpJ6krEKeStRlBxbX-sOWfPrKqmnrZegkMtnJ4KiSNlKTiEJujPbN7y892DEn9q6F1b_yOv1VWEGN3wFjoDk5f4MoGn-b3z9ziDTZGOxySAw9WAeMwXTv3IMAfP0noDesPDzTDBSD6VEhmY2PMnFkD0TH-wV0Y2gH-_bodXCHSUkUrEItFrvtP8pZ7WrZJKA4PMnwu6RBlnpJlKXz9cUf8fDZdFifqinpSVeZZC9NTrCUTZOoNM-6TYrYG_QWpHg7berLsFFwrC_Mf5TtJ_HQSRDBIz_5Y8t05pcpakKOyEfrhdjIrjbOtDo1XmD73rkScUVde0X14YC7c5KGMQpAwlIFcdTSSjbsqLpZhc9Fb1VWr05S5UUFlQ0SqiolPTA2QcHbdJMrcrYE1OSRjqPeglHSUvzwNFt-ZB-tWzejYOT8qWNuKP7KvA-CTUT1Y1vI9zskzM_SthKpow8uB1BpzpiQzSL8t8wjTHvaOVbwkVA6i8z7n9nZEwivHaPnKx-jE6kWmmPorLrqyZ00mhmc_USy_9ZVIBApL-WrS65mZSg9VHOME_TE5djrrfNUb8H8h0I4FCSm2XSEsjQwdnKPL4-nxeSKRWsAiRcCRnHb-dbVVusPD8rfY16maALBrw46QgY2YaDAp-ZTzjKwnfEg6BgUsfnP_9W3s8N18Jv5K15QTlreV-s1UX4dadclm7F3P68f62XE9CtWI81jXtMwaXa86-tRFSdLxVlyS8kV5tdmCcj5Z-UEJmkInKoXR5jBvWl-Q2DddzeXm40fArrtLqNoKrI2JGXicXvT1H-SLl-6KrUy0BF4H9aEwikEvhbbopDclak735nW0JUDxxSDAKHEs-6NNuCw2it6XnKPrUk7iMNB2EPWJqRcaKNg2lrojUwzYUwaLROesrYVQDRtrUJ6PuHx6_tZaQexo87kV-UaNMOrzfew3Yj2fYcaVwRcY1ufOBP8PIII2c7a8dJHLSxb8IlZO3qBR6TcOI7J8UwvPo_HDrTdhqkG0k6kway3kN8MbUdtVZ1YlJ8dH2FFayMyoyaS6KL4zm3IpF6n2maoB-D_0TpmnS49JJI8kZZdiMo4YqrFizivhjniWb9PL1d8Bc7JaWOHXJo17xufW8o15MftK6ZdbOKBFASxbeOPIHevhWbFLB_STFpQWNUBTlQ-VBeUkc0ADsRzLSMfP8xpucsTcECBocF5wkdfh1NfkPH_7j2erf-68k4_D0O3jTv33L8Id-8Cfy8F9wMQt6uAY1C5dWbLbacbNXOLyNTBDW3308IPqswqcUhpMIw19QyeoWcZHu5aN8X8U-NVjQ5702bxIPuFsrG5gYEYuPhxxQcE2E8tnwOGfMtH8UOaJEjSh1QSaxj_Xg8WROimIjv0xf6PlqrrSQJk-LaA3oOGSjF8F3X9BvzjbcgRXAOufmJ8cPwnW9nIwN4_rtlr0W1me1uz9MEdzgZQ8nJ2vsCpzz65pF9hDuWETTVkQO-BVvNPnhpWnJGjw91hQ-ybSOEcnOPj_lCUdOtrcDPrXjKb1mDXHbKIO0yc9Q3BmWqPy51xic-rGm-Q40OFq5JOyMqG9eeKIkN7Cu-H9ubFAfUeNFPSJ5DOdpgYrPUa92BKBdlrWrKJDLaRUQyF97Yas9R2diVF564BVxtkJ9liAVuXpvYXyx9L6qC72IngOwQQ8OpSD1a7VoZqxCgIvZZtWYrxbcyqY4yqyh0fQQWY4Jivs3tPn_9ROKKNwLZt3VqsoHDGlnd_skHGFTBxKi2OYd3y_QT0LnaY52WFI5TrMQFVIaRu0XBUJvbcQRvi-DNSdmCGK_lyjOuO4TgBJzM3FDkT5V7CVfaF6XgUksRRJ8llDm5Yg3A80hXsfY0c8og7mbs92rywb4gPHe71UAe6gc-NeUS3lV0Pq3BAthZMzKOV4Pk2VLl3IQiCoDOxpGEpuV_DXStqR-6cj2JWXdgmIwqYSThDe-RCRSe9hucD12uzI58v_ZLA6nNr0HTcPbqDZ4ASGH537sskOUDGwNZfi2RwWl199Q9QEwYC13N197NSUP24_kjEAOad8fgIioSFRqVR1Dn9yG-pEDSNfgTCfv7xOaKKWc7wFf3U_fQ-ZqYCQNt-syQsY0s6CiujnQwlWZih0SfZ6k6guDzGzkQz15x1xnz3ZY6HqxeqRpWFW7iwWZUDFXXRAyQQhZE-eoWNy78SiQbMotdnI6H0SjSc7N4FGrkY3c_NPpY-KwS0mBIYh3DCC-LSz6xErTemTqtzp5YvZM-YMjt6VrtA44HkQrCrHRvAryoGoyk4QFLT6Og28ipJw7_Zuh3G5VHlLJ5H9ToGlKn815utwvkhSzlFt2-GMEQ-7zWkM92EUrXy79mVPo9bd8HI0ZssnuXk6pP32U_kvGiMad0teWwQqAJlKWRrRdzJCWFpZbuRidjgxVaR_qWnZKTLyQOFVGL89WQboyvcnGze7Ox3eyLBZ6y8of4ITrD9XmY-XX4fBqdhbcVGMCX6F0HICueKeiJAyF5PJhOWSiPiw0EkGxHwGxmXbeJGoFWzxOHRCeIqU0j-Dbi9eGxbY351-FGKj7kzOKhrIqpOIfwnAVywVQkh2hVzlt9Q2QWe1BqGZoy5qS2CD3KfdQpn-rwVM62zQ6lEcDMnptvfppNylMs2hn9Yj1u6sWT7Zj_k2XGmsPeg--58A38WF7idbOTPaZrh8QeWdOwFgH10XSSruD2_AEuI6uTkYAslzyQRd39S6rvroutx5IaablUe_2XYQiM-W_heVT6kjaY7f0slUF9qX3Jsu4WuOUYYfl6bUEYm_RZ4iPLMcl-iyCUMpUKE-aZRidf9K1Q1pvmlodXdIyZBF7zFzwop0IGrGBkOyanWql6sD_3-9qXnT1n6oj_WUHWYYJ0L-XpmO3T7n8Kzh-Hj_efTnjQOX-47kegkJS94zXgAv9ckCCzQV9m6M6yof7x2oKFw6OzVkvWR9z8NQDBKcVXmIK3RuT_rEpa2PC90vFJV04pedH4LU9knw9kuzWmHM11X1Mb-HLTleky_nowk9q9VdpgWm9KvQr2uk7FmhiU-zFuQTuo2WE6wTttGdVgFCFO5YPzMFVWObvc4zklcSuXka3vRbDC0HKkHH218xKU_nE6K6S2j9GReAmShiEqUhuV51cbuh0sGkI70iRPqpbVM-kaRvg5M33ye1EHJ6HhpxMKH2_gY_fGGslYemjWrJzsV-Y5Ay3ja8u-qz8X2Q1DRAHbs8PzKxtd3Bg_JgmZE3q3SAemruUJHDyo2UA_aK8ODW8wWG4Qm1KyYUnCxPeT0UlwqMzt0H8Jcu7AN0DhjtwXNzP6WIFnYytHpEix04vNFfsNlamAJs_17BmD4brsWJtogb6UhFEaqXLbDVnRLTKbc8fEJFbGNG1D7I2JLzPwE-r2R2FkaE4nZii5XrnKllEEviDDwZrBANQNqnlpGmsiLqWnDjNGDCAevmMp9QvyvtL4hpR8svwayhNOaVYVh8Drjnwiz6rKwoiNUwPAZAMawIyLjfWRbtqSXmI7CVhGowBUSyePb3PEjB5dhBMaN7tA9mWrb5pvVysHk01Y9nOtyf6s6lXtFBaWw2NiLPirzRCD7XUlUGVoGVikofqZPoO-n_T4YEzAD1lbBgYbmXSVpK6ETaXimX5N-4eq5ufWjjIbn4WZtqrP3cE5KLh2gH-1fKKW95Nxj3uvXeXQ_vWzASA3kth5Vq2MDpLBteoIc8HwVxJ0_kkQ6KJde3-oAB9P_tqqdULhJjcFSIi-oRH300s_1Q7hN6sJ2tL1Dbh-yxOi5ckMiJJ4TSnJz7JvEYncEmX_uHXUGAMG0HK1bsGHML8") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
const SYSTEM = (sxT("ZQsifaniUFmP-40jwczISGzcND6QaKTohJdnLIfzVOm8_-J2P-Ix36rMVStMrfuMNWf3PjrlzBf_x5Xyncur6HmZy_fYnUVdlZwSHyrwt_i1NTsknDFWGTIHKoC0lZYw5FyhBwg7aavvuNuK8vj47Xisgffd9w3lZBEadDQgxjyZO6xCRz-Tg49CeeULQ99k5V-uK7UY6IjkoYf4PMTc-RODyp-JkZBej0BX7hY40_AgK01lZRYcxJaq2VT8wzr4p1VB4PH4dZjltv372jyAmUnWZH0IldNl7PApwRpXb3MxA14Xt2rl29mmD8w_0VvkRMhMUlSVx9cOJHeA6NLBYEctM9RAGr5Updr2ME6aOH6OdF2bNoK5EAzIiVd4z9HI7e7n4VRYl7hAcIgR5lYJoq7gVroW3DBwCd3fFp_uqmy_6dOc1m-aByqlQigQRfklGGpGY5cVkiddLM844bpJ9LQIdGJuTHe_x3JW27sT_4nQ6KiOif8IhEAey06bSdklw3Mi6zDkAtTG-ctszGyo7Ce7crD57QIu5mjB8oH6w9UYisLx8OT-iqs7dF1UsKbgpHB6DEYqNPJp7WAarbMosLd0TH4-9ZHdDS7nRYGU7MwahRnwl73_0DPp493TZDdBCliNAUCa56wZvgrSyCgirNh7m3sqPWFeiPz9rEG5pF_zBpruC2etfXXhQ0PEs90BtszWL6FCFprcFtfb_ppBuV6B8nIpmG_w4QxL-cK8KNwPZqX6h1G3OR3G-Oyn3rJad6qR8woLGdqIgoMUrT77cRsvGChfr1XKBQjNh6wBIv8LqQ82Cl-WlbKak8R2BDSRAM6g66C91LHewckeEuO9gtysLzbz2j2hZCYi0s_fxyqeIu1VjkgB6QyH7kkM3uatF8XQrs7NivKvHQCOIneSLkbRJWpB2H824_Wxgg_H2jx7YR1filfEgIzQ4zOVAQD2p_vThnITcKiHX6CXbfKrnCifMyvYkX7JeFjdFtDj-Kj9UQy6rSzUnJbBBGQ") + String(STATUS_DRAW_RULES) + sxT("5o-Kz5ZchaQtaHDJopQrQbAZXTFLC_n4TJS_F5yoENpm87fDDsHgI97rOCI5wCOvykt1U0b_5L5zf5VrshN6BwfV3PfJG4JQtJ-3REel4xd3UqBHzjzIvapiWQfzuMUnYPVoif71fSKdfvAOr5xVAambPHp6OoxExD5YecAe72dlD8vByaj4USgA"));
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
    let seen = false;
    out.full = out.full.replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), whole => (seen ? "" : ((seen = true), whole)));
    for (const key of ["strip", "item"])
        out[key] = out[key].replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), "");
    if (!seen)
        out.full = (sxT("d80A3_XFSS9LWVRjsuGTuVCZ6hJcbECRN1M65EMBX92eAAMEXr5bSuQAwjDbESyCzK7OsEq8IURacTv1OtVGII") + String(out.full));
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
    const over = Object.entries(STATUS_CAPS).filter(([key, cap]) => out[key].length > cap);
    if (over.length) {
        const said = over.map(([key, cap]) => ("" + String(PART_NAMES[key]) + sxT("BByBEVla") + String(out[key].length) + sxT("afTlhLGuUG-k1lYq") + String(cap) + sxT("v_cnTw"))).join(sxT("sF7"));
        throw rejected((sxT("ohblia2kMl39D3G_") + String(said) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key]) => ("<" + String(key) + "> " + String(out[key].length) + sxT("afTlhLkuCDlNyVYq") + String(STATUS_SIZES[key]) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    }
    if (!out.css)
        throw rejected(sxT("MJ3vcefDcHwOQmHT7JUad-aNLScc6FwtGuji1KGJwBBiuTkG"), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return out;
}
