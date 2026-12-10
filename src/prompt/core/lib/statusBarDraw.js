import { sxT } from "../../../textTable.js?v=0.24.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.24.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.24.0";
import { STATUS_LIMITS } from "./statusBar.js?v=0.24.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 12000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("fg6rouc44iaJ4Hh8Lm2-IazXYwQ5O6VYX_677FRzR2I57tjM2fO8EiBI7EtTn2dvoLCdcSrIArFl6ZqqGNGjxceDX436KQ5Xf6iZrzCIyl8zeY069g0nAzMJE0smLoJpY6BIF6zqXXKuEczFQl9AmIBXYGyLIs3iBUbdJBNKFKuUljrRR29Sp_9H3G2YNSsKJMWXN-oj31IGKUvbqXM12Q0xH_jHsxGZb0wcAo9TRbHoBl4EnmpZPyeJfepcTZzc6kUl5KWqKfoi8UimuCLM1aJrUoVI2dLb_jq1VlF-FqDHf5i-mMpj_2NAGA76MzMkW5lNDbc1RSegXi-hffVMUXqJj6_TwA84zzaTq6PSQneKqxpc8FF0s-ojYbiYj4mNUPX76CgqybAJKeLXOc08zXkLiMQS8liBZUbO2nyrx5cXKp6dN_ziY-NgPkHHA4xoHVgdZ43nbHfDH_Yucw9U56iqE2w-Sh0zDoLwuStkt9X3sDIMB7a3rHcXa57UQTzkddwc_0oqAjQxEf9yMjkQAlxg17IqCgHChk_TqcHQ0V7l3ffbI62eo-CSw2VnIbQRpPyd8U7JkoADNXmPZyOlhrSMCvhOpbsf-hh_CtZ1xjzz_T34BhDuXX3FUTxFjYZhsh8zYF-ITThLxeqJ32fhghvEZvAEQHSvaytrQvzQ4waogA-94Ri3wbQkn0NeQC1m0xzMPViCxUDwD27I5u4YojjOqj4xyj1AW7xFSyPBba3QDXKh2ZGn673a6kS5l-4bjhiVdBfiamyhCbD_T3g0Cgzr5vY2fZ75VDrLJ23NAHUALmIB3MV_AYGnbbP-C4XjQEIT8DV-pWcheQVKdC1Xc9_0zau4VL1i49domSbZpnEi3aslLyNw7iw0gbefYxZxt0NSxt1QjExdWC-okYrn7xWhBgIK7PC2cmLsEE9zhdiDgyMXZfEaMzMxNZfcrfb5dtxWCNsJvVJhreBPYvuYO64hPRn9BIjjG5X2jM_sMuhRZ7Csg3Ur7AXe9PeCXTyFxtvNIXBpWUbBpy4aanw_cavV6z9n1USHJJiwz8AunF8saGGP_4h4VMs5eMrcSXExyEBcTnwkAgvc9mAr2myvTjaPOqPmtQGnkMJyz2bpKSQCrF8QnYDVHsLxqJ5Y2WXH7TcJCHD8-GAhu7X78O9bSwaFUg3CRpYJ6CwQ46plcJgXNJDYe-mSOM0UQXVlbfk7EIhqdm5z1phR3pHw5Dm5-FnU-Uslux8eCjpaAj2k3RE7s7SOlkl91s-orMwP2Wc5bZ7twxMJvjVrKuRwRMCsnq_6Om0y_cejZChzPJGYtB0Z3y7mYyqF2cxIZNt5y5ANRz8uNRxqusU9nxiAwrTZZYkMSFMIow40YRcFUlyI9Ve5Ln_rJgwdSr2JZLYOt4nH6PAfPqp8faMQ_vUyBnRD_HKk0WzbftC9Hcyr7uTh9AGBZMKl1-Zv2HU-QAa-KF9qCylOm30owRn3wHWUXlV9xbOtdhBMxNxnfcsXXLoFl5AMv0dnE1OXkElNEKV2s5KKQv92b26ltmEgVTfabG-FWCiF_l6IyRrBwbA6fQ-Ra1bcqMTKL4u4vlJ0RL5Pv2TvsUvyrrxM4kMeUGTpVq6iNYw2j6x1yqG5a5Al1oy8z_ohjo4DznQTOkKPkqlivJvJ3fW5R85BbHiqNEjSyPhPG_FSVyZkRhM1uaDP13qdJBXl_mhvwYEsZx1PeNhUs0vYG0_e32EJHeVE6nW6RGV0na1rMxH0aW5GXHrsCfZUnZUJTIdJsEsIqLGH_PXM1C-SfNNRbeAauQfxPSocyuY3og3q6LHfIzpC6XVZtx_BjqU5Bmkm1T19YqRIaf1Vu3vw0s8FS47b8EJa7G9uI2KoJs89m26EhwRVZ3DMTJZq_HYhyk_tSSFUO0HfMfU-pHTh06qaRBNR4RpLaYcH-kbceFws9AXzbedb4wWcqth1-qX6Axg91zHAp-st6M5UzuB4PDcF3YvEfpJXKLSQe_NfhyhVUt8EDeT_C3-sdGri18aDwz46h7Jv61HNcqdAbv7sBaX0gkoo-l1ICzPUb9gJBuk4quFKSpqMPiduBPBYKu2hjEYzPq0zA-7Knr-5tT-r3pCwKj6tQnGb5uMraht_Wyk4wlIpcdcXT-oQEFfS_0zRdnbZBNKGhF6g-tbtJ9F_Jznji52j8-v7UdQKL24SrAsL8xlgaDvGzYFE3C0lav74cafIU-acJXqvapAwTYCcZ-ACpPtcuD2TfO9-xLm9-P6DyycsGzgAuEyl1OBgFHTdPK5052CSnkgXFBwIxZ9TqMFYL0vsWTRdpoa2YOUf8jKHOtLXESl382eAkSlntmn5tFZpbh_s4s5trJfalg141bEcy35PYqp9Vuhk3stvWFwagVCGqJjRrJExzZ5GbuHOVk4IH8_RXbX3L8b7oksxQeuCPFffK37HjermLq0hr-AYzewIgWOuWA1ufnK6CmiIf5kL82e0q4eGqHDsw1XSiT9mG0pVhW6_2AkC1VLoo_3fLulNifUTwPxFli8eECB8trfXtr1h0nLl7f8LoIAFOXeZMVu9CmaZuNn7w-AM04fvb_uCstIkeQ8nm0OHAkQuFXMTcsB8k3eNixIEB2Z2drWrgIH1SERoavYSZvAN7p8osD_Ew2o30BayCcNEpdOzoMVW2GenLC-4NWdRUMPnS2wszFGnET-kyud236jWmdmTHASAgzK01-hNKCG8PmR0lya1Y1qkVMPYj7Ka7d4g3bxpTDzf8Z-ClQ44uIRo2w4SXq7YdAj3XFueiyl7tws6_n0vISgXvwtrZ9qM7FGMG_Ycg_6YVDKqsV9VQEw3ZUDxsKqbFGSZgVWr9I5HM77Iwu4U7I9LwJcMqydRL-IySnWHD_wZV7XtpaVNCok6-LvPTpx_C8vEEy-Spj_Yfq76DgJtsQNBOaGnYfYDisivEVy8YWXtTprI6gd5pQcWZc9tBlfmlgJR2JWrCqB3dEzdtwoSUQNp2kScasV6wjH1wADwj8P_pcJNQGOnleNyoSa6abwY8ca37m4nrEXhkIjCS8mKbyEST1Z2rEMLT3kCD8ovpfhrcO0nwCpFx_uwGg2wzLYBTab78L31B8V5qB4cQfW1b5fGPMULuq_jLcu-ZNsT7g68FBfx8fwQsU0fsqFk-jue86NFbtCj-3Mhu3n-VUfFmdfgrtWYNvXAC7SEbAUge9UgoE6EwcUwZa3waiD2pBQESNfpKBuq3gHFm7g-C6s36A1hR512zowT2-bp0a31LEtxpO7_vtstOZiMa5EA337HTyDtw-Dh6XYFNSOeYIq5NEWChv72iMsp07L-hbaWSyq-WRgf7Xjzy3jrha0OPBNCyDJef17malgNn5rkRbO7YpvDzDj2MQX78i6SBj8VOvAK9HaLZFkc0jht-Bb5jJQS2cn_xe9bup66yN15KJu3xUpb45utZUBwvtEhSgivUHUQAWpN69VcEhmJKRaCOsMjgJtthfJd7G8tKu0qggsQdLZPgVgCYEBQAuEtJHc6eTWQtFUhzeL0-sNXAYiIu76c8WRo-OlKACGGeIao3vODNrKcJ05BbYeCGXm0xrfAB2mYLcQGlhkDeLAfAh2Qsc3HwS7ED7YwRxlJ1xIehUBLg6xAQafD6MZDRPqqOu4Og9BlRoWnw5Gb_Ih8PXKniGqGFQr7P2o_oNw21KDHXA64ECgyiFaZzQu0-ST6YZCu4wnR7umOSEXUJe7MBImuHslgX5Go_P83LcNie8cHZMRDiXmprj7exrxJd0gFYSA1oZMZHTPp3Gvc8AGE32XopdYphkok5HRfo-KwRS6nszsB5tVnk6AWsbAJf5628aN1nRh2Nkq5ZuEk6o4qSULpfjF1rmoa0f0RRVrytmJ0KNPCUsp3888tz6kMURM5_SL_FF9SE-dLO5sxwt6AMP0HDeLfiKTm_baK3qTkkl8kHNKfHkZY6Z0oL1rDzF-vkn8XCSbjL28XxN50CxQCHpm6nU03hkfgQ0mBNHsTmAvZWhYhMdprySRVTDMz-FvgYsLQ_xgeXYDjHGr0qiezPs4AcBpMuDgRmzaHDhmOEwCbz17-pRU6Io5-CSAfDtDSbxNLZ8VMM28r33_jA6MbDKjHC_npdmTrzEdocN4z2HlCZOL2KMGGSebldr0wMIqLfccceSA93HuVsMQiFo3P8aLsOiPmYiDhhZrCNrrwE44wOVrST8vOvPxY3Ye_NXuzPbhOYpKjtkFoN7IDpNdn4NnSJRbZnKI3C_tBoNozhwrE80uacM1qTRUomddjmxKLdJX6v9WAdo-Cgd3zd3Q9o3FikiXtzwjg39HOQO3zdJfZ2-LjxLv4vMRkDIgyd1msw_26TmzivoY80A6zGp5MgrCX1VZZ2D1nY9P6XR5wtb9cOxaFFV095EW7k6rseAtQdGkeDdU8kzoC3QBfmK3BPYldReyemFpHzy8xzuELkBOoJaDrqYsSeJaB6Th-ibtElSmIdvkDtBEsAG9Yvtnc4urJAKjygb3pPbkN9H1re_X6opkMWH6c1doRG_xviWDvYsXlvoR0g_DEGtUMHXBtzzKtfOpTkRnFcZwjeUcM6yAunZp79aZIbQzcK_rya1gyQdtJSiF77ipLrXey1TbWciF56oHdU30vN5TTnDyp9SojUq6gUWazdh_n-WwtPZJxYIzI9l2eE9TFpDBv9WM1zaY3_NVqQ3o-6qOJTOI9J7N8THF995r1MFydRrYSG4-lM_f6UmS72Pih6PRtUQFTDDgpP6ye4gXE2O1W7uwcDYlVdVfgihby4g7kx9QMpoW_mX6k547y_QXFhjc-Lh2kvTPQhK2FBUJ1DKNzbZ-bgYfVLtSWe5G-FPgUssGhdarSQ3sPpq1OxZaOLbtH1fSoNzrb5bYoI_ZQ-Or_UJpJEXeYMpbIJXO7v2-LZOW9FMcgBKHuxq-EtdJ9KhYf8q1QVTgtQCLhtA0pAegvfpfrrx7MXJx_CTPhzv9h8UJOJImPt2MHYHOtwrB4FSF4YJTTxcrM4737_VzDU-5eEnc7DXSsz7TJ92qkCTUAegZFFQwujrVpi-PW0iReQRb2cMHbqNTnAaZvzOBx_7bHa5Z0N42rgQsNT8lM44fhhpIDMN34DZwB0o4XyZkySswmV9h2zGoE7AQpye-63qDI3g05LSE30rtQQmtw7sLDVwOVTSePeR5tHeAq7WJoV2wHobwyMA-xOdzGBnt9wAmuHCtGshRYf8CTdFzKFAaF0K5yac60YmKDZMJt1gnE4QpORol5SAZqWVgtsn-BT8L80t2SH3U5BJY8I2aFR8CsvO2FXq301bvIwKGewbcnKBiVm0gObYLiyjAeDDQhy0xGMPLcB3Ug17Fdb7pWjuRTeZjFHmTZey5MUS2L_jwdSRnA_fmInGC0qDe_R4g2OUBWGU6OtDRoMJfnAkvwFh_-cD_hm3hvDT5_9vUWZ_fcrl2cAqAfo9wu10VB-WeXdlpykx5vwLVgyGzMIKdX8Lat6YlafDgd7CBsr3CV-GZCYdIYFwkFFfIa_txpIbxyk9tRYFtkaXjg8gM36xwWEBAbxmSyZgIhPO89ncBGK4R1P-98sN-rTaKz3Rico5GOc7_RQ0cojfUk47_RhyROxygVXJMLF0YUIQ0HrY0HHK6XjOjxENXBJuCvrsVLmUT8QrBeWal1K4CoWN5VUR5xltGesDdJAy9bZhFJqWP5IzDbHbR7f56c2U47Y4X9MTJILRTf7I8il1WER4Xi5z5M4SvRCkEwd8HStRxhBY1PAdlnwwSstBEqfk3m8KYXY4FgI7NCgiTFpz1T3wOA1v13PgVxXiaO3zRSRjFxa2ecV-7bZn2KbEgKQH3WIK6f8iu0ku6OZP0hms4gLpY_cylD6OPK5cPiQm_4ulqgOSGVQVzguBMmA5UlbOTq5U78_ZH33TBgPcWRH5JNJBVqXmNQlR0wW-giEW7rysriTpy7IzYmiCS9s8xvcg7V4Ueng2aGKPnBZ2bNW7qz180R0oUNTqku-ouvQRpxY42VzF_Gfnm_mkvkVJ0qEMObRTx6HbbOonGOsxYQGiigyBogc2ihXPyB_R-c9lZPNZQHFJjnZKJys0ssJPUPeqCsohaWIv4ohRCJgZbBi6C7AI8vYTFL9IZ3-xAchQdqFQKLEZ31vN0EwyiDSOI9gi1FWXawfXHQPCLPaccJRnuvT8Q2-s7puY9ykcahuNoFJpLz-12rst5RpFib9cEsOBK41AT24bZB8NrM9Ojx2QZs4hwCRe2xcqTao9upcUVEYRizzV4dihjxTPVlxEYo0qjfQ0ZPRqS6NOKVKby35YhyqoVUrzsP97xenA8S9roAD9i05HBzUR4vRoaMPB9Br13Wf68axlxZ8FTCIWHuygIGFk1L0ZO939N-0Zz-XwYTmbgS0UZnpXyf72IWoY39sep_PLSPQmv9jgsdUQuJiYQYnBq-I3z2DVWajCPoAXPcYEdI3V6mU3nRi72PtXn_4NxSgrlDcIPvs-9alxcMj8QXKBLhxzeet-TyBf9tupxvncBy4UqzKjQbQ4RddYiEuGXfsBPd9bSgXi6Dl2lRV8Uf6K5oaQWDSgMydEF4glB4T1xu5cEZIvBE-zKUjP_6wy930ikl91q1T4mcCSsDWp_9DZmzVgTvXfbiWALIWFnZADmg4irl6bZa5WhRsjzfbEzVC5w") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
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
