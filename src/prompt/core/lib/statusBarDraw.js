import { sxT } from "../../../textTable.js?v=0.31.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.31.1";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.31.1";
import { STATUS_LIMITS, statusKeep, statusPages } from "./statusBar.js?v=0.31.1";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 6000, full: 4500, strip: 600, item: 400, page: 2000, pageCss: 2500 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PAGE_CAP = 4000;
const PAGE_CSS_CAP = 6000;
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const pageSlot = (n, m) => (sxT("6Y8") + String(n) + sxT("F7a") + String(m));
export const STATUS_DRAW_RULES = (sxT("yJsASo7oxWOe89KKGr-ocJ5ASm06_Mj5ul7H4WHW1gNTnZyYCyr1YsLc_cRPJMhIMr2WvMqqtvio9wkdNrA66pT8bfU99q0Kt-O_ddtQRBn9zWVoZ4gTjpn8wDVODXpQg9CPOMA4qMGwNlf0EMSCURQe0Xng_0_jWpgxYi0e9S2qqLTp8t0dCXxqWpqR1Fj-O8bCK5H6EE5zC-IVRlpcCmRxWNru6VoFhrwLc8VYsCWiMVC3n2_OT_gljWU7iPSZg7z3g-8yD3FdOAo_y7qqeL3FpLRO1yNOvUBU0XfGJUDZTnuwGgunMqJTQdDVhwDGAhey_2VxAWhdfCXPBkxJSaATNzaOLCknKelAC2l7xwGsLDmFbE_O1-SspSR3XNtkU4NHVvkQeCYgYBe77mHrQN6E28Kzx4Ym8xRqELiLM3xdoKZHiJo5vv1LdrIPmK-kYjc1j4Tbq2OiM7n1OKKAyT2CU8EN0Ldct4WG-6itX5E1r22oul2zWboAfs3uwDrAkyUrFxswpACY8kSZhOJArmhBk5fooDOqAq59W6KOkmWpxBFfr_zryW2Gy7-DlAH81YqqAVvUVERQJaGdJVmV84r-JqYcWrqiJWYCSz1lr323VyneYYnzPcGCo1LiNgCgeHYqY7PyPxtjSybK0M4sRM4h6bwnESVr0oF7c78f9h5P1lru8Wa88xKgo4tcxA1gKcQp6ET-F6BllZyM7bGCnKOX8A9frjsNfPejkAMM2vLHttzPKiHtlzte_vDWb5EWXQ0rtmk45Ah5-IS1mzM16o1JZ_IT22vNUZFHayVCsAX8RbMjZ_v_VCWWOX48TC2w-ZaPbiffurzUflwaQgF-XA9oq2IfzHIJq5-NJoHDMia4uHG3Z7yhCWkrb52LPguOti3J_7uKcuOb1obHdMaxOBznQSK7nykf293ZH7QFkg59v2bqqtSZc1ZsHdT4qQlZcDmRsRgn0uaBCabfnlxQsgqj6EJxcSWSoDkmTqiiA_BuTdYm2ZMzAatNrx05l0BI_K48CJM0UQjg-02-7irTPc5HhPKoCsQe_PbI9sQ6ilLjJ5r_4HpD0yI6hVWfIDxnb4Z0JZiPdpMxJq0DGV5XK-Tpq63xDqqRZS7l3of6Yuy1PlpJcLr6U9IGkjJBA1UhNo9fLZ-xG1VvlR6mjIQwbLlmzU3CBnAZk-g8qWw8MW55WdFCoEmwhGaVSn70QkKEdmQ5T-V0w0BRMDvCkxhJu1OAKLZyY4zjIEgGxqorZlSB5rhX1C_pli1JHVIofgov7s7SFXGP6x9iKR8KVPpRUBus84Pyr_oTW7DlOL8MMbW7vATY5pPBfiEPAzcr55zJFdKUdMFs1neS2Pc4v5QUlme_unSkAWCd9fA9l5Mkquz5TtpCQn9t__H7b1nYfsHNSPTWikN9ZnT3eQMvEpW8J1SA2SXMua-KEz0IH6XidCH9G3R0j6YesQyz9eaWILv9RWZG3oDhyqMsOaIMv6U4ctIumhZeEUtc6qZVqwjrn8A3TNuACobSXS5iuvN0DbLqaT0YUtvvpFa32YIyddYq2UspEzxVD4fZmQTEdv8il2RhkMGwnmFBbukkaJnTHknQvnY2KLinMA-qbeg9ZmtFvQ85OWbxBgKBmYMcMY-EXcShLNTBCBCMd_ggUmaG3xtE-aFXXUcXPk-Lyx9DCa7i27YUq-LPP6X_9k3G875Dup6mtqP34OIf8al38djZSWSmgQ18iwxp3MCJsPOHXCJ0fJKt-f8nYTvLx8oCUrxX-h_VPEq4uPsMymEUE72yQR9TLilrNjOyKPBaVnp0eysC_OrvaMZSid3EgbAzeg56F2-YiEdOCmmGggMyCx_r9R32SAg7uq_ok9OidCI4HHsdf1djKBF19W3w7qF6GHR6VJM7uDlbxYJZ3tRMatRteFrOsHHkhdiYI3uiFigCNoyj_B1lc73shwSb_4qpDOrcfRcNZEK9VM-Kp4WdRXKfe-bRoyvNiMRucfrBHUMoQg5h9gk67XcnG5Yot8F3WKbDMLJTpauNIg3N3JqDv5sZVDBTZLy55YmDW-3R4hub2quSNHAgU9GjD3Ii6e5VITcxKd3DcxDeJ3AKmsLk_KqWr1ZF8BhufvFS54e92HtX5y_bmW3heiRwF1gziPuwnvUCPCH88MXCCEc6C-IoeiQtFjTP_zIhLfqLVRTLfrV9dItigEYFml6XBkRggBfiGZyF8TR_97jxmv0XnuAifGz0qHJ7lKXw4bUf4jDpHXZX0SV9mAwB3P0L3huCgYmCUJbrCmj6771zTCSljwuEJONu88dwlna5UKxUXKrdvg3Y4y05IOHBZNkJIxQEcPGx0naM7sYN-PUMllfXTzt18JJFwqU3kxB1a16VxXh1NaUHp2OLA2mg1j-vABswarg05XO4hTEbpmLJjYv_jLL2IKcgp7DlVlzqPIX6pH-k5HTkWs3DGHMQwxE010akRX-U__bmyLPx0NLcpKuwwMSUUSqJ1cjjBkTCK94UqW9WF0Eav1KBLQJypqvenlD9bO-3CYPChXZcurlb3T870FkH3BEF9XpwwzA-5mhXYuuNZbpjh2lKerXNiJb3tijIm7AXHIF9Pi7euKUSepYyIhHjLcn5Sv8gbb10Fkgpf2ECp9c8K1I-_7pAHZZwrW9Arl1eI1xSZvkF1UyRKUUUT4cskelQAQRbkShPWDas4fpMA_Mt8OL3vNs8MeR02i2ibjsQlbf0wVjg-1ErrOiQyUj6nkpNkgiXrLw0qDPDVfVo1fJlT_CrxL9TraEIkdE_5771tsY4oY0edDeNCNYBnHQaCuKmJyWiqGJD4bY6Y16kk4oRfync9-HUfXwJFL2wpIcyym8Xt7rK43nqfpNX2f2h1aArqTpkrYYznPCj0Sq50_l1ajcMzp5qQbAQJpvdct6sPj_Wu-UL9JZVA7Bj7AY_3l0FtNKdo0oNSV9WbGO0hcLwAU5Xry5U14X_5LYP0VC8Nmu_ipq0i98yP94Qv1c_AhB0I0XbEDI9rrLYPFFInhGlVsL69_my4ruox-yQnsX2Irc6edpX-mzXk_odGVxzZCMyaJPkQYL4HjcmtzCHzDJ6LVLIb_3Ie-Son1YXl-xCMCpUuIhlCTYiQb8h2d86ysWx19gB6hrbgW7VyuUd002-cpvoZv6MQ0KPx2HTxHY4Y7AEj0_7CdPLETOUpdXaWeL0GpX9cSGQtqZOp8BLrICVh1EcJJgkiTTFpMRZhaqykTC89XqjJmUEixcsZXBe6Aso2tptFC4Lqe4TEG_Mq8VBFSzhoVhtz3IQYjClweU6P01qpZNEvK89USnwGtiw4ecvjUXrS3eJomrT-hpQVrlX3YuKfsC1KXx8XzHJBHlrZ2CTDLdSs4BiMjUVWUxmowXMJP3xZmDvExSJX0m2K4fVJf29cWEYhFqYJ9vjAVO841eok_4N3CXP1rlSl4kJP8qfILOd3B6f3OWyU3VMglRcFF4sd7AYc5_7VFEw1O64aKIDb396alP83cL879su3GNzDn-FX3h8ukGiwfJtoy8d1YoWuZEDJY1Llrcz9IEd42br6Xz2K-DOM-qQQgMbOVnqre-yO2NBHmyTNsZdPcLWI9TpmJ_w5oB9uS0nfl6oUF297jKSR5BWH4pfYOV73G1RCzchMMULzkKrWtEHHxaQO_61sJC5xT6yGt6kdv2fHt6KMeLYeUIIzHwaSbLeWgGBqAp_i-eMUG3pne5Z2TefZb89Pkq5kZsf0iS5PzXHWGwB_O98m00vhIJ8M7yKfM7IPweFTaaDfzyHRV3UEfuZH1o0JE0naJ3SD9OPW9Ks7vJ1F_xJm6uo_Yy27gQzExjpg-5UV_d3C9HEs2BH_-HisJL-0RfGjQS-B_S3B9s_F5LCr14-N2wV0l2gAqQKTY82lmdsAFcOgXEQLWE5vGU46NjyttkUnD-cCNOtICxt1kZOP4QHsc478JszniSjz7qRGDrBWbTEumwPshqVXvPaGfWiqXKKkHW1Mht1AcRJlLoNxkiLf0oWYDx7qd9fJx_l-R-lL7by0ey7H0xowvUp9509pM6LXP6MSFjxOlMb9Xf2u2Adv-2HVSFhyAaIRJbJ9Z8WD94mUNdrfPbX9diy8kJUUMJsnlcNMykYb1U_JgCxD7LA3FHaw8Lo-LhBf8nciVzPVwEtOYzzPwfpOaZIK8vWbVEM1y9Sps_B1BEt0UjrnZiu0_eK2egSAxH6u1WWH_aJq_zbezZcNl8wy51sl45EpkGef7LDvGQ5J3uv6iFS0ebvu9ruB_TPbnPlTG4EH0qmKykaJQ2AzT5b-Qb1GGZddEgdf1qv2l4qM7afcRoGuoOvgurP6ecA8R8O6VX9W16-gmLxtObuSI218Nay-eBJcyPGIc_6JaI4pIXdtrDBA1M4yhfdyNV3KgZ_sklAaXQqC06_nsKC07uGYs3Xll2MaZTGzTGsFp8YDWVTGBstrozkZNO3A0S33b8DiB6BamwX0H0nK0em6PNbmoNj0pQXSGpBk-La7sXRKXRo2f-stwZ4gqrJXZuKXDWi0JNumRd5CDZDPi900ozIM9G9BAavdSMTNWEiL_ZYkTlTPux6q5spxTLOPRg_eYYvDb0462-qVmcwJzZBb2wiTOf_mkIrffnjOF-vmgBA5yYf-tQy4z1vgNZOcyXCXBI7jdN_kZucwD1ofHPgsbIrM_izo9RHov_LPSzXadgN_ZQVqrrulH__-njsSFZFTjHKydZuyOlLAiEucnuVfOMw5bn6crEDbDTqpeP8lNzTh09ZPIEddWOwjn4It5WTftTMPAtK70YhPjapdZg94a72fHiF4nJcTzIebF3B8_Bc0QFLfUEogkxXku8Lg9VEa4qwnZO5WwrIhywAfP_1pIdfaQcAtLs8CvmGBPOc_QpE4B3E49CLW0VeLRuIxIWLCaLENAjgd54UU13JTBpUSiU7XNDt6bvysr9pxhM286xn2arzKttL7NL65MV72AEO9uY_y2Oq1JhW_a2w5DudJ60X1zxVbBxEPB-TZ7s25A6bGH1JrgeM0sNlxaxAnpQ_Uy_nafXWeX_aof959gur5_ePZGRf3o2TwR_7-SDn9ZjGBC7KbD_3_lpEbinZLWb5X-tFjqeQa-goFpBAuoUB3fUzVURe3Sj9TRGqSwBTSDndL12UK-tRFNxm3RNXVhYU54owcCGYTkuWoCyDCNQNv6sJUYTmip4qBlPt7hcwMfRVnPeh_EoY8uk5sejA9pZG0cM44JLFsrWbpeZgu7GTkH41bF6DNO969HgRRNwQcsBavzGGsrxC_X91XO1BPLsA0huNjXCA4oc8ulTfK8qnuArePAmBtsFp9T9OccamKQ8qSB91Sj88Jg31enIfH7QCUwq-vHiV50dLVPEtFayoEABQJ09iufX2aXlIDQ-PqZlBFhwHPOCGTVUl9i3bEgMHyT_pEqwOwCxLtoQ6ffP8EaSXxMpB8KIldNvvPRo0PxLV_G-1ftfpnN5aCfFB_wkwPcbIjMRfndnW6WPJQW7EgMiq6A3AIF6vVK-NRGrcJafHQxZQogBQdKzJgTRFyfzuorc7ZUc27UxKZnhxpx1lekI4sS1sfbIM814BzutNoYKuhrizDQkVmSxHD4EuNjlr-NQogecEbgUrc8CJG7O80y-0MljFETzGbc1GnaZ4MgMxrr1tK57vYY7pUab3DALJJSxrjQOXocm9ppfQ4ybfNvfDVryNcH15tsexYiP_lYcjaLeoprWALc-_bLdQxj4nP5xesOMw3NsL4tpFe55YF4atiZD7I78ce32sditlIVJ6P-tJcmxBDHWFiEJIXbIq6hCWW-RhZJAc5AVR0RM4RsSCJS6nypxL2Ggg1V4CqqtSkZPrNY0LK930R7aEa3x-QR3lCAGVGphfwfzimMgdY1WVANr9YlZi1_KtthtS1vlgTbvjd7YUQHVc39RTkyuPKW1sogT3PY5j61ZMG47ZOood0-IGUmsTzfGfgnRAEuj6ckHJc9Z8dFPVDybY8KbH6HreCBrsCYNo5oy7n89RHQFtKQMqHvEhse-BeFrbVz0OayVaKxURpuf6-FU2MidL3KeakcDFN-NPgzqIC73aPb5Q-AgCkk5lEV1DNSVzIaey1PL6epr9MXF1bsypwPUHOIN-26sCbhG1vzPEzM6n6v-ciUE159xHM7zEpGCcYKow4_MI7pPDDMNNPbDTKFPvOsiWSBZl6Lf7O6eOovXKnGGCx2cLOQ79INx1gtBHuHT6huTEdcZr9qAwD60F0L_InOoJ-rafOpqrfj6c0Y7mTGK0bQ3LO11DLAPWFJAXEGHnZYKfaFlc6y_c1PQB4HyrMAb_t0laVKNYB-hQTOwsWeJY02A9eCIqBpf-_8yoHlZw4B1Pf6QJVxWfXbcwR-1xaGyQzPyQBYAYYetGfPOyxittxgSAZouUdVPy1nV2AnBECigBfcRQ313SRyNFv1lup-aAq4veDFH15QrSxm08n5eZGFuQprD7s8Z5sHhIo_DgqeHzVzRE8J3yFF2qiokbeua5Ac2_47lSdPdJBoYMC7gb8jHtzXv1nTKjlduNJRPtuKLFm85AJm6BsgGn7kkN_l3m4OlpH_Cqc3GOqEJ5EMq1pVlTog6lI72kyZ2b-N5881IvNI3iLlijDAgTPsdaS-BJFzh43TDic0OOFe9pn0XtcsAjaJvldoVeosUWBKknw5zybe0brgWnMxQvfYM2LIc1zLTP77gMxL3nr5l3FzjZYZU9yD_UHLzFVRaCeESthmTlvKVuX6w_QiLzdQkfh-OBjLeD3ihnk1QU7QoXBxspxf2dAdj7ShzSfXYu724SmPZxAUeriKmTv8YRGkpDv3qttBZhOW4PAdep2P2KGGe0FWuroWAXQOjAahd5WNUJJSTmpt564THGOrtlvgsqWmib05kA2Tp5_0thBhc6u2Nxv5-iXHsCQ9ly66YMnviujoHWCkvECHT72G25hzTyBv6HMQr74N_TxqvaYwDphelD8s6XYFTgpf9iogDeVHj2_-3wFv3cvW9k38cJmTknCgqEx9DrP9HErmO1Ku-kHBxXYvXFkLRgowOmwntLedYv5JAqMlt3uPczUVxv1BWXhLmqGNwnW7kwaN-0OmTdvf_QqBAbHAHLCwoQtKZFiDP3bi3-7wtH06oDsDKgY-PysGsBDp3GMuCn-RtZccAHhPKtndK6HBJ5Djjbj5eRt437T5_tQSN4Y-_NfM2yWqVTWIXqigS0plJJOOfkymSo_0LISv5Kct486s2KQdHaQyrjvx2z0vlQLzbfWpmtLHt34n1JikasrUau_dhxNv8b1cP2fkm7jgDlohlhtEuEhd0g7-8gWrsmi3j_cHqLVe2Pn8s0oeLDRPd4xwbfbUzZWRvMaTRfXLWIse_jF4-iotDUCGT61zpANP3QZT4tloJjkmrctko3F7H2VJdUaIDmOFrZhgNmlEY8tuQIvK9mmDT0YZFiHKJHTbQemaROxBdRMiHnl6odk7SPgN2wDSBRQq_1m4viXxqdAmX_t4-bGLp63NGAO2-aRBOlTgHEP7ytA6Lbvq5wcO3Zn0n8RRT-kiciSvzpUXu40MUNMVkiRpqLgALKN1jRb8E5ABMn6_l7cINQCxBan1Fm-dcglbXiVCxOy8nzwxkT5eIHifuKLenaf94FJKu4VNKeRUmMiehjXuj3I-ZjOVVMCfKuKR6FgjJE5Q9c8M28-XA6lAPwQTt6UR2TJOsjosMhBBgmMXIw8bY3666xyBiuDUhVx4maR4cNBdqWWhSmRVxjGWVX-IUc3dRNMQHm0MQuGx-x9vrGSFivnULJtSLfWazuzOdpfmXugHX6b4OX_Uw1gKI9IfErWRuOQepjFAt6XD6ZUkdlcLLJ2sMVwkeNhyLorRLsmydR_epiXUp106L9PNlZ1pN3MwwgeMX7E_d1T8Cif3hmz-DZqmHuA3I_F6dDQnpUY5WDiYB3d2mbMCxE0u00VD2cnHl2kISyd-qc2i7wlainvCW497RlOYZ9FxOayFI4ZuUgFGvA2ARnaBy3OiiHiaeFtTfy3fJQT6vgoZJ3Km9_kTNGCRLp9MNk6eLkZsHegruXE8ufR3GJzihGsxZZsV5oMeseE4f95brpABTUTTLcpjDNGIeSsjFzzg_FyWoyrYc6T_hUATW2JqPrkhTCB6s_WdhkNkbk_rF1kQfC53wyAMDfbjcGUZ7vDoLOfLjLjQIQiQt8zhLj9l6UEjEXAuCepqBBZq_HzvnSOmIIFoSyL3q3ULvYRmxAVlVktqzOOwBWlvdg7jwL5ue_I6imjjO0TRQsC_yJqWWM_NbnyJK-bCWIm6pI2Wn_XIuzKqC8rSVrPybtIHKVx_BKKx0WoGX0GJPG5lbc0O1fhPM0Hdxp31voPIKy0y2UCbT_0Rs0DmuWieMQjDygi81yD2AtCp_MRB6O1P8Q5cysPiaYFC5YzeqE9SG7MtGHponVhtrpTKamfKvJYsW-vCWIG18BqbebHf8RWA6S2ZAVFqFSw81LNBTZeBEfNeAknfKVNNQ3USUTRdLCe8HD0SGXefDbB-J_ePJ-hyJD_tQXDojAab7-C8jGgCEvNW6unWk25CYIQonO8vbuFSAoGDwB9XRbeBpN2eDDCeWpzx6IBfaUne8F7_lW_w2T99p-wM2ptGK9SAEBt0qphVusA3qZNi-0PJ05VBrvc68HGcqt_C3su8iTi9TSVcnPujq176Te6gniljGsUOCaMr3qbVfesLawoUarpysAvhJ0yNIya6ys4Rv9MGtQtey1FIYa7DJN58hXw4LjdJQCQcN9DCue2ilhBbxgtPytWi3bpKlL_-tteJzZXDtjuHvxPtKj7tacNqRXkty2YSHxC8z_qntfCJDpNB3VbaGOrpgMaHChBbkABUIp3UmLKb-ZpI2a3kTbHXnCoQK1AahDJWdzC-I6GrUt3vLcn4DyFekfNor2XkLZKUTt-wVhuNyzuKXW3PjWVx25VWvhgMqvvTZyKU6xIttGuXlzpUbGAhkyc711hVR2z9AVga36DvkybYomRq41ct0WnakQYlowqFW8spelCwvIju535STfJBXI5Y_MSrz13n_0fX-6MboVVELcZ0zw_s0DbV3o_VwPfHjSBAOhHE2mb61iksQIpvY7TNz_W_QwnLxnNMBtNUxIatvA0zlvGwRkXmWuD8SATtLRnhblOU_Y2_Chh8o3u3vvZ30Moq7MJuVTgZHih13fv-kThOlpoBpv4RNTvqC739yLWz7Vcfrz1po79Cy67MK775d95_x0g6S0X-H__lXnhheDRASPmhTs2U9OBRMZIdv60GagRmSJLWujN6m1LyjGdIMQ0Tb3Myx3ypup8G3KAs5yGyaR0c-15vjfvz_cbk5swee-xpMZg2zVVDBaeX_JlrSTATHN5m5ZpNO2ncoOwA1x6YIj4r-CussmonFkPcSisLTG7WLArHWan3Kv4_UdXVx5gIyZFIJONjFChU4e5ptWjb4LYwo5lHS5DUO-EOQwP19sKIcso5ON-YUSo02cnmLq-ro3hDsW8rp9TrhqHzwQjsINhPBJQVD38uWoBRBJ1HULtLFJFRgFqiLT63wI8BceEaNHj0g4ec0J3Hh36QIkyHoz8W8GkMcSankZ8WScny84X9jD7iW8MroDYZZPdecZqgGV23fhYIitMyjiQHqsXl7JthrEaPMBYEbQ5OscS3KvgjYH7scY6j5qI3Ex-DGgvVS22dlZbJfypxGJlWLrDAJoe_NfCNY2O9KRfIfCGPvAbhMKoscgnBhlaAwvUrJTYeYbqPRbjAjDRHO0Jsmx-zoQ5vVCpj3iG8b_derZDMrbRlmVUAk1PNe5U4BUSYCO-o5ELh3W7WXKYiIW9Pq4IAxq22ieeob4XmorQvr0thaC24P22FSNOxuecvn97cZIQw6Ta4oOb7zP87dd0-Hb-BJMrvrcCvD3PSY2itrFh6k2u_kK44f_xQtngA54pYM0Nex8cvmNgcDQ_2Kv7awOOFQ9N0Arwcun2gePyNcgsrrX4JUnLznFxNqezkQhS8-kwynHB1W34XVXNymbvHPSlwHAUbigzAZ2pcOE0ODZRJLWXKbTyBLyZwFpd-Bt7qpqORJn86GD6qdE7vcx95QR5I6Tqj0xnpJmZE2aixHJou6Pe9v_3KEJC2WFjqayVUtEygS-JjvImien8e8z9p_kkC9Tzt5ycvL7Lwf4rBby0OP2FEuq7J2FSmZeuTdc2HjONSsmHXaX7uj03T-JFzI7kACjaxUK2FiOzgn_zbBcfrcUkyMvoc-VfbvjAYqfQ57EholtEYfgIUaNkmIbGtbWcHUi4X5BpjOp2J19-2CoOrVXSAkbJnfyHt4LH5kL1IYsuQ2of5wahrz1LQYARvEPOGcVbtLD214wzOWSowvkCLB1vzWwg6YPBzaBJUI65vqYZ3K9W8h_PzH27CBDpP1bhkIC0_9nUrwjYldREJ0yzt-JN7rF9Fcp4j-E3BPDZkynnJIbkBiLOzVlYTx06l3iUf32QE8ywm0BuZhKuFMmtB64ijKlLBsXJDPGcu_BqG-gnF-QEwVJvX50wDeNTQH0sP6Y83dWZeq3IFj6Qn6iwhTZ0z8Zx3RmfeSiDB4s5ki1KSmB61mbOLnacZaB23IRLvTSk6DJoPFeQq0WdjfGx6f3nKf44X5IVC08hjQOUwyb1UCQuTPl5eYZ7O8JhjHVwtcAtQbjhgJ_uKLmBmIj38sFeOuRiZGPoTbROLAeDtyhxJD4Dg9BO05qNyszcHgJtQgkCd0XjqJ4tQWqUsZ9mAnY0cojOFs3KplhnNQfoFwjfOFd3zOdbcxwQ6LKNwAg6auBjzceaPtvcycb9Vz4Q95q3LcpJEYwz-7jXlWrEwiIiIWHc-B-bz7x5jlIR9nqq2PvoILnmcFp72GrY5WoT3chJkHCSK_WzvLiWx_P3N1XQffAQxmNfQVW-s_1NsR23dbGOMed_tO0fxjLyOpOpPKN4RDQ88rHdxloGI7GfnPxS3vBHaBMTDdt0iuWvcRPS2hy1PwcjBECS1A90f6GKoJDVCUkAQXBeKrO77eQjEfXYw5lpJID7mOa6lb0PCHgsrnNjrDAJcpUyeCIjAunJ4mV_0yUJenpmGuoGx-7a_qLkh8LXntb7v5vgPcVLae5Zm2AdiV7rdnmhRUXsB2WHw3d_63_e4Z0p4JhJKRGD0VT1gVXxW9YbNdMG1p_t9jaiHYI2o9MnbDH4KKPASTM908PHjBwYMqcELVUGDajt0yjQe30qTh8uz4polFpjh7nCx9") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("jKuawLgPHFow_hBCc_61BSi1NDAz3ccAahfwLn1hZzukcS3bGT3MUMk2F0I") + String(STATUS_SIZES.pageCss) + sxT("BnfxJvlZxUzZL2VZDnAvXesWDAaV81jm9ev") + String(STATUS_SIZES.page) + sxT("in3H8AydpbjiQHb34mT29IRVhgK0bQ8BNfvTfXUT6Na") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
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
    const caps = { ...STATUS_CAPS, css: STATUS_CAPS.css + pages.length * PAGE_CSS_CAP, full: STATUS_CAPS.full + pages.length * PAGE_CAP };
    const sizes = { ...STATUS_SIZES, css: STATUS_SIZES.css + pages.length * STATUS_SIZES.pageCss, full: STATUS_SIZES.full + pages.length * STATUS_SIZES.page };
    const over = Object.entries(caps).filter(([key, cap]) => out[key].length > cap);
    if (over.length) {
        const said = over.map(([key, cap]) => ("" + String(PART_NAMES[key]) + sxT("BByBEVla") + String(out[key].length) + sxT("afTlhLGuUG-k1lYq") + String(cap) + sxT("v_cnTw"))).join(sxT("sF7"));
        throw rejected((sxT("ohblia2kMl39D3G_") + String(said) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key]) => ("<" + String(key) + "> " + String(out[key].length) + sxT("afTlhLkuCDlNyVYq") + String(sizes[key]) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    }
    if (!out.css)
        throw rejected(sxT("MJ3vcefDcHwOQmHT7JUad-aNLScc6FwtGuji1KGJwBBiuTkG"), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return out;
}
