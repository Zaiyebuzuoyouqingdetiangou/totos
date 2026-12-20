import { sxT } from "../../../textTable.js?v=0.52.1";
import { readReply, CUT_REPLY } from "./assistantParse.js?v=0.52.1";
import { SUPPLEMENT_LIMITS, CARD_NOTE, PERSONA_WRITE_RULE, cleanCard, cleanEdit, apart } from "./assistantSupplement.js?v=0.52.1";
export const TOOL_NAMES = Object.freeze({ conflict: sxT("VEUSSzod"), wardrobe: sxT("6ljkMR6aD5f"), dice: sxT("8kLZWvSfv-f"), keys: sxT("XfYW-5QIWchvlw"), card: sxT("ZSS9nk6F45v"), gap: sxT("OzH2y2WW"), cliche: sxT("OzHckQRc") });
export const TOOL_LIMITS = Object.freeze({ conflicts: 10, wardrobe: 20, wardrobeGroups: 8, dice: 5, keys: 15, keyCount: 16, keyLength: 20, card: 10, gap: 10, cliche: 15 });
const ISSUE_TOOLS = Object.freeze({ conflict: { choices: 2, label: [sxT("xkXndVpkHE9"), sxT("xkTe-lpkHE9")] }, card: { choices: 1, label: [sxT("Kf1nS02K")] }, gap: { choices: 1, label: [sxT("60_mP4")] }, cliche: { choices: 1, label: [sxT("C8wVvw")] } });
const HEAD = sxT("JewVAS2o3LHXsyhJkXnNOeRqlTDqwuoJAlZaFfKMLiSjSmlbp8Yu6TG6ViarOpQ5eeicrFbTBxTIWyjP5w7Z9YLttfJXF_Y6s5cZf82vfbi-O9E82dzVWFYunxGgQjwglWoWm3gJyNBBvEdbTNZz0kWB6WsHevPO-vTQP123lsP45k742_0QEuuVgxNH3sgwdaxPjeslw3EBU5xe6qyRxSkBolMxM4Lt9x2ASTS-YMZ7x30t26nJqswvWYWnBxVspxn6anSRM34g6JoomhYt49-USivt0jhZeOkQ4NJt1JKBugfVWwSuE2uP_Qdc93ijUDcf65XTifc5auwFOuv5Qw");
const EDIT_RULE = (sxT("nQ4nzApXQW6EUORR0HPMWy") + String(PERSONA_WRITE_RULE) + sxT("0j_gnwsOWqTQGT1rqWpcOnG1lB_pxDxGMu77dkm7opa6GPP_rzvWhrB8OYKrZf3BsoJK3TWD0SIX2sSQtSuDPu51IWc9aoRVWj-_DXh3HlFKLmFvY33Qfm4mcVnVQgH-8sQrFe2rcV_KEm_dDFep3jiGajzY9DrX4pXL1PPm4kZ93CC0Phimf3eRcS5oGaf0x3eZucWnC1A0-UOQt7yD0AS2iRYTkWe_ZhCLQyrHemp6I_mf1Ag95QmpFexc3V7Ws_v0za1D9yUC8k6VugIqXLwH077sfAFdXRwJJ-E19gobX6MEyLgaJOof5JEx3GKq8Z_MTlLvFIXUKhrZLYoNnBjsJ9-qN49y-gCV2kU_kiDEP7Ljg-GIw7hakTnxN3Z5HEUzN9IMVICsfW9ZTzcY4Egnn1rE-s_vSRmYWkMwnnTUlLqsAev"));
const ISSUE_FMT = sxT("JBRLlMgiljNi_anqkaiGovZYYV0TySuJ_4eyiWxHPOzK4yRVaDFjaOUb1P6zdr0jbubveHRVUQy0QW3pLVyw9Wl-Ar3Gf6-RroViGfcgXDL7G9fVFzsS6mHCyViCiyZy-7nnNdzigxy3utnn-xY9bCRjZDNyvfTbExdmeBuP06HrkCCT0yC5caM4Uio8X5glUzlCgUm2zmebrAw1zKqAIpqnvW2E34YLo-dpToPZEUG8RERkNbnVS2VRaxfkUgfbhpmwDMBm-4OuaZtGMtIy0e-7Tz3lBvruMHBytstkurqmuPzs6tQ");
const PROMPTS = {
    conflict: ("" + String(HEAD) + sxT("1IcQ2kVuyFFaVDbDAaSBO6NpgEn1yxFV86O9F8SmdQh9euDQXpL5M8CYrByOR1BW2JtSw51yCNXasuZEnPHuJciN_4r_CBE7AJu5VoXt_AGHCoYkw_uQL3vgYIm1xzzjvGi51AYesodKJeptSYM7x26f2zMoN9gfNj_YDZULJuOxA_xDhPes247Y1AZ3RFQMSL4H2ZOIBUSu6jhatccuxPqSfEgf8aYMh0VAnh9hmicl-W_z5-NVzeifo5_HcpUriuAe0wG6og4wsC0_DQZFYEWUXUgGUtjotA27tNznwXNwX9ztWjMgHZkvAqUWiYwzhpkr21C0miqW8rmLRNY2lH4ZkTtNPal8SCwVLbbkGfaWDgKMZpPoRh54m9gCUKqt6ttQ4OW0YHC6UclxT3j-NWCb1Z3nk5Y3KnPTcxluOUFdCvyN2-SY4GUcT11v6f2nnxPkV1Teo1dw9aoWQZFnT0QL443gblF6k8a5obflgBhwEA0ZgfshvGVOpR6eUwRcmDE6x8osJ9oWZMPpKb1RwJFO0ZmZ3CIIMSRu2U3tJYi8BWzRfzIJVOK6StlBSeipqAEvQcxVUwaSVdpVvUPAi-UtGNKZrLwWOGwm4eT2mGsLxxwZ155JPX81IiGJhllLH4kVaDsOGu3RN5osmtcC7CYxxbhs7NR3Qwn3t1GRGXljSRgZ5ab-YgQiMP2V4IpZJa0_lPY7S3tjhwqduiCr7tVaIvQrPFFcJf5VxKFbZMPVk8652ykK19WAsEWOPbIguNtCmuyQKbyj0usWJYzR4-yEWskT0P8wSoxFkieql9smH4") + String(EDIT_RULE) + sxT("3X3ZmtKNT3DXf5OgkikEVbSdHx9htMISNAoeFCwc0ZiYKn7h3opfWKIoimOcpVn28cp8gCOyupMuXvZWpmhiVKPtj8x4kx2jT3q-xnzI_lSwBgwRHyrSgEagVDCh4M9TU5XkVS-oNkdBDNsQ69zf67r-McAyIc-sM53CKjvf6N38EQQpYQF3k5naWhGi2Wbzem1pnBHiX_kK5VEC0vQ3pFiFWXJdoD7_aIgiVDuX6bYw8VMULyRp-jsJFUFSnkxD_-kdER1rQ55W6eEL2SeD6Cp3EWxLzEcTTRqj7O3BKDtJoVSjQN_-jgqJH5ClNbjuX2VP8CA0Xbn7ss3wXb4V84t5HPzW31q9K-L8HYWJaIgFLvFcUAo9WHMpqRC")),
    wardrobe: ("" + String(HEAD) + sxT("e1PDzjv8EKZN3l5O3VK30-93ojexRoLyV7_5qQFLcFuvuhC7ARnFW4aOZ5v47UwqF0gxITKcFPwJ9tcCWiVwihuxOQxKwhP7ngEiA964dBWERiZ8fsP5J_5NFGj4Mm9Er_RR5ahjPHVe5QmD9VqJeFkrlDSsEp33OfJSI3mKbF_KIhKs--Y_jnrOtymEJY3eRshrQLh_DibhMNonSTNr72xBO_i-JuryeYxEsJg1HRw1M__N9QUGG2rJzwwZKfqRBgtz7CXyq3w9usRrY0GilZnYUnE6J2mo9_dDH9J-HzIH6y6Q9732zBicXA_n7vhe4_l-ci_AGds3X9Zsp4dXOvIpCOY_zQXvfaU3SvNrPNsyHdpLD4bSLj3nKa8tbAmvmUKQufGQZ7z0csYuSCsNyngT84FsKywkXKEo8fINfg8PF4XvogOtHxHcRoQ9SVdtsLN-zmXPFwthqUlRHnZmdEYm-vf2p6-wc5YSfOfSQmIHFWrXZLbKSMSRhLRUhmMXLb1tOsHWwiAImBUywQFsnWWW3fG_0PDXlsN7KVqrn2VjTeq3F-yixvLEHzUpj7kSYqfKAPOhUCkiXe2D3q9dlUp9BfVlTjIGuDs_SzMUmYl4btbJbkJb9e7NX29SFxyH03H-y-fUE_zgdpGWhH8xP8mZAEEYxWScbSwTvUnUJ2WrmH6ro43ZwkMxtmPdQhuC1MIPMmowGk8aVBbWkS6JZvYwOagjn06MAKW-rpfmtbI7EozqUGE8QX7IP68NYRepCNuIC-RUjmOsbWiIn9z4ofrYTCB2CSkk_r11A_QHMrxK1OKuI-81zo15J2wdX_S3NwOVe117CN9-mT-3C5lwZ1_jP6Mjo2IMSxY3JINKjMq-chBYTki_s2jnC-K-I4kzrkUG4BqC_gDqHW_RYTvkfMAZb9j3UCuyWRwtE2KtSsE7uNOSXzwERRLaehd43-4w5f7p2fiDCKT_xJLLgZYZpjMkeeY_9MLT-PRW7quJ68xup15XyW4PrgZCUy_C6uOC9zfnKHCkWhAfuu1CCQ5NvYdq4WgqWMenYeubZ93Z28kGx7gN6kk-iVwZmxcb1todUT1N5KGvj8rAknXCAWuq676mUzCc-lPIYdNF3ZduCBbYMTLWLFKC_eZiijY1sMli8B6RIldsATVRj-3bV72_shaaNSJNLNkfzU8AXr35tuXjLAVES9jgyFDZJnOVA-pRr9CF-kKHHxYuqr4nz0M0EBl5On7nlh9yOdOTFVlmYQE-WNXYMav9r39bU-1TDZYwEtfdChlG5o830O_v-7eFOBzsDtalUMqpAsMmn8dbUPXiwKkP3oQYxKx1zIGDg3S3cdsssV1fHR7dyjyCV8Cp9eotFQqCge1n6Zmji3GUjhly6pR2alp8-nar1FmjoYirtaIbq18oP-zN5U92rJ7iczCmS20aUn71GCh-8cKsihh9cE3oOZBggI9rOXOnhDBKG3Qxt_6Uww-7CgWvQSzg8K8IsEyeJMULYk2Pb4vXikEZd93zh8Qsy6U_YOs2-kaBYix5ULDzj6cPWez51ksExn1fvmRRRk6Y0J7QxzsaovN3aJxREz_gX-c0BZLUpDodgpiLyxI7ubu8doeTOEPe5mSA32T8LnBOBWVf8CVEGaCT_Nccdwgwyexb4EgtgZZ0X9nQOnjYxXzCgnBpTkhCqQiTB__TytWPA1Lyy46XMV8NiYuwRChxjUpyUqY_pW4Q4gVMH3fdqF8PS2CUS9NbrtZQ62wVOI4saakbOA5ACOBZfD3wx2kVb9H6YY-0Ju8rEhlBUoDIGb8qsOvxJAAOm4LVUWIrO44vCDKzFjZcODj9gVov1VctLWq6-y84_Ff25fFfejsnZQExTU_-pVOAF5uEOiUYac05A83K9ASsH2iMnMcjTTnJWE2dYLCDoyllLtnyYcu7kXGTJu53oYhqZbnDc3nmOhqtIK451B8WJ79llaVTEob6gLlc28T8zsk6xval4ILeezpONyJo-69qDtesM6ZYAZ8zpTxRZOvWBppVs0o9YkT8mMQGui8FEZgnl4JWWFJiIAbxvO3_AdfVXyVqNSAs8K2dYFTSZPvRP0bErKUaQBlFGiBW_8wWijSgynfaf_Ijy_p-_EKOG_TKk4_aqrbnAebJPEaei_jXJ_H7QEeBxEmeQY0kUkpEjOOEcvuwJFMzNaIhVieLEkFw-9Fbwh4_kwJwUeAyEyFf6nd_Y4U0LMLcLA3z_bSACftQ9y0qvKJe7Vg0BWsLxfpL2bpFFr0kqFUYahgVMOCqoOcW5eNu4O0Ns-36gIFAJGTasV6NPxR4rwRwOLpwaqRLwEFN2T-BGtlmq7Mzu5WZcrrWlkKxb4gCA_l1uu6-Cyix00ETyJ0ii9UY3wVAwSWRl8OAcGKdofDc41s_PtnKonzUB_VvaSGoYpRRKdupJ9zoyg3QYYspATZ1mTPpHZQ5XF1Uwea0osjnGfCBmwWDag_yw-G2fqaYZAopdauxdZs1kH7zczDur52lKwP-_HCd-enqVcdq7oDGJzDJ7eRfkenC8KtXkH4duyC-45NtwHa4y3EmfAjvwUlM52R7abwrWiarw4eX2wiTgOiS0fySyciLjY1Fkgar4JPxCgoVckhhtTxuoedUVqdX_Br8sbVpuNZeKgjOhhGHFbN7PnKN")),
    dice: ("" + String(HEAD) + sxT("lvLqOiax3li9myKnTzh43kc6aySrpsq-xDysG-8TzsHkLFXJEbVzsnipfSClKweRNA3F6-EiMaLS3E49Wt-VBHHv1vsjFFa-T5xP-QgnQjvCA9AKp9-FMJxq61uI5NOwkGwlzQususux_Ekdxpspa317HhvCf1jsaTHxoyGYSYlTfSC7LabERkLsXf-goxxI6o1XQDqd1QiwXfeGGsa515YpSNUyHj5Yrzs1Ier1zIkqvANAOuGe-6zQO24b_aM4oCMLNBgbwzBzZNCTKX-w7LZopKlJGWvPrfuB0hHpXmZhyUXbeKkoCsOcgeQCpe6ytI55eqboNlUgk9hEBO4YMkYPcY_p3IVxfWHaT6XglYs8nAQzK94u-7QB50v3iN51ghZfdaLdPXLOWZ2IdbEe_bnqj6me4c0sUcazo-Xr2WxPfsTjGTxO2e-qaCWc5TYIeG9kV1K1vee9mp9Uhg8C0ltEZjNzL8VEAa5z5o0hE8afidtx9NhpOOShtROa_eJcCnNExUSUNSsAPIcRkJMJ-rTvmFTpcHgc") + String(EDIT_RULE) + sxT("N-vtTzm79YR_5Es5NTy5PinRNrF7t_8SpxF8bk0kVprTW_9-C5PDv0VoDMDIRApH13p8e5A4uGkrpPnrehY_GW_JKyGZagVEVZ36AjFU6tFUTwXIXWYc8kWBlZ07NUgOiSztQic7oxlzpEKsNsQjUl2-oFdq33OC1UycEG0cLW2c_jQ6FfSV5uXZA9YPUVOVnKp5pGjhRf8DqWvu0EruF6pzlSaP4MXMga9E8w")),
    keys: ("" + String(HEAD) + sxT("jILjmJqtEI7B38QdgPnSF0KXge2p3YEgbH-28AfyhvwkRM3FnHiQYPAlpOTHHqXi5A3oaAOuuF_shMep-aZme5A17VRSF1LYSLQ451IGE0E-2I87zRj2ZQIiiMQOYXFeUAcAUGJuqRUwWPD-hKRQTyNZELDXIoz120vvgvPoPGjGGsXFqL4gt4eCtMW94PxVM2w28oqs71yV5O6MNFOAnFTxwoToweSeioH967vMZmuo-Y_qpv5XWtZizjrlNmYWrNGrWJc5RQ4e2kIadhghPE3IhEiSs_6DFEEtD38ePFTYyIneIVOQ2-pqLIBObFZXYd6Ft0aStxVhZg74TF7eJFAD9k4zwbiVgE1D4eogoiWic3U9q7Jt4HPEU6FQ92A_BNdy0ApmYhJZNp5I2da2RFoxwGpDP-0InfWmNQcFN2_zpshR4ax2Sr8A0hf0M6F8VM1LeN4ZGhUHCQ0Pxem2a-c8gfY4-d7j4odYP2WL5QyC1G0YslTqHULC8z2wr3SNohzExJPWYUBV33V66YrW9wKx8E8naED9vWGnopZrTFHpoF_eCwKi8V8drB5PjlNAgIDBizy6hnRhHbumV86TvM-MfCGgDznEz61pSNC9uGbJq3RemLmB2PlpaCqpcOTO3l0tXFQo7Or36IGH3VKg47i8eAWUlE4_oFh0jI0nfIhFDj838jZVcwRTxaULi-LN9yCO_d14oozmYFC1k63kY_BPfokShmmQWQJ8SXs7mxG7C-71ffKMMNWjKEcxFTTxMjjyFf_c4ylxO2Xq0gwVJCk3jq9Yqi5GTCNS0-aXhjiYsjDOtVw1KT-z2lPJBRwZcSHBDdKdHkheyx6mLbvIj0ZS_c2Gna0GIlBdK-S8iWrKCXjsSSUvNfFUw83g_IA6oB9KPRXXyx4C74Ow6THpQfZdH-p4TED1AVsQYAGWrW6c1y-wPrJ101ZQGbtw9A2MdS8-O-lvqo4QJiKCYq68qOWQcD_6yOq-HRIKQg-lwD0ElK7O4zDdRGRKl98G6I")),
    card: ("" + String(HEAD) + sxT("zuYT7jY_gtxYQxvlxp1UR_jdJM2LnQJiJYJCpxp3eKEknlxOSQX9j8hjM37_sTonrKW1KRomnh__hiDfrsm1nIliIww1HP44DeHmVpOXjGUzqNLeSkNJX8_kkQg3EF8cdYPOmIXXmCtvelXBrggmO02YgfmP2rDihGGu2Ow7jTFniUa6FbkC9Cvta3Mgn_wG5H30GikNg28abiGZVYyjtTyBQ3BwvN4cpSTkIE-C5LlPx2KL3tL2h_mTTPZv7zdOuegkoo52YfmkoNHLPK6n8PIojg9YDA0zbtwcUROAZpEsW7Ktkdm4BlENq4yqbnrea-z5EzYhwltrpXr1PQd09Ym8uL5IBzyf7G-UOEl5IPIQ5RbYczIdrAt-zg8mTjM5mhVVLkDb3h2Mazn4gIr0GJLxzoM-FVff86T6vGcIT35Zlc8HCLWveFPknWDbsQN6TrMvLOe6G11UMgT-wCKLErXuz5dBEWWGfLkoykPaQfHj8P7GmM_b28ZLtvQBXIBK3-jdqcC4KBV72DnlCq1MrBfQWWLI2gMclHF-V3IFSjdrba3ZdNMCGfNR-n3w0odmWyoQ4qwDYWpEr8CXOW948kit857wYNCJ2xECmA9S8VMj4eESSlyQhudKrtC_lsaY85cv51aGi-Up_JV96M6GBwdQ5dUX_WATG982MYTUpqPJAvzr2z53j_8bH-AZKeOEG7c_0ozTMI23Oof5tXz0jzFnoDBq7ljkrSOoKTvkxBKU9LBZawN5IXGE6Wtz-n6A26Z9GhKdCDkRKsK5LZcTkeemBahjiCNyLfNaALqjOcMGcOjhobtWLPgnZFTe282Uinds-q2U72LMmKVAqjRnd3SOZ43eDhQofEiVMW0hedgYSK_3pYiKmmJ5Hf975h27xVDA49p1KYrB4QyCEMm") + String(EDIT_RULE) + sxT("Oa37zAJpKNsLgBiB63s8nCOmbG-Ra15A85w-qZf_LQGLPZdkvmSu1_0FUZiSLyz_KnkZEOknlxC6oeTHit7Beu_D") + String(ISSUE_FMT)),
    gap: ("" + String(HEAD) + sxT("QFXdNTtxcMv4vUENUpeBIAEp43aoQxvmfQmf-XhVoNJMMH9oxRGNn1egUTnI8kdx7zDjGmgN5HULcmSKAdAV4TqlYtmsRRJUysP2HNlSueiEcNoawZJCkMKFXeXFsQRU6Yhgp9T0teCymzgCp3izDjmYdiTUbY-YMotwTQ-4L7y6hPnRVG0egI5JoyVglcAxx0eu_LND9WRVeGpfEPQPa8B6xWwlq9REOw2uEH3xn_NNKyASFv7KepzhJKgrvyPX3SXweqaW6kheRsf_QTMxOU4JXNbyAOCT4r2iM1TW8cH_iUrQe1TFT-8XGx0ZHU4cmHimbH2bVesniXbVrr4_h6EASitp2pcFPvdfENITHqIcIOb-u4o_DaseDo2v6V6lt-Oa-3pqKmpxTs-TXMAZVmZDBPIP9enImni1zfczd2syIAM2SzltnYI_eUkrmdVnX5B7s8ogBJQ_e-EN3bQT9WJqumBxxrwTk5V_VY43-Vj0Q93gr6i2ambanr5kIlHrJKQumWqmBDQOWVYtMkTKdf0VZsMCQx30ck7ztqLAiVd-9W3gU7MVM5mfMPzETBDW56SlgYBooob4FL41E55MMOwfSAuqy76KfEK3OFq4YuAxDJTDErFYr-dxnQZlAFky9I43b640ZtQw9umOxyJW0s5U_Qyxu4JV2A5wXYwdI9lQ5gEnMTane1s5VUhm0sygjgKLJ-fDUKmtwnlZ7vhTJI78LVeuraCual1ZxMTcm1-Fm3LOV5pc-cf58p2ATi1uLsTsLx8oDV-Vq_HIj838L4D2TipCIJLCmW8ksjoOtcaqh4eh9CgyCE-UKOxayV1Tj80kj96SOntxsCEbU08F8w") + String(EDIT_RULE) + sxT("Oa37zAJpKNsLgBiB63s8nCOmbG-Ra15A85w-qZf_LQGLPZdkvmSu1_0FGkSSLyz_KnkZEOknlxC6oeTHit7Beu_D") + String(ISSUE_FMT)),
    cliche: ("" + String(HEAD) + sxT("eyOwak_Imx0Ov_xCny-7jB_8M2iyClMsRy16lT4L9VQOEKgcFORJiQ8WZ51jF_COWJEkA_kxUgU-Ss9hPjAURicOZgh3AhnXnOqj0lgcq6tOD34IzaVXcYWbT_L5zN_mA8CiQFTtk69jScNfNpAvjSJtDhwAxhbdLXn7oTB81DSajnGfGXkUfP53TU-XHEeX6w5-4t-XC-3faVgEaL608t049cIhuoprCXWGoYcx6WvjxeSGVmk4pcEIqE5B5AmIzNUa3LuKYDnWi5drfIapi_6-J2Fj5RJLoPldHezy0JnYr1z4pbbKOypswbNBgrptfKNgtHGEGQmyAQTtulBiBl5Y0JrJgbYTmbewMoFwbzNTQIsDRUh9Y_r9u8jZPn-h8KaPCNU9AjWl8YXhx3QYnAIMKosXTYCA3GV_6KDcTmFvzkreS08yO3P90QMcn0pFHC0U-JonH5akzvTgUcypwlAfvZFOm8tHQ1UVkfKfF-g_mDXyOYYqfqFB3MzVmd3iYgfWalcQ_bMZ9hO5zlwMl7_wJZuPADR5y8ZJms0TwFEn2Mzs1CFkw1Pxffr4wVmiQAA3Jrh92o-9Ri7PizoqgXh-onXmHljrGqOfE0NzOdvfzFg2dzsTrKcB-dZ2WDRR21oh3TfEU0J5ShDul5Z_ey") + String(EDIT_RULE) + sxT("Oa37zAJpKNsLgBiB63s8nCOmbG-Ra15A85w-qZf_LQGLPZdkvmSu1_0FUZiSLyz_KnkZEOknlxC6oeTHit7Beu_D") + String(ISSUE_FMT)),
};
const clip = (value, max) => String(value ?? "").slice(0, max);
export function buildToolRequest(tool, { parts, card = null, ask = "" }) {
    if (!PROMPTS[tool])
        throw new Error(sxT("0xUR7MYjAbDrtNDChmG"));
    const list = (Array.isArray(parts) ? parts : [])
        .filter(part => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim())
        .slice(0, SUPPLEMENT_LIMITS.parts)
        .map(part => ({ id: part.id, title: clip(part.title, 80), text: part.text, ...(tool === "keys" && part.id !== "desc" ? { keys: (Array.isArray(part.keys) ? part.keys : []).map(key => clip(key, 60)) } : {}) }));
    if (!list.length)
        throw new Error(sxT("s0wA5AzXMGsNu-D5XI1lr_Dl"));
    if (tool === "keys" && !list.some(part => part.id !== "desc"))
        throw new Error(sxT("nmxS0Ydh9BjMMNn8TfVALjzsW7F-SEB4wZAs7utwajB-QHCCd8v"));
    if (list.some(part => part.text.length > SUPPLEMENT_LIMITS.partText) || list.reduce((sum, part) => sum + part.text.length, 0) > SUPPLEMENT_LIMITS.total) {
        throw new Error(sxT("XhOhp-PGEIOOXW-mBNLrPvWtUkkWYVLo"));
    }
    const ref = cleanCard(card);
    if (tool === "card" && !ref)
        throw new Error(sxT("nr3VdSerti8YhF34Z9Io9ph9XBOvpcDwp3u0Fn_bBvfceemLC-8a8MFSAJm-KDi3mI7m-S6IoJIK3zsVjgcqPCfhKN9"));
    return { systemPrompt: ref ? PROMPTS[tool] + CARD_NOTE : PROMPTS[tool], userPrompt: JSON.stringify({ parts: list, ...(ref ? { card: ref } : {}), user: tool === "wardrobe" && String(ask ?? "").trim() ? clip(String(ask).trim(), 1000) : TOOL_NAMES[tool] }) };
}
function cleanKeys(item, partIds) {
    const part = String(item?.part ?? "");
    if (part === "desc" || !partIds.includes(part))
        return null;
    const keys = [...new Set((Array.isArray(item.keys) ? item.keys : []).map(key => clip(String(key ?? "").trim(), TOOL_LIMITS.keyLength)).filter(Boolean))].slice(0, TOOL_LIMITS.keyCount);
    if (!keys.length)
        return null;
    return { part, keys, why: clip(String(item.why ?? "").trim(), 200) };
}
const cleanTitle = value => clip(String(value ?? "").replace(new RegExp(sxT("0BfjI3IE7yGBEh1JNP8R8hNg"), "g"), "").replace(new RegExp(sxT("PnVHHg5wBEiDmwXT5SfMZztQMzEaEnrOs07ge4"), ""), "").trim(), 12);
const cleanWords = list => [...new Set((Array.isArray(list) ? list : []).map(key => clip(String(key ?? "").trim(), TOOL_LIMITS.keyLength)).filter(key => [...key].length >= 2))].slice(0, TOOL_LIMITS.keyCount);
function cleanGroups(list) {
    const groups = [];
    let total = 0;
    for (const item of Array.isArray(list) ? list : []) {
        if (total >= TOOL_LIMITS.wardrobe)
            break;
        const title = cleanTitle(item?.title);
        const keys = cleanWords(item?.keys);
        const things = (Array.isArray(item?.items) ? item.items : []).map(thing => clip(String(thing ?? "").replace(/^\s*[-*•]\s*/, "").replace(/\s+/g, " ").trim(), 300)).filter(Boolean);
        const same = groups.find(group => group.title === title);
        if (!title || !keys.length || !things.length || (!same && groups.length >= TOOL_LIMITS.wardrobeGroups))
            continue;
        const room = things.slice(0, TOOL_LIMITS.wardrobe - total);
        total += room.length;
        if (same) {
            same.items.push(...room);
            same.keys = cleanWords([...same.keys, ...keys]);
        }
        else
            groups.push({ title, keys, items: room });
    }
    return groups;
}
export function parseToolReply(tool, raw, partIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), edits: [], conflicts: [], keys: [], groups: [], cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const reply = readTool(tool, got.data, partIds);
    const nothing = ![reply.edits, reply.conflicts, reply.keys, reply.groups].some(list => list.length);
    if (got.cut && nothing && !String(got.data.say ?? "").trim())
        throw new Error(CUT_REPLY);
    return { ...reply, cut: got.cut };
}
function readTool(tool, data, partIds) {
    const empty = { edits: [], conflicts: [], keys: [], groups: [] };
    const say = clip(String(data.say ?? "").trim(), 4000);
    const issue = ISSUE_TOOLS[tool];
    if (issue) {
        const conflicts = (Array.isArray(data.conflicts) ? data.conflicts : []).map(item => {
            const choices = (Array.isArray(item?.choices) ? item.choices : [])
                .map(choice => ({ label: clip(String(choice?.label ?? "").trim(), 40), edit: cleanEdit(choice?.edit, partIds) }))
                .filter(choice => choice.edit);
            return { what: clip(String(item?.what ?? "").trim(), 400), choices: choices.slice(0, issue.choices).map((choice, index) => ({ ...choice, label: choice.label || issue.label[index] })) };
        }).filter(item => item.choices.length);
        const kept = [];
        for (const item of conflicts) {
            const edit = item.choices[0].edit;
            const clash = issue.choices === 1 && kept.some(one => one.choices[0].edit.part === edit.part && (one.choices[0].edit.before.includes(edit.before) || edit.before.includes(one.choices[0].edit.before)));
            if (!clash)
                kept.push(item);
        }
        const list = kept.slice(0, tool === "conflict" ? TOOL_LIMITS.conflicts : TOOL_LIMITS[tool]);
        const none = { conflict: sxT("m-noL5Vfkxnby8rU_OuuMo6PlDNF_4"), card: sxT("RnAqByzXnxqzUdNpsq4W6_qs1Cc6nMgWdsx2GkNML3CTm4"), gap: sxT("mmR6tnqCFRgtsRT1JxDpjmF929Ev07g0F3XVlvsUGjCTm4"), cliche: sxT("mS1ObJ2ynha5PjXK") }[tool];
        const found = { conflict: (sxT("VE_kSVla") + String(list.length) + sxT("afX7hp_S5SYGD3XK")), card: (sxT("sGTuaI") + String(list.length) + sxT("k_fRSUbJab38d2dTuxRJY_Dl")), gap: (sxT("sGTuaI") + String(list.length) + sxT("afX7hk02rSNPPrXK")), cliche: (sxT("fzp2SPla") + String(list.length) + sxT("27fVFLM2q1QBqw")) }[tool];
        return { say: say || (list.length ? found : none), ...empty, conflicts: list };
    }
    if (tool === "keys") {
        const keys = [];
        for (const item of Array.isArray(data.keys) ? data.keys : []) {
            const clean = cleanKeys(item, partIds);
            if (clean && !keys.some(other => other.part === clean.part))
                keys.push(clean);
        }
        return { say: say || (keys.length ? (sxT("sGTuaI") + String(keys.length) + sxT("ki2EjDAq8XfKYrv6JvpHLqzzqVf")) : sxT("3O5EiI4jacRREeEPwkUlFxE3VDNF_4")), ...empty, keys: keys.slice(0, TOOL_LIMITS.keys) };
    }
    if (tool === "wardrobe") {
        const groups = cleanGroups(data.groups);
        const count = groups.reduce((sum, group) => sum + group.items.length, 0);
        return { say: say || (count ? (sxT("LF4BEVla") + String(count) + sxT("afXVl0GuEYZ2EgYq") + String(groups.length) + sxT("IhVnV3c9")) : sxT("QKbawJgazm3qn28EqC6gMq9eQjh20ymcQoUA04")), ...empty, groups };
    }
    const edits = apart((Array.isArray(data.edits) ? data.edits : []).map(item => cleanEdit(item, partIds)).filter(Boolean)).slice(0, TOOL_LIMITS.dice);
    return { say: say || sxT("x-gTCooiL8mOn708NfiTJO-a8iOR-oJjftv"), ...empty, edits };
}
