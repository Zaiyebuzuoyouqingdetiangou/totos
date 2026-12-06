import { sxT } from "../../../textTable.js?v=0.8.0";
import { buildSystemPrompt } from "../prompt.js?v=0.8.0";
import { isPromptExtractionAttempt, cleanGeneratedContent } from "./sanitize.js?v=0.8.0";
import { normalizeGenderMode, applyGender, buildGenderPrompt, genderUserLine } from "./gender.js?v=0.8.0";
import { normalizeSpecialWorld, buildSpecialWorldPrompt, specialWorldUserLine } from "./worldview.js?v=0.8.0";
import "../public/char-reference.js?v=0.8.0";
import "../public/relationship-context.js?v=0.8.0";
const { normalizeRelationshipContext, buildRelationshipPrompts } = globalThis.SuxiangRelationships;
const { normalizeReferences, buildReferencePrompts } = globalThis.SuxiangReferences;
export const MAX_INPUT_CHARS = 12000;
export const CONTINUE_CONTEXT_CHARS = 36000;
export function getMaxOutputTokens(outputLengthMode = "medium") {
    if (outputLengthMode === "short")
        return 8000;
    if (outputLengthMode === "long")
        return 32000;
    return 14000;
}
export function getModeLabels({ healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium" }) {
    const healthModeLabel = healthMode === "tragic" ? sxT("FWyoNIvi19XHz5dg8Wa") : sxT("lwBcNkaCX8Aiz5dg8Wa");
    const traumaModeLabel = traumaMode === "on" && healthMode === "tragic"
        ? sxT("sfOHiE_JbkyELVcZ3nvuCfPhOGq5O2BFNAI") : sxT("x6BgCG-TcQxRgIHTWSdmZtC75NiVIyI9j_elUy");
    const momaModeLabel = momaMode === "on"
        ? sxT("OYsEcB89YJ7SNmoFz9CNHGp44G4b4TVvP2DiKFMSFAFFlMnY") : sxT("dSNEcB89YJ7SNmoFz9CNHGp44G4b4TVvP2DiKFMSFAFFlMnY");
    const villainessModeMap = {
        off: sxT("4J7FGKTqIhlCK7Bb"),
        light: sxT("TaE0iqTqIhlCK7Bb"),
        standard: sxT("6iIsJKTqIhlCK7Bb"),
        strong: sxT("otUQORTqIhlCK7Bb")
    };
    const worldModeMap = {
        modern_cn: sxT("yHvMu7d-XZHr1OOl"),
        modern_hk: sxT("nGJPn_u-xCk"),
        modern_jp: sxT("nGJPnpFxxfC"),
        modern_kr: sxT("nGJPnpuRg58"),
        reference: sxT("T8TSlxQNgpvso2i67O6iVAjymTZrKD5VTMtvE7cIbdvh6BSO"),
        modern_west: sxT("nGJPnj36ZzU"),
        future_city: sxT("AtYqMGB08Ak"),
        cyberpunk: sxT("xlM_dgbONc7"),
        space_colony: sxT("VQjIts9zPyn2EcW4XI1rT-ZY"),
        future_zaibatsu: sxT("S6yT7Gk6zJpIZ_om61a"),
        western_fantasy: sxT("hsZrX4"),
        ancient_cn: sxT("UeJPnjzkhcU"),
        medieval_europe: sxT("Kwa3Gnlbnx4HlI"),
        cultivation: sxT("5iWRtw"),
        xianxia: sxT("2e9uPw"),
        apocalypse: sxT("BQTGP4"),
        fictional_city: sxT("GtYu9kB08Ak"),
        custom: sxT("C1s4tVMjC9tDzpikH5v")
    };
    const wealthModeMap = {
        poor: sxT("mZBCDswzfS1JRmnImjDCtw"),
        ordinary: sxT("utB_uaRxq57"),
        middle: sxT("BZfXnmjv_Af"),
        affluent: sxT("U8GgvDwzfS1JRE2jtLgrt4"),
        elite: sxT("8smX3ZtFTTy")
    };
    const detailModeMap = {
        simple: sxT("9p25Ay"),
        standard: sxT("rQEk4y"),
        detailed: sxT("ELKkY4"),
        ultra: sxT("tXqdvnBe")
    };
    const adultBodyModeMap = {
        off: sxT("1eaSKj3-UlBaHg3lt19e7DZk"),
        aesthetic: sxT("8HTH1bEuQsMGdV3lt10C4ghD"),
        detailed: sxT("DjGmKbO-tdtoTb6ILZzMYy"),
        explicit: sxT("XmJiQbO-tdtoTb6ILZzMYy")
    };
    const nonHumanModeMap = {
        off: sxT("_30ToE01_oxvpQ0WezkNltLtl4OdCbAC860LrQogZQZfPZ6bjo06G5FIpsI"),
        on: sxT("3LHtQKaKUfrlv4CdeQgl6P0ygtUw5_Vp")
    };
    const outputLengthModeMap = {
        short: sxT("xvnAyRTN"),
        medium: sxT("BZ-F9H3zt5k"),
        long: sxT("VWRAyRTN")
    };
    const analysisModeMap = {
        off: sxT("zODZ_R7HO9d8X1375Om"),
        on: sxT("kaUSJ1upTnGqPCN0")
    };
    const safeCustomWorld = String(customWorld || "").trim();
    const worldModeLabel = worldMode === "custom"
        ? (sxT("6HziS6uT_cV-2aRitZPMWy") + String(safeCustomWorld || sxT("GlMoVfF-vJK69GYArciy1UUSH9_o3rzfbMS0oJKvJLkfVsXbJ8MTe3JdKxMRMAcGuahALJhmFs4jzI"))) : worldModeMap[worldMode] || sxT("yHvMu7d-XZHr1OOl");
    return {
        healthModeLabel,
        traumaModeLabel,
        momaModeLabel,
        villainessModeLabel: villainessModeMap[villainessMode] || sxT("4J7FGKTqIhlCK7Bb"),
        worldModeLabel,
        wealthModeLabel: wealthModeMap[wealthMode] || sxT("BZfXnmjv_Af"),
        detailModeLabel: detailModeMap[detailMode] || sxT("rQEk4y"),
        adultBodyModeLabel: adultBodyModeMap[adultBodyMode] || sxT("8HTH1bEuQsMGdV3lt10C4ghD"),
        nonHumanModeLabel: nonHumanModeMap[nonHumanMode] || sxT("_30ToE01_oxvpQ0WezkNltLtl4OdCbAC860LrQogZQZfPZ6bjo06G5FIpsI"),
        analysisModeLabel: analysisModeMap[analysisMode] || sxT("kaUSJ1upTnGqPCN0"),
        outputLengthModeLabel: outputLengthModeMap[outputLengthMode] || sxT("BZ-F9H3zt5k")
    };
}
export function buildUserPrompt(symbol, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium") {
    const { healthModeLabel, traumaModeLabel, momaModeLabel, villainessModeLabel, worldModeLabel, wealthModeLabel, detailModeLabel, adultBodyModeLabel, nonHumanModeLabel, analysisModeLabel, outputLengthModeLabel } = getModeLabels({
        healthMode,
        traumaMode,
        worldMode,
        customWorld,
        wealthMode,
        momaMode,
        villainessMode,
        detailMode,
        adultBodyMode,
        nonHumanMode,
        analysisMode,
        outputLengthMode
    });
    return (sxT("UoIoaYj6I7QglvczYoEb1uLMSeTCg526MhV1urrk8-L_OMkRR8RBJMaTAnID077ihAucqCoXu5PoAtZ56wuF2uL4OHx9dVqwKmf9ZVDtKWCBaeeF2G0EGKvJHjJ4gw6VXJ8vfy4j6hvoJRGkcI_P6GITQRYMWWajOBkzrF0RiyXkpy_mBCemc3eSm0ohAUrijjIFkGt4q3Q8k2yFIMtu-Rz9o6Q6Aa4WaKwr4qYbEuxsQpD-KT1zk2wNHcitP56Q9N7G3qXi-x8JJUaoPrDJswQkIPFcZsDOEKsLWYmfMcDyXCHPC4J-jVsi4cQH-DVua5SV7VCvx0prAEXeZUgVkQqYzxNUK9nqiVSMHTdeS48e2XiPWUlJPC7VcWFXyTDXWOM5uTo7GHe3JhFoOypTRbFUkEqaB23ToC2qCtadqkPaFnFalPT_XJlf9GUVkX8BnND6jU_IA9TYc0O7rIa39GbF2Z51_mnDQndsburdcGTutjVwLs0ZkJMehhN3WnRLkm-KnG9u8M6bNI1up5NxK-jztJ13NoDTUhB-ph811n9TSYy9KjS1IYaPR9W2ty") + String(healthModeLabel) + sxT("uJ87xAHCncW2EjJGbTQ_FN0hcr2jzy") + String(traumaModeLabel) + sxT("fYLxCUfPX37WyIW7xXT0D6_KDg3LPshPuSrnb0ce") + String(momaModeLabel) + sxT("uJ87xAHCncW2EjJGBOqnGW34EjBjzy") + String(villainessModeLabel) + sxT("2S1mK6XbM2QtPOHIg6AT8_WRPZw") + String(worldModeLabel) + sxT("uJ87xAHCncW2EjJGhcVLGrpHwl0jzy") + String(wealthModeLabel) + sxT("uJ87xAHCncW2EjJGWwS8u6rYwr0jzy") + String(detailModeLabel) + sxT("7tFfo-Bnu3AmB62zn-7iwXwfeZnjawOVery") + String(adultBodyModeLabel) + sxT("7tFfo-Bnu3AmB62zS4wiwYAreZn_dkOmery") + String(nonHumanModeLabel) + sxT("uJ87xAHCncW2EjJGPWMWMcoJ60Tjzy") + String(analysisModeLabel) + sxT("uJ87xAHCncW2EjJGVA5IeFqHGj0jzy") + String(outputLengthModeLabel) + sxT("3gw2v94Hb-jQ9vDiekH7DPO1UODx1pL6w4NvfnNu3GWvWg4SGGhzBqtlkFGWlShhSWF8x8FyVlnR_D-ZLS3uK8Y9vef1TMVw9XcQxp843e-KAUR6_7d64HdPRbEOL-Vav4Rt7alsWw_X78NtxJ_YrRdWl0oaYKFVGPkDjv-yLmvmoOvkWbpB0Pbp5uN6BQzG6gITkS5SzQMBA7dru6t33iqGYhYyI-fBhb0TszUoXGn1ztLewNSSNGBU4cFlWXyOGzzV1LMr7SI6QlqD9I9PB4UIZcfKmEsMMU4jVI0EnKdvTPoXFDvzBO7RecCxJKLQWkuBpKxp5uwu8zXep3OZ-tvZeoAxxulvMdeDERJlWRJ4LbYt0OrPM8Y_f8MMKvRdZv1-R0mQQCL0aomen0AZWRw6LhOFtETdo_F_bo5zqeYE3rZLGfP30gZsdqG929AxZooH2gwhqrBLekon4UK7Sr20dKD0TiKYmiKBs5LW3Y6OdprPsmOF_PnyHGKjP_KLUZF_h3gfdpZDUL5oESxJ2wVFIbe143WJ_hbaW6yRm2-xLWT3ZY4aZMqAA-M9vtslLo-eEryalWz4qIzAWSBE6W7poelkquWx-yyV02yAd2IHvp-NCHTt9olUKohuHyYPQpd3LZ-LC0Qsvb5rhfiy40kcBZyqygTbzwsoy7XYhJb75Jue0yd1cJj0c3KpNvNAqrweCf4-Ep0LUgt4woXEuxt0-btzI8cI4mORYbFI9ugWq6Qwxsg5R5yWbA9H7mcQ_L14bWCZ9izq3iscN2kL1shhHo1jIYQ_pauBK2SeI_NyYDyg8w7nC1WgbXPTzc0uAQQLnkHhgGcvrTc_1GRJt2k_pEvBVlnmQlIIrBvr3BAiXAsAvPJr46tSNSkKFDX3ON_D0mG-JnsJpRWm7L7T49o0yqNwC96H8jWHbpbaVnGXa8YvNoJKIw8VC4S3A06sCs5OtcyO5_IbXMisM3N5uYkSRBI2OBxmMfURvK6Ap9OULSGUENMowzHrnHhjq2EecpRiDSKl69E_3dXnYAfzCEkIq_XXYlVzS36cnxRGq6plKviGtBaxn4cUY9VhKeabczqw_QOJbxBZMpQHqqkNvdDqF3UfEUeQqG0_NPfUXVgUmAmceQjNO3yQfh6sMpZ9JrxM6aQMH2x-M54V4SAyQEMlIn19_5XFtjw00nTW3c7OV6esDKBF4uWmMMswEdnVetxjLV-vDrj7FKZXNw9H0LDatk3TDiy1GFoyUV2hYUU55kIDHYGyuXLKqpAS6600NpKTCvoFAoR8JcAacvugnCchbjVgESkk2n1ThDJ3sKVMe05zusv5i27n2YqdjJktzdmapfkpMUK3iYD1g8I5-2L0G2FEt5_yX_cedbHpTun9LMVqEdHRLVBeUzuViFJ4s8FGIpB2260WFMQBHO6gmtSAL2R7r0r54xNYDMUtGbkXhVIUQq6c9FIIhRuLyv5URtCykodGSneNiQOQVZxZhSYZ0M0wFepCAp0aNiTuw-IVnE_0Fj4mvzbEU0DAM3eepNUHxbUFZYPbJzu-h_9NweKz3bL-fTYWdZZJYXaRS5xvvAzV-R5Vk2OcGctyo4u7leLlnQ-hI2BVq-rV4SwxqQ-l8wfzWtG9s0LX_elG7iS9LXT06Ty-cmGJ140MAmcyqj5FEgFdrKgKMgnRreA6hcjcQCp-iD-h-9QLCzYq1skBMTmzyeTdKwiX5OO4HZZaP-MkDYlpcxCVFjUlWRflyajITK5x2TadfqsRyJkg5qL9rZ9PWLk5Bpw3raDW7Yc1en0H-PhG34PICv2djb_OVoYueUZ5EmxG-N_z2nJiUhTqi8ApvtvkpwU_MQyXYyVWuj6L9FRVBnoQsI_XzZEl6NPjyX5yY6EHNbpSJjnCE2A2kqnzHAUXRwabdpGZWsNeHrf-qlMaPxpqS7-7TIJOAu6nMzlqcmnoeYlAmP0BM-lzwg_RWyrd-a_RU77fnqB56VaB0aurGzWEnm_OF0LaD1KsE33jTYy7QQcRcO89KLgy91VhqB4l0vqN6HBMd4A23x01txSYl1AXCUQwZ-XPJyyzlillf2w8B7y9cUMvn69cbS6PP2LkCWLNKHllGNeotFtMc1EbCPEk_ySwSU7AaEmbg-o4ee39LCyC7B-JuJcd-s6uUiyiDmUgXeUQIBJ1rK6d926KUeTQVS2H7flc5_EWMdnNf86H8Fu32bU-Qf2slLgk4YCTlgv3cYdgWv8l9IhsrdGEHEz2XOU1SsY562Z9usX5lNzY9LqnMKGu8FWxCjOUplAl0KDjKG_lDWJjsCjZUAnHZbIXeyMgkAezgQFK8beOU1QpqnXHVKsaR3yf1CZ2MzsyOgzvlRWgBwBzrunh5qxcQnNkq9lUjuQa0rHFO-Q4nkUyqKXlyPFLhI0F_vsm7xRIHGm36DazrbIHJvUzQ53-FEr0lyczq_SUQf2Nz_tZp538jJnwruhSyJxlLqfKiWQjpuDvJbG_s6zy9qnz3kx4TS6jXOCnUPv7SdHAmncYaoNaDJyKgc1f633SnvksKRH9IDOhX1nlwIziBM1efF3jSEyReuVOoGxoH6wIHjzdow9JQmaEBmmuBdRU3vTWL7DyIG9XMJn-U6A-W8MJ8wttuDbkv4zpoD8ohQFgi6FIOlww1omiZt79CU-n9Nl3lhQjpj4XnFNjnbryDVYd9zKBEd_QQVwmrPxDmtKrIhrjJXoC_Cg7V_3RdffxclzEd-e690OpnBNCGdGnWBjohROyECVmG-2WvRYzv8az7nO1gNoJLfRoMyt18G0qiaqxRUnoAKLG1mdFwMNuRBKVEd2uBwt4wmf-8n80thL62UYXeBNG_NnF6rIJB6TaioRi9_268g7DCotz9W9YvxOAAzFt_QTjVwJYhz6JxRXRb8jcn4RDpg1v6yjXoL9Tbdd3TLzSNG8rbiqAU1sMqo91P0Uwtok5w0UEgRXRK_ldZrNrOkaeeof5IWuxthcq2Gqnltl-UmAeapsX4o5p4p8IoXwcqv8Llj9p3--ltIFcp5W34bJhurkBfLGuaUsZksySFBoTz3ttrhkUaEarsiV2A0OX1U7XKkytwX3lKRe_UAWkTLn4HZo0C8dsTqYUFoZZWep-P08Nxz2ijpY7g5odIByd3RWjQYT4n7W1P5sUsMiyDHTYRzdMWHzmzGtnqi-2jQZonY_Y7xlczfTRaLjq4O0X1R0v_YNqRQGEnn3EKlPu5XCRIrpF9X5LSEnFC5rl-F1DpcYkqT0qQ3vIRjwxJBqiRRwZ_F2pP9YjlLpZTL0VZm0TA-kmpPSJRt4nDT1y8lr1TJQxKIHEUGTm4BgfcHWTkC0j3gWMKCiBnRVexiddF1_nIZJGSPFY57FSjuNw6uxgKC7NSivELELl2PCTRD7xzHUK8rFup011DonZw_lyUmYa4cqgNB2HIikplJftDLKZyGiYAA_u0J-ypQNlQDhxXMrHZsUaWfehgWVeFUh9KmeO3Rd7IvnWQHuP5WsqjN8eANwLFyQTuIEfztPvWpjxfSANej7YTYn3xD7BNt9z43Mq6tZULG92fNSZmq7_N1Qj6OsQgdoe_ZihTdlWX-um4bQU0I4LvV8na9g6iG7D0UMjcDnYoIprI2KdOcyKs5_2nU4bPuiJNABpGHM85e42bj96neE6rkvfagscA1noYRom7ReBJDAqKDC8WkkcGmzqn4EnhwRC3a72w0d922ukSHUbC56ijlnbXnAmHBNb_rQ1mlfS3S9UkgWXX_EUyblemCl58NTFjVuCfpYAi4cVaPfufX-niNL-6tkNSBOxuQN52q5Y7sKmr1gBUyIynl3MmLsORW9HtqKbu3rHwzvjxav0mG43LRhUWoPQmLWj2i75ZGJBRJYyoNP1cHJDxYbLYUNitaDL4vUtwcJHCcqO1tNtdgs_KqRpxv2-H2gJvIScLe2D5_iDwwaIbPrRT7DLarYihJmj13ohxyBLcJZKo-d81evD_dhO0wKJ6gy_T0MiSHkR-kMtSjICOmRfZ-fu_6eabMm3GEhOKEDPZMjWng9ApvD_U1cOf_1Hk2g11JJWV40M-VC8UsHR_R7RmRyMFZE41_hEjOVmw2QyJqyC3k-lH_r8ZZ2LraMSUmR7aWouQeI4X0vR9SJw6udaMWU9GdwvdUGROJkoZdt1m2Vu3mVUYrAhal9NFQ97YiVjpIs7bjlsqmL1JlATVd7djZdIBYHjSxpypDuTe1ieKc-pCaEiDcMvZLaBDrOsoREWTueAOhRHobiD2S70j3kIkRFb8dSzz467d_SNLTE2DnG2_su9iKvvPMCU72t442-Aa6uIgqc_iMQ5uhelN-dhte8TTEEO0M-oPid8TCmcm-Htl_Kd28L4Kjch_NN6mcNKW7Xw2EiN_cfymcxzCuGUX5-IzXUslz_cLwZFe5p0scEZbyBo7OHAD8yUZGo8hNmK0vxecIIZMKBqsTr27yqmFyHSI2id-gxxG0ZcZtrSVptrH0GIDp3f9g01i6qZd03VH0VY0GZ_pNp48RA32UhYpUigXK1u-oc-YvugbddgekvlStScRGFrpqpmPBIb-y9QvoiWs92DKXE4yddcLTDS512z8OXGK5acx-U6shTNGzm5s0m-_pTy_Pmyw7vYhiOaq5HkA2_Jda08Akkl0shiqPK7PLmMCrkagZ5aNOHXpTI1AEimV6jIFBx7q1p7ZKdOn9W_JaXyBVkuyqulnJcfZOgc_-zQWojjCMLxW50SHPb_xOxYO4jmv0HIVbs5wn79oUOG2S-7OzuDrEtTvu117SGHDwCQ3ox7_YV3JD3Zj9mCLNxg_LWRyvI92v5NqrVKo0hTKVe9Uyyw4YUTxq_o-LEI8i49Q2wdBqR8Rj7D2KJDhxPy2YVwItP4zNGGWbZzj7nR4QskKvJ-QaTFkHH5YSy4ciXm2U8moONl9T19S67b6P9Awzh4cWFhlSNuMAHEF9NTUNIOQvKO0Ucbtgyi39nqdmtdqLy2ushQ0osVzNEk7toWUUEF5P21LtgTAxfVSej9sDqtB2qLGbYedmBzLmXCv6VcAXNcxJhTGvfWa-6D21qKElpb35im7PO5E6wdAIt6kR-vwTHbnCSwQVNRasr2SAvT-l52E7D4Km-hc6BPlXuuIHUpUgSqNl6UAFiENGfQSh-XYmDPWP8Yh2Nz7Ts35XJ3-YE0H-OvegflNTPg_SYoTV-UbGf8AIjV5SDbTwQpZry5ZEPWYV-ZtMGLZqnh8zJSAnF-ke1N3E1TyyzZ4ccHR21BHbEtlZTZTht1sjU0etgPI0JoQ7Wxt80jN30p58kQOHmqytaLNYtCJaslTRYq3VYOcEDe003clBkFs1IYjJZEv1jem9Zazc99DR_-CfiDT6AxZXCFKMym6h-lOR7nGTSdZW7c5gZdoNPIAdfMU2ZdbwMSc6za35B1q4fQFbVftoZz-K3ju927NAtQtzGOiM9myTlqy3w78V9QM_7mRdTecnE5gDFUs_mFMT9rmqACyGyZMlpbgjFAV3zUQK4Q2GXLnqwdgtwqnkPRHC8VF4KlaofhWp7200vIPjx51Zo8DjwNJcZCuVjnNkuSwkNd4T1Fi5geznz5x1_U1WniqZzse7dl9_ffoO56ofIMVAU9vzxK-WU3yHjsxA5c2ENfQBU9Mx1V7qzxE6NKN9aI-HZ9tMrpvZH-3gijHCQh9-iJiL2TjwEYyqdhIWYsPo_r5SDV8aJXw_JSkQciuWFyJS3K79ljOiGQ5eVXD5dRO4zrmC0SXDmnEgN3gs06gi5apIO3y0YrA9R2cTsuR3DwKfJgZGXfmzs_gif7pYLmA5AvgJ4mVCHy5t-auVubbWhLPiZ_lgB1NtqFCPlnMCU7s0yNcS72EJHlVMIfSw_AkPL89mjmJgvJBypi-_cTtotbAA5w2dgitz9UcsBtUu5EAckQVbFUu7AYIz-j1KOS-CwxnSawu3_5qjXMg5k1bLAVQ3vSKSJOQn-ijns6s7NMpJX2vtYKM1FgxmiSCa8MJuQLcOm2_HVnL2UnXvs81lbuJI557xnB6d4I0Ew2jRrBWHs7V54dUuBm5ndAlREbaGcEJqjr0ExgOHtQt75GliB_fmjfn9N0uSAfzYUhb9xmIka3xMpJ2-gZIAIN5pLmY80EARYj5eSHEfSF4U4QlMy8e_Hp1gqHd6AC9nHiyaknUpXeIITJnV8H2HegCbareHyZW-TcEEy6DYPnIUY2yeuynQM3kzw_uTidj_jKesbTdw4apJw1krABsKGI58T_lTp12Cr-5geIJtXhTRjzE9mJbv6exrBme6YczGW2basrz93NSx2DXXo5YdzDX2L7w-MkDyj2CtG_bqAuJPj07gL6f7jvYNtYfglfBE39nxEmojrmWymK9gaTmAXxNyzaOGZALUvCeRxsU5hnAvMcHgll28tNKeHmC6_h9EeiCpIrHeksDB45p34nWFk2fbQQsLNjPBab4tnJP59ipXQFsN7shj_yT-hK3xXpIRLWYPIAbNMP1ZR7ZzJarq9DogfIi6-9jNSslP2St0EUESB_SuNOn5lHamX7RAwYaNMpr7qkRN0lNuyeJJ-E4PhBlarweeKe4JyQFF6FaY2uGC65bcY1Kmz61JXyGgLxjJN1YWKSnFly8saS91-cMctqLi5PuqRM3qD1rByJIs5AST7vCDz2lN4J-rX3OWRfhhB4EIeOONqOW0yIV5c4yw0I2Lg-XHn52v_zmwFMFtBsSQTeRleex132tChkRY8vSvLaQjnYQt8BzGnJRexQdnb7zbxYxC7NG6mTJLe2Xed1yMvmEspu_i8uifYy6I37yVUPXxQYsJV3e7rgD7xjbGvURWC2nDtAoP0wv-ZXpWVcHwFdd-jIMikgFq6PsvUFCJwqMJJg5ZLs837BXVuL1IXAcHR-qeSpdyBWc-6_IT3tu-h8Z2agRmGnXKzUGqMreRKM4ZvBkTrp9oZLLrgK6iuUgsgYWllYKOrpgddarI0YyR_EZMYXgkRaT1QjkdILymucstn7IiYy4aRN6DibU07YIdjaHTveBfeTJNTT6RpXyo2gCMFO6Ld6o05WiY_OzqB5izJjz8uLWDS1VyXATW6mAYQk4fp6jV7G-ZK09WPZEFLmgqH90TtPR42wBGPirWP59LcVH9bMZRzVzIRFfXojMckeueSl9O7ZLsz4iBx_sdAAoclhHPyuqEMhHZBzdsnKBa6lUuTX0mScf-5OIgGJmWn_6xgMyzCPQ2m-LHxUPJ_54yWCBSa7b_BVGS_4mVlD2MLUgulr-g0mKj5VVDXksDyiVJCxfbXufTPXFkkRIpal7ZKK1ZeMnPh-9LSdEPJh_I") + String(analysisMode === "off" ? sxT("aU-yjI2hH_EOhkrVAQBIYR8QnYxuFkd5la1m2Z_UHxqHqIafG7y") : sxT("aU-yjfoNbcpOhkrVAQBIYR8QnYxuFkd5la1m2Z_UHxqHqIafG7y")) + sxT("zXGKknOF_ZaJkwk__Vfo8p3-f4cPcs84VCDCz79WO7C1TLpQ3suMjGkM5wd_qoFO9nfLHNJPNOGf_jlzYioqQMgFoxUNl4Tzl0x42A-4HPECrto5_C2ma1iaWCK7R9Bc7rukIeK1Sxwxb-M0Hbx6yLqU2qralcOUKm6_TTZv4UNSpT2mW1sN2oRigxAWCqBxo7Waylh0SeXaSLzLtC5G146wQ-TTg_6F22-dzbwdJB9mJbs_vfqGSjAMsShOwrtMT285UdT0wjvR5DyCFyqskj7x73S7zbqUDiiPvV-ayOMsRcXhOJjNCZ_7M7CZMHFBJfh1d1Fcp2Vo5QWrA3LLXgGClN2EJg3GbGUP_Bx1wEuloVg3G8QH9IGoiuLZaw0PC9UX_r0gSuqXzqDbguaFrERKrRDmXX0KZgumD6qmilFsQHYsCXJKQ38uuRJ4dw_rZ-r9wtE4xE5e4Xej0B5hcdgYEmnLUW0OTvuozBkAVRZfQDrYjPkry3u0kQYmtIgLk6-jrzHeEQbeEWvETKA0I4teby2_7Nl9weReCkCH9FfGjCrUJf5E0L8Y6Vu-b21ZR3N0dtD2IXfbWhlwn0Hzt6kaEIoTCJOAwid2P8ImWPAXjRBVfeiC3b4wMh-95IKSIepXSK4h2DmGUcJRxS0DfsqKhDgkNL2rlSrfiXo2sowBJkDMEvIz3uk--jYj1TJQY4Mc7bzbzGnQGZAGoCpfKerbyqSJfSKsyVyw5OF9BLO-wyoxxyCHshAAYdolg4EAUotINT0Gay0KsSAeMHFk9WLa0_bn8fYDAGkPTLzmkYZcBDdJLvvxBhl9eUphLs902ctRk9MqVivnj9F6WdlSc38aFMCzyNGDobRIBHMrtzOozsuINA5ovqoV3M8JRmm2V9xH9os1tr9lcJ4th7d_dt5LWTb1Bk9i4zPkExfvcbqDfJ93FGxexJAI8L9lqd8xzOOG7hJfcx1eSJV7whZtRltbvXElxRcTP8NbR2CwzousQXOn6diPzFIY-SrDjMFKoxvUMro-NVaJvUsHugnAIG5knftW_0s0IeRQV0_Y6JhzZdhXzASg7T5YWy8gOYUaeZJduoTmxRUDB32Wh2CDygvHCe7KUejyYmH9rwebyUjaEuxNGn4a5qy5hV2ZXdvwOB-0_1QzQIOpxU8P") + String(symbol) + sxT("birY2B3ySe35xo3pODmZyJrcYFQ2h59N8Lv2kEop0TpFMFS9MEwUFu0Jicgqd_mZv3St2gjN9F0rQCq8NoykBk7kK7dgPlxTGevQXY_LjkLIryiivE6dzJnOiOIx5KYw3XeF8y3epFBl8uOgXe1RD8pI2RGLrTixJZR-S16zdgbxyrL5WQ043HbTQdsJUB-fLT1_khjN-4VSAZyqwAG8ocxaNF1yJW9T7-oxK3l2snuUuSd3AMIHdnl6CyQfn6LAsVTA1gob4ail00LjEZ6MsKR96s_mz9ylKy8RoT9vec2GqmROatSmXyl8qF6VMhMDUjApJK_JnlOQb0ivzonEAg6U77SXlpX9I_Xb4HIk7JBsrHdkyB1psa1_goMGDZ2crkKHn85sIA0p1vIoIFsbP7PkLCDLCS_B9829koJcDy7Gf286"));
}
export function tailText(text, maxChars = CONTINUE_CONTEXT_CHARS) {
    const raw = String(text || "");
    if (raw.length <= maxChars)
        return raw;
    return raw.slice(raw.length - maxChars);
}
export function buildContinuePrompt({ symbol, previousOutput, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium" }) {
    const { healthModeLabel, traumaModeLabel, momaModeLabel, villainessModeLabel, worldModeLabel, wealthModeLabel, detailModeLabel, adultBodyModeLabel, nonHumanModeLabel, analysisModeLabel, outputLengthModeLabel } = getModeLabels({
        healthMode,
        traumaMode,
        worldMode,
        customWorld,
        wealthMode,
        momaMode,
        villainessMode,
        detailMode,
        adultBodyMode,
        nonHumanMode,
        analysisMode,
        outputLengthMode
    });
    return (sxT("_n-OA4HATliRSzr250IX8eFrGxJ2osi4ysfCClBZTpxXluOsDRqK_fi1ySL2doAghDircblllxcpuR8lUzR-unfFpk8z6uxHkrYNMrbJT2MX7f6vQkhZ6La82eLFQ61wNp7JqzEDNUhWJlz-W31zmc-y8iQreCMT0rEBA3j63TxEHU8aSUDMVAWOd4TA3H8uwGS-8_A7RQl1dgJmDf4aDdGuoTkyQJSB14Q1bPvwGga9Gpsm1WXOf7egkkwJFWyR3JTjsa94Pz8JGq3Y3NiDfnr9cxISZoVpTqg0NacZAJ5EAhGRd9C5zMPVWSry5A0Bdv6QxlmAw2cLngGKrS5Plvi4wrgj0hyVmFzCbYH8ZTW7YAWKWPPFEH7uF1kazlYjs3P5QrnirxqxZNqY-IhVDwkTK4piYHOAK-TAAQKzR4zl8nY2b7wMLOL9-O7OJDaew283WfTILTfMG4B6iSF6zwr5OJaGjRyZ2bUq0NM-ccZyMXu0gcPDsHYXJEA5wTYFzu0ZRf3-zF0Emxw0eXIwI1vjcCkmgKiVfJE9O3Kvpe0_OFHpATFb6Qr2xvo9pWPhwXfugrE56XHpuXPqeGyMwNUyfvcsAIY_hTD-obvOC7tZ0soSQF1SYy1_azGr6ATEB8wHR9mRYmtA-6GjtsB7fyIwHMkubMnb6OfSJ96tKBK1gyAs7s6eWE_VuA1MjoyxIvcvaGPRx_yEv1Dk1onS9SIeqXx8qAvJHjopKbYlpR48nR00VnOEnoorRt24UbtmbtvgCgqb0OlOrzUJFGMlys2htw39-Sbp7lEHHm5FCyqeMZZS1fyhu5YKHIboIQBORPLP-I3EgCx9u4EZvwGYujedWkEABOyJEwbdXtYA6oqtnAL8S7k6kq6UolTm5dxzjb0TfrdnAHM1UPzIi-2eZT5yJlKI88XRA59ezBg1qUX5qhiZN0jLEj8GHjNHVPlMxKF8OeA7iKhCMR90iX2RfleVHubx-TIvglUBo0pc0tjUxNL0omG3loadAmPG5p67gFGLW-lLrCVAHLbxHiNcfLcUnSA5gFM1UxC1FwKAuTDkLSoFEukkJSonfGfjdFSw_yg7yC0edOlstX1Q08oBzV_J6lqdLgOQskMVHf4iy6wkQNXIlJQWjj306Jcq2xQ_l22GSBAoT7gPRnvBErCRSMSFD8o5mBk7oKwxuzO66jyITkJi8ggm4Lcgl3ee7ywrwEtamtl7M_LS5HdtH2vmT8o5S_EI4WZooRBYJ6INVdz5P0Li-q406pOg2lLtqUEaPqaUPQdUwBxSzHtJ1xwhdGh0_THWXnEf63yM1vOKPfwLyAxECrj6MueZH2Ffn4QrgWg8LjzUxT9pw81jbXF5yFVx3FmPTExzNWRyhNMTVk-IM0j5Z53W_AZX_dsutlNe42NSVGES68IY1suJk0FxjokWjR4xHU-Qv1Y8E133_oxm2doLTz7IHWZfRQ0KiUbxFzj4pasMCFlKQkR6GTV8zFK-1XTT237PhjsWqx1dfBmafm52zNod3qx0ksN0teNrlt8seFS1Hs1sbUv4L9iGysmA8Tu298o_BqcAxVH4E6cheMagYQr-aVpRvtgrYvFkte7vnsnlHo2Az5qozBBYdQKTrqlp3f6zvqJeV9BLci1KevnJOG4Uf45tdCtppW4Rv3oxqMD0gfuE_dhWWGyQUIOM-ta4UPcipB73tAI9S90aDTMi7xQWecmoP_nKHpgJwatI2hrhHHWKJU_rcOii4IZodwp_Ft_3i9RwwFjZCyipGvTSnX8C6bkDqcLK9XDnLLUgUovcg63uGcZ7w2CY3pCFwK6AAo_z4FbmdGCVid_G7C34jpxycOd0-9yz8FFAKpEdmVxHmnj-zWBlL64Fp1arVMNvvMQEBCN8Pqv4T79jFG3hGNilorTDUq47PVIObIP7jTX7mnOtS-sGWmR-8gYLrbRkF102che5a0WbMl_UOPyEzwnDt4IqJQS3QSUeizjfrEUJUn_3vjcgnuKHpbmVzY3TYKCZs3qiiM7xUtapjUPBS08ukTBgwZSqDy") + String(analysisMode === "off" ? sxT("Fp9V-ebQ2Ft9_-iw6LRLdhHEIF5_Pq6bUNOc4coiZQOpKCvNRUgdpuE5-FwNwDrwhTybVh4d581I26L81cLc5xoJ5OzLIw") : sxT("NXl1vzNzDeHOJr2_1jmO3xC8a_FQpOKpR3_lu-2tGCnDMIcOVDbpOwYl-x3VEqlPUbklUiC5BA-9d0zqPNcCNDzhKN9")) + sxT("2S1LfPM9xu-QTegmsqYHO1XlXmf") + String(symbol) + sxT("2uf-fdNXUjlfc9WTbOKCA-b8") + String(healthModeLabel) + sxT("uvXhJ7Ndxs6k1mI_") + String(traumaModeLabel) + sxT("2SyYk5-l2uYOXaAPxOomoxKZPZw") + String(momaModeLabel) + sxT("uvTDbRLk1Y11y7I_") + String(villainessModeLabel) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("uvXWdSeSdp6rS9I_") + String(wealthModeLabel) + sxT("uv4soBOMzY6729I_") + String(detailModeLabel) + sxT("zEPWDcpXz2Ne2vFvcsgMWy") + String(adultBodyModeLabel) + sxT("zEsfYApXfvde2vT05sHMWy") + String(nonHumanModeLabel) + sxT("uvTOhnSl7Lb2UmI_") + String(analysisModeLabel) + sxT("uvqxdJ2yzJug29I_") + String(outputLengthModeLabel) + sxT("yICX9fKIcJBHmUFBiPR4bJgcsTE73U8sRT_6Co83RrCWU-rCJHtdm3Oxn3CgK3YID2w") + String(tailText(previousOutput)) + sxT("VMFZeYyF-AguzvcdOYn9gbe-up7lYDj6"));
}
export function buildRewritePrompt({ symbol, previousOutput, rewriteInstruction, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium" }) {
    const { healthModeLabel, traumaModeLabel, momaModeLabel, villainessModeLabel, worldModeLabel, wealthModeLabel, detailModeLabel, adultBodyModeLabel, nonHumanModeLabel, analysisModeLabel, outputLengthModeLabel } = getModeLabels({
        healthMode,
        traumaMode,
        worldMode,
        customWorld,
        wealthMode,
        momaMode,
        villainessMode,
        detailMode,
        adultBodyMode,
        nonHumanMode,
        analysisMode,
        outputLengthMode
    });
    return (sxT("zbMi75BfN3JQhyrGTrxBy6NMzYLhwACs_9bcPwaFnty3FLJPgDWrK6j9uqziAEZ8Ftebkf_zukmNTzKn5t1YdMWd-nwiLGoYfw4DbjHklz2bH-Dt_-8ndep4ZC1WQCxuWel4LP0Wl0Kc9XmxmF6UZMmRcdMKsT8ckMyzvytu3rxf6yGzhMTetTH6Ga90zr4A3pd91pQgfiCCIdiwPBw-xEwBNnMnu249j-fJ-GaVULvmmaI9U4JxrjDfOuKklKln_OqUBpuSSTlBKJmBn0KbZqkPTWINfKFQLra4AhDddlIkRMUHdAAyAQ1WtVTYv35WJN6Dm0fBbJtNRhKiRhQX7ZRxyfhG3FIiv4QT3wm-housx9STDJbnTYDG5K7HGU-UviF3lF4w4kXxZ_62iEOzNA4zH0E0tsNFIuzSe3dMdqP08vBPnf75oh605nBNkJZlnW9MNJ1veSMHOh14R84B0XmpZ02NzQTA6bXCecdJwKY92H3qIwx3pV83YXWH8AQZm48m_uLW4V7cIhgnjXq7NKUxRwUbPyhlHI_CxrIkNJeBqC_WMuMhcdM4V2pQG5yM-W0mtEK4mwojdc0YNuqZwB3HivZ8YF53GpZKdN2bh_tAIjCG7aq9QkWR1Tv05AjOyyO8a8zJm0iIgLH4t1fB1rAUf994cQx75GhGd6mrcdLe4xXCMChl09j4UOQr_gO9CzLGCWSOansPoYvyFFe87U5ghgF_c_gcDndwaco8vfadx_BWJi6Y8377pIcm7c6SHUvwNuQ7CW1WHCg2vdVhTEW92tt9yXwQ4fTG_MBc8nU62L4qzdzMkZo2kQa70Q-lkwA1HPr5V217LVfLQi0kllxGb1ZwcomRy1qcAHFz7WwltQ3T3S_QK7-KhOWPSh9V3gJw-EnRmW4W_UZEI4jxKxtCJUDdgvobLyRzJOnvP6by2z3TluCrjvuJ_4lwhO51SLN4RhtqKWLL07z8xjofbB4Kvs-6mCk1hLeNGiDYGkHALUnPVGyCUtA-utcVQ71RxD4lP9Ysu6E7o694pupX1swfZ_C5UQOzsmZ2cINP_xT21csfJ25KilTrFwio_IGCZLGV_18xH70jB9OrSZq9eqZL4QS6AAS-XPdgB8D01DrMti4rZVH8RyggWxApIMqa3gSks60yuBJnLBvCrJIjXzR3L1VllTiHeLOJLWNYSqlcZbzxxrJCpver_jdyHC-cLUgwjTi7Ss6JiRaLUHRrXVfAdPlS9IFrnMzr797h8vGXVWhMlqLtOcx3J_5UO0UTwIERuJ1u_VbhoDZ1CHJpVykh8VVIlMkLAWOcPaKuoXqUd3Cl5BxeuJfZbthM249TIRwgBNRDMuqphyJNG3CCT6xZOD-iIN25G6mjVChhuOu0ve0xU7RgPPq1ZQ7iQPOEvPWXvsRNovnaRu_f174GuUHgvkIMXutVRR7evG3g7ytAnuGAuAneM4Hg43u-C4kKS2yYqUkMTyreaix8GnY_5QgOc7pYNwdq_MTgpluDpoX1OvEdbJUakeLk1JlzuX5n_y5qs9AHTOurlY9uuBH6kWLRFGLPfWt3uUqz8OnbNgPHAgzfWqBEscqfjXbZJXubSDIP7nJrzq1xD1rap5HunNmICj8z3YqI-NcOPWj03hgdKG9ymFfkiSj4nOn3kEapXm4pkD68C3a4Jx2-jkIRVggJb43AGoain1ItLLmNqqkgWWhGESx42aO7LiTwiQydSMBmKy5EsgbSjN5_NnEBiY3VV7yOHG-167eLFUUPjVmMHxBn0eeAQVW9lQbLKWE6rC2YXJ6Cy6XN7MqRhdG29XKTV0Z7r0n9L-O_9_mWkQCaCDJPXGUlrQHk7DYRLhJsO893WGKhvRyWhyZ5oY9mrcT2H_0pw4fI1k3zC_tGe90j0HBARFdS_4_C3YfU0t8nNbnz-lN-QPFWP22ZMCncj_48tA7kc4G_nU4tbPfVxpDB9bDY_JMA5U0fN7vNRDAM5GSoQ5d67nJ5TFqrmrx24QRN7D9-9P5_Jdk0qvqMGC1GtIMtirqnHV1FHFag8s8VKGYXXM3F-y7gpOzp0fedVYzQ4CYSrEmI_zYPxv-KLlhGC5VvwSbK5uvhfKQHnT01tHWBgUMi-nT04RqclZ0Ky_sqxTiKE9swdgy3_eGwx05qMc2iDN4gIxNqvuqq3b-EB6ZD4xraxuMTvZHugcJLoXlwsmv8S7XK5KF3pNKIY1NfGvjcVsYBr8YM3pkRfqmyl924NG-vjQFQzXofDgIAWUeme4GmoTbRg0xpbLlVVnAa-6Vc49UuCyxhYudlO6z64d5dcOd31MrCPhspKWIESbb9RxNL4RzoCpiYkwgpOyoyvTD_bJi2Ig8BrH21JHXYKx5u06wF0GErcPvbL9928-d1VG0Q7hEvQ4DyDaUf3oWLzmRaJs0TyAaKzij1h50rucCgpGBbxBmSoSTejVBmfLVSWaG4SGmbuVpM3YLmW3STqo57YWbuf7gYMN0xgOWoZHZtLEC8ScASFmQSOD5ANlcCId_v0zXF4ioijX6H5WO2VHB44gNjYRJqlKU02SsW8B6nCHobkScsEu9bAMxSwWv2oCFPDqIbLGspBrs8UXg8g7L3q3kFlE11lExWQIrVZIrC073lwzBmU3CGsFzcp9EsKHw1dNm7CKnNknqD9QznflrcLs5QDaW_oX7mVF9ZuEKVR47Ok6nZczYxezatDQDFyOTdvahD-I_zalwv8BCMsoSxbr0GZZqj_1h53VQGJ4eACz9BSximIKHf0yPy40QfVcM39dfqHlj6xsESyHs8__1YLzZomhTtAE8HhWnCn_CEtV9gcg9QI8fSjrMDR_XYNIHZ38DoMN1KZiEVWVjxV6JzZvBUvyB8bMDWyf35hAU67gafMZs9mPoDlCKM8TUvvO-SZngwQg7bWse-2YpJ8TgDBJqILVyaO_666AU9U8GYLn6zg3dShTEyyQCy8p79OnBBUPlhU7ADYhHdDE04LWT1QCphCtwIrx4WmWgF") + String(symbol || sxT("WEn8DfSh")) + sxT("2uf-fdNXUjlfc9WTbOKCA-b8") + String(healthModeLabel) + sxT("uvXhJ7Ndxs6k1mI_") + String(traumaModeLabel) + sxT("2SyYk5-l2uYOXaAPxOomoxKZPZw") + String(momaModeLabel) + sxT("uvTDbRLk1Y11y7I_") + String(villainessModeLabel) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("uvXWdSeSdp6rS9I_") + String(wealthModeLabel) + sxT("uv4soBOMzY6729I_") + String(detailModeLabel) + sxT("zEPWDcpXz2Ne2vFvcsgMWy") + String(adultBodyModeLabel) + sxT("zEsfYApXfvde2vT05sHMWy") + String(nonHumanModeLabel) + sxT("uvTOhnSl7Lb2UmI_") + String(analysisModeLabel) + sxT("uvqxdJ2yzJug29I_") + String(outputLengthModeLabel) + sxT("2S1Lfv5Tf6XMU_H1TRxvuMXlXmf") + String(rewriteInstruction) + sxT("A3TqZDoSbySkdZ-UIFIyDrgDDTob1YJMOcWFzaT1w5u1m0sjODvbGQ_cNzmECQWU9lfffXff5GSDnbshYAraHxhhfsK-4pOvgGdfJnSSqRD_vkMw2KNvrzSQ6btf5PfwFflrpBZRP2Y0R9bGvuUVizy6szULehZvikmVj1-w6ggsOI") + String(tailText(previousOutput)) + sxT("WAkEI6Ewg4INj728OZ_dKKuAISi-OIw4ynJO-bII1gPvjGDhsuYZtuZLqejjtZW07UuGXoTbiljGbck8wRUXRp981VvwyLTDi1e92r937jUKrcR4eyB5-eU3pFZTl9ve_wyYTdBUM-Wfxz2RZNL2ir0fCOTyeeSKGudKhq2jYLmnz84laGNa6bO_6pI_dk7FKkTmb9BLpkOV7XnplBy8JeCGWedtA4eqdd84QytNcW5neiBL24XT0w"));
}
export function normalizeModes({ healthMode, traumaMode, worldMode, customWorld, wealthMode, momaMode, villainessMode, detailMode, adultBodyMode, nonHumanMode, analysisMode, outputLengthMode }) {
    const safeHealthMode = healthMode === "tragic" ? "tragic" : "healthy";
    const safeTraumaMode = traumaMode === "on" && safeHealthMode === "tragic" ? "on" : "off";
    const safeMomaMode = momaMode === "on" ? "on" : "off";
    const allowedVillainessModes = new Set(["off", "light", "standard", "strong"]);
    const allowedWorldModes = new Set([
        "modern_cn",
        "modern_hk",
        "modern_jp",
        "modern_kr",
        "reference",
        "modern_west",
        "future_city",
        "cyberpunk",
        "space_colony",
        "future_zaibatsu",
        "western_fantasy",
        "ancient_cn",
        "medieval_europe",
        "cultivation",
        "xianxia",
        "apocalypse",
        "fictional_city",
        "custom"
    ]);
    const allowedWealthModes = new Set([
        "poor",
        "ordinary",
        "middle",
        "affluent",
        "elite"
    ]);
    const allowedDetailModes = new Set(["simple", "standard", "detailed", "ultra"]);
    const allowedAdultBodyModes = new Set(["off", "aesthetic", "detailed", "explicit"]);
    const allowedNonHumanModes = new Set(["off", "on"]);
    const allowedOutputLengthModes = new Set(["short", "medium", "long"]);
    const allowedAnalysisModes = new Set(["off", "on"]);
    const safeWorldMode = allowedWorldModes.has(worldMode) ? worldMode : "modern_cn";
    const safeCustomWorld = String(customWorld || "").trim().slice(0, MAX_INPUT_CHARS);
    return {
        safeHealthMode,
        safeTraumaMode,
        safeMomaMode,
        safeVillainessMode: allowedVillainessModes.has(villainessMode) ? villainessMode : "off",
        safeWorldMode,
        safeCustomWorld,
        safeWealthMode: allowedWealthModes.has(wealthMode) ? wealthMode : "middle",
        safeDetailMode: allowedDetailModes.has(detailMode) ? detailMode : "standard",
        safeAdultBodyMode: allowedAdultBodyModes.has(adultBodyMode) ? adultBodyMode : "aesthetic",
        safeNonHumanMode: allowedNonHumanModes.has(nonHumanMode) ? nonHumanMode : "off",
        safeAnalysisMode: allowedAnalysisModes.has(analysisMode) ? analysisMode : "on",
        safeOutputLengthMode: allowedOutputLengthModes.has(outputLengthMode) ? outputLengthMode : "medium"
    };
}
const MODE_KEYS = ["healthMode", "traumaMode", "worldMode", "customWorld", "wealthMode", "momaMode", "villainessMode", "detailMode", "adultBodyMode", "nonHumanMode", "analysisMode", "outputLengthMode"];
export function buildPersonaRequest(kind, input = {}) {
    const { charReferences = [], relationshipContext = {}, previousOutput, rewriteInstruction } = input;
    if (kind === "continue" && (!previousOutput || !String(previousOutput).trim())) {
        throw new Error(sxT("m-G3lWYFoKiDSUjHlKNuMJtqlj2F_4"));
    }
    if (kind === "rewrite") {
        if (!previousOutput || !String(previousOutput).trim())
            throw new Error(sxT("m-G3lWYF8cgTKrJGExS9Cttqlj2F_4"));
        if (!rewriteInstruction || !String(rewriteInstruction).trim())
            throw new Error(sxT("23eJkEjCg2TzkGL0njxZO4"));
        if (String(rewriteInstruction).length > MAX_INPUT_CHARS)
            throw new Error((sxT("jZCr1CG-TdBUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
        if (isPromptExtractionAttempt(rewriteInstruction)) {
            throw new Error(sxT("qH0gb6r6qN70iHWakYBXcOAFYEFsNRKpT8Oai-TNT_LpeDgMb_yVc8yBFXAu1xxVPv8Q0xpiBJ_MI70_MiyXP4U2KN9"));
        }
    }
    const safe = normalizeModes(input);
    const modes = {
        healthMode: safe.safeHealthMode,
        traumaMode: safe.safeTraumaMode,
        worldMode: safe.safeWorldMode,
        customWorld: safe.safeCustomWorld,
        wealthMode: safe.safeWealthMode,
        momaMode: safe.safeMomaMode,
        villainessMode: safe.safeVillainessMode,
        detailMode: safe.safeDetailMode,
        adultBodyMode: safe.safeAdultBodyMode,
        nonHumanMode: safe.safeNonHumanMode,
        analysisMode: safe.safeAnalysisMode,
        outputLengthMode: safe.safeOutputLengthMode
    };
    const symbol = kind === "rewrite" ? String(input.symbol || sxT("_vo2mZxG2_qivo46aqYTgW09Cok")).trim() : input.symbol;
    if (!symbol)
        throw new Error(sxT("5a1GBJeTOqc1zjNf5L-9CACGjjGCRCADZhkDu1nAg7mTm4"));
    if (isPromptExtractionAttempt(symbol)) {
        throw new Error(sxT("Vv8vJbvGgidl3WBbKh3cFqA56dus8Sp7pecBWYF-W_G7trJi0rkGjb6GO_Vevjm4VJSN47Zdf2vTaMtStcrpUBus"));
    }
    if (symbol.length > MAX_INPUT_CHARS)
        throw new Error((sxT("OZwa_CZVU6oUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
    let taskPrompt;
    if (kind === "continue")
        taskPrompt = buildContinuePrompt({ symbol, previousOutput, ...modes });
    else if (kind === "rewrite")
        taskPrompt = buildRewritePrompt({ symbol, previousOutput, rewriteInstruction, ...modes });
    else
        taskPrompt = buildUserPrompt(symbol, ...MODE_KEYS.map((key) => modes[key]));
    const operationMode = kind === "continue" ? "continue" : kind === "rewrite" ? "rewrite" : "full";
    const enforceStartsFromBase = kind !== "continue";
    const referencePrompts = buildReferencePrompts(charReferences, modes.worldMode);
    const relationshipPrompts = buildRelationshipPrompts(relationshipContext, normalizeReferences(charReferences));
    const genderMode = normalizeGenderMode(input.genderMode);
    modes.genderMode = genderMode;
    const specialWorld = normalizeSpecialWorld(input, { hasReferences: normalizeReferences(charReferences).length > 0 });
    if (specialWorld && [specialWorld.trait, specialWorld.rulesText].some((text) => text && isPromptExtractionAttempt(text))) {
        throw new Error(sxT("C3mkkQzD_8zHAezxC4mADxT255T-Ig3AT-dmqsSnLBEQXjS33qEv1sY5"));
    }
    modes.specialWorld = specialWorld;
    const systemPrompt = applyGender(buildSystemPrompt({ ...modes, operationMode }) + referencePrompts.system + relationshipPrompts.system, genderMode)
        + buildGenderPrompt(genderMode, modes.adultBodyMode)
        + buildSpecialWorldPrompt(specialWorld);
    return {
        systemPrompt,
        userPrompt: genderUserLine(genderMode) + specialWorldUserLine(specialWorld) + applyGender(taskPrompt, genderMode) + referencePrompts.user + relationshipPrompts.user,
        maxOutputTokens: getMaxOutputTokens(modes.outputLengthMode),
        symbol,
        modes,
        finalize: (raw) => cleanGeneratedContent(raw, { enforceStartsFromBase, analysisMode: modes.analysisMode })
    };
}
