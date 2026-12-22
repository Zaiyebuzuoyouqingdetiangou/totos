import { sxT } from "../../../textTable.js?v=0.55.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.55.0";
import { settingsGuideText } from "./assistantGuide.js?v=0.55.0";
import { SPECIAL_WORLDS } from "./worldview.js?v=0.55.0";
import { PERSONA_WRITE_RULE } from "./assistantSupplement.js?v=0.55.0";
import { NPC_COUNT_RANGE, normalizeNpcCount } from "./npcFormat.js?v=0.55.0";
import "../public/char-reference.js?v=0.55.0";
import "../public/relationship-context.js?v=0.55.0";
const { normalizeReferences } = globalThis.SuxiangReferences;
const { relationLabels } = globalThis.SuxiangRelationships;
export const ASSISTANT_LIMITS = Object.freeze({ message: 2000, result: 12000, log: 24, logItem: 2400, asked: 60 });
export const ASSISTANT_MARK = sxT("GuA1jddPj_G8TJB0OyyN8TbmzK7");
const BASE = ("" + String(ASSISTANT_MARK) + sxT("BXn0yU7CCgbnjrT_zrXcegJHP2Z-mMuEgXs5MtKVTk9eNgDKmQfpIRezHm5cPjlDaMk1D8RXGJZKy5jVqqO7Vnktcuq_VLUpKKwnWohK55a_aUZB3lyP1F_ysoBKxgEafPA4cn_Nsf0DsGg6i0wKo09n3IiVNF_dicLHmOAXWwKl-chXrT0jIO6pZVMmKcwOnfDRTbDM2RIDbfr3C--I0a0mN09bOF9zshUTZ2-umvfYnz4xxLksLBfcP1QWhwYCKXR4Lg0CPr_2Mwmw7PuAEZjuhafgE2KYNWk71G98QJQiKBvQ6ZdTp8Wt9soaOpgBWq3y0KYiU6ZE91jtU3oMX6pFkbiZk9Mr5Cvr37Z3kciPNsl5zdzH8Bzin_REuJ22cEe-3jXjC85Pu3EiUXGBZ6DeZcMy6T_heN1cGkAu93rluf7QTbDPAyAlah24h5HG4C6LPYxn91ePiJ2xkzFTAL40hHgU0zvqKs4PgXc7QHKY1RzR4O8dmpjmCikc8LhxQ2ZPChGiS3-BELaINWcNlru6RnPO-A9vF0qi_bLwz9Iba9GQ2yg7fWFGpUyb3vG6XzoECaRoCxUhavtJdq0dWqoDGVumhvxDDqRd9TWiXYVi7wQhP-jNehLiOJbnOQ8YQSuYa1eP7vU0Wwkekgr-Xa-dUcI_Q-aOLX5L7kAu-jQeNe_b8ZVF-HM3x_FofCE08F2ZJ_XvHPzBXbyPRF9dHJRKTInjQ4MyWX3Tlj35ox1pO4IkBdyYsLDb-9Y8D3aal5RH0r7VP7S6ciWLykilq4iyTZ_mJXdX8UKivNu-mHeWNu8bGUE4Cgn-fPflWZ1h36snf4SofZgXLXekM0acaUArP0GG2s7uLuvjp-My4lxdAvZ1PMUr2ZDoI30-11cxuuH3D0ugDnzC74lcd35vBTj-x5taaJSiRvy_xMPqij1ktIXSSyxCHIUZ5134_tSR9qo0a7uPCvbRkdcyzoYfRdfWEZFhhQR4hIo6JpYZUvmb1XUcr0zJsYbpfib4FBjy1hmVSt8ztHHd4ILypyhLwb5PN7-O5JKXv6StfOLUM0U5am9E8iGRxpiFGiPL6d_TU0YKbDru9sCkLD11xycnkIUNQHiclbnRUxzTjfMN5YlJ0CGXHAcz0r6FyYtEaF0zR_WNoy7pvVDYXvzDNys9Hz6_fTrtP1U43kRrHTpITAbkKa_nIXxJ7CF6yojIylF-Uk0Hcf11chP6gI725xCGUNI5SZ2USMSRHIdlYL1mLS9oF4S3oblujOQpzx8TOdlD4wK1zRzWT4ssw8GMmsJpGMSGyUBG_7MISa11wvVAEltVeQPX-uKG2e_pdsx3VI1hN1zie4bM2jYaOzADVsgB1_gislinbzzlQ2Wpnl2x75Aex-qBZqgzuMNRJs6j7lizuEEfgl6huLokdne7G8KIs7DBRgQ9lTZcAMU5wMkSoSMY4-4Y8PBRSw"));
const TARGETS = new Set(["user", "char", "npc"]);
const targetOf = (value) => (TARGETS.has(value) ? value : "");
const CHAR_NOTE = (sxT("0j_gnxJOfxfF-o1rTMK3d8Q1rd_GxVcGpOpEE8qWeBfljikv_4qlO1kt35NcJuuKBiJUUGYQt2643V-hj5hJaSdE9bY_aaFV1w6CL3lxFuFawJTWakcs194mur9dYwxAw9ZjA5QPAT1r3hA5JjaAs4xVbyXFpamzhuLLG9IYR-jy1G34E_QJAOl-V2iTQkREf67JYV9ptPjLUuFkXyQDXDUpWsoRmG7KG-g9eHiDVuJf9JaOwXSxUX983lnredvZGG2akkN4kMEmUk1-XmW8iA7tdlrmKNUhWkoJvtU7RDe1-XCGcPGjZchsdpToJwPkXFn0cEffdH7aD7wOz8ovSpODsYx4u6tvc9YHkq12-rwmyn62TodISDaGpRy8V3Z5HE_aQalf_90okh3j3aNB455n017I-vA8KKI9IbAC8GHRHgp9Aev"));
const NPC_NOTE = (sxT("9fGVqRUuWUr2gZeyrojBneE4q4ECCr74WziRgjUgAVYFQojdl4L3HYnfXLmIE-l5p2ntLaIkX_KAUcy-FHfnbFtuiimH2YzktEe88nz4xennOsBPpXubigJCm8STD4AVUXhSLvcYofuih655XxQP3HD4nshyz096FBnOuFCpZwkChqBorM036JHu46-LbDQFyn-J24EIoO4Tv2Q_0gFmGAXXN6Z9RPqUZN_srDUlxRGou4O7uh7opSK0zUDRN2mJAt8y85Lsq-jNTQs4OO6ixil-m9IoWZcpgFBtv8biIwhuBfTy7a5dkpytOnLRwM_IqAXvOy"));
function forTarget(text, target) {
    if (target !== "char")
        return text;
    return text.replaceAll(sxT("na9C1hqZBCUl7IIcRlcmO4"), sxT("p3v_GBE4E_gGHe0-hIsAmCbKWQoiRp-ge4Gh-oNbanbslXQmFGv")).replaceAll(sxT("EY4rfMyzwyGVEiXJbPJ2T_Xk"), sxT("EY4rfWGzL4G1EiXJbPJ2T_Xk"))
        .replace(new RegExp(sxT("3d2FNttOICtSo1S6Xq6QVBnyH6sAWbSTvPyCddBL0otExpJL"), "g"), sxT("1VeBnS257TQ")).replace(/ ?\{\{user\}\} ?/g, sxT("1VeBnS257TQ"));
}
const targetNote = (target) => (target === "char" ? CHAR_NOTE : target === "npc" ? NPC_NOTE : "");
const DIGEST_RULES = (sxT("vylgFxdS7ZoPLW1370v35fC8IDTdCCGcoJ_e_tpvgSJKYAAdppyfyWAsfPAP2Pl-VVIiw-vGtQBneH5lJ1SEiW-eJdc32aQfKPkDpgHLp0Dn7PcyGZIRzhKBx7jB3vlC1SlOl9fgHxAKFZADrnLJtA2_qeFouyN82FUsgg69r8jKmhr41eVGXFeSlj-R-l1dA3TheFls9NRhK9IztSnUeaz4hOK9pjBrw2zuUBseZkkTe5W7ZCWiR1AKgBWTV_TJhtb1RPdRBI4Uh9YZMUxSzvq2tIlJ08D_FfJHsUf3u8BlMBSkGXDEjJamNL3_9ohfvoZJldEXuoaYeh4jReXbeilWMiyaxkUoKlg38Jyb1594o6VmxJJzcVt1ABPq09wPSvQLM2Pa1-ic-8dXONQLseZD-vC6XxwuvX7PVSYpZ7cvMXI0U1SDSFUNM9AclHQXjFV7JorysrvbS1aRDTCybep9MsHth4ZV809LwDabkslZSyUV8jagCctysB2ESF3IsuSRMPeGwurD8RWdn9FgLrgb2hi0UNyRvg8nzCbDUMIta53TZNEhLXKRmvFhCQkYr2-cpvba5KeFmtv-TkQQ-mn83iKCEAgVwgwG9yvQeCf_kGj82BwD7TqbqOU8HiAF0Hd7UXhyZSr2l0JyWSRgpoL6hjQtZxgafmAc6wss35aedBiB4wr-ylZQDutDpjXD7hVHQrbhlqpv2s13Mir-CbraIH2g2mIrU_JEmBQo9QLDzHkJ45cEy7DB3Ih0ZYa0snBW6zmhDuBXwOW8CPuPI-s0tiHnKi4-OhVTtU_1Tn5z5SLo1lLL8Da0RszsppfiB5DDGYZyLCKcJn9CaaYWMQH8BX43T4"));
const QUESTION_RULES = (sxT("rPmkFwrL9lbhvCZTgz7wiz6WJVicX8zut5IAvAjjjDFFKf3iTNTL5cYQhlqyI1QQvy1LLRlixqC3OLAgXQxv25qec5kBm8jroIeADD82Q_702d4B1P1JnKwl5oKD6wLyu8FnxFcWw3AnV11TQVuJzBYZk1YPnTrf-NtKVpKPmYz9yzmDlHFs5a2_Zf8I2p28CqexPJR9xc1sH3iQsDBEKrn_j2vhpyqJ18ciC5yVY0QhUkc04o8S735IYR8btvAqyyZZK7xY5H_hE4c7oDp4TBFgLHzftxncciLbQjXnBhbw-18MhCBmZtQYs969PeqaC5vvW-CYH2Zt8maK219grwxWPR_BtV3UKarTRTWNCTgZppp0CUVqAWqoFEg_mzdutfuA8aHGTfb2mJ-SZwGumYeNkPylP-GpEfDOoHZu9GnZDR2lrjwBQwO0OF8quC1jfwtTpBZCaUuFqR-nxOASqhx03fNYthxJsNmy3dtMjJa525QNPz49PjbO7BR11ChlXHS8zW4jnIdB0WvhJ-hmgqmn_QKoxZQk4tUPUamxOAOfBEkR2ACKtGOeVqg2ibeM-1poTGZ1fhl4K_32-A_Ht7PrVH9YgcBK5rSXBx6RW2mxPagMD9lQgdXongq-Sc9fih-Tb21eetjQGBYuJNX4bt1tIZdi3eXD0AlOnWAK6I-bmK7U7330aqD9V8OoAemuO5P49orgdyfrx-0wk5xcxyK1"));
const QUIZ_TASK = (sxT("CxYvQdSo_MWohZc1fZGMrLub2nYFsDQ8ICosgYL2srrNNaazyxBtxHKc8PpXR3whvetEEkFizrR0ehp_NROlKEn5rF5FSSBYFqosFLUKiDAxTXNI1zoKp31pB6cIBiISxCjhnNcQ09nfdKuq-uqqLv2OZlIJY3rPeMO7K55H1DDJoTuAkHLsBk4IaewUiPM-Bp4WMihk6uTU9cIhbuzwylQ_Bo-EsglikBBPblhul5oM89VnT9MF6OEk-jQ0LQQIrpOrdA2ft05cEqcVa-tjkktU_Ez6BePlT32z5ziiHrmX42MJKzwEmWvHAVjVdYdgpM3iX2NfLLckxi9plVPO5qtoJZtk1s_W6Si0LdmwiZu8C0e4ZxH8O-AJ3koPtHGFfuWZ8LVf1F0xFXiZOVGVU9HCR_tH3beAK0-bgMtvt2FH1Om1vJbxNmtvO3Q73h1f4bPK2qJ4d-BNaxKEOpMMFbjNXYyt8BUEON38IFg-Fwj3hHxmo_uwQzqkLq1pHBFRVrEyYRz9a-NHeuoM46LtA4oWOOP4t3OBqImzjEZRI7dgEQgtxNVdvmZForgyQ1PHm7dVNdjpmHXdKo4tJlc8u9bJd1qnuxWINR04-xG8JzI9D8LdlVg7sbA_CeD-JYCMOQK-BExK7VLvoKddReg1Y_zEfauV8SFowZIgkXS3i6_xydP3T4cf4-UONMar63vQEG_gGvXllhbA-7HQcyN9Q7zHAQM_zJgQeoef3MO6KerT0Y3YESDVGtbLJ1RNfQ-kw6UUR8RwGIlXTWrI0yqNaN4y9cyUAF6lYp6yZK8OJXPwvUwoTzFDJY4MSCfM9mi0VfwE2kpydkZ1MMmNpMCEFXSrXvb74ZEgt_QFhy1z9nLfiQIcn-_OuaQot_qCuEDKTHAzQGVvLdB8-uGlBDAa2UiMSI_6RQz1dX2Zsp3j_J0z4Zmwr4NQqyJJ7Y0aNRNNJmo-YMG5bMRv8UpgPRo4raMDTTAln5fOSPiQ51GqMxAYR-TUqO1RmtHyivfViN8tU1X5UgE2webB2Tv3Lg7EXC2RJ2FoK6U6HtiMnQ4amTfA_fgZQzq381NjrwgHThvAp6wH1Pb4XkIQFgHA77JHKviJNmjuLMlpidvuZFAyMYh6-DLceVQWF6BrYADHEkiag2DlYHdmRNvHwM4AvK0hi4RwcCBIytLZrSFr1S7bIKCOL_Y-7B-vTedAgCFdW9_zEHTwKf_uYLIQ-9oP1OPQA4TdvRCbNpuzBatipCdt2E_hqOmNWXywqwoUwAqQePpYLx5dRr_Yh1XHwUVy6_Uco2IRJ5pBTFENQ0PAozZWQNnxuhDfTxn5AL2QIer7baVmg5CeHDnlLEAlvEUIXhCmgq4mAdEW087Nxh94-HPnCCFeykDvTM8PPFguA3E9TQEFqzO6fAJzsBJ7B6_DdkVM5BTlU_0rBNJfT5WO0K2CDXFYG_-1De31X8inOHSD3-kegLW7XFFmRL0WMUqwh-RRA19AkIMoQgXOUyqLVsvyw9I9knA7pfiARzTZBM9FruCYTuB8oLo4gsyR3l2M_pNz4Yxi9IXfZdd5cQiZ_LtISMi7vErG7cBKWAdQ0ekX_DrsAaXQwHICsnj4x83kRgIFDYTFG7J0iQMvza6OGalFJrMFVohyxo3owzI5fJfOKZ-7jKa") + String(QUESTION_RULES) + sxT("C-SORDjCXepEKCc2CJzxpZx3yE9aZofIcAM3o2JAckpgKS7fPEnS0dOcKx9JfaSIXUysV_2jeFiSsSEcVpNh1zI2QmWnhVV6XvcaeCB8BrecGcEDFN0tKcbtEfbwIitRUY4xde7Bi86jgjvw_aAcNoVeZEVgbtH2xdVWAlpv4njf4oQoaVxynt8Y_ut3GxcDGiciTPQ_rAj8Tn0bbtqsQ_Xh_2rffn_dD_4NWx3-JUo9vNtGVcruoZT2OeO40r9eSNbU0tzU1tnhwSry1MvbesIH11U40OF3tUZfLLlx_erusZd_MjZmITJmoAPXK3K6M-jN7NLjY0ut0CtQziLF7XKszArgURkns7acnrdo-xxJzJePdA2DY4DkfIPGaEGGzNAbHBzCw0M8pRVDxBMIdV_Ipz0ZIHTQflGooUf5HKpcnzk5Wz_u4iIOYBmqV0Z4QDfQSXTlAp38ZhJlqVwuLn--9UBHTYPMlnr6lZ6UeRcwp972eZgknGnoO5ec1xdf59HPI48sPp1wV-ajPD-rKIz1k2rMtBWTOdwG3bMgH9GozO1whaRfz7gXjHVEl5dGu_qpsOE8Drq9PWCeTLcoKgv_dbqHejlnhHXCMSuzpraK-QbcAjV7q6uxAnT-beNP4__ibHiz4kzGGwHLXmJq9IrNGkq7KLLiR8eqBJVyBimT_s0Iuga65hovENj34VNoZOOa3o1BKWgWDlwIoPMK5XQU1ukxKOmGs_4R86Zj3rNWaXZDXweBnSezBLh9gN1rhXFkdLz7zgaEn5XBjhGi1XdAkujP5vmxZAOmWuJz_xB-_wPrC0DvRa9QYoxCSUEFv1RzZ5FVAmYAllEmIVjokf7sLl2O1malM3E7OCgY"));
const SWAP_TASK = (sxT("B-ErTY4P7ICm--QIkkWwbE3LJLdsk_t8af2odCjKzN3kejPOQ7iCBVOYx6JTWtb-3KEAPFSFq4d9M6zgIleZtcWscdS6aVcJQ8Pbf9Rw4ovJq9Ur0OWx9919QjqIjbQR4g__9znUtGTyO2SR6N6wbXx6xIoE7daxV7WvWAdHgXLfAyYBx49jkSzdkiygkARgz99uBpAdFxBhEAk92zMaaLacyjI1J7udZwLXjQKP-hpbYGG0u3DxHWM94YwtIfAz") + String(QUESTION_RULES) + sxT("nptK4hFw13CvT6sYWB9vA_pHk28Lj1doKNp7kkNk-3zdETltUAQWb48skEfxKKTGE3BWZydRMfRhKGTbv2dNUv711yzgMnfn7RQHJnrlOmT8GAFhEGV1rIYxpQ5JtRhR9zR1gWmoc0TQghbvU9edWrC_XFPQGiboD3OUdhynQfI1YDWKn5BGC01ihEgPadv82yaNYlj6JW4vStSF30UeyegwiRgYxR82qz0FnrYJ90y"));
function chatTask(target = "") {
    const special = Object.entries(SPECIAL_WORLDS).filter(([, spec]) => spec.roles.length)
        .map(([type, spec]) => ("" + String(type) + sxT("T67") + String(spec.label) + sxT("zTpD1LwzZe2LRDI-IXMMWy") + String(spec.roles.map(([key, label]) => `${key}=${label}`).join(sxT("4qk"))) + sxT("tWSsd18z5i2wRV4-KxML7I") + String(spec.traitLabel))).join(sxT("4Kk"));
    const relations = Object.entries(relationLabels).filter(([key]) => key !== "custom").map(([key, label]) => `${key}=${label}`).join(sxT("4qk"));
    return (sxT("sX426K9SFwV1vRsDPeZ9Ix_0FclbJ0yrZPPXC-HxYsGtM6WBu_7MerM_R74DMhwARRFchhVi7glE296mcMs76-patxlsv7ZLajihSK4E93koM_TNE90o4JSUzaqktSDqe1mqc8tdXsp54ByPpfrezB0kSn7vi51MtdTnp7JZ-2LQZuWyViBRTxHyFNImfg20N4dpgCGjj8sft_W20Ti2La5R-OPn_qVFSGJmLMFBGAEYlPridLOlWXh1JSt9PIi0Flv1cGQXFW9KzkKpZZjSz6k5I5wHZrg2OzyQCkkkme4mLbpkz6jQkHIGUXiJXgOjwN5SHn2eICORR5EDYFeAyYA8DNCrTMHMU5WwQ1MQho59p04vqbwSp5zPUK-tQpevh2GIAFtEb34GLK08gF3B5CEU4K11QwWH70VNmGxNebL-KrISV2KAoihYjJpAkpIOM1LO7Bgzxtf4YRYmwbmdcgiM67-cjkqGCkDAgo73PC714g-DYarP-562rtChPMZ8zyKYNBUQ-QOE8BWMTKZtZcj7vr5jREmcVd8G6T27NJn9ceMrNJ6xR5_6Ms3itRdnXMGyrH4uH2wwHPibqA3WkmWvDhI2RD88iYrKvhAJQ3P1iidZN8KWhAfk2JQWFkhQLJQ7oi_JPq7GYeQnvFotUGPC9R3LPKb_BIspp0PPKQ1w4NsvzAOmaz295MITAV6cNKCH9kRY1PnW-9KgvZ87edduKWNOG-DLrBQnyeyY4BedFW8UDAwK0CDaiopH4xQ9XP1hSldw64zmjNqc8lVzDZMjO4zIn2G1Akj77uq1BYooN4SdWDq6ynZczLPRJMJcYnsn0lJC7kJLiVtZSyRvV-86V4BQm468ztkKRtRdktag5tjlfSfMu3Q0o30zRfBANytAW6vjfH9X-okj-uok_pD0fESI2-4-6KmGyRTyDpzviwwaHU-A_WMcMAEyTaVqAzbdI32fxMYpUu98_Qo-R41bQvagFObwozoU3k2hviNZ_c0Ui968nJqbulTUJMoeY2XVtQ-KEGqlLQRtWO5oP5Dq1wRqfzglJNWxzCO7me4_LLumf4J_tBmfi3N0CHtSgpLEvsMQfcEg8aK_eTex8LwlJAgjJ8mzFPowZIIY94JG1nMv6VdjV2nFAU_6Q4") + String(target ? sxT("1KFxo8j_DrZbLUKnv1fBY_kyMoHqRjHyxoGwgl7TbeiHUV6ILGtXXZDmuR07MR50EiXjHrKrwi-_pbDO7C65dcs-f3dSPTacfN07Zucn0-wgd_pp31I1S1UiUj1WvYx0DCdK7yDxmGF_-kDFGzrkAIM9ftZHCIK040GIeOHd1ktYY1soQeF0_-aD4-CoyV4IMJpxSRBntj1b14uv4tMpvk6ohCphdUELhgx0C_L5hI0Ui9JdzPlxuhr7lEaMvMAaSJjBgVKLU9E4MDCy-Mmzjo5kUHq3eigU") : "") + sxT("WpSrjSl-6wsPGcLN4D86V3FXJPFTvT61RVjXR-seGRmaMJVo5--KyIHCN4cY5fvQrYlSyZ6NkFk59-pyuS0T5gcmHCZC0_0phAN2bp2mYjSgKOG-j8LdKLIf3IYuglIn7CrgZ_wqlgYVJbyy_pbnWwLqA9tAwv3iYHmWFPj2ozKq6bPq5uySE-Co8HuNCrnzmCoGG-_Fa4IO0zXqJv9tL8BCD4Qjs1rgb7lS3JYDJzJ1jk4lzJ_7ZMUTcaf1Zf7coVDTgVgKCYARqlEeShmk1JUPRWN-s1i5Irw2h2HVkNWdMP-snwHPausFDf1Jiikfcf1SyWlKtHJsJZtRGeBlbdvfrDW1tGepC-ILL8Iw2J0UnyHNGZwExs_OhgIneE9AZAYwquDu_n-U1MJsAIq2csgpebgdo-9LoH7Nhw4sHGfXsuGbXC8iKpJiDJpZpKbPzZ0xDjKGCdZP9tZAYbrcxZdD00sxUGvkPI4GbezwOp1g_LmTcT-02cfHWcrq0bG8FbDfPI9bVNkhYL5sYfGqChi-rj2FdMSjbAaiDXyECoMRzlMXEInoF6NdiLclxEY5cUpWgnYgqwPm2rOE6J3-65feuuslvCvk40CwbfPLTze8NXc7FTqtjAEgldUNiN_qoCz7hPJNlMJaMmmRYRz-aEzXTWpeeBi4JuQANPN5dfYpiKXJ8iefrXNJRChbMPCWTZTuOghBYkNtfz_UuFiZRe-NORT5ax6DhP7VI_G7GaLP-HSXXOPIWvETDDby21jpfHMQcjfRJDSm-leYLquPZWxJJLfMXlQzM2nBgcP2INh9QYzDTRI8aQVTXFydPiPqRo5-AIIJrr2YM8lUPWrwxOEWTc4K1-5MEhuJOelbdxf8jzF9HBvjYFwhWvI7DSN_EFS4yiW_bahev7DA15ClIJVsfdpISfPMeeybyUZptrPHRVIMroxgl8pbcZechXAHu72XSVcTSJoTbIwH0w6ADq2MyEPWG06i7tgeQZNZfjcVhs5OlgZPI1UgsjGaqKtvKtqXSBdnNfy-OKobU-NXNLRCD48TKA9v55w1JPbKe-pJfFd4S59hsmxFFCiRjO0sM2y8LJwJDKMp5v_sHF2uviRMKkptomtB_jBiu46B5NejHz2ViWLbu2TRwo7WGn8lvS49-kv815vPPWgQtKP2gADSzEYlm6Et3QFyRTsA0EKXAYAMUIIPpK_jMfHhvrZqb0H1ye4Qk7amRYjUdmMpQDXhLAbRNLIozFtmtkl2BZJDmxKMjq0NB87Eq9nFs5vJagDt3stiCURYZbxzLazpKjjgvE8Fi7N1Ex80_H3cHx4i7hQN2aygNlHntpH8nwYCb9lAgEbxQPPXkoppRFlxmxwl2HschGbIRN_Z2h8Y5jwtaBwJkVhaIuHxhpE_V3wGVLGT2sVHtd8S1kjHW7mMCWqx2QPjkS6Sgs-0g8bLD3lmMELX9dd7MevMxEmIS2OXRp7SflsprMmyEd7lzagQlENtBTbKoW9-hoPfry4UfhPbKqEg6ZBwOxW5pNN087kdgMbMh3_2BH5AV0A0r22_w6dwJTLA4gGx5XKOFNmP24uHMzVS4cnDrR6fWNNVur7I7P5yyubVEuAGMsslOcfeYFcVUrJLu4jTBAhUHUWdMOBbI3FZGHwdUzn8LDSEZI_8J_ZtdBiMad2DcB7qqmDmmBvTxpIZQ6sWJ9A_QU2Qly8FGCnETgk1QdUb8ZembfkyDn2ghxwDokCcnxV_1sgjhoRAgL2O6IHqWxtyElFCLeq7VdSP2DWK5ytsEl26wvd5PKyK325noDgQ3so9ePUfEvfncYUsnFILyGCAw5lnoCgGqJWnbYAVgk1o86u_eeJJnOSKAMpR76uqKCDNTZVjBcLNxcxnGefPaUjH3ms4hDwyBGDuYuo1Zn7acrb2d7WZugdfBch0x_WhyLFy-speNostUClXaKHZlvs_DU2Fr84qFW2cLT2OYHW52ZqPqiymUpfXSwe5tGCMuKRpGm9ydAFe2s26JDHTR8HZj-PIYtDRtluuS0XajWVe-uXbIlN8bflnbc91Vu_1a5yQmjkC-RFsZdVFUBUVuzppobbPWK4tM4e1jOccmVuDN1FcY8n5--6J2IlhRuQEidtQ3h2m6Z3QXjaxi_op4vNuWdWgw4wvHZ9QVyI3-6V05Xr3FGKKGXkGNnRaOOtB7peFBAX_vJrJn9UJa4mBlId7YivV4GVRcBs1jwynPfRfxX3f4WIsg01KYhmSgJ6MqVSOSDvIWYh9PJGbtg7pAoyjGptRtgA01CReR2cS9oxjHH_EiYInabS0P5jDWi0QhlffRGWAuGfQUZ7B06wTRznAb0DHVwgfcGliBN1X0m9nX1oJ9dD2B6-2WvwPoiJy1Sql1kduLUwY_tuDAy7SGymUeBX-Y57uGxx47-1hrbkKyloHQXYx9FwIg3fO8K0lXnZFCznPFitnCiMAUzB5SeyGbqS4MFNrLoUo1mo3nwBA5fw3m8q67ouZB222ctgWSKX4njBJGG4zN3fIIIjzNNPQAFBMrPkt6V1lz0GFWQAw58TVpo_9CVrgs_MvYK_JmS_JgOjQ5bA3uHwSHhLZ5uwbUkpeWdxhSfgHv8-5LNYmjJ9C_aXlTTEyhEpfNehgLzEghXNPYA9ibYsP-UHkzswytZgAI7XEgQnkx-fFCtWGyL7RauNihQVIXbneNZs-6WjTegz-t2JwZ2JpRIrRxs0uxnRiCzQu5NYUv02s7ejdR8nCNE7-3aghx9EcSK6vSmjwZ5ZC5GOPO2AOHbosKb3WliUzGQTsopo2wzvjsdS2yjQDrOhG5GLe7mvG9GSfZvGqZDLQ-oTobPBS46WMl0zmzBK8CzRke3NwG8yKaqUFosZHOHG2Y_duPGPoeWkJeXTwA-PvEEzhiN7VSRHOKxlpdh8EBglX-RVuB24Y3QJfVpqu21zrQXbfNCsuP7GuY2HOnm_Z8J418fbNaw6QCQuDSfha3ta8uwWpsOZYPHufroKMxwIJhzA6UmdkaR4INUcR1cSPQS7dLFCwrX61a8_sF3l2FDptm8QMf16pazUzOj9k0PUrTj3WBpYpY1rARL22S1kAbfmYoMOA9sfn_YXNw8cZcD_m1hw9N5te0QneaJcZ8qonFhMKGyWhohmE6vt-_-WxnwNrSuxI7Bq608lSXVnxyynOq8zIoiL1yU9uol1zH-I5Js47ngRJsgDmptVo5WNxqGg80Nv679ZYpMJdF-_tCL-13Dq3PDEZ70SmzShtp791yCzCXqvHo6aZZggIIxMLzibQM6Lni2i35pzv4C7dheH0sUHuztSxC-9yLnTC8ItlHudJ6-mLkbvVEihMYIpaD2foztzw36p3gV4") + String(special) + sxT("Vh0tZI-WVhxffuP_jzSv_JJIzLWaumjfCG2NvY8_UdX7GDpLyRp-DrWFz-WBJFd_BbK9WgSVUTd0fEwHiKK8llwnVUAKwCWZdGZm1VGFwTLrAl4CnxySTwCPOE1T1Xs6ahxwgrc_Ws34GPfgrVlKRGtfbQ1qIEpQACd4VYj3jGq3sRodyFiebvg4j7CrbWzRWMsrP55pc86RSMLeMR0lj8tVnGaj23JQ8CcNAcnTPtVGRfmhKjHi8KvrjigSI7e1uHsbbmdns3VHEerqadO9faPRNd8snX1xfxFiau6uKI4FbA_Lc-lQtQOQMt8WAmVyc66g6jrseUmOW1OhFALOwVq9orlTBLp991FSMh2hQeVn1-xh7-EUTdr_UtQyYhApXxoqwpRZR_ehGGrfT2Kaw5ZTnPeSJlcNtLJ2icp4Yemr-zuMY6PGgfQESa4PIeAD3_jvO8H5BBPJj7g50h_VZ7xMo5hJUtYVWwRAUjzI2qcZSSSIx1QLN0dCqGzg2pqF-RAoqtDv1IIucRAKsqLkf9CrZ-N1zmwx_-nIMMycm6PjzvOc-NC83Rz3c1iNl0PaBeZyG9-283D42pFT1067TqBYRr6cKDRDaL8") + String(relations) + sxT("T5KBk4YFYLQRi0yYM59mEforir7F6NQA6_i_V-vCpuTazqT9veiwe8r8RmJYDHTeX9VjyzWiOEaBPbPzboUHUcy6cibhaJPOR5wD7BrLI6M6OEWlDONxIz7VI8uFcjWKO9v") + String(target ? (sxT("T9jz9AJF7q5J16TsRUIxHUaBHWBkcBAKj3qA2BuvPcOvh35LrT0vBPM614lqzxbWdY_S3j7C4mcDIfMNjkiGdW5OmmFCrJXo05Dfuic9mzM_kn2WT7xXpsp4lbb7BZPiZ8qHwHB4K0a6CGFnsxUaCTGXqHZ5o1Dx9pou12cjBLn5gd3-67EkUD-xchbnS84aKsuWgr8US6VznP4WUoWhrF4W") + String(NPC_COUNT_RANGE.min) + sxT("lE7") + String(NPC_COUNT_RANGE.max) + sxT("f-LrbXStkNPhOj6h7EqP3Qsa5ubS7-JZbsKqFGiItp68ORpHruWMmsdN3RuMnhlX9uuX3xtmHnWghnuLaaDc9WvDdKs0LWb7lQub8gviVuXVtRoROnGEOmUndy0pN4aiWt7CI7mlHyGJSFFJERW5e9AQ")) : "") + sxT("qii18Us2eVLwYUEiJlGmfZmuI0ryZnv4szjkTAIE7NKqfp8bKzEHPN3xqcMGkFfAURCx02FIwJVwRiTC-5xX5kEGbrPYCjv7RG3N7wgMo3ljhcgCNngrb1pD7uLHWx8jsvyI-ZB0x2fJp4BO4GozJUUN3B7R-StEmSW-A64YudcgersVLiCwYpowyfxsrRlroESUzuV6vAOTidP4t0SxH0bDayJZ5k9Geqas9XOWsA56baUCWwctlM3RPkcCkHhVWWNWThjN-AA1tpQENX4BGYi6xL36c7Keq6W76q_dsE2EHKWpt8L7sOWMkmIkJhWHkFkhx0P1JM1SdHtrEPXmiDOZLccQF_wOAVcw0jyOdlaFO5gnWtPza1JXtPsbcD4a0LV7_-jWVmtPpgjk0b7IzTF3PXEjBloKbvgY1jBWScM6ePc7oJVGW8xxaV8XhwJfZ7I4hLkJo2Qn-8FnHX-A0Jpv5ODKU_y_g_r27v_NTjaa_vyjGbpMvd_QXeBe0-2VcKIZXWYtYioFA88a63pp02cPXKT7NHTeb4iYG2QnC_sEbJUUPq0Ath3HyR9dv8IkwVZXNeWlZPDaPd6Z3KPkZRwqtJtLdvBpUtr4C9-tSGK3oxa_ocNvBSTr7emesNdZbWndCy-9db4olETxqt3s-HdReubXUD_YmWSbYOwvGe9W2WkRqiigK2zIy4G3NAS7KqX6NIY0JGt3JI4v9xmwGzABACuuTYskvHmwPmQvDaaK-w11-icIN2dDPBQCgz0y4v6p57eG-mbCBPhf2KIjzOKKkLsfDsHjNoNTCYtosJ5VjdQUCroQMyx9BzuDEsKDgxVTwpfiDrjJHB5cm3xOcvR4J_AmYJCNAp6aMo3ERfd0HVjJ52AyeajlK2hhf8bK16iPDus3_pn2IXKkF8ZcURBkhgSGxjmZr1GAeqvuK1FMDfd9OOHjC7ydLTbZbhqKN3sPccx4rBpfhrJRU-ERGTbnkqH7ELGvXLzTS5Qt8Z7shnfeFsNOUtWWIY_31pIyXYZZNiRYb3a_HddP-Yg8nOBWe2we3oGfE9ZvTDnYdml9WGbEhy1j2gGB6AoaXxLrMnFoaD-pFxfbsH8IvK1fBUGro3uQNYh1ZU6X3M0Pvkgp9niyBYZPcnmD7usf6LQQacFi43G4HRA9M6nkVwcOkVVENi24Ei0N8vsIomAwQzANVxuHx6v0u_Gq9arX1C-Yh2n7HnlmldVMWfaDH8gcyqZVl7zvIr1fVBq0Dhj3-VkgxI8bydLIGdfQUiEm-K3HyNljOYf8JP7p2z4U-JQjUz8JyZRXuda2_odrkEm0LOF8VddWbKltjp84zhdBdG4hSRSmocqPpNcFKqcGhFhx0iogITKYiF1Hm43f95OqvMRjzpuvOyC-H8630wfmNHv-OvUBaHcwuu60MVzptLTc4-4oeUErRg3jvSYcaqvVGAt9qiwuws_DqK2Yl_hqXMtZdAgN3eWfbJqonqETPmoktpVAc65ym7Qpp_sz2G6b6JuRinIWgyK1C7ydKYICdpPXbj7bPSafKn0vUV6gnNKJu4MZQrLUHHOEQopljeVFueNnd_iM7H0uiqLBZxllzvS9-WSMvuPi9_jqsa4yMjIqz3kvGyX6WiBBHBkCTGfC_xlQeY5tX5V1yY0deZmiwAm8Jhf7Tdy6oUuvoaN0rgTLUOpUv2CeFhabcuxez0HDhcyAAQfdXKg8oBhlcBs4szH9nW5J690tTHbevgnM1HMv6EKQQCc2j2jaNdrwFniavfZ1KQ6n7gOCEVlBMKNf6w7moT2uOevsqiM7Fd15w3AgAjGk8v7SxfGbmWttVy-rye1QA98NQoRMFNDLI1zU19-iuAnhP9yO_ynxyFNMQ6VPL6oxCnc7nYkca-xMUl3PoSVrs_ZQeAjXC8cebfMpLojBI4iTnMEF0NHI-98vEoQeIWUSLxFQlQ0ObMI1KiPyY-HG8TRw3s8MByqzDx_XnjvNgIjIL8Cvr1ohLVjjqBrUUA1ikklJVfFlPvHUXOV3IGt8BJtAtALCBI") + String(target ? sxT("rTUEfxF8D5g5P8EbXdxmeefPHN5XjBXZmHm5kRRMYFn7W2_8P83_R3LA83R6uRmmRvxRJGva_6d1D1hYuGvULzbN8ttILjFzbC7_ytlOzZW_hwc4XaQmth35ck6uVVQYvxq66hrxby5USd6fFacVz1LSoWSA8NSqXl1IoCyxyGUZGT_LfkCjdVPJLobC4E9nAfdmfPgXLmutTXrDeo8bTyI0AEob4-oZTFzS5HJthzZKpx5WzQM5Q4fs56LHZajmfbHjPStHnlh1t4") : "") + sxT("eQgY3KTUOWJx4jk9rQDbz8R-tH8wbp4RY1Ml5p1Bsm2pAYgEeWgYS67A6jVLH9zvZ06wbJAO2ZgnUmnEa5Hvcw") + String(PERSONA_WRITE_RULE) + sxT("6-s6SiTG8dWp_855Zi9wjD5ivn5mYQuvKW75RaI_F-LkIzqC5X_xAVLWYNQblbthKw74_1qKQsv_4bMtpRXVXm_mMh-vnqeWlQL1thneE0L_xPZbccv2rY6cAcIJf9of78Vy7FfEYCvlgLO4vfmveSZ_QYgcaOlHHWfr-4YNk4tzkkJD8SQjgERVPKcGEY-poPzCqPNw8MKV4ZH_K_0pZnW8q9Vw4aIF") + String(settingsGuideText()) + sxT("OyCm1hYyw3Q-LzwToCIQ6Yv9Ww3aQqMcuuyR9_AKVdQZ1lbni1MOthklk--sIgSFkmhjVQvaObVLh_SislzDZewSMrNiF6dO9xc3SIxzUpujqw"));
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
export function buildQuizRequest({ references, settings = {}, asked = [], target = "" }) {
    const { block } = cardBlock({ references });
    if (!block)
        throw new Error(sxT("8nVE476Z5dL0MKl2LHDLSVHlhh449Q_U4YMk_97cZeCMeuAImePc2Bo8XQiZL3Ui"));
    const to = targetOf(target);
    if (to === "npc")
        throw new Error(sxT("273yU49dBzVaFlGxRyJohgAfCf2D3lBWL1ksxFpOIYKFzhttQNIZYx6hULCvJOOGmKw"));
    return {
        systemPrompt: BASE + targetNote(to) + DIGEST_RULES + forTarget(QUIZ_TASK, to),
        userPrompt: JSON.stringify({ settings, asked: asked.slice(-ASSISTANT_LIMITS.asked), card: block }),
        maxOutputTokens: 16000
    };
}
export function buildSwapRequest({ digest, settings = {}, quiz = [], replace, target = "" }) {
    if (!digest || !String(replace || "").trim())
        throw new Error(sxT("gYVZVNFuuuNhpQqJciXZO4"));
    const to = targetOf(target);
    return {
        systemPrompt: BASE + targetNote(to) + forTarget(SWAP_TASK, to),
        userPrompt: JSON.stringify({ settings, card: { digest }, quiz, replace: String(replace) }),
        maxOutputTokens: 3000
    };
}
export function buildChatRequest({ card, settings = {}, symbol = "", relations = [], result = "", handsOff = false, log = [], user, wants = "", target = "", count = 0 }) {
    const said = checkUserText(user, sxT("uXtFSGRc"), wants === "plan" ? ASSISTANT_LIMITS.message * 3 : ASSISTANT_LIMITS.message);
    if (!said)
        throw new Error(sxT("1ERItq5KH0BIzpNXhmG"));
    const { block, wantsDigest } = cardBlock(card);
    const fresh = wants === "plan";
    const body = fresh ? "" : String(result || "");
    const to = targetOf(target);
    return {
        systemPrompt: BASE + targetNote(to) + (wantsDigest ? DIGEST_RULES : "") + forTarget(chatTask(to), to),
        userPrompt: JSON.stringify({
            card: block,
            settings,
            ...(to ? { target: { now: to, ...(to === "npc" ? { count: normalizeNpcCount(count) } : {}) } } : {}),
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
