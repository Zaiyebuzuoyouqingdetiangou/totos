import { sxT } from "../../../textTable.js?v=0.25.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.25.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.25.0";
import { STATUS_LIMITS } from "./statusBar.js?v=0.25.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("nv_IMY33EFotWiBtfsPAHYki713YxF55aThT7G5R0y7_wT2_v-8_W8FAMh6JE40XtI8ElvcS1O3Ybn6g8biwwBd7myo3NZ4w30BL2IXSbQiwQ7AyaSItO5F5fIK_P4vka3MZxy1E3DgkWSPBsFY7tvyjnq7OeeK8PsCDlZviSGN774f8_JsxM_IulR-WAf8BHlpHkTQmXtR2J6LLzq5DVyUhNgi2O2xugLeN1iIddjlKAaOxUPk9I5ibqtc3FvwJp5rgxfHmwEWRbGUDvrNMh5rHQQzRP7Ovc-_0OXoCR_f4ZprSNi0zrXgLysIMC4BrW3Vxy-ZYONLrZYk7gEw9DrFD_-xfpuRkUqbhmfQ0quo-KL-pgMPc3O5K7KBesPuMLV270CF6DHs2CSZP7wY8B5gNg-oHC0ajgw6WUrYqxFcXOdkkC7ZRl6GJOmCNFaMXSpJXRDWCbvfE_TUEvFgs5xbvRHrrC1NnOTyPssFocV-TknG6k53lhnZ4RAgBnJH4BgjrHaqMUxQZFTjk-ntnUtp90C83fgOnPKa5khYQ5GYgFiq_VgZjnlUDba7CoCbfFVq9q-Eq8-vi70-sTbE_lR6V712fehfmxwbaxi8D7GhEIrFO1fxzvWzvT3OHrWuimE0dI8QENQc_bpBjdY_e0DMS0LNgNk02lxXhAwGYtIILTdMxCHwZHmfR5vAP495RxvbkkuR_OSAYd5EJAL4jS14joSL6Vm3qz5XQqOLZ-q6qS7URxcifXEVpawXi6f-Jjppz6vUKffoPoA8bQhnayOtjYgTg1MYNE6fCDezh5-i9y0BbR7eqzpkv0-NuW8zLhmtSSsL4FdtsDQ0MwY8BAk-axVhexOsx15nMlW8uF6e1EAFay8Ri6lMHa6FqW84J7HKgR1nlRzeqzAikDuvU7hfzUaDtVtMYL7CovXqo83jTsM_Mdpf9viGZLdHctHriqpJoIqupsFe9PIVGvBsUyWsMBJx1VI5WGg_2mw9qJ0I6vyXNDrUquStRpLbOxmKQ5MzEnYIqpjYnVzBzMs5neFj4GX51wBT9V-Zg6oByZuJ5zFoGQVlOChIG-RwtWqt6QISGniTOYud-67ND7KjVDEDsOepoAjeHfeyy1ApIVl70LtvhrXAfSNlQpktNq4fNdFCeQuq5Eq9CN8jwL3ZmImKNiQCJDZAihMxr_e6Br_CK1-8EKJZEDEG7rcBzck6VRuwPhM4SroybH5KC92Ypgz7FCPhioYsirRzCcweaa6L2icLi_uFDkAhfQdfi1mN2gIpJm7xD0Fij5Rhey4X9Wt8HmSZCjrSOQkZ_ZqWdrNqySChrf9oWmBmaPBCblxFYHJ17YvcXEqBln1Z7Q6eoQ-KQo3UMBQHfHVA4QrG0PYa5aMaJIz1ny0_FFC_Trr0d-Qlxwyb6YD-93oZ8E3oBz_l6-wcSCiBqVfQLS2cl3RcDWn5R9JEO-CUS6VHu-u1tUjxDJLPJQgNGjZhXmv4CK0UW4kZYx0k-86JXWcFF94Zp_wzuO2OVpXBj4553Cvg7AHaq8T3A_Ayj3h65YUVaSengfaUrzN3OWg7RLJPVwUyaASH6AIH1-Rig096siOfSm-alXBA9kdbUQ0WvC7E5sMZ8HFRQ3PeKcsAsmo_5MeS2idCE5_BbFVtBwLIr-gRZ713Gnsz3z6IjSRk738r2dF_BQHbtP_wxJlE1nof0WMLaX9y20oRgfc_IoNGDZc7CUv_fTOUxS3bcZE7XGgmpaCnyhxVoiZdYmk2-kb-CeJGlfzR-WTDCilVz1N41SCwQwIyO5wwyspfCCKeISasLvlFyzY617No8_8G76IJ2F_7QujY6uDRfqlWvmk9gRl-IyVAKzv_xx3ePy4FGzQneV2tY2vCofw1vxOGqmCKNr1Y0Ir9KA9H50YhlQv6X44eYzQ2z5zEpBfcf7WIZRVltLlY5h1mdliXZ-NoKwPyla4CWK-6NdhEn_c_zY4_SzR1QQRitFs8U2KikauwzZf0qkPwHi46jupD49-aUWA7eG_dte_w3pZOgMekqoIgkrqYsiG0MVaMdasuAumLo2rWeEp5207bJDzaRFEKpJbPqfbSkjdyCafH5oJoqh15DGj8IDwH2gqa_WA9MvAzxlg_AW_apuT-kugY-sDXOpvqw8J0AO_WPEBsSDoQXN8Qq6ucB39r3kY5fCPi83DiqzZLHOk4UZyeaOcxvzTQxhtMWRJU_uRA83kT9sY0Wm-SNKTygtnmAJai_CN58jWk-GxQ_fb06VOdMBFsz09tvtnOuyxG5u8W6meAs4ZG6qHo_gEMNI09xUYy-o2V9GWW_fytCIIA97nYlw1vv-0ay26jPUrc_wyBXoF8Y13Kp9Ryy2LOQFUh_YGF0mttdrTVKH-FkgKIIoIfWBrejb5r3cs3-JY4-k7Nd7zn0C4-Evo58MgLOFFF0koUAUsbwv0WMFqARX5H0rq_f-PgXeIqdOR95fWniktDWHzNoOVJn7n17XUrhEajHi7atLPVrDqBuIEggoC6CaKVAdWM5Z-Ysi64z_uHorNukErL1bXnLoCQiY5WungvAGZbiR-nOhz0A-DRZQZdqmDs3g8iHhk1eedvzkk4O1GyfelSLGxW3zFa-2i399knBJAIhw7ep4dzminDBvOrl6gyKSMbxwwNqCJBB6-hro3SNF-gnmU_ide3yw5MC31Tj5p5oZX5fK5nxGdqQH3_8Goy8Kni0hHYxrPOoFZDo-9EobBybSgkimeATrLYwXDKLgpKN8QFZK1-zGTLCcyjvaKrBbbS25ZU67Pn6NgOYQrIG4hfYPtCj2wuaXEzaUl6KHHUF9sWKLPOo1QcM1BhOmKTM3q1nvYXNGP6bytB6Ryzm3Q3mdBBnpsyKsO6MeAOtAFoozluEmPCn3Go06Oe3JXGRzsDvEOn3TZ8faQU-2W9qCEl1I_CJdSdk9Wh7c3RCs1OxBiTzy1GBZiiwm-u9yicX2IVU9TsNQHNsl3mdWlZ0qrp6FbQ6l7SBnsexNQqriUAsQlwdKo5t0ZdjuDVvqG4IfJvZt7NIygRmAyHxm2wOB2tTP0RtSPKYV1Lc9fs7rixO0-do8j7UAgFQt0J_7ssCQJtOiLNA8WoF7mn-cDlz41QK0Z8ql-QvQWF0oTgfJDA7CGnzbF7do_IBO_ZAM4VfEqDDoWCe4xVOAKa9nS2ufQWsremn8X5tX0G1DlcoNtl3O83AozviJY23a6cua9uFc2izn71qU748paRMYizwggOufMpddjJOsP0Pt03boni3XQ9O56UMQcEVRJFdVA4tqCjP5b6VnkxWrcC1J_qQ_meF2NB1aj82H_ga4GOk7GMfHmcM_o0JHrBSlnhEWueXkLIsR2jRByaqgWL9OFW3CQBpzBgZicjjgGn84iJr46vF3YzcIzsAA57qX1k_mSqAyHdDaBKbwPmrKtolXp6Z3oU_KHwKXU626dRvsLQnwvV417VuYkKpY7PYfNi_UCJ1V6uNpW40cG4tHH9rpQwT2XSWHxPX4SQvWzX-Ypeh4VASFVqJaave60jxTTotYmH94fiBNytS_9g2ob_TfiosZr5v7epAhatKV9huMij3TiAKzDMD6yCMJIJnZpjNcMIo41UZt1Spyd3IAFPMJIxMDNQ6xN35E1MPAbQ7zLvGQUW4I5lgeNx_wqqEqhRA5R-02ZReubZQUw7Mcm6QfeHX5z3mQUJyaTRWMuw3dlfmM3aDdXU6GuPMRXWVLHS31x0ufACbPaq1achbg101ZwFxSUFFnDno9avxLzgOca61FpRguCx0cgiVxo5FSF2-0JtClZAIr2ZIxXKP4QHedGYIp061J8Dwc0KGp81Y6aJ8XK5P_GZlGOUZEWDWjs_aJDkleAPgRfamzqd1g9wEFoa5Q03Ifk8mp1FgL8gT_peopyuOBYWp6ER7v8OF3_mwlEaGofAyTIERcCwlLA_D8l5glQoLTkDArg_WpEKB9zdnZU9d9vyiTFqP8c3KksmG1j8wQhS3-C3tAuwal2j4qTbx_-a7dUWQfT691Ql9KDZAUiEbagXZbQUyZq4FkGMvwXD9Ba7ap9J73sr2o8jQajZop2vsK5dfk1OuRVOGfm_SisEs5ai8Au-yLHc5yhYoJELX8_htSfaZieDSUSaCnUG41IccWb7wKiLtlk4exFRDb3IQPSiTxSMAZSmiENEWAwmaFekmhzgOA2cQzfZLCWJFv3dvuPX6xHN7X3RtNQbJKnFdnrSro9ryh7J_u-0-5xsTdt5Coz8A7Ze61KYbSTkJrSbK-ZCE25Dd8qXmrYykqHxnpokFTSdGyEalVod-dNRZSC7npJ2j5KaKsCs65W5N-myMm-iIsHup88cpZBWGM7XGVbLwQd46V82PLz0Eb_ErtgIaqn7OkRfuiZUV2IGbR9MteDg8mod-DH4v_76fZ2onx-jy6gkauLS3dtlhhSAyrHZw7Ps9Ppx1L2_l_08d09fgBYoFzTWiPbdWFHp-LCuEAkYP8NgcWeHz9M1m4em5qdhZM1lsf4UW6GEDp5CQNRZFXZ1E1GVumotZIPtzdsOHLgSsE4dSL3mX6jZ4ocEEYRg2XqA38UWRYuu_Tfpd39Fw6tuyrU2drLmJRq0fP20-2rhcU3WgIVQwTnzsxxK6eKZ0FyxqhK4OjxzboQRxTuwNjQq1eaN6gBEp9fLdCWm_VVg3Y9vFsVnP1UX49OFWQ3xIa7RAujJn1HHo3KRyqAuAiHM2Jgn80KnTzQOZuy3Xbs2tOZvJoX64poW-ucR37I1RSovRKmXVXQx6cKRmnFQPSR-O3oc7UrNO9H6mMvyXcFJ4AylrZRT3hNZXFig-mpLC_8UG9ht4hp1HPkIRq9APYrG74FkDy_T2BB31hOUF_zi35ZLZly-JAOHEpnz3vGxByw6Ogvm0VdrYsSogIke60S78od8Nq2YX0OSpV3F30tL-N4U0SJzmWvKrKP-gg4h_c7M7RSaXvEQQkdwx2vPZU9pHhvWIat_BNdPeqWf11cagJ3sLEUV4R41iLPm1jVL-4c3sdDEZRQzKfd0zGZb-MoVcA0qAsNlPJNHiF8I0Go491FebGLoeVnS4nHqxyvWRSYNb-PPWqxtcP_Oud2JNiaqE0cARdxkIGgyKkw3IMrC5YtVg13xr9gEdgGpVXJ7H0xoTV68DEtJYe_zNk1rMzDZI40QF88z2y562fukj6ygCUKG47n5KMD3ghpoYj_tfnW-JwmL2XTp_bBjWRNCIj2fUMIwUVGeBl0FCljuppuElZ6OtWUYQlbFwPTpwYRw91GlpYYcfSNQAO5J5iSDksQVybFq9NJQ32GLOrw62zHtdYt4i0_X1g3fmUyLCVCDDrgGbJmLeKcGiwEgu1jc27o5QMy6kfDBxkYjcUcGYeX-5rlYraM99m3vpVaWsZ86RNB8G6e225zwZveMbX0hfvNYiWJo1JVMZCseq0Rn-C_xsCwgEGyrEqUaIjxBYZXol3GTDnKWdaMVu_731BjFT9qNQImFCd-cUb8os9kDNfc7WOiyh_yE0AdnLe-bGW3nyeiG9H7yqsd1C8SznOoD6FFCvUMsCDT9GwZuDnQ7D_AqNafujsneOFw462g0_JXUz0Aggydo79wXtyGrxT3olNN552uX2vReBJ-H-CJnUaMTrinHDqEJL29SF-z1p8S8w4kTitwoyLxo0JsktQoFm_r-MyxhqKmgzvH4fH1FvCmDiOV7BIRlETLiHPjoRxw2jgZiVwjkmrrkh2gZskHzJC_0RX8L8WPEteD9muOzJA7C5CKXTalo_08yPnkQyNQ9fCVcjmo1cXzesaOmwghqMItF2ez22Cli10R3GIPa8-9aiXvN-7TE7LOu1ziARi6mBANdi-7A-xN7AUcz1KAirVGB5iApQZtK5VIlsncC3f08LVttzBKFNTHqSSKqOlUqYzTP9U5HYmdtKt5dYEoKnYfsUFuJpsPBi-emg-kVKeXPO0MyqsGON0LKNXxSWn8BKQKwyB9WYXgROnUEP-FAp2F60zJWSpQb3--xLZvcyb9dX1dJwtfB9kCB_6sb8X68wsRv2fUOWQMs02l0mKLeOnE33jtDT5I4uLfT7KjtJ8wltoW_QcDZ6KbDuwYVqhDrzMbZIg1EzEWq3BBEX_GZW-q9k7oqDl0XIvcG2IGY0vgHKEDlWBz-EauR3A4y2sEUa8gc2IUtFqYihEdelJoBEPIRRiZYS_qS0McJKKVWrM3p_9w5nL5v5G2nqgXsf1K6R3loy77UcvoCUTXb8422XKbt7i5z88TJFy4zavB8jjjzPzrpM7Y60NjIJLRKLbZ6iT82VMh5IGXik9sUHwLPGIvG9xMUGK5u6sGd5TnShTdSN_6XlxmDH5DTjQkIL6BITvc-sB8y_H6zrVcyNzNxYSu2_A1hqK_gnfCv4rfAY72tRJbNSxbHsDY4FvpDPfY7ltzf5SxrlN572DC6bnxhV4gu8scPO4C6YuL3kR8bkNs9Rv8iwZ0DMp75HZ_aSKMrXKxA3d3XdZvO-bNY9_F88k4zhEuvwxIn6Q2mEMS2JDyCrnGJVCPz8As3VzPhegJENf3QOjbFV4jHGMCycfRCreyhQe8hOQsYO43WLuRLKlKMO5HRjhf2qBaiV_6D3cTHEXEhKeribdMOYxFv4ZghlQMNwRHmXZ5V7b3bc1mj5J-FzzqwUp79hMME7gEy2zoFXDe48qodwmp76L84OIq9ZcuhHiBnAjmOa9clzEuWIVieIL0Ivccym5ESBR4gOjr_-SmcsuM1N0h_FRYxHwMPu8odIe1o4Ik4dolQfYJFtrCxtq13TTae9voEMCcScQzbHoyLVJFRY36vMIpqmbwGhFfoOeAiSEnm3HHv49NQISRwOpTZzPWbUn3HzZK8NBbpaWqL57wSEBmjYZHDDI4icFEoefAPBL3TrGtzOse7Ylls3LU3LlDYaH7dHqrWKF5hP2NQqV89VSJy") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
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
