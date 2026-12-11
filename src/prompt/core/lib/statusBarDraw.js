import { sxT } from "../../../textTable.js?v=0.29.2";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.29.2";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.29.2";
import { STATUS_LIMITS } from "./statusBar.js?v=0.29.2";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 6000, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 20000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("tZpK4I"), sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("aHvPkb96mOteylE9hXTcziM12k_40mCChcCKHiDIpYuhZW5Rqq6-n-Wk5I_2bD-hzRUt1EhuxfNyVGxNEVPTh24DdO_jvESWE7JdT7edR_RIJa2Fpk4MtsC7EFaG_2uX8nWUSsa8IvJn-K9lC4yKVcTukJXiTyhDmt1hm0rTBIjGE2EPpiVNBrnaCLHa0DuIjeO297rLfwpp1jyku-ELddSUIcxL0ABTFo9VVrpAkuhnsIarAxY-XAHJU7-51jiLOKawHZOEp9UTkJxqALF2Ogy7L5lLP2iq4llGhsSQyZANzA7YWq1VqCY3zSCqh7u6-BeCHQVBCM1XVdnWUUL_1Wok9AMPMORLHrhCKhpPeQzsz9Dk4CT5K1ZiwnKXzwn7Xid1AkUXgreyAsFvyls-B4g-0pyPBQMGX7N8dZvAvi4J4kZ_EvGnGK4nvrKmFq_NHR_FFeEMzRno4P6tjTOBJOAf_djpV8hrhP-W18ySSm0jYKIO-3PTTYQqf9xq5WwGPM1t66X_6Ugj1Eq1S7z_ACKdTS8XNWFv52OU0gQMpO6qk7Z2tvIhe0jMQdXEsIGVxJkpIOpca1NAuTUDeV2iny1-2q2BDvc5FlDBcaPFj0tBl3O2RFtNpSuzU4WmmrHppkblt4IzKbc0zgt_J3LE91hkn2Cue_eFLfiTUTXjDGtcQZiSnxyA9HGTYuq-_wvfFsPzjuWeiy_TXpKOrriuHfcQLnczWgJXFgNkld6hvMg2BYo3y1G2OZVfnwO94OQ49AiQi8f6vPwPyYSDQiUeAc-IUZdDLuBjQcUaqTxruz89zQuEdKF9UhV5uEcc7y6p_Xzi_mKeGyxg3zGslYlUp5uMABe-Adz3YMU0JeSIkxzoffCAbDu0pKWyF8UVQNuz44Weus1hm7Y4WqKmgeUM1_9cc4OIEJsTTRIcdVlt5LPqCie2l-7jkOBPKcYv2eGwRjDBZ-Ys5Dv7Lvm5sTeCv-Dmt4qKAwBFxEASFdkcWK6Zlm3Av4q1rsBRs-jKLeN1YJdKbZpKA3MaGyvnOc-6gvL6ropKZ42A_gWbJbHu2Rkz8JORv52_aoDgxP20WUEYc616eiGVZ9sNnam-MIC1umPeQsmSZqQCIBLdXJX5kYTY7XoOZrSbl-JBxCvpPBKCmuTdboXqTKWq7ef5objgL_qKjYPW_UFrtsWag2v4LpOmqGUlVnd8-UYydqvKC2aTBH-3tEWHIdHf4D4QMg1BbN6ezkWp2TamlnebIJGrsvb-GBd9_K5LVwlIwRXyKJSdi1AJ65lXb-UKoGZyv4k21Rd_8NohltXF33uLJyMZrEdMlnvn8vuVwg5aMRj8xhIQAqKBZmbF0geBp5dMLeYj5Amd116mV8lO1zY5fDEuohYZvFlBYpWhXFZp-iKibXZU4ZfywdKbzmkMC7F0LHigmV-mPbHrOeIORwr2Nq1g_ttIb6AvXzQWSn2tB2INrwIFAnRMhJ_4cXg1vdAvJq68AQxg_UkYOeLT0-7izPVz2O1HASjDHO7fxjr_J5OKSHOe4nEYtyrmFDr-Z5MlJPPi-YtWOmLKAa5hk5zOO4LQ8HmBY6UINeI_Y6MfgIXgfE_RO4D2s5OgHladU46n-4FcNyBQ8NZ7TmQN69c6EzEYvTy7yCX9LbTurz4Z82gI8IvgX_VoAhNSb5GRWcvoEHIXNjKcp5JmUwsD63iOtDLXTiBfmug4eG-NG4SbDMMvl7kAmVLSMqpk24uodQnJXhMGjT204dbTlCOIz9DPEPPmUJyiLOkUAe2OOjOnH16-jFKSNP1lK2A3InjdTV956Q-b7DNQg71Rpyv6Ef4FeAxx7FrXTmTBrARLCjDSYvPaWPmFrVqJE0EuA9fOvAGwCVRg9Eaemw7Zs0YOhPMJ7Khq4HcUqF4HD5Rs8s6zlXbhECDcF9YqBNIFzFFIlr-AyaCWPc9Fzv1NksWGJEY7yzhkHy1Qma5vAi2I7U2NCImoxzajmhxzv46t0Z1rlkeV48QAWwecL-GOyGxTXAzrEOIl83xEG8_WfVFKieKIcEarZHhdBUcrWNEbpxLTVqTOBEZdlG4sErXH-zlmkfra3UNnXA690pmnSst_neW4H7qShjIpFggwj8XdmZYdgu5j41fVfjWswhcBJLIDIYVuMvfebqPVhTr-b3eINy-PWU63zuERE4clVI-39sHpuvERqJdjlxdOTpt9-34PyUu_Ul-qXocaajmDnnTDBNdy3d-NbHW-HLy9hxBWoWN7pAOvpLELgLD2QKUmoXXlkUY6hNojpwcwRGi2FEIaNTfgWxd7AgZWHKc2EGcHParxd-ahLfAub7KM-ynh_dQpjwCNCPgyVVmFa1otGJdK_b3SguCiQGvtmqBB2ckoKxApEq82JzP2d3CUFCVXC_lvWfSQjTVBgiDWs1dqa4xWRtu1btbuFwVBBiKxthcIarJ2Ek5Wwrf8ZfajVf2fnuOIQf8jotjqQ_EnFWnlVArnPhdde9mqJo71TDFRzZDwcQkqlvX-MsDm7whRV_NR_JiYcVFSPlNuVA7Pr27WXxKF-7DLwr00xJ4OM9PATN7DUX5qi9InFjSX3_NAq12thLga3WHremqXj0K7OVCefZSS4NCrUZSByyH5MQEsrzThWWj2Q9aGbzTMqvIScP3Op-0Sd2vaycvb6UIHKoCkxQXfjqNCnDT8SOyXz27CCqxCI_Ph7i2KtYglfiBStNwlDZLyIIX3O8mojMjS33t4O8K0FqWH1iCcNcxCaZpOJeKcAbDAvtStrAvX9ya3kp3sL1REbI77NVia2RJaKAK_rZlIZtIG6Fv5v54xXGy-tEoax1pTE5b9jokJfVvgJgyW3a86duoNliixxCcyjqAMXyHP53IIv82xYvaskbwUySHVc0kufzn_1Dv6xuOiffc1Q3P-EN7Il_ieDSx2I_5wx2CV4WxA2lRBzuPUCUaSlmKTWVxVkrq-XtBC2xK2c2l5OgCBi3_Q8IzVNatyYOmeGQDmD5G8hoLpImdf2uIph0QxsjxvpvwfTAmzm_Fwe9Czqq03s7bfznHSZfGqW_CKEVVQL7G1CPbw_pO8HX7Axi8QHOcDWSUthrVEfiraGZGgclks9GYAN5y0xwIngujX3ysF1UpbomNeafQtG7dhHxa6TGYt-arK77JPM_lCm6JbkTi3rFteJlTIUwbnn_tOQw6Jqh1wjZS90F0Mh_K_kpmvAgFwbDPy43gB3dUoHwPRmyivAIT1ezBsR9M8UbvG0qgCX-Us5BpHQnRd3aOLP7WG_wy_n3-8kgSy5Xcz8L22wDz-YKvkriuENu1PGWn_nTFAVQo5tbw9T3_EHmXc_KdV3z8tiDcwOf2cehnSNCyv3yujnRz22BrQnPRnS7vZHEQQm0bpy8jPpL245ls9rTJow0geRbQg2Dy6iYDwheYtkLVa7Uhp5YV5SpZAi8lI5yzxTeaSQeIyaZVXWMOR5yifN-UuuqgW5Iu1nnnUlmDMKkgT8TQTHudUWA8QFAgfdxguPdLT0MeR91zAdYA6J105e449qZvW48t5kRbquXjcfz2b-QGZnxURPXbBbuaxD76OJStHG2DYef0frGTioVPh4ww-jkt4LDExZr1DsnaR0bJtXgWokDVrrdSZHFaBaLEL9HGMaRm6imr7uB1hO_SOnNUWLKTB6y3NhRK6bqtBTLVEILXIDhqOC-yY6C4te8X6RVxW-Lv0MdRqZ9J5foCOrKWN9Vqc1hjFvjXRV5_ZkspL6Hljz1V2egvGDwPeayBQkensn3UiFpn_Xuzseth4ZM0FatDTn6PqMKkyJ-xFLt5oI9fWKWENtVw4V3erx0_zpNVy0I9dP_AGA0iFl5l8jAraiOtZnh1d3ar5X6jsgJDtjEPQ3yVRhRxXwkqBbVDZNlGliyjFx5wBIIyBymqbaA8TJcqohCBVWdhBseZZrtGICXnMT3RcxaBTn7HJkgdWJ62Uv3Zv_HKPZM8qj2BFGYBtzlXp2ARqN-_V1MWsQ14x0oUMpxJlexJ16XLPvQXJecC7Rk3QKHbdGplz2jdVR4UC7QZsmFyZbTJUeoDAfChHsXIYJUIRZiGoMd257HGzcFq6w227g0kyGZHdcMZH-MbJKfsnNjS5UVZhz7vqfyhBbODXz4hMIR202zotQ0EG7zYWJWltgAA_wC2kTY5dcunC7zxWha9U7DQ7_c8L2pEdAtS5kVu0lFbSh4yLUUAtSqCIWnYkTVExIkeOniLCsAH3ug9ShiyxQ9JbAoy_w_6dJFYKWw38mA7I6VCP2ZnsGzjMoNRrXvA6xLZQHvhBGTYIyl2RWVYmRXTSF9aATPQFN0AWtdBNMTCF-p6p-UyBZHb-4jlnW9D0zVGopXpQx5YMt1oWWGJNV3xwnH-vPBME4m3HYhUnxVJBUScLDXWKGaWtbi5YJZ4WjX2PEgfW1mQ-c_-AS35FYCPNnq9dUe_2n2_UXNQoHq-cnPZfJa_MglL-GonW1EyYiEonW1CBhqElpzj9ZvcV_Ezdw-9zbAbb1jUvQpOPQFnJOjHo4DYfPuKmWVPgtXV6TdhJexdHpMuueusA_lSx1WfW9YR2bHfRexkTjzsi_b589ePQ2Ax17AOaKlLAHEC7OjdDCP1RRoreVTVD9oc7aQStYrXBVeMESZv63s-Ow27er9WRMY_Kwq_zBmxcvdQje0J1vWuO7_HxAK3SacqVkEcP1-q1QmCMlq11k7M1fWR4VwrfCShI-vgIC45XeMOcd4tiVEMt2GqPm5b3q9GvWZzBh6WVZ8EKh2Jia-DBQHsmCE_ARz5r-TMzB6SjCn8q8r6FTm0GoOpiBB-MW6H1a3X6-M4a2iPLIEi8Lfuiulfd-vH105RXff1suHbv4V-dNh28pr7QrMER57PyN75QTbdtlL5hMzaQm5l9NVBHWM5biX-lxtFlwuC_0huvT9Xnxru5S2J6fN3OifgLoVdgfEljG9K8_k1FGwUMr_KYESVNauC7ilCaCnUbxQoFTaq39eNueHOobsymnQdtRnXXKp2798kLhVYw6may1ZvdSsreJsz12b2zzE4AGp57D_43my0aLnw7Q2CWLoRkgBVV1PFDf5IFSk6e8AVNirRlebTFaHXfEncyKN8WPsAyrqfcoaX2Qyj6fs3nl2XY-_Ojqp7vF-CaCjpsiQxvvU-AIetJEkXonsRwywqkCbUZfkOEEU7xsxgtTY4YydglEDrU00egM9FXGb4YI4Gw1cvvlvyVZH16TGb2UxSJIJhCNbl2qvRyYr-uP22fSjOwFqa44ax3dzeraSBK8cGewJOGIuNDQJI0nehh1Yf-I4vy45pJn2-ukNpMbJ9SILxkflPCaaxkZydWatKpTBmE4DgO0uJbhPvTrjjDCfEkX64xO-qxXhc7PYl22a88JLtnvHREV1HfibZn9H-fEU66oeKV834EWE3XaQ0aVZt7UY5B8tWIbaYk8e2y_R0tyXcDVgfUZOtCaCmo5-MfNEalVWN_My_O7eMS41iohHPTRiR7WfuqPxtjbgIpCF333iFXOWlvbQQpAUvxdc_HzsOSrJoi21WrO5aSmKjWBLaw9Fki68qKs18Y8SCaQAf9zQZyYNxxmvANIIuNrSNlWhyx_un-QPc6MbFgmEIpc0gvLebN9lWe0UO1-b6ZKB3eX8gVLpG1rEn8EPwTQKRL5LEWihbwhfpNKLU9IrOXUjruBSxVMbbL4i1a01gfNA8gdVnixcc62DY_Ak51Yd1Yw5fScYUFAk-ZpsofBYIO3N_t-HxJ918OKrgWkDRLfr4HnXvM48W7u94vj6eVV1VBiIIT2ZOLyVyA01SUzz7tt3dVfDw2SCy8BTp2c-vKH5ntLIkVnMYJyBxkcOpDdWlY7tIdRQAZOT2i0fsae7_M1VqeyPBTDw46BSysJNDvfJREX0GcOvnm7jgtgHP5NexJ8fpQSbvkqRRN1b0uOETyqWzcfbPHZ_94kxniSFFezdSos1D7faPlsSOSp-mPShrWY2EXKf3wF4gNNhwKGDxN3hfCiO87f7Z-C8XaFHM2eSH2L-uGvcEkhm364fXyiLTSF4Hd5_15KP4XUCdvVw5RBzHpczckQeDFz3s7T5wdjS5yKUvLTxPPnc2kuH_g7lOaNnlKYqKPFMzjpto5YaWAw1GJRRKuRMhNsDlj0VtMde9cvsfzyUmQZdcd_t2Zo6GPVoYd3UHn5PZ4chJyuB6NtD_sKZ-8uisRyqBnovkWt2ZGsFaMkdDAOE6b5wZI5j4RVCWyJYCnJpI4KC_PYoIXt0NjmxpS3gHVjaYzUJ2FodB8JhOVKWiTosG24jXxU_ddka2g-kw1ccJLadFRDFpdb7Wi0QmzT34kBn5okIcK5NhfvVH5YtngsjnU7K6COpf7t1DRkAQnvjCFHR_cNTKON9U1XFzIJ9X5y59v4ZW36aghdTt7YMM3JiAi_en9jk6adrqAAuNAZ3bH322lW7RXini_pe6zs9Hdl44SF7qNkhEEfpkxxygbamDBnjRkQL1GNjz4qB2GtHJA-rC7Cq42eJeH96FVFECPZ_Bjdpc-6y06ACcJ9gJxXiH9ihc8FMDcAoAVBvjUELJxbon7J_AJWypgFAPOUwsdta5MI-zHBsH4IKNKsJvOdZd2JlHHOpwWrOoeC3mwU7hi5RxGNDJjzcSxmJ5nRDPw37usLSP9BQ8vcKQkhFiEOpaj-UjvuivAZle4whSVR4LPMAwt0GdL6l1jUFlURWAGl2ofaPs8HYqmFqXDVWxrjb5h8rB4zzF7-QTP0oVBQIgDll_ku79H0MqXe7eyjDtj8-qYlBvVNRRZOqH4IRSk_DoE7zV8p4q-A0wg5izMI9ZtUCofGawdKSb4vloBb4vKlfCkYy2zSsiZ6q16BQkmshE-gy5Ws9nRgvR2rvNCpvLNc0efQPtm6TkH7H7IMcwvzCseC5rAgKkoMw5gBADFwhhb_ZP4l61_6rlNYiMRoDwMMAdZZ8goSO8gW-2eXHEOS2U9Hl64_ynAAn8ov38oNiJqSYy_HdKfrAzWvuwkxvzU30DLNiAvwApL1FqEAyKdJXj9MXm46ivr3Rs0WoPG-TJIcdFXZBy3p3PmeLanHEujHQZlR56twzwrtRyhMKjtux5y9d0ctEQbhf9K7PSWHtNdgaaGGPdYo82JGs-kYrnMzV2NXx3L5mQlvFBZDdL_UUTVleO_UJSboMFgudYrO5s7njCa2V6iQUzWgPkmyzdkDauWbVkKaanQp9onnc8WhCDPO4_ulbLqVXpzux9eVHt8QRmvonmd6xAf2jsHc0D2M1I5ncgyw4_CjR9yz4EjU9pXekY2q1_DOMv7yhaSWh9OSoeRDYzDxm3yOFg_YUgra0NGNKUaZivBTNxBjX4YYLi-oXA4A2LIF4BR4snlLxPtOYQmMZupLL__nLu4tCVpLTFNB3GvfjD5CM3D5HiM0ez1W1r8JzzNnyjplFb1qWWltQHv1RYOTTfeZIn95w3f_g4Hmd7oxZfwZvtT-LdxduVr9Fpphn7VQ4yuU2JdrZyDpXKYTJPeO2fb_ZeQaW7b7ns135os94U64p3YVZCCswUSDn_IAvmbFN8dG3FnkaaeI3NRptaQCHxvMEIL6HMQo1At6Z6irQc3hSeHxpGbt0ke0LeYROydT4PjmeZaF0P1x50sJpTnfX53IWfi2zTApxTrtPv") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
const SYSTEM = (sxT("UWgciQhjX8ll6hqE48waMNBo7yxjgEPsW4jMgFbkIcyQDA3Vh1YPtjhIEJUr40fcZDoVo4zVjLo3y3bhornf23Zwh80N7MAbSG44pKV3dgLlk1mganC2DCgLXDGDWvpDwXyvfB70WLD4KQ8-_EhyAiBNw2EBMuAvJ9_Aks0u6_4_9FJWRGUFF-7bRK3QHrtvUaTM_K2mJp4juLOZfoib6daxlyCD9NtarSkK1Dwe_0Dx8BPevckg7saEDg6ZCdW368C9HzETnSCROOFJPnKy0yf4OemnarlC3tMdXyRsV1ta7gssY3sZMunnaYSFHmaBbPPVJ5mAIT90TIrrn_mRA2m6KQ7EIlZB4ODeHJKX15nV-vYoUy318UD8RTvPkAoPoPN-rIspft7RuVfzh3HFlGPdBgy0XgJHUKfxfIOX0O4g0GBdgXDqx_x4tbpvCgb9eUMRiIBSqwCBOKn7OTEEIUgRixnLOzBbpHp9N4hjsI9BSrJ-NjNz4o4WBwvIINa5NZcjCg9BjejwfVwd9B6DQjxxZBwab90zAf-By0SRL7TsWiPp99xCHwcQ7cnEk_qOIjTgafTf_jRbWgqchMSiRpzpyoUgTpebTr3DwKsHk2-SBXJO28xK50nERmPtKj52sjmLq7Cq8_iX8k2rIuWMlJr1etfVAwQCKbXKyzrpwJiN3P-fX0lJ7LwHghSPdnbgBoa8N7nkw2zWogIsZdTSVic2YaplV4sL2sp6u8zmjhLDZz_ZQeuDHGZfD1H5kRtRfk8_XeKoT4aE1LVrbcaGOEMdsN_FpeI1gp41R-G7EY2R3GTlFUb5EBlZRPqX1R9QjL_Q63Jr31PhnD7h73uGgYbkP2UTB33TEsXBT804rUnl5dgjJ2CHKQ3vnmNrk3ncEZJUvvk5Ho71ClbA6RARqt7RYidLo_mRJkEAWmFPVKJ7QrV4Z_Ubtg86Koq0W64HPbaS7XN2U9GCASfCrqbhJJBpsXoiki5oD30dOpya") + String(STATUS_DRAW_RULES) + sxT("5o-Kz5ZchaQtaHDJopQrQbAZXTFLC_n4TJS_F5yoENpm87fDDsHgI97rOCI5wCOvykt1U0b_5L5zf5VrshN6BwfV3PfJG4JQtJ-3REel4xd3UqBHzjzIvapiWQfzuMUnYPVoif71fSKdfvAOr5xVAambPHp6OoxExD5YecAe72dlD8vByaj4USgA"));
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
