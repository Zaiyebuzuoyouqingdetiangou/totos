import { sxT } from "../../../textTable.js?v=0.50.2";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.50.2";
import { settingsGuideText } from "./assistantGuide.js?v=0.50.2";
import { SPECIAL_WORLDS } from "./worldview.js?v=0.50.2";
import { PERSONA_WRITE_RULE } from "./assistantSupplement.js?v=0.50.2";
import "../public/char-reference.js?v=0.50.2";
import "../public/relationship-context.js?v=0.50.2";
const { normalizeReferences } = globalThis.SuxiangReferences;
const { relationLabels } = globalThis.SuxiangRelationships;
export const ASSISTANT_LIMITS = Object.freeze({ message: 2000, result: 12000, log: 24, logItem: 2400, asked: 60 });
export const ASSISTANT_MARK = sxT("GuA1jddPj_G8TJB0OyyN8TbmzK7");
const BASE = ("" + String(ASSISTANT_MARK) + sxT("BXn0yU7CCgbnjrT_zrXcegJHP2Z-mMuEgXs5MtKVTk9eNgDKmQfpIRezHm5cPjlDaMk1D8RXGJZKy5jVqqO7Vnktcuq_VLUpKKwnWohK55a_aUZB3lyP1F_ysoBKxgEafPA4cn_Nsf0DsGg6i0wKo09n3IiVNF_dicLHmOAXWwKl-chXrT0jIO6pZVMmKcwOnfDRTbDM2RIDbfr3C--I0a0mN09bOF9zshUTZ2-umvfYnz4xxLksLBfcP1QWhwYCKXR4Lg0CPr_2Mwmw7PuAEZjuhafgE2KYNWk71G98QJQiKBvQ6ZdTp8Wt9soaOpgBWq3y0KYiU6ZE91jtU3oMX6pFkbiZk9Mr5Cvr37Z3kciPNsl5zdzH8Bzin_REuJ22cEe-3jXjC85Pu3EiUXGBZ6DeZcMy6T_heN1cGkAu93rluf7QTbDPAyAlah24h5HG4C6LPYxn91ePiJ2xkzFTAL40hHgU0zvqKs4PgXc7QHKY1RzR4O8dmpjmCikc8LhxQ2ZPChGiS3-BELaINWcNlru6RnPO-A9vF0qi_bLwz9Iba9GQ2yg7fWFGpUyb3vG6XzoECaRoCxUhavtJdq0dWqoDGVumhvxDDqRd9TWiXYVi7wQhP-jNehLiOJbnOQ8YQSuYa1eP7vU0Wwkekgr-Xa-dUcI_Q-aOLX5L7kAu-jQeNe_b8ZVF-HM3x_FofCE08F2ZJ_XvHPzBXbyPRF9dHJRKTInjQ4MyWX3Tlj35ox1pO4IkBdyYsLDb-9Y8D3aal5RH0r7VP7S6ciWLykilq4iyTZ_mJXdX8UKivNu-mHeWNu8bGUE4Cgn-fPflWZ1h36snf4SofZgXLXekM0acaUArP0GG2s7uLuvjp-My4lxdAvZ1PMUr2ZDoI30-11cxuuH3D0ugDnzC74lcd35vBTj-x5taaJSiRvy_xMPqij1ktIXSSyxCHIUZ5134_tSR9qo0a7uPCvbRkdcyzoYfRdfWEZFhhQR4hIo6JpYZUvmb1XUcr0zJsYbpfib4FBjy1hmVSt8ztHHd4ILypyhLwb5PN7-O5JKXv6StfOLUM0U5am9E8iGRxpiFGiPL6d_TU0YKbDru9sCkLD11xycnkIUNQHiclbnRUxzTjfMN5YlJ0CGXHAcz0r6FyYtEaF0zR_WNoy7pvVDYXvzDNys9Hz6_fTrtP1U43kRrHTpITAbkKa_nIXxJ7CF6yojIylF-Uk0Hcf11chP6gI725xCGUNI5SZ2USMSRHIdlYL1mLS9oF4S3oblujOQpzx8TOdlD4wK1zRzWT4ssw8GMmsJpGMSGyUBG_7MISa11wvVAEltVeQPX-uKG2e_pdsx3VI1hN1zie4bM2jYaOzADVsgB1_gislinbzzlQ2Wpnl2x75Aex-qBZqgzuMNRJs6j7lizuEEfgl6huLokdne7G8KIs7DBRgQ9lTZcAMU5wMkSoSMY4-4Y8PBRSw"));
const DIGEST_RULES = (sxT("vylgFxdS7ZoPLW1370v35fC8IDTdCCGcoJ_e_tpvgSJKYAAdppyfyWAsfPAP2Pl-VVIiw-vGtQBneH5lJ1SEiW-eJdc32aQfKPkDpgHLp0Dn7PcyGZIRzhKBx7jB3vlC1SlOl9fgHxAKFZADrnLJtA2_qeFouyN82FUsgg69r8jKmhr41eVGXFeSlj-R-l1dA3TheFls9NRhK9IztSnUeaz4hOK9pjBrw2zuUBseZkkTe5W7ZCWiR1AKgBWTV_TJhtb1RPdRBI4Uh9YZMUxSzvq2tIlJ08D_FfJHsUf3u8BlMBSkGXDEjJamNL3_9ohfvoZJldEXuoaYeh4jReXbeilWMiyaxkUoKlg38Jyb1594o6VmxJJzcVt1ABPq09wPSvQLM2Pa1-ic-8dXONQLseZD-vC6XxwuvX7PVSYpZ7cvMXI0U1SDSFUNM9AclHQXjFV7JorysrvbS1aRDTCybep9MsHth4ZV809LwDabkslZSyUV8jagCctysB2ESF3IsuSRMPeGwurD8RWdn9FgLrgb2hi0UNyRvg8nzCbDUMIta53TZNEhLXKRmvFhCQkYr2-cpvba5KeFmtv-TkQQ-mn83iKCEAgVwgwG9yvQeCf_kGj82BwD7TqbqOU8HiAF0Hd7UXhyZSr2l0JyWSRgpoL6hjQtZxgafmAc6wss35aedBiB4wr-ylZQDutDpjXD7hVHQrbhlqpv2s13Mir-CbraIH2g2mIrU_JEmBQo9QLDzHkJ45cEy7DB3Ih0ZYa0snBW6zmhDuBXwOW8CPuPI-s0tiHnKi4-OhVTtU_1Tn5z5SLo1lLL8Da0RszsppfiB5DDGYZyLCKcJn9CaaYWMQH8BX43T4"));
const QUESTION_RULES = (sxT("rPmkFwrL9lbhvCZTgz7wiz6WJVicX8zut5IAvAjjjDFFKf3iTNTL5cYQhlqyI1QQvy1LLRlixqC3OLAgXQxv25qec5kBm8jroIeADD82Q_702d4B1P1JnKwl5oKD6wLyu8FnxFcWw3AnV11TQVuJzBYZk1YPnTrf-NtKVpKPmYz9yzmDlHFs5a2_Zf8I2p28CqexPJR9xc1sH3iQsDBEKrn_j2vhpyqJ18ciC5yVY0QhUkc04o8S735IYR8btvAqyyZZK7xY5H_hE4c7oDp4TBFgLHzftxncciLbQjXnBhbw-18MhCBmZtQYs969PeqaC5vvW-CYH2Zt8maK219grwxWPR_BtV3UKarTRTWNCTgZppp0CUVqAWqoFEg_mzdutfuA8aHGTfb2mJ-SZwGumYeNkPylP-GpEfDOoHZu9GnZDR2lrjwBQwO0OF8quC1jfwtTpBZCaUuFqR-nxOASqhx03fNYthxJsNmy3dtMjJa525QNPz49PjbO7BR11ChlXHS8zW4jnIdB0WvhJ-hmgqmn_QKoxZQk4tUPUamxOAOfBEkR2ACKtGOeVqg2ibeM-1poTGZ1fhl4K_32-A_Ht7PrVH9YgcBK5rSXBx6RW2mxPagMD9lQgdXongq-Sc9fih-Tb21eetjQGBYuJNX4bt1tIZdi3eXD0AlOnWAK6I-bmK7U7330aqD9V8OoAemuO5P49orgdyfrx-0wk5xcxyK1"));
const QUIZ_TASK = (sxT("CxYvQdSo_MWohZc1fZGMrLub2nYFsDQ8ICosgYL2srrNNaazyxBtxHKc8PpXR3whvetEEkFizrR0ehp_NROlKEn5rF5FSSBYFqosFLUKiDAxTXNI1zoKp31pB6cIBiISxCjhnNcQ09nfdKuq-uqqLv2OZlIJY3rPeMO7K55H1DDJoTuAkHLsBk4IaewUiPM-Bp4WMihk6uTU9cIhbuzwylQ_Bo-EsglikBBPblhul5oM89VnT9MF6OEk-jQ0LQQIrpOrdA2ft05cEqcVa-tjkktU_Ez6BePlT32z5ziiHrmX42MJKzwEmWvHAVjVdYdgpM3iX2NfLLckxi9plVPO5qtoJZtk1s_W6Si0LdmwiZu8C0e4ZxH8O-AJ3koPtHGFfuWZ8LVf1F0xFXiZOVGVU9HCR_tH3beAK0-bgMtvt2FH1Om1vJbxNmtvO3Q73h1f4bPK2qJ4d-BNaxKEOpMMFbjNXYyt8BUEON38IFg-Fwj3hHxmo_uwQzqkLq1pHBFRVrEyYRz9a-NHeuoM46LtA4oWOOP4t3OBqImzjEZRI7dgEQgtxNVdvmZForgyQ1PHm7dVNdjpmHXdKo4tJlc8u9bJd1qnuxWINR04-xG8JzI9D8LdlVg7sbA_CeD-JYCMOQK-BExK7VLvoKddReg1Y_zEfauV8SFowZIgkXS3i6_xydP3T4cf4-UONMar63vQEG_gGvXllhbA-7HQcyN9Q7zHAQM_zJgQeoef3MO6KerT0Y3YESDVGtbLJ1RNfQ-kw6UUR8RwGIlXTWrI0yqNaN4y9cyUAF6lYp6yZK8OJXPwvUwoTzFDJY4MSCfM9mi0VfwE2kpydkZ1MMmNpMCEFXSrXvb74ZEgt_QFhy1z9nLfiQIcn-_OuaQot_qCuEDKTHAzQGVvLdB8-uGlBDAa2UiMSI_6RQz1dX2Zsp3j_J0z4Zmwr4NQqyJJ7Y0aNRNNJmo-YMG5bMRv8UpgPRo4raMDTTAln5fOSPiQ51GqMxAYR-TUqO1RmtHyivfViN8tU1X5UgE2webB2Tv3Lg7EXC2RJ2FoK6U6HtiMnQ4amTfA_fgZQzq381NjrwgHThvAp6wH1Pb4XkIQFgHA77JHKviJNmjuLMlpidvuZFAyMYh6-DLceVQWF6BrYADHEkiag2DlYHdmRNvHwM4AvK0hi4RwcCBIytLZrSFr1S7bIKCOL_Y-7B-vTedAgCFdW9_zEHTwKf_uYLIQ-9oP1OPQA4TdvRCbNpuzBatipCdt2E_hqOmNWXywqwoUwAqQePpYLx5dRr_Yh1XHwUVy6_Uco2IRJ5pBTFENQ0PAozZWQNnxuhDfTxn5AL2QIer7baVmg5CeHDnlLEAlvEUIXhCmgq4mAdEW087Nxh94-HPnCCFeykDvTM8PPFguA3E9TQEFqzO6fAJzsBJ7B6_DdkVM5BTlU_0rBNJfT5WO0K2CDXFYG_-1De31X8inOHSD3-kegLW7XFFmRL0WMUqwh-RRA19AkIMoQgXOUyqLVsvyw9I9knA7pfiARzTZBM9FruCYTuB8oLo4gsyR3l2M_pNz4Yxi9IXfZdd5cQiZ_LtISMi7vErG7cBKWAdQ0ekX_DrsAaXQwHICsnj4x83kRgIFDYTFG7J0iQMvza6OGalFJrMFVohyxo3owzI5fJfOKZ-7jKa") + String(QUESTION_RULES) + sxT("C-SORDjCXepEKCc2CJzxpZx3yE9aZofIcAM3o2JAckpgKS7fPEnS0dOcKx9JfaSIXUysV_2jeFiSsSEcVpNh1zI2QmWnhVV6XvcaeCB8BrecGcEDFN0tKcbtEfbwIitRUY4xde7Bi86jgjvw_aAcNoVeZEVgbtH2xdVWAlpv4njf4oQoaVxynt8Y_ut3GxcDGiciTPQ_rAj8Tn0bbtqsQ_Xh_2rffn_dD_4NWx3-JUo9vNtGVcruoZT2OeO40r9eSNbU0tzU1tnhwSry1MvbesIH11U40OF3tUZfLLlx_erusZd_MjZmITJmoAPXK3K6M-jN7NLjY0ut0CtQziLF7XKszArgURkns7acnrdo-xxJzJePdA2DY4DkfIPGaEGGzNAbHBzCw0M8pRVDxBMIdV_Ipz0ZIHTQflGooUf5HKpcnzk5Wz_u4iIOYBmqV0Z4QDfQSXTlAp38ZhJlqVwuLn--9UBHTYPMlnr6lZ6UeRcwp972eZgknGnoO5ec1xdf59HPI48sPp1wV-ajPD-rKIz1k2rMtBWTOdwG3bMgH9GozO1whaRfz7gXjHVEl5dGu_qpsOE8Drq9PWCeTLcoKgv_dbqHejlnhHXCMSuzpraK-QbcAjV7q6uxAnT-beNP4__ibHiz4kzGGwHLXmJq9IrNGkq7KLLiR8eqBJVyBimT_s0Iuga65hovENj34VNoZOOa3o1BKWgWDlwIoPMK5XQU1ukxKOmGs_4R86Zj3rNWaXZDXweBnSezBLh9gN1rhXFkdLz7zgaEn5XBjhGi1XdAkujP5vmxZAOmWuJz_xB-_wPrC0DvRa9QYoxCSUEFv1RzZ5FVAmYAllEmIVjokf7sLl2O1malM3E7OCgY"));
const SWAP_TASK = (sxT("B-ErTY4P7ICm--QIkkWwbE3LJLdsk_t8af2odCjKzN3kejPOQ7iCBVOYx6JTWtb-3KEAPFSFq4d9M6zgIleZtcWscdS6aVcJQ8Pbf9Rw4ovJq9Ur0OWx9919QjqIjbQR4g__9znUtGTyO2SR6N6wbXx6xIoE7daxV7WvWAdHgXLfAyYBx49jkSzdkiygkARgz99uBpAdFxBhEAk92zMaaLacyjI1J7udZwLXjQKP-hpbYGG0u3DxHWM94YwtIfAz") + String(QUESTION_RULES) + sxT("nptK4hFw13CvT6sYWB9vA_pHk28Lj1doKNp7kkNk-3zdETltUAQWb48skEfxKKTGE3BWZydRMfRhKGTbv2dNUv711yzgMnfn7RQHJnrlOmT8GAFhEGV1rIYxpQ5JtRhR9zR1gWmoc0TQghbvU9edWrC_XFPQGiboD3OUdhynQfI1YDWKn5BGC01ihEgPadv82yaNYlj6JW4vStSF30UeyegwiRgYxR82qz0FnrYJ90y"));
function chatTask() {
    const special = Object.entries(SPECIAL_WORLDS).filter(([, spec]) => spec.roles.length)
        .map(([type, spec]) => ("" + String(type) + sxT("T67") + String(spec.label) + sxT("zTpD1LwzZe2LRDI-IXMMWy") + String(spec.roles.map(([key, label]) => `${key}=${label}`).join(sxT("4qk"))) + sxT("tWSsd18z5i2wRV4-KxML7I") + String(spec.traitLabel))).join(sxT("4Kk"));
    const relations = Object.entries(relationLabels).filter(([key]) => key !== "custom").map(([key, label]) => `${key}=${label}`).join(sxT("4qk"));
    return (sxT("ZZ7yXffIe9HbLWvSrUUQwPKd2Ond9V9UunHXKKmRebxRZoZ4TXnFEY7likHZWQ6WUPCG8eCxVX3jFofZUChZ0zzESkcekH4gk1IJD_GRSO1pNJXXvQhvLxUB1U5-zEzVtksLvuc5qkoe16Tl3MPTDuyfT-22rfoo9PBnNjYIJQxLPJkxJ6bQTFgOG0k1H_MO2Erh4oETfzkjAHMiJfjZ_7ZYsRvLawFZbs8JLCJ2lk7al1Y5NfITIL52s5pQrP6-nt8ZFFV-UehEmowjxGifAC8xBB5GrnyEflW9dDulF5_RNTFDM9a8w8kxuSrhLHEMeq5-5B9QNBUtbQPWYm9DCO6mGlTXzSQhKTX13bZJIdLDFumH_6XLtAsGZZWKSOubnIAiQZqQTVk_WM_U_lWlerb5knnW5Z2ibx84aCQKlphIcRZCqpHaaSjSAl7O1-H3eAOuIlvixn8wDNJIK5MouL_qIl-u7ODzwCdrRI8U3Kz0Z7fFlNQfcxeBgekCEP61ydixH58x1PCsbtti6r0JOLg9R1VfpNa2z-gSrbRuB4eacwVgJCrQL29EEzAeIasrOyoZgm45J0vEERUl4CeVGa2ZkrXzcijzVkfolMHDxIDeMoe4Os0TEJeqOfrTTVwg0E21KewiXUkzwxHq3UrIvcAgqhGFGyXThgA5YUkNMrRCtN02pxKIkiXo_xXP0Hwt4IkhoMspNpHhnGhZRNHQRmnslQ4wINXSmhHrlunTPSzIy3Rs1aRyNp-M8LQMCwfz8xpVOgtyx7TW7pvF4DzEit76eeVZAZ-AqEkZBOGWfvCTQV2io1NxPrrzfvFwbuIr6ohtAjaT_XMcVE0NpHctzbzzFgIy3Tb0DhCcvoVXU63Msj9-XrRX0w-MjSDakQ-lmbavoo9sJzXavO97M6cjaFnFdxFKW8IwyRa5PAMBU-3sE8kYybQxJfydBED6cDjDl9PKtp02TsLo4VTAy-D_ULitmY9IcDxahqYLJTVLYnuEsZVCXydg_3CaK4ucQNvyFsOSM6nTVjQAJk_K3V5bXaUFgehfwx_kp18OEmhdqmi-_EWnz5d9In8k_zo3Hh-0zkJTH_p-GFFsKrj7CK_pz_krfBPgVwczaLetTLQoEGuVrahcrze3hp68S2oKdCSITl-usKIGLB8V4lMxXes21tdcRoPtnjJbZWbWjksLNI2B8zbERpLsIqSV8EOaWxo732vNsOhSu97NkeCoI62MnZz4Byz0LEOzcazFYsoEQuy--n9_Uzz6jHN04_mdb246QeATBNiGDarRcpKTvhkSDh440mI8Htk9lyAdIDfOr5PaHVhhIvmhGhi8Gf4Y6eY23TkDeyXZ8J_1GEc__XCDa3rt9rSiLKo6iliQDr3amtAfwrCviN9rMljYWPoD5y-7LOxMiB0A3_zkXAFYTvFkes-xSrns7Ifk-RtItDXhxcdHaynMW02_1GeLFyIRPr8m9VKkk5ukpFArqKjCXOASM75EiKS6vC3eIwDzZE7ObVMigx1BLscbcRIrzoSzr8toUfezoX4_fFJvzkFLAyvv1a5iQfG5DMg998G1vnZGc9EjywlO28k_rRTLtOOKVIGn2EL81zA1aHNilUc-i7cKPkxCc2jUCjSv4nkqM5HE5bi3XQtW2QZyHEe5s380RsqUC7mohmdFyIQydOAQZ53KXcwOsnCvQZZyr3Xh6Mi16lXeRcPPcMrN42yoMRTO0Nb6txa-ZhyxmhDr_GPU94J3qnOLmw271nD4aCvP9veKydn8klOOHEiHMp7kTWZdZBkprcsFCoUe3TUE1YiapWol4UaZwnDdAwDsKt8v4Og7Iu1NoSg4_0T1UMbe9h1gUI3Al-ev3emnpy75eK-qI1NWrtYDAvbrc0viXpV14S5PyvEBmGRHaduoD-Vhys1cnRrBm5lz0Hdj4SGI8duKOj6n6h5q2kirZhl-7E0HH44_HEX9AtSrmA0Qd7frisvfeiqEIhp_eFnnDy4B-0HdGWmJKH_8qk-5QgGl7NPAEzfJDScZvI-g3RjHuzsaAsx3M8srKDQkoAen4_GIeHKTSi1RNVcUMQmBkaAzCeuGP4Uf880W7U74gDYQf_uje7rXkXL8uTgfbpqnVra5WcFXpVbnwshrzLr-MNvjAk0G2K7uoLVCMxxiiZUQ5vjuy5b8qmXBolEC55sNvj0WVTWe2ZBc-SwscPc01YwM8YauDQN89w4jz36vGBgJVNUpWVKjR0_d-e95TdwmVal7fTM8bvZDmNLbXZdvcvv697cL8cDIDiVarD0FM4K1QZHvHXwal56tFESRW7WgoLuiNHeNuvPT6jRKCXT4qbYG7GIlkuGTO-wqLdEufkYcbokRwCOKaK6eyJt6ROkdDwqpG2p8Bt4ZcFLMfrafwLhpnvVq-0bxtbo5vWhPTZMd1KprLW6yao6hJpNJSng-uAAWykJ_jBxQAM-0sz-Vy73Kgh9zK0mgXaR5E3Rf-o1JdrJR4zDGWXbquIL2LxPnvOr9rWmLoEsgRPZAkC8bN5zUfELCmOrXeCz4KwBoIqxADwfuhUuQENaOEK-xFMScjpYwC4E2GM28OTLrTYsaqp1MVzRw1mVTIgGYfo523i0nMamQPvcsuUIBG6e_Fj4lHwm-fALKbOTnE62yhdJVOACK1t-D2nhv-sf_MDbl7mtx8_su19iAjK0-Ad4w1fX8uaHpEVdI2YxdOZ4YYPqIaNDWn-Jqyh2ZY1ldy-8IzGwcimzcH46i680xeH7uzmxfCe7y_oF779E0u-AsbmuFX074Fa2OBbUyUu9IcXS2KZIJOWjBE2QzBbQRYn1RY1flYw3bhwQZG1nDOywxgUz7719Ynzp1n7LZr8_3_Ko0tIfh2wu2-IwA60e53xJBsHDffERwX3mSVebxT0Zj23dU46SCuiaj65uwUBq69r0JfWo3NpulVJiiaArZX6e3Rlb8hI_RArw724JvtoC9trh4COI7vGaEc2g-maNOsxdZLnhA_7scQdhxyBCeSIo0RnzofjktKLMspEHFNUu9H-MHaB2M-cbXMqijhbmyXnAv_X6GjgTed7NL4IloiS1QhODFWKQRdqPw-d46aILlX4JRiHpTlxxPLnGxqnyNTzovznJ1dZo6jc0BxGEAxOY_YR6fsOyNa1DWEY_KeQb4QKWFlVfdgdIqXoIMpfXU2BTxRCggUpcHkreMV0yqysVsaUP35UODoeAGSSmRSyzqo40X5yf-oIqRvOnvbcF0PT6rCJ4qQpFwVgj8cRQITuU0_ro1iv_zQZNcMi9CdhJTz7SwYGjFlxwKReJ0k4cVnna7ptUWibly54xiJkv9eqpcp-3QAtBMI7XOhkJuCHY8bvUPUYaq3gr04nGRSCB8pViEI2ePnPQnPD9MQxy3xejv-9UGl9yfLJyMtaAmgCZ2IqkoIj8dES2vH-umL_C9vSkC9nNOCdWZ6PV7IPUVJIZHDWRkWyfBcHs1eAOzKF5wpQbTne8AFOvgOsh7HLrhdal72R99JvHz1vH1EIr8A960urRxTyssdZZfQIFx8nNOyYdPBeGIeald-y-68QyDo6s4m9CyX3E6BmFDhtbkx-_x0OV8TPbyo-IHZ0MT4pByiv8o-kE7mwqkMGBdtFV56nmogPxE4IBxurTYoZ1-tit1LGP9iq5PftKGhVO-OfL97yMcMIZ5BcPZWmM7Hl12b776BoiIyADANUfQSRzDGcMNPfDAp7k8ALebMLYquKrpdkXOHFEL6JxUqZeEGBh0tRe-opmuzLVMJ3JxjO2AABlghI4eRkXIw_lMniuW-0IO0_qzXiH_jspOENzvPdznMttBOcu8EurGBXYZgazDmY3AvFaxpznnO0dkpo6e8COc9cVGs7-0SO9y-f6zVy7MKOwaWdw6CPL4TZKQg3H8h-Z2JQsrCOoaOQpFMx599mHope9K6LfY3yxZ-H_OZ06Z0YlkrY8Eyv8HuYY0H-jOtdStia4LbfBo86Cs1vrmQNRqWa9KSrL0mTACCQkUhg0buaWkkhs7xI9zxLlHM0wyLKXatbsDc4DisDBz9fo-i2HkNwQ08HVGLnsqAPHX6I0qQDvgD_3zuixgh4CrOA9WqMzgzXmbkNHuRKx8RVpsDI2abS9_a5R_Lvb4PaddibXofDr9u3ApjZlDOF-GSx8AdHf7zxUPKvF7a-Q49IqwjN3nYcr2eF0xys5K-lS78wMihLcVqJElGhbVlCJrb7z3nX6GU7KgeyAYU5ozi3gFF7CYDA5zp-IMvWl5Tgo7-Z0UfktzgV8C5jmz9WSobJoDDYu0jR3IrY3W_ShwQe2mGDJLLfmeuh7SZAHbnA-lEicKlwW_0KDVlTSO9OUoiKC5R5_HGvBDxIad1iQmA9i56qSLDmQPhxEtYLAHobVFeKEqRi1St-gtLdl8hv4E4v1g2AM2vHhMZbBGEZEX02-cBxftyQMNF_qRFYu5DBH_5BlCbAPb8njI7wnZP8vJXPcdwkxwMxNPhn49SrU8So-d9gYd1qTXMXYY") + String(special) + sxT("Vh0tZI-WVhxffuP_jzSv_JJIzLWaumjfCG2NvY8_UdX7GDpLyRp-DrWFz-WBJFd_BbK9WgSVUTd0fEwHiKK8llwnVUAKwCWZdGZm1VGFwTLrAl4CnxySTwCPOE1T1Xs6ahxwgrc_Ws34GPfgrVlKRGtfbQ1qIEpQACd4VYj3jGq3sRodyFiebvg4j7CrbWzRWMsrP55pc86RSMLeMR0lj8tVnGaj23JQ8CcNAcnTPtVGRfmhKjHi8KvrjigSI7e1uHsbbmdns3VHEerqadO9faPRNd8snX1xfxFiau6uKI4FbA_Lc-lQtQOQMt8WAmVyc66g6jrseUmOW1OhFALOwVq9orlTBLp991FSMh2hQeVn1-xh7-EUTdr_UtQyYhApXxoqwpRZR_ehGGrfT2Kaw5ZTnPeSJlcNtLJ2icp4Yemr-zuMY6PGgfQESa4PIeAD3_jvO8H5BBPJj7g50h_VZ7xMo5hJUtYVWwRAUjzI2qcZSSSIx1QLN0dCqGzg2pqF-RAoqtDv1IIucRAKsqLkf9CrZ-N1zmwx_-nIMMycm6PjzvOc-NC83Rz3c1iNl0PaBeZyG9-283D42pFT1067TqBYRr6cKDRDaL8") + String(relations) + sxT("i_zxBMat8BMbYnkSTQyZaDRAVKzuMa-6fXITdmVxlgLbfh7urkRfegAmdKcoWd5d4w6RTxwyBJBo5wkEcvQI_OUrNYzEuT5yqvCfHGN_4KzFD63Kajjx23JRTzb8OIflAT0eNyORwdx35zMXtfUWS_V0C7jcYTiJCTBaS-GV6267QiHSlnVtA_Xb5fHfslWsbpJoOwfBBvAJLpdLbF2ovGNiRo8_3XD6gK0a25aKIEe_bR2VlniGW1WGvK19C4W8HBi-3VXYZajmDa_WtUijgeLZ80RPv668qbA4EXSAZUue0BEdjNMAC03EOxkCBcE3sXBYOB6lw5hBIChG1TsBAf2XNvSJwZr4MGrTraYNgw37SwjZaMJyUkjHuVFY2zNLouxZ3wmUD3Yan971Qn4zCuD9wkX-b884ErTvyqM4YxTfCaijKbpvPgwtJCmkPeW858c7znjPSMqG_LtfOXM16VB5k86GbKhta92kafRi3auBa6kxPFK6H_YHlMARV--03PJVQZGB2KQtR82TFuIbgOXC8LbZBtXMvUrSVsIrDalwUW4_K81VFMD4-MQ0DY-6SK2_vSFjyZHbJKvZN_Pf7EUue3qYM3-dQ2V3HfWSNYQ6Ss4WhG07W4LGlyCJBGdR2jclphS8BP7j7VAjMd5WWo9zQXLUIQY2iXIaOeb8nx4-XzHpmLBs5Ggdg_VNI-BdI5wOAlmPUBl1q0aR0BPSSi-pePXgfObxwMHFp4OrLbwpqbFeeokGqG6OPfJAqYTsT-tyK9wsH_DoQNCvQAEUlA_8RRWU84JodvtRG4ST8RG5BnelcyWbtLtYIzzWIXUVy_nR8jj5OISCqEL1ZAOYTEUQ8egrKGf7iIAntMXnnp0bMMUiGrKLmSMaf4muhHrsAw_5IiSLaLN_KBAt4QJ6oj-ifT9HMd9vMVOnb_I9pQHcfRvOFS9_g0oSmA16-K2DZkIas6ZPkKnfqOban79ataLziwxrIhYwI-COux1NK3rpWihKYtDXqjlBJY3qS9R12sk5WYcPK3SyyhZkdid1kUPPVOl5lhTKV5E1c3Rrl7UtauhZ8F8ZQ9rJQF2hDXAgXhZfYEFTo0WD36Jw-qHFpiiQsV5VAXkeWouF1rTgV736-Jn1RMbG1E7raFREOUEzQGNUqlyw1nBoQvUUM2j6-IFdh1Mffxk4-xOgpZsZpZK7ZEIidXq8YNnBQs7Ri0LK5RDIpQEOpJIVnwPeBBn7s62FkXIiE1_ZGo1sq2pr0x0HtRaaT6008CYDKadhMnrz_v1VHoDpKz4NK03FROtp1JtRM9fDSDsS3TdvxPDOvFarLZiSqcmLGQMeHcJTE6s8xXSJMiQuelvXg1T425om2_R07460BWKq4CvY8Aw7ne5ZlQgXnEaN4JkvZ90RClcmKvhRPlCNYAKa1dNnww6Dqp8MoW3EofcEIIjsHaDi1yWhG41Q9UjxFfeSfw5SoMweRb1TChCAVDQABDI2WY-B2QobG_BMYyZp_-FuwmJrbtrl3ZTBeqVUZ84ghjEbzjE96tM5rxe6qDbZpziK1ZygJ6EMRh97Avc-gNEgFaz-9GEViGf_Mo1nae0VJy3CWBpg8jU3DCWnPmOgbGyBx5Td6c7SYf7lnjptF4r8YXiIQlcHu3nNN2J1r_L2a-jBpi427EmuuGdxnQqX46tBzeHKm8-XAj_VSL-N_VNDjDiDhNkzsDLtZVqulSxyBgvogm90Arwv3ERfN3CCIpx_S6N8cvRrDYc_EZ8PuxFE9c9IR6Te9704iATA5j_68bqAlkRNjWmAPNsYkhR7gv5VficvlrzYirx5bpvCsRV6rUgVviRErS5QBzqMGWji72W2T-L0zgQxZwxrJc78ilX2JrWsDXxFZRxilxv1908wBzFGiihsraYzTPzjIpvFBn5JH5ODnxLqC78DfBRXOtNEdKEXw6fQcLzFTzkS28xaCMMe8XbJheda49dyqJDXny7pqv3TeLof_zN2P3A25mMO3Qx2GqGrhG23Zn2Y4CCYs2rYnJ72G7onP-Dxx0DlyT84VT7UWfy58dqnWEiqlrk8B1nrcjI1dIkmnV5T4Pp1n1RmIQNjWjyfhSXMNXRM20fT0q0Tuw-cYGokSKhi1YIIqqn5CRjST9nt500SlfFp4zqRBN6f4jlpZAHOlACIKzu1-kuxp1Ba0EQEuRgrhRowoTj_EKgGhtDowLbXj7cymmMhrUZgT0D0JG6BcW7FYtteDsS58nx3yauxRIgnhw") + String(PERSONA_WRITE_RULE) + sxT("6-s6SiTG8dWp_855Zi9wjD5ivn5mYQuvKW75RaI_F-LkIzqC5X_xAVLWYNQblbthKw74_1qKQsv_4bMtpRXVXm_mMh-vnqeWlQL1thneE0L_xPZbccv2rY6cAcIJf9of78Vy7FfEYCvlgLO4vfmveSZ_QYgcaOlHHWfr-4YNk4tzkkJD8SQjgERVPKcGEY-poPzCqPNw8MKV4ZH_K_0pZnW8q9Vw4aIF") + String(settingsGuideText()) + sxT("OyCm1hYyw3Q-LzwToCIQ6Yv9Ww3aQqMcuuyR9_AKVdQZ1lbni1MOthklk--sIgSFkmhjVQvaObVLh_SislzDZewSMrNiF6dO9xc3SIxzUpujqw"));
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
    const fresh = wants === "plan";
    const body = fresh ? "" : String(result || "");
    return {
        systemPrompt: BASE + (wantsDigest ? DIGEST_RULES : "") + chatTask(),
        userPrompt: JSON.stringify({
            card: block,
            settings,
            symbol: fresh ? "" : String(symbol || "").slice(0, 4000),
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
