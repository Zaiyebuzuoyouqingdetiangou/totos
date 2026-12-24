import { sxT } from "../textTable.js?v=0.59.0";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.59.0";
import { elementRange, cleanStatusHtml, cleanStatusCss } from "./statusBarClean.js?v=0.59.0";
import { STATUS_CAPS, PAGE_CAP, PAGE_CSS_CAP, STATUS_TAP_RULE, STATUS_TEX_WORDS, STATUS_WIDTH_RULE, STATUS_HTML_RULES, STATUS_SIZES, STATUS_DRAW_MAX_TOKENS, pick, rejected } from "./statusBarDraw.js?v=0.59.0";
import { bu as CARD_BAR_LIMITS } from "./chat.js?v=0.59.0";
import "./idle.js?v=0.59.0";
import "./boot.js?v=0.59.0";
import "./panel.js?v=0.59.0";
import "./ball.js?v=0.59.0";
const CARD_ROW_SIZE = 600;
function cardCaps(plan) {
    const count = (plan?.pages || []).length;
    return { css: STATUS_CAPS.css + count * PAGE_CSS_CAP, full: STATUS_CAPS.full + count * PAGE_CAP, strip: STATUS_CAPS.strip };
}
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt") });
const CARD_DRAW_RULES = (sxT("1rFFv5FDe3HEEvIN-fvphddhnUd29cq-flc3LI94N4g0s9o82tY88YdCVymPShttxQ9UchLCMhhtHXl1kJbKtqnHWqbv4fJB5v6_P61rW016z5jA5I2Ew_gm1JLPJ5b5UG2Y68T5M6Nu6VvZ9CXI5HLyfmgq5y_M7QWGFoShhqE_5tRvPT50MiVr0vL9X55ouKA_8boBXS0Y2YkLf_zYWPyjhRxsqxuRAccvPDY8JIuEPnECgH56uIp3xVPIuRtl7qFK51v1agf0G7SlBkpcUx1OGgbF_fivcOrhhzZN2VL_LdBXB4gPvhnzDKIFw2zLseB1OTUstPTKMxcweGFzzdVgkA8H9hmv3COs7H0gVPjoZdxOcKZWpPMDgXDifk3CFoR_jvJ0yfku1V_KANIlZvdeBP-tsW_ayEdf7uIgMOfiLldqs8yj8Q0NSQ3fBmIMzL5HzqL6MVcMULseIbiJeC2Shfs1Nq6prnTe1cWZVVXCJo3ehuBAWB7cc3wK907qeIeFUSWdhFDNRGVgJeSWkMWjIOAgnbnj0TCkWhY7frcg1hxc8Relrktz0c1MbGzeOHKETRZ4LX8kQYrJSxmAMr1BN2IHtZ009nKJ9etLLM1KyrpVIDBB8NZUQilxdFnnmiMXk-HYo0wj-TVH32BgOSpNqOZCztX4M6SsPxRsrqsMFBFT5IUqOj5AOdQIN6nLjuS8ea0f_k33oWo2bfuvYX5Xqcbnr_WXxUVXRRbGm3vbqxtOioh-SXK5vMPWgi5zRX0CnlJwDDZfHGMboQ8N4-WzcMJFqwRuOnS9JhER-Z4BNoNiXeGrrReR75QmlnKWYgddlBGt-G8KekA6LF3zlJ713DTndn6RZAgtglYqx83QFEX5oCMLadroLMTaOU0FX1Xfp9UvPpneZsxJDftFZ8kGVGXPTKiQE_Yvo5JBkHaHx3Q7LhQqWqHaaytlfyY6SyKUgpvh58wpSbR8u51N-ygyzHL73tcNLkY210ZsrhMhIRNN5Gok15VDpZpNhzUnGFbaexULiGcSBSCuhsS-FmlxjI8Svaw_Ebv_W64n7Zoco_Pcof2BmbzvSH_lXPtdh2-CdOfh6ZrXtZr5bBXRJ4aWdwfQQiCrkDc0Rg1-YJUUgvdAT5KcSnD5ICZzUNHotHOVa50h7WO1i4f5N0ufdWEyumpMsPlSl8ADQa6hbS0i9Dq6rD-6topGCoZ0ORsVEGsGwFO-bFZcb3PWwH8kDEOAw3kWS31bCATfprffJ4rWmfiIoQndJHVFlhFp_37PY9gnBmyfE1FdSGpd1_VKCer3QDkYM1K1ASbAu28zUod5-BPed3E-kVNdnl20RjJ1PkArqCJzkjRk7ufff_GOu7qzZl4ZMDfTrP9e7Ib3RMaNwYTEtRIjb4Du4vC-0VO87_y2-Up22RBmsijfTZA6XJly2ABLm1_Zf0KlSa5XB2R5vzFOpHLVZlGh9ZQMVBdefcq_YvXzXD6ETBvo8hklPGCUZhV8wb6ut68xPFFKJFQpGsiYkd0U4Z8oNI6clMLYa8O0ENiwon9UARj_ecAh0gK1EWPVOR_bcfn01qq-wC3tK_VY_rCieLVtsTqWYMRjtS3FPD5nQI_Hs3bzEZJbCEWcxbBtVsuN2_KYyuHE7GGby6u0r3gwWaN0CAssYfOrjiVdtpnHDxFV--ELEBdLl6vDlkI4LHhAcaV3eFddtzIInhU1f0JK56mvjDu7UUE3W2NPQaLVgjzRjkZdgtd7ylr3t7KvzxHKbwiSLLE2VoaUJf3aNMZlqzEo4EqxW6OKBTfYt3vHM2OwBBeDPJjIaMk09ntxfeHgbKkencieg_5uKk5eFqRXTQi_DM8XDjGiWqzQ6j1TbJscU4tdToiuF56FPRLvXk_tM1zoW7pqVvNquooyLQ-BnKr7Zsyz_HOf5CXs67jFMiuEj1NaQ0-SqTR41fHs4TsnEQYzW8SwPNIegLXjEYpei_036rF59yaO3Hy3caAfN3NGzsIBwvDyTwoyqvukyAsCQh_60vg2ztLSnughR9n9BsVI2RSbRvzXsf_LVSORfXF2QVDjU06auxBQ1WM5-k_pbexMxbVv4DaMgUwsXBNe6XM-_wUpNqgU9KkIOUoI2fYTATP5TmzGNc3c0UNQWrnUhkfAcMRgSVUVTaArDMSAX0J_duw9SPlHVYfplIhlagcmtv37zD5s6mxkfiNa6VeyackQ6-LuBvr4XOyzpLCuB_tJiaslAHfQ4uadAe86d6GpS9GMFbA-GG4titae5slTg6zK0Pv85dts65QD9rT7aljDjnGf6zFDEgGpwzuaty91cIb15G_u9PpXUVyaYA7-YjWQClp4MXoUHyJBpZNvWbPQPd9RKXMhogUGT23DBhMq7qmKaSbx7EpcM47dL3c7DWUER-i-k7_1Rwn_js_inCZ1trfRTReJOOpDSJIaBonox_cLUo9TJacBhFvVGaS3i1R-OEP_kMabTpPMQxN3ZkXFxQxMv29CAzy53ZpNvSbEXXSbWm_jpq4pbGx8BfgYikwzn8hTDgucw-ex66HpzKme0bJ9xsRhyISbOM2e7W0NjKnF9TesrELREm_NbDuzUh24yFT__3Qdn-7yhMBuCE5z72wdQ7zi9Gcna4L9_0Pma3gdQ3TERpJAxzWEIGpAlctag8BLNZm74kNt4gn_0ravPVBNi6smCp98sI3J62cXCgC2mj_a9r4P4Rnuk8yInIlR7AN06a_11k0nwAU-hfSlKc8GnmSpLsogvrs0rA6AIQk_RThxGcr03NYm52K4KvmEk6sq-Jsml2F2CNhWi-3bt2MRLwidFGAd7R0JftpgzKnWp-qbpfrYSQE_M1zuH90DBtYI9c8nMncUMs98aDwga0LHm-Y43oF0__o6iZZf5tRwatwSlppxcMnrKevH1yXP_SGlb8cc2VMuPsjBfblD3KGYlxP59gx-KSyAipNnWp2ye3zJGyteGgLjz47TU0DXKrfD7k0sKYqj1bOvZUajUOnNHFyeMprPmdRQFZlgaOYPcbUMg8UL5AodRwD6kogGFvZQlynk2ifBml2LFb4TU5Nis3hVE9Y9znSc6YbmJCwFWWm_dQpS5DAwmNJpQ6iY1Z7Fer4RV7mqUUY5IIzpeuWUHf2z0MOFN9JGfrU2OoIrkOjZC4LhFdee1I61JEMNLmjTg2YHAj-MTKe2gmQajoTDcnVIg9_bmlNvMCu5rwbK06hmmUROPB9q9Wz0x0UTD7iq1CroShZZX_StwAP1V1tCGZYLNIMQX0vmKVt7MCXqTekJngZcygsEdphkbVPNjoxhfRHASuePv6tYRb1ui60e1TjtDxifsg-1uYKltCiOOj6PTbqteHbJzo9bXzVV40_fAguMyWHVRHiIAsm3QYHmHOWJ7rv56N0-r5thgDCCotsgELMVk0dCi_8fbTrF7zqHiGEIW785HH8C9wZLigm8diSGbKxMr_gYd8A1ywVP5yok1jhp13bn_3hKOOKQ7ZyO2yLCyKW-QD0r0vjBMEWlUfr3GN-W6eZ3W2dJZx1fZXUALdPphpfkngoWSaDh01nSEcjZk5IyAnnJbiXIpDpZvpiVWvcqtfbBd-2yJTp6OBHwovi8YoZ_JDbK5MXXW-UwlAX8hNrS4-KyrHIWtVcG9OZn86bVj1SdVjI3e3xfmDxBDd2omFBm58lFnks7Bt3FHqEy2Hy-abPLMoQulyZb-IMSVgRkb5t_bBJXgayFuE6ydFHqx643aAEX_-qDva-oaaXj8pjX3jK38uaIxJSuJfQBB4GAWDuQrCBRqw3pwHtHisbnu7JovhkWJpFHb9QTfqt4KZi3q5fDKRfVBPHVqnU0s1jF4GlzwoluiWd2MIQAIZs4D5mWxDGccHjMD-gDqU6XTv0b4JKaBa80hNd0bNIm_EKNd6HdFaJ7g2Pbozqurko8cXBjYF36CFMGErfgMNTJ-s30GZBbgMPZMwTy2ds_nS93exTFK4nHjmAnR4SSUUA4sj2xFwXzZrP97caX5sPU1H-Uxb2EVz1SzUOYta9ZNaxjNq6FsSOOeQ-sFlaz-AcPE7BJFUXGN0_v9tuKg53B7t4ylPkVDjjBY9u0lrOGtBI4Z-808PORd504sLES1EFu6xyBwAF4dNmJ9d-uXHgbpGl0848EI-P-EblX0iIIafrjDxzLfW_da2QyRMD0StaeTys8_S14Xmu2apUS6bKrHzEFnrS4WaV2py3OwXJ5psExoqVc4kmX2Jb6nSAND5nokWoqL40rfnqJpngSRkOP_1YXxmY7SW7h7-0vBARxQ9hkBq9ndxftDUFj0onVQE2zUiEX59DPD3DpIbyBeEOhTuHSpr4-52StKlPzC_lIcj0RFXclyT3-drGgdISyB6P77d8ibZoYISRbv4MX73OW-cUH") + String(STATUS_TAP_RULE) + sxT("bfQJ26eNBS7victCju_t4RcjqB_BAn-GyEjdZDBvN6Ci5VHeLfsXDP5fjfazxnXMF0B3aW2o2q1UJfz5DJAJdt6KBmxNrrzINfdmX3sNbTzbL43R2jnL5RrpbZPRbNzsVf00p2ShH5rdFJHvQxopBtwaEPcfs5gSjr74M5-h2Vcbi0aHMTqGvoNGWGoXCnE5bwq8D-wdtfGp37z2YmzTCF4CekbTk_QuI6JoGXD9CDfu5O0J9ZbbnepQHW8EKC7idsFwcrIMrZwzKUA_6t1OSsXllS-gta0lS7zm7kG0g9zOjgxrmb-XvwoJEWZAc6Z8t7DQF2nG_jP5hSuKT_jwCc0jg6CZCH6TAeX-YMzYhngz4hyr_qKastGfd_yQ-3kOneKk8gtpxKM5uoeHo7beJRhZVRPvt4L84myGUaUwBE7rGg2Po50N1xzZz1WG2nTW09LKz54gtUGYxT57mod3E3-QJ_40vt13BJg3DxlFRfeG7h3i8A0i7x7Zz9Zxf97-JalcZ3djQ-xlDzziSMjZI-r04tEYRKi0b3IpVRMQOqWibOh_vrDqDCEakcZZ5IYyk3Z3lMl-YUTml9PPdmSPJtc8fdh355G6p7fU2zioHJBgS9Qn5JZI-RMsatCvw7HCKiMklnUCroV9MvlVIRIH243bbTrU9OgYfWjwIL6uPlBi8GS_oGqiebXg_CLdy5_m6h0kqdrfSLEFbD4f21Hk0RJzf_1rlpkf2OGde7HwH4HNEootXDpBAXuzbcBOHRiKJB6NSSVUk4VDBT0vA0UE0H5nSkaBn1PiPXGCtZlbqaCjb0T-bOwQh2l7V6RIW8DZctRxy2CV0M6XK64CEbSD4TyMOf46oLnplByI0wv5x85Bv8EZl49mP9HuO0V75YrFGQYSbI7_u7IME4OoToAI6GJOBaGStqFUqx2M0gVLoNaiJb1RlGgB0bCkuLs5q-y3lqLFGFIjE5szCqQ12CRoDLD-smq1MBCBGpxnKCVatVsqdFTDmd3T1Su-WyG2lZO_YZtXzmchBv9EnYP6RhpSCl-12yZZMYFJ96rbsp-AG5vxHAlc3tQRk_AksFOM-GYFWeJ_hMr7Cg0aWW-Cg6P4JE6o1gDJno1AELgX880zXHY_f3AyL-ZEF4hIXwgKjolrZsqQOeRodIwvHbdni9SokeWo8zQsBPmpjiZZw3ecRQducMeApn2mBFCw2_3UGj-py1lZZiA4P2k1XsuBEo3HbOh2f4WHpPr4uO1ZvX2NoHkTTqMhq4CTXt2vfYexcB32W_yNlPUW1ExeCbikJlnMfBADcjvnW1HKFoThYXdvS2jtKFQPq2V4wj9K3dhZuYF0p9AWvTKOmkn1Au0fqNz13wG5WE9ek2llaRPmhmUXa6bixor5iOKicC-_8_ZZqIR-xnrC0mxq0b93SQlAWb9cwKZm_bUbYq1qcqrZghcm7W1KXCdkkTsoLeSXnSQanPbWMZD6JLngCCkf0SEP4t7Yp4UlkPELZnppo76PqJgymOrcj6q-DbCCZB--YJu13YibYyc_YKRofHOMWxUw9v_sIvLrla4xqdOQ-10kEmIHy-mfCe9Q8Nhnb2ptDTKAZbgo8AM_zvnKiVIRCw9_KsYvkBgEO-vrtxgNcxm1QHYEulXHv6ANBZSELn1A9bDjziX0BR2zMKc6_wwRVG0QQmkCXRI7LFQfId5F_69gNaNEXl96MLUUJML03spyANjqzbYy9Y6f8bzAb5wojcPht5tjGV2vag-mioO34fNt_HlIWBuyloHdvJOM1AsL_C0_HbacAuF267NItclj103UkvyBeO5YryR0dUB6-XvzvBCzSdYarYMtXn-nWcyinC964Xh_ZSXUBsHs4OmzQHmUiv6VbKmaykegGaFXm_MGZk0Hh1x8EYJYhNKHfF6Sy4C2aeUGN8BlCl0eGrsFzvZ4bCJa6N_77K7MuCujUlk9O8uwj_ImCVhKK1sOJC-Ka-9kn9mved4mts7SeYPxAeOOlJkWPyUKAfSi3IQ5R0o5Rdag7Ji12vg8wqeNtKGTphHd1Y_ZAjPU3lPWUXo9tLK4_lOeATsxMSNBd9nqCAxWqEOT") + String(STATUS_TEX_WORDS) + sxT("AsJgN7ENUrjFwP8BIjFwyp8ByMkcm9ZCaH_6-G92475K9mIsEB-bp_cVqR7636EezgbXEmfmxcG5nIA07a5kddjC1eoh_wkPacF9mldVDwfphwDPJjTFLTFlmkTYVKCfzkV_XrkdmHFKRBZlHnXE_PbVNvvwST9foyd-oqNpaYt-dWqFWu6tUmFIGa9SkA4pwQbx1yBMbFEIVzA1G-uHKyp6NjqIocQMxlc7-hpyjA0guU4PQ1Hoq865r5cVnOl7yDtr8RUrRn-9qt5JoaxGBJEBHXE2c84GC4h0YHe7WZp0OZ3jq1Xpa0F_MHbtaVDbij1mXymFvPN7tA2TPg-C4wwc9U80cDFuxsBsId7yfZ__a9l9nrOSxeAQQH2B4qDlDXfSL9zmaOE0Xafqfaa2quh3gNVG-8sxKUaRt7FK-xbj8Rj5mT987b2HaERDnXn42kcdMr0pLDEDtNK6JaVhTmtnwA2QMooMfFuh51nzg_Tzy02R4qZtYyYzdKSVgGCA9c_S7X4j3tWo8ucUv9xxeiI65rTt3b8DlNZLEDnflpBW0RZw_45SAFgkpCtZKsPc8WjCKRoiCt7iUjdfSoYPRtlbLfXyGA79ZUTE9OF5FjP7kJt61Jw6uYXRfta9b80TPEulbvfsCDYOk2KVM7y-3xbMc--Z0BfFcu_rdPRNzTHw-ZmhGa7QH1gA2nEWAr2j5B11DTgqpYw4BrEEIb769-9H8b5ztZbLTZgRRm0l4KWmRvvt4Fg2VL-GmCbaWnxgC456bdEfAUE_5e6HomGqV12iraLQbwXV4kgQyd141V7rxsuhrAu4x3ahAEYX7Gw91gQOfrc9nVMLLNnmQmdFt_jEufYBmHa8iGZhgRlqaBTlwp3XJXsxGrE7JxGz_RcnvDqcDeWWLuztUveKmhfP3QiVEnI_iIpgWmvWUvZRLMielyRA2R4EvUxkjuayiFolCTXcqqZadqyVcXceMyIPPd8KxOrrRKRfJQAGdgxw68aafBLDMAkmlhCvEQ7SpAOaSUtxbIF1_Atr9FsD6jVwI5d9rQO6J_Yj10TX2Hiy3ZXw5ivo4n4ggyQOTiObn8Zi4EIrOv4aSEzoYs7Fh5Qk0P0j46YNR-aXKjzXjsp-gtu_OJ5KCNVdG5mwcgEf6I4dkzG-PCBT6NVOpyAePz2XGIny3s62VQ4565sv-Z_b-qKD2epaN3iQDpORqEkwMqIJ2dfExvy3Tc_bzDg4ALNySvhATOdDnWdpnpuvfMXZbHKBCCLcz8Dtj66UOvIaAaAm8hMbk_4sLTor90qo5xmw9iY-_2WchD0vqTE7DKU4BgZDoOuPSn80XDNcciBGa-LShOyex9Hao-E4IUBZU4RkIM7PLOv9JqFjbjWYBHr_rCXIr1dddU117B9O4Q7RC59XBGoHkfYRpEtq8mN5njQmXNWm-yvUq9b0Y9RidmrKqnM8jfIwnryOUlCYJJe2WITTOCf6YAjq9irTBq9bBAfeKS9XKtpHZPkI3kn4FDmbLqzv1YB-I1LiWHsHVEYJJu-wsRD71kIntWuy5E08feY_LtNfQkP8DEVlJhHX9qQGtyJBJic4yfa2u0I9ku8UgJJRy0HAygvZCPhOZaQLsan07MR7uNMOymd_GmWmnRe3l_p8F1CtUyVvGUr_oG-_zV50W-z5Q15CW2UFxTjcFpSNX0i5LrcFrPDarFOJbEVpfDSchgZpDapqlhm_8M_Sk89xvtKH_eVoVlmSYnixaWSHM_KKZbcIv4") + String(STATUS_WIDTH_RULE) + sxT("gZd8C1sPorpmp30a--xtHLEs_WNWlTNI_stqIe2bZmufWdYhpk1YMKrjp7MX_w4KRGEtk_C3bvAov0sfrmWw-I8xDxydWOnRLx8u8bU3hCdH2G543uwD2KwIfluKSJRUhPlL8FQ6OOTfy7EssRsgJaAQ") + String(STATUS_HTML_RULES) + sxT("kIeNojiE8wP6MpfgKupX1AosTEnpABjCRrVPrK0Aix0fqbcXTHnucNq85UJKi7MzPmDQ2yzcPzHPjcMwCJDVdkhxiBvUTdyM41z6FMY3URGSd6ox_Fiiteglc8l5lAleZyISaSVyQSm05UkOK0T8bswRp5dlsYg_e7mkQTJcnS4S3AmBs8xoM81bV_qkwSpvTXYIfAQol8MYHeUEMFFVQ83YWoLFvYDyP4SAb6qZ") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("jKuawLgPHFow_hBCc_61BSi1NDAz3ccAahfwLn1hZzukcS3bGT3MUMk2F0I") + String(STATUS_SIZES.pageCss) + sxT("BnfxJvlZxUzZL2VZDnAvXesWDAaV81jm9ev") + String(STATUS_SIZES.page) + sxT("in3H8AydpbjiQHb34mT29IRVhgK0bQ8BNfvTfXUT6Na") + String(STATUS_SIZES.strip) + sxT("EXf0UjqJO6-VqF4l-elGRvSyumjn_juW") + String(CARD_ROW_SIZE) + sxT("IhVck3c9"));
const SYSTEM = (sxT("o6WVL08fZlFXM8Nuw-O6fDARp05_HKmpRGQwixq2BirUE1rmSicANxxGUxRkJdoGNEL20ewvfQq_2Kz0qfqhLvPKui8wfAXrD_1rCk9a-xK13pzkd7koRYPa1R1V1GrW2XfmHLltwWJYPHgzcpTr3tVMjescPlZCLW4ehaq6DVzbmBGDNjk7AH3Bepl7Pf9rRkNC_daM9DKqzdJ4hu_5X0hbZVvmWE28pcrKM8CatgGtHm2PBuf1wNPm2N7UM-Sms-mFcjoBlMYgg8g85ZhNU-GILLhezDIEVgbmvKEru7XBrG0hxUr1qiPoPDudKlW8k2NwHFQLzyFIepHN6eVsfLkiYNeSr-XtWS5B8p-kHLsp5fSB6oF_fqJ5bVQRjDZnjpcJPj_P3mJmAOov-rBuKnxdG4fgfF5TJIWpnPRjgolvNj5J7g42AL5wOliURA12T494o33KUumSagnN4Y3k9--qVnT3_qIq5d8JNlbTavMnHJRsZtCqAqgoR-288BjygNhkjb2trFT7rvrhylC282L1M-_x2LH5tnp8Vy5OQMXjLkQ8XnnaHncOj899QoFm8bGqWIdiRYmHxy_b62Dj8PMKBp3sMTwGiv7xCT5eskqqW6D5Z6veYtsWsWEiHI-1R_hRuDKbSB9Psu4SvfC5K-JMV5ctqTfVWkYgG7WljLszClOYVkWcgDHJz84U-9o-iUMje6gma-NS0O9BAZ-jIcbXqRgIoWK9JM5eSqugZV0GhlDuDIHiNmBxydx4StklurS8DHbSvF_Cf8YWaBo_3w1SHeo8-nY5uOjO04WtQT0NBO0vtrRBtV_VyV7QJxHDWJqjVNUPcRLde8cPA9Bx0PJwrvPjPmHFKQIGKWFq6YH9aZvuz8TQPn0DJtkSPphXFLJJ4rsCZBfBNK8Pa7uf4UBJgVHXKZB7h7BSt8TFqqDO4Ls_eBV8uSP6xzZQrKy1pbCCjXBBVHg6O4mW") + String(CARD_DRAW_RULES) + sxT("nN9RnPqsPqR3kInU1FUbJlVFS74uPEJDwHVGp9qSwus6f9ns1IIwjF72UNmjSVEC6_T-MhzpY5aVjOnu3_McaFYBA-iT1J89PzPzsJSneay60rWLzuNWS5s-eJbTolyecaDqmwLcgTPj1f_0eXMvuB5Ynde5Iv4SYCZfkn97i6y4Bp3K"));
const cut = (value, max) => String(value ?? "").trim().slice(0, max);
const planForDraw = plan => ({ vars: plan.vars, lists: plan.lists.map(({ start, ...list }) => ({ ...list, start: Object.keys(start || {}) })), pages: plan.pages });
function buildCardDrawRequest({ plan, look = 0, card = {}, wish = "", last = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !plan?.vars?.length)
        throw new Error(sxT("h0v1OvCD8t3h7-A-uPCmF4fsJHohkoEEtTmZSd5FwBv2iWkG"));
    const want = cut(wish, CARD_BAR_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = { plan: planForDraw(plan), look: chosen, card: { name: cut(card?.name, CARD_BAR_LIMITS.name), text: cut(card?.text, 8000) } };
    if (want)
        data.wish = want;
    const again = cut(last, 300);
    if (again)
        data.last = again;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_DRAW_MAX_TOKENS };
}
function cardSlots(plan) {
    return new Set([sxT("p8Nr44"), sxT("tZpK4I"), ...plan.vars.map(one => one.name), ...plan.lists.flatMap(list => [sxT("XPG"), sxT("T79"), ...list.fields.map(field => field.name)].map(name => `${list.name}.${name}`))]);
}
const has = (html, slot) => html.includes(`[[${slot}]]`);
const row = (label, slot) => ("<div class=\"sx-row\" data-v=\"[[" + String(slot) + "]]\">" + String(label) + sxT("dmYxdwZa") + String(slot) + "]]</div>");
const listBlock = list => ("<div class=\"sx-list\" data-v=\"[[" + String(list.name) + sxT("lvXtax-RH_143s1q") + String(list.name) + "<div class=\"sx-row\" data-sxeach=\"" + String(list.name) + "\">[[" + String(list.name) + sxT("BALn-ovDAS4") + String(list.fields.map(field => ` · [[${list.name}.${field.name}]]`).join("")) + "</div></div>");
const plainOne = (plan, name) => { const list = plan.lists.find(one => one.name === name); return list ? listBlock(list) : row(name, name); };
function appendInside(html, attr, value, extra) {
    const range = elementRange(html, attr, value);
    if (!range)
        return html + extra;
    const close = html.lastIndexOf("</", range[1] - 1);
    return close > range[0] ? html.slice(0, close) + extra + html.slice(close) : html + extra;
}
function parseCardDraw(raw, plan, look = 0) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const parts = { css: pick(text, "css"), full: pick(text, "full"), strip: pick(text, "strip") };
    const missing = Object.entries(parts).filter(([, value]) => !value).map(([key]) => key);
    if (missing.length)
        throw rejected((sxT("_F9TpGYw4fxFvchPIDNcoeK0taf") + String(missing.join(sxT("4qk"))) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("2ia7DuRRebfSnzk0JoHbYU_g") + String(missing.map(key => `<${key}>`).join(sxT("4qk"))) + sxT("96QW1nHt3pqIrWjYxFuZyNMiPR41_gcR-XBc-8UY8pFPMSNmfi5fUy")));
    const cleaned = cleanStatusHtml(parts.full);
    const small = cleanStatusHtml(parts.strip);
    const css = cleanStatusCss([parts.css, cleaned.css, small.css].join("\n"));
    const names = new Set(plan.lists.map(list => list.name));
    let full = cleaned.html.replace(/\sdata-sxeach="([^"]*)"/g, (whole, name) => (names.has(name) ? whole : ""));
    const strip = small.html.replace(/\sdata-sxeach="[^"]*"/g, "");
    for (const list of plan.lists) {
        const range = elementRange(full, "data-sxeach", list.name);
        if (!range)
            continue;
        const at = full.indexOf(">", range[0]) + 1;
        full = full.slice(0, at) + full.slice(at, range[1]).replace(/\sdata-sxeach="[^"]*"/g, "") + full.slice(range[1]);
    }
    full = full.replace(/\s+data-sx(?:on|off)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/gi, "");
    const face = !!plan.looks[look]?.face;
    let seen = false;
    full = full.replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), whole => (!face || seen ? "" : ((seen = true), whole)));
    if (face && !seen)
        full = (sxT("d80A3_XFSS9LWVRjsuGTuVCZ6hJcbECRN1M65EMBX92eAAMEXr5bSuQAwjDbESyCzK7OsEq8IURacTv1OtVGII") + String(full));
    const hasAttr = (name, value) => new RegExp(`\\s${name}="${value}"`).test(full);
    plan.pages.forEach((page, index) => {
        if (!hasAttr("data-sxpg", index + 2))
            full += `<div class="sx-pg" data-sxpg="${index + 2}"></div>`;
    });
    if (!has(full, sxT("p8Nr44")) && !has(strip, sxT("p8Nr44")))
        full = `${row(sxT("p8Nr44"), sxT("p8Nr44"))}${full}`;
    for (const one of [...plan.vars, ...plan.lists]) {
        const there = one.fields ? !!elementRange(full, "data-sxeach", one.name) && has(full, ("" + String(one.name) + sxT("Auu1qI"))) : has(full, one.name);
        if (there)
            continue;
        const page = plan.pages.findIndex(item => item.holds.includes(one.name)) + 2;
        full = page >= 2 ? appendInside(full, "data-sxpg", page, plainOne(plan, one.name)) : hasAttr("data-sxpg", 1) ? appendInside(full, "data-sxpg", 1, plainOne(plan, one.name)) : full + plainOne(plan, one.name);
    }
    const numbers = plan.pages.map((_, index) => index + 2);
    if (numbers.length) {
        if (numbers.some(n => !hasAttr("data-sxto", n)) || !hasAttr("data-sxto", 1))
            full += (sxT("-hx3Kl0og--vQx9AgTRZgR6H61staw4y-1uthM6HIKS6KwowTNHYXqhGmFT2xS6lD1CI5s1dAnQXLhPkdu-NXC0l1OX4FTWOXeFdWO08g3oBHoHI9-8KMGln7WzGVITWPp6ZN4") + String(numbers.map(n => `<span data-sxto="${n}">${plan.pages[n - 2].name}</span>`).join("")) + "</div>");
        full = full.replace(/(<[a-zA-Z][^<>]*?\sdata-sxto="1")/g, "$1 data-sxon");
    }
    const known = cardSlots(plan);
    const tidy = html => html.replace(/\[\[([^\]]{1,24})\]\]/g, (whole, slot) => (known.has(slot.trim()) ? `[[${slot.trim()}]]` : ""));
    const out = { css, full: tidy(full), strip: tidy(strip).replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), "") };
    if (!/\[\[/.test(out.strip))
        out.strip = `<span>${plan.vars[0].kind === sxT("VNa") ? "" : `${plan.vars[0].name} `}[[${plan.vars[0].name}]]</span> ${out.strip}`.trim();
    const caps = cardCaps(plan);
    const over = Object.entries(caps).filter(([key, cap]) => out[key].length > cap);
    if (over.length) {
        throw rejected((sxT("ohblia2kMl39D3G_") + String(over.map(([key, cap]) => ("" + String(PART_NAMES[key]) + sxT("BByBEVla") + String(out[key].length) + sxT("afTlhLGuUG-k1lYq") + String(cap) + sxT("v_cnTw"))).join(sxT("sF7"))) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key]) => ("<" + String(key) + "> " + String(out[key].length) + sxT("afTlhLkuCDlNyVYq") + String(STATUS_SIZES[key] + (key === "strip" ? 0 : plan.pages.length * (key === "css" ? STATUS_SIZES.pageCss : STATUS_SIZES.page))) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    }
    if (!out.css)
        throw rejected(sxT("vht_A0KenxX77luE1WVAa0p_1CuYw8GOfmBenhdQ7jITm4"), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return out;
}
export { CARD_DRAW_RULES, CARD_ROW_SIZE, buildCardDrawRequest, cardCaps, cardSlots, parseCardDraw, planForDraw };
