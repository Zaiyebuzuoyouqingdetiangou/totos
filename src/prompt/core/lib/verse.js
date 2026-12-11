import { sxT } from "../../../textTable.js?v=0.35.0";
export function normalizeVerse(value) {
    return value === true;
}
const placeOf = (analysisMode) => analysisMode === "off" ? sxT("TeFalhFubt2WtagY56DdLnSo9NwEbpjq-AC") : sxT("s-uyTgi8qR3vqDgoeILZcBfkmwIF9H5DiZ5MxiHD3LEzfI");
export function buildVersePrompt(on, analysisMode = "on") {
    if (!on)
        return "";
    const where = analysisMode === "off"
        ? sxT("JKprx5JprcTRKoMqzeyvk5wLoKSMXBiKPCwLo6qegF0Z4mJDz0iojaS6JZcfArXA3p5UB_wDQWxw-7Sfid_sN5Et") : sxT("PSg49_dHOUvQn0vh2XTlKGOJ7O527kePhd4xOqXGh8DdKqiE1lrLB1sxNrt4zrUJlXNMFFfpq_t6lxZpqvE9HftIDRgtqICT8XTN_qQUZ88");
    return (sxT("D8yyiTzxyK6z5Y9-iroC2ldeq9JDGYoDmjVcK8OPNr7-P7tJsabVIBPNEaiD0_UCqHHrwc89ilytZV7tho94QMgJPkZPRo-IVP8A2q9ewpsS2P9We7JmCYCo2kO7852QNQIkhEEyicRlPyBq_xpopzn3t01H5HnaOy2YDcg_KibnrCMnlS_2vSZD6QeCAVwbNthEVgN9wO3t8hg8AJMwW_3TW4HWVNRcgbKDcdZq_O3qRMvkIXAhVa6L_MnakQ8-Eb17EoSvSXJ4rcaCqSSdvgQg5so_cw") + String(where) + sxT("AZyvR-a85YGiOCe_8xp9TI700ImUFfQAtJkt1kkrpHQ8Z6Dh97sR_afOlI8zJMV8TxcPf-WZEHj7Rf5P_OVh7gYAytNMy-42XFix4HaP7yE6VMsKyoc-5BhtnWgfNcKLG5XskHBj89J7xJsVNLoSglnYjsAqM7N4-3IFlWgyBYzIRwgjkdL-YMJr7p_eCEblvFmGCPbBDVwZ7nBGQJrEj0X_rO5-acI8APlA-tk_s2S7TO0RoqttAXoxwyUj7f4uEUHC6j6oMw5rVi_FjhQYBeTzpD5gyKU8fGIVKqjP34wtVnj_c8Vhwk_H5AGFJyJlFUKRKsEI8LCk_QBvPjU5c9Vr1i9VfHTftKNw4BuxWlDcOlEY0D9t0OCwMu5YH4g_Vh-yI5ahf-3Matg5cBy-s8ZEo3JSZGe9xhqAakfN6RBvKu5BO5pWPr0rMY-mS4t6QeDsCTftAFEtmJcZd9bGA9lWRtA7qVcTYE0YFBdy6yLYCZWfZ7_8feIdxgebct3vDiKubyUBZx_Rj2cdRnVKv1Y86eQ5ZGRqZxKVSFzHkMPBK6BSIn5tL1j9AF5DtK7TgAdijdaIotjuu7jV8DtK7khgUS_90_8FgHzuzcpB-2VIG-JvSfWa_fXaqW688pV6L0k8AU8FD0zqVMM8ON0XRKU8qJxrC6-OFOP9cgBtTa5zhxnsn_ruPOPSC1Vkc-T5ghpu3uJzbkIozPAjp5y4_NgbQKL0bY2VE14QgeP6UMo5JCbf7s7-HhDUL3Kxf3HLnRv8r3W8tsyLc7_lCOIut2fw6f5IT_cQhYL9OGDH91JGHrzAtCnN5SgLBiDdfM_x_wnwpepG1efYjkLrmNwh5iO8FuRqdKXGkZMi2jkZdAvQSBRKPfCvdulVRlOpfIx-T8UY2TykjV5l501iSNALDGI2o7uHSsU08xYc6qtbzl2TsYOEjohAjZsnU-QraH07qin7S2gSwrDuaxT0A0i01a6QKhJAVirm950dozgWyJXH65IurrU3v3QPjH63DLO4GDr1OlIe6aJ7vJIg2xUe6IWgtgORrPm39SOAi_rrqc8K7i9ESxztnJBuxkCeTDPcz2h_CNo8VcleaD0VUOTkIOexdUm4ZclNu44l1QrpS26C_z1VMvc2cE6b8MxyOOYWSZCWRF1i-GhOpScK4fwwWd6FW_nsBrKSsKnG64d8IB089ihODCA69Nz4Qg221Bsqvo16N9UsT51d7vmQx1sJrNSkhXcc2Xx75o8cIMD4wv47kmCUG-B0FnehhOk4bBV81quuRfQ5_k5fyVj4xVdLsKLfJZn7Eh7OKmRTuF2IWfG_kJCXTX5H2ghrhBRw0-A0IXM46NIaSIzEG1HGGyBbAhyA5BI"));
}
export function verseUserLine(on, kind = "generate", analysisMode = "on") {
    if (!on)
        return "";
    const head = (sxT("M6enmgDX") + String(placeOf(analysisMode)) + sxT("bhtk1Dd0ikE8bVORHFdFfwpjZ5TdB-aI"));
    const middle = kind === "continue" ? sxT("WqVJVixsZjr8KPWY0euX561UYIyB5PARuKOpuiaLikBRcA0mV6M9Mw") : kind === "rewrite" ? sxT("PgN5lI2f_oHzeyhiJJX6tRyBLKPp3TJg4J_-IevpSfa83GP42FORfIBjlB30fmASWsBmRw") : "";
    return ("" + String(head) + String(middle) + sxT("cAFtREop22IpgNO81BTpbKRs4vYuF5SjiY7sCRLbu3rQlrRZfhv"));
}
