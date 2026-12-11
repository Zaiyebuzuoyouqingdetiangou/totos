import { sxT } from "../../../textTable.js?v=0.31.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.31.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.31.0";
import { STATUS_LIMITS, statusKeep, statusPages } from "./statusBar.js?v=0.31.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 6000, full: 4500, strip: 600, item: 400, page: 2000 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PAGE_CAP = 4000;
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const pageSlot = (n, m) => (sxT("6Y8") + String(n) + sxT("F7a") + String(m));
export const STATUS_DRAW_RULES = (sxT("1KvMpcc1OUiv4K61WuCSy3Jyfuzt-X8Vk1NvKVyv2k3mSfwH53LmfW3SP61lBMzpVH3ouV8iGWy0LGLryVbrXTw2OEF7CaG-NnsTbpftgVvJsHKC8uu1V5oozmg59P6heiseyyZHsS5wjNSRf866oN_MARy0WeQ6jeoFWYKwe3GWudFoszBUENgZN83Uk6j4z4r5_QxxGqNEUxnkU9lNaLyI6SaYxMQ3rqT3G_HzfLaCtymI4I6MphKhZXRMHp70KqeuNXPEfUcCbFS1UtNzROm36EB9dYNnkUvawKrTtulPDzOtYJHflDEGvBS6EikG6YtzzAEfMd-fQqfTZhF0g1z_lmDNX8QX1A0fFJ9WdJXaahlTYZZmjso2JjmMFs2g_ZtaUFYQXsERluYZXedcaEMZ65zuAAJ3u91jSEuTMosSj4n3Vl59zw3gx-f6dm1bEim3x-SN55njWzdmV9iJG-SRjF2kXL5Kll572hVVcsBNjGgU8zBMJTXMDIQL5My6UA4mmbd_JkF52x3gIDnXoZhm_MtXHLJFpS86RC6UAoeH1W1pfdGiWPzsJk1qXUMyKMprsc8jTiKhJosqRYL5x_LbUOay-kwLZXlUoST9YU_MmnRm_yTRjysMSg3LKm1SpsGyUlY0KMCBWvU8TIW1E5GgRtntafQu3ZhHdWq8cdeoHHJa3p8pBAKP3-Zxe9eIRsma-dShAEadhEg-s2RGAHEydq8Fe2NPLt-5gAgfFr_5yBmY3lNZ6TFKKw9hx430MdV7jS51L_3Y3Gy2qURK5bGFI7pVIhk29-oijWODRVp2lVEFM235wClkZURxsvna7x1YIPyYil-7oJk7Xn4aPzLQoNfqGqzX9MFQPICoeXqFL1esqTuuUp2rPrqkqjd4IhR709ExLNd7pQqoIQnBcxNCWpOPJ1NSIsrx0nEy3gcMBay_xIYjpJkuHdpCyE10CUst95ZvFphqidG2dKW-q2QJAjW1PLL037J88GiEvm65gJiL7GGU_76H1CdH49Nvtpcml4Wi-15PcpZBJkoWlYRIxUs0F9NYxHg1FZK04tplcLesobQjDI9QXDyisuZRThDHiTnfGifEidfI2dKeqMKWehxX-ReLhqhn-5E27gxi2rdY5HI0oIsVwOOatGgTdpxVB7da4vgIco0naxl1HT4IgQMDlELpV8hx6Hhz-Ilm4R3djCKdrv4dD-A_-yCER7ey3grOafui0rgmNwPOK9EJQh_W0971AipL09phUOPe8ZQeCKVKcvOMtNhQokRxuBADbO4HN2Tq8lH9lwzOuaBg4IRQpb3ZGrQEKUAROlGG9oT4ALa719f4s99Ag4H_94XklTuMozGeosaWcYdlaHhKLHhv4-8-nvU1Gnnn6pfqqlps-F0TtthbnVdMnZqgW-x0AO2TSkW1jnYGPPcA0qy_ZEnpUPdRzTpUl1XDTAzZZ3YaKZ1-0uVqriwOsKSVuFO-deVv6aTv3gTVFDwEOp_NFrzuWDUGIogf0mYI4bTMoL4k6W-GTWkI4TbdnNUnaR5_YIQO-NuamM9CGq6TJtZT-7arb2c_gLTIQipVIfFGzdaowkLVdS4bR2fv8a-x3GR9xuCZFIcNr9mViuiXkX36JpS1iNFo_BNOgdPydFU_hsheKEdK1MEGcHEg0gSAxRTs-lEN3qwNMJlJxLU7iKoz-6gPlX3Ge2ZQKaOOJocojcqKBbBoUI6wNCuO74-8sVs8j9Yc1xL4UcaGK2gkjpAa_sGO-hvnF4nI_HR-OKuq_WqgUXsfakb3pmNZXpM8SRSlWPnN_BSbhPLL_7efpeQLY6spltbRAKTytRj0pdcLIMbaCMHNoGlatMkYA1B8dnZ9SdeB_DRi5sh4KzJuUg1vqwPFe45A4Uyw7ny6epoMzgvx27E72KER0aH1IpO7pyAqPlXOG1UlwnLO2ezO5rtz-PS4sd8Tf6SMstJtLwccs2BcdkdhY3uDdQX0j4iBad9nWYd9TP0_gBs91GksALw6zO_BSRN051lWokshwtcWpA7b90qCReoI6oA2tgzM9Egnf6hN7D5ryTbrgjgGVoZK8t06qilOamKxn5XDtKfTYhxf9_qFZJ3kUl_Q5QHKs-XPFDstdzPmit7jyEuWXEmQb4riCQAloZuU-0SGGrh5AX5g_wrdGlUU6oMFz-Q4K7tRzJregetrMR4OgkNpnaEz6HdhI24Qrl5POakvWN_HgeSQsEnXu8QOzCuljU91LkXmbAZARpaQW7EKcFNbzwl4m0PQv4WceKYWl5Zu5KsIx5yjTh1sbitm8bo8u_dTBVEhq7uHB601cna2Mlcnxb1R0czuvOdgZVK4h3z45k_qt-ryNPG6HO1effBas60UFH-ZrSHnjFsGRA1dMhN6DkqPtYNl_8hUUfUx-Onz_V_bISRO4naB1g3EhGMwmuYLxCBfjap19fj7GbF6PAJ90Ry-Uw8RyEW6tPR69iMmFaTiGIhJ8GN-t06dLdbinm1q9vdIp6pzJOkGnbGRcUCofUr-wn5wPEp4_kcbOUX9Oh4w1Gk5l-qz7kJGTYvLJaqBcQusPJ9IMqZ0ykrVuHc4OGtpkmwdZ9vvmDETMt6nx8aET4J49-NZ1ASIqMA04KZJD4Jg0Q3oz1T6_fQPFDjZjYkY-X8fPlUtRjNbE-JNW5vzXk-qgYKH-hOzdwydv2aQJWjKuTani5gbCwCLqqy38RCcoJydDX70e8dwkDsL4MMvETXsHe7DpYRpbVKMIh35C7uob8P_dL3MblXPuY3-PW1MIrzADHrSYHSi-xQlMhbKYZd7ku7aKX90WBDvs8MYufzqAjDNLG88NRtJbKDpz36EnBKhz6KSnvOjCBfXFZQSlHDmCtfyjBL7ilBEVomvsCb2-NcCvZ9i3LbnqIkd0iMBQibvIcjYm4Avf5sQw-rLDCUiBUbLjbT4vfQ6uk580MaJG6-rCtqp9ZrOKkvX6tjUKiCZR514c_Lv0rM6AEn2AtcvTJJqDl-d-4fW7Pf-IaycrkuVnfw7oIl68GYAICGmO09r9YiCsQOBXUzp3_sAmylU4IEncN0HQ3WxlVzLxvJksVoznSVRzP_fcnW1OAzCPNlsZvDC8DByBsTI9Z1FJGbDSVSUQ56WHy0hFK1COxj5yRSyZ8BaBgomKxXcj50HQLktxbvmnOkrx7xh4WE-zJJYL7tJpnGX0bleBQGxuGIaHaO_sjI8UAjcac23FegFjgGJ9WV7JQw1MdyQGyMXt_a38jMnZwdymOk2xIzb1z1eYbBNTskM5B_ehEdqttQPbYtPaIUvyuZwpBtLFdpOz3YdN14zJBVrCnNQGlrvrfhMXhPIeZiqNNI6qxlDFxCBNlhXQOMA514bl7s3vc4AzdkNPFrlZV3lO8m1r4HVAUWJe6Sc4Znk98Yanz-4RUYzkTaYFAutxmPRSHKwwQ4IeFL4mEWnL7CppUccrHE-PVoDSRLBbpNhK4L34IOkCSTlZq-ioTNAHeQ5ifVZmSyd6GJrR9gCJ7B5N8ZUp9ChWXLdRmBGVEt5Ywj9qZR7YlCfO--G0jKrog8waQD6h6RUjCc6EUb3pxR6apy2neWhfE6kqy3QLYTVP7ttnsZBDD0t5FGDekD-sxKeDUWs313RpRkPz1TOiyDkr3bJWDXDeYs1luVGLfLmurVZniQlu65DDTNB-IaDI3mAzpxQNhqQIWKLQc3SIscqdqVa2glTDH5wpTFlemMqsRomzMY6iJ1uBKmyzX2DiRDinTGUt7b3w7oAFGgBYeLspZCmNrQveTvAH0ioIOiQgOxQkqF-PvtBqm-GY40VPyDvDSRB5jqEqJiqyFHjkDjOQOALM6dJLeo_E6W51nX5sUabB_VfQ4-sHNGRoiCusYufo9rqz1663EINWQUg3yKnnuPzPDnACOzn-xXLJ4n6JEp3CAtnEFz-9qDpr1aP8fjwKDUBvSzoNIVTUao8Rzaq1zx4s9siCljxHC8ZeVtokOE7blHzo5NJ3uVROfMZJh_i0XQAJgPb7d5yS6zx2ZFWngpghM_REN04tnBi3blb9EynyfMhP6bAnmUoeIoFiLh1SyGZDeJUCMjkCopnuvbEZBINw55HEfZyzeqtAxxB5Z4TDhK9PgcOKTHyJVPX8lyZKO02MmbBMjkm0QCUlarQI0nPMBNMLQYi-n5M97-zmGsFQx8mzcR3FOK9vYKJXlBGR4H_DHdXowK6w4bLZPm3ADP4OfuZiC0GLRHl0k4YmiwaFcPipy9A5NpIwjKN4f66rh8BfbprzDfFzAlqaM9fMuDQb2dlvIEGiYraSbC6TrE3dWh1xWII79cabD6cabeL4lENwN0IDHWyGYC85eIrZ67kR5i4B7bKZv7rlGf-WeDw6yBi0jVLCtioFLE2ukjQlTWamh7pzah9sOb7DdCOMNJWAjtdEZMlU0bodqioTzxF5TR2XEyB7BWoHlvkRKi4198Sa0_ZeyAwS25oQ3sZrn2pUdsgHr6TCYU0DaezqSFJOdNxrZ9MRnrQIVzeAK1XI_TlUXIVH7uQ08OreA_eaTMGuHZduXkozS0aBzEKVUTjfw1epf9IPBlxQZh5UkIdGkwEUHX6nyI8BEZxfqj6tWua8DbbYbIwFhXnUYDsm8Cpv0yNvvoccj_BJMIhLb6Iy9cNEDozIEsKo5r8xueQPsbx0E9IGSqdYw1KjyKqZZOh8AhswQF2LKk2adWISIQdn2-T8KCCDFyVfohM8WgRsAvWsp4qxy9lxtPxhMBCSRj3u9YFxmajHu3Pp9kAaXsF2w86a1pXm1DIDzg9GA4H4_Zw0FBF20vduBZ9BbR8qd_ZUwGuiLD_ejtv_lV5G5ntlYojmNzVzd6438TmzyddcNomx7jLGJg14YNf-17ZoAvoiusd_a1Gt1aXwaSs470dJ07_Yxpqoqv2Xt_H-BWjAz9ivp-Bgev_CEq1mjiZkRWb5sglYOohmhlJTF4-tH5kmVlsuh1xe5bJZZ-YE59pSFUNJ90Av5wAp9la6fFvlz3bKqr8T2PxoetsIiqq3BUuKXNFW82J3FdW3Bx6yNJEOmk2ZkDWa6Lr0e8lM4bN-1Xegbpz47JZvckBBg2ObKdf0WRqQPccRtFwB299a-R1OSsHrHTJu08oEubEqxPj0MZz9gcjFHL-jvrDhNT4U1rT1_e2x7KQqF2DsJKZsXtIo-MMisdTlq_Uh-G2TiFSehJvbp3o-nfTndnLJlvvuOibALcQVnbkO5x50PkiGOsudMQCjJAd9ox-t1gqoK0gpRBD-lxEEQcCEWcVXLYaZ3eqiXg-o_FJYsRC3YtWNUxGvF2-nbmoqcQS9GmZHoS46P6ziuRMo97F445Bi_PWNcIF9sIef9soCkHmXfG6XClvooDdqLL66tA4r0j3v5EPDwP8leO78ac9qlLN0rqpkrbLgSq4rLWsLg7pgOpgxMQcE0tbNZs7Z40g-WvO4fPnAGTssPBF3-hrGn9Dl6QacquDbAL0GGzaoHq5H8zzmz0eWnGftd929EGZoetX6WQEJ_YwqArJ4vrjOfGe1UYuw75E5g_WngyiZGfmjWdwnzHX967gc3kBGxHzCpWCG3nSKeqodazSqzT_7hpjbeRdtJXuYU1NiDCQFWYFGsfuRr0SNS-_ArKP7FmHbiRDT9j3nFObHLexSUaSVK5dVtqV_ryMtzUxHU2wDatd5_eI1qIRtF2JFbsgRVFwTkBIR_6GaiZWzIcLPbzSbKZ6Eph5_-Z90H7TD7zMJyZdobNBw-Cr0hm1ObHuAvPDb6Cjk4LLcRGNHKhJpxh8BDEBGrhbaMER72FVkYQsaUKKxQgezEvA8PsTzQ1iR3rFat8kDKGpn-Dl0oVRS1X7O6pmZngROFMcnO4_lkS8hs0XrucmaLtCzuuuOw1_zkA3xlq3lQQV86Who1SgE9HgniEwd8ElMoWe8NfM56YHLRHH-MJmWreJJjXPDKnUmA1WN3T-AZXtgNkVMg10tSiSTg_gXzvyVLjoLl6szaAaSGhC5OLkUllIU-F913vZby4UijxdBL0Q-EDfxI1TV1osAcc6WNiCl0p3WGrYC1ggjaexjWsfAOCgHIerB_EhwYXZXV222XJd0aC9iAaC3-fDiVPOuW-Kzbr4IaeaAfTkFOU7JRllvgKMiuFKFteg-cn0CU12Jt6LkrSeRNRrVkDlCG5knjJajqqbU5c-F5_Y_z-tceDVlkIYV-mF8d3oVM7a8f3tZc7ZIKPNeVjMdz5Yk0QeXlRWrRv3pYke0Ided2l5oxhVTOGryq_KucPD0WkioLU6bkOQnDVJpcDRSMxPb77_LtDsw7-MOJLK3mJsmsrvEtpxSYkoQ-NasREmIr6iqBuT10YcPcS7NUntHBZNc23mCuzzG2bn3zzWpTExaftdZ0wpc-EEpZ2Qfg_zbfTdN-o2WsMKoNOM_G458ARP8u2xZeVr3aXpzK_YN2cVPyG5r8Wa94WIaAMwLLyTA08QyR5awWdDW5tDk-Qvpscuvnm9yiVhUgaNCj1AtwrFFJtppWFMRfRCDYZHkUWi10NEnCND-FIU7JFPNw4TAiLB1as8H3WH-6YbXRqkVAcDxwvXkzsb5dIMpNMhernTVM9AQWdaQGcORaZn-FK_AysNJNUelDWPhWhgnAG_VTxq1vldjricJat7cR5voCLZ0Hl3w3D7LKJjLI3Hzrg3QkVvkgKZxJpaUI4H6UWmCdPoXjyenCbthrO6uS4a0L21mWs1F-Hc4efNPwlaL8z-bRB5ynPvsys64JikEKHwclUCRmn7LDrppqKtQ8SPwwe4KqvCwIxmoDEL5cJQlkBjCq4JPF1UwKUz4VS3Y5rvVN8NOrtLlwgjRCeYHbjfaDa3dyNOV8zaA7ug3RsAVIM3ije4SOEvx6YJG3gdOwrR0-LrUJ5kSgvdahHWcFwyDTN9FUe14qBZYh9jfRKCp9IbZED8ARpcZFNYJ0m2OK0MaSsOsnqD-CnGrrn-UUjH5gPqHeS2pcs20B8OyiKqKGlDnDThrNRNHFWgpj-0uVet1iDqlWeBz63C2S9OnVvwnhNbHQ27rSHuFxyG3DeDLjt4y5WFBdfA_FETa5qYQfRahMgD4VWX__q2hyh1xeXnPSILMX7f7VJAu8lX6s2rCw-XLiXs_jZGqbBcItIe7tSjELp9_7UJEsRaxNN19ktQoQ2fH7nJJ8sV1ryT0LFe8JgSF1Yrp2p1f4qWuOOhL9BWjUIi28v4z07jIjUJ64kVq0jO5HS-WHWAaJn54NbfBevoGMbFaiMkNFjqchaUhJE3ah4-ESAaSnx2A3DwynNZRhs_42qfmcDXVztX2iWTb07FWwdOlbc4tnde5R0pKGlh28g-q89eQ8oM56LJ4b8mVBHQktCPTni0qrsKpRE7EPFiTPYo6jsuIDG1ocfPiS3ziWKro6yKZ8Aesc-He0iPTpq1N5F4x7eca6ZHLh3bkhR5KBRU2hayJA06K5OWkhP3y9W0TROOUt-aCFxYbr0QOjyWSZHaT3XtGT9093yxJ_hcX6Q_3t9T4mkjmxoErVzy8D71S8KMxk3z8TR4IWYv5Tq-WbNXa2CjUlB3JhfZjeL6xMRGSjVSfd1r20CJ-36x-1du22h_qv9kHCBB-NAoXIfalRnUQ4NBa68yezWu5_VkI2182diH-ntNce4xRsRSpQxk3sOF0334bYIakVYn3OyqTx3KD_-kwm7bvGfDlPldFR0CHCoEmYeSv_LR45T6m4fcrC9B3fOtsaoTLLn6ttEJIia8-awTfT7aXp-X5Qf9R3vOaydnNpeUec2fDNit7JL8EaKixmTJb7htCzUI2uHqW_-kXmX6w5H6iIVFt5CokVVdMf8l7FByVZLg7ceyNp92TLmTlqx2t2nm71lHjnya14P0orxY1NVg2s8PyFS4gCcopy0g6tSGuevE1zQNZpdkkYFgfeoN3LM3v27L0Q4eNgMLNQrqAxCw5SRNErbyQpXK4BFGhatZyINm0j6GcEDpMxCObmkA4ofH5nxU39n9lNzxDJQQSMVwTIzl2l9sllEW_2eh3hVwKTpxqDreoVxlrE4QpuXkifv1AKFKgZiic2GxpvRyEzgcb5fKDEFVuZAGaT-p60cl5ftwl8IV81FBNcOjWr1kXuKEDq5FgitxoorwVFcTg4cBw9R3SmEkKPxziTqZ-pvkROqXBc3lAqf8piVbF5SqkiYsohDgf9DGQy3PR9525CeD51Pc4AUqR43F8mOznYXAfHp3FGNziAISsMKfEEBTpXwCXmjn1e_aEUpr-eTBH9r8jONEWu_7AsAa8bo-l5kuEc-43s91iH2pzSiEPlGjoFa2AZjQumWd5wcCaUNZPUJ88x7CHn_8n1niRkq0xb5sPxWYHmrBPT-XFwsIAbA4WSAnHF4wXEeHPTQX1EnCFq68yg8WbSIlQIk26f2wsRKXb5DiCRXRXoxL_M-beZ2FuJFL9keeK8Q8dKDt0yCptzDLP-1ySUmKHHVFlYcrB9jBYSJLDNFILIlIy1PIQCsSzxAK2cz29gwKzbKz-7zUCQaxrOwCahCGukLZyBFlI6iUS50WJeygc6NfwHGfaW8XC-xnObW208FQgecXXeImsY1T0z9aNOZhw1KJNL1XgXbfeLvxExxFnLVuUGAirX7PRNwKCvEZcmZ5d1B52zfXp0YMBOrvkCfUpTSrbsG2jVEa8uX2lNZNF9cDzGa4XLtkKUjokDtg3BedcoEsFddHAzEkcqzXghvlhKMKyQjm6KB5-Cinw_3kr8ukpcjn6AvEAtKFm7l9eCEuN2_8-u7KfoWMrlusrpR1orxdxhlAQYJ7Xs-lv-Lw-Yf7S04jMj3RvMYENpZlBwwv-KiHxCttaDwp7wC6RxaMfcxn0OSwiqzzMZtR7tJXkNVzI1HL9ehgW2qzQ1UCcefMpn0MmHvOGTtAbDM52C4t2DV2OwyO7qTkDO1DRN1CTo0GWfanW-asI-8uAts-onJf5QxqqJBRVfuLfN2jOi_Z8XrgTHN2zs0Vh8UkNuOiHvs1N_KDsj_r5zMBhCZ4n3dnX4q8miYoN3Z6ASO8Al0fCFqKa9Hq_sk14VG823wMzy1j2Q2VuBwjeOSh3ZlWQiRqH5yRsVllJfrZd65-sSIz6jdipStLKFI2s1J8wh-eWa7bLQAv-XivGP1iSnFmW7d1R5ZQLT5FNo6UIlrZBK8-crHc8B65YTpi4u4B8gV1JcTam_w6LcEXBuFsENMHda0-29NMEl4NNbT81IGK3qg48wCcPKZMijfRCeqxbtsYH5c8djo733NnBLeEbOaDyEX7McY_7jyTQWReDkAHoAereohMJdFc2bLehgedkN8332QrYs3R7J3uAMTc6tIX1KH9Z3JeX-hdNOEQRYFqUDZZ8ca7C4GA2lMe7sD5LMl6zhsk_93t3ReibActvArvM7HkTa99cJwkJIRm7lV8katYqwdt3fGKmTaZNWb2vPla4grDNmSZtsGFIy6lZ1l0GyO-pJ8Yq4hoWnJP-yMjnSlXq037YMO38g35GrzwiZ81jm11_YmqF9JupAlLxqa42DXzUrTMJ3PCsGD7_H3i2b9iMgrJmMsah73z8xdzhVskkpVngrsrh2vg5zahQ9ukl7oVzifPzRQ90hn27W-umSdj72HB4vzwRaA7rKupM5FhrSabOza-n22Tc-uz8c_L0_AvjrptKX1mygWJ5EkcjLEQHYy1q1shwvRGCm_1XmQonOvJt0Sm4t8REZjxNyTdqARViGwld68EGLKt-Yox0IeOQ5BFS1NjTJzG76pejPTFTjTmSX6-dEisnvMfNGvzPjyuzimdz-lIYgH7hDTHrjjdpaBG4pG6cakQQtg-C9OgzzV6KFgUS26Uc7ywg-uKJjw9JiZgV5h1iCJ_SDbs3ugV3ndguoaImG2XPwNxv3H2rP9mvExilHQVOWaVRhlI21G8DNYvVJRGpfrK-SnSpV8fHOUUAzNKkP0Smb6M9XPjIBsC8C3mRDGiZcgzRf-zPwXNykxYJshyjaSiMZijU0IJhajGKdkdTsT03290SnBq4L4siBbfpDlAqRHwpUL1gsQ8QGZQ91aC2mLl6W3v4bZI12ekn5z_e6yRhgNIEC8JCc4vVDbd3A0f55tF910E2fJ2JXDliGhKhez9WywZcNT6yTl_Fes3rk14a5myGC2xBdsV72bEfYTvreGmmpKpbcKx6hfELp1JX6nEby963EAWEXdp2jwUK4SYo_v8pmAjf6k2Cgds8WrMzqc7-Yf3SG19ydFC7Rmgq5oSgeSD7cUJ1hwOpguEEKAsYY4C4H2fm63TI5oevHX0MAyF1PI4NFg_bQUUFS9YluvVIl5rZ1gWBIoB5cGsUIgAIbvDr9T9QiSyu9by6OGUwuXaXBs2ZhFWzBAnnXLSRvLLunWUi-igCNdzfY8AmPd0ghUy3xM7srev52j41a47UUtP_b8lVHJl7qwjR9SHl-0lLDNlo8F3xOiuaUDswc7qQFsKVWXaoRg1gXsZASmjPNFP59XXX6ZZXcz5UApULd1KT_A22jRoce02lGedez1WnPVuLB3yZRd_eCrEguP3pj_csvPws3-wHAjO3K3g5xtEg2PefC-_nRadAUhSMkT-KGyEDpxBj_oaKH1VF8Jky-U0FOQBQsmX3uIj5knbhyVZnJ_fR8FfNqPxiZU0osYLS-cxEuDikW4d3gTWlWBnl9W3j62NRVlvAzosN6mWC64BuM0KDxmCljScyfw2GzZSKy9-6j80j8rKvxa7Osn2AjCa2AGv3EBYa0RGd8VuPw2NwuQI7MPPh1ie8aZ0gmHYBkpUcPG9tVTczSQLcvJg1BQvLxrXEPETtE_SCBf4tCvvmHJseDI5KDvrnwf") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcoiXe8FUpeHPKlAQLi7p5O7tFlL1N5cbjmb") + String(STATUS_SIZES.page) + sxT("in3H8AydpbjiQHb34mT29IRVhgK0bQ8BNfvTfXUT6Na") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
const SYSTEM = (sxT("OKPbYIgoeuoudz2twn-HRS_aCy2VBvsNQ2_f6ZOnS_WvqBZ6TCqm_f3Uwz5REb3Q5EWxKR2dazCge_DtOjzEDodMYS5rev7sHAZvOT9cCUD5G61SfRP4tHeKEGJhKgGPhKrOdeXT1RhEOz9MrzRc7VnmYaS_Qq53tZNicSvxPkI_kBmZOPMe8y4FSuNz_wcOg_rxTT3bV618QEvAXvLVj9IviWTRb3NVS3EbUl9wrSaBUgJQpkuUBY6dTfBo28MfrzmxpfW_NpLHvbB9tjlxLULXjLEhwQ1o2XmjKyHfundaiRSzA8_kNIadEwDb0CY0venaS0Q5n5-x5-GA_WKBtVxttlr9XFN5ZcvyHByd89E_9uVt0oaXmBCrh2pu06ZpxB5awP-C6zw_bUapcrwc_PMQEluC6dhUVpzpP_sR281YFWzYd2iKCgizVb4Z9RHvhjkP2uaDThC4MaYXUGlfd5IzlwXdjqE3oQw935KCI6Ajwgok4uGashjISnuNDnsddZ7D4lFZnn7OAoJLNNtI8ETfKLD6VS3e05ro2wqRQ6yCsC3cVX07REWl7e98cjveRasFhinOhUDrbVDcmkzZMArlbbe9-bqNEFrTBMoyR2uQ_0vyfVQMIgMneGz5cHSSs4EQrTpgLmuOBnKt7a84u2yNj4iNkikF-0ktWJfo7nyQwmP8sYrAxgYn26JQQI0I-APeTXja0SocKd7RmbMv7Huf84dF2QDvJ-64T4SDpE7hlCbbf2_KYnCIDMF3IvD03DFpcW3Pf-Zvz0SVtwT_TTZQInuvr7qLS8Moumla7g9P3X-jf2LIGHBHqtUBLeTlX29gORkokUq9H8KET5FuXjFWcRgpJdzo8NrtzFXper5SCRAMJCwCDwv-c2kdbsqd9MZmzZQmyAsVTO-8ZJp9Hm306frCtoxbqBO9ifB98QZ_9m-IRxecRLEFY9AkxRQ3knP-7NYRoZ_6jpeBwUSip1csnT3xr8gYawyqR_lymn36ivjFE_9pIdoZbEO7U-5pqmKCyKUGo008M0EZUaLArfsuGbjx0XRgmdjgbyWmdVH6by") + String(STATUS_DRAW_RULES) + sxT("5o-Kz5ZchaQtaHDJopQrQbAZXTFLC_n4TJS_F5yoENpm87fDDsHgI97rOCI5wCOvykt1U0b_5L5zf5VrshN6BwfV3PfJG4JQtJ-3REel4xd3UqBHzjzIvapiWQfzuMUnYPVoif71fSKdfvAOr5xVAambPHp6OoxExD5YecAe72dlD8vByaj4USgA"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusDrawRequest({ plan, look = 0, persona = {}, wish = "", last = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("h0v1OvCD8t3h7-A-uPCmF4fsJHohkoEEtTmZSd5FwBv2iWkG"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = {
        plan: { items: plan.items.map(({ only, ...item }) => item), keep: statusKeep(plan), pages: statusPages(plan).map(({ start, ...page }) => page) },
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
function withPages(full, pages) {
    let html = full.replace(/\s+data-sx(?:on|off)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/gi, "");
    if (!pages.length)
        return html;
    const hasAttr = (name, value) => new RegExp(`\\s${name}="${value}"`).test(html);
    pages.forEach((page, index) => {
        const n = index + 2;
        const slots = page.parts.map((_, m) => `[[${pageSlot(n, m + 1)}]]`);
        if (hasAttr("data-sxpg", n) || slots.some(slot => html.includes(slot)))
            return;
        html += `<div class="sx-pg" data-sxpg="${n}">${page.parts.map((part, m) => ("<div class=\"row\" data-v=\"" + String(slots[m]) + "\">" + String(part) + sxT("sE7") + String(slots[m]) + "</div>")).join("")}</div>`;
    });
    const numbers = pages.map((_, index) => index + 2).filter(n => hasAttr("data-sxpg", n));
    if (numbers.some(n => !hasAttr("data-sxto", n)) || (numbers.length && !hasAttr("data-sxto", 1))) {
        html += (sxT("-hx3Kl0og--vQx9AgTRZgR6H61staw4y-1uthM6HIKS6KwowTNHYXqhGmFT2xS6lD1CI5s1dAnQXLhPkdu-NXC0l1OX4FTWOXeFdWO08g3oBHoHI9-8KMGln7WzGVITWPp6ZN4") + String(numbers.map(n => `<span data-sxto="${n}">${pages[n - 2].name}</span>`).join("")) + "</div>");
    }
    return html.replace(/(<[a-zA-Z][^<>]*?\sdata-sxto="1")/g, "$1 data-sxon");
}
export function parseStatusDraw(raw, plan) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const keep = statusKeep(plan);
    const kept = name => keep.includes(name);
    const pages = statusPages(plan);
    const parts = { css: pick(text, "css"), full: pick(text, "full"), strip: pick(text, "strip"), item: pick(text, "item") };
    const missing = Object.entries(parts).filter(([key, value]) => !value && (key !== "item" || kept(sxT("EGNjN4")))).map(([key]) => key);
    if (missing.length)
        throw rejected((sxT("_F9TpGYw4fxFvchPIDNcoeK0taf") + String(missing.join(sxT("4qk"))) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("2ia7DuRRebfSnzk0JoHbYU_g") + String(missing.map(key => `<${key}>`).join(sxT("4qk"))) + sxT("4Kk") + String(kept(sxT("EGNjN4")) ? sxT("2YstBI") : sxT("se0tBI")) + sxT("EjCRkJqCYh3eNtLbkwavLBYVSD7XljVAQZpJoqiMjEkTm4")));
    const full = cleanStatusHtml(parts.full);
    const strip = cleanStatusHtml(parts.strip);
    const item = cleanStatusHtml(kept(sxT("EGNjN4")) ? parts.item : "");
    const css = cleanStatusCss([parts.css, full.css, strip.css, item.css].join("\n"));
    const out = { css, full: full.html, strip: strip.html, item: item.html };
    if (kept(sxT("EGNjN4"))) {
        if (!has(out.full, sxT("EGNjN4")))
            throw rejected(sxT("vht_A0KenxqorlsrV2pwxur21CuYw8GOfmBenhdQ7jITm4"), sxT("5bgWCubBRZzNefArMnreG11LsJyW59ZsmzCoAE5hKzuwcVQyWjB1GUzI3rI"));
        if (!has(out.item, sxT("0NgP2I")))
            throw rejected(sxT("1sQ6x4OcQULx1SS5zy4sZo3BR-4Y0hy2_-bby-v9irysZeyILihdZbvJ3rI"), sxT("5bgWCubBRZzNef1rMprMG1VLsJyW59ZsmzCoAE5hKzuwcKyh_hs1GUzI3rI"));
        if (!/^<[a-zA-Z][\w:-]*\b[^>]*\bclass="(?:[^"]*\s)?it(?:\s[^"]*)?"/.test(out.item))
            out.item = `<div class="it">${out.item}</div>`;
    }
    let seen = false;
    out.full = out.full.replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), whole => (seen ? "" : ((seen = true), whole)));
    for (const key of ["strip", "item"])
        out[key] = out[key].replace(new RegExp(sxT("gi2PfYdVVhYat3PsjpVxrg8GL7f"), "g"), "");
    if (!seen)
        out.full = (sxT("d80A3_XFSS9LWVRjsuGTuVCZ6hJcbECRN1M65EMBX92eAAMEXr5bSuQAwjDbESyCzK7OsEq8IURacTv1OtVGII") + String(out.full));
    const extra = [];
    if (!has(out.full, sxT("p8Nr44")) && !has(out.strip, sxT("p8Nr44")))
        extra.push(sxT("FwDq-N-5H-ZZVNeFmixPIcqAPUiMi1CMRbY4YG4aVME3MLWidE0z3sPXhZBjZVDAYXKL2cDeKM9zwI"));
    if (!has(out.full, sxT("GpoLqw")))
        extra.push(sxT("7P-wLILBL3FDbDYlCs3WH0cNPhD38pxI9MI6y7hWMTCE894knO4ECj1aO4OlQPt0RVMnROKQSem6sS-c2lEIqONIBjsuPVmeXL5wRwZeQKEFmFT-_iRaMqN-"));
    if (kept(sxT("8e8")) && !has(out.full, sxT("8e8")))
        extra.push(sxT("7P-wLILBL3FDbDYlCs3WH0cNPhD38pxI9MI6y7hWMTCE894knO4ECj1aO4OlQPt0RVMnROKQBbJGxN-cFgEUqaUGueSuPpJJOHXwRwZeQKEFmFT-_iRaMqN-"));
    plan.items.forEach((one, index) => {
        if (!has(out.full, (sxT("uY8") + String(index + 1))))
            extra.push((sxT("HwP-tcaetue-TJhWGK3KhXPdr4nUTxDqpGrPcAYQbVliikcrGjYZGM3xy2geS-4ctMNIbCZtNvG") + String(index + 1) + "]]\">" + String(one.name) + sxT("X4H5SoaDs1I") + String(index + 1) + "]]</div>"));
    });
    if (extra.length)
        out.full += extra.join("");
    out.full = withPages(out.full, pages);
    if (!has(out.strip, sxT("GpoLqw")))
        out.strip = (sxT("H_t8IzDRTyTAgkGisoRp9cluzIglWWQue0HANBJ7dqvvZLPOR3XByy") + String(out.strip));
    const lineSlots = { [sxT("EGNjN4")]: [sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I")], [sxT("FJ99Tw")]: [sxT("FJ99Tw")], [sxT("8e8")]: [sxT("8e8"), sxT("yMbwS9BP")], [sxT("dsgFPw")]: [sxT("dsgFPw")], [sxT("LQb2yy")]: [sxT("LQb2yy")], [sxT("VH8")]: [sxT("VH8")], [sxT("x07")]: [sxT("x07")], [sxT("xi8")]: [sxT("xi8"), sxT("Zxbxz-BN")] };
    const dropped = new Set(Object.entries(lineSlots).filter(([name]) => !kept(name)).flatMap(([, slots]) => slots));
    const known = new Set(STATUS_SLOTS.filter(slot => !dropped.has(slot) && (!new RegExp(sxT("YvTpH9ZRHd2s3P-q"), "").test(slot) || Number(slot[1]) <= plan.items.length)));
    pages.forEach((page, index) => page.parts.forEach((_, m) => known.add(pageSlot(index + 2, m + 1))));
    for (const key of ["full", "strip", "item"])
        out[key] = out[key].replace(/\[\[([^\]]{1,8})\]\]/g, (whole, slot) => (known.has(slot) ? whole : ""));
    const caps = { ...STATUS_CAPS, full: STATUS_CAPS.full + pages.length * PAGE_CAP };
    const sizes = { ...STATUS_SIZES, full: STATUS_SIZES.full + pages.length * STATUS_SIZES.page };
    const over = Object.entries(caps).filter(([key, cap]) => out[key].length > cap);
    if (over.length) {
        const said = over.map(([key, cap]) => ("" + String(PART_NAMES[key]) + sxT("BByBEVla") + String(out[key].length) + sxT("afTlhLGuUG-k1lYq") + String(cap) + sxT("v_cnTw"))).join(sxT("sF7"));
        throw rejected((sxT("ohblia2kMl39D3G_") + String(said) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key]) => ("<" + String(key) + "> " + String(out[key].length) + sxT("afTlhLkuCDlNyVYq") + String(sizes[key]) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    }
    if (!out.css)
        throw rejected(sxT("MJ3vcefDcHwOQmHT7JUad-aNLScc6FwtGuji1KGJwBBiuTkG"), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return out;
}
