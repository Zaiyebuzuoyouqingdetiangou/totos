import { sxT } from "../../../textTable.js?v=0.57.0";
export const PLAY_LIMIT = 20000;
export const PLAY_SYMBOL = sxT("OcWkGJdlk3ZmiEW1UM87fkghsbGw6D_OxtgXsWadGU5WXqjZh5VATP0YBeeQcw-M0lJ0WB64zDVBAWhaCRPRh2UTKbNpqzCtcoOtzcAekHW_2I");
export function normalizePlayAs(value) {
    if (!value || typeof value !== "object")
        return null;
    const name = String(value.name ?? "").replace(/\s+/g, " ").trim().slice(0, 60);
    const text = String(value.text ?? "").trim();
    if (!name || !text)
        return null;
    if (text.length > PLAY_LIMIT)
        throw new Error((sxT("6SJGuB6ghn4") + String(name) + sxT("Dw-jVdIDov7ivPkkylkAHCfqumjn_juW") + String(PLAY_LIMIT) + sxT("k_F2SaX2AAay3FNlrOrmzuDl")));
    return { name, text };
}
export function withoutSelfRelation(context, play) {
    if (!play || !Array.isArray(context?.relationships))
        return context;
    return { ...context, relationships: context.relationships.filter((row) => String(row?.targetName ?? "").trim() !== play.name) };
}
export function playUserLine(play) {
    return play ? (sxT("DVXWCubBVYvzeFXrWtrMG2YLLnK55HvYlFVdTcKhDjnos3-7slWdjqGL03I") + String(play.name) + sxT("qR_uZTEDHygQpNzxZ4_Wy1ptD_8pLMcCeiciVHoGOCWZperDd9MFw0HA")) : "";
}
export function buildPlayPrompts(play, { kind = "generate", noSymbol = false, opening = false } = {}) {
    if (!play)
        return { system: "", user: "" };
    const lines = [
        "",
        sxT("NsvUsGGnDkY9XDTXc7G"),
        sxT("aAmfnGt3ZUvN2j8KKIlxoQonX0F_SRMr2s2aTScdkZ3A88MQjpLNS6aOVyaDVaypy1Lsl7bQV2rvIaxOC6JQJJuDeFXkGEFROyJQdS-jM2AZMXyj9H3VVydUlqnBKpgIfYJX6kd4n-LR2PXd97oc6eP2xVbern8617Mf_e_QI4QBdKVoNoW3Ba5p5ijkaDXKKxXmh92nDHRhyOX_UWyg8XFN77p4TdbYvFubgWK40-LDApbeDWFS7YIL6_f2qZNj7JibS7x2daVah9vtDeTVdIJYirTneOgFjlTWVPc0RQM_mQzeC7iVWZ39yBRRtiQQmGHxIioFeDN2TYSIQpBn7xy5VEYjoVUxXNRrufeKD-rG9B-aZZU_3a1WlGjzYVFMvpR3OjTq-BdaqiS8nM8QheEGDIwyBaJARH_Ks3Opgjzxnxh7iV_mEx5D65yBWoXZB4s3lzAsGrXCOB1FKDtq5PTDl-QSedUF3FFCeQwzxt8LJCymIVD4SKq2VAw3w8q0zw8g8E2qczC_WTcTPN9i0Rxz3qHitPL2QLObH3NUAy0HSF6au4fLRUXEIUgldOWwB7kuay"),
        sxT("xS8BghUY5bx0hf2g8QkMDgnyvSzJ2VnyTsC0W3Naf8QMMWapRvzCMiLlDDMd5FDu-wC8HVYJTxaIx0F1kGpOkpcXyldpj95eoOHCQmKLItkK_Sa2qQriPpGvT9cn6tM8pTx7H2Nqtcxfo4hTYFhDulG8QtReonwqb3LBcI8ET3w37ygQzLkDoFson6iBlT5Jz43FVZHRSrqR9Yo23OlMQtyAkd-SlRxXHM8XTDZhSVwAAZ2FSUDahPgcOrdFi-RTHXAoHIU_YvBFvhcaYF6qFt0uMyxCE3lLvFxKIrWXRhZpAcS_Cru9t1_KmQIBTp8iKEjrakkjE6lqN_7b6--X3is0QqEaHJ65dU34V6Sk"),
        sxT("9ZbNhkVoBlfFAkVysOomlC5NVF2aHeWW5vEhKMYHxSInp29RtKyfmASs3wHKL0j6JEdq3CmqW6CZDZN9qFFReMqxF1uHTvarwnJWaiY5CxsjtZgsCJdf4vlfe9FsOJWjG-AWVb0zX7z89l4tWht2jgnm9pQLhEmxHnE944WxYTeMmYnm0jBYA7m7Vk_FllpTm2ROwHOJXfU1Tc4GBNtulYzBpl-dKRqMbvduibw2FA9SkSZ__DIQE1iPpWV3UI"),
        sxT("EBYPJWv-o0y_9O-fH0_5U-NmPqw9faLSuf55QdeUos7V8_34N3KUHXhvbQSqFmUVWu1RkSbpAV3Mdrx455gwv_lOSFjbEERuDDB9664aXex1EylFGkytuCGyU0Q"),
        sxT("Bh3ARcJu_2puHfacUdXfxGefTHZua7TqscboRgPxgFbg200Ao78vX7XPYsTelm_yzMZCwpRBwdpgiEWcLBiOyrRo55pYoKeCsDTESEkj7yA2hwYHdnf1HmGRPJvmQoM5nocKQ0T58pcJPsjl6Y6P5BRhONPDBTqPP093v6BXH6PfvMEQihC"),
        sxT("YWqK9LuXtCGV1i0fb6NNS-477A3LrWceIGwMNg2FckgPoOmuy0cLa10DoxTpwbBWr-hgT_fatU0y3GRxeUgf8hQJy3GFZGsQnfQ9pe5swZ--OqbwSVyofdGlK4sEuAIgdzJoIeyjW8qeNASWniGQ4837I9a"),
        sxT("2oDIcaUhzy6mZG6DE0Kh02j-fELo3yQ5nDqukjFjUT5fXs95KejK4Tq53CRH5-P6iigQdpp8XebcSuH3PDB5-qluWEJjCLujThMS-51d8DiFTIPBC_hZeRDdvKTbBCnJ2QqeGlTj68qpude4Fv91WgKO5URzoJNPRIQnw6T2"),
    ];
    if (opening)
        lines.push(sxT("LlYD2FH_Fm8zzweTRpresputTTzW4Mwh1VT3YhHJ2OLthvRsY7qxn-i0DsQUMrYACE13iZRegf-ussYlnP_XWnzsukQDoD1oxtrEhOPtCEXC_4m_TrePLLSpKn1CkdwbsfgqVWKSefgtlx7vUyIP19VG94lN7jMrnh-fK4"));
    if (kind === "generate" && noSymbol)
        lines.push(sxT("Rfo-EwYuVJzxW4PCzLMwjT7-IXBkonV-ixe17sZD_U_lLDg645eqggA_PLtunR1sszx9nUds5nVh5BFNqNIThmx2SlQMSXT3UELc0eMXT2jeZXGi3WjKXa_c0LWSd_bPcH-CtsP0U7L9QLAccoZoD5t0O_0Gs7op9vxfW5Kw2GgTLfStwkNNYbVmy3uoxp5GcYzQOquUxU15OERBYLFSBm8EP5xh24"));
    if (kind !== "generate")
        lines.push(sxT("-4sHt6rkjQEEbXeCesMtkDWIVax8LzIB0PSzPUL5ZTxfTwDN_16pKkaCZmGw-eKv5L3fTn_PaDQ"));
    return {
        system: lines.join("\n"),
        user: sxT("9fyJ3brZf5jeevaiCYmv_eTRTLdta5wwfZk25aD5ZEgBgr4rq8Wb_6tc65df3bCe") + JSON.stringify({ play })
    };
}
