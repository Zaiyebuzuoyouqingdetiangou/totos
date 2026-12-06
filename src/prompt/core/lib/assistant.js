import { sxT } from "../../../textTable.js?v=0.8.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.8.1";
import { settingsGuideText } from "./assistantGuide.js?v=0.8.1";
import { SPECIAL_WORLDS } from "./worldview.js?v=0.8.1";
import "../public/char-reference.js?v=0.8.1";
import "../public/relationship-context.js?v=0.8.1";
const { normalizeReferences } = globalThis.SuxiangReferences;
const { relationLabels } = globalThis.SuxiangRelationships;
export const ASSISTANT_LIMITS = Object.freeze({ message: 2000, result: 12000, log: 24, logItem: 2400, asked: 60 });
export const ASSISTANT_MARK = sxT("GuA1jddPj_G8TJB0OyyN8TbmzK7");
const BASE = ("" + String(ASSISTANT_MARK) + sxT("BXn0yU7CCgbnjrT_zrXcegJHP2Z-mMuEgXs5MtKVTk9eNgDKmQfpIRezHm5cPjlDaMk1D8RXGJZKy5jVqqO7Vnktcuq_VLUpKKwnWohK55a_aUZB3lyP1F_ysoBKxgEafPA4cn_Nsf0DsGg6i0wKo09n3IiVNF_dicLHmOAXWwKl-chXrT0jIO6pZVMmKcwOnfDRTbDM2RIDbfr3C--I0a0mN09bOF9zshUTZ2-umvfYnz4xxLksLBfcP1QWhwYCKXR4Lg0CPr_2Mwmw7PuAEZjuhafgE2KYNWk71G98QJQiKBvQ6ZdTp8Wt9soaOpgBWq3y0KYiU6ZE91jtU3oMX6pFkbiZk9Mr5Cvr37Z3kciPNsl5zdzH8Bzin_REuJ22cEe-3jXjC85Pu3EiUXGBZ6DeZcMy6T_heN1cGkAu93rluf7QTbDPAyAlah24h5HG4C6LPYxn91ePiJ2xkzFTAL40hHgU0zvqKs4PgXc7QHKY1RzR4O8dmpjmCikc8LhxQ2ZPChGiS3-BELaINWcNlru6RnPO-A9vF0qi_bLwz9Iba9GQ2yg7fWFGpUyb3vG6XzoECaRoCxUhavtJdq0dWqoDGVumhvxDDqRd9TWiXYVi7wQhP-jNehLiOJbnOQ8YQSuYa1eP7vU0Wwkekgr-Xa-dUcI_Q-aOLX5L7kAu-jQeNe_b8ZVF-HM3x_FofCE08F2ZJ_XvHPzBXbyPRF9dHJRKTInjQ4MyWX3Tlj35ox1pO4IkBdyYsLDb-9Y8D3aal5RH0r7VP7S6ciWLykilq4iyTZ_mJXdX8UKivNu-mHeWNu8bGUE4Cgn-fPflWZ1h36snf4SofZgXLXekM0acaUArP0GG2s7uLuvjp-My4lxdAvZ1PMUr2ZDoI30-11cxuuH3D0ugDnzC74lcd35vBTj-x5taaJSiRvy_xMPqij1ktIXSSyxCHIUZ5134_tSR9qo0a7uPCvbRkdcyzoYfRdfWEZFhhQR4hIo6JpYZUvmb1XUcr0zJsYbpfib4FBjy1hmVSt8ztHHd4ILypyhLwb5PN7-O5JKXv6StfOLUM0U5am9E8iGRxpiFGiPL6d_TU0YKbDru9sCkLD11xycnkIUNQHiclbnRUxzTjfMN5YlJ0CGXHAcz0r6FyYtEaF0zR_WNoy7pvVDYXvzDNys9Hz6_fTrtP1U43kRrHTpITAbkKa_nIXxJ7CF6yojIylF-Uk0Hcf11chP6gI725xCGUNI5SZ2USMSRHIdlYL1mLS9oF4S3oblujOQpzx8TOdlD4wK1zRzWT4ssw8GMmsJpGMSGyUBG_7MISa11wvVAEltVeQPX-uKG2e_pdsx3VI1hN1zie4bM2jYaOzADVsgB1_gislinbzzlQ2Wpnl2x75Aex-qBZqgzuMNRJs6j7lizuEEfgl6huLokdne7G8KIs7DBRgQ9lTZcAMU5wMkSoSMY4-4Y8PBRSw"));
const DIGEST_RULES = (sxT("vylgFxdS7ZoPLW1370v35fC8IDTdCCGcoJ_e_tpvgSJKYAAdppyfyWAsfPAP2Pl-VVIiw-vGtQBneH5lJ1SEiW-eJdc32aQfKPkDpgHLp0Dn7PcyGZIRzhKBx7jB3vlC1SlOl9fgHxAKFZADrnLJtA2_qeFouyN82FUsgg69r8jKmhr41eVGXFeSlj-R-l1dA3TheFls9NRhK9IztSnUeaz4hOK9pjBrw2zuUBseZkkTe5W7ZCWiR1AKgBWTV_TJhtb1RPdRBI4Uh9YZMUxSzvq2tIlJ08D_FfJHsUf3u8BlMBSkGXDEjJamNL3_9ohfvoZJldEXuoaYeh4jReXbeilWMiyaxkUoKlg38Jyb1594o6VmxJJzcVt1ABPq09wPSvQLM2Pa1-ic-8dXONQLseZD-vC6XxwuvX7PVSYpZ7cvMXI0U1SDSFUNM9AclHQXjFV7JorysrvbS1aRDTCybep9MsHth4ZV809LwDabkslZSyUV8jagCctysB2ESF3IsuSRMPeGwurD8RWdn9FgLrgb2hi0UNyRvg8nzCbDUMIta53TZNEhLXKRmvFhCQkYr2-cpvba5KeFmtv-TkQQ-mn83iKCEAgVwgwG9yvQeCf_kGj82BwD7TqbqOU8HiAF0Hd7UXhyZSr2l0JyWSRgpoL6hjQtZxgafmAc6wss35aedBiB4wr-ylZQDutDpjXD7hVHQrbhlqpv2s13Mir-CbraIH2g2mIrU_JEmBQo9QLDzHkJ45cEy7DB3Ih0ZYa0snBW6zmhDuBXwOW8CPuPI-s0tiHnKi4-OhVTtU_1Tn5z5SLo1lLL8Da0RszsppfiB5DDGYZyLCKcJn9CaaYWMQH8BX43T4"));
const QUESTION_RULES = (sxT("rPmkFwrL9lbhvCZTgz7wiz6WJVicX8zut5IAvAjjjDFFKf3iTNTL5cYQhlqyI1QQvy1LLRlixqC3OLAgXQxv25qec5kBm8jroIeADD82Q_702d4B1P1JnKwl5oKD6wLyu8FnxFcWw3AnV11TQVuJzBYZk1YPnTrf-NtKVpKPmYz9yzmDlHFs5a2_Zf8I2p28CqexPJR9xc1sH3iQsDBEKrn_j2vhpyqJ18ciC5yVY0QhUkc04o8S735IYR8btvAqyyZZK7xY5H_hE4c7oDp4TBFgLHzftxncciLbQjXnBhbw-18MhCBmZtQYs969PeqaC5vvW-CYH2Zt8maK219grwxWPR_BtV3UKarTRTWNCTgZppp0CUVqAWqoFEg_mzdutfuA8aHGTfb2mJ-SZwGumYeNkPylP-GpEfDOoHZu9GnZDR2lrjwBQwO0OF8quC1jfwtTpBZCaUuFqR-nxOASqhx03fNYthxJsNmy3dtMjJa525QNPz49PjbO7BR11ChlXHS8zW4jnIdB0WvhJ-hmgqmn_QKoxZQk4tUPUamxOAOfBEkR2ACKtGOeVqg2ibeM-1poTGZ1fhl4K_32-A_Ht7PrVH9YgcBK5rSXBx6RW2mxPagMD9lQgdXongq-Sc9fih-Tb21eetjQGBYuJNX4bt1tIZdi3eXD0AlOnWAK6I-bmK7U7330aqD9V8OoAemuO5P49orgdyfrx-0wk5xcxyK1"));
const QUIZ_TASK = (sxT("UDgvgFEwz8maSz85F176vIvIue_DbHcp6SeiGnnkglwErFEwb5juiIrTGwjNP0iVOR59UCbQ1j_B-2jnDb2ie_s9FwUw8OaJQ5h-EIS6ORJdXBGZJq-eHlmPf_73AYK5IWscpot6hbIP-gp7jvj9vWoSoiTuNbFT6hw3QVTxWjn_kfv0omIdFTZz-IDBt4ZJlT9i0waavYrb3bI0tedPiR1VXuTV7jbXsy3bF490UWr1Cf0kza2jV1VzVvMc_jaNe6lK2-87TIOvjiECioqK8FNZ5QYx2m7bL1k0Ha98lBUqm671zBJqiVY2ru-HCo4lj5nCsNVbBBUp9wW4x7XU45sByzmpj3Plbpc1qaZQiqvRtjePrbu9H9meOpi9W5W-d9wKdstq5pg-fSsxxQDHRYbugWMXvlqOn157Jn7xj-k3_FiBuig3UnQBDstQb5jAhuD_gxnKZhHGnwtdc3YwrDjZUwTMmwHz1SUWTOlJgWBlnou6B8N9D_LdSK800_8HDBugirpruFgid8kpk6pWSRRhbCCkYfoGwzOlMlnR9PT1QhnP2SkZFw10cE_wr4l_OJ6XSG6_rTp65tg5Luqelq7qAP3ZzaJSeL8LEwXfSQ2n0M3QO6pH0_jFnyjS3Y1hFAugM4ZfBFFIiH80_0NUBK9-ZK1C_GHZUfxVUNiFp513YCazLpkNQVe75UEehloqQrAvfcrTkfF8F9jF4xcov7iaGHtxTB8OipUcyxvtf8upZodBrfzyRhMgeYFcB-xpqWAJ1rcgU6mQVg4OVXSp2H4FcsqOG8RQqyP2D0puJwxJbibnOFe2NUR4zQlwoaIgrs9vaynETQHKNUS4IMJM9_opGDvI9nwaa-t34wl4T3s-n72URlr1VgYmTv1PnRB7tG-JlmIS26VsCUflzUu7AmyIAKuPYs-DrCkwEi5oiNZ240pxsOm-ny-GExZRuNoS33rkHZ43ZKPN8MjHsWb1nGfGM_EwkOx8HxT2Q7PqT3-DAY20DWcYhiyjsW9whhjNohnvQqNZTGx3zkvst9JQ7ZEiSTglFAbmtlo4XMlcE3bildLdUKjc8NGKfOswhAG81UNgQHuEL1NbhS8pEifERuLaFOmgPiq8-n-bgmb-5hjuY9SewLaM9sg2UBotunQUkK7IHCimvk1rifs_HgTtWKIsID4FLDJUU-LR1pY6MtHhZvcGqpdTYKv8yAPYs8uvZIoCtvS1UltVmLX7eDP92hHWKHDW7t0MyjH34rM_doKSEUdNLzX8uri5lDdYVPdwuXZZWLM9bQN0-zWv0wf8zUqTEiSAciskGP9nk7XH_k9HAgbpNodBWFAF7Fytn-Sik8byIZRvf4XW6VtuECvAGXs05jbIF1xxJUStHjOO1nYDveV6OldC15Du4kwqGgxSZWtWaW1_eJ8a5SADrB7lsWNUn5qYPGQxJetP2FUl47qYRyQv7K15SUIq5xA8r1skqMmW3HvwOghwoz-9iY1qhWiqY7HzSrDYVJDs6OIo4qwpg26YtdG") + String(QUESTION_RULES) + sxT("C-SORDjCXepEKCc2CJzxpZx3yE9aZofIcAM3o2JAckpgKS7fPEnS0dOcKx9JfaSIXUysV_2jeFiSsSEcVpNh1zI2QmWnhVV6XvcaeCB8BrecGcEDFN0tKcbtEfbwIitRUY4xde7Bi86jgjvw_aAcNoVeZEVgbtH2xdVWAlpv4njf4oQoaVxynt8Y_ut3GxcDGiciTPQ_rAj8Tn0bbtqsQ_Xh_2rffn_dD_4NWx3-JUo9vNtGVcruoZT2OeO40r9eSNbU0tzU1tnhwSry1MvbesIH11U40OF3tUZfLLlx_erusZd_MjZmITJmoAPXK3K6M-jN7NLjY0ut0CtQziLF7XKszArgURkns7acnrdo-xxJzJePdA2DY4DkfIPGaEGGzNAbHBzCw0M8pRVDxBMIdV_Ipz0ZIHTQflGooUf5HKpcnzk5Wz_u4iIOYBmqV0Z4QDfQSXTlAp38ZhJlqVwuLn--9UBHTYPMlnr6lZ6UeRcwp972eZgknGnoO5ec1xdf59HPI48sPp1wV-ajPD-rKIz1k2rMtBWTOdwG3bMgH9GozO1whaRfz7gXjHVEl5dGu_qpsOE8Drq9PWCeTLcoKgv_dbqHejlnhHXCMSuzpraK-QbcAjV7q6uxAnT-beNP4__ibHiz4kzGGwHLXmJq9IrNGkq7KLLiR8eqBJVyBimT_s0Iuga65hovENj34VNoZOOa3o1BKWgWDlwIoPMK5XQU1ukxKOmGs_4R86Zj3rNWaXZDXweBnSezBLh9gN1rhXFkdLz7zgaEn5XBjhGi1XdAkujP5vmxZAOmWuJz_xB-_wPrC0DvRa9QYoxCSUEFv1RzZ5FVAmYAllEmIVjokf7sLl2O1malM3E7OCgY"));
const SWAP_TASK = (sxT("B-ErTY4P7ICm--QIkkWwbE3LJLdsk_t8af2odCjKzN3kejPOQ7iCBVOYx6JTWtb-3KEAPFSFq4d9M6zgIleZtcWscdS6aVcJQ8Pbf9Rw4ovJq9Ur0OWx9919QjqIjbQR4g__9znUtGTyO2SR6N6wbXx6xIoE7daxV7WvWAdHgXLfAyYBx49jkSzdkiygkARgz99uBpAdFxBhEAk92zMaaLacyjI1J7udZwLXjQKP-hpbYGG0u3DxHWM94YwtIfAz") + String(QUESTION_RULES) + sxT("nptK4hFw13CvT6sYWB9vA_pHk28Lj1doKNp7kkNk-3zdETltUAQWb48skEfxKKTGE3BWZydRMfRhKGTbv2dNUv711yzgMnfn7RQHJnrlOmT8GAFhEGV1rIYxpQ5JtRhR9zR1gWmoc0TQghbvU9edWrC_XFPQGiboD3OUdhynQfI1YDWKn5BGC01ihEgPadv82yaNYlj6JW4vStSF30UeyegwiRgYxR82qz0FnrYJ90y"));
function chatTask() {
    const special = Object.entries(SPECIAL_WORLDS).filter(([, spec]) => spec.roles.length)
        .map(([type, spec]) => ("" + String(type) + sxT("T67") + String(spec.label) + sxT("zTpD1LwzZe2LRDI-IXMMWy") + String(spec.roles.map(([key, label]) => `${key}=${label}`).join(sxT("4qk"))) + sxT("tWSsd18z5i2wRV4-KxML7I") + String(spec.traitLabel))).join(sxT("4Kk"));
    const relations = Object.entries(relationLabels).filter(([key]) => key !== "custom").map(([key, label]) => `${key}=${label}`).join(sxT("4qk"));
    return (sxT("RUZ7nuyyXqNby5GI7NA07dZzryKNt_5yF2deopxmq7gh3_mZPFt9ABrHhPMtMUr4IJkOqwfV5_vodo67ABKP9UV3B4wickNt2d4LkjfEyxsQi_FvbGJ80Eyu3cDGZB5aaBnQ9Bz4-iG7P6CcWcv1t2G2N33dahLFCnWPBw134nuyq9q_t7WplVD3-grBJb1PMA7wEd6fBg-L7KaFVsKi7BIcgse6LEnU8xEnZKEnNFYCaV4ovWXpB8wXkqaxkOYfE0Y8t9gSR57yhFQKeQwkpi471qGQVGv3A94NPHWX72ehrCfkdS9keiUV7mYB8n7MIqo-7wP3WoOyC15svzwErL451CQq8hNk8vj5OdsRh5W3gy9sdH9XO-4myW2d89I4iy3O_j5UVTTRl_EXSEDGQ8fYveWbdbSdve2uJfeIhVcQ_XUiipDba9bOfMRoMDJx07EXszbFhh_e9hNWY0cWgmHicf1kGQueP-J4oN-cKHJHE0IC9gh-cN5TcTcXWV-O0WQwb6kUL8tCaUnY6oS0rLMZt0OMpwaWCn8S6EosDEoGQM7-Iqn1bNGMHa-R1HbUKE6IcKXsAhunC7rf3Sk6O9Na-hXm-yN3a98266V0AHO6uLPU9UQ_rtvrE4CuT4580IY1yMdwakROEyVVN8awjACrJ5A7jOlUw8MqxIjIIxMYgrVdfT3Q9bcv0KXDMo3tjKMxpGLDpeHKOUIZrL1a2q2bEAXoYN6bmTZXZn8F7u8BNJOpLP7Ifm-rIcm1aIrsWRlcqG1xs9lDQwUaBWxiZy60ga1eCflGxkWFd55eP1PSZaNMYlI8G4mH1urfRIOTvnyXVWIKukn_e7l1UeSvk-UIFttadaIkKdteGOIi7wNa1WglW6wwYxlK4BKGQOZP3_VmjpBZ67PID72goWZ4zdHMf_14z1gli1-bi8q1dI86tyySEGzeAJ4mRrX88_FIS2ILTy_f83RL0i8Js_5IiZFk8ugtcXPoxXjagTT7znNKyixJx2_wWVjxOaR7E9GpmqbthG1WRLEdEw-RQhFZmSJE8fhROf7x6HeLfy6um8pmellJ31sXaDNb4QPHa9pd18Gf5IO3Ihp00c24f95nwNI1Gh12IDU8g-L127n_ADIQ5RtOKgTRpcNwD8h4ZsVeVyXsc8Hk_vSMg9mb6AOjKugUn6x47qWPOSH8rqQ9e69DVWrsCGPxPfjkYkWtUJrhWHvZCpIxKm5dgZImEUCroB_jco71LyAc--CTHLAKQslnFvYelOK5cXhglqWNyNX9hHCbtDcVN0XKTiSSFyT-DUQYfS1bC13duI3xHzLao9x0ifD_rtPcbZqz3ZMLFeM0rzCs7l1gpmdvgBO6cWyVSRkBOt_AdiO4hLNkvyb3Z0Jx23YHQoHI_FRRHYbKS_LI5Ec8gB8CHIo0gjPaVmDScPflwEGQsHTlcUp0RTPXlEKq_n2Z4Qe8nwaqHDTnBGwZ-zUxifzKpleeJhjeVbvUjctZ6yD0-6k7odmc3E2LECqhU4JRbeDEFNre3f4RmBR_B3ZlvMEXCkpFU0RkRpFGx8sYjV-vHSkk_2UAz3ssnkaTBxDGboQ4-B-58SC7PPiAz6NSXG6tNwCUf2rzcku9ihiYZ4sqCeiVw2d1ocJCG_VHbht0OW-aF2TlkQoJqr92lOyfIB1gsmOk6ZfzSqm3YcGT8eUKBo_QYsky8Gfv0Dz839y2ixiQ0th8iFAaHKXx5pP6bB-acltEKLTF751F63OnHvH8p2h95pKHFCIjgJtY__e8tnXkwzw5rKfTMyEDMnveN6kKbyYLQqhNffGTacq_5FMIMgQpu9FK4mfUYFWLy6iMJGbg1srBVeAWg7aZDcLfzgxR6_g_bkD2pgMC7QVAp_GqIaDwrQWwWXjd8BkWouGdUFENOqTEqCBgGsuItKU1OMf07HqIs2hOTgKmUEGiYIeybv5yp6MQA9e7dIBhbE66vADUWt-r5wd1lV2QPpUyNQO6Aud3NBa1nytH5Z5MzvmetuGBDdtVc6MkWFGi_eBRp-IsDRgwiXi95cpAFTHUx7unAKg6dpYTxZ7Jqzvg_EnqO4voodwdF2U1LJ2Bv_GQbdemaj-326WGfmFsF-Wc_hEgID85XCj8UqDFJHC0rIcEjSDOIgv8fMSXfEBNaHsmNZyIhEVMvUsTvvMlFbJNbZSe7nbuvbLTMRfNJow0a4Ul1LERdxsPaKZZcrj2PdKp-7tU_iPn440aT2-9FJvVoP5QWd0jdusLnlREJqqRi_ICrq5gJYJZev08-jkYw57n38zkTawJJZVW51HnogwkMXBkE5vrM53BMfx8069GJhVDLzw--UA2eZx8uji2eg7o3M1YjVf1TJWtAf9uPfh95Wo4vvvourquNa_GZchycfbY7u9RHulyuoQPkGBnI4-lW3m5ApmMEoPTL2whYyHlNsp1O-GN8Srz2tb1VQN-nTAPSoZegFI52hcsW5QvSgBVUPRH8B34T76XTUkuV5PzGo6nCWr-jddLKX9sPAc-OSh7awAVbnqSYlW1fQf9Nv0HS3IvIq07M-Sqs3NT8TEW2XUGDx_wtWTGOzSsi89NV0-Fpk8KfWjTBoszJ_3kgTc4re47nVCpeyE_EgpFGVIfev9oduKN6tpU5c8Af2bjGYyeoIXM03LQLbiEFZXGCsvTPNgUWiKdXzS5XSgeBsNRuhrYdIhCUGZrTnVG4xAAuULxmeZTOyMppiZUznLulL4ePZ3fk8tX3JJGyF9qQLLSK-mNsA_wfg7g3houhxSUt2CEGDczc3y012lGk77NC7bcpqOUmR3583sShTpQnVk1cBX35T__tluFUIfKTehuUeZNnL6bj8aT0eRxQsDMGb4t6tyISreRBOcjUl-qdPSZf1QfMtInZWuIZUrp14urkSqk22_tytbftjyzVCVpCbNiBl8z8YkFr0OzL38ncrPLbzZ3DvjDJEEBiq9xw00zKIf1vWjYFsS6nnBbw-kbaBJoJzcDDeD6vo5PRgt4t4_T9YUjYlI9m_Zt8TgLJj9SFGm7P8LKbZLNWhdBuX_qH-Gytj_Ghd1heLBnBFFH5S55CI1ZUq8YxH8tJrOhW6DKLiZftitm-35ZtUSdr1ft3s97_olWWupta-PVsbSaJgTJAMwt2LO3qKG-LHakYxmlJpGdcSOiWPW8TiUQbCURjiUW2vDXD4AH-xZtRPY53Ubn_24OETiC6Vs_rP5EGvvZpTYLyJFXu4_yPg3I4TLWO2qWn31kzxkBvaWWr8j1ykLyNcI7jCt2ttKLCXmS_CwWwMqM7QdcMP9NsebzXnHzYHDAYibOORmPSJXpyS4tlllKV3XtFj2p6P2euH0yVeSHcG6DNiA-XqTWLEWpCIWjcTWZTj5G0SSl34RCKWrVXj3U34t5RFp6ais7d01KfEfxlC0mfS4mMKvlyu3tl0wN5BSgaAAEJFp8YmGHzhbf66bJEQpVgNDDTjl8cZvHFBA_zzwdPAHmrI4kzZjb8xPWR_iiPTFpzn9AoQrT6wJYURDYMvR6D1sJ-CXz7UYGEnMKj0ey08R1Buo8AsLTYpK0blWOsN5cxgELah4dlzmkEhN48UAWEkxQuOaqHzbIyYY_vxVTwSiH5KBtOZLoVijM553JUNGaGWGYSjhZujm1lBpnljAh8iZaRD7H8eQff5UGcQK8GMHMcUHqF1S4Awi75UM6CSymZqKrYYTibtx2cDH29HUlRaXPHhfSk78vttF-C7hjWulRDWyLHqLPgIVhRwzpPB1B8QoK5X49Ul-_AkZ5bFzyRyGuZI") + String(special) + sxT("Vh0tZI-WVhxffuP_jzSv_JJIzLWaumjfCG2NvY8_UdX7GDpLyRp-DrWFz-WBJFd_BbK9WgSVUTd0fEwHiKK8llwnVUAKwCWZdGZm1VGFwTLrAl4CnxySTwCPOE1T1Xs6ahxwgrc_Ws34GPfgrVlKRGtfbQ1qIEpQACd4VYj3jGq3sRodyFiebvg4j7CrbWzRWMsrP55pc86RSMLeMR0lj8tVnGaj23JQ8CcNAcnTPtVGRfmhKjHi8KvrjigSI7e1uHsbbmdns3VHEerqadO9faPRNd8snX1xfxFiau6uKI4FbA_Lc-lQtQOQMt8WAmVyc66g6jrseUmOW1OhFALOwVq9orlTBLp991FSMh2hQeVn1-xh7-EUTdr_UtQyYhApXxoqwpRZR_ehGGrfT2Kaw5ZTnPeSJlcNtLJ2icp4Yemr-zuMY6PGgfQESa4PIeAD3_jvO8H5BBPJj7g50h_VZ7xMo5hJUtYVWwRAUjzI2qcZSSSIx1QLN0dCqGzg2pqF-RAoqtDv1IIucRAKsqLkf9CrZ-N1zmwx_-nIMMycm6PjzvOc-NC83Rz3c1iNl0PaBeZyG9-283D42pFT1067TqBYRr6cKDRDaL8") + String(relations) + sxT("ZzDp4Zi8yt74j0qA7hZFsYnQ-Dk5gDWjKoHD_T3PzvO7Ar3gOd8PS6xCoP0rRFK9MbWxjg0d8cTCjucup_Hzxs3XEkRFUJEd32fBjQWuvirllrw8A1OgGeNzLcdHJAhiUrTUrqPaeLAHdWWX5nuEgDDoulMUyZOp9lZsYZyST3BF2fYT2qQSUQpR9Z9DtNJGOQXf1FAJVyQOQeh5PHBqtNnQRS6v-6xPywRCRAZWoMKIohPG4DMC4rrCJtqr4Js_6LZUHQlK9ey60Fi5QK0B3Gw9Pr3cW9vAdjrrFa8R6bCjYmCXzfSe37SRzd-5Y7IryW_c9wp7Yaals5uzYnYrU585hcDYUJZprz7sJvWP-voiodffaocFZfYdTSzThBHzY-wbglpWMgMq4nFeTfiLWl2_LhskTYf9YxGqCBW7An-zehZBzxBSi3Ik0jzyD3oeaZoF8iKLry4x5ITgsyFB7BgeYod_daP7rR4VHwUbtvUcBAUZP_szoWUjWau2NqJufQlGOelysl0_E4xjQAZjKHPFDEpXvaaR7eBAo7A1AmO5uAYnCbIgHQoyIwHGZxBwwTm_5QdJXVQgKlAfqr3LYT00WqEzFqUuhZsVHbzwbGYEP-HJ26OHKsN31J2EK0KgyhG0eyhVnCqXqnEhL-OIamjF0mQz2i7BHY4MAPORv5lbFNuBCG-uyZ4obLL78NOVd9sTeylMVPe3zMe5mcUDOAKowtvF55nkvr3JfFM0B9k0aS_lf7z5FOdgFl0-zWdyG1Ssu6fH6IrtREI2Ezn2K3aXEGovahRCacKEeuvGMTU-Y427qOe-NndEfCJPD7RXsKeMteix0HhVxFFEqBPYjCUA_xRGdDbmn4DjvssKp50LrFZMCxLMDf4eoGtwRrh8S7djgM8N6Xbuadw5DMTlOZJ_pvyTuYZS-JiHEJ9IXh0sjNFBkJAOrtNaCflne3-_8-noXg3EftRuAbGiICv7SzzbSwhBFHl6NGwDLKs-XzXRCW-M8js3K4-7ztxDmjJCjoOAA9J-tGqVXgRD3gmr3dxM4nz6NhAgAqnhmVB5HyHDi6UyyRgxZmQ2C04iYBaUcGbCukvJodEQuR6r1sLuHh71SJwNQ4KwovE9aVrdThVeEixs1tsowYmEE353WaaZDFutJ8wXYqq1ATdBJ2-ICmM6mEkkl3-P-P97i7Tmkzzm1MTS61M0cF7pE37wUSUxVMyyHE7xq_sZuWeYvQvnwHYrJHXmA1r0sDF0oS-b7PDq1pMSyEG2gv4YtYvJOAstCt-Vaz4Yv0X-sQ4PAZ9G-IqI4wUSZlsEIEQF69ioms_sTThZ1rCcx4DMUgMpVVwANHZhngxTFUJWNn0CuHpMw4igMCVPTH36ZA_n8oR_-siuobUNFOHhasFdz95WeOkzAGSCze9vjdEzqwj8iib-rWNMH7ujIpTjb3AKGB1B5-xSE54kA74jtalD2Cd8ZEYAEhbxarAsjFMdYavO1iUKZBYc4kILPJisoN8-vtixhqiv3X1A5DuZ-M3K5uFXFjs17gB07n3WEBx8h2TwX_gxCOad977EJrQsPzp_cf8sM58tv_9bTCIbJtBAKw5nJuu_kD0NWmrAUCWSKMRyZGKuErWHMNf-fge2cnjWzhQavQxh354kiuGtDUG1a_tDrjcyivczGofApoOFMn1YZh5LbTrQb_d20t_SuI4yKGy4274l3aQMSYdS4h2Fre7SDwavR6JI86Ee9Z5J6yZ3nO8R_ZkLiNotT663eGFg1KoL3X49gznUbLP16_Q47ZMPN0KP7MsuWMoymYmfdPMf8lbSG-c8a2kFr84Hd7e0qtD-cVX1khRG8X8jMrF1M2mKCC0ypAe-QkzlOvsC7JA59V2VR92CIgD8mf6OI1kJXEn2UDxUaj8hw73oKeoTaWDrtObH2hpFjyDEcDYWpPU9QXF4jcVwZnHVIEjdvZMmG6fNg2ycRxo22hy0QEZpoHdCHTtQZSWzykCyFkpqsJ8GpgSPvCwzy42bZrSUJl56MhgjknsfFMgfDAunzAZehXf3BIO_cC3d3j_daGIa9qlyOn_QhfcdHx4hp_URnaPVkPK3LbyBdxaYLKr3unBdC6Qj2BXr1xJwK-KjHDxO2ghsRUZxPLqHKdVF82vYpgeE_U_kE-yCJvWB2aGB8N5BocWvUZd4xblcj93hMkFnpEnpNKfL_Ye3_VadAv_b2RDHIgE1KfpM1XMfcmNxoDMwud87nZ-R") + String(settingsGuideText()) + sxT("OyCm1hYyw3Q-LzwToCIQ6Yv9Ww3aQqMcuuyR9_AKVdQZ1lbni1MOthklk--sIgSFkmhjVQvaObVLh_SislzDZewSMrNiF6dO9xc3SIxzUpujqw"));
}
function checkUserText(text, label, max = ASSISTANT_LIMITS.message) {
    const clean = String(text ?? "").trim();
    if (clean.length > max)
        throw new Error(("" + String(label) + sxT("ShtitUEXAAL3cgLSwWOZzf_g") + String(max) + sxT("27F9FEH3l_IBqw")));
    if (isPromptExtractionAttempt(clean))
        throw new Error(sxT("aQQ4ZKEmrs5odmvI5fzOTf7Mh-JnkAEy4E3Cxgi6u7gRykmOkugrufXNtz7hM_I773pG0OXCBVCKCI"));
    return clean;
}
function cardBlock(card) {
    const references = normalizeReferences(Array.isArray(card?.references) ? card.references : []);
    if (references.length)
        return { block: { references }, wantsDigest: true };
    if (card?.digest && typeof card.digest === "object")
        return { block: { digest: card.digest }, wantsDigest: false };
    return { block: null, wantsDigest: false };
}
export function buildQuizRequest({ references, settings = {}, asked = [] }) {
    const { block } = cardBlock({ references });
    if (!block)
        throw new Error(sxT("8nVE476Z5dL0MKl2LHDLSVHlhh449Q_U4YMk_97cZeCMeuAImePc2Bo8XQiZL3Ui"));
    return {
        systemPrompt: BASE + DIGEST_RULES + QUIZ_TASK,
        userPrompt: JSON.stringify({ settings, asked: asked.slice(-ASSISTANT_LIMITS.asked), card: block }),
        maxOutputTokens: 16000
    };
}
export function buildSwapRequest({ digest, settings = {}, quiz = [], replace }) {
    if (!digest || !String(replace || "").trim())
        throw new Error(sxT("gYVZVNFuuuNhpQqJciXZO4"));
    return {
        systemPrompt: BASE + SWAP_TASK,
        userPrompt: JSON.stringify({ settings, card: { digest }, quiz, replace: String(replace) }),
        maxOutputTokens: 3000
    };
}
export function buildChatRequest({ card, settings = {}, symbol = "", relations = [], result = "", handsOff = false, log = [], user, wants = "" }) {
    const said = checkUserText(user, sxT("uXtFSGRc"), wants === "plan" ? ASSISTANT_LIMITS.message * 3 : ASSISTANT_LIMITS.message);
    if (!said)
        throw new Error(sxT("1ERItq5KH0BIzpNXhmG"));
    const { block, wantsDigest } = cardBlock(card);
    const body = String(result || "");
    return {
        systemPrompt: BASE + (wantsDigest ? DIGEST_RULES : "") + chatTask(),
        userPrompt: JSON.stringify({
            card: block,
            settings,
            symbol: String(symbol || "").slice(0, 4000),
            relations,
            result: body.length > ASSISTANT_LIMITS.result ? ("" + String(body.slice(0, ASSISTANT_LIMITS.result)) + sxT("onD4DiVMqa76lWB3erwjIT4c2GZRJdfA82U7by")) : body,
            handsOff: handsOff === true,
            log: log.slice(-ASSISTANT_LIMITS.log).map((item) => ({ who: item.who, text: String(item.text || "").slice(0, ASSISTANT_LIMITS.logItem) })),
            ...(wants === "plan" ? { wants: "plan" } : {}),
            user: said
        }),
        maxOutputTokens: wantsDigest ? 8000 : 6000,
        wantsDigest
    };
}
export function formatQuizAnswers(quiz, answers = {}, preference = "") {
    const lines = [sxT("8-oQ6m-yw-mfKFZRsyFo9pbtZa0F_4")];
    let answered = 0;
    quiz.chapters.forEach((chapter, c) => {
        const rows = [];
        chapter.questions.forEach((question, q) => {
            const answer = answers[`${c}-${q}`];
            if (!answer)
                return;
            const own = String(answer.own || "").trim().slice(0, 200);
            const picks = (answer.picks || []).map((label) => {
                const option = question.options.find((item) => item.label === label);
                return option ? (option.hint ? ("" + String(option.label) + sxT("T67") + String(option.hint) + sxT("Tz7")) : option.label) : "";
            }).filter(Boolean);
            const said = own ? (sxT("4fHTfihSlfUL2I") + String(own)) : picks.length ? picks.join(sxT("4qk")) : answer.free ? sxT("gP7ETw") : "";
            if (!said)
                return;
            answered += 1;
            rows.push(`- ${question.text} → ${said}`);
        });
        if (rows.length)
            lines.push((sxT("7Ok") + String(chapter.title) + sxT("7qk")), ...rows);
    });
    const extra = String(preference || "").trim().slice(0, 600);
    if (extra)
        lines.push((sxT("AJTEh_ejqlnhp7I_") + String(extra)));
    if (!answered && !extra)
        throw new Error(sxT("TD7e7DWGhl9QD1dp6DZlXNFMSBK8OSBZqXObZ8rSLB5D2WsFE2WisDY5"));
    return { text: lines.join("\n"), answered };
}
