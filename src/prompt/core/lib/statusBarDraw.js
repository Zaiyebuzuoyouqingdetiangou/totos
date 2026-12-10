import { sxT } from "../../../textTable.js?v=0.26.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.26.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.26.0";
import { STATUS_LIMITS } from "./statusBar.js?v=0.26.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("Sl-1_FJd6fI0rVpxEJF9NVxO-onseTW3F5xWXk3DXLFg1ebY5xgx24SpCEzMoyUYnlG3kqXhEq6r6X-nsKntG4VzW3ozY-fdhKdW-XKzB8oEIw6Eoa5i2gvoOgzC0K-ocOyBBqPCHA3nqG1wE_LGICyb0RolQIQ-mVjYKUbL9atALDaLUKHqt9-0T7LQk0guCfLe7Izh62CV0xORVpLLwXjHw-5s6DlrQfpm9_Uflvwxu0kgnc2SUw_ODdam3dyV7zg0ypZyWdRRkkH4D9LCGUd21i2ZQZpSNmhECLAeVK35P2isMePIFp6FGAskNQXnYfxpuH0JmIuOHGKupbixRRult39YF5d3M8VRB1c3HH_yUFB1nOHDN1AMR-U3AYHoF_ANDawLzvguwkZjUQx1AYhr6sAs6vhVfyVCDagMSaAMT9_UiZrdl26uDDvoxqkto1o8Bgdcj7V14qp0D7In2Xndp7UPh2VrKfhYGzKpiNhBkZy_QT_bEADV2xruvsRuHwV35dufexY5Fy5AEaC22O_Ao_WTU2HNOdljEE0M4Y2W-TPY2kYcfdDxfpmFQJNUQVPv2cI2Ud2u4Pi69P5g7miBMFGGOPnMJKT0RCQ0AeOLp1JnvDZgkv5JRSEve822XpFBb4pkXvpAKuxxCbXiIDfRBd7KIIEVO8oJQU-qii6v8lx47XrHP6uIsh-W62O1CPHNuK_zRZMs8W-FBRUqJz_MzHkjaTvQObIXhWXnGsvz7gEc6obeBITOGd3Oqe2JY5x8oX9KbYp9IisJs923wnDOTVBFkfUark5Zx-kbepoxo1HNaKiaI4XSCE7tQ7uiQY4N1O0L7DRvG4getOvpqG9s8J9KnFl5R-7An5_vq-jQZBrceDeDxGBmAdgQx_1VRYEwXeq3e0fhOhBlIROxdzD5--6AsCmNosOsCmtOey9SYwtB7DIR44GiAYDh59_ZZ97oNm8lbLip3Iw4N6B627ZMBlp0BVpvC3IVKyOkH617M2eRewohi12B8Q1Xqms4TEU6x1FR84Er54iCCWK551s9tPJOwbLAFS4caeh3d-Dj4KlsE97N7mmednmPzJOg8KjjmxVNjPnOU0kbu75B0ZS6c3URnO29Lnb2uYrS6o3F0k5nyeOBHz2Szy_pCEIUjFXS6EVMwuScI6AQvRteAVR0fdg6lZbc06NiEfNBvZW9CxQ3cuafC-n0ZqmPZgZaeVzwMxZ-RHiTZNRN28rWKxHOCxc516s-370a_Pbjq6j6b0q69xI9ueNqYvOO1ptDsO6e3iG_QOQxu5DwsBmquxjZeeDyYALhwMz2Wc_teHgqwL2CbOUrCbWYaypxdeP_bzAfojp2Q51AQX1RQLoPsnza4U3lVH-5SyYRIeYiTg8pFLYIfUZvkzgb7sp05Po7Pp-8krXxor7OS7UK2xtOf_0bqJdxSsOg4uESWF7RW36omdxacaDgAqexBAHfesuUlZlRvhygjog6X8HU6BALxbG5F76c2VhHK3l-CkCePd2jqedgrUcsJYafalY4Gwc-kcaGz5VH_nyVpbN4QgCr5PnPNeScujhmi6uPFoJJAYmsudSA0NxxSRCCHEpeYMV6EL71w3cLpM2LYRs_hTp7_90LAVVZ6AFU_NgVIRU0e5NCMJ-7p4rU6Inf6UMnbTq8BBbrGTPU61TEEsGhLzNXENqXjwFNB9vnujYieQhJ_n1NgiPjiCQ2Sp8G4LUPb9QKKjHSToMSJ-q2Lm5gpeGOA0kFNTkvmtWx5fyp4Zs2Qrgm1DcRfR03wPNOUKXX8or-rQp8GjL13iDQSp4gfNy10iY1AiiXJZJbe-9_QcA7C6n9V8_hXXlC220Fofodx29IpKXklhl3J6ytsruzYrkmXUaq_BSiz7LsdVyqFBipqfpslw1UIBqRlncsg2I-rFb30LMCecx9DvLaraDEZXx_1ikKmSoU_2iVi3JbP56gvY_v4ibIavi1AJIjSnfy9HBVu8zdJSIBtOUy2VKXa49IIob9oWe0dgP8UY__khkARMq_DNdklTdMWkBGtS6sZu64oy5yTyPfiiMOl1Ooi8-Hs7tml-n6heL1OclhjK_vSfddGleAzMnpHEH2X5tI-VYmyLHVPnI4mXzjUlLL3H7LzuyyucNss4gX1HrmuInX5YaknuXlntGoiFSsfIzRdjN2zIqjAvUSo-ebwGqXKv5aYJPGDtMBSxYo-V33Lxqd4ITO7pRCsSaEBNrPuYkgnSZCB1z3ChkFjxExAHhs_reYh1kX2Mw9jFXSlsg34g7PylksN12N9EdJm9ZBCbPC_q9Z_PGU9lAI7PYhDnqSVA4Nxt28MreZXuR7RBVutUr3Ad6lotNfsKoYYZIxz0_PCMYDqyh2E16iyWzu9Mwzb-FR6msBPFTysgohy0LcuciLO7rldFe6vmxnntUGFqAV9DeXyRyOhWE_Qd7QUB79N8bNSlK3LO9nLmoKStXdLGfCTfz4FX535ku0K_A8dIxJIMl4jBGnJEp3yR62eDcu_9B-rZrSZjUf3-rgEMRwlq1_eQyzVD_ObrA98IVFjaio022QD0W7mjjajv9zqVg78Gv4CbJz84G0q3-IhJdG2_r7p2V25cYjALp9IASrTH_P9066OA7ytYzYbxJqw2qeuRqeC_uNjgfiIPusoJrBvQdZzp7nOKPIbSu4ArHwK-Tii5vrLYVeW7zN8c5_8nY3dE-i-751zew3E7QbE1fhV4pXzCL0Uh3Qr0x-G6SevYMTmq8rU3_BPvaRCDFqjdhR8KLPRYRnZEK8fNtn7pWtzTPoUKlLJuIy_2dTAdWHrl83ij5nSmlzJR2GOxr7qIzs7WaO2GimQpTtotr--Qq_ygpl00oDfWX1omiLQpx05nxuORnku1Po6puFhyjuGTL665-TC4k9138NWswh7pZedQUfufTmnfdJFd5oRzpke22TyV2POl71QNURyU8ftzFRL1Vtpjz_a5Svp7kOr_Ocr60O9YXAtCDo3zFyhMR2qogVuk7XKaTdTmlbqlKXhE4UNesOOBH5nDWTfqBVhDGUP5-9dyV04LUdgi9jmfR_vOQx4ap7QsuAqGdnjZzsyQ9CU0gYGP5SATnBUrgleQmOdQBc7BK0OGjjbvC9pmNPVr1Vy1VfTkdQexEtj-x8GJsxdkMilfoE7pJ_vzHDDN5np82VsrcLFbKVXXD2HtqXQebFX0eRUsfZCn4F0C03wlIQQ09CTsejE--Kk1PT1FecnDvurcH6WjXmiQ0ZPU8QJQJVyB4L-wAkV1iR0nvtcKN_xQSSTmxFM7LLd6gRaNACRuhbHxo-CUkyN6ILF1OTUt3fkjxGod3AjxxxCvQ_nIpSBRBmFt9vawaDgLTa5CgLlBRbLrrSBKRLT0V2qXS5V5SMygWBKqPDLNEk9q3fWIi13eUDqGBDyxV9ZcKcLR73Qvnb5WT_w5Pk-xfnqn2pW47elsH4dQ-vd00D8NgUM1T31W1vCivVqcP8X3PLNvQ7CPR6CbP4X6AJ1Hea0MoyXijaaQ4Li5ZIqunOzHcxcPPO0evbu6WoPZO9_ahJW843If8uaGVZNF7mstkaBoxH1BMdZ0BMXQm1a7LIaTSc32G0zs0zquzDBo02nhDw9dO6iBxMljcvKuMBdZJuLlmf1-zCtZMvqVRS3b1a9whA6vdxIbAbFssIENMIV42Al46kfLJNANvjaMcshzx5dPGOSR-cBDoesESlkUXgwJXm7CpqffrZN_vTHjUV_jZNPnEOiHn4uid9b02DVje-n_BIi1zESi62n_QPVmS6Z5C809Ci3Br_UDt9OaZfBvsVKE4tCy1LcbnV3UXzt5uFiR9N4t8-bFQDr6pK4wv4zKw4o3-BCu5ud9ey8fg5ZV-E7vOqjavrX2iXyhpPAJNUXNCg-e7y4cD86Zyofudd8cNBdyAuolWkF_ivQl7pWUZWEuZtKcrIhy_e5TjSyHW4qu-9xEH5RiVU8bvNf2pzVC5maQIMCFhGNITyoRNKI7W6gBEXyBQKY4s5GPjyyefGQDXzv1YLmUUObWSrWvVaMBdFmHbVYbO_CADxDId4lkH2rm4n8WhOth7JRbHBhIdMNJGMnGereq5E1KV8Q8fM3CWaghegJP1Q_3_aFsGZEXiAvIGX1o2wgz8ne7m2AvFB988jAoYk4MoqEtkdbTb2RY6ikqmbauF2vOFJIGuUgc8oQSw3QdJlgX65P6VIlf9IiiMsI6s7IV2vPWAMrw3S-HyX2hGYhtn_s44RfI_BQh6mH71-7rOPN4Xs_wT8fkM4EhRdTJOOKYUmn-OxeFMS1piJ-JMt4wmbvgq6bQwkxZkEdj_nrW2O2CceUW-We6H3xRe8hztgb6b1cM60S_AygpxfileBaA_g3bxaNTUJr-ABzLMalASwGIN3GK1Vrght5L2PkuYxW1YLK7ZLkS1VcrGzL1KCG0GvSRs2Di6SYZCbeVJNznXhICg8cYyc6bMmhbVIGxgMpaN9TU0wlMujV8WHUfz5YUefxD38YuehlpoCRNtThA6k4HzCG3ZaVCt6NniMXJ1j5F_fSra3Ubl2YGtmiq9Gkve5IdPC0kV2Enlxqfk_TfYNJuNDiWbO7RCIFlcItDXnSYcGC8EbWaGY4Gnn1legmUbQvjtxGKFLVs_cPAyR6-DEXHRIju3YIiXjkYG5kmgbqAqoezdmbCRNhrBTuyMvSYNs3iOwMLfjx4IKvfX4m9k3k9Tv-kdeKtRpad4KLMhsShSQLx3QkAk0dUUnVovoGtQcTXMnV66u-aXeb1feHsdvNbBuEspW94EV88LBZgqBfK-FhGzg-eNPz_pMjm34K61ymxdQcghaUkTIkgopCHcaEtZUfb9KCpyA97Oh6ge3EnMzzLCjhM8GCFHFY8omuM5qiz4uOlaWO4cuAl_ylA2GWfqfnPxR9J0rwHtJY_1UgsY-Y1dTZIDfyS6xFp0PFJKY7tJQ20fK7lT9gcdlCZuR4Vnbe6vCfBh9edhmKrIAhlPeNbhPekX_npX6BTCQDz7819q5vF14akpaKHCun7OCgohbpk9QkV1umkB0G8azCjvgcwq6ijNIAPyDt-x1y13S-AnotN_nk9l6EwKTOsQ2U6TFB2I3s07SRHp9papYjdip22cDblq3cQ7V9EkK2-mY_J06MCb1GvyneAhZIOeu7xdkJh6G2Py1F-VgZIYKyZ47dHpZ8xaqmvCGXoq9f7QltjEOvSDtQZb7jGKDC2_Bv1XZQ8zaZQFxdujBRdQrBfDBe6AlSGMu-UVTnOAOENMmpGduoJV2AAqcgiukD1kJ0roxA1j_znsyVZuzNeeIWGWlfszw0-OfdvSbFolZduJfrkcGqAZpZ-SKLMU-F86yVDJ4BqibT_Vyp3dc2xRCy_J-4L4vwljW3nbzAfMkZgX-S_A0CVIBTz-2EsGSKOi3wW5kANOFZSwmTrSgSNED482K3ugcJ3bNKtwYZIUmg0ZN6lEiNTdkqnTthG8iGIQ4OwWHViXxGCcdPXhh1-0SKg7ohb6GVONnNMEYVtyXUEHs0sX3OOliAXwucPg7n11U1tJOwKqFYQXumEkVRb8Y9Z0YTgrfhrEOBlu9i8qh6AFqFXohaBCa2anfOeAHHSulG33n9cIn8hrldrHvyesdKm3Jb6n4lYFjXR80jdj-UzeYH5DWAba3q0LyqS3qnxF0h54s0Bg49J1IoqI39uaeH0r-FGqvmAxR4VAoXmJgWzSO_HOLRjbKNL80MNJl9s1Rgg7_Sp21MS9fuIURToIUVkZzEGoKNr5VPu6qUA5I1ePu5_gitJtV1rJjBHMc0BRAEHmZXww1Xc8NeE-xUFIVLJxOtn8VLLxNivW642j-ABXPR7u-h3eQitAFme-2Vw1koHe1xwn_TieHYkFphQmIIzDf5_XLLECibcJrvd6TGwQivtxgfAW0C58tJ2yNOUR5GQ59dCHwgdzT4KXFq1_0oKa5dyYstEzDDrYap3Vxv5CsoCgpJqs7lPXfir4xRhZGNqhnbDR3O2VixSujbmlyW1iM-cq9uKEDN592iOcBUx6qrEN-BLbhxZKQ0pj2fhnFLnfverJI0DnweQd_sYGEgVk0dUx7MfLIBy1akbrXekPnAetyy3EZA7oz-mxIsG1GXRisV69h_jdpSmxLH09Ep8b28TlP0CXWuzeG8mvOSOsor5qfLqGV-D-xVDGdRpEmPoDX-_kjS2c8rpBwUrVpz_FaKjqsx5M7yfZ7otRwvNGEkGxBxl95ju2Sx8JBxnE8CaOO0YpI0GwwbVdNeTFkNJBtq1ERIKR6sDsdKoJZslvsbWALI_z0vtZK8bRjpxm4qSck-uQQ7j-joiOTHpyeScVliNKtu1qBhi87T3QOjyyE0tN6i3FEhpqsNf2ktGW8crUAT9pWcxQcoGj-c9Dcjc9UmgtAecehV3og_hsZDnxKGipWfv8-0-1A_1vziLwf8DOmNFKCUY-dx1wTt9TmIvMMTAXHBJRuGRwFQdNUKviEMceottMs-uxPWv02_suIUnz30tpJl1MXKspGVcM26hXeR7taRVoG_Xvex3ommDKT61zejR09j58QndVkBP7LQ5Pk610EhH2EJihvosL7VjTetHD4WVtSIgjy1PhttKEiekiy1ar99zARF9SKAFGXUnTTWXMOpbFRY9ktRSigRd2LRFRbyel0ZySWKdZLVi0DxHdhEct2MJe-woz0gkmDTy9dQVvhx6D0cK6gZlkeigpTnMNLerWCYdMboaR9wcHD8ZxwxFJRvfrySaKbek-5xnBoRQ6Y4qtBHBKBtShGkezF3a4kKScBsDavmboImrldJgQu2VeBXt4nOcHmnQiKPJWI0tsFXKfhgkhTZlm93z1qkS0DTvUJ2om9UAPycy87fFise75X97IkA816OyewvmAm5dsdMGyUiw5SIKfRN2tt-KYMwcG46UuwR9VUKTtvK3ZNK1SfThY6fGHQdSY4Czh0GHMADK-W9Od-Ab5eOwRvxNhPAGym54az-leGS6QKg2tRQpqzn7AmJfeFzOmciZSyERGDPNh5rcKpd6eZPVAyoIo3aDnvOPLANi-HcDuZTsdWX6eEzsmVy7d3rqdmjHEu-sQxuV03OAtuTUcTUzHAR-LMrxq4_8_75b_0PXAVxS5UfA4t-F-BS4UQis5ydqG-hD1dtiCAUngDr7A3FGnKXtVDfAwzNOTr1KfV0c-uNKDxeEcv6y_lbUCxcDNxmjQ_WppIoD0FevQaNy4GqXCe828fpLcqE1qqPq5a9FTwaJanTxMJibNrZUIDDV8MqRH8TqfP-gjHAOkbusGk18U7BCzFFuZAQaSOqB0gaR_kCLLBo2D8ZwsBmWFEY9Z5qCiSbZc9Vf1zVuDNoojcn8QDozxVPsuIOb1_yagfqHpri5v_W5ljAiMnoaXkWwGvIz7z5uCsaK8fhqTLWIzzBGnF8Wl4iTEXOAT7l32fYqlUMMhVKMn0g1aBL5qpCeHFnzBdPInBspKWvHx4gmi95cIVFOQ6T15tl8EI9NiMhPzlRvSQjfh0-_dgIeY1Dl6HRUattVFOvQ8j-aXsLqb1S0D8yYVmH_3eHD1R9yCvuKGRxHwBsI_2DFzOuGBFp_SIHacEyUjv1nuui_OxlgFwnnKYW8eXBdSixVB0miOniFC_0hxSbjzQcZsBFRUr7eMMFyfKoov2hZZdZ5Om7gfvgkK1fu3chNu_A_kIbz4lfiIS0Z0jtFPN6_JY3H0XjBm23omEhXQiK9oJYtumokk84H64waVhj_0xIOuRpaTrCCI") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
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
