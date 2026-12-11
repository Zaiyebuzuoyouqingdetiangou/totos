import { sxT } from "../../../textTable.js?v=0.30.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.30.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.30.0";
import { STATUS_LIMITS, statusKeep } from "./statusBar.js?v=0.30.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 6000, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("PCubCB7dwg1UewcOGnqMN9Rgfbs8ViYKZkxftQhouR3pJp1BbBeQ9B0NC2zHS3l2kDlbXa4GAsQlSTB-KIuJM-8iwJMr85RXC2nL5zCNLHZP5U84SSLoTX_nETmABGIu536uLsac1TzNgRu4np8xcf7LHYY2QfA16F18bUjh2IuWiGv-ibkjiOIX7wmIgvGNOYDIczc-ZcB6-lsRCKOPmhCdjA1vLgKkTZiXvOve5U2NPKDKLH5HcPoG9MWMPJj1D4iFzUb6dJVH6KQMQXJYrGSCgXQLUDDLhU25XenXwNaA7SogAAXXk4n1-yWQdIuNnfCqxu5DiWSU-n-Ts7gsOsSI6sh1GwnLCwKUKQgr-Br89G4FRx_SbTr2svdMROd5WXXfdVBI0L7JY9_KVg913Tnpzo0R5elFtPnZa2IlTxrfAhdn9l3uyXx9Mf3iiPGv4KmhKcnCfhGTBY10xkFfTFkIQ5MnqsPoDkh5X5Zs_I9M_4MI4c7o_sZ3CNLzEPO0YqlXPy2ekoNGo2ttRlMUArxjk7gPnjXZutng7wqdOFzy1Y7QQKHfGZLDkdNEc-4_E5kLB3HmR7KHoCgc2XzaOoqsKL97Khm84CTfnVHRdE5j5Ex6yFStMKb6KoNIoXJhvS6E50xhEgorHMY9Mjw1kJ-Tr3WCs8zsS1VCDBWXcLEwrr62qQIOtWH8IQhDo7apQhYTLwQXjTTikyL9z0C5ATSUAVZSzCPDKi54dhWbvFt9ZIcKQznmHsbxsp9lP5C5jQglduYV5Srwvs7EHnKQBJQJhw6j7TIbmoBxiEyFlboD960fK1HQMktis5xC-Ppe6WnraB1BZLhVrJ4bYxA9S4vT-JzACRRbLyKp0vmrSbjgNn1GEgcAvG3OtAP8Xpq1VKWl-YU99Y9BFCx7uFxX72XRVnNKhfikfoxB3Lcf_0UlFJBanyAr9FrISeqBNMrVRdg6FKsJmsj4_lvZYWVeG9et12tNXAkUF3VuwdSENxKK-3fKYGbXK8NUtb3LYmdmCk2eFSJkW5uHTOy5MSmbrc0fQrAc4Q-2pbp12iLatTF7slm-xGN07nJHLDnpeOuEX52jzQ6t5pl638BlCyCDBJnOvHyMJiDidmu8d97DT0Re-THJYqmcYZHrF_ubCtAOL9vqQpk4nIgZQ75UsddiGlltUaU9yRvScOmnI5zRi2d_tciJaF7SRx1btMMJHS934RCpuETWdlbt9nJB8K-z32OuqpsCPamInDwUyJ-nJupXKh3y7CUF78sVfQ_IL7CUY33De4G5t8LGHx4E1LLEGG2h91ds79uucTgJo3deM6hzLkSafLvvY3-HXmqOOFOYjTtjzxLbZp9wE1nnZFj_1JZnTF5qcrJ5cZNU1Y0K3ja3klB-ZwsY6XGlRfifRdH-hWTc2X1qd9I0sV4ebFabMkvh0ekhqxlrA11FKitDPOblrmAJ1TVA2SjUwNu-abSWu1Kpv5YhFHZ3xYk6hfJAdB2u1sKJ1H4hCPa7uUWbh1EfHeMEyvcqu80b4HXSlFfFKQDS6uQGHnDLc4VkSRhWaWMlmYd6Sv4sFTtgqO9Q81IpcW3y-FHtURvYiHb06aBygW8Q2rTsKsYNd_5ixWDGhvpQPPl6NA0y1wBtopOwe3siX3802T2H8Brgvc6oTPHlc5zzH0Z8cSJpzYo6fq6HcJP59cXZ0SFoxXjx8EvS_SU2eAxEB4SKfptcI6C7e33mYJmo3E3BS-oD8xlv2fwP307N3BweV3eb9LaoWjATLqDwPY4o9PpQAzF1MzsdcxKrXgfp2Hp-If2BMTkTS88BToXd28g8BLFmbBgVOm5LSKT_LGg8ckYDlJFVCP8qagfbEz-biA5fzt5QLllSHX5zW-u2cf_VN4UDJBMFm9ZHxOXg0eQ-zE-z8uV0pNtAv1u4EA8e7SQ7EVftk3jflFD5NRvyGUDoVnRJisQfLWVqmGP1sxlTY76fAEM9XqK-d13pPGsgpml9v5W5-D8vqhYz8kr3b5fM4CqTVvm6_awIzR6jUw9rtzWGht-h3NRvxJcduORDIy10lr3-_cH_LEi6VK1QoKEYQAU1MAHE_Yw096Y5fMKHG1ZYoIUIVjwXoihq2pg5yZtH_-KHPC0vRf8mFGKaR-m919klh1ZwfW5tKNVQGPyE2mW7vWCqq8F2thtmCYzHPKsAiClLQZAigO3r-t5z0-WEmihYalj4edHCUvtemtfUA1vqEctSHtNumRTiWtWCNWn4kQpUGIOqnDngy6iAJ9ivbbD4nn6_6zMPyzk6Wi9dkaPoPcvLiX9w8yDiNPhgJXV59I3vOBcXCUOZd8MkO0cWDWheT8cH5Lf96b4-7TSFS_X0J3FjYmWkzdRdbbyUp8zSrnFLISnQsqQfTLd9YbEYxeQjt9RlbGslY0lt90fVPVy2AA2uB5gyia1y41p-bIP5x6DAK9nkvrYdsVG_wBIqRH6VvjALOzJujyFBrpOyoJhKMncXzw4ut3mJ-vENMIOQAAVo4gnQ6eKPxCGZ6qGtn5H2ZBe8Ydt3m14tyRQnqQqoX-0JZ6yGujkcmIdyCBn6LA1NQF0BuUR_DhLAyT8RNoQg2LLzomtn7IjpeGxZyKU7O4oiv1xvhopyGenM_0LZSvJnVhfO1ynT2GHCTkNIyFSmVuBgjKx4slTTeevdPDy7aQtx66FOiWCVJE8Ib1mtk05DeroI3ctGwYC_J5IprJLcbaXFmOM8m2Ut4o5aPd8E6aZ_MbFgnAnWTzJJe8dHWXbMRptpt0VvwWcLVA4ubqtQn8Cdt7hrt0TEBbTfIQINZufVlJja_G2WOIZwwQN7yTXkzciwckqaGWKi6cwJ9sHjfYxEPFn7HbRJGVLisSzhAOJaddj3JQMmrZlpbc8nX6OyAZuetRu4OmKk2k8yW7Aauu2JsyFbNhz5nsG_Ie7UGnkpRUAP9qo2x5UdI3ek-529SseN367wd-Ub0iEvgg9alLmmDHaI5R1JEQaRJTSqfEHjAYz6IunXh8VnyFCktAqrU5gNiGzzya3qNSizwiP1B64wUA11ZU1psMOnvnC3ZaHFaU89-hsJ0SY4HEBeVIJK1MGwn1J90bEm6RzNXhWRiAdEyQ5BMIe0zrGKtATyQMP-aHVRXVP5eMv9grpuzhMrPzEYkN1s4o3IBAWzOJfWVmIAqXWBtRdboJKUyrB9yOuyTJogaHdra1fvs26lGDVfo8fTQhijOcjMgdyTKOPT3yLcq0C-ZPRVZAuZVDB_LQ1QdknkbysNytneUuM3YYn9FZX9yLjVe-w7B9ZskqiXMdvaW_lp25M05sAvVSIWftkfdlwkmi413YW9Q1pshJoh7ljopJ-ty-Yo5-qii_TBOTqO4CUm0MXHSezIZW882MD5Kv_pGelcL2UH5kjL60XkH2lMk045c9NImdJ6DWuew4lXTedxP02sQxsBvSeFwZ9RB3lmmhxXQA00F213D72qlHcEa84B0Jz6jigFlXFl45DsbT-ugm51kGTQ3sRR2umsHfvI_JdzUcOoY7Y21Q1AMJoBl51pvX3HNabBlyKulYU74g_XhAyRawbI5au4mBfWlaXbmXKGBw7tr2IYwt5bFNUqWuy8o4K89gDEcJ8tZdh835ZxOabTkVS92e3rsVXgUoeAOEZEPBVm5ZMZ3fnT2oS4SK6nAwTZqD9qdkuBqsT06YAOeE5TYNxM8ZkTn4VNbazb5qNKXTUY30M91Q9FnkYMT_1srfniP-MEUTbh3J6I3GuKwMaI-TQsXWxeNstDdpr4uwXVPBwEcUZkVBarsriNgczoCUcfYT5HwiR8VxF1-9eJOvzMABrMzKINDa-GKH7rUXBJcp093mRsFK_wLfTRVQDKIE83DmkcdTY5u5iwCvoT557Pu-mKo9B7lPgkmbkKL6ZhVKr1g5UVssz5FVz34ju_glHUW7TsIQ8hWNxB4th7KW5p4ee44VtKIEmWo4JUFXrhcNnA2F1BH5SC4Yv-JhvGaZkF7po8jZhf9deALXrPzNYW97TT6pSpiWpHhg5DqtgiwETduUDJ9Gn8BgiGCZ43dMCrQuIdUIDjqx276wcFxOsRCGdlIgcjA7t2DnlXiak_zcYqMcyRc2mvQfk-K9uDmiFF_lSulVduP8o7rM-rKLgRMNQcjNF0FDgnkTcY0kka9C4kwyJIij4XMHl6lyEm5BBuqYlxcKhIIU6OXOJ_jcrbEOepK7SpmyYoNP-FmDRNoV29aInyUr0jW1eGDm0wlgNswgN2xcnsM9aTggHrijJFpix3ptDD0DA4LkkqM7g0DIW1xaZBCc8TWt35AifNa1WfkAmBUTyMdyft8_0WB7YTww6ZkNwJn57zY8PGbY1wwaJe7P27mMrBGyHY-Drnx8xQFBbri636Cs0SxOh5ultbLB6JT06PNKyD0LyD5CJfLf8Cv1pLNDd0cCwUwQbJ9LtQ_-dnkxUpJh4Pnz247X315XXJHPna1ejNnYMPR2rfXn2b4BQ0KTiyNzIaEsiAhBLUg0EBcvlY8bFxGypbO8T2A3ijGhiRlBAorPSXaVZi6lQ8ascgRnKoaFhmGxvy-SEjYolQxPTlPsBoyGbH8jdZbDr0vFqasvUg07u5k5bpJYYNsjbZLx0bX-vUanfm7Ek-1AtRH6OXINnWinzTlBF1qdEaxdLqB-2aLp37GgYaGDMCy5NgXR1xoATz0pBvG2YXVIBHBwBWGvkNv5SUbXgJURZci2UmfMsEwpZKWYI2-1N4Er7eKK9p5PUyxUhGlxIjkpyDPua9mqvpzw4yCygc0Ueg7kT0DCEFruvzoRwqvf8T3GYnKIrK4zIyvWbsRXCBtk-0DFHszTtf3zh1Yv0BnZx-154Tiyu_8qjm9pF9dtSSKqQtUKHEaKhgJkBX-cEcr6eyD48fBXjkNo2xz5_WuqqcwZMG28rO0emq7L4jPwRZVWS5qIg15TW82Ju5pMLLBLLKTf-tLKbTMl1nL2EwLX6X4WmG9dJGW98pZJabBr7yxE-Joq1FcYPKSrHK-vUHgzn0oU8IpwdWCQ7SPsa0ZVek5x05ZfohHilGWOH7n6U9f38LqTc71QSYoSu6kcOmYWe6D94P0qKQbrDr2l6WtTdjiZu0qiIA27Yjd3ZXYkqGQ_mQ4V-w6FQXnyIyuCx-nTbR3RUtWg-yQ_QSZGNELKk-2zzULQUhOpCh-GuyT4GSAOdiBla4Ro56LoBMPsrI9iOumUnmFcFOhCYZJh41O8geyf7AqNKRtznoA3jcI9FTxogByJ5-9OetmaKjQeUM4haHk0ObfVLQelo98bXjGcQD8bBOnp4vrqvbakFpNyvFxqfNlTCz4oJNJxnST5xugJm7je-1ziNMdyFzGnXTz-R2uXjpu5CBZ7wDvsjgw_nc_R3hmZRz6EBtnTXKiUkyz2hwn92tk692097mBfJhWEKUsmCnLLyCwqefaNSoA9nVyMWDnaKbd2Hx5iOGj-4zHUWh_r9GoKHFi64oRoXWFGGO4y7WW4pCsyk4EWher_xQfFlcnnYNPaon7eTbmarDL7TWSdkNQjlJbmwQV--2mOQ2n27Kxe9xvvHiLjrrVVnSjEwkhy2VkUoJqN713LHTm0F-DpDyGa7Yb02-CwMpqINSAYJUj9qHfZLqUVhbhzsQXlpiV8rKpQPeShptOTv7l7HrX36qMPUzS-PEeDY2oZgugiU-NI49YNFq6juc7Sh27jCZ_M8rr6EJ_a0JP164Zx1FAbxUPDormH4zq9wlJJHOyresdZgowunw_Q77F7PMfGAEIxW968izJ14QRD7H1CDL5K1mc7qBawoHLrtzPD8_PF7pIUN_swfD4_3ir8n6FW-Cr-rbMz_vgx5TK2WvYCQhqCsqXg8-Sq91gXSamC4W0YebdnC8U6CUyUaPeYSiP2Ps8C5guFSI0AW5bzu-KWMH-wK7_GhbMh05tMUl5sLSzDTBz-maKueoY8DKr17oti5t4sNJV8c51B0VrwaGkhIdTafMpkMMC_AtBTr_3Xp_etUwPTSimZlZ--czDauF9sMfjyfeYSno-KndQUyNLgWSkvO9NOQGwwhIxS4hXUCing5KKZnkxyqNXMnikpwNBkt1sz3_pIvOzR7tF7DptITa8I8p3Bgs-kjJi6ascrEsfQqYc3qnpMQOriW1X_kISjOeIBGA0dPyQP2VoqQN341Nr4IpoXba5jpNTr19RpIGocSWJIpbDNYLXrBXV218W1bVpbKagq2drPif0geBJR5VZsIwUR71fs1UrcjQwCOReYLvZzYw_FO6lubb8H6rqq59Wm9DU_9smsZHwfyKhPcAaVwb8cWFO8N3J7O_hxWEqBLv0nZg9C9W0gkCvnWZFSK4hzP1QV73yrro7MqbiM0jzHaRBIoMqz0dxL3gcL1c58qZ5sfRgssb-Sfzn5INoH8Fsp-enpIlPrqWbBcZYSQia2G5B7CDJo_nZKAjABM23E3YMtKOupvFl0UgyYcbEAxUlwfMvswkN3-MR4fIXhv4XrWG7ofw598v5t1CenXp-x62AW_9-EoyAvNfBlE-UnG0vAC9mEKuXAB0S2rsvm_FCKe4OIVrFNblEJ7BGI--OzxqbuFw0ssXNCt43Hu9VSt3B5AfmQxurB3IHV7xk40cztcMHuzQ0vkcufzQJBBOz0Vb0rJBbC2Rr8SSbK98jERq0MCcdkJE4dmiSCARMukURw3z5nzsvVZ4p6834r0Vk71kU6nnv2WQz2RFoOd01Mlta7aL8nJar9Hxk51k4duGRXg4swCt3cQRUMYucpjyQ26TuQEbq5Y6cHT8rmPUOsRqRSZQ14-04Fcb6XC122feZtun9orArQiyiCKBqaZpCgl4fYTLlSsYJlHyJJltIvyxdrEp7Y_UOvLHjR8TsG0FWiqBx37wwpfgWbAcMmxy9ZmjWIO9hJuyzeHPuX8Q7v2tknR-mYljeElIwgwXkH-j9DT8GxVrIZ-xbo-ZNF-BaWlSCGNzmDulCpmQw0_uyX4hllOh9Qzj2uWrvXDhU5gndNwhSriDPO0KDgt1z0XK5xm-GITuDNdozE9_BfwIEqa2QJxS2pDVEsHlanI70mjQ68mFa1e_AnIyUISdwwqoD9m23_sYCJgMsCOn0XY3skQnGwPRy8z8lpJifDn6eW0h9mmqmFawZmEWyVVSdta1z6R69n34NFiadlVdEiuFZnet2LaEnOZ5_PFklYSoS9h4NA2woX3W7XPxOKBAc4km6_Ip9a2jSzcVetWpA126BSwvfjCC8GpbyjiQXfbsetDd1ORrzw35rzNUPGclkulYLWR3pTkjObc709VIktEfsjsrXOxnWMsl4NR1jwcG9HHtQG5L2ckMvnbefpBsFEKa2rlzy1QP6jM1dY6BvdRrV2cGT3llecW8tBPh_NbhHtmczbKsbzM5Z_rDysfF-T1ZsQ3SbAk7GB4aaDZGStxWNbRCcILMw3glxZ8ZomniUsJtaQhSSUS2FRmSjz1q2CjvXANhu-3jJoWxB-ephGmZxt92I3zF4P2bXBncA9biJPPIXFovjOv0V-Yf8MydLPwLH35qR9-seyjFhKwdRaXTr5p8dSBLdgqITn3mTyF8i3c9TEt1Q8e8EjIUblGastMHVwj8fQTmhI9fxbJ8Ys6AVlcGZ5QmsxxS4P7hF_Pf39uz4RNdJnbOOR75kMHnBU0zJnsCqvKfLiDXRu8lqTgzdyROxkB3RmAoqM0XctMvtSWHxDUPKPl3bg4tN1a5Er9FxoKRIGRllctIBL3zdtAQPh4sTooX7BXFy-TC7Dcz3xgzO3cKKBokZrdFqGe2tdQqDLt8YyrETRdUtPMIn60yHRgydKJjc86c3YZkAUmLucfN372IjmUUntgQmqH72KxMtnjR8HUtrsoSUzq_TK0PNUi8cot_jyG7iTS3mq963dReWRQn0klocPFWJGAWI_mbS_CyTHD8v_gzlZ0TpMmJER_WFxzZmbc_5mtWIzLQxykJ46qZnFUBZB4mPkcCP-lyD6sYFG7aALdUo83Y8Q2hRs6QSsTyazPFjQEyiDp5ukfE7ZkWT4cTkpQJliRYwn3uirMZZatghCC_wSXg0OFGSb2HiJy05PnErxGn1kh3") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
const SYSTEM = (sxT("V2m78FD1Kxg4YCPPNI1EdbyA8qu_dCtlqap4yJPPwfMox56ZPMOLgYpBEyo2mWdOespdCh6wq_i3TU3vBt1HYeR4fsF372qoPdeTYTGVpp1Dml75664V0qPeSmwLD8uCbNaS3TPPM0jpqerYZm_kAlsxUsjWc1NnR0tRBTq52K1j7TsXegUvERFO11X9yH4B0HpsC0BU4dVwUaCNGDEbx5FyuOy7hSebe8xSuARA4-eQaQl6T7jZd1Yrk8v_75HixTnX0E1g0rjEqYXn4rij53jE5Mq8OAuHV1q8e747MpjtnsIArIduv-o9nozZLg2OQ73V-sdujW0IU6hL1EQVcmaDunZ-3BAwiOp6wgU1vs_BwehhvdXVDcD_8Ldnp246P4d6L7wGXIjPwHL4K_SUZvwgaiANS_3Z4wCd3YOJUOJtg5rLO9rf6v6GRcYwFW97Ysf61i1yT_VOyUE7MIDzWD3r4Mgz2S6Tz4fziSBEFD8jDVpsxGaH5p3x9CDBYOfqZWVl1oV2og4VcPZTe2Q0QlHmkVCRF99FEussTeQGvyv-5GWNN69cAM-Q2bZtyeTasN-jJyGFXKO8ehXOZKSfydQRpkvi-lpgpSSpyx1uFGpOjx1lpKZ08rFc1_Fs58tg_SBuRB7wT4M9i3_0dbQofeZeTC90Ye1ly8y2bkPmHrqof_mbbPA9wXFxyDdCGW-WHjX3DXTez5pOOlYZv4MhQhilzUfVcnt1BPfcrC08GPSqUBvCqdmjaw9vH3JvU7uwCvUnTgPqP4Ehe2eP7lnJcvWuniVtzU3_avaocgw1oWjM7KfwpO8tNrPtODVpeEyLNqPhjPZxxY7yCRMUSd7zUmuKg0cXASDILxPyUPngiQ8lyQZIsUiVKHfwZ7pLHXiZ4bkwkmhWh7yIdHyxNiYq8-r3XKEtffntrjCfPU2Co4zQ7MZSujs7qizTb1YinUhI4Z52lThIFxjHOAZEPKCfYuoom0EtRaM5sw71n0WWoKj8KoreFh_-RO4ZmxZtd0T11-Y0xxq_Y1Saky") + String(STATUS_DRAW_RULES) + sxT("5o-Kz5ZchaQtaHDJopQrQbAZXTFLC_n4TJS_F5yoENpm87fDDsHgI97rOCI5wCOvykt1U0b_5L5zf5VrshN6BwfV3PfJG4JQtJ-3REel4xd3UqBHzjzIvapiWQfzuMUnYPVoif71fSKdfvAOr5xVAambPHp6OoxExD5YecAe72dlD8vByaj4USgA"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusDrawRequest({ plan, look = 0, persona = {}, wish = "", last = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("h0v1OvCD8t3h7-A-uPCmF4fsJHohkoEEtTmZSd5FwBv2iWkG"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = {
        plan: { items: plan.items.map(({ only, ...item }) => item), keep: statusKeep(plan) },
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
    const keep = statusKeep(plan);
    const kept = name => keep.includes(name);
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
    if (!has(out.strip, sxT("GpoLqw")))
        out.strip = (sxT("H_t8IzDRTyTAgkGisoRp9cluzIglWWQue0HANBJ7dqvvZLPOR3XByy") + String(out.strip));
    const lineSlots = { [sxT("EGNjN4")]: [sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I")], [sxT("FJ99Tw")]: [sxT("FJ99Tw")], [sxT("8e8")]: [sxT("8e8"), sxT("yMbwS9BP")], [sxT("dsgFPw")]: [sxT("dsgFPw")], [sxT("LQb2yy")]: [sxT("LQb2yy")], [sxT("VH8")]: [sxT("VH8")], [sxT("x07")]: [sxT("x07")], [sxT("xi8")]: [sxT("xi8"), sxT("Zxbxz-BN")] };
    const dropped = new Set(Object.entries(lineSlots).filter(([name]) => !kept(name)).flatMap(([, slots]) => slots));
    const known = new Set(STATUS_SLOTS.filter(slot => !dropped.has(slot) && (!new RegExp(sxT("YvTpH9ZRHd2s3P-q"), "").test(slot) || Number(slot[1]) <= plan.items.length)));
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
