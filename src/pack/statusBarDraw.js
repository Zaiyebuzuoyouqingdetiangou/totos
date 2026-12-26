import { sxT } from "../textTable.js?v=0.66.0";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.66.0";
import { cleanStatusHtml, cleanStatusCss } from "./statusBarClean.js?v=0.66.0";
import { aY as statusPages, c3 as STATUS_LIMITS, aX as statusKeep } from "./chat.js?v=0.66.0";
import "./idle.js?v=0.66.0";
import "./boot.js?v=0.66.0";
import "./panel.js?v=0.66.0";
import "./ball.js?v=0.66.0";
const STATUS_DRAW_MAX_TOKENS = 16000;
const STATUS_SIZES = Object.freeze({ css: 6000, full: 4500, strip: 600, item: 400, page: 2000, pageCss: 2500 });
const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PAGE_CAP = 5000;
const PAGE_CSS_CAP = 9000;
function statusCaps(plan) {
    const count = statusPages(plan).length;
    return { ...STATUS_CAPS, css: STATUS_CAPS.css + count * PAGE_CSS_CAP, full: STATUS_CAPS.full + count * PAGE_CAP };
}
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
const pageSlot = (n, m) => (sxT("6Y8") + String(n) + sxT("F7a") + String(m));
const STATUS_TEX_WORDS = sxT("Gt5dagoOz5WxGveFzKS37LybhSiCGUM7Fgc4Sq7GJFiqbShFnDZLq3XDGgDfHcq9Nm91zaU5m9glNv2sMvZRVcW8Yk1bc6LTmsU9UKxlk0ztbaJOM6i30i-2htcLT_bFMEOeVVGPRwoTZAGYWxw-3YY3zwKz_Sxb5SVenL5QPvnQClv6xGmfWti_Vr-7g9R-s7fJTUrxPDv");
const STATUS_TAP_RULE = sxT("BFrCMBsMDPEZKayBl4b7O1AtnLab9wjMXTyw4GlFyStaBWmABOcKDrdroy-ikTrb76FgXALyVuVDdoqdnYMlzgH1unFJABT6bOP8yEToP3kLcs5cAHFbIwaHxOGUhzVKPOa_Jxs_4B17aEEC-Ww6vrOl--WHJK7DfmAOURXomCexQgPfGxaC4H1jq4MkAwYCwNje3i4fl2UApGWRI_cce7hOoESStgrEVh0UW_uueFEoFnEEnGvD9j-Nm4Bah2obIHL59-_8YfKh72GlkKvkrEaM4dkpRmwUCT9B0YXc0N9t_NwhPIROWuVwFE-POaVSOn7_cfU3hhND_yoNSD-FoVi7NN2EvUmI7IVLmmIlFnOk20TL0ZNNRAL86fdKihq9BVDnmqbtWVLBXMhAf2eq7fsfdvjQzcVM1d0oTGamEg8Lpe_ueV3vD2UkHIG_FqFIMLSHnikhNSNy57H8Om9PAxPAFS_-4wUq");
const STATUS_HTML_RULES = (sxT("r3-LJaMF_mgnbm7B_I3LC1n31cLFkh7dzaq8iWU6vucbbMQdsH0GoyJf51PsA9JhP9ujwPUC2ROQV8F3y7B47Hv2U0WFjCG509tXa4k8rNj6KSQSqDHjGaxc9V0aJxXSYSM5guEJMqdxlBcr8HoMiM8vLY065171bjQQ_UBkkpNVCfDcOZxbGqd4IzidfS8kagx0TOoPafdXgaPuW5SpydLoXvDQPQe7YDFW3bIlnIYJTTQqdCTQcBeYC4QTjIFmJ3oA-ijeX8c4yLKxgOS22zE7T25EH8UeYd9fxJCjNEuw2s1hTqv7-1AzBKi4sR_sqAzC-062Dp1MhS2F6swawVNoSw_nhSf44WJk-FiN1EtD5cskHtwB0yy0MixM8n6g9mOfYR7KE7rixxwOxuf4_PomR7Yx-aChWZLRf83ka4aWcB6w72oCSAoeHC-6kwZAjnpS1VXPfIXH3HdmnuNx5TYXjF5dCA8k-PAQ-S5R-5slO7a-dp-vRUqOYN6hpaIZDVzhh7X-DU0_ctg7kFPfK4UVFO8uxwhvl9CSv0CW_7TU_iab-CuDSalyzGciiEkkSBukLE8ZrToKNCKz_XYc3J20z0ZXleUPQ9V0Sx3utaH49zWUMlA0LA6dXJ76w7iyX2JSi0NV9S6R0PYSsUMmVSmBNwK7THjc7nVgqH3grF0XbVcrPazK0sn9_f7UhIE7PlUbBsZZv-ZiiB6DDX8I8yXi8a1hXuU8XaQTr5ztDP1bdUESfIDu5nLZcNh-EAFaEP2d1hbSkK5hz9NTBQhiUBAG5RZmYGrY3Q0Kqa3NmAdwPkOCJSH9FKMk_4A9fqunhvnnqI0EGpryKu93igg43dXi_bpcoZP6-CXcxzZJgVpCjEXHOz07ChQRssUPmtX6dZ-_rvRAJUIg3KSksMUzBCG1CTdZ3T9C3-STq_AdMORoxIVsz4Kx54AkqCAE-uXJqPV7wbJI1nxzNUekVrPOUzFZ-cII_zms9EpY0iguR0GhMGS_SReS3K5xXfbywLIMATVlTijeboBBSobxZ6bsF9KcyTMWsWUIRsuZXdWgzYRluQ2SJL4qEGpB3Jf9iUp-AvkkZdRmb3-4qViQ68Ff0XqVsjDFTEnDGQfdOqZ_BoWxXT9ZcLzSGibXfqY8GEF6xaAkbzKCaG4wC_d9efLkpTwgU88wjfQVO_NE1oPRMhl5rVuP7TIExJ9vL8Uq3EYZsGYDm08vGie8bSw-97dNXD67"));
const STATUS_WIDTH_RULE = sxT("DJCZOCSiD9xZkJgS8FTnWAJ7_qGuzk0edgm4puZyyqkiKsEhXdMHmXH8KquynJuRIuuE3Onm1JRS50Wa4_z6fDmaJTgPWDBPlxiSlukShYb_PeuiVpA0nCBtZygdznoPGNHBfxPyLyGkjzJJswcC5bQV");
const STATUS_DRAW_RULES = (sxT("PYIiIrmJniSPJ2rcjGuwyVnuPNOleTodfKi3gy9FfQlkOvvuvWT4qIW6s5M6k9eY-nBX_9KYBuma1G4eH7K7qzB9SzvZSeegNFm_wNrY-F61Q78GFQgTDAKVyqyMsfCBPTCqyohumOn08ut5QOFfrYl1lCzpkpEHqFFO8arIPqPNZXmmU_EfQcD6y1adFN0inoLrLwDicDUSIdoSzdtUYXYYB232YlUhglnn2_-a30V_WRja_HZi_kl-mkrVjug42V7FXiMoenP1OfcywHm_1ll3jq9cCWarcV6AUx3hRhgR1xxUgLhElVtbrIB52L3suQD9u4QzDnJf2lHXJJE0vzUfDHA3hThcRNPZAeCm-2IyryVnuUyAY7cFbwsoiBLr1U2Q16qZlLk8zCOSO3jfW_CoPzn3dpp9M287o1NacjIkQooIUTcuAZVvHjwWnE4a_mzGg_XM8NFHgAF1eAfo3pYU1VezFbfJ_TUc6cgw59k-TDiz5tSFFxX27MGi1Si90jn7xKSfADsMRHqVXih7eHxAiqGAHOAEyNShkEYIj-xT6qKPv5NSK8_jZmFm-L48PY6Eu_BlwKNcK9FJkCdpRw3sNzDoQLd6HX_M_GBb4Ezw3QhWsDmaj9yc4U1P5UYQSzQ0ISgA4MjELvaBEfIa3P1snSdUu3IWr2zHM4hWD0vfOZFTM_HfO3ZxacCg6XUDpmwV-PfkqOJf4MdtRPwwP9dXdIpGTEu53xjetFpyfKN5HAOPz3NYZ2I4o4JmHAUISMReApbZmBsTr71HPt7nvG48SUM6WGQdxi1yZlt7B3IVSuItU8iaVNazASVVIyu5D11n-dvdpvhkI26V-pMMenRwhokEHFi_lpqVS-gGhuTebZzYnGz0d0Ic0-6IWeWENM1BTqNadMqKeZBh1vpLRc80atz589ptehjNlX3thqhqY0AGPAZv0H4WrwkIe19AV8LIvKnZgbblbpw4kRFC2tvA1VJdCNHbMfKCUTXRT7d99FPJVIz5QEyJsVDBTvAaqey2bEAWxz39L9SBoqWWASu4xjyNiCsPs5D9sCcOf5f_DH9nON6kgCPRGhP3KZRLv_M5T0tKWQBgRmWYqpaSF4_Myt0UBtcZPlAYew3BSAYQoqKd3Oajv5tWHm6yAq0cYA7BSFjaDBzN4NjckA45Ap4fxnX-v58jbG2g7rVOg9RhZMcmx-AhWdPHd55OpDt4QCTMko4LwHO5DecLsyz9TxqTyyBJVFHQoiyMBQi9dFuCZVARoWqUNO40PRgmLB0WYmpAyhGGOLhdGFfMip5cTWZ1KXEmovAjz-HwNLFwfQWyWhnsTD2T9meBU495kTTJyYJ93MT6bj5R0LYjgohvikVGb5X9MCbi3M10mvHqLxwCoWOZBLnrHb_MMtoiJwJ5ECBzac9a0UpbxXgyCGLojohNeTuYsnOHU3JG-OIEZfFDRG9qYELr34vwrqjBBy6ZMfV0yid9029iknKpbweC9Hs8euOZr5XNBuIpds_bsq9VMZoaoiSeKPbJXPlMKGvY4YKACwLOAtiYH3RoIOyPu35y05Rs4WvT242WU5Yl0ARL8lRI2c-NO9E9y2hvOhR0hCKxDA327lRlhzkrnUVes_nLiXaV72mlSFchTiNNH5TzEeT_qONac-aXqYeummnP6Orbtcm66hfXFCDWn-X0jd3ch2uR2fPSwz1LlQNgEvoGa-ZOu3lfEY49rS8dPZhzvG3iS2EklHw1scJt_7nAWgyaxSClRQxhYkzYZyITpF7SEfb6mFLb_XS71H7JWFX-ayUIAaVElAQJgo8lrEB8fgSvhpGxET1Y6Vp3vjEIF7qxRKTOXNPjO39dYKQdC_NtyIU9HEsF9Jp_z-hMARhG18bkQ83RFzuHdgDGDRkrx2rlwfYb3bQQhrV5OMj8aRLKoOMHIIZI3rbo2n9FfZpsFr9IGJdtRq9f7MZayqXJk2Djil3fiU42G2YeI2-yB6YVCblJeUy6HQ2fmnTnvndygCo9bHkfsL5AHXmv35sU0FLgaB_jTDiBFM7NfDVTrLnPLzc7atQGXb6GzbrfN33x8dRsiTk_uk4C2U2W6LuyzknvZ51THymBb07P8qmSIZcAHLiJZ143BP44_hP_f0ZEOXVQWdND6RYL2idjzUQkohavWIAFChZeox0a1_AKadte9e0w_U79XGmUtgguYQM5N80pUnWSylRF4mrMzWPS5CMN5T3iLw8DPnRU9YRTsYtiqSXCb89wgoXEboWG_SJinWHzN_UI_Ru-VBUpmmTMOl-tPbjZFplyzzYRldPgk2V4mPOAnKykSbB4jnjlmFUNH3Wwq7EWi9AjiBXHBFd4GpDhjjlqhIk1PFzbpE1akOVzrd3xdWduJ0T__pB_k9NJkf34H-s4jTgqrNLUNBhZQVSAGPnueYygw0rY3RHjJKBXpz4LhoqSXjscGp7N8eJ4z-DcmOHVJamyMwC3TIAToLrBKcLK6iPYs-NaFrlzvx4iIoCReiEZXxM91L9ZYTiXLZ0ojUmMBNC0e3yf7PUXSBHfTJALVb1Aa1pQ0sR8blQxUBt75UEOuYaNSEpzzJBbb2xD5rA7DUXTB98O7yWZb48xAJFyNez9dGv7K8EaCBzGnkvTg6FkYrpCdHbJ1KVlN9_2N9MTc3En6DxMHp8IXVkYFgPnwBtJhhfN6IQEbEcRhD3IyrseSxnzzSnIwVk6yBIbuH95f_Thd5VTA3sGY_YPAJ1PCWMxUw8pRojVEego-4Bk9YTM5EyWXMgFgoM3LTA-6myTCgndT9eMFXsSv0-tjGHE-o0L19H-fzKiVi5OI7L1P9E8znEw2Jl_3Pf8cvNIzyFUbCNvuM0_NQb9F5Fpb1opiJGVul23GtKX2aVL8-v2khiWOg2kVCO4LjA8D1w1iXenA0dm7Y8xO3KlyHOM2HC-JQTrE1LCwjyh9Re7k8zjunqyqJ96mshoUX2A96Abi1aOcbsmIReQTFt7RL3N2s_cb9o5CyO6mcYlia6-ddfTg9_oA7M-T_1QyqoGQjyh1Ei-dYxLMWr9SCORsD22kEakYe1SjAXhcBNLUhLd6XJNRzWTnkZ2T3ky81Qcy9EbY9UbmiVeHGZouuGM3YvsAMOUy-M79y7ePtY7YA6d16o1SZtf8svsAf693Y_u8cOI-kCZsmN2obtcaQ1cuxddvxwFJRuy-l_-vzEdOuCri8PAh6H9KKj6t5v4Tdyl_t0_oqxvNUIJYYdrTwsnt_hElMQr7f5jhIBMi0p1z-2BdBfZ5-ARDR9vlzZ_w3isUi_D8YKl7HQTSYlvuB1QVLPYQuvZUh_ufx06lRof2rVY7Jew1Z4-f-4eg_h2Tw1GaZ3DuT5mzIMaRrbfp2XnUoVzFh0CI7sZTFFCmb3r3dMy8bRUsm4a6PteH7o7xB0HuDxdZ5nP2CaFW00iD3Dmu42E2VjuYbKSyGvylk2ERUHlZT5goTwEJkE1itwEyXcwWk9yVZmzYwLSEXRxxWCm6LSFkcEtrqSAaFMLwVniiNXA00SFzyq66gJDguCF_-fVR309YGE1IL4wjezdQ0sH8ZYya4JkTrXRHmbBzlDnFDwsi0qwr_s5X2S9QAj9_GuetY5MnaRPTeFsGFGFK7THH8GodVHrVZ-gAx1uoeucuDajRB2FsxOoNABdJZgEAxjAR1xZ1DS9PMGHz2qbMSoaOXiTizdYNyzl5bAuRkhGJC0EM-NwDqQkeR0DgvEhOzWUjMD0vUf1w0jXn0UJvleFliy0GlSauH6kJkV6_AkI_1Nb0IIYwXeumbygIGEGXZhkx_yUcTEIsoPdhnUBFsbkKvaFf0JXghe-2UebPzT7iMkbxVEduSpVd3S3sYP1O7WJ92B98i4dov4Hd9bIH3raMkeDJKcHjYKmlJJdvFsEK9qkh6MFO_mYr_tKkgwlMkyXpTJ_K6hD86twatZprXBbJqTQ9I9DVe3qcyKK1at2v6mP1KXEn3UueHXbQ5t_K45r8j5vXcytIIn3NPfmXkGCQkdTIHZ2AhtDw3-lbEX_PMJJIIs9Ha3CHUtD_LZnaC1PM0jgBw2sFMOwu5D4-4KRwuIvyFpDoyq_qy46mZIpn4Yys0kcLlCqv_3m3gseM-BFwC6W2b8juUSOYETOI3qtiyYQ9jDm1nkplPo3eD646awAeYhBg_w0jDslfduCRNYNMC7pqwCK4DWF_bs3LASRo8WdabLaTHDgdGO0fWFddFThM_dm-nYarxWivIlUgpLhvNBKwisLdq29jGHvJQ1qOJwEY1tnReUSBJI8kLBFv3wJGdCdz-FykUggQCpbMtfFrq1H27tcJOEUU0My26V4ulBq1iybrp4Rc_haSkvEayiSLve_KhuifEqaHic41ik4caMNBKrXC4h303Ji3JDvooN4umr-ef3THdeXFzH9nSvO7y8QLDlA5KfGdHMkFfPzIGJZbXZsiMZ-MYuqSjE1Dij2J3DXlaZKp8bJ9oPlE0U49YFAKEB6tX6oFXcsFIOfAleThdLJQSlEjrszyq8brEfZXDfI-dGfjsKkpXJkZS-T0w0Zr_N1KsIDWH7ZbNqLaWrx44F1jQx4XkkyMwdPoPWmx5-G1oSb5nELZVVFQnCr6dyoInDpky-SnRNb2oTIuOVmLNQ2VOcznNv-2iY8oPUZ9EjzqSt2Cs05jJ0KiaajJH8LJ33iG7SI9gHTbeUhISFPPLikhYYPNo_yidj55Wt3rsbTjxtERiKxI5wMyk_QCAHlYRZMUnnbcCD5t5vf0g7dxkAhgtEN7V95K07yi9lCUu7gDKdTIW1cj6ZFTSh_h4XN_RNmE82V98xFbxKYVowyBt-fi3qSAYX2z0iJUxfbPCJxZjr70trpDEfzs8g4ZBk7i80HXlR-NxnA3kIqEwJRudrwo75Fgk851MUxbEiuWAPnhYexSEzg92y2sGnFI9eJs72jcJ_ElmWHnOYQWy8gusTZcXDjOiSrWkhvu3mvgD2f3Yppxjq0cQoIMRf7gZnJqAlU4BcPSmxaCJ4T1BHAudfpb9L5pOouvIgNy_orOxQi_kORtJ_W-N-kZiULSCylNzqh_DLn3tp3qbEUbNTqsvbJ8QPe49gmjZcGQe34ioseVVq_IL0WcyLa_5rGn6PrKemNhHTr4cIPMeU") + String(STATUS_TAP_RULE) + sxT("IHTWp-SaF3jzGNVNsUi8uj72IMqxv_om8jHaBZYfOa5AGRIBjjjopZUeDRDXJYqCzS6IolSrfjjJApLswhtqe9OaSmVxgAx1FdHf4zNa8A7O8kmLVMIUB9yN6-Us2NmvSef7FGZukzaZTTy9VaQ3m0V8tqMjDckA78BiZv4fnLjs3bZkk83dFpGxrh8hcIJJn8zFEhk4S_yYVkvRU2XJvBH5nhBa3MM6JjPGVp8O9C204NnrHGlS5iDdUTzD3It3g_ZW5cAx8ytHYwYDZrSbE3DUW1INee-Lh8w9A4xwsjTnJY32epeRXbNv7Y7OQjAl9vAuSrL8qy5oXe4tjA0BuSY967NqXpRLA2XdhSSrhYEME8zm6X6T1-IL_71zsMbbEnlejrNsFgEWl1DH0wN0g_w2nO1fMmcmJ_h9a67jscA7ZGFG1W9zEUzTisuGAR9zhP-6TgAo0sBGra4bmMF8OUWdtVgbNw49C23kysxKimq_27io7Kxv0O67SFN22miPww5-JtW-QYyOZ3vs_X3eonyEEpA9qtMJaInQibn3v89yczjc7cU-XsgWWOW6TsbDVTvC218J7gg2ZtKjEKVFfzVy43GQAj_8VY8NBSQtErCp1ZvuWCMlxiFuoWwoZF0jMDkq0yySyRS6QWZGPfLD_Gkx5OS2TmgmiPHAbc-G4GSQomyamnGdDuWPKiFsvezX1T0oxGCZK_ZoT6z6odIhLPj0JB-TPtxagLobkNOYmtBs4Qa436EEYZI5ve6e4WE7bScliBXHFe5SXhHY_21uyytaT8TEOXQHIHCB-Xc_Knshb_Ol_k1cSTdVBo1LG0cUuhH-3bC4mAp71b3_GK6OFSsVABzfv_2Ln7KYMZp1FOQakUxY9qPcF7rSdZotkxiS3UpVEM_3lwlm6fgbfqmxXtHj2Gp-NFld3xaWxChj7knCz6O4e0X_SpWe5cB1DvXeUCtikE5SKcMq-QkANrgGe88zwIvlJYtALaGbZIdF8xSA7oXRhaVFdUR1YjK9hU6yo8T6yWQ4y4aCEwn_0vjsvcQ1sU5RZ_Qji1ZNw9sAT18hiNGzjouCqNZbNQrxYPWkviWSZ9uCMtaw5esNtliIzn4VgOtI3mOhqEYcB1nLCOO3gxXkBWYhj9s-ZtyPibkUwTz2jf54mwMZnnmw7O9qpmXGQpNDGVmBD0Qa7ecFNh5utgWktYhM8HPjThb8YPZqCy5pnaUxQX8Zi3bt4kMHTSfiH6QWMkvXtgtMG0WY5_eAQcXpE7xpdyfDBjAnvPoXo-02Z0nl4WMP3KQCTp_TV2h_C9GyBCuWK2Uh5pF_y4MlSLNLHWnMFXq75BbKfEkLeSDcSDKfV-CwCusYqUtQp8aDu-11ahIHax343k9PRVz1gvnFbjUXSEmKRzDYZCFH3uYjrO1oimH-fAakiz1qP2tjcZYGxtTbDg_UpcmkMRirNnt87jFJxCHaVTBg0AAO2zxqX8We97ys21N3p2e5Fq7udwLELVO0ucu7jwZxWX4C09Ni9c4F0_xTHXf1xXMS4DfCffcJ_P0bof1wkTvUsKPEhitadDgFbo5J6wbYYyXXAjagMfKr5l_iu4KosvYEX6wbbGvGcQ1XA2_MX59nt6loHIaIwFbEl4yM30NhRp2psfsUPvV5m7R9mz2h8qgcc9dHKyYW9AKwdphD4FoXzFWtK9KHxy7KVDYDfC6Xn8xruM2EJIzCTAV7h-8jp2FPE966WuuC0KMulj-7hqk77GqZk_EDzmgahlYAI5TpO29xpgjqsPXBHa0JVUQIzjQoUbGQ6CaXWsTOHMgzTvS3U-vfbiaHiGaHLiqL7BH0WFzQkrcP1m27Z22XBpyKohBG6dNM25B61lU9YGR2SR7BOFsVZYvRGSOBG88wXzWpyhmoGDKkXv437WSzinsTp9FgYxPB_GKucfWwWkl0m6AeN2XzV0pFBgqssRWC9jlQ_N9NvJoEq38f5vaiUY6ctsMF_I9o8I9IGNmluzWF8Nxm0pGTnOqjl8tvUhn2fItcCOe6Oj0SXG2rfhLYMG4") + String(STATUS_TEX_WORDS) + sxT("nfSeCXJcz19BYs3HUI6qK3qCl-5Gr0jSaozlqTnzuNxX_PEBrskP9Sq6rkzeA4OPDS3Kk0QbhS61ZFYb27YRpqtU-zmeUpixlUCmV2IU1R3MggXxmX6PQ7SJY-NaKxrvR61p7lpv5hga99h9-ZCazC_Kt6G2JNSw2R2LRFJe-9BTJVa2p_uRW_C-kkMCyGY9S0dWeQfAxR_XPue-0uxy_Hupi-OlDHH-_ByfXtCPJuTMLBw_5ugLzO-V6t5HL2AOBIaX3ZhM2KlLQLaZ4bTESEJX-xPSDYnO8qCiZRCiN3WolX1orSjSvXIO14sECKSZJZsIWul718FkCzjq2IipWi_JNZDQpMMzr4mCqW66SwVaiJiG9gMF6PCHn4trzZ7AddIXdh20L7B_hMRQlQqYqxHLTU5M5Wk_rYfbMCSH7rhQYhuyZMtnyBk79Ygjt2ho758zLW_QyELqQHBYPuuXc_J-n-uvxUdJcaAxBqP3XCk7uzNnHzTPXhEP67WrNXqRpn-qX6mPnXE9QfhJVnJ5aP31D9lIRwgQ6ZB29wtZxon4nUUh06rs3xzyXKsQTSqlp01uTWJt3CYbwKo-e-Srp-lCViIoPxFp0CATq-XKUXNR7K6YWo5YNp6bi4G6pIO6kK8Fbje-ivWItC-05VPL8ORebpM99fyNmT2CoYESlbHSeFsk3LKfXz_KHOSotVA8suvPYw-9JIEoZisMxsiy4zNfgXlw0aw5iN9nrK9lNwm9pv5nOloJxun4ihqhnIRtEzmZgkTjuNhCYhNl6YZ1KrUWYEk8fmJaMV4Z8q4DRP7Y81UpEzspEB6Qczd_KvTlY8dF9Q1Wh8OW3OFAWNL_xtB1QEyhU6qTbCeNUMxOpgPypyqlRsxEaFydnkRLjJfj9PhN7oZ_U0c3isZTKbMIyX7b4pE0aqVoJTM5Y3aQP5d-lASNaydufHW8zv7xd5GJcp5mK2vwZprujjgllcIXh6m6SLiAZbjRaYpdZAEU79v7hyYMqlIbcuzaW9dOngSQThabqlPh4zxW8oPwwCl3HzgjncgAoDtrUbQz5Gz9-Ey7p6ZLM6pzrWXGVkEUZ6jaVY02llk1YT5VhRO3qpOQWqrVZLjSuGaPIg8bWvuw1Oo49WVBDh4rOc3gmH_-cugKUtL6KhDK22WOcv8uZpbN_BPMa2nFYe8CFGlE1HeWNbOm6DP8U3cQwVnA_1am8Q4QT-AH6CdrJ2EgLljLvKofUwHafgU0FzSG_7Bzyy3h4PsetuQWHm0rQk6AoWrf22JbXMnZKerMCxdriI54h2hhA80UEYPa75X3I7VKgo5koofftogX-YmM61s733pmCHJbwUFVDt-bH4K4Zcyzz4MomBoWLFsSg8hnN-Hvv4W8qT340pXJ8ZR6V_sB85z9yRAtnHnl_Lbj7ZGZc90dP-OCj9o09kuN1aKyEv4ryWSCGyiRL8JmSjCmHPzHIbrqGROc5zZlN_9S0cgXrQKtzE1jFJsJ4JEUT7yqwCfrOrbqrESkgQURFcJaoK8FjtOJqWqFCBizHLLeGSM2nbatpo_3MuRu3RZ4jCLjeet2jzmQyWEuc_j9b7GOgOHikjV8BfdTxZQIBYZwDc5nuP1iO5i7F6Z-zjoEs59oQo5ldk4VP2oexQkrj4PcTr7zUZ-hmwtADqn1J31Wc4qEANJbAH_k2TQ3VXz8aKuCWbY743eAvALn25ipKYDw2ibCiKW3nyaj7eWQn4WnUehUihLxoT_Iqp_WPsZren3iYL9gyeN2xhtmLODP") + String(STATUS_WIDTH_RULE) + sxT("QxaFTKc3EvPyTwmG0xWSEwSxSAz3k2u7ks6nADo_HgIxz3q63jEdNndeiandcvfwHXimjyysLnXFj-x-ggEQqccD8LslM9-4Si3yqLDvtLhsnTV_OCwkC2i-") + String(STATUS_HTML_RULES) + sxT("kIeNojiE8wP6MpfgKupX1AosTEnpABjCRrVPrK0Aix0fqbcXTHnucNq85UJKi7MzPmDQ2yzcPzHPjcMwCJDVdkhxiBvUTdyM41z6FMY3URGSd6ox_Fiiteglc8l5lAleZyISaSVyQSm05UkOK0T8bswRp5dlsYg_e7mkQTJcnS4S3AmBs8xoM81bV_qkwSpvTXYIfAQol8MYHeUEMFFVQ83YWoLFvYDyP4SAb6qZ") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("jKuawLgPHFow_hBCc_61BSi1NDAz3ccAahfwLn1hZzukcS3bGT3MUMk2F0I") + String(STATUS_SIZES.pageCss) + sxT("BnfxJvlZxUzZL2VZDnAvXesWDAaV81jm9ev") + String(STATUS_SIZES.page) + sxT("in3H8AydpbjiQHb34mT29IRVhgK0bQ8BNfvTfXUT6Na") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
const SYSTEM = (sxT("OKPbYIgoeuoudz2twn-HRS_aCy2VBvsNQ2_f6ZOnS_WvqBZ6TCqm_f3Uwz5REb3Q5EWxKR2dazCge_DtOjzEDodMYS5rev7sHAZvOT9cCUD5G61SfRP4tHeKEGJhKgGPhKrOdeXT1RhEOz9MrzRc7VnmYaS_Qq53tZNicSvxPkI_kBmZOPMe8y4FSuNz_wcOg_rxTT3bV618QEvAXvLVj9IviWTRb3NVS3EbUl9wrSaBUgJQpkuUBY6dTfBo28MfrzmxpfW_NpLHvbB9tjlxLULXjLEhwQ1o2XmjKyHfundaiRSzA8_kNIadEwDb0CY0venaS0Q5n5-x5-GA_WKBtVxttlr9XFN5ZcvyHByd89E_9uVt0oaXmBCrh2pu06ZpxB5awP-C6zw_bUapcrwc_PMQEluC6dhUVpzpP_sR281YFWzYd2iKCgizVb4Z9RHvhjkP2uaDThC4MaYXUGlfd5IzlwXdjqE3oQw935KCI6Ajwgok4uGashjISnuNDnsddZ7D4lFZnn7OAoJLNNtI8ETfKLD6VS3e05ro2wqRQ6yCsC3cVX07REWl7e98cjveRasFhinOhUDrbVDcmkzZMArlbbe9-bqNEFrTBMoyR2uQ_0vyfVQMIgMneGz5cHSSs4EQrTpgLmuOBnKt7a84u2yNj4iNkikF-0ktWJfo7nyQwmP8sYrAxgYn26JQQI0I-APeTXja0SocKd7RmbMv7Huf84dF2QDvJ-64T4SDpE7hlCbbf2_KYnCIDMF3IvD03DFpcW3Pf-Zvz0SVtwT_TTZQInuvr7qLS8Moumla7g9P3X-jf2LIGHBHqtUBLeTlX29gORkokUq9H8KET5FuXjFWcRgpJdzo8NrtzFXper5SCRAMJCwCDwv-c2kdbsqd9MZmzZQmyAsVTO-8ZJp9Hm306frCtoxbqBO9ifB98QZ_9m-IRxecRLEFY9AkxRQ3knP-7NYRoZ_6jpeBwUSip1csnT3xr8gYawyqR_lymn36ivjFE_9pIdoZbEO7U-5pqmKCyKUGo008M0EZUaLArfsuGbjx0XRgmdjgbyWmdVH6by") + String(STATUS_DRAW_RULES) + sxT("5o-Kz5ZchaQtaHDJopQrQbAZXTFLC_n4TJS_F5yoENpm87fDDsHgI97rOCI5wCOvykt1U0b_5L5zf5VrshN6BwfV3PfJG4JQtJ-3REel4xd3UqBHzjzIvapiWQfzuMUnYPVoif71fSKdfvAOr5xVAambPHp6OoxExD5YecAe72dlD8vByaj4USgA"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function buildStatusDrawRequest({ plan, look = 0, persona = {}, wish = "", last = "" } = {}) {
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
function parseStatusDraw(raw, plan) {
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
export { PAGE_CAP, PAGE_CSS_CAP, STATUS_CAPS, STATUS_DRAW_MAX_TOKENS, STATUS_DRAW_RULES, STATUS_HTML_RULES, STATUS_SIZES, STATUS_SLOTS, STATUS_TAP_RULE, STATUS_TEX_WORDS, STATUS_WIDTH_RULE, buildStatusDrawRequest, pageSlot, parseStatusDraw, pick, rejected, statusCaps, withPages };
