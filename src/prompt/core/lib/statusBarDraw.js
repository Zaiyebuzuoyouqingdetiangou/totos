import { sxT } from "../../../textTable.js?v=0.29.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.29.1";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.29.1";
import { STATUS_LIMITS } from "./statusBar.js?v=0.29.1";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("czJJV8SkZGxflKmQBWHkEz6vSLbAm7PdDTRYquF1CQ_Xz8uXlUZXuo4CTGrE3LruecAWFslUgxqQsnB4QDxPGFfsjSxdmAvZ6LvS14_ZbJbwTL_7qc1QYmprD_ijdV3owINjlGR7uqd1kTTxlDgjIs28tns4YO2DS8JR-k4qXugtRFit-Xd6KGI70VZi_81dgOi8AL5SksHyObtgs532wXUPdBt-eUAsYVQiigQtM82iXJLOGU9twi2PV1h3Jjwvwz-YPFIbj0lVYzgUVfdN6ZSYNzrE9Zy8M51WqyQZ_CD4hXMNSmPl-rtEQeLp9iAdmSiqvzVv_Fti5Zov0g4rD_e4r3stKylhFiVIhq1dDlncGLdSPzcapoXhSeFDzoVjHL0L5SNJW7fKsoEbYFHIyywRz5O-g98sMep9R8VNlhyqkAiklo0yqID8hOvkz8agWJe8xuXKd776iY4CECFQzyTQT06ZGk_IrOa2nZ38JMaPuHSErUmHbGrLkjC4u5Q2vUTL5mRhIDEg8KZvzHocpeRU7Tn0q9QKnk-83GVFjat7G1DEkB_Ad1L4cdYeogf3fHVjwHQjfy2sGDKm81AZ-HBUYGAtOlchq-ZA0DGwSuNV_qsvJ87IiDvRADoBLXO0-tbalzneeWMZrOI1BRV0MVwSM1gfiTv2YZONq-9ySqzfioEMp1aX24-UJkrKAlkqyZ58qzqCHQsGX4CoHB0Xda6nyRseATkS6WZ2kXj0ewksJLaAAT-ol3AsNThhHnuLAdFq6ds7EFwEpRXMx0maP0nznAmDFy0NboXzX7NOu7SDqLYjL7tHIGhPhuwIYV6NLkwIqLio8lvAgdI9iJXqC1Wt8L-hExvUmvsNVUZMM7HPC1ZlVptC31mI4rf3xR2U2uHIetmyvxrR3h1_RpgVgtTFCX64UpNitr-pfAg7eywhPpcLYfo2YnjECIh0uyB8mthO0rXs5hlbFibam5_0kJs3TcNs7M3y3rGTUhFuWVQ0UTtFxxc4aRQ5B5Q6bUO77lAExlNXtzu7qW1d_QTUjnpoZQr4B5AioEYhxt-Sp6D4WKoRfjlAoODnfqZHSl_Jfwr-dq2NsBmpvHYU62Px_rEU7XxzCSumTpskMI18ZNdSGXt8ICHrUCA0XprBrybvnh_UdImmP7gRvcjWTSODuYmcXK3NZUhqBT9h1aCsBGZmvvKRmYfxq2kyfyDG0Ghg9wpky5wIk_998S3roCekHiJ-aDAaMTb36XmGVTH8QSWa_MAwkVA_iHFWvih9e5pUzC4UMxce6JuvdUN8I2sfS2BLRiDAo8QiJa73JDYLIwsVvNR_jxZk8W8UCUmzHa2ql2b8wzOU9rF-8xnfvFuKa3GvpZkq_9aRxomKiyTXVHH0kky0WNOjl00jeJtEB9Yzg7hkqHfq1rZC2dFk7sQTMwiUodWTlucS9-EvB7zT7rZC2GbVWhX4lz_NBvc45jaeobxY9ISw57bR-LV_fHoDWgTKdzLY9Vh6gbzGWw6QyMF6pNRnqyid_2SnZcEfoIvh2k9YXtXkdkpXO7PdwwZjWiJBCKGYmtpGkmZcf0r3Cdz-fWImCqCF6C0QL59ZXbx5j9NUIHe9nRYOEkA588ZV0inRvHYqHPhiz9m2j5eDWoGBq3-k8sFsD5BPZiC08ZrqI4mBI4a3NzAZRkr3BrNdA39kCbuCew7ko9RenRmeRcMA5plBFjXylUhIZfZXbM7-YahbQx7dw2TjbJNU9o-7isPSROpG_bHmlk52PiGYHL4CsSeJ_1GTTpAlyDDyZ3osBx4Yu6Wy8W5TmYxUo3OGY-hjWf4TdurBJzute4IQW0HUr3q58CnVkdVrNj8RepK23FeLmBFiXzpg069xxhvkZK0b5dpg8tcOOiL6FKszDMijS3UT28Fvcbf5woNUWzeyKRSTBC4svRLkDCeIuptSLHicR-c-blyVw0_D6VJJZL6XJkwbQz4macJd4jF-PptWy2cJjFwtt7ylc0E3JT23IZLb53r42-O04aQ7AynP1Kqs7ZLD1gjGjf08oOb_WARswuwr_Fj2G9-o0zbCSlK2CdJR-MZilDwmmopUMaTlaNd1vPafZPPu4l1ab7VkqiMQdrfEDpM2wC8aETRdm9EE0BKvYLUj3SlpBMlZkNrJl_cnfoGKeXdMMl197Gqu-02NJGf7vl8k4UxF_m3oNTb1ykL1Bt-Y3t8dVKuj-Ck34ihqzSX5LfVccg_wU0qxuBVNPWzmLYhS3br3wNvq8Qjx1r4Q26X7CWi2Dm3q7nLSae_Ju4dLvjZA8nl1M4v5iUOId_wGBnIz5oKjyf1xesgVcYNO0M5zyuqB3YVLWBcKArImIZKTU24Z789ZGKvfI07R3nRI2xLF7J8FMvgkSo57ftJVFjVCgtxPtB_bNYLqxLb7uwOPmn4FGYHIX1ReuMHhok85WYDR4E5PuVIOLJeV66OkA3FsOMVrTL_nBIr4omQvWXQish329Xu3Nf2676_DYRri7aKU13_Pgg35yw09MtEXhvGwpNDB34uAsgL4iASNz5rd5ibwRk6nLn4YEQVJ1K6IciMnee6iqA9jGhPWt1-hkWrLai98QYTq1eJTMSTHEXAJo1W04lERhpT6MjpU_KhaCT6vfeSWMD1Y6g-3a4jlDjPF440TZHcamnMn7OgJ86FAYPi7njUXG4QH3CMcK6E7h-2BngoZrhsJ9SivwOtYmLM2ACe8D8mEqpTDTJN-bV0S_6mN2AFGM-kSxwdimywTzPy-XyVNj7DOzF_CUR0_gXJI_FyBLKezpAbBYj6JS34sc58b-sbZcc8fjESYGl5zOmhStE7BQqg11Mn5WvCGQAGWwUm_fIYEMNgsa5Sh7lxIGxw9I_NbrK2zrJ97zGQ1eYhNnQD4BT1kAKChEOJiuVVtmZCb-BxWBfkg0N6Sa34WGpU2py2_Q_kxtaYbohP26h0-UMsCGoSWSHqI9VxNdnm0h_RZPbLTcjYi14kqzLSBDvnP1wkdIc3mksd-CicXVwaqsO9J3GNVADmYGIvs-C0aE7PXpDGbmvPsDxspyQ00MtjrLVRs6BnRO3HWC7keGXcPcCHdi2p2edHRl_Shqng-oBBguFx7jPSOIQWtIB7Txkxbv5iCMJgUlEu-jp0CRN5wFutxpHfIFuyzeAMyOITcN16T30YjwSQ9keKKtQuF8zIwYDPnFQY6YgRUmF2Dv18s80IxLWv4h50Oqmfv9teHBK3VZLeBB3pIsjdYe3kcEbFhRAAT_eh-MiZIyajsu_VziT4z7UEeVHld1i8UyYVUg-LVLfLQNGREMHv3tD-sSei6ckMchcpARKlDetyaGZJ33cKERVCOSNk92hGavH-7gqA728agZBVIUCaVunRXOLrriVJr68bhNlnDakOWu1r0FeaSlfa2AUW9G_8L5dFadISzfx22Izp6hcKhAsaMAG3xfjCb3ZpSSsuTGKkzxvOdRthN-V9k3aoGXpyQdTzx3WiQBv2Sc_vuupoAzQuagU4e3ckObsXMx0fy1UqsIbKE5x4mH0VR2tKj6JK--j5HhDrg8RmC4GX0f6bVZeyV8FKIXk-fXRTX_gmpdfvWNUEDuVvSpwRb23UOQISm7xxUonQcDKu3wf-TRM5V-NrlniGkg4GEWbUaDKkHhL86nKJro2YbzoXtFped-AJKjJtWKNaq95YWPIv9SjELHmvKrrlGr_elRbUDIREHPbZr6pJfcx7DiFpW8ciDtvR05T9dNIjFD0ERPWSEIa3iIAxjMCaqw2u1Me-uU21NMQSoqHUxOrD_A4WNpNx74CmtdEGXNQQtG5HxJNjOu9tutrnrLQnNtdwPO7pi9mNQ_Vfj5EdUWRGJLWMmlQk8iAY_DPMeiKml7NKRGhhyGJop-0OaWH7EGI6fHd9RlPEchaw8QzIDza7y4hVMd1q4bnIMFC6E2tj9cXWkhM66u1-XUkBqQRgOAVbqfiCFOMsqvacBz7xBuUoeYOsC-5hjQE7PInGl0xr0Ig8l6293pnyGdR6w0SkMGD-0bR9BQA0ln4RAS54tEwuVHuYj9__Ov-UXPsmmlZduLIVn6qfPQvJ7VPQtToboU1kG8ENwzNuXjxERiO0vjtPEH7ZHQ-wO11NdgjpEQrm24auO4VBItZt9T7zoKYdVYtCPHgVDMIOWAlqY3VrXyQB4BEWQHtgz_4bxVU8d2W1Bg35YP2Jw8ayl0YZUsuw0I2xvSLJOYOBzAP-1YG-Evx4xqQhEk_6E4nY0PVRznmdqemsy5bjRIUVyx4ohaIzbsNI3D5j6NH13xLCWL4FziUbhqleRCGgaa0TMG5s_-rMzqNWMcTziaMECSw4RJwQFcBSaPmfhmuZlnJspOLjdlyTdc_v7Stk_xwCp1rinUBvlxKQdRjUGDqeCxlrlmqaQBWDC_V6sqmmHzT7XT86OPS4ZoOwuHPBmdVy0nLuxUyAOCJIsaDr2X58dPMBim5X111KdrQsLE0N5CjnsLWZB66x_4lHSEr2o2DZqmc_LmGPQ_ToHWm8FWIDOOExv2gPsJm3RVcOmJLrkNJ_LpsPPBW4SvzUFNPtFEGpHBOwbr6s8n37un4povGudY393-6kiAcVz-eGzqBpwroIPfRnpQgIkEvQrSrcQApWlTANpP0To7eG7-USUMWlt_W1G4Bx6uMk2Lx9WcrhuVLE1CFljQzZS9zbnf1-SVY7w_cuYizB0LxfLvk4fBBMo63jljgESnK58h7vN4ORnoZKtDbLH7bzTXhqkH6yAOgWiote3IL8NsCcvf52slFQqDpQyYkDNgpTWqCQpnXDA4B9BtZAApUwCZQ2AMvg47O7jFD8GRlACiUUmZnDNdB_akPZm5G3OwUqTmpzgQ8zoX2Zrs7a1nH0Pe2Rw3FuVU8DFEtfXv-E_b-8Lr26cA1QXnFTKsotlYDSdjU-vzNUyo94nJF0nLEgo0ZGIIdTOrmba_iygIuSlkxlKD_Sj6kPAfWSxz8NP1t_6IHxbO39n9wDkSZyRjpKoPbVAlrgWSoR8dQ_wp3x_GHZnq_uhQZWL_uJKvvF9Up8-xo6W82FsH10CWe0_dPOrjOeKqzO7IepBUjrcHbf0lNvOUzsnQUaE3aqzwrWwlwk6-rRzQQVes9HOOcz-lM9bXIbx24eOF7-CDJaaM3ssxzNSmVvSKem3CII_fChWwMvCiXdsaNFY0BdrXpyl2H1g-vb5EGfJbx31z7TohBC-xAjcpTQwtPlmppUU8KcfUQgHRWijsiUUTNjrSbAxphUn38unKo4AOZHGlFnj6AATfxAMB77jLitixekpwxEl8rdZj9LzXRlGfm01rs1EZ0ur-5NBJcNn6imvxEUzGEMKawa7B5WILiMPr52v20UX_tDm9HVMCD-An-lkqUrI8muXOUJSZmKTDf-vfYeHe_ZyvV3Cj7jQsSvQh4GWnoU2kfUFb0taDaLYqj1HWYfsBBcbWmoZeshc66apAzDrczzuVrRBLf_SWsydMtn7PRwW_vsMXW-powdPt7wYFWjuMP-eDq3V56OvRipSreiIbe2WiK9LxQdS0iVH-5Jg6qqWWK8wBFTiaKZBl1gP4TD1I2EgtQ77t_zjcq7eI3g6S6c8lyPDI24W6OeVJ-mC9GmmlpvqjzdrBLdXVtALPi3Wh8gIKYvBipso1-O2_OCykGB5ROPuAVhnL75IjxmYTkxLKIe_vJlRBhnzb1AhwWAjP0GDBAHxibyr_B0-B9GvkOw6139RMi6gkYrORZHYcYaFLujva2NgrQqgTgIIH_f7YF3ttUceuKykcxoBs_d1opvMiTSFuGH5AJqtyCy0FtfgxOgFHLP25JbJbdOkExQD_cfIXcZMJkljQbjN1mWmBTpVvjOSwH1ibzaSJrzj834FIlh0-LZXufxjIV2xiZqPX8HOgeldZxOcwBX721p_FKQgvUnUGtCgvqiyUdoUe4vlmZ5iN_Vr_cEN5KeallmSDlUb0i9bqZooDrD_zy0SftcGMj0GMI9OmfHFVt48dIyWu9rX7lqM-BL5RYojIYyWFISIQP7z9g-1hkCZpJBLMbADSFeJ8L9L9sIQx8w496ZZ-zcMCp-NvX6I0M0u44J1VE7kBVs1ZrtR5QHNe6kR6x4TDc3TyQHb4a4rA0q8gLhz7UnfmhI8MR7ncUvDua1Yb6GgV8b5eMjSN2e2WQnMs3O08VO4hPjTg7xxkTFuxSZYRhajqz6h3v6VTPL7VQxJy2Gq-XRbb-Xdyw4Y7EVZoy-BF1jsI32f4qYRftDjugeKZDzf0wJEIxfE3rZM0XDnXDjd-v_WhIcgAtsR0KlrebMBEZypPo-ZtDlInQwmjP-EDHrGNwdibEi8OlpagSzqzzJYxQOb6o-BqPNRzNue917A0KQuvkCeM39NjnQEOArHjPsjV1xj4wTUwcs52K38bNx5MoFGxYjxiwq8kjotaNaZmhI0mYFxcN60TCM0jmyvlpij0RCprV0zCYTp05cBRAPa6UxczdRodMOAZDpV2ZtlOGUER7ul_JZEasgLt2pu5fEYbzDJ2wiMtnC6q8riyfv6t05ZmKo0rpxdFZdWb9I6de1GLRyT0pRlgwDWMD1KDNAqXn2YX4I7TXHLZ0azJyAMuFVVLYOAxKUpjEaf6hJdi-m4Sj8CaTMw6PVQq16UZJ88n5AGHuJT12iLtA-Hb86HwPKsEVPnO5IGWhbVKO5XqnzaRhTVWL1_HGgHBAFQOCb582eqzIqBo5_4XrjoG_TQVwPp_7qPkZnGAUJzpfQSBybiUP_0bKd5isERCFH2E1KQ4cpwOOlEmo4luIFrvOJt8DtUx4OEi8iEzrFGTUgWBvPbuapFA9lRDgLQ7YRI9HV74N6fhd82U65rqOftf6wc_mJ04ZbZZQdeFFnr_BWfOhPHTJ-y7AaL5RYbWvE0gu9xooNhBhCB9vDC_eYB4XqYFOBxuJJ-JYXP8CrfEj042LQ1ktMoYotdyid2kN_2c3kzkcSsWWSat4JoRSaOIjcBgUtpbZ_YFEra0hYunDGWidZdpdU3b8upeJS6_nOTzxeeeWZcl8JpgXycEw2aWzQrDh91tBvs6zG-M5a5LM0LL1AXxVPIH6kPsnFbn_vD1s-sZnWzGiQXkLnO5SNEJ-JBTfcAhd3Gqf84xsM7p4VasYcLHizhny_2PSaK142MnBAU8X0KzQhYBLccQ4CaI6n5qi5ICN5bPUAFJto0UmmZBlM3S5h8fze8ycqz_cFV9879MCWnQj0LXsot01vMGN81GbUZDpPqvjVaGnVaPr01ongJD5JvMOa3xl2QOEYl43uINFIJXDoyfd9mr2RbEV7z4h1nmJ5Ol_B-wClQXE4aINPNBbC2ihg4C75dQlGZrhYtpKzJgMxX7UvxNsF0jSDfY_eFTtslUx9W_YLxpMxKztHXBXsX5yajVtGBas1ddwb1P9k_dnnpcImLxSKJ84a-bOMzOw69g8K2YJhg2hJczw9yDdYdztkg5aVvm81zg-Yl5T-8wlU3fk18C1e9hwf7-53I9ETjRKlNXJcfJfFZcwZg9pDD0ws5nV-xDDhlk8-GLNVoT7LI_8MteohKZKsqTHqh2gKsOSO-3oj3YkJmr9phNOvhoEWS8JzXTPlmX288GwAbLcfrbrvZ6WVMhvcopcI7G9UZoYGfRLPZeWms-azKyxQRisjqnrbOhUC3NKn9iEKhYsu4vPhvngeHZmYt37eNZIJ0UnJO-OyOZNepJEdcIgFi8MH_DB5NofOtmFCEG6L34te10xNPEcHRhcN7bVrhjNbOn2AMqDOcwNUjONeANA6A_GKdLGAvJN1KRlvdDpmNHU1f") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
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
