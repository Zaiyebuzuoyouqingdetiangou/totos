import { sxT } from "../../../textTable.js?v=0.37.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.37.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.37.0";
import { STATUS_LIMITS, statusKeep, statusPages } from "./statusBar.js?v=0.37.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 6000, full: 4500, strip: 600, item: 400, page: 2000, pageCss: 2500 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
export const PAGE_CAP = 5000;
export const PAGE_CSS_CAP = 9000;
export function statusCaps(plan) {
    const count = statusPages(plan).length;
    return { ...STATUS_CAPS, css: STATUS_CAPS.css + count * PAGE_CSS_CAP, full: STATUS_CAPS.full + count * PAGE_CAP };
}
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const pageSlot = (n, m) => (sxT("6Y8") + String(n) + sxT("F7a") + String(m));
export const STATUS_TEX_WORDS = sxT("Gt5dagoOz5WxGveFzKS37LybhSiCGUM7Fgc4Sq7GJFiqbShFnDZLq3XDGgDfHcq9Nm91zaU5m9glNv2sMvZRVcW8Yk1bc6LTmsU9UKxlk0ztbaJOM6i30i-2htcLT_bFMEOeVVGPRwoTZAGYWxw-3YY3zwKz_Sxb5SVenL5QPvnQClv6xGmfWti_Vr-7g9R-s7fJTUrxPDv");
export const STATUS_TAP_RULE = sxT("BFrCMBsMDPEZKayBl4b7O1AtnLab9wjMXTyw4GlFyStaBWmABOcKDrdroy-ikTrb76FgXALyVuVDdoqdnYMlzgH1unFJABT6bOP8yEToP3kLcs5cAHFbIwaHxOGUhzVKPOa_Jxs_4B17aEEC-Ww6vrOl--WHJK7DfmAOURXomCexQgPfGxaC4H1jq4MkAwYCwNje3i4fl2UApGWRI_cce7hOoESStgrEVh0UW_uueFEoFnEEnGvD9j-Nm4Bah2obIHL59-_8YfKh72GlkKvkrEaM4dkpRmwUCT9B0YXc0N9t_NwhPIROWuVwFE-POaVSOn7_cfU3hhND_yoNSD-FoVi7NN2EvUmI7IVLmmIlFnOk20TL0ZNNRAL86fdKihq9BVDnmqbtWVLBXMhAf2eq7fsfdvjQzcVM1d0oTGamEg8Lpe_ueV3vD2UkHIG_FqFIMLSHnikhNSNy57H8Om9PAxPAFS_-4wUq");
export const STATUS_HTML_RULES = (sxT("r3-LJaMF_mgnbm7B_I3LC1n31cLFkh7dzaq8iWU6vucbbMQdsH0GoyJf51PsA9JhP9ujwPUC2ROQV8F3y7B47Hv2U0WFjCG509tXa4k8rNj6KSQSqDHjGaxc9V0aJxXSYSM5guEJMqdxlBcr8HoMiM8vLY065171bjQQ_UBkkpNVCfDcOZxbGqd4IzidfS8kagx0TOoPafdXgaPuW5SpydLoXvDQPQe7YDFW3bIlnIYJTTQqdCTQcBeYC4QTjIFmJ3oA-ijeX8c4yLKxgOS22zE7T25EH8UeYd9fxJCjNEuw2s1hTqv7-1AzBKi4sR_sqAzC-062Dp1MhS2F6swawVNoSw_nhSf44WJk-FiN1EtD5cskHtwB0yy0MixM8n6g9mOfYR7KE7rixxwOxuf4_PomR7Yx-aChWZLRf83ka4aWcB6w72oCSAoeHC-6kwZAjnpS1VXPfIXH3HdmnuNx5TYXjF5dCA8k-PAQ-S5R-5slO7a-dp-vRUqOYN6hpaIZDVzhh7X-DU0_ctg7kFPfK4UVFO8uxwhvl9CSv0CW_7TU_iab-CuDSalyzGciiEkkSBukLE8ZrToKNCKz_XYc3J20z0ZXleUPQ9V0Sx3utaH49zWUMlA0LA6dXJ76w7iyX2JSi0NV9S6R0PYSsUMmVSmBNwK7THjc7nVgqH3grF0XbVcrPazK0sn9_f7UhIE7PlUbBsZZv-ZiiB6DDX8I8yXi8a1hXuU8XaQTr5ztDP1bdUESfIDu5nLZcNh-EAFaEP2d1hbSkK5hz9NTBQhiUBAG5RZmYGrY3Q0Kqa3NmAdwPkOCJSH9FKMk_4A9fqunhvnnqI0EGpryKu93igg43dXi_bpcoZP6-CXcxzZJgVpCjEXHOz07ChQRssUPmtX6dZ-_rvRAJUIg3KSksMUzBCG1CTdZ3T9C3-STq_AdMORoxIVsz4Kx54AkqCAE-uXJqPV7wbJI1nxzNUekVrPOUzFZ-cII_zms9EpY0iguR0GhMGS_SReS3K5xXfbywLIMATVlTijeboBBSobxZ6bsF9KcyTMWsWUIRsuZXdWgzYRluQ2SJL4qEGpB3Jf9iUp-AvkkZdRmb3-4qViQ68Ff0XqVsjDFTEnDGQfdOqZ_BoWxXT9ZcLzSGibXfqY8GEF6xaAkbzKCaG4wC_d9efLkpTwgU88wjfQVO_NE1oPRMhl5rVuP7TIExJ9vL8Uq3EYZsGYDm08vGie8bSw-97dNXD67"));
export const STATUS_DRAW_RULES = (sxT("LZqdetN_kjYiowzrjr-Pb3ASLhmIL0ItjkyYzwAk_KNZYOqIS-mdIGqWP58QIe9XPqjg29-uj2mhWF0UPlYv2Z-E0SGbKzZfHNGY97yQ6aXdCz57SCfKQ68f_Tg6k4LX1bxoFaRbyJZEwXoJGCc0gzhlT5eZBYERdnU8nRrbPhINmlR2pgI2389EM67ZGHhplfwuuT4gz4AlOOPnkUBGibXIqudm6RZMkMLWX-lxtxFg1qTj3Y4saN1lZt3ZdA9hecxRjo9T_fCN0rkLx56fY0PoVEp1RWw8GPIXEb3XFI5KmqgvVmHumrwjWTl8ZZkVW5YI-QT8RY4oeunSA-2F2qKcFOOgtx81nuiXomYklhe-Uxe1fVb_4xoFy_y8vL_s2tML26jiiTrnoygnA0flka2adHfQjpAWcw9V3No2lUc1sOXBxy-zD10JTZBaGG0kFzU5zDjno8XTFT0z09uvfmbobe4rAxP6NrT9kth6unKqfSo9HV5N29D3h0v8D-rrXofYt0B2Y6n0vN7x_pWn39KxEAsILo4ygHTgX3oM9YGJrzpVzfZeOAPsFMRyn95GK3qkRvPkpXAV80QVQyoAHQbWx-ORbNHx4eV5cME6p-IsSSGgU0DryA2roiT5SnGl8Yw-KrsXb1rr1ryLdC5vbAaqYegWZS4gw_6PxyPCyXmbYmQ2LJX5mAqVwP_fkX2J4Xf1OzYjY9-epUyFupM8fpfypVkrPN4l8T61OItp4puVzj0v1BvcdPo4RdHyTl0gyvIY55L__LTkDMIzxIOcjcIDWHF2ru16bWJzSzSG9cV2rIhXTY8qx0xPFU4OCZhdrTqgUC2sIaHIzxNSAig_aaV4uXgHrmv0Rc0f7uMxPe7BZMdBZK5qMytfGrk-DknixKQ3DPcX-iOCDtwIgVbrZ5Hwvmo0pVDIWyswikKwdR3MYxqhTHR1VPAD_IA3SU8kZr1ltA8Qcy56zLU1pLuRNPvKDFKf8QSG0H9OkK1IWEjUjfoFzJGfB-VUV0K8d-XvRfaf6T75t_Lnr_DxbJnMwgQ8re_EY3V8DBDU3kCt4IgZeJVBWMAMdtrmNN-XJiO7bHuA4rIET8cmWgnq4jZX1ptQ6nDuH4GVMY3eNIDdnFHnDnV26TNLKT9RYQKyiP6auk5MvMfpHmY0XeJEUQfwkniI9zAIF37E9SOsrn-OkEgDVMPqdk_tN0EiWn28ArhdItMtNwsswEyw2CwA1uNW4I2dM5c3zoimNVfT69p2tcERDanehBmkvxYT3Ii2TozGAgDFEl6g2jvwyqhfU8lJRhA3_P81MCoH9Onx6J4TNenMwPpMPNzkjxlmDbhY5M6flOpu6sehknRDnMUGJDsHioOKUFcHZWFNYYqvWsOTX6FT4CX07Ing6dam-cqt36RKQxBbBvSWmdQ0csqnIcqUOlWZGhWQ3ivPBuGhhd-glgVanckOZFE1hvSwAA8MrhO6I_99akiJIJfczh1qUaYeAP3gUh4ErAd8zTBMh70ugjYMxfw6APcVkwt_5j-IIaN1l659hgSHUuNJtHIY4SfhbEAm3cUlTlYe53VNe60C4nX38kRbab5DmQZL3cky1aC5V2qULoq5EdyRRL5RWa9WL7gYiYJSVph1HbMZJ9cXrUIAoXhwIYS42fuNzJhOTZgT8niCsKNepoajTsQv-ftp9oyLQfHcQFHc0aiouyQ96k5Hf6gvU6QBaJKEdZ5RJSfKqXg2oW4pLK4PbLPPXaQ12cAZI8x2y7MCe3521mBn-8dYQ5Cc-7uPPpbfdD4cG9h8tuNktboG34LdXfSzTB4ZH-AG7zu4TyiYiqWHGwBVBUfMYJGkM5zApYTAQsX-Rq0DOfBXiE-9v9tS8U-6fxDM7KaEiQ6Xc2phcUrDlwie79IqeFrgfu_qC9ufiyJ0V0O67gexi6x9ZHitANYr9D99CF6DyQKuzTQgq38F4CYziZzJwyvLhJRvqzWAvCfTT5bewUpuJSnQi2sB1wtPAHEYmvSvA6UDghA4UjjCX18e0pHT4IRAu10JW1xfH2URRyxN3PI48RaRTZLmWJE7S9ohs_tEEDNAtZyqlLmZaf-9aKuU_Oc1mD3MF8TevMFanuhA_gFZwBwoYGeYF0pjtQNtnT5ThjxEvr7UEr9pdDlFNvmNbQNIot6B9G0q39Q2gyRtarSs7XUWjlvxNiVR6DhWRJp85Z1Cq4yi60bAdqg-O5mcG13A4Fasm0RsFJrO7YHDjT8ycOyQJofuY_11OyQpHpYtR4BsL_N0mpcwi3FutdqYwnyrT_n6jYI2tXkgTrN6A2BVgK4IyVWI_8s839Tm6TXbXlAZqTisqKdWJjlN4XL9XudAPA7gueFzu1Mb1r7ORi61ZmVxFj-62bAaV3Vizln5h9LFqpAckT25qCtS7hL_ijLLnz2Fmt-mLJ6YQrvZtLCDfMWYJOX6zinmP-4SlOIk9C1Pb8P93WvvFq5z0zwM25D-rECsY2E2B48tGw32nd7h3JpGq2F4XiDzI_45Ag5VBpwLmg6Dv38s6kcMPvWqX8H6NLFGk4jIsFL1wxxA2DDOHCwKQLobdXzHWstG2Y6VVUvfPPOf72CR_kqypJJfZJ6iaBgR8otfclLSEMdDmF5jPD3Ubh0-EPZI8H6SCx9dYQCVDWT5y5awVxFOa68dssec9OrYgo4MQRWMnkzmyRNErp19TFQRkKrWrVj42FN1A4NFIm0N8Za3cFBlHrPnJ7PB5ag80zcK99c8DVpd9OPhRUOY0PgRjFhk_ul1RIQXtCyiIC8UFRWHOlQaIN_QwsrVcb6hm5uYxW91oAJ6aHunVwqpmKlFDRHmxmRwc8VFMIoqWfrjG3jnfJukGNFTEEKUClt0whSF1zBLUjCfWEaHMhpdLh4SKqswOC1CSQkMDlntCJcJgc8nPKdgden4_SyoaoONr9n1cNsbzzg4reY68wskzOmMlaW3H0QSn4dG_cd3mi8yXllbLao3SJYkL9MG1-wEUSDgfJs4JIrybE8R9WWTDu3uV1tYEqRyUs3dAt-uJOB45TskfYeFWS47Ufrj4InKAAs2_VrQyFyVjuugOs0JyyS9ZbnoJHmaKhZwcOckq0rfihIbwaGNfBL7-MsT_9TPfeL1p-aQPIoVzY97mYsKSztlORPK1EvECNu4_KwooO6WKO0WOwQF3Jz_vWhTUKJr2fWKJDPLQiGiQxntovQg1Y9zj1iLTEfPzkEACllHR3Y_nignUanI21YP5QDFlmmtKelB0A9wFFqNtnqn0Ft5g2Nbf-_1RKBFEoQ_I6DRDVkSv58IyrWEBZcG3EXy1ESj4UMiqlTGrZoIsA8E1dz9jtw8F-5cXBl76FDKWCgGwXoC4NxjI4G1ScuJPldA-9mF_5ljp3nhUl77XHNe8tuTb9hvhjpMhxTCezMt9uHocFdogNV7ewIhLgQne1w-y-WEjXLDWyXW2BkRD1pDVhwqyLc-T_VvmTegOfmYT7FZ3UCFdXy_NBxZXjkmCny5aAsn29kTAlyGTsv9phmj_HcPPzo1Ryy2M6eBbc32nw-IzbyJs5RP2ri67EXBe66jHNepZB49jaUfcfnnr2wWYyocUaj4R0AnCZTN5OvFJbsjqdrDpC5KzVLZ3WRfGqSFTsEPwALS91CFawK3qU0FRe4UAVw4HdTHfOLuEImL5mVLwYRxTk4O3oMM42cNs-XABnYKsE2gRebgPvcotQxDmT9QzoSbmYaqFBiHq2HGDWtUNYiMyd9nEFMI2yVTbh63yDL_gqJjSD8NNG8XxKmST5ObsNde8ITPO04RBI_Pm68-jN4mTvc3Py7CuY1EJ5xw-IGMSOXkVmiTCp98lb5JHeLj5jIXxcesV4p9TIX6qiJD97rmqQB3fQGe0Spcti_rOCyfuxAB7qkd5Ld17C2PPe1wv6_lBfsfSll9hRkXOK1Kt6Qqk8K3DssrmLMyvhmk5WpWNGFKczCbJr7N1Fgeq2wEjKxYpKYqtxgm4O29CCBsNub0BDzySHCv9Wz0ud6ChCjYYV06xEsEM3HX3UoE7VUWVLO2dNXtuu_1btplCTRJ6r0SiUQgRXS813rlPAFKj9ei0P1w2NcGQmS6YRAU5sRfyhwFd-MLkLV1rzxVE7lsQrRY1p8dKYxP0qqgI3JpvZ4viOpggHkEonQC9m8tHErVKPx4xSfCjcfrdB2pEbqM6HAWUvcYEnO1mOplCJ7SxPHT7158Ct1-ZoPI_mWvVz5Gzh3jyBs6tYekL4GY1Q_LSE-8lJEUeyAEZw5QCekZZ5wkRBPNJla6bMGIixnj7rfAcrhK6uMLCDucjDbCer83yE-zWtpFpMbSC1qs7Um-4Vxea0vjs0UZbj2qJeuiPaLiqIxVtGoKUeKKb2G3hVA2OqBa9mEznZjH-E7b2zWPL2d93pZTq-Wvaml6qF_Gg2Oy70VFjUuertyzVv5SWDk8Oixt41UgxhQkUQ7hgxQLkCBwHBkaAD2wZlUo90KgAPu8ZfIJpQFdEoSmJo9ADuzh9Cuwp7vdp2dloix1QLfopma3j3NPTpQG3HYkjFWTiIE-_bNEWmzCDzTeMzCZGhkF6dUz5jlee64x7bhEt0OBbov0tpb55UGXFwO1G0atXRAkK5xDngfSeJjV-cbaGTK913DQyQXe5e1_u0bWQk7btB7aigh1GYwMO8XlXtWEmnjticPNLSL1qe_-LXZXY32a7zgKjdWVMvmNVAerEHpcCX-7dO_Ifwk00bB69gLtpHqJF5K4Npsqheyq5_eXlWTvVbPNUtrJ7Ua9REQzOxI6GHuwpdg2DAFL6B5pMAfLsmrEjL66K1nV-IxHANRT12HRkDHTukfIu6p92K3R8QfIqWWoZtSDqLcJhlC5sqBmoyVxUqFZobzLQPUG3tWL3VwomapW5k-DVeZ-9iXeIW7zwXAsGDB0b4FiDTIQHElrNefjMGH_dB3xfSlHy9oFNc1v-a3hV2d0GRBCCfh28j9umll0RLmhk-Mn7uAzcEUW2iWhuXm7GgzdC3UUEntQvBTkT0nlSSict-a_Yjg2NgKXH2TYaOig6sRNiIqcgtqBCcH6_OHaYWfQQpkJtdsOAe5T2P-5LLNbrnF4SgfdNBj55TkCadEIk_4") + String(STATUS_TAP_RULE) + sxT("IHTWp-SaF3jzGNVNsUi8uj72IMqxv_om8jHaBZYfOa5AGRIBjjjopZUeDRDXJYqCzS6IolSrfjjJApLswhtqe9OaSmVxgAx1FdHf4zNa8A7O8kmLVMIUB9yN6-Us2NmvSef7FGZukzaZTTy9VaQ3m0V8tqMjDckA78BiZv4fnLjs3bZkk83dFpGxrh8hcIJJn8zFEhk4S_yYVkvRU2XJvBH5nhBa3MM6JjPGVp8O9C204NnrHGlS5iDdUTzD3It3g_ZW5cAx8ytHYwYDZrSbE3DUW1INee-Lh8w9A4xwsjTnJY32epeRXbNv7Y7OQjAl9vAuSrL8qy5oXe4tjA0BuSY967NqXpRLA2XdhSSrhYEME8zm6X6T1-IL_71zsMbbEnlejrNsFgEWl1DH0wN0g_w2nO1fMmcmJ_h9a67jscA7ZGFG1W9zEUzTisuGAR9zhP-6TgAo0sBGra4bmMF8OUWdtVgbNw49C23kysxKimq_27io7Kxv0O67SFN22miPww5-JtW-QYyOZ3vs_X3eonyEEpA9qtMJaInQibn3v89yczjc7cU-XsgWWOW6TsbDVTvC218J7gg2ZtKjEKVFfzVy43GQAj_8VY8NBSQtErCp1ZvuWCMlxiFuoWwoZF0jMDkq0yySyRS6QWZGPfLD_Gkx5OS2TmgmiPHAbc-G4GSQomyamnGdDuWPKiFsvezX1T0oxGCZK_ZoT6z6odIhLPj0JB-TPtxagLobkNOYmtBs4Qa436EEYZI5ve6e4WE7bScliBXHFe5SXhHY_21uyytaT8TEOXQHIHCB-Xc_Knshb_Ol_k1cSTdVBo1LG0cUuhH-3bC4mAp71b3_GK6OFSsVABzfv_2Ln7KYMZp1FOQakUxY9qPcF7rSdZotkxiS3UpVEM_3lwlm6fgbfqmxXtHj2Gp-NFld3xaWxChj7knCz6O4e0X_SpWe5cB1DvXeUCtikE5SKcMq-QkANrgGe88zwIvlJYtALaGbZIdF8xSA7oXRhaVFdUR1YjK9hU6yo8T6yWQ4y4aCEwn_0vjsvcQ1sU5RZ_Qji1ZNw9sAT18hiNGzjouCqNZbNQrxYPWkviWSZ9uCMtaw5esNtliIzn4VgOtI3mOhqEYcB1nLCOO3gxXkBWYhj9s-ZtyPibkUwTz2jf54mwMZnnmw7O9qpmXGQpNDGVmBD0Qa7ecFNh5utgWktYhM8HPjThb8YPZqCy5pnaUxQX8Zi3bt4kMHTSfiH6QWMkvXtgtMG0WY5_eAQcXpE7xpdyfDBjAnvPoXo-02Z0nl4WMP3KQCTp_TV2h_C9GyBCuWK2Uh5pF_y4MlSLNLHWnMFXq75BbKfEkLeSDcSDKfV-CwCusYqUtQp8aDu-11ahIHax343k9PRVz1gvnFbjUXSEmKRzDYZCFH3uYjrO1oimH-fAakiz1qP2tjcZYGxtTbDg_UpcmkMRirNnt87jFJxCHaVTBg0AAO2zxqX8We97ys21N3p2e5Fq7udwLELVO0ucu7jwZxWX4C09Ni9c4F0_xTHXf1xXMS4DfCffcJ_P0bof1wkTvUsKPEhitadDgFbo5J6wbYYyXXAjagMfKr5l_iu4KosvYEX6wbbGvGcQ1XA2_MX59nt6loHIaIwFbEl4yM30NhRp2psfsUPvV5m7R9mz2h8qgcc9dHKyYW9AKwdphD4FoXzFWtK9KHxy7KVDYDfC6Xn8xruM2EJIzCTAV7h-8jp2FPE966WuuC0KMulj-7hqk77GqZk_EDzmgahlYAI5TpO29xpgjqsPXBHa0JVUQIzjQoUbGQ6CaXWsTOHMgzTvS3U-vfbiaHiGaHLiqL7BH0WFzQkrcP1m27Z22XBpyKohBG6dNM25B61lU9YGR2SR7BOFsVZYvRGSOBG88wXzWpyhmoGDKkXv437WSzinsTp9FgYxPB_GKucfWwWkl0m6AeN2XzV0pFBgqssRWC9jlQ_N9NvJoEq38f5vaiUY6ctsMF_I9o8I9IGNmluzWF8Nxm0pGTnOqjl8tvUhn2fItcCOe6Oj0SXG2rfhLYMG4") + String(STATUS_TEX_WORDS) + sxT("TQ9VVBjyRzpZMztZBnP4VN16nAGB1vWzHTr5f3REoNNWPHfQ9Owwbt-4qngpol1VTfFHITh1kImhbDnoI0EPWHXWAqZhMVz-OD9wClVbZfgq-vagBR-6ipIdLQc3bOVHNojk0T304IrqH_lG0loDVCOboDjqWYLY4oHjMiDDWJBT_wCZxWRQi89_jB1eOM-F9IJ_2SIxBOoaSyY8C-8y2lORQdF6InLrQcKIejjPwntJ7JbD8zypvbYf4HPLDT_Q4UuonCKWNu3U5CvSe_wJI6K6qGbcgQCrHTFoqysYMlguKvarwYuBnkfo4Xs1ctUL0B8XBOnac0ypZase14lW6RBTIe3mJ422ZkxSIyMSDWovQMxckYgSOhRoaPISCpgiuFiJk8c_wei0VqGJ_wO11keCO6Cb3hzumjKULLIrPx4-Cw3Eddosb-AsWL0elAxadvElFdrhXzegj4o84jUtDsui_qD3bJXBtPiNWrMENEMH_xN5ibsnafRntntiaFQW-sjx3y89y73YONg7ZD88cEve_EAzUiimhhpI2Fzdn7vkmwwz2SF5--qsPAqSZCzNuOnOwwgOIF5zPP59KvBSeAuIVO8PcTBWfA2Pvi9lZzq7irwty7Pf-U2UB4k-_9NojHN-GHBHPj_vCXew9eExfQHBlsk-AHQIJbgIK8qSn66lpz0AFyWIqcrCPtNWyw_xm5i5H_0mMreSWL4RHJ_1ix_LOtO-HZSR9IigKiTthGzadDW2-TdEQEtOIEpf-TsSDRAYeUcpuuy1czMz3nB0l5netQhod1txGhyWyW_umm1bxPEaUF-UHxffVvMLz5a6HVaWhF5brIf0SYRwdX65m9Aa9HpVpK7YDIIK6vzQVaQVzKQ7FcfAg7EbasjezxZyCTsxdG9gg-csjBAKvuj-R7fFOWl_-Dh6kSWvbsNrBXU5dJs3TRsAp5vnmF9-zcxUEraK81pD19d8lVyqeb-n8qhr2oE8lFPDofLaDgGx7rwBDtcnM0B9qMuX7xOi0aU3pcODuGYWWzaGFKuXr99YrBr-SZwBgMZP1d1TSuLG2UXqTPnBG2EFviR57K13OODCpv9kmj37gAPPz0Z54Evp4KRFy5oKh6BQhZ3E1PG3iLtmDOMSyQPdtJ-P-c94-74PJOIXjcieVrOnJfxJtxjE124z8Vvm40czFxBMPyoDeZcYCit-ACMi5Zz5hhY0QVy0K1LK_ys1lihNxktSYupBoORUYmJ2OmGAEob8lGhQLYx4XRNwLsJWPisRJY48R32TwTlnO8mGBrvROnkb_PmU55I1OHgMiqbawYvesN_DaDezh_RJFC5HeSNmdJr9H39MK4kBOv1ADz4GX6nzG_URDN9e10Vnfh7AMhGjPUFe7mWh9NAwgJ_MRh_w9HD8g4ehn7JnDAfylPjk8z6NzYrajQWAjohZ-8ZuPf7yO3QPml-YcU8678VEHx1HHKynfn6SZOuVVfzM3II5LBpJzANRQuv8JtsrcQZ9yhkxOr77H-FkCDfOmQnGK2UDT-mAZeXqMllHXPUVIJqqwfgQ6pRIoPR32eF1MLYLCVL7sTv5DNbHZiyk94Bi4qkWt9tlg3ptM5ABmNOvQuy9d1W2ihC5_fifTuumqCTaibs17aglad7i-K2C7mgzlJ2bMgSwLo09B1lY1O6__KgbxilgacP0M8reaVoXT5_TdRHcdgVTbFpbcktYNb4U5GLh-jKI5thIEQNZdyJlvOo846_iCFx_-KKt2mbXsVEmaEVe3duy0caWrJa-064ccbmZk4PjsccBPTdUh4ZkBZtO7_sC0FdpkgPEysCIiooxhOoccYpC-JGV_nuSD1IDCZR78sjHrK5m9EcVKqV1b_j0-UGLcgmOB24xzm0ZCuMXjQRVv2ONSZEJ9Y5ITJFN3BzJK-jZQJ-tQlR_swkRIJQccVZKNtl9F158HN8n3dzTlnk") + String(STATUS_HTML_RULES) + sxT("kIeNojiE8wP6MpfgKupX1AosTEnpABjCRrVPrK0Aix0fqbcXTHnucNq85UJKi7MzPmDQ2yzcPzHPjcMwCJDVdkhxiBvUTdyM41z6FMY3URGSd6ox_Fiiteglc8l5lAleZyISaSVyQSm05UkOK0T8bswRp5dlsYg_e7mkQTJcnS4S3AmBs8xoM81bV_qkwSpvTXYIfAQol8MYHeUEMFFVQ83YWoLFvYDyP4SAb6qZ") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("jKuawLgPHFow_hBCc_61BSi1NDAz3ccAahfwLn1hZzukcS3bGT3MUMk2F0I") + String(STATUS_SIZES.pageCss) + sxT("BnfxJvlZxUzZL2VZDnAvXesWDAaV81jm9ev") + String(STATUS_SIZES.page) + sxT("in3H8AydpbjiQHb34mT29IRVhgK0bQ8BNfvTfXUT6Na") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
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
export const pick = (text, tag) => {
    const found = [...text.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "gi"))];
    return found.length ? found[found.length - 1][1].replace(/^\s*```[\w-]*\s*|\s*```\s*$/g, "").trim() : null;
};
const has = (html, slot) => html.includes(`[[${slot}]]`);
export const rejected = (message, last) => Object.assign(new Error(message), { last });
export function withPages(full, pages) {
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
    const caps = statusCaps(plan);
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
